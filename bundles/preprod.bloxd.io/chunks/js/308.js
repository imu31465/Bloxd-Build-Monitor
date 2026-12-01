export const id = 308;
export const ids = [308];
export const modules = {
  43696: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => BF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39429),
      WF = pF(39410),
      tF = pF(39433),
      KF = pF(43015),
      zF = pF(43187),
      CF = pF(42975),
      qF = pF(42717),
      gF = pF(39416);
    class iF {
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
        const jF = this._attachedCamera.TE();
        this._onPrePointerObservableObserver = jF.onPrePointerObservable.add((FF => {
          FF.type !== CF.c.POINTERDOWN ? FF.type === CF.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = FF.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const FF = qF.c.Now;
          let jF = 0;
          null != this._lastFrameTime && (jF = FF - this._lastFrameTime), this._lastFrameTime = FF, this._applyUserInteraction();
          const pF = FF - this._lastInteractionTime - this._idleRotationWaitTime,
            HF = Math.max(Math.min(pF / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * HF, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (jF / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const FF = this._attachedCamera.TE();
        this._onPrePointerObservableObserver && FF.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(FF) {
        this._lastInteractionTime = FF ?? qF.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < gF.b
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = qF.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    pF(43698);
    class lF {
      constructor() {
        this._easingMode = lF.EASINGMODE_EASEIN
      }
      setEasingMode(FF) {
        const jF = Math.min(Math.max(FF, 0), 2);
        this._easingMode = jF
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(FF) {
        throw new Error("You must implement this method")
      }
      ease(FF) {
        switch (this._easingMode) {
          case lF.EASINGMODE_EASEIN:
            return this.easeInCore(FF);
          case lF.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - FF)
        }
        return FF >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - FF))) + .5 : .5 * this.easeInCore(2 * FF)
      }
    }
    lF.EASINGMODE_EASEIN = 0, lF.EASINGMODE_EASEOUT = 1, lF.EASINGMODE_EASEINOUT = 2;
    var sF = pF(43701);
    class ZF {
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
        const jF = this._attachedCamera;
        jF && (FF ? this._onMeshTargetChangedObserver = jF.onMeshTargetChangedObservable.add((FF => {
          if (FF && (FF.computeWorldMatrix(!0), FF.KU)) {
            const jF = FF.KU().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * jF, this.upperRadiusTransitionRange = .05 * jF
          }
        })) : this._onMeshTargetChangedObserver && jF.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (ZF.EasingFunction.setEasingMode(ZF.EasingMode), this._radiusBounceTransition = sF.d.CreateAnimation("radius", sF.d.ANIMATIONTYPE_FLOAT, 60, ZF.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const jF = sF.d.TransitionTo("radius", this._attachedCamera.radius + FF, this._attachedCamera, this._attachedCamera.TE(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        jF && this._animatables.push(jF)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    ZF.EasingFunction = new class extends lF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = FF
      }
      easeInCore(FF) {
        const jF = Math.max(0, this.amplitude);
        return Math.pow(FF, 3) - FF * jF * Math.sin(3.141592653589793 * FF)
      }
    }(.3), ZF.EasingMode = lF.EASINGMODE_EASEOUT;
    class yF {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new vF.d, this._mode = yF.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const jF = this._attachedCamera.TE();
        yF.EasingFunction.setEasingMode(yF.EasingMode), this._onPrePointerObservableObserver = jF.onPrePointerObservable.add((FF => {
          FF.type !== CF.c.POINTERDOWN ? FF.type === CF.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = FF.onMeshTargetChangedObservable.add((FF => {
          FF && FF.KU && this.zoomOnMesh(FF, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = FF.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const FF = this._attachedCamera.TE();
        this._onPrePointerObservableObserver && FF.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        FF.computeWorldMatrix(!0);
        const HF = FF.KU().boundingBox;
        this.zoomOnBoundingInfo(HF.minimumWorld, HF.maximumWorld, jF, pF)
      }
      zoomOnMeshHierarchy(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        FF.computeWorldMatrix(!0);
        const HF = FF.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(HF.min, HF.max, jF, pF)
      }
      zoomOnMeshesHierarchy(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const HF = new WF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          oF = new WF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let vF = 0; vF < FF.length; vF++) {
          const jF = FF[vF].getHierarchyBoundingVectors(!0);
          WF.q.CheckExtends(jF.min, HF, oF), WF.q.CheckExtends(jF.max, HF, oF)
        }
        this.zoomOnBoundingInfo(HF, oF, jF, pF)
      }
      zoomOnBoundingInfo(FF, jF) {
        let pF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const vF = FF.y,
          tF = vF + (jF.y - vF) * this._positionScale,
          KF = jF.subtract(FF).scale(.5);
        if (!isFinite(tF)) return !1;
        if (HF) pF = new WF.q(0, tF, 0);
        else {
          const jF = FF.add(KF);
          pF = new WF.q(jF.x, tF, jF.z)
        }
        this._vectorTransition || (this._vectorTransition = sF.d.CreateAnimation("target", sF.d.ANIMATIONTYPE_VECTOR3, 60, yF.EasingFunction)), this._betaIsAnimating = !0;
        let zF = sF.d.TransitionTo("target", pF, this._attachedCamera, this._attachedCamera.TE(), 60, this._vectorTransition, this._framingTime);
        zF && this._animatables.push(zF);
        let CF = 0;
        if (this._mode === yF.FitFrustumSidesMode) {
          const pF = this._calculateLowerRadiusFromModelBoundingSphere(FF, jF);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = KF.length() + this._attachedCamera.minZ), CF = pF
        } else this._mode === yF.IgnoreBoundsSizeMode && (CF = this._calculateLowerRadiusFromModelBoundingSphere(FF, jF), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const pF = jF.subtract(FF).length();
          this._attachedCamera.panningSensibility = 5e3 / pF, this._attachedCamera.wheelPrecision = 100 / CF
        }
        return this._radiusTransition || (this._radiusTransition = sF.d.CreateAnimation("radius", sF.d.ANIMATIONTYPE_FLOAT, 60, yF.EasingFunction)), zF = sF.d.TransitionTo("radius", CF, this._attachedCamera, this._attachedCamera.TE(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), oF && oF(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), zF && this._animatables.push(zF), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(FF, jF) {
        const pF = this._attachedCamera;
        if (!pF) return 0;
        let HF = pF._calculateLowerRadiusFromModelBoundingSphere(FF, jF, this._radiusScale);
        return pF.lowerRadiusLimit && this._mode === yF.IgnoreBoundsSizeMode && (HF = HF < pF.lowerRadiusLimit ? pF.lowerRadiusLimit : HF), pF.upperRadiusLimit && (HF = HF > pF.upperRadiusLimit ? pF.upperRadiusLimit : HF), HF
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const FF = qF.c.Now - this._lastInteractionTime,
          jF = .5 * Math.PI - this._defaultElevation,
          pF = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > pF && FF >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = sF.d.CreateAnimation("beta", sF.d.ANIMATIONTYPE_FLOAT, 60, yF.EasingFunction));
          const FF = sF.d.TransitionTo("beta", jF, this._attachedCamera, this._attachedCamera.TE(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          FF && this._animatables.push(FF)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = qF.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    yF.EasingFunction = new class extends lF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = FF
      }
      easeInCore(FF) {
        return this.exponent <= 0 ? FF : (Math.exp(this.exponent * FF) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, yF.EasingMode = lF.EASINGMODE_EASEINOUT, yF.IgnoreBoundsSizeMode = 0, yF.FitFrustumSidesMode = 1;
    var JF = pF(43012),
      RF = pF(43010),
      DF = pF(43030),
      hF = pF(42910);
    let bF = (() => {
        var FF;
        let jF, pF = [],
          vF = [];
        return FF = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, HF.k)(this, pF, [0, 1, 2]), this._pointerInput = (0, HF.k)(this, vF)
          }
          attachControl(FF) {
            FF = hF.l.BackCompatCameraNoPreventDefault(arguments);
            const jF = this.camera.Gl(),
              pF = jF.getInputElement();
            let HF = 0,
              oF = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = vF => {
              const WF = vF.event,
                tF = "touch" === WF.pointerType;
              if (vF.type !== CF.c.POINTERMOVE && -1 === this.buttons.indexOf(WF.button)) return;
              const KF = WF.target;
              if (this._altKey = WF.altKey, this._ctrlKey = WF.ctrlKey, this._metaKey = WF.metaKey, this._shiftKey = WF.shiftKey, this._buttonsPressed = WF.buttons, jF.isPointerLock) {
                const FF = WF.movementX,
                  jF = WF.movementY;
                this.onTouch(null, FF, jF), this._pointA = null, this._pointB = null
              } else {
                if (vF.type !== CF.c.POINTERDOWN && vF.type !== CF.c.POINTERDOUBLETAP && tF && this._pointA?.pointerId !== WF.pointerId && this._pointB?.pointerId !== WF.pointerId) return;
                if (vF.type !== CF.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !tF)
                  if (vF.type === CF.c.POINTERDOUBLETAP) this.onDoubleTap(WF.pointerType, WF);
                  else if (vF.type !== CF.c.POINTERUP || this._currentMousePointerIdDown !== WF.pointerId && !tF) {
                  if (vF.type === CF.c.POINTERMOVE)
                    if (FF || WF.preventDefault(), this._pointA && null === this._pointB) {
                      const FF = WF.clientX - this._pointA.x,
                        jF = WF.clientY - this._pointA.y;
                      this._pointA.x = WF.clientX, this._pointA.y = WF.clientY, this.onTouch(this._pointA, FF, jF)
                    } else if (this._pointA && this._pointB) {
                    const FF = this._pointA.pointerId === WF.pointerId ? this._pointA : this._pointB;
                    FF.x = WF.clientX, FF.y = WF.clientY;
                    const jF = this._pointA.x - this._pointB.x,
                      pF = this._pointA.y - this._pointB.y,
                      tF = jF * jF + pF * pF,
                      KF = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: WF.pointerId,
                        type: vF.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, HF, tF, oF, KF), oF = KF, HF = tF
                  }
                } else {
                  try {
                    KF?.releasePointerCapture(WF.pointerId)
                  } catch (zF) {}
                  tF || (this._pointB = null), jF._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == WF.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == WF.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== HF || oF) && (this.onMultiTouch(this._pointA, this._pointB, HF, 0, oF, null), HF = 0, oF = null), this._currentMousePointerIdDown = -1, this.onButtonUp(WF), FF || WF.preventDefault()
                } else {
                  try {
                    KF?.setPointerCapture(WF.pointerId)
                  } catch (zF) {}
                  if (null === this._pointA) this._pointA = {
                    x: WF.clientX,
                    y: WF.clientY,
                    pointerId: WF.pointerId,
                    type: WF.pointerType,
                    button: WF.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: WF.clientX,
                      y: WF.clientY,
                      pointerId: WF.pointerId,
                      type: WF.pointerType,
                      button: WF.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || tF || (this._currentMousePointerIdDown = WF.pointerId), this.onButtonDown(WF), FF || (WF.preventDefault(), pF && pF.focus())
                }
              }
            }, this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._pointerInput, CF.c.POINTERDOWN | CF.c.POINTERUP | CF.c.POINTERMOVE | CF.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, HF = 0, oF = null, this.onLostFocus()
            }, this._contextMenuBind = FF => this.onContextMenu(FF), pF && pF.addEventListener("contextmenu", this._contextMenuBind, !1);
            const vF = this.camera.TE().Gl().getHostWindow();
            vF && hF.l.RegisterTopRootEvents(vF, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const FF = this.camera.TE().Gl().getHostWindow();
              FF && hF.l.UnregisterTopRootEvents(FF, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const FF = this.camera.TE().Gl().getInputElement();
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
          onDoubleTap(FF, jF) {}
          onTouch(FF, jF, pF) {}
          onMultiTouch(FF, jF, pF, HF, oF, vF) {}
          onContextMenu(FF) {
            FF.preventDefault()
          }
          onButtonDown(FF) {}
          onButtonUp(FF) {}
          onLostFocus() {}
        }, (() => {
          const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: FF => "buttons" in FF,
              get: FF => FF.buttons,
              set: (FF, jF) => {
                FF.buttons = jF
              }
            },
            metadata: WF
          }, pF, vF), WF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: WF
          })
        })(), FF
      })(),
      OF = (() => {
        var FF;
        let jF, pF, vF, WF = bF,
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        return FF = class extends WF {
          constructor() {
            super(...arguments), this.pinchZoom = (0, HF.k)(this, tF, !0), this.multiTouchPanning = ((0, HF.k)(this, KF), (0, HF.k)(this, zF, !0)), this.multiTouchPanAndZoom = ((0, HF.k)(this, CF), (0, HF.k)(this, qF, !0)), this._isPinching = ((0, HF.k)(this, gF), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(FF, jF) {}
          _computeMultiTouchPanning(FF, jF) {}
          onMultiTouch(FF, jF, pF, HF, oF, vF) {
            0 === pF && null === oF || 0 === HF && null === vF || (this.multiTouchPanAndZoom ? (this._computePinchZoom(pF, HF), this._computeMultiTouchPanning(oF, vF)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(pF, HF), this._isPinching = !0) : this._computeMultiTouchPanning(oF, vF)) : this.multiTouchPanning ? this._computeMultiTouchPanning(oF, vF) : this.pinchZoom && this._computePinchZoom(pF, HF))
          }
          onButtonUp(FF) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(WF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchZoom" in FF,
              get: FF => FF.pinchZoom,
              set: (FF, jF) => {
                FF.pinchZoom = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: FF => "multiTouchPanning" in FF,
              get: FF => FF.multiTouchPanning,
              set: (FF, jF) => {
                FF.multiTouchPanning = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, HF.i)(null, null, vF, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "multiTouchPanAndZoom" in FF,
              get: FF => FF.multiTouchPanAndZoom,
              set: (FF, jF) => {
                FF.multiTouchPanAndZoom = jF
              }
            },
            metadata: iF
          }, qF, gF), iF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          })
        })(), FF
      })(),
      YF = (() => {
        var FF;
        let jF, pF, vF, WF, tF, KF, zF, CF = OF,
          qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [],
          yF = [],
          JF = [],
          RF = [],
          DF = [],
          hF = [],
          bF = [],
          YF = [],
          XF = [];
        return FF = class extends CF {
          constructor() {
            super(...arguments), this.buttons = (0, HF.k)(this, qF, [0, 1, 2]), this.angularSensibilityX = ((0, HF.k)(this, gF), (0, HF.k)(this, iF, 1e3)), this.angularSensibilityY = ((0, HF.k)(this, lF), (0, HF.k)(this, sF, 1e3)), this.pinchPrecision = ((0, HF.k)(this, ZF), (0, HF.k)(this, yF, 12)), this.pinchDeltaPercentage = ((0, HF.k)(this, JF), (0, HF.k)(this, RF, 0)), this.useNaturalPinchZoom = ((0, HF.k)(this, DF), (0, HF.k)(this, hF, !1)), this.panningSensibility = ((0, HF.k)(this, bF), (0, HF.k)(this, YF, 1e3)), this.pinchInwards = ((0, HF.k)(this, XF), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(FF, jF) {
            if (FF && jF) {
              const pF = jF.x - FF.x,
                HF = jF.y - FF.y,
                oF = this.camera.movement.input.getEntry("pointer", "pan"),
                vF = oF?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== vF && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -pF * vF, this.camera.movement.panAccumulatedPixels.y += HF * vF)
            }
          }
          _computePinchZoom(jF, pF) {
            const HF = this.camera.radius || FF.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = HF * Math.sqrt(jF) / Math.sqrt(pF);
            else if (this.pinchDeltaPercentage) {
              const FF = .001 * (pF - jF) * HF * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += FF
            } else {
              const FF = (pF - jF) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += FF
            }
          }
          onTouch(FF, jF, pF) {
            const HF = this._activeEntry ?? (this.camera.Gl().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (HF)
              if ("pan" === HF.interaction) {
                const FF = HF.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== FF && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -jF * FF, this.camera.movement.panAccumulatedPixels.y += pF * FF)
              } else if ("rotate" === HF.interaction) {
              const FF = HF.q_ ?? HF.sensitivity ?? 1 / this.angularSensibilityX,
                oF = HF.i_ ?? HF.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -jF * FF, this.camera.movement.rotationAccumulatedPixels.y += -pF * oF
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(FF, jF, pF, HF, oF, vF) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(HF) - Math.sqrt(pF)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(FF, jF, pF, HF, oF, vF)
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
          const OF = "function" === typeof Symbol && Symbol.metadata ? Object.create(CF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: FF => "buttons" in FF,
              get: FF => FF.buttons,
              set: (FF, jF) => {
                FF.buttons = jF
              }
            },
            metadata: OF
          }, qF, gF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: FF => "angularSensibilityX" in FF,
              get: FF => FF.angularSensibilityX,
              set: (FF, jF) => {
                FF.angularSensibilityX = jF
              }
            },
            metadata: OF
          }, iF, lF), (0, HF.i)(null, null, vF, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: FF => "angularSensibilityY" in FF,
              get: FF => FF.angularSensibilityY,
              set: (FF, jF) => {
                FF.angularSensibilityY = jF
              }
            },
            metadata: OF
          }, sF, ZF), (0, HF.i)(null, null, WF, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchPrecision" in FF,
              get: FF => FF.pinchPrecision,
              set: (FF, jF) => {
                FF.pinchPrecision = jF
              }
            },
            metadata: OF
          }, yF, JF), (0, HF.i)(null, null, tF, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchDeltaPercentage" in FF,
              get: FF => FF.pinchDeltaPercentage,
              set: (FF, jF) => {
                FF.pinchDeltaPercentage = jF
              }
            },
            metadata: OF
          }, RF, DF), (0, HF.i)(null, null, KF, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: FF => "useNaturalPinchZoom" in FF,
              get: FF => FF.useNaturalPinchZoom,
              set: (FF, jF) => {
                FF.useNaturalPinchZoom = jF
              }
            },
            metadata: OF
          }, hF, bF), (0, HF.i)(null, null, zF, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningSensibility" in FF,
              get: FF => FF.panningSensibility,
              set: (FF, jF) => {
                FF.panningSensibility = jF
              }
            },
            metadata: OF
          }, YF, XF), OF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: OF
          })
        })(), FF.MinimumRadiusForPinch = .001, FF
      })();
    DF.c.ArcRotateCameraPointersInput = YF;
    var XF = pF(42978);
    let QF = (() => {
      var FF;
      let jF, pF, vF, tF, KF, zF, CF, qF, gF, iF, lF, sF = [],
        ZF = [],
        yF = [],
        JF = [],
        RF = [],
        DF = [],
        bF = [],
        OF = [],
        YF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [];
      return FF = class {
        constructor() {
          this.camera = (0, HF.k)(this, sF), this.keysUp = (0, HF.k)(this, ZF, [38]), this.keysDown = ((0, HF.k)(this, yF), (0, HF.k)(this, JF, [40])), this.keysLeft = ((0, HF.k)(this, RF), (0, HF.k)(this, DF, [37])), this.keysRight = ((0, HF.k)(this, bF), (0, HF.k)(this, OF, [39])), this.keysReset = ((0, HF.k)(this, YF), (0, HF.k)(this, QF, [220])), this.keysZoomIn = ((0, HF.k)(this, mF), (0, HF.k)(this, IF, [187, 107])), this.keysZoomOut = ((0, HF.k)(this, MF), (0, HF.k)(this, TF, [189, 109])), this.panningSensibility = ((0, HF.k)(this, LF), (0, HF.k)(this, xF, 50)), this.zoomingSensibility = ((0, HF.k)(this, fF), (0, HF.k)(this, aF, 25)), this.angularSpeed = ((0, HF.k)(this, VF), (0, HF.k)(this, EF, .01)), this._useAltToZoom = ((0, HF.k)(this, dF), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new WF.o, this._panDirection = new WF.o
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
            jF = FF.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && jF ? FF.inputMap.splice(FF.inputMap.indexOf(jF), 1) : this._useAltToZoom && !jF && FF.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(FF) {
          FF = hF.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.TE(), this._engine = this._scene.Gl(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jF => {
            const pF = jF.event;
            if (!pF.metaKey)
              if (jF.type === XF.b.KEYDOWN) {
                if (this._ctrlPressed = pF.ctrlKey, this._altPressed = pF.altKey, -1 !== this.keysUp.indexOf(pF.keyCode) || -1 !== this.keysDown.indexOf(pF.keyCode) || -1 !== this.keysLeft.indexOf(pF.keyCode) || -1 !== this.keysRight.indexOf(pF.keyCode) || -1 !== this.keysReset.indexOf(pF.keyCode) || -1 !== this.keysZoomIn.indexOf(pF.keyCode) || -1 !== this.keysZoomOut.indexOf(pF.keyCode)) {
                  -1 === this._keys.indexOf(pF.keyCode) && this._keys.push(pF.keyCode), pF.preventDefault && (FF || pF.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(pF.keyCode) || -1 !== this.keysDown.indexOf(pF.keyCode) || -1 !== this.keysLeft.indexOf(pF.keyCode) || -1 !== this.keysRight.indexOf(pF.keyCode) || -1 !== this.keysReset.indexOf(pF.keyCode) || -1 !== this.keysZoomIn.indexOf(pF.keyCode) || -1 !== this.keysZoomOut.indexOf(pF.keyCode)) {
              const jF = this._keys.indexOf(pF.keyCode);
              jF >= 0 && this._keys.splice(jF, 1), pF.preventDefault && (FF || pF.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const FF = this.camera,
              jF = FF.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const pF = this._rotateDirection.set(0, 0),
              HF = this._panDirection.set(0, 0);
            let oF = 0,
              vF = 0;
            for (let WF = 0; WF < this._keys.length; WF++) {
              const tF = this._keys[WF];
              if (this._keyboardConditions.key = tF, -1 === this.keysReset.indexOf(tF)) {
                const FF = jF.resolveInteraction("keyboard", this._keyboardConditions);
                if (FF)
                  if ("pan" === FF.interaction) vF = Math.max(vF, FF.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(tF) ? HF.x -= 1 : -1 !== this.keysRight.indexOf(tF) ? HF.x += 1 : -1 !== this.keysUp.indexOf(tF) ? HF.y += 1 : -1 !== this.keysDown.indexOf(tF) && (HF.y -= 1);
                  else if ("zoom" === FF.interaction) {
                  const pF = FF.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(tF) || -1 !== this.keysZoomIn.indexOf(tF) ? jF.handlers.zoom(pF) : -1 === this.keysDown.indexOf(tF) && -1 === this.keysZoomOut.indexOf(tF) || jF.handlers.zoom(-pF)
                } else "rotate" === FF.interaction && (oF = Math.max(oF, FF.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(tF) ? pF.x -= 1 : -1 !== this.keysRight.indexOf(tF) ? pF.x += 1 : -1 !== this.keysUp.indexOf(tF) ? pF.y -= 1 : -1 !== this.keysDown.indexOf(tF) && (pF.y += 1))
              } - 1 !== this.keysReset.indexOf(tF) && FF.useInputToRestoreState && FF.restoreState()
            }
            0 === pF.x && 0 === pF.y || (pF.normalize().scaleInPlace(oF), jF.handlers.rotate(pF.x, pF.y)), 0 === HF.x && 0 === HF.y || (HF.normalize().scaleInPlace(vF), jF.handlers.pan(HF.x, HF.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], iF = [(0, oF.I)()], lF = [(0, oF.I)()], (0, HF.i)(FF, null, lF, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAltToZoom" in FF,
            get: FF => FF.useAltToZoom
          },
          metadata: WF
        }, null, sF), (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUp" in FF,
            get: FF => FF.keysUp,
            set: (FF, jF) => {
              FF.keysUp = jF
            }
          },
          metadata: WF
        }, ZF, yF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDown" in FF,
            get: FF => FF.keysDown,
            set: (FF, jF) => {
              FF.keysDown = jF
            }
          },
          metadata: WF
        }, JF, RF), (0, HF.i)(null, null, vF, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysLeft" in FF,
            get: FF => FF.keysLeft,
            set: (FF, jF) => {
              FF.keysLeft = jF
            }
          },
          metadata: WF
        }, DF, bF), (0, HF.i)(null, null, tF, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRight" in FF,
            get: FF => FF.keysRight,
            set: (FF, jF) => {
              FF.keysRight = jF
            }
          },
          metadata: WF
        }, OF, YF), (0, HF.i)(null, null, KF, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysReset" in FF,
            get: FF => FF.keysReset,
            set: (FF, jF) => {
              FF.keysReset = jF
            }
          },
          metadata: WF
        }, QF, mF), (0, HF.i)(null, null, zF, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysZoomIn" in FF,
            get: FF => FF.keysZoomIn,
            set: (FF, jF) => {
              FF.keysZoomIn = jF
            }
          },
          metadata: WF
        }, IF, MF), (0, HF.i)(null, null, CF, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysZoomOut" in FF,
            get: FF => FF.keysZoomOut,
            set: (FF, jF) => {
              FF.keysZoomOut = jF
            }
          },
          metadata: WF
        }, TF, LF), (0, HF.i)(null, null, qF, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "panningSensibility" in FF,
            get: FF => FF.panningSensibility,
            set: (FF, jF) => {
              FF.panningSensibility = jF
            }
          },
          metadata: WF
        }, xF, fF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "zoomingSensibility" in FF,
            get: FF => FF.zoomingSensibility,
            set: (FF, jF) => {
              FF.zoomingSensibility = jF
            }
          },
          metadata: WF
        }, aF, VF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: FF => "angularSpeed" in FF,
            get: FF => FF.angularSpeed,
            set: (FF, jF) => {
              FF.angularSpeed = jF
            }
          },
          metadata: WF
        }, EF, dF), WF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WF
        })
      })(), FF
    })();
    DF.c.ArcRotateCameraKeyboardMoveInput = QF;
    var mF = pF(40074),
      IF = pF(42983);
    let MF = (() => {
      var FF;
      let jF, pF, vF, KF = [],
        zF = [],
        qF = [],
        iF = [],
        lF = [],
        sF = [];
      return FF = class {
        constructor() {
          this.wheelPrecision = (0, HF.k)(this, KF, 3), this.zoomToMouseLocation = ((0, HF.k)(this, zF), (0, HF.k)(this, qF, !1)), this.wheelDeltaPercentage = ((0, HF.k)(this, iF), (0, HF.k)(this, lF, 0)), this.customComputeDeltaFromMouseWheel = ((0, HF.k)(this, sF), null), this._viewOffset = new WF.q(0, 0, 0), this._globalOffset = new WF.q(0, 0, 0), this._inertialPanning = WF.q.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(FF, jF) {
          let pF;
          const HF = .01 * FF * this.wheelDeltaPercentage * jF;
          return pF = FF > 0 ? HF / (1 + this.wheelDeltaPercentage) : HF * (1 + this.wheelDeltaPercentage), pF
        }
        attachControl(FF) {
          FF = hF.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = jF => {
            if (jF.type !== CF.c.POINTERWHEEL) return;
            const pF = jF.event;
            let HF;
            const oF = pF.deltaMode === IF.e.DOM_DELTA_LINE ? 40 : 1,
              vF = -pF.deltaY * oF;
            if (this.customComputeDeltaFromMouseWheel) HF = this.customComputeDeltaFromMouseWheel(vF, this, pF);
            else if (this.wheelDeltaPercentage) {
              if (HF = this._computeDeltaFromMouseWheelLegacyEvent(vF, this.camera.radius), HF > 0) {
                const FF = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let jF = this.camera.radius,
                  pF = FF + HF;
                for (let HF = 0; HF < 20 && !(jF <= pF) && !(Math.abs(pF * this.camera.inertia) < .001); HF++) jF -= pF, pF *= this.camera.inertia;
                jF = (0, tF.Clamp)(jF, 0, Number.MAX_VALUE), HF = this._computeDeltaFromMouseWheelLegacyEvent(vF, jF)
              }
            } else {
              const FF = this.camera.movement.input.getEntry("wheel", "zoom");
              HF = vF * (FF?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            HF && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(HF)) : this.camera.movement.zoomAccumulatedPixels += HF), pF.preventDefault && (FF || pF.preventDefault())
          }, this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._wheel, CF.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.OjF(0)
        }
        detachControl() {
          this._observer && (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const FF = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(FF.inertialAlphaOffset) + Math.abs(FF.inertialBetaOffset) + Math.abs(FF.inertialRadiusOffset)) {
            this._updateHitPlane(), FF.target.addInPlace(this._inertialPanning), FF.radius -= this._zoomToMouseRadiusOffset;
            const jF = FF.movement.getFrameIndependentDecay(FF.inertia);
            this._inertialPanning.scaleInPlace(jF), this._zoomToMouseRadiusOffset *= jF, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < gF.b && (this._zoomToMouseRadiusOffset = 0)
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
            jF = FF.target.subtract(FF.position);
          this._hitPlane = mF.d.FromPositionAndNormal(FF.target, jF)
        }
        _getPosition() {
          const FF = this.camera,
            jF = FF.TE(),
            pF = jF.createPickingRay(jF.pointerX, jF.pointerY, WF.e.Identity(), FF, !1);
          0 === FF.targetScreenOffset.x && 0 === FF.targetScreenOffset.y || (this._viewOffset.set(FF.targetScreenOffset.x, FF.targetScreenOffset.y, 0), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), this._globalOffset = WF.q.TransformNormal(this._viewOffset, FF._cameraTransformMatrix), pF.origin.addInPlace(this._globalOffset));
          let HF = 0;
          return this._hitPlane && (HF = pF.intersectsPlane(this._hitPlane) ?? 0), pF.origin.addInPlace(pF.direction.scaleInPlace(HF))
        }
        _zoomToMouse(FF) {
          const jF = this.camera,
            pF = 1 - jF.inertia,
            HF = jF.movement.getFrameIndependentInputScale(jF.inertia);
          if (jF.lowerRadiusLimit) {
            const oF = jF.lowerRadiusLimit ?? 0;
            jF.radius - (this._zoomToMouseRadiusOffset + FF * HF) / pF < oF && (FF = ((jF.radius - oF) * pF - this._zoomToMouseRadiusOffset) / HF)
          }
          if (jF.upperRadiusLimit) {
            const oF = jF.upperRadiusLimit ?? 0;
            jF.radius - (this._zoomToMouseRadiusOffset + FF * HF) / pF > oF && (FF = ((jF.radius - oF) * pF - this._zoomToMouseRadiusOffset) / HF)
          }
          const oF = FF / pF / jF.radius,
            vF = this._getPosition(),
            tF = WF.m.wl[6];
          vF.subtractToRef(jF.target, tF), tF.scaleInPlace(oF), tF.scaleInPlace(pF), tF.scaleInPlace(HF), this._inertialPanning.addInPlace(tF), this._zoomToMouseRadiusOffset += FF * HF
        }
        _zeroIfClose(FF) {
          Math.abs(FF.x) < gF.b && (FF.x = 0), Math.abs(FF.y) < gF.b && (FF.y = 0), Math.abs(FF.z) < gF.b && (FF.z = 0)
        }
      }, (() => {
        const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecision" in FF,
            get: FF => FF.wheelPrecision,
            set: (FF, jF) => {
              FF.wheelPrecision = jF
            }
          },
          metadata: WF
        }, KF, zF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: FF => "zoomToMouseLocation" in FF,
            get: FF => FF.zoomToMouseLocation,
            set: (FF, jF) => {
              FF.zoomToMouseLocation = jF
            }
          },
          metadata: WF
        }, qF, iF), (0, HF.i)(null, null, vF, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelDeltaPercentage" in FF,
            get: FF => FF.wheelDeltaPercentage,
            set: (FF, jF) => {
              FF.wheelDeltaPercentage = jF
            }
          },
          metadata: WF
        }, lF, sF), WF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WF
        })
      })(), FF
    })();
    DF.c.ArcRotateCameraMouseWheelInput = MF;
    var TF, LF, xF = pF(42697);
    class fF extends DF.g {
      constructor(FF) {
        super(FF)
      }
      addMouseWheel() {
        return this.add(new MF), this
      }
      addPointers() {
        return this.add(new YF), this
      }
      addKeyboard() {
        return this.add(new QF), this
      }
    }(TF = fF.prototype).addVRDeviceOrientation ?? (TF.addVRDeviceOrientation = (0, xF.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (LF = fF.prototype).addGamepad ?? (LF.addGamepad = (0, xF.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var aF = pF(39443),
      VF = pF(43023),
      EF = pF(43025);
    class dF extends VF.d {
      constructor(FF, jF, pF) {
        super(FF, jF, pF), this.input = new EF.c({
          pan: (FF, jF) => {
            this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += jF
          },
          rotate: (FF, jF) => {
            this.rotationAccumulatedPixels.x += FF, this.rotationAccumulatedPixels.y += jF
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

    function nF(FF, jF) {
      return isNaN(FF) ? jF : FF
    }
    let BF = (() => {
        var FF;
        let jF, pF, KF, CF, qF, lF, sF, DF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, aF, VF, EF, BF, AF, UF, eF, GF, SF, wF = RF.h,
          cF = [],
          uF = [],
          rF = [],
          kF = [],
          PF = [],
          NF = [],
          Fj = [],
          jj = [],
          pj = [],
          Hj = [],
          oj = [],
          vj = [],
          Wj = [],
          tj = [],
          Kj = [],
          zj = [],
          Cj = [],
          qj = [],
          gj = [],
          ij = [],
          lj = [],
          sj = [],
          Zj = [],
          yj = [],
          Jj = [],
          Rj = [],
          Dj = [],
          hj = [],
          bj = [],
          Oj = [],
          Yj = [],
          Xj = [],
          Qj = [],
          mj = [],
          Ij = [],
          Mj = [],
          Tj = [],
          Lj = [],
          xj = [],
          fj = [],
          aj = [],
          Vj = [],
          Ej = [],
          dj = [],
          nj = [],
          Bj = [],
          Aj = [];
        return FF = class extends wF {
          get target() {
            return this.Tq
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
            this._upToYMatrix || (this._yToUpMatrix = new WF.e, this._upToYMatrix = new WF.e, this._upVector = WF.q.Zero()), FF.normalize(), this._upVector.wT(FF), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            WF.e.RotationAlignToRef(WF.q.UpReadOnly, this._upVector, this._yToUpMatrix), WF.e.RotationAlignToRef(this._upVector, WF.q.UpReadOnly, this._upToYMatrix)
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
            const jF = this.inputs.attached.pointers;
            jF && (jF.angularSensibilityX = FF)
          }
          get angularSensibilityY() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.angularSensibilityY : 0
          }
          set angularSensibilityY(FF) {
            const jF = this.inputs.attached.pointers;
            jF && (jF.angularSensibilityY = FF)
          }
          get pinchPrecision() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.pinchPrecision : 0
          }
          set pinchPrecision(FF) {
            const jF = this.inputs.attached.pointers;
            jF && (jF.pinchPrecision = FF)
          }
          get pinchDeltaPercentage() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(FF) {
            const jF = this.inputs.attached.pointers;
            jF && (jF.pinchDeltaPercentage = FF)
          }
          get useNaturalPinchZoom() {
            const FF = this.inputs.attached.pointers;
            return !!FF && FF.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(FF) {
            const jF = this.inputs.attached.pointers;
            jF && (jF.useNaturalPinchZoom = FF)
          }
          get panningSensibility() {
            const FF = this.inputs.attached.pointers;
            return FF ? FF.panningSensibility : 0
          }
          set panningSensibility(FF) {
            const jF = this.inputs.attached.pointers;
            jF && (jF.panningSensibility = FF)
          }
          get keysUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUp : []
          }
          set keysUp(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysUp = FF)
          }
          get keysDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDown : []
          }
          set keysDown(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysDown = FF)
          }
          get keysLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysLeft : []
          }
          set keysLeft(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysLeft = FF)
          }
          get keysRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRight : []
          }
          set keysRight(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRight = FF)
          }
          get wheelPrecision() {
            const FF = this.inputs.attached.mousewheel;
            return FF ? FF.wheelPrecision : 0
          }
          set wheelPrecision(FF) {
            const jF = this.inputs.attached.mousewheel;
            jF && (jF.wheelPrecision = FF)
          }
          get zoomToMouseLocation() {
            const FF = this.inputs.attached.mousewheel;
            return !!FF && FF.zoomToMouseLocation
          }
          set zoomToMouseLocation(FF) {
            const jF = this.inputs.attached.mousewheel;
            jF && (jF.zoomToMouseLocation = FF)
          }
          get wheelDeltaPercentage() {
            const FF = this.inputs.attached.mousewheel;
            return FF ? FF.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(FF) {
            const jF = this.inputs.attached.mousewheel;
            jF && (jF.wheelDeltaPercentage = FF)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(FF) {
            this._useCtrlForPanningInternal = FF;
            const jF = this.movement.input,
              pF = jF.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !FF && pF ? jF.inputMap.splice(jF.inputMap.indexOf(pF), 1) : FF && !pF && jF.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const HF = jF.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !FF && HF ? jF.inputMap.splice(jF.inputMap.indexOf(HF), 1) : FF && !HF && jF.addEntry({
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
            const jF = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            jF && (jF.button = FF)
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
            FF !== this.useBouncingBehavior && (FF ? (this._bouncingBehavior = new ZF, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(FF) {
            FF !== this.useFramingBehavior && (FF ? (this._framingBehavior = new yF, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(FF) {
            FF !== this.useAutoRotationBehavior && (FF ? (this._autoRotationBehavior = new iF, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(FF, jF, pF, oF, tF, KF) {
            var zF;
            let CF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(FF, WF.q.Zero(), KF, CF), zF = this, this.alpha = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, void 0)), this.beta = ((0, HF.k)(this, rF), (0, HF.k)(this, kF, void 0)), this.radius = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, void 0)), this.overrideCloneAlphaBetaRadius = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, void 0)), this.Tq = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, void 0)), this._targetHost = ((0, HF.k)(this, oj), (0, HF.k)(this, vj, void 0)), this._upToYMatrix = (0, HF.k)(this, Wj), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, HF.k)(this, tj, null), this.upperAlphaLimit = ((0, HF.k)(this, Kj), (0, HF.k)(this, zj, null)), this.lowerBetaLimit = ((0, HF.k)(this, Cj), (0, HF.k)(this, qj, .01)), this.upperBetaLimit = ((0, HF.k)(this, gj), (0, HF.k)(this, ij, Math.PI - .01)), this.lowerRadiusLimit = ((0, HF.k)(this, lj), (0, HF.k)(this, sj, null)), this.upperRadiusLimit = ((0, HF.k)(this, Zj), (0, HF.k)(this, yj, null)), this.lowerTargetYLimit = ((0, HF.k)(this, Jj), (0, HF.k)(this, Rj, -1 / 0)), this.inertialPanningX = ((0, HF.k)(this, Dj), (0, HF.k)(this, hj, 0)), this.inertialPanningY = ((0, HF.k)(this, bj), (0, HF.k)(this, Oj, 0)), this.pinchToPanMaxDistance = ((0, HF.k)(this, Yj), (0, HF.k)(this, Xj, 20)), this.panningDistanceLimit = ((0, HF.k)(this, Qj), (0, HF.k)(this, mj, null)), this.panningOriginTarget = ((0, HF.k)(this, Ij), (0, HF.k)(this, Mj, WF.q.Zero())), this._panningInertia = ((0, HF.k)(this, Tj), .9), this._inertia = .9, this.zoomOnFactor = (0, HF.k)(this, Lj, 1), this.targetScreenOffset = ((0, HF.k)(this, xj), (0, HF.k)(this, fj, WF.o.Zero())), this.allowUpsideDown = ((0, HF.k)(this, aj), (0, HF.k)(this, Vj, !0)), this.useInputToRestoreState = ((0, HF.k)(this, Ej), (0, HF.k)(this, dj, !0)), this.restoreStateInterpolationFactor = ((0, HF.k)(this, nj), (0, HF.k)(this, Bj, 0)), this._currentInterpolationFactor = ((0, HF.k)(this, Aj), 0), this._viewMatrix = new WF.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new WF.q(1, 1, 0), this._transformedDirection = new WF.q, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new vF.d, this.checkCollisions = !1, this.collisionRadius = new WF.q(.5, .5, .5), this._previousPosition = WF.q.Zero(), this._collisionVelocity = WF.q.Zero(), this._newPosition = WF.q.Zero(), this._computationVector = WF.q.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new WF.q(NaN, NaN, NaN), this._goalTargetScreenOffset = new WF.o(NaN, NaN), this._onCollisionPositionChange = function(FF, jF) {
              let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              pF ? (zF.setPosition(jF), zF.Eg && zF.Eg(pF)) : zF._previousPosition.wT(zF._position);
              const HF = Math.cos(zF.alpha),
                oF = Math.sin(zF.alpha),
                vF = Math.cos(zF.beta);
              let WF = Math.sin(zF.beta);
              0 === WF && (WF = 1e-4);
              const tF = zF._getTargetPosition();
              zF._computationVector.FpF(zF.radius * HF * WF, zF.radius * vF, zF.radius * oF * WF), tF.addToRef(zF._computationVector, zF._newPosition), zF._position.wT(zF._newPosition);
              let KF = zF.upVector;
              zF.allowUpsideDown && zF.beta < 0 && (KF = KF.clone(), KF = KF.wi()), zF._computeViewMatrix(zF._position, tF, KF), zF._viewMatrix.addAtIndex(12, zF.targetScreenOffset.x), zF._viewMatrix.addAtIndex(13, zF.targetScreenOffset.y), zF._collisionTriggered = !1
            }, this.Tq = WF.q.Zero(), tF && this.setTarget(tF), this.alpha = jF, this.beta = pF, this.radius = oF, this.getViewMatrix(), this.inputs = new fF(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new dF(this.TE(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Tq = new WF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = WF.o.Zero()
          }
          _updateCache(FF) {
            FF || super._updateCache(), this._cache.Tq.wT(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.wT(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const FF = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? FF.addToRef(this._targetBoundingCenter, this.Tq) : this.Tq.wT(FF)
            }
            const FF = this._getLockedTargetPosition();
            return FF || this.Tq
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > gF.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              vF = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != vF ? this._currentInterpolationFactor = vF : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = nF(FF, this._goalAlpha), this._goalBeta = nF(jF, this._goalBeta), this._goalRadius = nF(pF, this._goalRadius), this._goalTarget.set(nF(HF.x, this._goalTarget.x), nF(HF.y, this._goalTarget.y), nF(HF.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(nF(oF.x, this._goalTargetScreenOffset.x), nF(oF.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, tF.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, tF.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, tF.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, tF.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Tq.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(FF, jF) {
            let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const oF = arguments;
            jF = hF.l.BackCompatCameraNoPreventDefault(oF), this._useCtrlForPanning = pF, this._panningMouseButton = HF, "boolean" === typeof oF[0] && (oF.length > 1 && (this._useCtrlForPanning = oF[1]), oF.length > 2 && (this._panningMouseButton = oF[2])), this.inputs.attachElement(jF), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(FF, jF, pF) {
            const HF = this.invertRotation ? -1 : 1;
            let oF = FF * this._calculateHandednessMultiplier();
            this.beta < 0 && (oF *= -1), this.alpha += oF * HF, this.beta += jF * HF, this.radius -= pF
          }
          _applyPanDelta(FF, jF) {
            const pF = WF.m.wl[0].FpF(FF, jF, jF);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), pF.multiplyInPlace(this.panningAxis), WF.q.TransformNormalToRef(pF, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const FF = this.upVector,
                jF = WF.q.CrossToRef(this._transformedDirection, FF, this._transformedDirection);
              WF.q.CrossToRef(FF, jF, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Tq);
                WF.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Tq.wT(this._transformedDirection)
              } else {
                if (this.parent) {
                  const FF = WF.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(FF), FF.transposeToRef(FF), WF.q.TransformCoordinatesToRef(this._transformedDirection, FF, this._transformedDirection)
                }
                this.Tq.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let FF = !1;
            this.movement.computeCurrentFrameDeltas();
            const jF = this.movement.rotationDeltaCurrentFrame,
              pF = this.movement.zoomDeltaCurrentFrame,
              HF = this.movement.panDeltaCurrentFrame;
            if (0 === jF.x && 0 === jF.y && 0 === pF && 0 === HF.x && 0 === HF.y || (FF = !0, 0 === jF.x && 0 === jF.y && 0 === pF || this._applyRotationAndZoomDelta(jF.x, jF.y, pF), 0 === HF.x && 0 === HF.y || this._applyPanDelta(HF.x, HF.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), FF = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const jF = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < jF && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < jF && (this.inertialPanningY = 0), FF = !0
            }
            if (FF) this.stopInterpolation();
            else if (this._isInterpolating) {
              let FF = !1;
              const jF = this._scene.Gl().getDeltaTime() / 1e3,
                pF = 1 - Math.pow(2, -jF / this._currentInterpolationFactor),
                HF = nF(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const jF = WF.m.wl[0].set(nF(this._goalTarget.x, this.Tq.x), nF(this._goalTarget.y, this.Tq.y), nF(this._goalTarget.z, this.Tq.z));
                WF.q.LerpToRef(this.target, jF, pF, this.Tq), 10 * WF.q.Distance(this.target, jF) / HF < gF.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.wT(jF), this.setTarget(this.target, !1, !0, !0)) : FF = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const jF = WF.f.RotationAlphaBetaGammaToRef(nF(this._goalAlpha, this.alpha), nF(this._goalBeta, this.beta), 0, WF.m.Quaternion[0]),
                  HF = WF.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, WF.m.Quaternion[1]),
                  oF = WF.f.SlerpToRef(HF, jF, pF, WF.m.Quaternion[2]);
                oF.normalize();
                const vF = oF.toAlphaBetaGammaToRef(WF.m.wl[0]);
                if (this.alpha = vF.x, this.beta = vF.y, oF.isApprox(jF, gF.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const FF = jF.toAlphaBetaGammaToRef(WF.m.wl[0]);
                  this.alpha = FF.x, this.beta = FF.y
                } else FF = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (HF - this.radius) * pF, Math.abs(HF / this.radius - 1) < gF.b ? (this._goalRadius = NaN, this.radius = HF) : FF = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const jF = WF.m.Vector2[0].set(nF(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), nF(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                WF.o.LerpToRef(this.targetScreenOffset, jF, pF, this.targetScreenOffset), WF.o.Distance(this.targetScreenOffset, jF) < gF.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.wT(jF)) : FF = !0
              }
              this._isInterpolating = FF
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || WF.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const FF = this.alpha;
            var jF, pF;
            this.alpha = function(FF) {
              let jF = Math.PI / 2;
              return 0 === FF.x && 0 === FF.z || (jF = Math.acos(FF.x / Math.sqrt(Math.pow(FF.x, 2) + Math.pow(FF.z, 2)))), FF.z < 0 && (jF = 2 * Math.PI - jF), jF
            }(this._computationVector), this.beta = (jF = this._computationVector.y, pF = this.radius, Math.acos(jF / pF));
            const HF = Math.round((FF - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * HF * Math.PI, this._checkLimits()
          }
          setPosition(FF) {
            this._position.equals(FF) || (this._position.wT(FF), this.rebuildAnglesAndRadius())
          }
          setTarget(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (HF = this.overrideCloneAlphaBetaRadius ?? HF, FF.computeWorldMatrix) jF && FF.KU ? this._targetBoundingCenter = FF.KU().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, FF.computeWorldMatrix(), this._targetHost = FF, this.Tq = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const jF = FF,
                HF = this._getTargetPosition();
              if (HF && !pF && HF.equals(jF)) return;
              this._targetHost = null, this.Tq = jF, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            HF || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const FF = Math.cos(this.alpha),
              jF = Math.sin(this.alpha),
              pF = Math.cos(this.beta);
            let HF = Math.sin(this.beta);
            0 === HF && (HF = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const oF = this._getTargetPosition();
            if (this._computationVector.FpF(this.radius * FF * HF, this.radius * pF, this.radius * jF * HF), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || WF.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), oF.addToRef(this._computationVector, this._newPosition), this.TE().collisionsEnabled && this.checkCollisions) {
              const FF = this.TE().collisionCoordinator;
              this._collider || (this._collider = FF.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, FF.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.wT(this._newPosition);
              let FF = this.upVector;
              this.allowUpsideDown && HF < 0 && (FF = FF.wi()), this._computeViewMatrix(this._position, oF, FF), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.wT(oF), this._viewMatrix
          }
          zoomOn(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            FF = FF || this.TE().meshes;
            const pF = zF.b.MinMax(FF);
            let HF = this._calculateLowerRadiusFromModelBoundingSphere(pF.min, pF.max);
            if (HF = Math.max(Math.min(HF, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = HF * this.zoomOnFactor, this.mode === JF.e.ORTHOGRAPHIC_CAMERA) {
              const FF = this.TE().Gl().getAspectRatio(this),
                jF = HF * this.zoomOnFactor / 2;
              this.orthoLeft = -jF * FF, this.orthoRight = jF * FF, this.orthoBottom = -jF, this.orthoTop = jF
            }
            this.focusOn({
              min: pF.min,
              max: pF.max,
              distance: HF
            }, jF)
          }
          focusOn(FF) {
            let jF, pF, HF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === FF.min) {
              const HF = FF || this.TE().meshes;
              jF = zF.b.MinMax(HF), pF = WF.q.Distance(jF.min, jF.max)
            } else {
              jF = FF, pF = FF.distance
            }
            this.Tq = zF.b.Center(jF), HF || (this.maxZ = 2 * pF)
          }
          createRigCamera(jF, pF) {
            let HF = 0;
            switch (this.cameraRigMode) {
              case JF.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case JF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case JF.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case JF.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case JF.e.RIG_MODE_VR:
                HF = this._cameraRigParams.stereoHalfAngle * (0 === pF ? 1 : -1);
                break;
              case JF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                HF = this._cameraRigParams.stereoHalfAngle * (0 === pF ? -1 : 1)
            }
            const oF = new FF(jF, this.alpha + HF, this.beta, this.radius, this.Tq, this.TE());
            return oF._cameraRigParams = {}, oF.isRigCamera = !0, oF.rigParent = this, oF.upVector = this.upVector, oF.mode = this.mode, oF.orthoLeft = this.orthoLeft, oF.orthoRight = this.orthoRight, oF.orthoBottom = this.orthoBottom, oF.orthoTop = this.orthoTop, oF
          }
          _updateRigCameras() {
            const FF = this._rigCameras[0],
              jF = this._rigCameras[1];
            switch (FF.beta = jF.beta = this.beta, this.cameraRigMode) {
              case JF.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case JF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case JF.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case JF.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case JF.e.RIG_MODE_VR:
                FF.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, jF.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case JF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                FF.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, jF.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const HF = WF.q.Distance(FF, jF),
              oF = this.TE().Gl().getAspectRatio(this),
              vF = Math.tan(this.fov / 2),
              tF = vF * oF,
              KF = .5 * HF * pF,
              zF = KF * Math.sqrt(1 + 1 / (tF * tF)),
              CF = KF * Math.sqrt(1 + 1 / (vF * vF));
            return Math.max(zF, CF)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(wF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], KF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.F)("target")], lF = [(0, oF.v)("targetHost")], sF = [(0, oF.I)()], DF = [(0, oF.I)()], bF = [(0, oF.I)()], OF = [(0, oF.I)()], YF = [(0, oF.I)()], XF = [(0, oF.I)()], QF = [(0, oF.I)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], TF = [(0, oF.I)()], LF = [(0, oF.I)()], xF = [(0, oF.I)()], aF = [(0, oF.I)()], VF = [(0, oF.F)()], EF = [(0, oF.I)()], BF = [(0, oF.I)()], AF = [(0, oF.I)()], UF = [(0, oF.D)()], eF = [(0, oF.I)()], GF = [(0, oF.I)()], SF = [(0, oF.I)()], (0, HF.i)(FF, null, sF, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialAlphaOffset" in FF,
              get: FF => FF.inertialAlphaOffset
            },
            metadata: vF
          }, null, cF), (0, HF.i)(FF, null, DF, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialBetaOffset" in FF,
              get: FF => FF.inertialBetaOffset
            },
            metadata: vF
          }, null, cF), (0, HF.i)(FF, null, bF, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialRadiusOffset" in FF,
              get: FF => FF.inertialRadiusOffset
            },
            metadata: vF
          }, null, cF), (0, HF.i)(FF, null, EF, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningInertia" in FF,
              get: FF => FF.panningInertia
            },
            metadata: vF
          }, null, cF), (0, HF.i)(FF, null, BF, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: FF => "zoomToMouseLocation" in FF,
              get: FF => FF.zoomToMouseLocation
            },
            metadata: vF
          }, null, cF), (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "alpha" in FF,
              get: FF => FF.alpha,
              set: (FF, jF) => {
                FF.alpha = jF
              }
            },
            metadata: vF
          }, uF, rF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: FF => "beta" in FF,
              get: FF => FF.beta,
              set: (FF, jF) => {
                FF.beta = jF
              }
            },
            metadata: vF
          }, kF, PF), (0, HF.i)(null, null, KF, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: FF => "radius" in FF,
              get: FF => FF.radius,
              set: (FF, jF) => {
                FF.radius = jF
              }
            },
            metadata: vF
          }, NF, Fj), (0, HF.i)(null, null, CF, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: FF => "overrideCloneAlphaBetaRadius" in FF,
              get: FF => FF.overrideCloneAlphaBetaRadius,
              set: (FF, jF) => {
                FF.overrideCloneAlphaBetaRadius = jF
              }
            },
            metadata: vF
          }, jj, pj), (0, HF.i)(null, null, qF, {
            kind: "field",
            name: "Tq",
            static: !1,
            private: !1,
            access: {
              has: FF => "Tq" in FF,
              get: FF => FF.Tq,
              set: (FF, jF) => {
                FF.Tq = jF
              }
            },
            metadata: vF
          }, Hj, oj), (0, HF.i)(null, null, lF, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: FF => "_targetHost" in FF,
              get: FF => FF._targetHost,
              set: (FF, jF) => {
                FF._targetHost = jF
              }
            },
            metadata: vF
          }, vj, Wj), (0, HF.i)(null, null, OF, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerAlphaLimit" in FF,
              get: FF => FF.lowerAlphaLimit,
              set: (FF, jF) => {
                FF.lowerAlphaLimit = jF
              }
            },
            metadata: vF
          }, tj, Kj), (0, HF.i)(null, null, YF, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperAlphaLimit" in FF,
              get: FF => FF.upperAlphaLimit,
              set: (FF, jF) => {
                FF.upperAlphaLimit = jF
              }
            },
            metadata: vF
          }, zj, Cj), (0, HF.i)(null, null, XF, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerBetaLimit" in FF,
              get: FF => FF.lowerBetaLimit,
              set: (FF, jF) => {
                FF.lowerBetaLimit = jF
              }
            },
            metadata: vF
          }, qj, gj), (0, HF.i)(null, null, QF, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperBetaLimit" in FF,
              get: FF => FF.upperBetaLimit,
              set: (FF, jF) => {
                FF.upperBetaLimit = jF
              }
            },
            metadata: vF
          }, ij, lj), (0, HF.i)(null, null, mF, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerRadiusLimit" in FF,
              get: FF => FF.lowerRadiusLimit,
              set: (FF, jF) => {
                FF.lowerRadiusLimit = jF
              }
            },
            metadata: vF
          }, sj, Zj), (0, HF.i)(null, null, IF, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "upperRadiusLimit" in FF,
              get: FF => FF.upperRadiusLimit,
              set: (FF, jF) => {
                FF.upperRadiusLimit = jF
              }
            },
            metadata: vF
          }, yj, Jj), (0, HF.i)(null, null, MF, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "lowerTargetYLimit" in FF,
              get: FF => FF.lowerTargetYLimit,
              set: (FF, jF) => {
                FF.lowerTargetYLimit = jF
              }
            },
            metadata: vF
          }, Rj, Dj), (0, HF.i)(null, null, TF, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialPanningX" in FF,
              get: FF => FF.inertialPanningX,
              set: (FF, jF) => {
                FF.inertialPanningX = jF
              }
            },
            metadata: vF
          }, hj, bj), (0, HF.i)(null, null, LF, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: FF => "inertialPanningY" in FF,
              get: FF => FF.inertialPanningY,
              set: (FF, jF) => {
                FF.inertialPanningY = jF
              }
            },
            metadata: vF
          }, Oj, Yj), (0, HF.i)(null, null, xF, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: FF => "pinchToPanMaxDistance" in FF,
              get: FF => FF.pinchToPanMaxDistance,
              set: (FF, jF) => {
                FF.pinchToPanMaxDistance = jF
              }
            },
            metadata: vF
          }, Xj, Qj), (0, HF.i)(null, null, aF, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningDistanceLimit" in FF,
              get: FF => FF.panningDistanceLimit,
              set: (FF, jF) => {
                FF.panningDistanceLimit = jF
              }
            },
            metadata: vF
          }, mj, Ij), (0, HF.i)(null, null, VF, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: FF => "panningOriginTarget" in FF,
              get: FF => FF.panningOriginTarget,
              set: (FF, jF) => {
                FF.panningOriginTarget = jF
              }
            },
            metadata: vF
          }, Mj, Tj), (0, HF.i)(null, null, AF, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: FF => "zoomOnFactor" in FF,
              get: FF => FF.zoomOnFactor,
              set: (FF, jF) => {
                FF.zoomOnFactor = jF
              }
            },
            metadata: vF
          }, Lj, xj), (0, HF.i)(null, null, UF, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "targetScreenOffset" in FF,
              get: FF => FF.targetScreenOffset,
              set: (FF, jF) => {
                FF.targetScreenOffset = jF
              }
            },
            metadata: vF
          }, fj, aj), (0, HF.i)(null, null, eF, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: FF => "allowUpsideDown" in FF,
              get: FF => FF.allowUpsideDown,
              set: (FF, jF) => {
                FF.allowUpsideDown = jF
              }
            },
            metadata: vF
          }, Vj, Ej), (0, HF.i)(null, null, GF, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: FF => "useInputToRestoreState" in FF,
              get: FF => FF.useInputToRestoreState,
              set: (FF, jF) => {
                FF.useInputToRestoreState = jF
              }
            },
            metadata: vF
          }, dj, nj), (0, HF.i)(null, null, SF, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: FF => "restoreStateInterpolationFactor" in FF,
              get: FF => FF.restoreStateInterpolationFactor,
              set: (FF, jF) => {
                FF.restoreStateInterpolationFactor = jF
              }
            },
            metadata: vF
          }, Bj, Aj), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      AF = !1;
    AF || (AF = !0, KF.d.AddNodeConstructor("ArcRotateCamera", ((FF, jF) => () => new BF(FF, 0, 0, 1, WF.q.Zero(), jF))), (0, aF.d)("BABYLON.ArcRotateCamera", BF))
  },
  43033: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF.b
    });
    var HF = pF(43039);
    (0, HF.f)()
  },
  43039: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      f: () => gF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(39509),
      tF = pF(43046),
      KF = pF(43015),
      zF = pF(39443);
    let CF = (() => {
        var FF;
        let jF, pF, KF = tF.d,
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        return FF = class extends KF {
          constructor(FF, jF, pF, oF) {
            super(FF, pF, oF), this.groundColor = (0, HF.k)(this, zF, new WF.e(0, 0, 0)), this.direction = ((0, HF.k)(this, CF), (0, HF.k)(this, qF, void 0)), (0, HF.k)(this, gF), this.direction = jF || vF.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = vF.q.Normalize(FF.subtract(vF.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", pF.x, pF.y, pF.z, 0, jF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jF), this
          }
          transferToNodeMaterialEffect(FF, jF) {
            const pF = vF.q.Normalize(this.direction);
            return FF.setFloat3(jF, pF.x, pF.y, pF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = vF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return tF.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, jF) {
            FF["HEMILIGHT" + jF] = !0
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(KF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.h)()], pF = [(0, oF.F)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, jF) => {
                FF.groundColor = jF
              }
            },
            metadata: vF
          }, zF, CF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, jF) => {
                FF.direction = jF
              }
            },
            metadata: vF
          }, qF, gF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      qF = !1;

    function gF() {
      qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_3", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.HemisphericLight", CF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);