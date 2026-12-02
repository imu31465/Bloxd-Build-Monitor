export const id = 311;
export const ids = [311];
export const modules = {
  44186: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => oV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39997),
      IV = PV(39969),
      SV = PV(40003),
      gV = PV(43549),
      jV = PV(43717),
      ZV = PV(43506),
      cV = PV(43247),
      bV = PV(39975);
    class kV {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(VV) {
        this._zoomStopsAnimation = VV
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(VV) {
        this._idleRotationSpeed = VV
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(VV) {
        this._idleRotationWaitTime = VV
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(VV) {
        this._idleRotationSpinupTime = VV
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
      attach(VV) {
        this._attachedCamera = VV;
        const XV = this._attachedCamera.xJ();
        this._onPrePointerObservableObserver = XV.onPrePointerObservable.add((VV => {
          VV.type !== ZV.e.POINTERDOWN ? VV.type === ZV.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = VV.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const VV = cV.d.Now;
          let XV = 0;
          null != this._lastFrameTime && (XV = VV - this._lastFrameTime), this._lastFrameTime = VV, this._applyUserInteraction();
          const PV = VV - this._lastInteractionTime - this._idleRotationWaitTime,
            tV = Math.max(Math.min(PV / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * tV, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (XV / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const VV = this._attachedCamera.xJ();
        this._onPrePointerObservableObserver && VV.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(VV) {
        this._lastInteractionTime = VV ?? cV.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < bV.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let VV = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (VV = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? VV : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = cV.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    PV(44194);
    class LV {
      constructor() {
        this._easingMode = LV.EASINGMODE_EASEIN
      }
      setEasingMode(VV) {
        const XV = Math.min(Math.max(VV, 0), 2);
        this._easingMode = XV
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(VV) {
        throw new Error("You must implement this method")
      }
      ease(VV) {
        switch (this._easingMode) {
          case LV.EASINGMODE_EASEIN:
            return this.easeInCore(VV);
          case LV.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - VV)
        }
        return VV >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - VV))) + .5 : .5 * this.easeInCore(2 * VV)
      }
    }
    LV.EASINGMODE_EASEIN = 0, LV.EASINGMODE_EASEOUT = 1, LV.EASINGMODE_EASEINOUT = 2;
    var TV = PV(44199);
    class wV {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(VV) {
        if (this._autoTransitionRange === VV) return;
        this._autoTransitionRange = VV;
        const XV = this._attachedCamera;
        XV && (VV ? this._onMeshTargetChangedObserver = XV.onMeshTargetChangedObservable.add((VV => {
          if (VV && (VV.computeWorldMatrix(!0), VV.oR)) {
            const XV = VV.oR().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * XV, this.upperRadiusTransitionRange = .05 * XV
          }
        })) : this._onMeshTargetChangedObserver && XV.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(VV) {
        this._attachedCamera = VV, this._onAfterCheckInputsObserver = VV.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(VV) {
        return !!this._attachedCamera && (this._attachedCamera.radius === VV && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(VV) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (wV.EasingFunction.setEasingMode(wV.EasingMode), this._radiusBounceTransition = TV.e.CreateAnimation("radius", TV.e.ANIMATIONTYPE_FLOAT, 60, wV.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const XV = TV.e.TransitionTo("radius", this._attachedCamera.radius + VV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        XV && this._animatables.push(XV)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    wV.EasingFunction = new class extends LV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = VV
      }
      easeInCore(VV) {
        const XV = Math.max(0, this.amplitude);
        return Math.pow(VV, 3) - VV * XV * Math.sin(3.141592653589793 * VV)
      }
    }(.3), wV.EasingMode = LV.EASINGMODE_EASEOUT;
    class nV {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new fV.b, this._mode = nV.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(VV) {
        this._mode = VV
      }
      get mode() {
        return this._mode
      }
      set radiusScale(VV) {
        this._radiusScale = VV
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(VV) {
        this._positionScale = VV
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(VV) {
        this._defaultElevation = VV
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(VV) {
        this._elevationReturnTime = VV
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(VV) {
        this._elevationReturnWaitTime = VV
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(VV) {
        this._zoomStopsAnimation = VV
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(VV) {
        this._framingTime = VV
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(VV) {
        this._attachedCamera = VV;
        const XV = this._attachedCamera.xJ();
        nV.EasingFunction.setEasingMode(nV.EasingMode), this._onPrePointerObservableObserver = XV.onPrePointerObservable.add((VV => {
          VV.type !== ZV.e.POINTERDOWN ? VV.type === ZV.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = VV.onMeshTargetChangedObservable.add((VV => {
          VV && VV.oR && this.zoomOnMesh(VV, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = VV.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const VV = this._attachedCamera.xJ();
        this._onPrePointerObservableObserver && VV.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        VV.computeWorldMatrix(!0);
        const tV = VV.oR().boundingBox;
        this.zoomOnBoundingInfo(tV.minimumWorld, tV.maximumWorld, XV, PV)
      }
      zoomOnMeshHierarchy(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        VV.computeWorldMatrix(!0);
        const tV = VV.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(tV.min, tV.max, XV, PV)
      }
      zoomOnMeshesHierarchy(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const tV = new IV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          pV = new IV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let fV = 0; fV < VV.length; fV++) {
          const XV = VV[fV].getHierarchyBoundingVectors(!0);
          IV.o.CheckExtends(XV.min, tV, pV), IV.o.CheckExtends(XV.max, tV, pV)
        }
        this.zoomOnBoundingInfo(tV, pV, XV, PV)
      }
      zoomOnBoundingInfo(VV, XV) {
        let PV, tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const fV = VV.y,
          SV = fV + (XV.y - fV) * this._positionScale,
          gV = XV.subtract(VV).scale(.5);
        if (!isFinite(SV)) return !1;
        if (tV) PV = new IV.o(0, SV, 0);
        else {
          const XV = VV.add(gV);
          PV = new IV.o(XV.x, SV, XV.z)
        }
        this._vectorTransition || (this._vectorTransition = TV.e.CreateAnimation("target", TV.e.ANIMATIONTYPE_VECTOR3, 60, nV.EasingFunction)), this._betaIsAnimating = !0;
        let jV = TV.e.TransitionTo("target", PV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._vectorTransition, this._framingTime);
        jV && this._animatables.push(jV);
        let ZV = 0;
        if (this._mode === nV.FitFrustumSidesMode) {
          const PV = this._calculateLowerRadiusFromModelBoundingSphere(VV, XV);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = gV.length() + this._attachedCamera.minZ), ZV = PV
        } else this._mode === nV.IgnoreBoundsSizeMode && (ZV = this._calculateLowerRadiusFromModelBoundingSphere(VV, XV), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const PV = XV.subtract(VV).length();
          this._attachedCamera.panningSensibility = 5e3 / PV, this._attachedCamera.wheelPrecision = 100 / ZV
        }
        return this._radiusTransition || (this._radiusTransition = TV.e.CreateAnimation("radius", TV.e.ANIMATIONTYPE_FLOAT, 60, nV.EasingFunction)), jV = TV.e.TransitionTo("radius", ZV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), pV && pV(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), jV && this._animatables.push(jV), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(VV, XV) {
        const PV = this._attachedCamera;
        if (!PV) return 0;
        let tV = PV._calculateLowerRadiusFromModelBoundingSphere(VV, XV, this._radiusScale);
        return PV.lowerRadiusLimit && this._mode === nV.IgnoreBoundsSizeMode && (tV = tV < PV.lowerRadiusLimit ? PV.lowerRadiusLimit : tV), PV.upperRadiusLimit && (tV = tV > PV.upperRadiusLimit ? PV.upperRadiusLimit : tV), tV
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const VV = cV.d.Now - this._lastInteractionTime,
          XV = .5 * Math.PI - this._defaultElevation,
          PV = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > PV && VV >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = TV.e.CreateAnimation("beta", TV.e.ANIMATIONTYPE_FLOAT, 60, nV.EasingFunction));
          const VV = TV.e.TransitionTo("beta", XV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          VV && this._animatables.push(VV)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = cV.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    nV.EasingFunction = new class extends LV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = VV
      }
      easeInCore(VV) {
        return this.exponent <= 0 ? VV : (Math.exp(this.exponent * VV) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, nV.EasingMode = LV.EASINGMODE_EASEINOUT, nV.IgnoreBoundsSizeMode = 0, nV.FitFrustumSidesMode = 1;
    var eV = PV(43544),
      sV = PV(43542),
      YV = PV(43565),
      UV = PV(43439);
    let CV = (() => {
        var VV;
        let XV, PV = [],
          fV = [];
        return VV = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, tV.k)(this, PV, [0, 1, 2]), this._pointerInput = (0, tV.k)(this, fV)
          }
          attachControl(VV) {
            VV = UV.i.BackCompatCameraNoPreventDefault(arguments);
            const XV = this.camera.QL(),
              PV = XV.getInputElement();
            let tV = 0,
              pV = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = fV => {
              const IV = fV.event,
                SV = "touch" === IV.pointerType;
              if (fV.type !== ZV.e.POINTERMOVE && -1 === this.buttons.indexOf(IV.button)) return;
              const gV = IV.target;
              if (this._altKey = IV.altKey, this._ctrlKey = IV.ctrlKey, this._metaKey = IV.metaKey, this._shiftKey = IV.shiftKey, this._buttonsPressed = IV.buttons, XV.isPointerLock) {
                const VV = IV.movementX,
                  XV = IV.movementY;
                this.onTouch(null, VV, XV), this._pointA = null, this._pointB = null
              } else {
                if (fV.type !== ZV.e.POINTERDOWN && fV.type !== ZV.e.POINTERDOUBLETAP && SV && this._pointA?.pointerId !== IV.pointerId && this._pointB?.pointerId !== IV.pointerId) return;
                if (fV.type !== ZV.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !SV)
                  if (fV.type === ZV.e.POINTERDOUBLETAP) this.onDoubleTap(IV.pointerType, IV);
                  else if (fV.type !== ZV.e.POINTERUP || this._currentMousePointerIdDown !== IV.pointerId && !SV) {
                  if (fV.type === ZV.e.POINTERMOVE)
                    if (VV || IV.preventDefault(), this._pointA && null === this._pointB) {
                      const VV = IV.clientX - this._pointA.x,
                        XV = IV.clientY - this._pointA.y;
                      this._pointA.x = IV.clientX, this._pointA.y = IV.clientY, this.onTouch(this._pointA, VV, XV)
                    } else if (this._pointA && this._pointB) {
                    const VV = this._pointA.pointerId === IV.pointerId ? this._pointA : this._pointB;
                    VV.x = IV.clientX, VV.y = IV.clientY;
                    const XV = this._pointA.x - this._pointB.x,
                      PV = this._pointA.y - this._pointB.y,
                      SV = XV * XV + PV * PV,
                      gV = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: IV.pointerId,
                        type: fV.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, tV, SV, pV, gV), pV = gV, tV = SV
                  }
                } else {
                  try {
                    gV?.releasePointerCapture(IV.pointerId)
                  } catch (jV) {}
                  SV || (this._pointB = null), XV._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == IV.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == IV.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== tV || pV) && (this.onMultiTouch(this._pointA, this._pointB, tV, 0, pV, null), tV = 0, pV = null), this._currentMousePointerIdDown = -1, this.onButtonUp(IV), VV || IV.preventDefault()
                } else {
                  try {
                    gV?.setPointerCapture(IV.pointerId)
                  } catch (jV) {}
                  if (null === this._pointA) this._pointA = {
                    x: IV.clientX,
                    y: IV.clientY,
                    pointerId: IV.pointerId,
                    type: IV.pointerType,
                    button: IV.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: IV.clientX,
                      y: IV.clientY,
                      pointerId: IV.pointerId,
                      type: IV.pointerType,
                      button: IV.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || SV || (this._currentMousePointerIdDown = IV.pointerId), this.onButtonDown(IV), VV || (IV.preventDefault(), PV && PV.focus())
                }
              }
            }, this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._pointerInput, ZV.e.POINTERDOWN | ZV.e.POINTERUP | ZV.e.POINTERMOVE | ZV.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, tV = 0, pV = null, this.onLostFocus()
            }, this._contextMenuBind = VV => this.onContextMenu(VV), PV && PV.addEventListener("contextmenu", this._contextMenuBind, !1);
            const fV = this.camera.xJ().QL().getHostWindow();
            fV && UV.i.RegisterTopRootEvents(fV, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const VV = this.camera.xJ().QL().getHostWindow();
              VV && UV.i.UnregisterTopRootEvents(VV, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const VV = this.camera.xJ().QL().getInputElement();
                VV && VV.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(VV, XV) {}
          onTouch(VV, XV, PV) {}
          onMultiTouch(VV, XV, PV, tV, pV, fV) {}
          onContextMenu(VV) {
            VV.preventDefault()
          }
          onButtonDown(VV) {}
          onButtonUp(VV) {}
          onLostFocus() {}
        }, (() => {
          const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          XV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: VV => "buttons" in VV,
              get: VV => VV.buttons,
              set: (VV, XV) => {
                VV.buttons = XV
              }
            },
            metadata: IV
          }, PV, fV), IV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IV
          })
        })(), VV
      })(),
      lV = (() => {
        var VV;
        let XV, PV, fV, IV = CV,
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        return VV = class extends IV {
          constructor() {
            super(...arguments), this.pinchZoom = (0, tV.k)(this, SV, !0), this.multiTouchPanning = ((0, tV.k)(this, gV), (0, tV.k)(this, jV, !0)), this.multiTouchPanAndZoom = ((0, tV.k)(this, ZV), (0, tV.k)(this, cV, !0)), this._isPinching = ((0, tV.k)(this, bV), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(VV, XV) {}
          _computeMultiTouchPanning(VV, XV) {}
          onMultiTouch(VV, XV, PV, tV, pV, fV) {
            0 === PV && null === pV || 0 === tV && null === fV || (this.multiTouchPanAndZoom ? (this._computePinchZoom(PV, tV), this._computeMultiTouchPanning(pV, fV)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(PV, tV), this._isPinching = !0) : this._computeMultiTouchPanning(pV, fV)) : this.multiTouchPanning ? this._computeMultiTouchPanning(pV, fV) : this.pinchZoom && this._computePinchZoom(PV, tV))
          }
          onButtonUp(VV) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(IV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: VV => "pinchZoom" in VV,
              get: VV => VV.pinchZoom,
              set: (VV, XV) => {
                VV.pinchZoom = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: VV => "multiTouchPanning" in VV,
              get: VV => VV.multiTouchPanning,
              set: (VV, XV) => {
                VV.multiTouchPanning = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, tV.j)(null, null, fV, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: VV => "multiTouchPanAndZoom" in VV,
              get: VV => VV.multiTouchPanAndZoom,
              set: (VV, XV) => {
                VV.multiTouchPanAndZoom = XV
              }
            },
            metadata: kV
          }, cV, bV), kV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          })
        })(), VV
      })(),
      EV = (() => {
        var VV;
        let XV, PV, fV, IV, SV, gV, jV, ZV = lV,
          cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [],
          nV = [],
          eV = [],
          sV = [],
          YV = [],
          UV = [],
          CV = [],
          EV = [],
          OV = [];
        return VV = class extends ZV {
          constructor() {
            super(...arguments), this.buttons = (0, tV.k)(this, cV, [0, 1, 2]), this.angularSensibilityX = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, 1e3)), this.angularSensibilityY = ((0, tV.k)(this, LV), (0, tV.k)(this, TV, 1e3)), this.pinchPrecision = ((0, tV.k)(this, wV), (0, tV.k)(this, nV, 12)), this.pinchDeltaPercentage = ((0, tV.k)(this, eV), (0, tV.k)(this, sV, 0)), this.useNaturalPinchZoom = ((0, tV.k)(this, YV), (0, tV.k)(this, UV, !1)), this.panningSensibility = ((0, tV.k)(this, CV), (0, tV.k)(this, EV, 1e3)), this.pinchInwards = ((0, tV.k)(this, OV), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(VV, XV) {
            if (VV && XV) {
              const PV = XV.x - VV.x,
                tV = XV.y - VV.y,
                pV = this.camera.movement.input.getEntry("pointer", "pan"),
                fV = pV?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== fV && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -PV * fV, this.camera.movement.panAccumulatedPixels.y += tV * fV)
            }
          }
          _computePinchZoom(XV, PV) {
            const tV = this.camera.radius || VV.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = tV * Math.sqrt(XV) / Math.sqrt(PV);
            else if (this.pinchDeltaPercentage) {
              const VV = .001 * (PV - XV) * tV * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += VV
            } else {
              const VV = (PV - XV) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += VV
            }
          }
          onTouch(VV, XV, PV) {
            const tV = this._activeEntry ?? (this.camera.QL().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (tV)
              if ("pan" === tV.interaction) {
                const VV = tV.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== VV && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -XV * VV, this.camera.movement.panAccumulatedPixels.y += PV * VV)
              } else if ("rotate" === tV.interaction) {
              const VV = tV.Z5 ?? tV.sensitivity ?? 1 / this.angularSensibilityX,
                pV = tV.Y5 ?? tV.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -XV * VV, this.camera.movement.rotationAccumulatedPixels.y += -PV * pV
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(VV, XV, PV, tV, pV, fV) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(tV) - Math.sqrt(PV)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(VV, XV, PV, tV, pV, fV)
          }
          onButtonDown(VV) {
            this._pointerConditions.button = VV.button, this._pointerModifiers.ctrl = VV.ctrlKey, this._pointerModifiers.alt = VV.altKey, this._pointerModifiers.shift = VV.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(VV)
          }
          onButtonUp(VV) {
            this._activeEntry = null, super.onButtonUp(VV)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: VV => "buttons" in VV,
              get: VV => VV.buttons,
              set: (VV, XV) => {
                VV.buttons = XV
              }
            },
            metadata: lV
          }, cV, bV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: VV => "angularSensibilityX" in VV,
              get: VV => VV.angularSensibilityX,
              set: (VV, XV) => {
                VV.angularSensibilityX = XV
              }
            },
            metadata: lV
          }, kV, LV), (0, tV.j)(null, null, fV, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: VV => "angularSensibilityY" in VV,
              get: VV => VV.angularSensibilityY,
              set: (VV, XV) => {
                VV.angularSensibilityY = XV
              }
            },
            metadata: lV
          }, TV, wV), (0, tV.j)(null, null, IV, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: VV => "pinchPrecision" in VV,
              get: VV => VV.pinchPrecision,
              set: (VV, XV) => {
                VV.pinchPrecision = XV
              }
            },
            metadata: lV
          }, nV, eV), (0, tV.j)(null, null, SV, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: VV => "pinchDeltaPercentage" in VV,
              get: VV => VV.pinchDeltaPercentage,
              set: (VV, XV) => {
                VV.pinchDeltaPercentage = XV
              }
            },
            metadata: lV
          }, sV, YV), (0, tV.j)(null, null, gV, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: VV => "useNaturalPinchZoom" in VV,
              get: VV => VV.useNaturalPinchZoom,
              set: (VV, XV) => {
                VV.useNaturalPinchZoom = XV
              }
            },
            metadata: lV
          }, UV, CV), (0, tV.j)(null, null, jV, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: VV => "panningSensibility" in VV,
              get: VV => VV.panningSensibility,
              set: (VV, XV) => {
                VV.panningSensibility = XV
              }
            },
            metadata: lV
          }, EV, OV), lV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lV
          })
        })(), VV.MinimumRadiusForPinch = .001, VV
      })();
    YV.d.ArcRotateCameraPointersInput = EV;
    var OV = PV(43512);
    let FV = (() => {
      var VV;
      let XV, PV, fV, SV, gV, jV, ZV, cV, bV, kV, LV, TV = [],
        wV = [],
        nV = [],
        eV = [],
        sV = [],
        YV = [],
        CV = [],
        lV = [],
        EV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [];
      return VV = class {
        constructor() {
          this.camera = (0, tV.k)(this, TV), this.keysUp = (0, tV.k)(this, wV, [38]), this.keysDown = ((0, tV.k)(this, nV), (0, tV.k)(this, eV, [40])), this.keysLeft = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, [37])), this.keysRight = ((0, tV.k)(this, CV), (0, tV.k)(this, lV, [39])), this.keysReset = ((0, tV.k)(this, EV), (0, tV.k)(this, FV, [220])), this.keysZoomIn = ((0, tV.k)(this, KV), (0, tV.k)(this, rV, [187, 107])), this.keysZoomOut = ((0, tV.k)(this, WV), (0, tV.k)(this, dV, [189, 109])), this.panningSensibility = ((0, tV.k)(this, aV), (0, tV.k)(this, iV, 50)), this.zoomingSensibility = ((0, tV.k)(this, zV), (0, tV.k)(this, uV, 25)), this.angularSpeed = ((0, tV.k)(this, vV), (0, tV.k)(this, DV, .01)), this._useAltToZoom = ((0, tV.k)(this, BV), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new IV.n, this._panDirection = new IV.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(VV) {
          this._useAltToZoom = VV, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const VV = this.camera.movement.input,
            XV = VV.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && XV ? VV.inputMap.splice(VV.inputMap.indexOf(XV), 1) : this._useAltToZoom && !XV && VV.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(VV) {
          VV = UV.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.xJ(), this._engine = this._scene.QL(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((XV => {
            const PV = XV.event;
            if (!PV.metaKey)
              if (XV.type === OV.e.KEYDOWN) {
                if (this._ctrlPressed = PV.ctrlKey, this._altPressed = PV.altKey, -1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysReset.indexOf(PV.keyCode) || -1 !== this.keysZoomIn.indexOf(PV.keyCode) || -1 !== this.keysZoomOut.indexOf(PV.keyCode)) {
                  -1 === this._keys.indexOf(PV.keyCode) && this._keys.push(PV.keyCode), PV.preventDefault && (VV || PV.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysReset.indexOf(PV.keyCode) || -1 !== this.keysZoomIn.indexOf(PV.keyCode) || -1 !== this.keysZoomOut.indexOf(PV.keyCode)) {
              const XV = this._keys.indexOf(PV.keyCode);
              XV >= 0 && this._keys.splice(XV, 1), PV.preventDefault && (VV || PV.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const VV = this.camera,
              XV = VV.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const PV = this._rotateDirection.set(0, 0),
              tV = this._panDirection.set(0, 0);
            let pV = 0,
              fV = 0;
            for (let IV = 0; IV < this._keys.length; IV++) {
              const SV = this._keys[IV];
              if (this._keyboardConditions.key = SV, -1 === this.keysReset.indexOf(SV)) {
                const VV = XV.resolveInteraction("keyboard", this._keyboardConditions);
                if (VV)
                  if ("pan" === VV.interaction) fV = Math.max(fV, VV.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(SV) ? tV.x -= 1 : -1 !== this.keysRight.indexOf(SV) ? tV.x += 1 : -1 !== this.keysUp.indexOf(SV) ? tV.y += 1 : -1 !== this.keysDown.indexOf(SV) && (tV.y -= 1);
                  else if ("zoom" === VV.interaction) {
                  const PV = VV.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(SV) || -1 !== this.keysZoomIn.indexOf(SV) ? XV.handlers.zoom(PV) : -1 === this.keysDown.indexOf(SV) && -1 === this.keysZoomOut.indexOf(SV) || XV.handlers.zoom(-PV)
                } else "rotate" === VV.interaction && (pV = Math.max(pV, VV.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(SV) ? PV.x -= 1 : -1 !== this.keysRight.indexOf(SV) ? PV.x += 1 : -1 !== this.keysUp.indexOf(SV) ? PV.y -= 1 : -1 !== this.keysDown.indexOf(SV) && (PV.y += 1))
              } - 1 !== this.keysReset.indexOf(SV) && VV.useInputToRestoreState && VV.restoreState()
            }
            0 === PV.x && 0 === PV.y || (PV.normalize().scaleInPlace(pV), XV.handlers.rotate(PV.x, PV.y)), 0 === tV.x && 0 === tV.y || (tV.normalize().scaleInPlace(fV), XV.handlers.pan(tV.x, tV.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], (0, tV.j)(VV, null, LV, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAltToZoom" in VV,
            get: VV => VV.useAltToZoom
          },
          metadata: IV
        }, null, TV), (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysUp" in VV,
            get: VV => VV.keysUp,
            set: (VV, XV) => {
              VV.keysUp = XV
            }
          },
          metadata: IV
        }, wV, nV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysDown" in VV,
            get: VV => VV.keysDown,
            set: (VV, XV) => {
              VV.keysDown = XV
            }
          },
          metadata: IV
        }, eV, sV), (0, tV.j)(null, null, fV, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysLeft" in VV,
            get: VV => VV.keysLeft,
            set: (VV, XV) => {
              VV.keysLeft = XV
            }
          },
          metadata: IV
        }, YV, CV), (0, tV.j)(null, null, SV, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRight" in VV,
            get: VV => VV.keysRight,
            set: (VV, XV) => {
              VV.keysRight = XV
            }
          },
          metadata: IV
        }, lV, EV), (0, tV.j)(null, null, gV, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysReset" in VV,
            get: VV => VV.keysReset,
            set: (VV, XV) => {
              VV.keysReset = XV
            }
          },
          metadata: IV
        }, FV, KV), (0, tV.j)(null, null, jV, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysZoomIn" in VV,
            get: VV => VV.keysZoomIn,
            set: (VV, XV) => {
              VV.keysZoomIn = XV
            }
          },
          metadata: IV
        }, rV, WV), (0, tV.j)(null, null, ZV, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysZoomOut" in VV,
            get: VV => VV.keysZoomOut,
            set: (VV, XV) => {
              VV.keysZoomOut = XV
            }
          },
          metadata: IV
        }, dV, aV), (0, tV.j)(null, null, cV, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: VV => "panningSensibility" in VV,
            get: VV => VV.panningSensibility,
            set: (VV, XV) => {
              VV.panningSensibility = XV
            }
          },
          metadata: IV
        }, iV, zV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: VV => "zoomingSensibility" in VV,
            get: VV => VV.zoomingSensibility,
            set: (VV, XV) => {
              VV.zoomingSensibility = XV
            }
          },
          metadata: IV
        }, uV, vV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: VV => "angularSpeed" in VV,
            get: VV => VV.angularSpeed,
            set: (VV, XV) => {
              VV.angularSpeed = XV
            }
          },
          metadata: IV
        }, DV, BV), IV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IV
        })
      })(), VV
    })();
    YV.d.ArcRotateCameraKeyboardMoveInput = FV;
    var KV = PV(40651),
      rV = PV(43520);
    let WV = (() => {
      var VV;
      let XV, PV, fV, gV = [],
        jV = [],
        cV = [],
        kV = [],
        LV = [],
        TV = [];
      return VV = class {
        constructor() {
          this.wheelPrecision = (0, tV.k)(this, gV, 3), this.zoomToMouseLocation = ((0, tV.k)(this, jV), (0, tV.k)(this, cV, !1)), this.wheelDeltaPercentage = ((0, tV.k)(this, kV), (0, tV.k)(this, LV, 0)), this.customComputeDeltaFromMouseWheel = ((0, tV.k)(this, TV), null), this._viewOffset = new IV.o(0, 0, 0), this._globalOffset = new IV.o(0, 0, 0), this._inertialPanning = IV.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(VV, XV) {
          let PV;
          const tV = .01 * VV * this.wheelDeltaPercentage * XV;
          return PV = VV > 0 ? tV / (1 + this.wheelDeltaPercentage) : tV * (1 + this.wheelDeltaPercentage), PV
        }
        attachControl(VV) {
          VV = UV.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = XV => {
            if (XV.type !== ZV.e.POINTERWHEEL) return;
            const PV = XV.event;
            let tV;
            const pV = PV.deltaMode === rV.b.DOM_DELTA_LINE ? 40 : 1,
              fV = -PV.deltaY * pV;
            if (this.customComputeDeltaFromMouseWheel) tV = this.customComputeDeltaFromMouseWheel(fV, this, PV);
            else if (this.wheelDeltaPercentage) {
              if (tV = this._computeDeltaFromMouseWheelLegacyEvent(fV, this.camera.radius), tV > 0) {
                const VV = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let XV = this.camera.radius,
                  PV = VV + tV;
                for (let tV = 0; tV < 20 && !(XV <= PV) && !(Math.abs(PV * this.camera.inertia) < .001); tV++) XV -= PV, PV *= this.camera.inertia;
                XV = (0, SV.Clamp)(XV, 0, Number.MAX_VALUE), tV = this._computeDeltaFromMouseWheelLegacyEvent(fV, XV)
              }
            } else {
              const VV = this.camera.movement.input.getEntry("wheel", "zoom");
              tV = fV * (VV?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            tV && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(tV)) : this.camera.movement.zoomAccumulatedPixels += tV), PV.preventDefault && (VV || PV.preventDefault())
          }, this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._wheel, ZV.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.KXV(0)
        }
        detachControl() {
          this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const VV = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(VV.inertialAlphaOffset) + Math.abs(VV.inertialBetaOffset) + Math.abs(VV.inertialRadiusOffset)) {
            this._updateHitPlane(), VV.target.addInPlace(this._inertialPanning), VV.radius -= this._zoomToMouseRadiusOffset;
            const XV = VV.movement.getFrameIndependentDecay(VV.inertia);
            this._inertialPanning.scaleInPlace(XV), this._zoomToMouseRadiusOffset *= XV, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < bV.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const VV = this.camera,
            XV = VV.target.subtract(VV.position);
          this._hitPlane = KV.d.FromPositionAndNormal(VV.target, XV)
        }
        _getPosition() {
          const VV = this.camera,
            XV = VV.xJ(),
            PV = XV.createPickingRay(XV.pointerX, XV.pointerY, IV.b.Identity(), VV, !1);
          0 === VV.targetScreenOffset.x && 0 === VV.targetScreenOffset.y || (this._viewOffset.set(VV.targetScreenOffset.x, VV.targetScreenOffset.y, 0), VV.getViewMatrix().invertToRef(VV._cameraTransformMatrix), this._globalOffset = IV.o.TransformNormal(this._viewOffset, VV._cameraTransformMatrix), PV.origin.addInPlace(this._globalOffset));
          let tV = 0;
          return this._hitPlane && (tV = PV.intersectsPlane(this._hitPlane) ?? 0), PV.origin.addInPlace(PV.direction.scaleInPlace(tV))
        }
        _zoomToMouse(VV) {
          const XV = this.camera,
            PV = 1 - XV.inertia,
            tV = XV.movement.getFrameIndependentInputScale(XV.inertia);
          if (XV.lowerRadiusLimit) {
            const pV = XV.lowerRadiusLimit ?? 0;
            XV.radius - (this._zoomToMouseRadiusOffset + VV * tV) / PV < pV && (VV = ((XV.radius - pV) * PV - this._zoomToMouseRadiusOffset) / tV)
          }
          if (XV.upperRadiusLimit) {
            const pV = XV.upperRadiusLimit ?? 0;
            XV.radius - (this._zoomToMouseRadiusOffset + VV * tV) / PV > pV && (VV = ((XV.radius - pV) * PV - this._zoomToMouseRadiusOffset) / tV)
          }
          const pV = VV / PV / XV.radius,
            fV = this._getPosition(),
            SV = IV.l.hL[6];
          fV.subtractToRef(XV.target, SV), SV.scaleInPlace(pV), SV.scaleInPlace(PV), SV.scaleInPlace(tV), this._inertialPanning.addInPlace(SV), this._zoomToMouseRadiusOffset += VV * tV
        }
        _zeroIfClose(VV) {
          Math.abs(VV.x) < bV.e && (VV.x = 0), Math.abs(VV.y) < bV.e && (VV.y = 0), Math.abs(VV.z) < bV.e && (VV.z = 0)
        }
      }, (() => {
        const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelPrecision" in VV,
            get: VV => VV.wheelPrecision,
            set: (VV, XV) => {
              VV.wheelPrecision = XV
            }
          },
          metadata: IV
        }, gV, jV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: VV => "zoomToMouseLocation" in VV,
            get: VV => VV.zoomToMouseLocation,
            set: (VV, XV) => {
              VV.zoomToMouseLocation = XV
            }
          },
          metadata: IV
        }, cV, kV), (0, tV.j)(null, null, fV, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelDeltaPercentage" in VV,
            get: VV => VV.wheelDeltaPercentage,
            set: (VV, XV) => {
              VV.wheelDeltaPercentage = XV
            }
          },
          metadata: IV
        }, LV, TV), IV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IV
        })
      })(), VV
    })();
    YV.d.ArcRotateCameraMouseWheelInput = WV;
    var dV, aV, iV = PV(43221);
    class zV extends YV.h {
      constructor(VV) {
        super(VV)
      }
      addMouseWheel() {
        return this.add(new WV), this
      }
      addPointers() {
        return this.add(new EV), this
      }
      addKeyboard() {
        return this.add(new FV), this
      }
    }(dV = zV.prototype).addVRDeviceOrientation ?? (dV.addVRDeviceOrientation = (0, iV.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (aV = zV.prototype).addGamepad ?? (aV.addGamepad = (0, iV.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var uV = PV(40011),
      vV = PV(43560),
      DV = PV(43563);
    class BV extends vV.b {
      constructor(VV, XV, PV) {
        super(VV, XV, PV), this.input = new DV.c({
          pan: (VV, XV) => {
            this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += XV
          },
          rotate: (VV, XV) => {
            this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += XV
          },
          zoom: VV => {
            this.zoomAccumulatedPixels += VV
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

    function QV(VV, XV) {
      return isNaN(VV) ? XV : VV
    }
    let oV = (() => {
        var VV;
        let XV, PV, gV, ZV, cV, LV, TV, YV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, uV, vV, DV, oV, hV, qV, GV, JV, NV, RV = sV.h,
          MV = [],
          AV = [],
          yV = [],
          xV = [],
          HV = [],
          mV = [],
          VX = [],
          XX = [],
          PX = [],
          tX = [],
          pX = [],
          fX = [],
          IX = [],
          SX = [],
          gX = [],
          jX = [],
          ZX = [],
          cX = [],
          bX = [],
          kX = [],
          LX = [],
          TX = [],
          wX = [],
          nX = [],
          eX = [],
          sX = [],
          YX = [],
          UX = [],
          CX = [],
          lX = [],
          EX = [],
          OX = [],
          FX = [],
          KX = [],
          rX = [],
          WX = [],
          dX = [],
          aX = [],
          iX = [],
          zX = [],
          uX = [],
          vX = [],
          DX = [],
          BX = [],
          QX = [],
          oX = [],
          hX = [];
        return VV = class extends RV {
          get target() {
            return this.Wc
          }
          set target(VV) {
            this.setTarget(VV)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(VV) {
            VV && this.setTarget(VV)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(VV) {
            this.setPosition(VV)
          }
          set upVector(VV) {
            this._upToYMatrix || (this._yToUpMatrix = new IV.b, this._upToYMatrix = new IV.b, this._upVector = IV.o.Zero()), VV.normalize(), this._upVector.oB(VV), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            IV.b.RotationAlignToRef(IV.o.UpReadOnly, this._upVector, this._yToUpMatrix), IV.b.RotationAlignToRef(this._upVector, IV.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const VV = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(VV) < this._rotationEpsilon ? 0 : VV
          }
          set inertialAlphaOffset(VV) {
            this._inertialAlphaOffset = VV, 0 === VV && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const VV = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(VV) < this._rotationEpsilon ? 0 : VV
          }
          set inertialBetaOffset(VV) {
            this._inertialBetaOffset = VV, 0 === VV && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const VV = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(VV) < this._rotationEpsilon ? 0 : VV
          }
          set inertialRadiusOffset(VV) {
            this._inertialRadiusOffset = VV, 0 === VV && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(VV) {
            this._panningInertia = VV, this.movement && (this.movement.panInertia = VV)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(VV) {
            this._inertia = VV, this.movement && (this.movement.rotationInertia = VV, this.movement.zoomInertia = VV)
          }
          get angularSensibilityX() {
            const VV = this.inputs.attached.pointers;
            return VV ? VV.angularSensibilityX : 0
          }
          set angularSensibilityX(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.angularSensibilityX = VV)
          }
          get angularSensibilityY() {
            const VV = this.inputs.attached.pointers;
            return VV ? VV.angularSensibilityY : 0
          }
          set angularSensibilityY(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.angularSensibilityY = VV)
          }
          get pinchPrecision() {
            const VV = this.inputs.attached.pointers;
            return VV ? VV.pinchPrecision : 0
          }
          set pinchPrecision(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.pinchPrecision = VV)
          }
          get pinchDeltaPercentage() {
            const VV = this.inputs.attached.pointers;
            return VV ? VV.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.pinchDeltaPercentage = VV)
          }
          get useNaturalPinchZoom() {
            const VV = this.inputs.attached.pointers;
            return !!VV && VV.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.useNaturalPinchZoom = VV)
          }
          get panningSensibility() {
            const VV = this.inputs.attached.pointers;
            return VV ? VV.panningSensibility : 0
          }
          set panningSensibility(VV) {
            const XV = this.inputs.attached.pointers;
            XV && (XV.panningSensibility = VV)
          }
          get keysUp() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysUp : []
          }
          set keysUp(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysUp = VV)
          }
          get keysDown() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysDown : []
          }
          set keysDown(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysDown = VV)
          }
          get keysLeft() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysLeft : []
          }
          set keysLeft(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysLeft = VV)
          }
          get keysRight() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRight : []
          }
          set keysRight(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRight = VV)
          }
          get wheelPrecision() {
            const VV = this.inputs.attached.mousewheel;
            return VV ? VV.wheelPrecision : 0
          }
          set wheelPrecision(VV) {
            const XV = this.inputs.attached.mousewheel;
            XV && (XV.wheelPrecision = VV)
          }
          get zoomToMouseLocation() {
            const VV = this.inputs.attached.mousewheel;
            return !!VV && VV.zoomToMouseLocation
          }
          set zoomToMouseLocation(VV) {
            const XV = this.inputs.attached.mousewheel;
            XV && (XV.zoomToMouseLocation = VV)
          }
          get wheelDeltaPercentage() {
            const VV = this.inputs.attached.mousewheel;
            return VV ? VV.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(VV) {
            const XV = this.inputs.attached.mousewheel;
            XV && (XV.wheelDeltaPercentage = VV)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(VV) {
            this._useCtrlForPanningInternal = VV;
            const XV = this.movement.input,
              PV = XV.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !VV && PV ? XV.inputMap.splice(XV.inputMap.indexOf(PV), 1) : VV && !PV && XV.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const tV = XV.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !VV && tV ? XV.inputMap.splice(XV.inputMap.indexOf(tV), 1) : VV && !tV && XV.addEntry({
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
          set _panningMouseButton(VV) {
            this._panningMouseButtonInternal = VV;
            const XV = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            XV && (XV.button = VV)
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
          set useBouncingBehavior(VV) {
            VV !== this.useBouncingBehavior && (VV ? (this._bouncingBehavior = new wV, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(VV) {
            VV !== this.useFramingBehavior && (VV ? (this._framingBehavior = new nV, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(VV) {
            VV !== this.useAutoRotationBehavior && (VV ? (this._autoRotationBehavior = new kV, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(VV, XV, PV, pV, SV, gV) {
            var jV;
            let ZV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(VV, IV.o.Zero(), gV, ZV), jV = this, this.alpha = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, void 0)), this.beta = ((0, tV.k)(this, yV), (0, tV.k)(this, xV, void 0)), this.radius = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, void 0)), this.overrideCloneAlphaBetaRadius = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, void 0)), this.Wc = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, void 0)), this._targetHost = ((0, tV.k)(this, pX), (0, tV.k)(this, fX, void 0)), this._upToYMatrix = (0, tV.k)(this, IX), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, tV.k)(this, SX, null), this.upperAlphaLimit = ((0, tV.k)(this, gX), (0, tV.k)(this, jX, null)), this.lowerBetaLimit = ((0, tV.k)(this, ZX), (0, tV.k)(this, cX, .01)), this.upperBetaLimit = ((0, tV.k)(this, bX), (0, tV.k)(this, kX, Math.PI - .01)), this.lowerRadiusLimit = ((0, tV.k)(this, LX), (0, tV.k)(this, TX, null)), this.upperRadiusLimit = ((0, tV.k)(this, wX), (0, tV.k)(this, nX, null)), this.lowerTargetYLimit = ((0, tV.k)(this, eX), (0, tV.k)(this, sX, -1 / 0)), this.inertialPanningX = ((0, tV.k)(this, YX), (0, tV.k)(this, UX, 0)), this.inertialPanningY = ((0, tV.k)(this, CX), (0, tV.k)(this, lX, 0)), this.pinchToPanMaxDistance = ((0, tV.k)(this, EX), (0, tV.k)(this, OX, 20)), this.panningDistanceLimit = ((0, tV.k)(this, FX), (0, tV.k)(this, KX, null)), this.panningOriginTarget = ((0, tV.k)(this, rX), (0, tV.k)(this, WX, IV.o.Zero())), this._panningInertia = ((0, tV.k)(this, dX), .9), this._inertia = .9, this.zoomOnFactor = (0, tV.k)(this, aX, 1), this.targetScreenOffset = ((0, tV.k)(this, iX), (0, tV.k)(this, zX, IV.n.Zero())), this.allowUpsideDown = ((0, tV.k)(this, uX), (0, tV.k)(this, vX, !0)), this.useInputToRestoreState = ((0, tV.k)(this, DX), (0, tV.k)(this, BX, !0)), this.restoreStateInterpolationFactor = ((0, tV.k)(this, QX), (0, tV.k)(this, oX, 0)), this._currentInterpolationFactor = ((0, tV.k)(this, hX), 0), this._viewMatrix = new IV.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new IV.o(1, 1, 0), this._transformedDirection = new IV.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new fV.b, this.checkCollisions = !1, this.collisionRadius = new IV.o(.5, .5, .5), this._previousPosition = IV.o.Zero(), this._collisionVelocity = IV.o.Zero(), this._newPosition = IV.o.Zero(), this._computationVector = IV.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new IV.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new IV.n(NaN, NaN), this._onCollisionPositionChange = function(VV, XV) {
              let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              PV ? (jV.setPosition(XV), jV.ub && jV.ub(PV)) : jV._previousPosition.oB(jV._position);
              const tV = Math.cos(jV.alpha),
                pV = Math.sin(jV.alpha),
                fV = Math.cos(jV.beta);
              let IV = Math.sin(jV.beta);
              0 === IV && (IV = 1e-4);
              const SV = jV._getTargetPosition();
              jV._computationVector.IPV(jV.radius * tV * IV, jV.radius * fV, jV.radius * pV * IV), SV.addToRef(jV._computationVector, jV._newPosition), jV._position.oB(jV._newPosition);
              let gV = jV.upVector;
              jV.allowUpsideDown && jV.beta < 0 && (gV = gV.clone(), gV = gV.GL()), jV._computeViewMatrix(jV._position, SV, gV), jV._viewMatrix.addAtIndex(12, jV.targetScreenOffset.x), jV._viewMatrix.addAtIndex(13, jV.targetScreenOffset.y), jV._collisionTriggered = !1
            }, this.Wc = IV.o.Zero(), SV && this.setTarget(SV), this.alpha = XV, this.beta = PV, this.radius = pV, this.getViewMatrix(), this.inputs = new zV(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new BV(this.xJ(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Wc = new IV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = IV.n.Zero()
          }
          _updateCache(VV) {
            VV || super._updateCache(), this._cache.Wc.oB(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.oB(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const VV = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? VV.addToRef(this._targetBoundingCenter, this.Wc) : this.Wc.oB(VV)
            }
            const VV = this._getLockedTargetPosition();
            return VV || this.Wc
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > bV.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              fV = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != fV ? this._currentInterpolationFactor = fV : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = QV(VV, this._goalAlpha), this._goalBeta = QV(XV, this._goalBeta), this._goalRadius = QV(PV, this._goalRadius), this._goalTarget.set(QV(tV.x, this._goalTarget.x), QV(tV.y, this._goalTarget.y), QV(tV.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(QV(pV.x, this._goalTargetScreenOffset.x), QV(pV.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, SV.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, SV.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, SV.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, SV.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Wc.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(VV, XV) {
            let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const pV = arguments;
            XV = UV.i.BackCompatCameraNoPreventDefault(pV), this._useCtrlForPanning = PV, this._panningMouseButton = tV, "boolean" === typeof pV[0] && (pV.length > 1 && (this._useCtrlForPanning = pV[1]), pV.length > 2 && (this._panningMouseButton = pV[2])), this.inputs.attachElement(XV), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(VV, XV, PV) {
            const tV = this.invertRotation ? -1 : 1;
            let pV = VV * this._calculateHandednessMultiplier();
            this.beta < 0 && (pV *= -1), this.alpha += pV * tV, this.beta += XV * tV, this.radius -= PV
          }
          _applyPanDelta(VV, XV) {
            const PV = IV.l.hL[0].IPV(VV, XV, XV);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), PV.multiplyInPlace(this.panningAxis), IV.o.TransformNormalToRef(PV, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const VV = this.upVector,
                XV = IV.o.CrossToRef(this._transformedDirection, VV, this._transformedDirection);
              IV.o.CrossToRef(VV, XV, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Wc);
                IV.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Wc.oB(this._transformedDirection)
              } else {
                if (this.parent) {
                  const VV = IV.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(VV), VV.transposeToRef(VV), IV.o.TransformCoordinatesToRef(this._transformedDirection, VV, this._transformedDirection)
                }
                this.Wc.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let VV = !1;
            this.movement.computeCurrentFrameDeltas();
            const XV = this.movement.rotationDeltaCurrentFrame,
              PV = this.movement.zoomDeltaCurrentFrame,
              tV = this.movement.panDeltaCurrentFrame;
            if (0 === XV.x && 0 === XV.y && 0 === PV && 0 === tV.x && 0 === tV.y || (VV = !0, 0 === XV.x && 0 === XV.y && 0 === PV || this._applyRotationAndZoomDelta(XV.x, XV.y, PV), 0 === tV.x && 0 === tV.y || this._applyPanDelta(tV.x, tV.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), VV = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const XV = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < XV && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < XV && (this.inertialPanningY = 0), VV = !0
            }
            if (VV) this.stopInterpolation();
            else if (this._isInterpolating) {
              let VV = !1;
              const XV = this._scene.QL().getDeltaTime() / 1e3,
                PV = 1 - Math.pow(2, -XV / this._currentInterpolationFactor),
                tV = QV(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const XV = IV.l.hL[0].set(QV(this._goalTarget.x, this.Wc.x), QV(this._goalTarget.y, this.Wc.y), QV(this._goalTarget.z, this.Wc.z));
                IV.o.LerpToRef(this.target, XV, PV, this.Wc), 10 * IV.o.Distance(this.target, XV) / tV < bV.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.oB(XV), this.setTarget(this.target, !1, !0, !0)) : VV = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const XV = IV.f.RotationAlphaBetaGammaToRef(QV(this._goalAlpha, this.alpha), QV(this._goalBeta, this.beta), 0, IV.l.Quaternion[0]),
                  tV = IV.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, IV.l.Quaternion[1]),
                  pV = IV.f.SlerpToRef(tV, XV, PV, IV.l.Quaternion[2]);
                pV.normalize();
                const fV = pV.toAlphaBetaGammaToRef(IV.l.hL[0]);
                if (this.alpha = fV.x, this.beta = fV.y, pV.isApprox(XV, bV.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const VV = XV.toAlphaBetaGammaToRef(IV.l.hL[0]);
                  this.alpha = VV.x, this.beta = VV.y
                } else VV = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (tV - this.radius) * PV, Math.abs(tV / this.radius - 1) < bV.e ? (this._goalRadius = NaN, this.radius = tV) : VV = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const XV = IV.l.Vector2[0].set(QV(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), QV(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                IV.n.LerpToRef(this.targetScreenOffset, XV, PV, this.targetScreenOffset), IV.n.Distance(this.targetScreenOffset, XV) < bV.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.oB(XV)) : VV = !0
              }
              this._isInterpolating = VV
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || IV.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const VV = this.alpha;
            var XV, PV;
            this.alpha = function(VV) {
              let XV = Math.PI / 2;
              return 0 === VV.x && 0 === VV.z || (XV = Math.acos(VV.x / Math.sqrt(Math.pow(VV.x, 2) + Math.pow(VV.z, 2)))), VV.z < 0 && (XV = 2 * Math.PI - XV), XV
            }(this._computationVector), this.beta = (XV = this._computationVector.y, PV = this.radius, Math.acos(XV / PV));
            const tV = Math.round((VV - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * tV * Math.PI, this._checkLimits()
          }
          setPosition(VV) {
            this._position.equals(VV) || (this._position.oB(VV), this.rebuildAnglesAndRadius())
          }
          setTarget(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (tV = this.overrideCloneAlphaBetaRadius ?? tV, VV.computeWorldMatrix) XV && VV.oR ? this._targetBoundingCenter = VV.oR().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, VV.computeWorldMatrix(), this._targetHost = VV, this.Wc = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const XV = VV,
                tV = this._getTargetPosition();
              if (tV && !PV && tV.equals(XV)) return;
              this._targetHost = null, this.Wc = XV, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            tV || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const VV = Math.cos(this.alpha),
              XV = Math.sin(this.alpha),
              PV = Math.cos(this.beta);
            let tV = Math.sin(this.beta);
            0 === tV && (tV = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const pV = this._getTargetPosition();
            if (this._computationVector.IPV(this.radius * VV * tV, this.radius * PV, this.radius * XV * tV), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || IV.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), pV.addToRef(this._computationVector, this._newPosition), this.xJ().collisionsEnabled && this.checkCollisions) {
              const VV = this.xJ().collisionCoordinator;
              this._collider || (this._collider = VV.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, VV.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.oB(this._newPosition);
              let VV = this.upVector;
              this.allowUpsideDown && tV < 0 && (VV = VV.GL()), this._computeViewMatrix(this._position, pV, VV), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.oB(pV), this._viewMatrix
          }
          zoomOn(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            VV = VV || this.xJ().meshes;
            const PV = jV.e.MinMax(VV);
            let tV = this._calculateLowerRadiusFromModelBoundingSphere(PV.min, PV.max);
            if (tV = Math.max(Math.min(tV, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = tV * this.zoomOnFactor, this.mode === eV.e.ORTHOGRAPHIC_CAMERA) {
              const VV = this.xJ().QL().getAspectRatio(this),
                XV = tV * this.zoomOnFactor / 2;
              this.orthoLeft = -XV * VV, this.orthoRight = XV * VV, this.orthoBottom = -XV, this.orthoTop = XV
            }
            this.focusOn({
              min: PV.min,
              max: PV.max,
              distance: tV
            }, XV)
          }
          focusOn(VV) {
            let XV, PV, tV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === VV.min) {
              const tV = VV || this.xJ().meshes;
              XV = jV.e.MinMax(tV), PV = IV.o.Distance(XV.min, XV.max)
            } else {
              XV = VV, PV = VV.distance
            }
            this.Wc = jV.e.Center(XV), tV || (this.maxZ = 2 * PV)
          }
          createRigCamera(XV, PV) {
            let tV = 0;
            switch (this.cameraRigMode) {
              case eV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case eV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case eV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case eV.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case eV.e.RIG_MODE_VR:
                tV = this._cameraRigParams.stereoHalfAngle * (0 === PV ? 1 : -1);
                break;
              case eV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                tV = this._cameraRigParams.stereoHalfAngle * (0 === PV ? -1 : 1)
            }
            const pV = new VV(XV, this.alpha + tV, this.beta, this.radius, this.Wc, this.xJ());
            return pV._cameraRigParams = {}, pV.isRigCamera = !0, pV.rigParent = this, pV.upVector = this.upVector, pV.mode = this.mode, pV.orthoLeft = this.orthoLeft, pV.orthoRight = this.orthoRight, pV.orthoBottom = this.orthoBottom, pV.orthoTop = this.orthoTop, pV
          }
          _updateRigCameras() {
            const VV = this._rigCameras[0],
              XV = this._rigCameras[1];
            switch (VV.beta = XV.beta = this.beta, this.cameraRigMode) {
              case eV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case eV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case eV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case eV.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case eV.e.RIG_MODE_VR:
                VV.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, XV.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case eV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                VV.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, XV.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const tV = IV.o.Distance(VV, XV),
              pV = this.xJ().QL().getAspectRatio(this),
              fV = Math.tan(this.fov / 2),
              SV = fV * pV,
              gV = .5 * tV * PV,
              jV = gV * Math.sqrt(1 + 1 / (SV * SV)),
              ZV = gV * Math.sqrt(1 + 1 / (fV * fV));
            return Math.max(jV, ZV)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(RV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], gV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.G)("target")], LV = [(0, pV.z)("targetHost")], TV = [(0, pV.K)()], YV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.K)()], EV = [(0, pV.K)()], OV = [(0, pV.K)()], FV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], dV = [(0, pV.K)()], aV = [(0, pV.K)()], iV = [(0, pV.K)()], uV = [(0, pV.K)()], vV = [(0, pV.G)()], DV = [(0, pV.K)()], oV = [(0, pV.K)()], hV = [(0, pV.K)()], qV = [(0, pV.D)()], GV = [(0, pV.K)()], JV = [(0, pV.K)()], NV = [(0, pV.K)()], (0, tV.j)(VV, null, TV, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "inertialAlphaOffset" in VV,
              get: VV => VV.inertialAlphaOffset
            },
            metadata: fV
          }, null, MV), (0, tV.j)(VV, null, YV, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "inertialBetaOffset" in VV,
              get: VV => VV.inertialBetaOffset
            },
            metadata: fV
          }, null, MV), (0, tV.j)(VV, null, CV, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "inertialRadiusOffset" in VV,
              get: VV => VV.inertialRadiusOffset
            },
            metadata: fV
          }, null, MV), (0, tV.j)(VV, null, DV, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: VV => "panningInertia" in VV,
              get: VV => VV.panningInertia
            },
            metadata: fV
          }, null, MV), (0, tV.j)(VV, null, oV, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: VV => "zoomToMouseLocation" in VV,
              get: VV => VV.zoomToMouseLocation
            },
            metadata: fV
          }, null, MV), (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "alpha" in VV,
              get: VV => VV.alpha,
              set: (VV, XV) => {
                VV.alpha = XV
              }
            },
            metadata: fV
          }, AV, yV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: VV => "beta" in VV,
              get: VV => VV.beta,
              set: (VV, XV) => {
                VV.beta = XV
              }
            },
            metadata: fV
          }, xV, HV), (0, tV.j)(null, null, gV, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: VV => "radius" in VV,
              get: VV => VV.radius,
              set: (VV, XV) => {
                VV.radius = XV
              }
            },
            metadata: fV
          }, mV, VX), (0, tV.j)(null, null, ZV, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: VV => "overrideCloneAlphaBetaRadius" in VV,
              get: VV => VV.overrideCloneAlphaBetaRadius,
              set: (VV, XV) => {
                VV.overrideCloneAlphaBetaRadius = XV
              }
            },
            metadata: fV
          }, XX, PX), (0, tV.j)(null, null, cV, {
            kind: "field",
            name: "Wc",
            static: !1,
            private: !1,
            access: {
              has: VV => "Wc" in VV,
              get: VV => VV.Wc,
              set: (VV, XV) => {
                VV.Wc = XV
              }
            },
            metadata: fV
          }, tX, pX), (0, tV.j)(null, null, LV, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: VV => "_targetHost" in VV,
              get: VV => VV._targetHost,
              set: (VV, XV) => {
                VV._targetHost = XV
              }
            },
            metadata: fV
          }, fX, IX), (0, tV.j)(null, null, lV, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "lowerAlphaLimit" in VV,
              get: VV => VV.lowerAlphaLimit,
              set: (VV, XV) => {
                VV.lowerAlphaLimit = XV
              }
            },
            metadata: fV
          }, SX, gX), (0, tV.j)(null, null, EV, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "upperAlphaLimit" in VV,
              get: VV => VV.upperAlphaLimit,
              set: (VV, XV) => {
                VV.upperAlphaLimit = XV
              }
            },
            metadata: fV
          }, jX, ZX), (0, tV.j)(null, null, OV, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "lowerBetaLimit" in VV,
              get: VV => VV.lowerBetaLimit,
              set: (VV, XV) => {
                VV.lowerBetaLimit = XV
              }
            },
            metadata: fV
          }, cX, bX), (0, tV.j)(null, null, FV, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "upperBetaLimit" in VV,
              get: VV => VV.upperBetaLimit,
              set: (VV, XV) => {
                VV.upperBetaLimit = XV
              }
            },
            metadata: fV
          }, kX, LX), (0, tV.j)(null, null, KV, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "lowerRadiusLimit" in VV,
              get: VV => VV.lowerRadiusLimit,
              set: (VV, XV) => {
                VV.lowerRadiusLimit = XV
              }
            },
            metadata: fV
          }, TX, wX), (0, tV.j)(null, null, rV, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "upperRadiusLimit" in VV,
              get: VV => VV.upperRadiusLimit,
              set: (VV, XV) => {
                VV.upperRadiusLimit = XV
              }
            },
            metadata: fV
          }, nX, eX), (0, tV.j)(null, null, WV, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "lowerTargetYLimit" in VV,
              get: VV => VV.lowerTargetYLimit,
              set: (VV, XV) => {
                VV.lowerTargetYLimit = XV
              }
            },
            metadata: fV
          }, sX, YX), (0, tV.j)(null, null, dV, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: VV => "inertialPanningX" in VV,
              get: VV => VV.inertialPanningX,
              set: (VV, XV) => {
                VV.inertialPanningX = XV
              }
            },
            metadata: fV
          }, UX, CX), (0, tV.j)(null, null, aV, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: VV => "inertialPanningY" in VV,
              get: VV => VV.inertialPanningY,
              set: (VV, XV) => {
                VV.inertialPanningY = XV
              }
            },
            metadata: fV
          }, lX, EX), (0, tV.j)(null, null, iV, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: VV => "pinchToPanMaxDistance" in VV,
              get: VV => VV.pinchToPanMaxDistance,
              set: (VV, XV) => {
                VV.pinchToPanMaxDistance = XV
              }
            },
            metadata: fV
          }, OX, FX), (0, tV.j)(null, null, uV, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: VV => "panningDistanceLimit" in VV,
              get: VV => VV.panningDistanceLimit,
              set: (VV, XV) => {
                VV.panningDistanceLimit = XV
              }
            },
            metadata: fV
          }, KX, rX), (0, tV.j)(null, null, vV, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: VV => "panningOriginTarget" in VV,
              get: VV => VV.panningOriginTarget,
              set: (VV, XV) => {
                VV.panningOriginTarget = XV
              }
            },
            metadata: fV
          }, WX, dX), (0, tV.j)(null, null, hV, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: VV => "zoomOnFactor" in VV,
              get: VV => VV.zoomOnFactor,
              set: (VV, XV) => {
                VV.zoomOnFactor = XV
              }
            },
            metadata: fV
          }, aX, iX), (0, tV.j)(null, null, qV, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "targetScreenOffset" in VV,
              get: VV => VV.targetScreenOffset,
              set: (VV, XV) => {
                VV.targetScreenOffset = XV
              }
            },
            metadata: fV
          }, zX, uX), (0, tV.j)(null, null, GV, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: VV => "allowUpsideDown" in VV,
              get: VV => VV.allowUpsideDown,
              set: (VV, XV) => {
                VV.allowUpsideDown = XV
              }
            },
            metadata: fV
          }, vX, DX), (0, tV.j)(null, null, JV, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: VV => "useInputToRestoreState" in VV,
              get: VV => VV.useInputToRestoreState,
              set: (VV, XV) => {
                VV.useInputToRestoreState = XV
              }
            },
            metadata: fV
          }, BX, QX), (0, tV.j)(null, null, NV, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: VV => "restoreStateInterpolationFactor" in VV,
              get: VV => VV.restoreStateInterpolationFactor,
              set: (VV, XV) => {
                VV.restoreStateInterpolationFactor = XV
              }
            },
            metadata: fV
          }, oX, hX), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      hV = !1;
    hV || (hV = !0, gV.e.AddNodeConstructor("ArcRotateCamera", ((VV, XV) => () => new oV(VV, 0, 0, 1, IV.o.Zero(), XV))), (0, uV.g)("BABYLON.ArcRotateCamera", oV))
  },
  43570: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.e
    });
    var tV = PV(43573);
    (0, tV.f)()
  },
  43573: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      f: () => bV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(40089),
      SV = PV(43582),
      gV = PV(43549),
      jV = PV(40011);
    let ZV = (() => {
        var VV;
        let XV, PV, gV = SV.e,
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        return VV = class extends gV {
          constructor(VV, XV, PV, pV) {
            super(VV, PV, pV), this.groundColor = (0, tV.k)(this, jV, new IV.d(0, 0, 0)), this.direction = ((0, tV.k)(this, ZV), (0, tV.k)(this, cV, void 0)), (0, tV.k)(this, bV), this.direction = XV || fV.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(VV) {
            return this.direction = fV.o.Normalize(VV.subtract(fV.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", PV.x, PV.y, PV.z, 0, XV), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), XV), this
          }
          transferToNodeMaterialEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return VV.setFloat3(XV, PV.x, PV.y, PV.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = fV.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return SV.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(VV, XV) {
            VV["HEMILIGHT" + XV] = !0
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(gV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.n)()], PV = [(0, pV.G)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "groundColor" in VV,
              get: VV => VV.groundColor,
              set: (VV, XV) => {
                VV.groundColor = XV
              }
            },
            metadata: fV
          }, jV, ZV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: VV => "direction" in VV,
              get: VV => VV.direction,
              set: (VV, XV) => {
                VV.direction = XV
              }
            },
            metadata: fV
          }, cV, bV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      cV = !1;

    function bV() {
      cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);