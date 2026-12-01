export const id = 308;
export const ids = [308];
export const modules = {
  43885: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => We
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39579),
      Ne = Pe(39549),
      Qe = Pe(39582),
      Fe = Pe(43225),
      ge = Pe(43411),
      Ue = Pe(43177),
      Ke = Pe(42920),
      ke = Pe(39558);
    class ie {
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
        const Me = this._attachedCamera.oW();
        this._onPrePointerObservableObserver = Me.onPrePointerObservable.add((ee => {
          ee.type !== Ue.c.POINTERDOWN ? ee.type === Ue.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ee = Ke.d.Now;
          let Me = 0;
          null != this._lastFrameTime && (Me = ee - this._lastFrameTime), this._lastFrameTime = ee, this._applyUserInteraction();
          const Pe = ee - this._lastInteractionTime - this._idleRotationWaitTime,
            Be = Math.max(Math.min(Pe / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Be, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Me / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.oW();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ee) {
        this._lastInteractionTime = ee ?? Ke.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ke.e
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
    Pe(43894);
    class de {
      constructor() {
        this._easingMode = de.EASINGMODE_EASEIN
      }
      setEasingMode(ee) {
        const Me = Math.min(Math.max(ee, 0), 2);
        this._easingMode = Me
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ee) {
        throw new Error("You must implement this method")
      }
      ease(ee) {
        switch (this._easingMode) {
          case de.EASINGMODE_EASEIN:
            return this.easeInCore(ee);
          case de.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ee)
        }
        return ee >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ee))) + .5 : .5 * this.easeInCore(2 * ee)
      }
    }
    de.EASINGMODE_EASEIN = 0, de.EASINGMODE_EASEOUT = 1, de.EASINGMODE_EASEINOUT = 2;
    var me = Pe(43898);
    class Oe {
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
        const Me = this._attachedCamera;
        Me && (ee ? this._onMeshTargetChangedObserver = Me.onMeshTargetChangedObservable.add((ee => {
          if (ee && (ee.computeWorldMatrix(!0), ee.TY)) {
            const Me = ee.TY().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Me, this.upperRadiusTransitionRange = .05 * Me
          }
        })) : this._onMeshTargetChangedObserver && Me.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (Oe.EasingFunction.setEasingMode(Oe.EasingMode), this._radiusBounceTransition = me.d.CreateAnimation("radius", me.d.ANIMATIONTYPE_FLOAT, 60, Oe.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Me = me.d.TransitionTo("radius", this._attachedCamera.radius + ee, this._attachedCamera, this._attachedCamera.oW(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Me && this._animatables.push(Me)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Oe.EasingFunction = new class extends de {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ee
      }
      easeInCore(ee) {
        const Me = Math.max(0, this.amplitude);
        return Math.pow(ee, 3) - ee * Me * Math.sin(3.141592653589793 * ee)
      }
    }(.3), Oe.EasingMode = de.EASINGMODE_EASEOUT;
    class Re {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Ee.d, this._mode = Re.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const Me = this._attachedCamera.oW();
        Re.EasingFunction.setEasingMode(Re.EasingMode), this._onPrePointerObservableObserver = Me.onPrePointerObservable.add((ee => {
          ee.type !== Ue.c.POINTERDOWN ? ee.type === Ue.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ee.onMeshTargetChangedObservable.add((ee => {
          ee && ee.TY && this.zoomOnMesh(ee, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.oW();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const Be = ee.TY().boundingBox;
        this.zoomOnBoundingInfo(Be.minimumWorld, Be.maximumWorld, Me, Pe)
      }
      zoomOnMeshHierarchy(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const Be = ee.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Be.min, Be.max, Me, Pe)
      }
      zoomOnMeshesHierarchy(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Be = new Ne.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          fe = new Ne.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Ee = 0; Ee < ee.length; Ee++) {
          const Me = ee[Ee].getHierarchyBoundingVectors(!0);
          Ne.v.CheckExtends(Me.min, Be, fe), Ne.v.CheckExtends(Me.max, Be, fe)
        }
        this.zoomOnBoundingInfo(Be, fe, Me, Pe)
      }
      zoomOnBoundingInfo(ee, Me) {
        let Pe, Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Ee = ee.y,
          Qe = Ee + (Me.y - Ee) * this._positionScale,
          Fe = Me.subtract(ee).scale(.5);
        if (!isFinite(Qe)) return !1;
        if (Be) Pe = new Ne.v(0, Qe, 0);
        else {
          const Me = ee.add(Fe);
          Pe = new Ne.v(Me.x, Qe, Me.z)
        }
        this._vectorTransition || (this._vectorTransition = me.d.CreateAnimation("target", me.d.ANIMATIONTYPE_VECTOR3, 60, Re.EasingFunction)), this._betaIsAnimating = !0;
        let ge = me.d.TransitionTo("target", Pe, this._attachedCamera, this._attachedCamera.oW(), 60, this._vectorTransition, this._framingTime);
        ge && this._animatables.push(ge);
        let Ue = 0;
        if (this._mode === Re.FitFrustumSidesMode) {
          const Pe = this._calculateLowerRadiusFromModelBoundingSphere(ee, Me);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Fe.length() + this._attachedCamera.minZ), Ue = Pe
        } else this._mode === Re.IgnoreBoundsSizeMode && (Ue = this._calculateLowerRadiusFromModelBoundingSphere(ee, Me), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Pe = Me.subtract(ee).length();
          this._attachedCamera.panningSensibility = 5e3 / Pe, this._attachedCamera.wheelPrecision = 100 / Ue
        }
        return this._radiusTransition || (this._radiusTransition = me.d.CreateAnimation("radius", me.d.ANIMATIONTYPE_FLOAT, 60, Re.EasingFunction)), ge = me.d.TransitionTo("radius", Ue, this._attachedCamera, this._attachedCamera.oW(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), fe && fe(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), ge && this._animatables.push(ge), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ee, Me) {
        const Pe = this._attachedCamera;
        if (!Pe) return 0;
        let Be = Pe._calculateLowerRadiusFromModelBoundingSphere(ee, Me, this._radiusScale);
        return Pe.lowerRadiusLimit && this._mode === Re.IgnoreBoundsSizeMode && (Be = Be < Pe.lowerRadiusLimit ? Pe.lowerRadiusLimit : Be), Pe.upperRadiusLimit && (Be = Be > Pe.upperRadiusLimit ? Pe.upperRadiusLimit : Be), Be
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ee = Ke.d.Now - this._lastInteractionTime,
          Me = .5 * Math.PI - this._defaultElevation,
          Pe = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Pe && ee >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = me.d.CreateAnimation("beta", me.d.ANIMATIONTYPE_FLOAT, 60, Re.EasingFunction));
          const ee = me.d.TransitionTo("beta", Me, this._attachedCamera, this._attachedCamera.oW(), 60, this._betaTransition, this._elevationReturnTime, (() => {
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
    Re.EasingFunction = new class extends de {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ee
      }
      easeInCore(ee) {
        return this.exponent <= 0 ? ee : (Math.exp(this.exponent * ee) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Re.EasingMode = de.EASINGMODE_EASEINOUT, Re.IgnoreBoundsSizeMode = 0, Re.FitFrustumSidesMode = 1;
    var ue = Pe(43218),
      Ze = Pe(43212),
      Se = Pe(43251),
      re = Pe(43104);
    let Ie = (() => {
        var ee;
        let Me, Pe = [],
          Ee = [];
        return ee = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Be.m)(this, Pe, [0, 1, 2]), this._pointerInput = (0, Be.m)(this, Ee)
          }
          attachControl(ee) {
            ee = re.f.BackCompatCameraNoPreventDefault(arguments);
            const Me = this.camera.xd(),
              Pe = Me.getInputElement();
            let Be = 0,
              fe = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Ee => {
              const Ne = Ee.event,
                Qe = "touch" === Ne.pointerType;
              if (Ee.type !== Ue.c.POINTERMOVE && -1 === this.buttons.indexOf(Ne.button)) return;
              const Fe = Ne.target;
              if (this._altKey = Ne.altKey, this._ctrlKey = Ne.ctrlKey, this._metaKey = Ne.metaKey, this._shiftKey = Ne.shiftKey, this._buttonsPressed = Ne.buttons, Me.isPointerLock) {
                const ee = Ne.movementX,
                  Me = Ne.movementY;
                this.onTouch(null, ee, Me), this._pointA = null, this._pointB = null
              } else {
                if (Ee.type !== Ue.c.POINTERDOWN && Ee.type !== Ue.c.POINTERDOUBLETAP && Qe && this._pointA?.pointerId !== Ne.pointerId && this._pointB?.pointerId !== Ne.pointerId) return;
                if (Ee.type !== Ue.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Qe)
                  if (Ee.type === Ue.c.POINTERDOUBLETAP) this.onDoubleTap(Ne.pointerType, Ne);
                  else if (Ee.type !== Ue.c.POINTERUP || this._currentMousePointerIdDown !== Ne.pointerId && !Qe) {
                  if (Ee.type === Ue.c.POINTERMOVE)
                    if (ee || Ne.preventDefault(), this._pointA && null === this._pointB) {
                      const ee = Ne.clientX - this._pointA.x,
                        Me = Ne.clientY - this._pointA.y;
                      this._pointA.x = Ne.clientX, this._pointA.y = Ne.clientY, this.onTouch(this._pointA, ee, Me)
                    } else if (this._pointA && this._pointB) {
                    const ee = this._pointA.pointerId === Ne.pointerId ? this._pointA : this._pointB;
                    ee.x = Ne.clientX, ee.y = Ne.clientY;
                    const Me = this._pointA.x - this._pointB.x,
                      Pe = this._pointA.y - this._pointB.y,
                      Qe = Me * Me + Pe * Pe,
                      Fe = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Ne.pointerId,
                        type: Ee.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Be, Qe, fe, Fe), fe = Fe, Be = Qe
                  }
                } else {
                  try {
                    Fe?.releasePointerCapture(Ne.pointerId)
                  } catch (ge) {}
                  Qe || (this._pointB = null), Me._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ne.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Ne.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Be || fe) && (this.onMultiTouch(this._pointA, this._pointB, Be, 0, fe, null), Be = 0, fe = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Ne), ee || Ne.preventDefault()
                } else {
                  try {
                    Fe?.setPointerCapture(Ne.pointerId)
                  } catch (ge) {}
                  if (null === this._pointA) this._pointA = {
                    x: Ne.clientX,
                    y: Ne.clientY,
                    pointerId: Ne.pointerId,
                    type: Ne.pointerType,
                    button: Ne.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Ne.clientX,
                      y: Ne.clientY,
                      pointerId: Ne.pointerId,
                      type: Ne.pointerType,
                      button: Ne.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Qe || (this._currentMousePointerIdDown = Ne.pointerId), this.onButtonDown(Ne), ee || (Ne.preventDefault(), Pe && Pe.focus())
                }
              }
            }, this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._pointerInput, Ue.c.POINTERDOWN | Ue.c.POINTERUP | Ue.c.POINTERMOVE | Ue.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Be = 0, fe = null, this.onLostFocus()
            }, this._contextMenuBind = ee => this.onContextMenu(ee), Pe && Pe.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Ee = this.camera.oW().xd().getHostWindow();
            Ee && re.f.RegisterTopRootEvents(Ee, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ee = this.camera.oW().xd().getHostWindow();
              ee && re.f.UnregisterTopRootEvents(ee, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.oW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ee = this.camera.oW().xd().getInputElement();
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
          onDoubleTap(ee, Me) {}
          onTouch(ee, Me, Pe) {}
          onMultiTouch(ee, Me, Pe, Be, fe, Ee) {}
          onContextMenu(ee) {
            ee.preventDefault()
          }
          onButtonDown(ee) {}
          onButtonUp(ee) {}
          onLostFocus() {}
        }, (() => {
          const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Me = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Me) => {
                ee.buttons = Me
              }
            },
            metadata: Ne
          }, Pe, Ee), Ne && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ne
          })
        })(), ee
      })(),
      De = (() => {
        var ee;
        let Me, Pe, Ee, Ne = Ie,
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        return ee = class extends Ne {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Be.m)(this, Qe, !0), this.multiTouchPanning = ((0, Be.m)(this, Fe), (0, Be.m)(this, ge, !0)), this.multiTouchPanAndZoom = ((0, Be.m)(this, Ue), (0, Be.m)(this, Ke, !0)), this._isPinching = ((0, Be.m)(this, ke), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ee, Me) {}
          _computeMultiTouchPanning(ee, Me) {}
          onMultiTouch(ee, Me, Pe, Be, fe, Ee) {
            0 === Pe && null === fe || 0 === Be && null === Ee || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Pe, Be), this._computeMultiTouchPanning(fe, Ee)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Pe, Be), this._isPinching = !0) : this._computeMultiTouchPanning(fe, Ee)) : this.multiTouchPanning ? this._computeMultiTouchPanning(fe, Ee) : this.pinchZoom && this._computePinchZoom(Pe, Be))
          }
          onButtonUp(ee) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ne[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchZoom" in ee,
              get: ee => ee.pinchZoom,
              set: (ee, Me) => {
                ee.pinchZoom = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanning" in ee,
              get: ee => ee.multiTouchPanning,
              set: (ee, Me) => {
                ee.multiTouchPanning = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, Be.j)(null, null, Ee, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanAndZoom" in ee,
              get: ee => ee.multiTouchPanAndZoom,
              set: (ee, Me) => {
                ee.multiTouchPanAndZoom = Me
              }
            },
            metadata: ie
          }, Ke, ke), ie && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          })
        })(), ee
      })(),
      be = (() => {
        var ee;
        let Me, Pe, Ee, Ne, Qe, Fe, ge, Ue = De,
          Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [],
          Re = [],
          ue = [],
          Ze = [],
          Se = [],
          re = [],
          Ie = [],
          be = [],
          ve = [];
        return ee = class extends Ue {
          constructor() {
            super(...arguments), this.buttons = (0, Be.m)(this, Ke, [0, 1, 2]), this.angularSensibilityX = ((0, Be.m)(this, ke), (0, Be.m)(this, ie, 1e3)), this.angularSensibilityY = ((0, Be.m)(this, de), (0, Be.m)(this, me, 1e3)), this.pinchPrecision = ((0, Be.m)(this, Oe), (0, Be.m)(this, Re, 12)), this.pinchDeltaPercentage = ((0, Be.m)(this, ue), (0, Be.m)(this, Ze, 0)), this.useNaturalPinchZoom = ((0, Be.m)(this, Se), (0, Be.m)(this, re, !1)), this.panningSensibility = ((0, Be.m)(this, Ie), (0, Be.m)(this, be, 1e3)), this.pinchInwards = ((0, Be.m)(this, ve), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ee, Me) {
            if (ee && Me) {
              const Pe = Me.x - ee.x,
                Be = Me.y - ee.y,
                fe = this.camera.movement.input.getEntry("pointer", "pan"),
                Ee = fe?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Ee && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Pe * Ee, this.camera.movement.panAccumulatedPixels.y += Be * Ee)
            }
          }
          _computePinchZoom(Me, Pe) {
            const Be = this.camera.radius || ee.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Be * Math.sqrt(Me) / Math.sqrt(Pe);
            else if (this.pinchDeltaPercentage) {
              const ee = .001 * (Pe - Me) * Be * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            } else {
              const ee = (Pe - Me) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            }
          }
          onTouch(ee, Me, Pe) {
            const Be = this._activeEntry ?? (this.camera.xd().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Be)
              if ("pan" === Be.interaction) {
                const ee = Be.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ee && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Me * ee, this.camera.movement.panAccumulatedPixels.y += Pe * ee)
              } else if ("rotate" === Be.interaction) {
              const ee = Be.Y_ ?? Be.sensitivity ?? 1 / this.angularSensibilityX,
                fe = Be.T_ ?? Be.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Me * ee, this.camera.movement.rotationAccumulatedPixels.y += -Pe * fe
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ee, Me, Pe, Be, fe, Ee) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Be) - Math.sqrt(Pe)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ee, Me, Pe, Be, fe, Ee)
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
          const De = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ue[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], Ne = [(0, fe.L)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Me) => {
                ee.buttons = Me
              }
            },
            metadata: De
          }, Ke, ke), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityX" in ee,
              get: ee => ee.angularSensibilityX,
              set: (ee, Me) => {
                ee.angularSensibilityX = Me
              }
            },
            metadata: De
          }, ie, de), (0, Be.j)(null, null, Ee, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityY" in ee,
              get: ee => ee.angularSensibilityY,
              set: (ee, Me) => {
                ee.angularSensibilityY = Me
              }
            },
            metadata: De
          }, me, Oe), (0, Be.j)(null, null, Ne, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchPrecision" in ee,
              get: ee => ee.pinchPrecision,
              set: (ee, Me) => {
                ee.pinchPrecision = Me
              }
            },
            metadata: De
          }, Re, ue), (0, Be.j)(null, null, Qe, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchDeltaPercentage" in ee,
              get: ee => ee.pinchDeltaPercentage,
              set: (ee, Me) => {
                ee.pinchDeltaPercentage = Me
              }
            },
            metadata: De
          }, Ze, Se), (0, Be.j)(null, null, Fe, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "useNaturalPinchZoom" in ee,
              get: ee => ee.useNaturalPinchZoom,
              set: (ee, Me) => {
                ee.useNaturalPinchZoom = Me
              }
            },
            metadata: De
          }, re, Ie), (0, Be.j)(null, null, ge, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningSensibility" in ee,
              get: ee => ee.panningSensibility,
              set: (ee, Me) => {
                ee.panningSensibility = Me
              }
            },
            metadata: De
          }, be, ve), De && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: De
          })
        })(), ee.MinimumRadiusForPinch = .001, ee
      })();
    Se.c.ArcRotateCameraPointersInput = be;
    var ve = Pe(43179);
    let ne = (() => {
      var ee;
      let Me, Pe, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de, me = [],
        Oe = [],
        Re = [],
        ue = [],
        Ze = [],
        Se = [],
        Ie = [],
        De = [],
        be = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [];
      return ee = class {
        constructor() {
          this.camera = (0, Be.m)(this, me), this.keysUp = (0, Be.m)(this, Oe, [38]), this.keysDown = ((0, Be.m)(this, Re), (0, Be.m)(this, ue, [40])), this.keysLeft = ((0, Be.m)(this, Ze), (0, Be.m)(this, Se, [37])), this.keysRight = ((0, Be.m)(this, Ie), (0, Be.m)(this, De, [39])), this.keysReset = ((0, Be.m)(this, be), (0, Be.m)(this, ne, [220])), this.keysZoomIn = ((0, Be.m)(this, Ae), (0, Be.m)(this, ae, [187, 107])), this.keysZoomOut = ((0, Be.m)(this, oe), (0, Be.m)(this, we, [189, 109])), this.panningSensibility = ((0, Be.m)(this, Je), (0, Be.m)(this, Xe, 50)), this.zoomingSensibility = ((0, Be.m)(this, le), (0, Be.m)(this, Ge, 25)), this.angularSpeed = ((0, Be.m)(this, Ve), (0, Be.m)(this, ye, .01)), this._useAltToZoom = ((0, Be.m)(this, Le), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Ne.s, this._panDirection = new Ne.s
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
            Me = ee.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Me ? ee.inputMap.splice(ee.inputMap.indexOf(Me), 1) : this._useAltToZoom && !Me && ee.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.oW(), this._engine = this._scene.xd(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Me => {
            const Pe = Me.event;
            if (!Pe.metaKey)
              if (Me.type === ve.d.KEYDOWN) {
                if (this._ctrlPressed = Pe.ctrlKey, this._altPressed = Pe.altKey, -1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysReset.indexOf(Pe.keyCode) || -1 !== this.keysZoomIn.indexOf(Pe.keyCode) || -1 !== this.keysZoomOut.indexOf(Pe.keyCode)) {
                  -1 === this._keys.indexOf(Pe.keyCode) && this._keys.push(Pe.keyCode), Pe.preventDefault && (ee || Pe.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysReset.indexOf(Pe.keyCode) || -1 !== this.keysZoomIn.indexOf(Pe.keyCode) || -1 !== this.keysZoomOut.indexOf(Pe.keyCode)) {
              const Me = this._keys.indexOf(Pe.keyCode);
              Me >= 0 && this._keys.splice(Me, 1), Pe.preventDefault && (ee || Pe.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Me = ee.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Pe = this._rotateDirection.set(0, 0),
              Be = this._panDirection.set(0, 0);
            let fe = 0,
              Ee = 0;
            for (let Ne = 0; Ne < this._keys.length; Ne++) {
              const Qe = this._keys[Ne];
              if (this._keyboardConditions.key = Qe, -1 === this.keysReset.indexOf(Qe)) {
                const ee = Me.resolveInteraction("keyboard", this._keyboardConditions);
                if (ee)
                  if ("pan" === ee.interaction) Ee = Math.max(Ee, ee.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Qe) ? Be.x -= 1 : -1 !== this.keysRight.indexOf(Qe) ? Be.x += 1 : -1 !== this.keysUp.indexOf(Qe) ? Be.y += 1 : -1 !== this.keysDown.indexOf(Qe) && (Be.y -= 1);
                  else if ("zoom" === ee.interaction) {
                  const Pe = ee.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Qe) || -1 !== this.keysZoomIn.indexOf(Qe) ? Me.handlers.zoom(Pe) : -1 === this.keysDown.indexOf(Qe) && -1 === this.keysZoomOut.indexOf(Qe) || Me.handlers.zoom(-Pe)
                } else "rotate" === ee.interaction && (fe = Math.max(fe, ee.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Qe) ? Pe.x -= 1 : -1 !== this.keysRight.indexOf(Qe) ? Pe.x += 1 : -1 !== this.keysUp.indexOf(Qe) ? Pe.y -= 1 : -1 !== this.keysDown.indexOf(Qe) && (Pe.y += 1))
              } - 1 !== this.keysReset.indexOf(Qe) && ee.useInputToRestoreState && ee.restoreState()
            }
            0 === Pe.x && 0 === Pe.y || (Pe.normalize().scaleInPlace(fe), Me.handlers.rotate(Pe.x, Pe.y)), 0 === Be.x && 0 === Be.y || (Be.normalize().scaleInPlace(Ee), Me.handlers.pan(Be.x, Be.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.L)()], ke = [(0, fe.L)()], ie = [(0, fe.L)()], de = [(0, fe.L)()], (0, Be.j)(ee, null, de, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAltToZoom" in ee,
            get: ee => ee.useAltToZoom
          },
          metadata: Ne
        }, null, me), (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Me) => {
              ee.keysUp = Me
            }
          },
          metadata: Ne
        }, Oe, Re), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Me) => {
              ee.keysDown = Me
            }
          },
          metadata: Ne
        }, ue, Ze), (0, Be.j)(null, null, Ee, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Me) => {
              ee.keysLeft = Me
            }
          },
          metadata: Ne
        }, Se, Ie), (0, Be.j)(null, null, Qe, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Me) => {
              ee.keysRight = Me
            }
          },
          metadata: Ne
        }, De, be), (0, Be.j)(null, null, Fe, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysReset" in ee,
            get: ee => ee.keysReset,
            set: (ee, Me) => {
              ee.keysReset = Me
            }
          },
          metadata: Ne
        }, ne, Ae), (0, Be.j)(null, null, ge, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomIn" in ee,
            get: ee => ee.keysZoomIn,
            set: (ee, Me) => {
              ee.keysZoomIn = Me
            }
          },
          metadata: Ne
        }, ae, oe), (0, Be.j)(null, null, Ue, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomOut" in ee,
            get: ee => ee.keysZoomOut,
            set: (ee, Me) => {
              ee.keysZoomOut = Me
            }
          },
          metadata: Ne
        }, we, Je), (0, Be.j)(null, null, Ke, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "panningSensibility" in ee,
            get: ee => ee.panningSensibility,
            set: (ee, Me) => {
              ee.panningSensibility = Me
            }
          },
          metadata: Ne
        }, Xe, le), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomingSensibility" in ee,
            get: ee => ee.zoomingSensibility,
            set: (ee, Me) => {
              ee.zoomingSensibility = Me
            }
          },
          metadata: Ne
        }, Ge, Ve), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSpeed" in ee,
            get: ee => ee.angularSpeed,
            set: (ee, Me) => {
              ee.angularSpeed = Me
            }
          },
          metadata: Ne
        }, ye, Le), Ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ne
        })
      })(), ee
    })();
    Se.c.ArcRotateCameraKeyboardMoveInput = ne;
    var Ae = Pe(40253),
      ae = Pe(43185);
    let oe = (() => {
      var ee;
      let Me, Pe, Ee, Fe = [],
        ge = [],
        Ke = [],
        ie = [],
        de = [],
        me = [];
      return ee = class {
        constructor() {
          this.wheelPrecision = (0, Be.m)(this, Fe, 3), this.zoomToMouseLocation = ((0, Be.m)(this, ge), (0, Be.m)(this, Ke, !1)), this.wheelDeltaPercentage = ((0, Be.m)(this, ie), (0, Be.m)(this, de, 0)), this.customComputeDeltaFromMouseWheel = ((0, Be.m)(this, me), null), this._viewOffset = new Ne.v(0, 0, 0), this._globalOffset = new Ne.v(0, 0, 0), this._inertialPanning = Ne.v.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ee, Me) {
          let Pe;
          const Be = .01 * ee * this.wheelDeltaPercentage * Me;
          return Pe = ee > 0 ? Be / (1 + this.wheelDeltaPercentage) : Be * (1 + this.wheelDeltaPercentage), Pe
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Me => {
            if (Me.type !== Ue.c.POINTERWHEEL) return;
            const Pe = Me.event;
            let Be;
            const fe = Pe.deltaMode === ae.e.DOM_DELTA_LINE ? 40 : 1,
              Ee = -Pe.deltaY * fe;
            if (this.customComputeDeltaFromMouseWheel) Be = this.customComputeDeltaFromMouseWheel(Ee, this, Pe);
            else if (this.wheelDeltaPercentage) {
              if (Be = this._computeDeltaFromMouseWheelLegacyEvent(Ee, this.camera.radius), Be > 0) {
                const ee = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Me = this.camera.radius,
                  Pe = ee + Be;
                for (let Be = 0; Be < 20 && !(Me <= Pe) && !(Math.abs(Pe * this.camera.inertia) < .001); Be++) Me -= Pe, Pe *= this.camera.inertia;
                Me = (0, Qe.Clamp)(Me, 0, Number.MAX_VALUE), Be = this._computeDeltaFromMouseWheelLegacyEvent(Ee, Me)
              }
            } else {
              const ee = this.camera.movement.input.getEntry("wheel", "zoom");
              Be = Ee * (ee?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Be && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Be)) : this.camera.movement.zoomAccumulatedPixels += Be), Pe.preventDefault && (ee || Pe.preventDefault())
          }, this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._wheel, Ue.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.XMe(0)
        }
        detachControl() {
          this._observer && (this.camera.oW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ee = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ee.inertialAlphaOffset) + Math.abs(ee.inertialBetaOffset) + Math.abs(ee.inertialRadiusOffset)) {
            this._updateHitPlane(), ee.target.addInPlace(this._inertialPanning), ee.radius -= this._zoomToMouseRadiusOffset;
            const Me = ee.movement.getFrameIndependentDecay(ee.inertia);
            this._inertialPanning.scaleInPlace(Me), this._zoomToMouseRadiusOffset *= Me, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ke.e && (this._zoomToMouseRadiusOffset = 0)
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
            Me = ee.target.subtract(ee.position);
          this._hitPlane = Ae.d.FromPositionAndNormal(ee.target, Me)
        }
        _getPosition() {
          const ee = this.camera,
            Me = ee.oW(),
            Pe = Me.createPickingRay(Me.pointerX, Me.pointerY, Ne.e.Identity(), ee, !1);
          0 === ee.targetScreenOffset.x && 0 === ee.targetScreenOffset.y || (this._viewOffset.set(ee.targetScreenOffset.x, ee.targetScreenOffset.y, 0), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), this._globalOffset = Ne.v.TransformNormal(this._viewOffset, ee._cameraTransformMatrix), Pe.origin.addInPlace(this._globalOffset));
          let Be = 0;
          return this._hitPlane && (Be = Pe.intersectsPlane(this._hitPlane) ?? 0), Pe.origin.addInPlace(Pe.direction.scaleInPlace(Be))
        }
        _zoomToMouse(ee) {
          const Me = this.camera,
            Pe = 1 - Me.inertia,
            Be = Me.movement.getFrameIndependentInputScale(Me.inertia);
          if (Me.lowerRadiusLimit) {
            const fe = Me.lowerRadiusLimit ?? 0;
            Me.radius - (this._zoomToMouseRadiusOffset + ee * Be) / Pe < fe && (ee = ((Me.radius - fe) * Pe - this._zoomToMouseRadiusOffset) / Be)
          }
          if (Me.upperRadiusLimit) {
            const fe = Me.upperRadiusLimit ?? 0;
            Me.radius - (this._zoomToMouseRadiusOffset + ee * Be) / Pe > fe && (ee = ((Me.radius - fe) * Pe - this._zoomToMouseRadiusOffset) / Be)
          }
          const fe = ee / Pe / Me.radius,
            Ee = this._getPosition(),
            Qe = Ne.o.qd[6];
          Ee.subtractToRef(Me.target, Qe), Qe.scaleInPlace(fe), Qe.scaleInPlace(Pe), Qe.scaleInPlace(Be), this._inertialPanning.addInPlace(Qe), this._zoomToMouseRadiusOffset += ee * Be
        }
        _zeroIfClose(ee) {
          Math.abs(ee.x) < ke.e && (ee.x = 0), Math.abs(ee.y) < ke.e && (ee.y = 0), Math.abs(ee.z) < ke.e && (ee.z = 0)
        }
      }, (() => {
        const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecision" in ee,
            get: ee => ee.wheelPrecision,
            set: (ee, Me) => {
              ee.wheelPrecision = Me
            }
          },
          metadata: Ne
        }, Fe, ge), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomToMouseLocation" in ee,
            get: ee => ee.zoomToMouseLocation,
            set: (ee, Me) => {
              ee.zoomToMouseLocation = Me
            }
          },
          metadata: Ne
        }, Ke, ie), (0, Be.j)(null, null, Ee, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelDeltaPercentage" in ee,
            get: ee => ee.wheelDeltaPercentage,
            set: (ee, Me) => {
              ee.wheelDeltaPercentage = Me
            }
          },
          metadata: Ne
        }, de, me), Ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ne
        })
      })(), ee
    })();
    Se.c.ArcRotateCameraMouseWheelInput = oe;
    var we, Je, Xe = Pe(42895);
    class le extends Se.e {
      constructor(ee) {
        super(ee)
      }
      addMouseWheel() {
        return this.add(new oe), this
      }
      addPointers() {
        return this.add(new be), this
      }
      addKeyboard() {
        return this.add(new ne), this
      }
    }(we = le.prototype).addVRDeviceOrientation ?? (we.addVRDeviceOrientation = (0, Xe.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Je = le.prototype).addGamepad ?? (Je.addGamepad = (0, Xe.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ge = Pe(39593),
      Ve = Pe(43238),
      ye = Pe(43243);
    class Le extends Ve.b {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe), this.input = new ye.d({
          pan: (ee, Me) => {
            this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Me
          },
          rotate: (ee, Me) => {
            this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Me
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

    function Ce(ee, Me) {
      return isNaN(ee) ? Me : ee
    }
    let We = (() => {
        var ee;
        let Me, Pe, Fe, Ue, Ke, de, me, Se, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, Ge, Ve, ye, We, Ye, Te, xe, He, qe, ze = Ze.c,
          pe = [],
          ce = [],
          je = [],
          se = [],
          he = [],
          te = [],
          eM = [],
          MM = [],
          PM = [],
          BM = [],
          fM = [],
          EM = [],
          NM = [],
          QM = [],
          FM = [],
          gM = [],
          UM = [],
          KM = [],
          kM = [],
          iM = [],
          dM = [],
          mM = [],
          OM = [],
          RM = [],
          uM = [],
          ZM = [],
          SM = [],
          rM = [],
          IM = [],
          DM = [],
          bM = [],
          vM = [],
          nM = [],
          AM = [],
          aM = [],
          oM = [],
          wM = [],
          JM = [],
          XM = [],
          lM = [],
          GM = [],
          VM = [],
          yM = [],
          LM = [],
          CM = [],
          WM = [],
          YM = [];
        return ee = class extends ze {
          get target() {
            return this.DK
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
            this._upToYMatrix || (this._yToUpMatrix = new Ne.e, this._upToYMatrix = new Ne.e, this._upVector = Ne.v.Zero()), ee.normalize(), this._upVector.tV(ee), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Ne.e.RotationAlignToRef(Ne.v.UpReadOnly, this._upVector, this._yToUpMatrix), Ne.e.RotationAlignToRef(this._upVector, Ne.v.UpReadOnly, this._upToYMatrix)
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
            const Me = this.inputs.attached.pointers;
            Me && (Me.angularSensibilityX = ee)
          }
          get angularSensibilityY() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.angularSensibilityY : 0
          }
          set angularSensibilityY(ee) {
            const Me = this.inputs.attached.pointers;
            Me && (Me.angularSensibilityY = ee)
          }
          get pinchPrecision() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchPrecision : 0
          }
          set pinchPrecision(ee) {
            const Me = this.inputs.attached.pointers;
            Me && (Me.pinchPrecision = ee)
          }
          get pinchDeltaPercentage() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ee) {
            const Me = this.inputs.attached.pointers;
            Me && (Me.pinchDeltaPercentage = ee)
          }
          get useNaturalPinchZoom() {
            const ee = this.inputs.attached.pointers;
            return !!ee && ee.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ee) {
            const Me = this.inputs.attached.pointers;
            Me && (Me.useNaturalPinchZoom = ee)
          }
          get panningSensibility() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.panningSensibility : 0
          }
          set panningSensibility(ee) {
            const Me = this.inputs.attached.pointers;
            Me && (Me.panningSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysUp = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysDown = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRight = ee)
          }
          get wheelPrecision() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelPrecision : 0
          }
          set wheelPrecision(ee) {
            const Me = this.inputs.attached.mousewheel;
            Me && (Me.wheelPrecision = ee)
          }
          get zoomToMouseLocation() {
            const ee = this.inputs.attached.mousewheel;
            return !!ee && ee.zoomToMouseLocation
          }
          set zoomToMouseLocation(ee) {
            const Me = this.inputs.attached.mousewheel;
            Me && (Me.zoomToMouseLocation = ee)
          }
          get wheelDeltaPercentage() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ee) {
            const Me = this.inputs.attached.mousewheel;
            Me && (Me.wheelDeltaPercentage = ee)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ee) {
            this._useCtrlForPanningInternal = ee;
            const Me = this.movement.input,
              Pe = Me.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ee && Pe ? Me.inputMap.splice(Me.inputMap.indexOf(Pe), 1) : ee && !Pe && Me.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Be = Me.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ee && Be ? Me.inputMap.splice(Me.inputMap.indexOf(Be), 1) : ee && !Be && Me.addEntry({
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
            const Me = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Me && (Me.button = ee)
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
            ee !== this.useBouncingBehavior && (ee ? (this._bouncingBehavior = new Oe, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ee) {
            ee !== this.useFramingBehavior && (ee ? (this._framingBehavior = new Re, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ee) {
            ee !== this.useAutoRotationBehavior && (ee ? (this._autoRotationBehavior = new ie, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ee, Me, Pe, fe, Qe, Fe) {
            var ge;
            let Ue = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ee, Ne.v.Zero(), Fe, Ue), ge = this, this.alpha = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, void 0)), this.beta = ((0, Be.m)(this, je), (0, Be.m)(this, se, void 0)), this.radius = ((0, Be.m)(this, he), (0, Be.m)(this, te, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, void 0)), this.DK = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, void 0)), this._targetHost = ((0, Be.m)(this, fM), (0, Be.m)(this, EM, void 0)), this._upToYMatrix = (0, Be.m)(this, NM), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Be.m)(this, QM, null), this.upperAlphaLimit = ((0, Be.m)(this, FM), (0, Be.m)(this, gM, null)), this.lowerBetaLimit = ((0, Be.m)(this, UM), (0, Be.m)(this, KM, .01)), this.upperBetaLimit = ((0, Be.m)(this, kM), (0, Be.m)(this, iM, Math.PI - .01)), this.lowerRadiusLimit = ((0, Be.m)(this, dM), (0, Be.m)(this, mM, null)), this.upperRadiusLimit = ((0, Be.m)(this, OM), (0, Be.m)(this, RM, null)), this.lowerTargetYLimit = ((0, Be.m)(this, uM), (0, Be.m)(this, ZM, -1 / 0)), this.inertialPanningX = ((0, Be.m)(this, SM), (0, Be.m)(this, rM, 0)), this.inertialPanningY = ((0, Be.m)(this, IM), (0, Be.m)(this, DM, 0)), this.pinchToPanMaxDistance = ((0, Be.m)(this, bM), (0, Be.m)(this, vM, 20)), this.panningDistanceLimit = ((0, Be.m)(this, nM), (0, Be.m)(this, AM, null)), this.panningOriginTarget = ((0, Be.m)(this, aM), (0, Be.m)(this, oM, Ne.v.Zero())), this._panningInertia = ((0, Be.m)(this, wM), .9), this._inertia = .9, this.zoomOnFactor = (0, Be.m)(this, JM, 1), this.targetScreenOffset = ((0, Be.m)(this, XM), (0, Be.m)(this, lM, Ne.s.Zero())), this.allowUpsideDown = ((0, Be.m)(this, GM), (0, Be.m)(this, VM, !0)), this.useInputToRestoreState = ((0, Be.m)(this, yM), (0, Be.m)(this, LM, !0)), this.restoreStateInterpolationFactor = ((0, Be.m)(this, CM), (0, Be.m)(this, WM, 0)), this._currentInterpolationFactor = ((0, Be.m)(this, YM), 0), this._viewMatrix = new Ne.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Ne.v(1, 1, 0), this._transformedDirection = new Ne.v, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Ee.d, this.checkCollisions = !1, this.collisionRadius = new Ne.v(.5, .5, .5), this._previousPosition = Ne.v.Zero(), this._collisionVelocity = Ne.v.Zero(), this._newPosition = Ne.v.Zero(), this._computationVector = Ne.v.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Ne.v(NaN, NaN, NaN), this._goalTargetScreenOffset = new Ne.s(NaN, NaN), this._onCollisionPositionChange = function(ee, Me) {
              let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Pe ? (ge.setPosition(Me), ge.Ak && ge.Ak(Pe)) : ge._previousPosition.tV(ge._position);
              const Be = Math.cos(ge.alpha),
                fe = Math.sin(ge.alpha),
                Ee = Math.cos(ge.beta);
              let Ne = Math.sin(ge.beta);
              0 === Ne && (Ne = 1e-4);
              const Qe = ge._getTargetPosition();
              ge._computationVector.FPe(ge.radius * Be * Ne, ge.radius * Ee, ge.radius * fe * Ne), Qe.addToRef(ge._computationVector, ge._newPosition), ge._position.tV(ge._newPosition);
              let Fe = ge.upVector;
              ge.allowUpsideDown && ge.beta < 0 && (Fe = Fe.clone(), Fe = Fe.ei()), ge._computeViewMatrix(ge._position, Qe, Fe), ge._viewMatrix.addAtIndex(12, ge.targetScreenOffset.x), ge._viewMatrix.addAtIndex(13, ge.targetScreenOffset.y), ge._collisionTriggered = !1
            }, this.DK = Ne.v.Zero(), Qe && this.setTarget(Qe), this.alpha = Me, this.beta = Pe, this.radius = fe, this.getViewMatrix(), this.inputs = new le(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Le(this.oW(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.DK = new Ne.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ne.s.Zero()
          }
          _updateCache(ee) {
            ee || super._updateCache(), this._cache.DK.tV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.tV(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ee = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ee.addToRef(this._targetBoundingCenter, this.DK) : this.DK.tV(ee)
            }
            const ee = this._getLockedTargetPosition();
            return ee || this.DK
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > ke.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Ee = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Ee ? this._currentInterpolationFactor = Ee : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Ce(ee, this._goalAlpha), this._goalBeta = Ce(Me, this._goalBeta), this._goalRadius = Ce(Pe, this._goalRadius), this._goalTarget.set(Ce(Be.x, this._goalTarget.x), Ce(Be.y, this._goalTarget.y), Ce(Be.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Ce(fe.x, this._goalTargetScreenOffset.x), Ce(fe.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Qe.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Qe.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Qe.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Qe.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.DK.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ee, Me) {
            let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const fe = arguments;
            Me = re.f.BackCompatCameraNoPreventDefault(fe), this._useCtrlForPanning = Pe, this._panningMouseButton = Be, "boolean" === typeof fe[0] && (fe.length > 1 && (this._useCtrlForPanning = fe[1]), fe.length > 2 && (this._panningMouseButton = fe[2])), this.inputs.attachElement(Me), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ee, Me, Pe) {
            const Be = this.invertRotation ? -1 : 1;
            let fe = ee * this._calculateHandednessMultiplier();
            this.beta < 0 && (fe *= -1), this.alpha += fe * Be, this.beta += Me * Be, this.radius -= Pe
          }
          _applyPanDelta(ee, Me) {
            const Pe = Ne.o.qd[0].FPe(ee, Me, Me);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Pe.multiplyInPlace(this.panningAxis), Ne.v.TransformNormalToRef(Pe, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ee = this.upVector,
                Me = Ne.v.CrossToRef(this._transformedDirection, ee, this._transformedDirection);
              Ne.v.CrossToRef(ee, Me, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.DK);
                Ne.v.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.DK.tV(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ee = Ne.o.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ee), ee.transposeToRef(ee), Ne.v.TransformCoordinatesToRef(this._transformedDirection, ee, this._transformedDirection)
                }
                this.DK.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ee = !1;
            this.movement.computeCurrentFrameDeltas();
            const Me = this.movement.rotationDeltaCurrentFrame,
              Pe = this.movement.zoomDeltaCurrentFrame,
              Be = this.movement.panDeltaCurrentFrame;
            if (0 === Me.x && 0 === Me.y && 0 === Pe && 0 === Be.x && 0 === Be.y || (ee = !0, 0 === Me.x && 0 === Me.y && 0 === Pe || this._applyRotationAndZoomDelta(Me.x, Me.y, Pe), 0 === Be.x && 0 === Be.y || this._applyPanDelta(Be.x, Be.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ee = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Me = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Me && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Me && (this.inertialPanningY = 0), ee = !0
            }
            if (ee) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ee = !1;
              const Me = this._scene.xd().getDeltaTime() / 1e3,
                Pe = 1 - Math.pow(2, -Me / this._currentInterpolationFactor),
                Be = Ce(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Me = Ne.o.qd[0].set(Ce(this._goalTarget.x, this.DK.x), Ce(this._goalTarget.y, this.DK.y), Ce(this._goalTarget.z, this.DK.z));
                Ne.v.LerpToRef(this.target, Me, Pe, this.DK), 10 * Ne.v.Distance(this.target, Me) / Be < ke.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.tV(Me), this.setTarget(this.target, !1, !0, !0)) : ee = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Me = Ne.g.RotationAlphaBetaGammaToRef(Ce(this._goalAlpha, this.alpha), Ce(this._goalBeta, this.beta), 0, Ne.o.Quaternion[0]),
                  Be = Ne.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ne.o.Quaternion[1]),
                  fe = Ne.g.SlerpToRef(Be, Me, Pe, Ne.o.Quaternion[2]);
                fe.normalize();
                const Ee = fe.toAlphaBetaGammaToRef(Ne.o.qd[0]);
                if (this.alpha = Ee.x, this.beta = Ee.y, fe.isApprox(Me, ke.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ee = Me.toAlphaBetaGammaToRef(Ne.o.qd[0]);
                  this.alpha = ee.x, this.beta = ee.y
                } else ee = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Be - this.radius) * Pe, Math.abs(Be / this.radius - 1) < ke.e ? (this._goalRadius = NaN, this.radius = Be) : ee = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Me = Ne.o.Vector2[0].set(Ce(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Ce(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Ne.s.LerpToRef(this.targetScreenOffset, Me, Pe, this.targetScreenOffset), Ne.s.Distance(this.targetScreenOffset, Me) < ke.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.tV(Me)) : ee = !0
              }
              this._isInterpolating = ee
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ne.v.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ee = this.alpha;
            var Me, Pe;
            this.alpha = function(ee) {
              let Me = Math.PI / 2;
              return 0 === ee.x && 0 === ee.z || (Me = Math.acos(ee.x / Math.sqrt(Math.pow(ee.x, 2) + Math.pow(ee.z, 2)))), ee.z < 0 && (Me = 2 * Math.PI - Me), Me
            }(this._computationVector), this.beta = (Me = this._computationVector.y, Pe = this.radius, Math.acos(Me / Pe));
            const Be = Math.round((ee - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Be * Math.PI, this._checkLimits()
          }
          setPosition(ee) {
            this._position.equals(ee) || (this._position.tV(ee), this.rebuildAnglesAndRadius())
          }
          setTarget(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Be = this.overrideCloneAlphaBetaRadius ?? Be, ee.computeWorldMatrix) Me && ee.TY ? this._targetBoundingCenter = ee.TY().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ee.computeWorldMatrix(), this._targetHost = ee, this.DK = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Me = ee,
                Be = this._getTargetPosition();
              if (Be && !Pe && Be.equals(Me)) return;
              this._targetHost = null, this.DK = Me, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Be || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ee = Math.cos(this.alpha),
              Me = Math.sin(this.alpha),
              Pe = Math.cos(this.beta);
            let Be = Math.sin(this.beta);
            0 === Be && (Be = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const fe = this._getTargetPosition();
            if (this._computationVector.FPe(this.radius * ee * Be, this.radius * Pe, this.radius * Me * Be), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ne.v.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), fe.addToRef(this._computationVector, this._newPosition), this.oW().collisionsEnabled && this.checkCollisions) {
              const ee = this.oW().collisionCoordinator;
              this._collider || (this._collider = ee.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ee.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.tV(this._newPosition);
              let ee = this.upVector;
              this.allowUpsideDown && Be < 0 && (ee = ee.ei()), this._computeViewMatrix(this._position, fe, ee), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.tV(fe), this._viewMatrix
          }
          zoomOn(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ee = ee || this.oW().meshes;
            const Pe = ge.c.MinMax(ee);
            let Be = this._calculateLowerRadiusFromModelBoundingSphere(Pe.min, Pe.max);
            if (Be = Math.max(Math.min(Be, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Be * this.zoomOnFactor, this.mode === ue.d.ORTHOGRAPHIC_CAMERA) {
              const ee = this.oW().xd().getAspectRatio(this),
                Me = Be * this.zoomOnFactor / 2;
              this.orthoLeft = -Me * ee, this.orthoRight = Me * ee, this.orthoBottom = -Me, this.orthoTop = Me
            }
            this.focusOn({
              min: Pe.min,
              max: Pe.max,
              distance: Be
            }, Me)
          }
          focusOn(ee) {
            let Me, Pe, Be = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ee.min) {
              const Be = ee || this.oW().meshes;
              Me = ge.c.MinMax(Be), Pe = Ne.v.Distance(Me.min, Me.max)
            } else {
              Me = ee, Pe = ee.distance
            }
            this.DK = ge.c.Center(Me), Be || (this.maxZ = 2 * Pe)
          }
          createRigCamera(Me, Pe) {
            let Be = 0;
            switch (this.cameraRigMode) {
              case ue.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ue.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ue.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ue.d.RIG_MODE_VR:
                Be = this._cameraRigParams.stereoHalfAngle * (0 === Pe ? 1 : -1);
                break;
              case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Be = this._cameraRigParams.stereoHalfAngle * (0 === Pe ? -1 : 1)
            }
            const fe = new ee(Me, this.alpha + Be, this.beta, this.radius, this.DK, this.oW());
            return fe._cameraRigParams = {}, fe.isRigCamera = !0, fe.rigParent = this, fe.upVector = this.upVector, fe.mode = this.mode, fe.orthoLeft = this.orthoLeft, fe.orthoRight = this.orthoRight, fe.orthoBottom = this.orthoBottom, fe.orthoTop = this.orthoTop, fe
          }
          _updateRigCameras() {
            const ee = this._rigCameras[0],
              Me = this._rigCameras[1];
            switch (ee.beta = Me.beta = this.beta, this.cameraRigMode) {
              case ue.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ue.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ue.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ue.d.RIG_MODE_VR:
                ee.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Me.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ee.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Me.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Be = Ne.v.Distance(ee, Me),
              fe = this.oW().xd().getAspectRatio(this),
              Ee = Math.tan(this.fov / 2),
              Qe = Ee * fe,
              Fe = .5 * Be * Pe,
              ge = Fe * Math.sqrt(1 + 1 / (Qe * Qe)),
              Ue = Fe * Math.sqrt(1 + 1 / (Ee * Ee));
            return Math.max(ge, Ue)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(ze[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Fe = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.H)("target")], de = [(0, fe.s)("targetHost")], me = [(0, fe.L)()], Se = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.L)()], be = [(0, fe.L)()], ve = [(0, fe.L)()], ne = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], we = [(0, fe.L)()], Je = [(0, fe.L)()], Xe = [(0, fe.L)()], Ge = [(0, fe.L)()], Ve = [(0, fe.H)()], ye = [(0, fe.L)()], We = [(0, fe.L)()], Ye = [(0, fe.L)()], Te = [(0, fe.D)()], xe = [(0, fe.L)()], He = [(0, fe.L)()], qe = [(0, fe.L)()], (0, Be.j)(ee, null, me, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialAlphaOffset" in ee,
              get: ee => ee.inertialAlphaOffset
            },
            metadata: Ee
          }, null, pe), (0, Be.j)(ee, null, Se, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialBetaOffset" in ee,
              get: ee => ee.inertialBetaOffset
            },
            metadata: Ee
          }, null, pe), (0, Be.j)(ee, null, Ie, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialRadiusOffset" in ee,
              get: ee => ee.inertialRadiusOffset
            },
            metadata: Ee
          }, null, pe), (0, Be.j)(ee, null, ye, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningInertia" in ee,
              get: ee => ee.panningInertia
            },
            metadata: Ee
          }, null, pe), (0, Be.j)(ee, null, We, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomToMouseLocation" in ee,
              get: ee => ee.zoomToMouseLocation
            },
            metadata: Ee
          }, null, pe), (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "alpha" in ee,
              get: ee => ee.alpha,
              set: (ee, Me) => {
                ee.alpha = Me
              }
            },
            metadata: Ee
          }, ce, je), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ee => "beta" in ee,
              get: ee => ee.beta,
              set: (ee, Me) => {
                ee.beta = Me
              }
            },
            metadata: Ee
          }, se, he), (0, Be.j)(null, null, Fe, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ee => "radius" in ee,
              get: ee => ee.radius,
              set: (ee, Me) => {
                ee.radius = Me
              }
            },
            metadata: Ee
          }, te, eM), (0, Be.j)(null, null, Ue, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ee => "overrideCloneAlphaBetaRadius" in ee,
              get: ee => ee.overrideCloneAlphaBetaRadius,
              set: (ee, Me) => {
                ee.overrideCloneAlphaBetaRadius = Me
              }
            },
            metadata: Ee
          }, MM, PM), (0, Be.j)(null, null, Ke, {
            kind: "field",
            name: "DK",
            static: !1,
            private: !1,
            access: {
              has: ee => "DK" in ee,
              get: ee => ee.DK,
              set: (ee, Me) => {
                ee.DK = Me
              }
            },
            metadata: Ee
          }, BM, fM), (0, Be.j)(null, null, de, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ee => "_targetHost" in ee,
              get: ee => ee._targetHost,
              set: (ee, Me) => {
                ee._targetHost = Me
              }
            },
            metadata: Ee
          }, EM, NM), (0, Be.j)(null, null, De, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerAlphaLimit" in ee,
              get: ee => ee.lowerAlphaLimit,
              set: (ee, Me) => {
                ee.lowerAlphaLimit = Me
              }
            },
            metadata: Ee
          }, QM, FM), (0, Be.j)(null, null, be, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperAlphaLimit" in ee,
              get: ee => ee.upperAlphaLimit,
              set: (ee, Me) => {
                ee.upperAlphaLimit = Me
              }
            },
            metadata: Ee
          }, gM, UM), (0, Be.j)(null, null, ve, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerBetaLimit" in ee,
              get: ee => ee.lowerBetaLimit,
              set: (ee, Me) => {
                ee.lowerBetaLimit = Me
              }
            },
            metadata: Ee
          }, KM, kM), (0, Be.j)(null, null, ne, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperBetaLimit" in ee,
              get: ee => ee.upperBetaLimit,
              set: (ee, Me) => {
                ee.upperBetaLimit = Me
              }
            },
            metadata: Ee
          }, iM, dM), (0, Be.j)(null, null, Ae, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerRadiusLimit" in ee,
              get: ee => ee.lowerRadiusLimit,
              set: (ee, Me) => {
                ee.lowerRadiusLimit = Me
              }
            },
            metadata: Ee
          }, mM, OM), (0, Be.j)(null, null, ae, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperRadiusLimit" in ee,
              get: ee => ee.upperRadiusLimit,
              set: (ee, Me) => {
                ee.upperRadiusLimit = Me
              }
            },
            metadata: Ee
          }, RM, uM), (0, Be.j)(null, null, oe, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerTargetYLimit" in ee,
              get: ee => ee.lowerTargetYLimit,
              set: (ee, Me) => {
                ee.lowerTargetYLimit = Me
              }
            },
            metadata: Ee
          }, ZM, SM), (0, Be.j)(null, null, we, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningX" in ee,
              get: ee => ee.inertialPanningX,
              set: (ee, Me) => {
                ee.inertialPanningX = Me
              }
            },
            metadata: Ee
          }, rM, IM), (0, Be.j)(null, null, Je, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningY" in ee,
              get: ee => ee.inertialPanningY,
              set: (ee, Me) => {
                ee.inertialPanningY = Me
              }
            },
            metadata: Ee
          }, DM, bM), (0, Be.j)(null, null, Xe, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchToPanMaxDistance" in ee,
              get: ee => ee.pinchToPanMaxDistance,
              set: (ee, Me) => {
                ee.pinchToPanMaxDistance = Me
              }
            },
            metadata: Ee
          }, vM, nM), (0, Be.j)(null, null, Ge, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningDistanceLimit" in ee,
              get: ee => ee.panningDistanceLimit,
              set: (ee, Me) => {
                ee.panningDistanceLimit = Me
              }
            },
            metadata: Ee
          }, AM, aM), (0, Be.j)(null, null, Ve, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningOriginTarget" in ee,
              get: ee => ee.panningOriginTarget,
              set: (ee, Me) => {
                ee.panningOriginTarget = Me
              }
            },
            metadata: Ee
          }, oM, wM), (0, Be.j)(null, null, Ye, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomOnFactor" in ee,
              get: ee => ee.zoomOnFactor,
              set: (ee, Me) => {
                ee.zoomOnFactor = Me
              }
            },
            metadata: Ee
          }, JM, XM), (0, Be.j)(null, null, Te, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "targetScreenOffset" in ee,
              get: ee => ee.targetScreenOffset,
              set: (ee, Me) => {
                ee.targetScreenOffset = Me
              }
            },
            metadata: Ee
          }, lM, GM), (0, Be.j)(null, null, xe, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ee => "allowUpsideDown" in ee,
              get: ee => ee.allowUpsideDown,
              set: (ee, Me) => {
                ee.allowUpsideDown = Me
              }
            },
            metadata: Ee
          }, VM, yM), (0, Be.j)(null, null, He, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ee => "useInputToRestoreState" in ee,
              get: ee => ee.useInputToRestoreState,
              set: (ee, Me) => {
                ee.useInputToRestoreState = Me
              }
            },
            metadata: Ee
          }, LM, CM), (0, Be.j)(null, null, qe, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "restoreStateInterpolationFactor" in ee,
              get: ee => ee.restoreStateInterpolationFactor,
              set: (ee, Me) => {
                ee.restoreStateInterpolationFactor = Me
              }
            },
            metadata: Ee
          }, WM, YM), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ye = !1;
    Ye || (Ye = !0, Fe.c.AddNodeConstructor("ArcRotateCamera", ((ee, Me) => () => new We(ee, 0, 0, 1, Ne.v.Zero(), Me))), (0, Ge.h)("BABYLON.ArcRotateCamera", We))
  },
  43255: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be.c
    });
    var Be = Pe(43260);
    (0, Be.d)()
  },
  43260: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      d: () => ke
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(39674),
      Qe = Pe(43268),
      Fe = Pe(43225),
      ge = Pe(39593);
    let Ue = (() => {
        var ee;
        let Me, Pe, Fe = Qe.e,
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        return ee = class extends Fe {
          constructor(ee, Me, Pe, fe) {
            super(ee, Pe, fe), this.groundColor = (0, Be.m)(this, ge, new Ne.b(0, 0, 0)), this.direction = ((0, Be.m)(this, Ue), (0, Be.m)(this, Ke, void 0)), (0, Be.m)(this, ke), this.direction = Me || Ee.v.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ee) {
            return this.direction = Ee.v.Normalize(ee.subtract(Ee.v.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Pe.x, Pe.y, Pe.z, 0, Me), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Me), this
          }
          transferToNodeMaterialEffect(ee, Me) {
            const Pe = Ee.v.Normalize(this.direction);
            return ee.setFloat3(Me, Pe.x, Pe.y, Pe.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Qe.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ee, Me) {
            ee["HEMILIGHT" + Me] = !0
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.l)()], Pe = [(0, fe.H)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "groundColor" in ee,
              get: ee => ee.groundColor,
              set: (ee, Me) => {
                ee.groundColor = Me
              }
            },
            metadata: Ee
          }, ge, Ue), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ee => "direction" in ee,
              get: ee => ee.direction,
              set: (ee, Me) => {
                ee.direction = Me
              }
            },
            metadata: Ee
          }, Ke, ke), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ke = !1;

    function ke() {
      Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);