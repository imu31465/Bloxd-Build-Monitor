export const id = 309;
export const ids = [309];
export const modules = {
  43684: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Or
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39312),
      Cr = tr(39282),
      br = tr(39319),
      kr = tr(42988),
      Sr = tr(43186),
      Rr = tr(42940),
      Nr = tr(42683),
      yr = tr(39287);
    class qr {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(rr) {
        this._zoomStopsAnimation = rr
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(rr) {
        this._idleRotationSpeed = rr
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(rr) {
        this._idleRotationWaitTime = rr
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(rr) {
        this._idleRotationSpinupTime = rr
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
      attach(rr) {
        this._attachedCamera = rr;
        const Lr = this._attachedCamera.rM();
        this._onPrePointerObservableObserver = Lr.onPrePointerObservable.add((rr => {
          rr.type !== Rr.e.POINTERDOWN ? rr.type === Rr.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const rr = Nr.b.Now;
          let Lr = 0;
          null != this._lastFrameTime && (Lr = rr - this._lastFrameTime), this._lastFrameTime = rr, this._applyUserInteraction();
          const tr = rr - this._lastInteractionTime - this._idleRotationWaitTime,
            pr = Math.max(Math.min(tr / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * pr, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Lr / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const rr = this._attachedCamera.rM();
        this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(rr) {
        this._lastInteractionTime = rr ?? Nr.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < yr.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let rr = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (rr = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? rr : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Nr.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    tr(43691);
    class Br {
      constructor() {
        this._easingMode = Br.EASINGMODE_EASEIN
      }
      setEasingMode(rr) {
        const Lr = Math.min(Math.max(rr, 0), 2);
        this._easingMode = Lr
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(rr) {
        throw new Error("You must implement this method")
      }
      ease(rr) {
        switch (this._easingMode) {
          case Br.EASINGMODE_EASEIN:
            return this.easeInCore(rr);
          case Br.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - rr)
        }
        return rr >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - rr))) + .5 : .5 * this.easeInCore(2 * rr)
      }
    }
    Br.EASINGMODE_EASEIN = 0, Br.EASINGMODE_EASEOUT = 1, Br.EASINGMODE_EASEINOUT = 2;
    var ar = tr(43699);
    class er {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(rr) {
        if (this._autoTransitionRange === rr) return;
        this._autoTransitionRange = rr;
        const Lr = this._attachedCamera;
        Lr && (rr ? this._onMeshTargetChangedObserver = Lr.onMeshTargetChangedObservable.add((rr => {
          if (rr && (rr.computeWorldMatrix(!0), rr.YG)) {
            const Lr = rr.YG().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Lr, this.upperRadiusTransitionRange = .05 * Lr
          }
        })) : this._onMeshTargetChangedObserver && Lr.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(rr) {
        this._attachedCamera = rr, this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(rr) {
        return !!this._attachedCamera && (this._attachedCamera.radius === rr && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(rr) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (er.EasingFunction.setEasingMode(er.EasingMode), this._radiusBounceTransition = ar.c.CreateAnimation("radius", ar.c.ANIMATIONTYPE_FLOAT, 60, er.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Lr = ar.c.TransitionTo("radius", this._attachedCamera.radius + rr, this._attachedCamera, this._attachedCamera.rM(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Lr && this._animatables.push(Lr)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    er.EasingFunction = new class extends Br {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = rr
      }
      easeInCore(rr) {
        const Lr = Math.max(0, this.amplitude);
        return Math.pow(rr, 3) - rr * Lr * Math.sin(3.141592653589793 * rr)
      }
    }(.3), er.EasingMode = Br.EASINGMODE_EASEOUT;
    class Zr {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Kr.c, this._mode = Zr.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(rr) {
        this._mode = rr
      }
      get mode() {
        return this._mode
      }
      set radiusScale(rr) {
        this._radiusScale = rr
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(rr) {
        this._positionScale = rr
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(rr) {
        this._defaultElevation = rr
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(rr) {
        this._elevationReturnTime = rr
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(rr) {
        this._elevationReturnWaitTime = rr
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(rr) {
        this._zoomStopsAnimation = rr
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(rr) {
        this._framingTime = rr
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(rr) {
        this._attachedCamera = rr;
        const Lr = this._attachedCamera.rM();
        Zr.EasingFunction.setEasingMode(Zr.EasingMode), this._onPrePointerObservableObserver = Lr.onPrePointerObservable.add((rr => {
          rr.type !== Rr.e.POINTERDOWN ? rr.type === Rr.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = rr.onMeshTargetChangedObservable.add((rr => {
          rr && rr.YG && this.zoomOnMesh(rr, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const rr = this._attachedCamera.rM();
        this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        rr.computeWorldMatrix(!0);
        const pr = rr.YG().boundingBox;
        this.zoomOnBoundingInfo(pr.minimumWorld, pr.maximumWorld, Lr, tr)
      }
      zoomOnMeshHierarchy(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        rr.computeWorldMatrix(!0);
        const pr = rr.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(pr.min, pr.max, Lr, tr)
      }
      zoomOnMeshesHierarchy(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const pr = new Cr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          sr = new Cr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Kr = 0; Kr < rr.length; Kr++) {
          const Lr = rr[Kr].getHierarchyBoundingVectors(!0);
          Cr.r.CheckExtends(Lr.min, pr, sr), Cr.r.CheckExtends(Lr.max, pr, sr)
        }
        this.zoomOnBoundingInfo(pr, sr, Lr, tr)
      }
      zoomOnBoundingInfo(rr, Lr) {
        let tr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Kr = rr.y,
          br = Kr + (Lr.y - Kr) * this._positionScale,
          kr = Lr.subtract(rr).scale(.5);
        if (!isFinite(br)) return !1;
        if (pr) tr = new Cr.r(0, br, 0);
        else {
          const Lr = rr.add(kr);
          tr = new Cr.r(Lr.x, br, Lr.z)
        }
        this._vectorTransition || (this._vectorTransition = ar.c.CreateAnimation("target", ar.c.ANIMATIONTYPE_VECTOR3, 60, Zr.EasingFunction)), this._betaIsAnimating = !0;
        let Sr = ar.c.TransitionTo("target", tr, this._attachedCamera, this._attachedCamera.rM(), 60, this._vectorTransition, this._framingTime);
        Sr && this._animatables.push(Sr);
        let Rr = 0;
        if (this._mode === Zr.FitFrustumSidesMode) {
          const tr = this._calculateLowerRadiusFromModelBoundingSphere(rr, Lr);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = kr.length() + this._attachedCamera.minZ), Rr = tr
        } else this._mode === Zr.IgnoreBoundsSizeMode && (Rr = this._calculateLowerRadiusFromModelBoundingSphere(rr, Lr), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const tr = Lr.subtract(rr).length();
          this._attachedCamera.panningSensibility = 5e3 / tr, this._attachedCamera.wheelPrecision = 100 / Rr
        }
        return this._radiusTransition || (this._radiusTransition = ar.c.CreateAnimation("radius", ar.c.ANIMATIONTYPE_FLOAT, 60, Zr.EasingFunction)), Sr = ar.c.TransitionTo("radius", Rr, this._attachedCamera, this._attachedCamera.rM(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), sr && sr(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Sr && this._animatables.push(Sr), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(rr, Lr) {
        const tr = this._attachedCamera;
        if (!tr) return 0;
        let pr = tr._calculateLowerRadiusFromModelBoundingSphere(rr, Lr, this._radiusScale);
        return tr.lowerRadiusLimit && this._mode === Zr.IgnoreBoundsSizeMode && (pr = pr < tr.lowerRadiusLimit ? tr.lowerRadiusLimit : pr), tr.upperRadiusLimit && (pr = pr > tr.upperRadiusLimit ? tr.upperRadiusLimit : pr), pr
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const rr = Nr.b.Now - this._lastInteractionTime,
          Lr = .5 * Math.PI - this._defaultElevation,
          tr = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > tr && rr >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = ar.c.CreateAnimation("beta", ar.c.ANIMATIONTYPE_FLOAT, 60, Zr.EasingFunction));
          const rr = ar.c.TransitionTo("beta", Lr, this._attachedCamera, this._attachedCamera.rM(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          rr && this._animatables.push(rr)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Nr.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Zr.EasingFunction = new class extends Br {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = rr
      }
      easeInCore(rr) {
        return this.exponent <= 0 ? rr : (Math.exp(this.exponent * rr) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Zr.EasingMode = Br.EASINGMODE_EASEINOUT, Zr.IgnoreBoundsSizeMode = 0, Zr.FitFrustumSidesMode = 1;
    var vr = tr(42982),
      wr = tr(42973),
      xr = tr(43019),
      jr = tr(42866);
    let gr = (() => {
        var rr;
        let Lr, tr = [],
          Kr = [];
        return rr = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, pr.j)(this, tr, [0, 1, 2]), this._pointerInput = (0, pr.j)(this, Kr)
          }
          attachControl(rr) {
            rr = jr.j.BackCompatCameraNoPreventDefault(arguments);
            const Lr = this.camera.zB(),
              tr = Lr.getInputElement();
            let pr = 0,
              sr = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Kr => {
              const Cr = Kr.event,
                br = "touch" === Cr.pointerType;
              if (Kr.type !== Rr.e.POINTERMOVE && -1 === this.buttons.indexOf(Cr.button)) return;
              const kr = Cr.target;
              if (this._altKey = Cr.altKey, this._ctrlKey = Cr.ctrlKey, this._metaKey = Cr.metaKey, this._shiftKey = Cr.shiftKey, this._buttonsPressed = Cr.buttons, Lr.isPointerLock) {
                const rr = Cr.movementX,
                  Lr = Cr.movementY;
                this.onTouch(null, rr, Lr), this._pointA = null, this._pointB = null
              } else {
                if (Kr.type !== Rr.e.POINTERDOWN && Kr.type !== Rr.e.POINTERDOUBLETAP && br && this._pointA?.pointerId !== Cr.pointerId && this._pointB?.pointerId !== Cr.pointerId) return;
                if (Kr.type !== Rr.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !br)
                  if (Kr.type === Rr.e.POINTERDOUBLETAP) this.onDoubleTap(Cr.pointerType, Cr);
                  else if (Kr.type !== Rr.e.POINTERUP || this._currentMousePointerIdDown !== Cr.pointerId && !br) {
                  if (Kr.type === Rr.e.POINTERMOVE)
                    if (rr || Cr.preventDefault(), this._pointA && null === this._pointB) {
                      const rr = Cr.clientX - this._pointA.x,
                        Lr = Cr.clientY - this._pointA.y;
                      this._pointA.x = Cr.clientX, this._pointA.y = Cr.clientY, this.onTouch(this._pointA, rr, Lr)
                    } else if (this._pointA && this._pointB) {
                    const rr = this._pointA.pointerId === Cr.pointerId ? this._pointA : this._pointB;
                    rr.x = Cr.clientX, rr.y = Cr.clientY;
                    const Lr = this._pointA.x - this._pointB.x,
                      tr = this._pointA.y - this._pointB.y,
                      br = Lr * Lr + tr * tr,
                      kr = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Cr.pointerId,
                        type: Kr.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, pr, br, sr, kr), sr = kr, pr = br
                  }
                } else {
                  try {
                    kr?.releasePointerCapture(Cr.pointerId)
                  } catch (Sr) {}
                  br || (this._pointB = null), Lr._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Cr.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Cr.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== pr || sr) && (this.onMultiTouch(this._pointA, this._pointB, pr, 0, sr, null), pr = 0, sr = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Cr), rr || Cr.preventDefault()
                } else {
                  try {
                    kr?.setPointerCapture(Cr.pointerId)
                  } catch (Sr) {}
                  if (null === this._pointA) this._pointA = {
                    x: Cr.clientX,
                    y: Cr.clientY,
                    pointerId: Cr.pointerId,
                    type: Cr.pointerType,
                    button: Cr.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Cr.clientX,
                      y: Cr.clientY,
                      pointerId: Cr.pointerId,
                      type: Cr.pointerType,
                      button: Cr.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || br || (this._currentMousePointerIdDown = Cr.pointerId), this.onButtonDown(Cr), rr || (Cr.preventDefault(), tr && tr.focus())
                }
              }
            }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, Rr.e.POINTERDOWN | Rr.e.POINTERUP | Rr.e.POINTERMOVE | Rr.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, pr = 0, sr = null, this.onLostFocus()
            }, this._contextMenuBind = rr => this.onContextMenu(rr), tr && tr.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Kr = this.camera.rM().zB().getHostWindow();
            Kr && jr.j.RegisterTopRootEvents(Kr, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const rr = this.camera.rM().zB().getHostWindow();
              rr && jr.j.UnregisterTopRootEvents(rr, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const rr = this.camera.rM().zB().getInputElement();
                rr && rr.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(rr, Lr) {}
          onTouch(rr, Lr, tr) {}
          onMultiTouch(rr, Lr, tr, pr, sr, Kr) {}
          onContextMenu(rr) {
            rr.preventDefault()
          }
          onButtonDown(rr) {}
          onButtonUp(rr) {}
          onLostFocus() {}
        }, (() => {
          const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: rr => "buttons" in rr,
              get: rr => rr.buttons,
              set: (rr, Lr) => {
                rr.buttons = Lr
              }
            },
            metadata: Cr
          }, tr, Kr), Cr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Cr
          })
        })(), rr
      })(),
      cr = (() => {
        var rr;
        let Lr, tr, Kr, Cr = gr,
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        return rr = class extends Cr {
          constructor() {
            super(...arguments), this.pinchZoom = (0, pr.j)(this, br, !0), this.multiTouchPanning = ((0, pr.j)(this, kr), (0, pr.j)(this, Sr, !0)), this.multiTouchPanAndZoom = ((0, pr.j)(this, Rr), (0, pr.j)(this, Nr, !0)), this._isPinching = ((0, pr.j)(this, yr), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(rr, Lr) {}
          _computeMultiTouchPanning(rr, Lr) {}
          onMultiTouch(rr, Lr, tr, pr, sr, Kr) {
            0 === tr && null === sr || 0 === pr && null === Kr || (this.multiTouchPanAndZoom ? (this._computePinchZoom(tr, pr), this._computeMultiTouchPanning(sr, Kr)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(tr, pr), this._isPinching = !0) : this._computeMultiTouchPanning(sr, Kr)) : this.multiTouchPanning ? this._computeMultiTouchPanning(sr, Kr) : this.pinchZoom && this._computePinchZoom(tr, pr))
          }
          onButtonUp(rr) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Cr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchZoom" in rr,
              get: rr => rr.pinchZoom,
              set: (rr, Lr) => {
                rr.pinchZoom = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: rr => "multiTouchPanning" in rr,
              get: rr => rr.multiTouchPanning,
              set: (rr, Lr) => {
                rr.multiTouchPanning = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, pr.h)(null, null, Kr, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "multiTouchPanAndZoom" in rr,
              get: rr => rr.multiTouchPanAndZoom,
              set: (rr, Lr) => {
                rr.multiTouchPanAndZoom = Lr
              }
            },
            metadata: qr
          }, Nr, yr), qr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          })
        })(), rr
      })(),
      lr = (() => {
        var rr;
        let Lr, tr, Kr, Cr, br, kr, Sr, Rr = cr,
          Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [],
          Zr = [],
          vr = [],
          wr = [],
          xr = [],
          jr = [],
          gr = [],
          lr = [],
          fr = [];
        return rr = class extends Rr {
          constructor() {
            super(...arguments), this.buttons = (0, pr.j)(this, Nr, [0, 1, 2]), this.angularSensibilityX = ((0, pr.j)(this, yr), (0, pr.j)(this, qr, 1e3)), this.angularSensibilityY = ((0, pr.j)(this, Br), (0, pr.j)(this, ar, 1e3)), this.pinchPrecision = ((0, pr.j)(this, er), (0, pr.j)(this, Zr, 12)), this.pinchDeltaPercentage = ((0, pr.j)(this, vr), (0, pr.j)(this, wr, 0)), this.useNaturalPinchZoom = ((0, pr.j)(this, xr), (0, pr.j)(this, jr, !1)), this.panningSensibility = ((0, pr.j)(this, gr), (0, pr.j)(this, lr, 1e3)), this.pinchInwards = ((0, pr.j)(this, fr), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(rr, Lr) {
            if (rr && Lr) {
              const tr = Lr.x - rr.x,
                pr = Lr.y - rr.y,
                sr = this.camera.movement.input.getEntry("pointer", "pan"),
                Kr = sr?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Kr && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -tr * Kr, this.camera.movement.panAccumulatedPixels.y += pr * Kr)
            }
          }
          _computePinchZoom(Lr, tr) {
            const pr = this.camera.radius || rr.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = pr * Math.sqrt(Lr) / Math.sqrt(tr);
            else if (this.pinchDeltaPercentage) {
              const rr = .001 * (tr - Lr) * pr * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += rr
            } else {
              const rr = (tr - Lr) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += rr
            }
          }
          onTouch(rr, Lr, tr) {
            const pr = this._activeEntry ?? (this.camera.zB().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (pr)
              if ("pan" === pr.interaction) {
                const rr = pr.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== rr && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Lr * rr, this.camera.movement.panAccumulatedPixels.y += tr * rr)
              } else if ("rotate" === pr.interaction) {
              const rr = pr.K4 ?? pr.sensitivity ?? 1 / this.angularSensibilityX,
                sr = pr.f4 ?? pr.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Lr * rr, this.camera.movement.rotationAccumulatedPixels.y += -tr * sr
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(rr, Lr, tr, pr, sr, Kr) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(pr) - Math.sqrt(tr)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(rr, Lr, tr, pr, sr, Kr)
          }
          onButtonDown(rr) {
            this._pointerConditions.button = rr.button, this._pointerModifiers.ctrl = rr.ctrlKey, this._pointerModifiers.alt = rr.altKey, this._pointerModifiers.shift = rr.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(rr)
          }
          onButtonUp(rr) {
            this._activeEntry = null, super.onButtonUp(rr)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: rr => "buttons" in rr,
              get: rr => rr.buttons,
              set: (rr, Lr) => {
                rr.buttons = Lr
              }
            },
            metadata: cr
          }, Nr, yr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: rr => "angularSensibilityX" in rr,
              get: rr => rr.angularSensibilityX,
              set: (rr, Lr) => {
                rr.angularSensibilityX = Lr
              }
            },
            metadata: cr
          }, qr, Br), (0, pr.h)(null, null, Kr, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: rr => "angularSensibilityY" in rr,
              get: rr => rr.angularSensibilityY,
              set: (rr, Lr) => {
                rr.angularSensibilityY = Lr
              }
            },
            metadata: cr
          }, ar, er), (0, pr.h)(null, null, Cr, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchPrecision" in rr,
              get: rr => rr.pinchPrecision,
              set: (rr, Lr) => {
                rr.pinchPrecision = Lr
              }
            },
            metadata: cr
          }, Zr, vr), (0, pr.h)(null, null, br, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchDeltaPercentage" in rr,
              get: rr => rr.pinchDeltaPercentage,
              set: (rr, Lr) => {
                rr.pinchDeltaPercentage = Lr
              }
            },
            metadata: cr
          }, wr, xr), (0, pr.h)(null, null, kr, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "useNaturalPinchZoom" in rr,
              get: rr => rr.useNaturalPinchZoom,
              set: (rr, Lr) => {
                rr.useNaturalPinchZoom = Lr
              }
            },
            metadata: cr
          }, jr, gr), (0, pr.h)(null, null, Sr, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningSensibility" in rr,
              get: rr => rr.panningSensibility,
              set: (rr, Lr) => {
                rr.panningSensibility = Lr
              }
            },
            metadata: cr
          }, lr, fr), cr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cr
          })
        })(), rr.MinimumRadiusForPinch = .001, rr
      })();
    xr.d.ArcRotateCameraPointersInput = lr;
    var fr = tr(42942);
    let ur = (() => {
      var rr;
      let Lr, tr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar = [],
        er = [],
        Zr = [],
        vr = [],
        wr = [],
        xr = [],
        gr = [],
        cr = [],
        lr = [],
        ur = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [];
      return rr = class {
        constructor() {
          this.camera = (0, pr.j)(this, ar), this.keysUp = (0, pr.j)(this, er, [38]), this.keysDown = ((0, pr.j)(this, Zr), (0, pr.j)(this, vr, [40])), this.keysLeft = ((0, pr.j)(this, wr), (0, pr.j)(this, xr, [37])), this.keysRight = ((0, pr.j)(this, gr), (0, pr.j)(this, cr, [39])), this.keysReset = ((0, pr.j)(this, lr), (0, pr.j)(this, ur, [220])), this.keysZoomIn = ((0, pr.j)(this, Hr), (0, pr.j)(this, Er, [187, 107])), this.keysZoomOut = ((0, pr.j)(this, Yr), (0, pr.j)(this, Fr, [189, 109])), this.panningSensibility = ((0, pr.j)(this, ir), (0, pr.j)(this, nr, 50)), this.zoomingSensibility = ((0, pr.j)(this, Dr), (0, pr.j)(this, Tr, 25)), this.angularSpeed = ((0, pr.j)(this, Jr), (0, pr.j)(this, Wr, .01)), this._useAltToZoom = ((0, pr.j)(this, Pr), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Cr.n, this._panDirection = new Cr.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(rr) {
          this._useAltToZoom = rr, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const rr = this.camera.movement.input,
            Lr = rr.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Lr ? rr.inputMap.splice(rr.inputMap.indexOf(Lr), 1) : this._useAltToZoom && !Lr && rr.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(rr) {
          rr = jr.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.zB(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lr => {
            const tr = Lr.event;
            if (!tr.metaKey)
              if (Lr.type === fr.e.KEYDOWN) {
                if (this._ctrlPressed = tr.ctrlKey, this._altPressed = tr.altKey, -1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysReset.indexOf(tr.keyCode) || -1 !== this.keysZoomIn.indexOf(tr.keyCode) || -1 !== this.keysZoomOut.indexOf(tr.keyCode)) {
                  -1 === this._keys.indexOf(tr.keyCode) && this._keys.push(tr.keyCode), tr.preventDefault && (rr || tr.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysReset.indexOf(tr.keyCode) || -1 !== this.keysZoomIn.indexOf(tr.keyCode) || -1 !== this.keysZoomOut.indexOf(tr.keyCode)) {
              const Lr = this._keys.indexOf(tr.keyCode);
              Lr >= 0 && this._keys.splice(Lr, 1), tr.preventDefault && (rr || tr.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const rr = this.camera,
              Lr = rr.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const tr = this._rotateDirection.set(0, 0),
              pr = this._panDirection.set(0, 0);
            let sr = 0,
              Kr = 0;
            for (let Cr = 0; Cr < this._keys.length; Cr++) {
              const br = this._keys[Cr];
              if (this._keyboardConditions.key = br, -1 === this.keysReset.indexOf(br)) {
                const rr = Lr.resolveInteraction("keyboard", this._keyboardConditions);
                if (rr)
                  if ("pan" === rr.interaction) Kr = Math.max(Kr, rr.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(br) ? pr.x -= 1 : -1 !== this.keysRight.indexOf(br) ? pr.x += 1 : -1 !== this.keysUp.indexOf(br) ? pr.y += 1 : -1 !== this.keysDown.indexOf(br) && (pr.y -= 1);
                  else if ("zoom" === rr.interaction) {
                  const tr = rr.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(br) || -1 !== this.keysZoomIn.indexOf(br) ? Lr.handlers.zoom(tr) : -1 === this.keysDown.indexOf(br) && -1 === this.keysZoomOut.indexOf(br) || Lr.handlers.zoom(-tr)
                } else "rotate" === rr.interaction && (sr = Math.max(sr, rr.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(br) ? tr.x -= 1 : -1 !== this.keysRight.indexOf(br) ? tr.x += 1 : -1 !== this.keysUp.indexOf(br) ? tr.y -= 1 : -1 !== this.keysDown.indexOf(br) && (tr.y += 1))
              } - 1 !== this.keysReset.indexOf(br) && rr.useInputToRestoreState && rr.restoreState()
            }
            0 === tr.x && 0 === tr.y || (tr.normalize().scaleInPlace(sr), Lr.handlers.rotate(tr.x, tr.y)), 0 === pr.x && 0 === pr.y || (pr.normalize().scaleInPlace(Kr), Lr.handlers.pan(pr.x, pr.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], (0, pr.h)(rr, null, Br, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAltToZoom" in rr,
            get: rr => rr.useAltToZoom
          },
          metadata: Cr
        }, null, ar), (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysUp" in rr,
            get: rr => rr.keysUp,
            set: (rr, Lr) => {
              rr.keysUp = Lr
            }
          },
          metadata: Cr
        }, er, Zr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysDown" in rr,
            get: rr => rr.keysDown,
            set: (rr, Lr) => {
              rr.keysDown = Lr
            }
          },
          metadata: Cr
        }, vr, wr), (0, pr.h)(null, null, Kr, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysLeft" in rr,
            get: rr => rr.keysLeft,
            set: (rr, Lr) => {
              rr.keysLeft = Lr
            }
          },
          metadata: Cr
        }, xr, gr), (0, pr.h)(null, null, br, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRight" in rr,
            get: rr => rr.keysRight,
            set: (rr, Lr) => {
              rr.keysRight = Lr
            }
          },
          metadata: Cr
        }, cr, lr), (0, pr.h)(null, null, kr, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysReset" in rr,
            get: rr => rr.keysReset,
            set: (rr, Lr) => {
              rr.keysReset = Lr
            }
          },
          metadata: Cr
        }, ur, Hr), (0, pr.h)(null, null, Sr, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysZoomIn" in rr,
            get: rr => rr.keysZoomIn,
            set: (rr, Lr) => {
              rr.keysZoomIn = Lr
            }
          },
          metadata: Cr
        }, Er, Yr), (0, pr.h)(null, null, Rr, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysZoomOut" in rr,
            get: rr => rr.keysZoomOut,
            set: (rr, Lr) => {
              rr.keysZoomOut = Lr
            }
          },
          metadata: Cr
        }, Fr, ir), (0, pr.h)(null, null, Nr, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "panningSensibility" in rr,
            get: rr => rr.panningSensibility,
            set: (rr, Lr) => {
              rr.panningSensibility = Lr
            }
          },
          metadata: Cr
        }, nr, Dr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "zoomingSensibility" in rr,
            get: rr => rr.zoomingSensibility,
            set: (rr, Lr) => {
              rr.zoomingSensibility = Lr
            }
          },
          metadata: Cr
        }, Tr, Jr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: rr => "angularSpeed" in rr,
            get: rr => rr.angularSpeed,
            set: (rr, Lr) => {
              rr.angularSpeed = Lr
            }
          },
          metadata: Cr
        }, Wr, Pr), Cr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cr
        })
      })(), rr
    })();
    xr.d.ArcRotateCameraKeyboardMoveInput = ur;
    var Hr = tr(39997),
      Er = tr(42949);
    let Yr = (() => {
      var rr;
      let Lr, tr, Kr, kr = [],
        Sr = [],
        Nr = [],
        qr = [],
        Br = [],
        ar = [];
      return rr = class {
        constructor() {
          this.wheelPrecision = (0, pr.j)(this, kr, 3), this.zoomToMouseLocation = ((0, pr.j)(this, Sr), (0, pr.j)(this, Nr, !1)), this.wheelDeltaPercentage = ((0, pr.j)(this, qr), (0, pr.j)(this, Br, 0)), this.customComputeDeltaFromMouseWheel = ((0, pr.j)(this, ar), null), this._viewOffset = new Cr.r(0, 0, 0), this._globalOffset = new Cr.r(0, 0, 0), this._inertialPanning = Cr.r.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(rr, Lr) {
          let tr;
          const pr = .01 * rr * this.wheelDeltaPercentage * Lr;
          return tr = rr > 0 ? pr / (1 + this.wheelDeltaPercentage) : pr * (1 + this.wheelDeltaPercentage), tr
        }
        attachControl(rr) {
          rr = jr.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lr => {
            if (Lr.type !== Rr.e.POINTERWHEEL) return;
            const tr = Lr.event;
            let pr;
            const sr = tr.deltaMode === Er.e.DOM_DELTA_LINE ? 40 : 1,
              Kr = -tr.deltaY * sr;
            if (this.customComputeDeltaFromMouseWheel) pr = this.customComputeDeltaFromMouseWheel(Kr, this, tr);
            else if (this.wheelDeltaPercentage) {
              if (pr = this._computeDeltaFromMouseWheelLegacyEvent(Kr, this.camera.radius), pr > 0) {
                const rr = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Lr = this.camera.radius,
                  tr = rr + pr;
                for (let pr = 0; pr < 20 && !(Lr <= tr) && !(Math.abs(tr * this.camera.inertia) < .001); pr++) Lr -= tr, tr *= this.camera.inertia;
                Lr = (0, br.Clamp)(Lr, 0, Number.MAX_VALUE), pr = this._computeDeltaFromMouseWheelLegacyEvent(Kr, Lr)
              }
            } else {
              const rr = this.camera.movement.input.getEntry("wheel", "zoom");
              pr = Kr * (rr?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            pr && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(pr)) : this.camera.movement.zoomAccumulatedPixels += pr), tr.preventDefault && (rr || tr.preventDefault())
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._wheel, Rr.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.ILr(0)
        }
        detachControl() {
          this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const rr = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(rr.inertialAlphaOffset) + Math.abs(rr.inertialBetaOffset) + Math.abs(rr.inertialRadiusOffset)) {
            this._updateHitPlane(), rr.target.addInPlace(this._inertialPanning), rr.radius -= this._zoomToMouseRadiusOffset;
            const Lr = rr.movement.getFrameIndependentDecay(rr.inertia);
            this._inertialPanning.scaleInPlace(Lr), this._zoomToMouseRadiusOffset *= Lr, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < yr.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const rr = this.camera,
            Lr = rr.target.subtract(rr.position);
          this._hitPlane = Hr.e.FromPositionAndNormal(rr.target, Lr)
        }
        _getPosition() {
          const rr = this.camera,
            Lr = rr.rM(),
            tr = Lr.createPickingRay(Lr.pointerX, Lr.pointerY, Cr.c.Identity(), rr, !1);
          0 === rr.targetScreenOffset.x && 0 === rr.targetScreenOffset.y || (this._viewOffset.set(rr.targetScreenOffset.x, rr.targetScreenOffset.y, 0), rr.getViewMatrix().invertToRef(rr._cameraTransformMatrix), this._globalOffset = Cr.r.TransformNormal(this._viewOffset, rr._cameraTransformMatrix), tr.origin.addInPlace(this._globalOffset));
          let pr = 0;
          return this._hitPlane && (pr = tr.intersectsPlane(this._hitPlane) ?? 0), tr.origin.addInPlace(tr.direction.scaleInPlace(pr))
        }
        _zoomToMouse(rr) {
          const Lr = this.camera,
            tr = 1 - Lr.inertia,
            pr = Lr.movement.getFrameIndependentInputScale(Lr.inertia);
          if (Lr.lowerRadiusLimit) {
            const sr = Lr.lowerRadiusLimit ?? 0;
            Lr.radius - (this._zoomToMouseRadiusOffset + rr * pr) / tr < sr && (rr = ((Lr.radius - sr) * tr - this._zoomToMouseRadiusOffset) / pr)
          }
          if (Lr.upperRadiusLimit) {
            const sr = Lr.upperRadiusLimit ?? 0;
            Lr.radius - (this._zoomToMouseRadiusOffset + rr * pr) / tr > sr && (rr = ((Lr.radius - sr) * tr - this._zoomToMouseRadiusOffset) / pr)
          }
          const sr = rr / tr / Lr.radius,
            Kr = this._getPosition(),
            br = Cr.k.ra[6];
          Kr.subtractToRef(Lr.target, br), br.scaleInPlace(sr), br.scaleInPlace(tr), br.scaleInPlace(pr), this._inertialPanning.addInPlace(br), this._zoomToMouseRadiusOffset += rr * pr
        }
        _zeroIfClose(rr) {
          Math.abs(rr.x) < yr.b && (rr.x = 0), Math.abs(rr.y) < yr.b && (rr.y = 0), Math.abs(rr.z) < yr.b && (rr.z = 0)
        }
      }, (() => {
        const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecision" in rr,
            get: rr => rr.wheelPrecision,
            set: (rr, Lr) => {
              rr.wheelPrecision = Lr
            }
          },
          metadata: Cr
        }, kr, Sr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: rr => "zoomToMouseLocation" in rr,
            get: rr => rr.zoomToMouseLocation,
            set: (rr, Lr) => {
              rr.zoomToMouseLocation = Lr
            }
          },
          metadata: Cr
        }, Nr, qr), (0, pr.h)(null, null, Kr, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelDeltaPercentage" in rr,
            get: rr => rr.wheelDeltaPercentage,
            set: (rr, Lr) => {
              rr.wheelDeltaPercentage = Lr
            }
          },
          metadata: Cr
        }, Br, ar), Cr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cr
        })
      })(), rr
    })();
    xr.d.ArcRotateCameraMouseWheelInput = Yr;
    var Fr, ir, nr = tr(42666);
    class Dr extends xr.g {
      constructor(rr) {
        super(rr)
      }
      addMouseWheel() {
        return this.add(new Yr), this
      }
      addPointers() {
        return this.add(new lr), this
      }
      addKeyboard() {
        return this.add(new ur), this
      }
    }(Fr = Dr.prototype).addVRDeviceOrientation ?? (Fr.addVRDeviceOrientation = (0, nr.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ir = Dr.prototype).addGamepad ?? (ir.addGamepad = (0, nr.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var Tr = tr(39332),
      Jr = tr(43002),
      Wr = tr(43010);
    class Pr extends Jr.e {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr), this.input = new Wr.e({
          pan: (rr, Lr) => {
            this.panAccumulatedPixels.x += rr, this.panAccumulatedPixels.y += Lr
          },
          rotate: (rr, Lr) => {
            this.rotationAccumulatedPixels.x += rr, this.rotationAccumulatedPixels.y += Lr
          },
          zoom: rr => {
            this.zoomAccumulatedPixels += rr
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

    function or(rr, Lr) {
      return isNaN(rr) ? Lr : rr
    }
    let Or = (() => {
        var rr;
        let Lr, tr, kr, Rr, Nr, Br, ar, xr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Tr, Jr, Wr, Or, Ar, dr, Ir, Xr, Mr, hr = wr.e,
          mr = [],
          Gr = [],
          Qr = [],
          Vr = [],
          zr = [],
          Ur = [],
          rL = [],
          LL = [],
          tL = [],
          pL = [],
          sL = [],
          KL = [],
          CL = [],
          bL = [],
          kL = [],
          SL = [],
          RL = [],
          NL = [],
          yL = [],
          qL = [],
          BL = [],
          aL = [],
          eL = [],
          ZL = [],
          vL = [],
          wL = [],
          xL = [],
          jL = [],
          gL = [],
          cL = [],
          lL = [],
          fL = [],
          uL = [],
          HL = [],
          EL = [],
          YL = [],
          FL = [],
          iL = [],
          nL = [],
          DL = [],
          TL = [],
          JL = [],
          WL = [],
          PL = [],
          oL = [],
          OL = [],
          AL = [];
        return rr = class extends hr {
          get target() {
            return this.dN
          }
          set target(rr) {
            this.setTarget(rr)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(rr) {
            rr && this.setTarget(rr)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(rr) {
            this.setPosition(rr)
          }
          set upVector(rr) {
            this._upToYMatrix || (this._yToUpMatrix = new Cr.c, this._upToYMatrix = new Cr.c, this._upVector = Cr.r.Zero()), rr.normalize(), this._upVector.gJ(rr), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Cr.c.RotationAlignToRef(Cr.r.UpReadOnly, this._upVector, this._yToUpMatrix), Cr.c.RotationAlignToRef(this._upVector, Cr.r.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const rr = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialAlphaOffset(rr) {
            this._inertialAlphaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const rr = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialBetaOffset(rr) {
            this._inertialBetaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const rr = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialRadiusOffset(rr) {
            this._inertialRadiusOffset = rr, 0 === rr && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(rr) {
            this._panningInertia = rr, this.movement && (this.movement.panInertia = rr)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(rr) {
            this._inertia = rr, this.movement && (this.movement.rotationInertia = rr, this.movement.zoomInertia = rr)
          }
          get angularSensibilityX() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.angularSensibilityX : 0
          }
          set angularSensibilityX(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.angularSensibilityX = rr)
          }
          get angularSensibilityY() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.angularSensibilityY : 0
          }
          set angularSensibilityY(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.angularSensibilityY = rr)
          }
          get pinchPrecision() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.pinchPrecision : 0
          }
          set pinchPrecision(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.pinchPrecision = rr)
          }
          get pinchDeltaPercentage() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.pinchDeltaPercentage = rr)
          }
          get useNaturalPinchZoom() {
            const rr = this.inputs.attached.pointers;
            return !!rr && rr.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.useNaturalPinchZoom = rr)
          }
          get panningSensibility() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.panningSensibility : 0
          }
          set panningSensibility(rr) {
            const Lr = this.inputs.attached.pointers;
            Lr && (Lr.panningSensibility = rr)
          }
          get keysUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUp : []
          }
          set keysUp(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysUp = rr)
          }
          get keysDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDown : []
          }
          set keysDown(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysDown = rr)
          }
          get keysLeft() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysLeft : []
          }
          set keysLeft(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysLeft = rr)
          }
          get keysRight() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRight : []
          }
          set keysRight(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysRight = rr)
          }
          get wheelPrecision() {
            const rr = this.inputs.attached.mousewheel;
            return rr ? rr.wheelPrecision : 0
          }
          set wheelPrecision(rr) {
            const Lr = this.inputs.attached.mousewheel;
            Lr && (Lr.wheelPrecision = rr)
          }
          get zoomToMouseLocation() {
            const rr = this.inputs.attached.mousewheel;
            return !!rr && rr.zoomToMouseLocation
          }
          set zoomToMouseLocation(rr) {
            const Lr = this.inputs.attached.mousewheel;
            Lr && (Lr.zoomToMouseLocation = rr)
          }
          get wheelDeltaPercentage() {
            const rr = this.inputs.attached.mousewheel;
            return rr ? rr.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(rr) {
            const Lr = this.inputs.attached.mousewheel;
            Lr && (Lr.wheelDeltaPercentage = rr)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(rr) {
            this._useCtrlForPanningInternal = rr;
            const Lr = this.movement.input,
              tr = Lr.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !rr && tr ? Lr.inputMap.splice(Lr.inputMap.indexOf(tr), 1) : rr && !tr && Lr.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const pr = Lr.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !rr && pr ? Lr.inputMap.splice(Lr.inputMap.indexOf(pr), 1) : rr && !pr && Lr.addEntry({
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
          set _panningMouseButton(rr) {
            this._panningMouseButtonInternal = rr;
            const Lr = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Lr && (Lr.button = rr)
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
          set useBouncingBehavior(rr) {
            rr !== this.useBouncingBehavior && (rr ? (this._bouncingBehavior = new er, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(rr) {
            rr !== this.useFramingBehavior && (rr ? (this._framingBehavior = new Zr, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(rr) {
            rr !== this.useAutoRotationBehavior && (rr ? (this._autoRotationBehavior = new qr, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(rr, Lr, tr, sr, br, kr) {
            var Sr;
            let Rr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(rr, Cr.r.Zero(), kr, Rr), Sr = this, this.alpha = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, void 0)), this.beta = ((0, pr.j)(this, Qr), (0, pr.j)(this, Vr, void 0)), this.radius = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, void 0)), this.overrideCloneAlphaBetaRadius = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, void 0)), this.dN = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, void 0)), this._targetHost = ((0, pr.j)(this, sL), (0, pr.j)(this, KL, void 0)), this._upToYMatrix = (0, pr.j)(this, CL), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, pr.j)(this, bL, null), this.upperAlphaLimit = ((0, pr.j)(this, kL), (0, pr.j)(this, SL, null)), this.lowerBetaLimit = ((0, pr.j)(this, RL), (0, pr.j)(this, NL, .01)), this.upperBetaLimit = ((0, pr.j)(this, yL), (0, pr.j)(this, qL, Math.PI - .01)), this.lowerRadiusLimit = ((0, pr.j)(this, BL), (0, pr.j)(this, aL, null)), this.upperRadiusLimit = ((0, pr.j)(this, eL), (0, pr.j)(this, ZL, null)), this.lowerTargetYLimit = ((0, pr.j)(this, vL), (0, pr.j)(this, wL, -1 / 0)), this.inertialPanningX = ((0, pr.j)(this, xL), (0, pr.j)(this, jL, 0)), this.inertialPanningY = ((0, pr.j)(this, gL), (0, pr.j)(this, cL, 0)), this.pinchToPanMaxDistance = ((0, pr.j)(this, lL), (0, pr.j)(this, fL, 20)), this.panningDistanceLimit = ((0, pr.j)(this, uL), (0, pr.j)(this, HL, null)), this.panningOriginTarget = ((0, pr.j)(this, EL), (0, pr.j)(this, YL, Cr.r.Zero())), this._panningInertia = ((0, pr.j)(this, FL), .9), this._inertia = .9, this.zoomOnFactor = (0, pr.j)(this, iL, 1), this.targetScreenOffset = ((0, pr.j)(this, nL), (0, pr.j)(this, DL, Cr.n.Zero())), this.allowUpsideDown = ((0, pr.j)(this, TL), (0, pr.j)(this, JL, !0)), this.useInputToRestoreState = ((0, pr.j)(this, WL), (0, pr.j)(this, PL, !0)), this.restoreStateInterpolationFactor = ((0, pr.j)(this, oL), (0, pr.j)(this, OL, 0)), this._currentInterpolationFactor = ((0, pr.j)(this, AL), 0), this._viewMatrix = new Cr.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Cr.r(1, 1, 0), this._transformedDirection = new Cr.r, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Kr.c, this.checkCollisions = !1, this.collisionRadius = new Cr.r(.5, .5, .5), this._previousPosition = Cr.r.Zero(), this._collisionVelocity = Cr.r.Zero(), this._newPosition = Cr.r.Zero(), this._computationVector = Cr.r.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Cr.r(NaN, NaN, NaN), this._goalTargetScreenOffset = new Cr.n(NaN, NaN), this._onCollisionPositionChange = function(rr, Lr) {
              let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              tr ? (Sr.setPosition(Lr), Sr.Vy && Sr.Vy(tr)) : Sr._previousPosition.gJ(Sr._position);
              const pr = Math.cos(Sr.alpha),
                sr = Math.sin(Sr.alpha),
                Kr = Math.cos(Sr.beta);
              let Cr = Math.sin(Sr.beta);
              0 === Cr && (Cr = 1e-4);
              const br = Sr._getTargetPosition();
              Sr._computationVector.jtr(Sr.radius * pr * Cr, Sr.radius * Kr, Sr.radius * sr * Cr), br.addToRef(Sr._computationVector, Sr._newPosition), Sr._position.gJ(Sr._newPosition);
              let kr = Sr.upVector;
              Sr.allowUpsideDown && Sr.beta < 0 && (kr = kr.clone(), kr = kr.ta()), Sr._computeViewMatrix(Sr._position, br, kr), Sr._viewMatrix.addAtIndex(12, Sr.targetScreenOffset.x), Sr._viewMatrix.addAtIndex(13, Sr.targetScreenOffset.y), Sr._collisionTriggered = !1
            }, this.dN = Cr.r.Zero(), br && this.setTarget(br), this.alpha = Lr, this.beta = tr, this.radius = sr, this.getViewMatrix(), this.inputs = new Dr(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Pr(this.rM(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.dN = new Cr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Cr.n.Zero()
          }
          _updateCache(rr) {
            rr || super._updateCache(), this._cache.dN.gJ(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.gJ(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const rr = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? rr.addToRef(this._targetBoundingCenter, this.dN) : this.dN.gJ(rr)
            }
            const rr = this._getLockedTargetPosition();
            return rr || this.dN
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > yr.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Kr = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Kr ? this._currentInterpolationFactor = Kr : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = or(rr, this._goalAlpha), this._goalBeta = or(Lr, this._goalBeta), this._goalRadius = or(tr, this._goalRadius), this._goalTarget.set(or(pr.x, this._goalTarget.x), or(pr.y, this._goalTarget.y), or(pr.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(or(sr.x, this._goalTargetScreenOffset.x), or(sr.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, br.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, br.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, br.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, br.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.dN.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(rr, Lr) {
            let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const sr = arguments;
            Lr = jr.j.BackCompatCameraNoPreventDefault(sr), this._useCtrlForPanning = tr, this._panningMouseButton = pr, "boolean" === typeof sr[0] && (sr.length > 1 && (this._useCtrlForPanning = sr[1]), sr.length > 2 && (this._panningMouseButton = sr[2])), this.inputs.attachElement(Lr), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(rr, Lr, tr) {
            const pr = this.invertRotation ? -1 : 1;
            let sr = rr * this._calculateHandednessMultiplier();
            this.beta < 0 && (sr *= -1), this.alpha += sr * pr, this.beta += Lr * pr, this.radius -= tr
          }
          _applyPanDelta(rr, Lr) {
            const tr = Cr.k.ra[0].jtr(rr, Lr, Lr);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), tr.multiplyInPlace(this.panningAxis), Cr.r.TransformNormalToRef(tr, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const rr = this.upVector,
                Lr = Cr.r.CrossToRef(this._transformedDirection, rr, this._transformedDirection);
              Cr.r.CrossToRef(rr, Lr, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.dN);
                Cr.r.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.dN.gJ(this._transformedDirection)
              } else {
                if (this.parent) {
                  const rr = Cr.k.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(rr), rr.transposeToRef(rr), Cr.r.TransformCoordinatesToRef(this._transformedDirection, rr, this._transformedDirection)
                }
                this.dN.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let rr = !1;
            this.movement.computeCurrentFrameDeltas();
            const Lr = this.movement.rotationDeltaCurrentFrame,
              tr = this.movement.zoomDeltaCurrentFrame,
              pr = this.movement.panDeltaCurrentFrame;
            if (0 === Lr.x && 0 === Lr.y && 0 === tr && 0 === pr.x && 0 === pr.y || (rr = !0, 0 === Lr.x && 0 === Lr.y && 0 === tr || this._applyRotationAndZoomDelta(Lr.x, Lr.y, tr), 0 === pr.x && 0 === pr.y || this._applyPanDelta(pr.x, pr.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), rr = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Lr = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Lr && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Lr && (this.inertialPanningY = 0), rr = !0
            }
            if (rr) this.stopInterpolation();
            else if (this._isInterpolating) {
              let rr = !1;
              const Lr = this._scene.zB().getDeltaTime() / 1e3,
                tr = 1 - Math.pow(2, -Lr / this._currentInterpolationFactor),
                pr = or(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Lr = Cr.k.ra[0].set(or(this._goalTarget.x, this.dN.x), or(this._goalTarget.y, this.dN.y), or(this._goalTarget.z, this.dN.z));
                Cr.r.LerpToRef(this.target, Lr, tr, this.dN), 10 * Cr.r.Distance(this.target, Lr) / pr < yr.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.gJ(Lr), this.setTarget(this.target, !1, !0, !0)) : rr = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Lr = Cr.e.RotationAlphaBetaGammaToRef(or(this._goalAlpha, this.alpha), or(this._goalBeta, this.beta), 0, Cr.k.Quaternion[0]),
                  pr = Cr.e.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Cr.k.Quaternion[1]),
                  sr = Cr.e.SlerpToRef(pr, Lr, tr, Cr.k.Quaternion[2]);
                sr.normalize();
                const Kr = sr.toAlphaBetaGammaToRef(Cr.k.ra[0]);
                if (this.alpha = Kr.x, this.beta = Kr.y, sr.isApprox(Lr, yr.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const rr = Lr.toAlphaBetaGammaToRef(Cr.k.ra[0]);
                  this.alpha = rr.x, this.beta = rr.y
                } else rr = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (pr - this.radius) * tr, Math.abs(pr / this.radius - 1) < yr.b ? (this._goalRadius = NaN, this.radius = pr) : rr = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Lr = Cr.k.Vector2[0].set(or(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), or(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Cr.n.LerpToRef(this.targetScreenOffset, Lr, tr, this.targetScreenOffset), Cr.n.Distance(this.targetScreenOffset, Lr) < yr.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.gJ(Lr)) : rr = !0
              }
              this._isInterpolating = rr
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Cr.r.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const rr = this.alpha;
            var Lr, tr;
            this.alpha = function(rr) {
              let Lr = Math.PI / 2;
              return 0 === rr.x && 0 === rr.z || (Lr = Math.acos(rr.x / Math.sqrt(Math.pow(rr.x, 2) + Math.pow(rr.z, 2)))), rr.z < 0 && (Lr = 2 * Math.PI - Lr), Lr
            }(this._computationVector), this.beta = (Lr = this._computationVector.y, tr = this.radius, Math.acos(Lr / tr));
            const pr = Math.round((rr - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * pr * Math.PI, this._checkLimits()
          }
          setPosition(rr) {
            this._position.equals(rr) || (this._position.gJ(rr), this.rebuildAnglesAndRadius())
          }
          setTarget(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (pr = this.overrideCloneAlphaBetaRadius ?? pr, rr.computeWorldMatrix) Lr && rr.YG ? this._targetBoundingCenter = rr.YG().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, rr.computeWorldMatrix(), this._targetHost = rr, this.dN = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Lr = rr,
                pr = this._getTargetPosition();
              if (pr && !tr && pr.equals(Lr)) return;
              this._targetHost = null, this.dN = Lr, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            pr || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const rr = Math.cos(this.alpha),
              Lr = Math.sin(this.alpha),
              tr = Math.cos(this.beta);
            let pr = Math.sin(this.beta);
            0 === pr && (pr = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const sr = this._getTargetPosition();
            if (this._computationVector.jtr(this.radius * rr * pr, this.radius * tr, this.radius * Lr * pr), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Cr.r.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), sr.addToRef(this._computationVector, this._newPosition), this.rM().collisionsEnabled && this.checkCollisions) {
              const rr = this.rM().collisionCoordinator;
              this._collider || (this._collider = rr.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, rr.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.gJ(this._newPosition);
              let rr = this.upVector;
              this.allowUpsideDown && pr < 0 && (rr = rr.ta()), this._computeViewMatrix(this._position, sr, rr), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.gJ(sr), this._viewMatrix
          }
          zoomOn(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            rr = rr || this.rM().meshes;
            const tr = Sr.c.MinMax(rr);
            let pr = this._calculateLowerRadiusFromModelBoundingSphere(tr.min, tr.max);
            if (pr = Math.max(Math.min(pr, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = pr * this.zoomOnFactor, this.mode === vr.d.ORTHOGRAPHIC_CAMERA) {
              const rr = this.rM().zB().getAspectRatio(this),
                Lr = pr * this.zoomOnFactor / 2;
              this.orthoLeft = -Lr * rr, this.orthoRight = Lr * rr, this.orthoBottom = -Lr, this.orthoTop = Lr
            }
            this.focusOn({
              min: tr.min,
              max: tr.max,
              distance: pr
            }, Lr)
          }
          focusOn(rr) {
            let Lr, tr, pr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === rr.min) {
              const pr = rr || this.rM().meshes;
              Lr = Sr.c.MinMax(pr), tr = Cr.r.Distance(Lr.min, Lr.max)
            } else {
              Lr = rr, tr = rr.distance
            }
            this.dN = Sr.c.Center(Lr), pr || (this.maxZ = 2 * tr)
          }
          createRigCamera(Lr, tr) {
            let pr = 0;
            switch (this.cameraRigMode) {
              case vr.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case vr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case vr.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case vr.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case vr.d.RIG_MODE_VR:
                pr = this._cameraRigParams.stereoHalfAngle * (0 === tr ? 1 : -1);
                break;
              case vr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                pr = this._cameraRigParams.stereoHalfAngle * (0 === tr ? -1 : 1)
            }
            const sr = new rr(Lr, this.alpha + pr, this.beta, this.radius, this.dN, this.rM());
            return sr._cameraRigParams = {}, sr.isRigCamera = !0, sr.rigParent = this, sr.upVector = this.upVector, sr.mode = this.mode, sr.orthoLeft = this.orthoLeft, sr.orthoRight = this.orthoRight, sr.orthoBottom = this.orthoBottom, sr.orthoTop = this.orthoTop, sr
          }
          _updateRigCameras() {
            const rr = this._rigCameras[0],
              Lr = this._rigCameras[1];
            switch (rr.beta = Lr.beta = this.beta, this.cameraRigMode) {
              case vr.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case vr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case vr.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case vr.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case vr.d.RIG_MODE_VR:
                rr.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Lr.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case vr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                rr.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Lr.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const pr = Cr.r.Distance(rr, Lr),
              sr = this.rM().zB().getAspectRatio(this),
              Kr = Math.tan(this.fov / 2),
              br = Kr * sr,
              kr = .5 * pr * tr,
              Sr = kr * Math.sqrt(1 + 1 / (br * br)),
              Rr = kr * Math.sqrt(1 + 1 / (Kr * Kr));
            return Math.max(Sr, Rr)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(hr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], kr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.P)("target")], Br = [(0, sr.B)("targetHost")], ar = [(0, sr.T)()], xr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], Fr = [(0, sr.T)()], ir = [(0, sr.T)()], nr = [(0, sr.T)()], Tr = [(0, sr.T)()], Jr = [(0, sr.P)()], Wr = [(0, sr.T)()], Or = [(0, sr.T)()], Ar = [(0, sr.T)()], dr = [(0, sr.L)()], Ir = [(0, sr.T)()], Xr = [(0, sr.T)()], Mr = [(0, sr.T)()], (0, pr.h)(rr, null, ar, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialAlphaOffset" in rr,
              get: rr => rr.inertialAlphaOffset
            },
            metadata: Kr
          }, null, mr), (0, pr.h)(rr, null, xr, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialBetaOffset" in rr,
              get: rr => rr.inertialBetaOffset
            },
            metadata: Kr
          }, null, mr), (0, pr.h)(rr, null, gr, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialRadiusOffset" in rr,
              get: rr => rr.inertialRadiusOffset
            },
            metadata: Kr
          }, null, mr), (0, pr.h)(rr, null, Wr, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningInertia" in rr,
              get: rr => rr.panningInertia
            },
            metadata: Kr
          }, null, mr), (0, pr.h)(rr, null, Or, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: rr => "zoomToMouseLocation" in rr,
              get: rr => rr.zoomToMouseLocation
            },
            metadata: Kr
          }, null, mr), (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "alpha" in rr,
              get: rr => rr.alpha,
              set: (rr, Lr) => {
                rr.alpha = Lr
              }
            },
            metadata: Kr
          }, Gr, Qr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: rr => "beta" in rr,
              get: rr => rr.beta,
              set: (rr, Lr) => {
                rr.beta = Lr
              }
            },
            metadata: Kr
          }, Vr, zr), (0, pr.h)(null, null, kr, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: rr => "radius" in rr,
              get: rr => rr.radius,
              set: (rr, Lr) => {
                rr.radius = Lr
              }
            },
            metadata: Kr
          }, Ur, rL), (0, pr.h)(null, null, Rr, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: rr => "overrideCloneAlphaBetaRadius" in rr,
              get: rr => rr.overrideCloneAlphaBetaRadius,
              set: (rr, Lr) => {
                rr.overrideCloneAlphaBetaRadius = Lr
              }
            },
            metadata: Kr
          }, LL, tL), (0, pr.h)(null, null, Nr, {
            kind: "field",
            name: "dN",
            static: !1,
            private: !1,
            access: {
              has: rr => "dN" in rr,
              get: rr => rr.dN,
              set: (rr, Lr) => {
                rr.dN = Lr
              }
            },
            metadata: Kr
          }, pL, sL), (0, pr.h)(null, null, Br, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: rr => "_targetHost" in rr,
              get: rr => rr._targetHost,
              set: (rr, Lr) => {
                rr._targetHost = Lr
              }
            },
            metadata: Kr
          }, KL, CL), (0, pr.h)(null, null, cr, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerAlphaLimit" in rr,
              get: rr => rr.lowerAlphaLimit,
              set: (rr, Lr) => {
                rr.lowerAlphaLimit = Lr
              }
            },
            metadata: Kr
          }, bL, kL), (0, pr.h)(null, null, lr, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperAlphaLimit" in rr,
              get: rr => rr.upperAlphaLimit,
              set: (rr, Lr) => {
                rr.upperAlphaLimit = Lr
              }
            },
            metadata: Kr
          }, SL, RL), (0, pr.h)(null, null, fr, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerBetaLimit" in rr,
              get: rr => rr.lowerBetaLimit,
              set: (rr, Lr) => {
                rr.lowerBetaLimit = Lr
              }
            },
            metadata: Kr
          }, NL, yL), (0, pr.h)(null, null, ur, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperBetaLimit" in rr,
              get: rr => rr.upperBetaLimit,
              set: (rr, Lr) => {
                rr.upperBetaLimit = Lr
              }
            },
            metadata: Kr
          }, qL, BL), (0, pr.h)(null, null, Hr, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerRadiusLimit" in rr,
              get: rr => rr.lowerRadiusLimit,
              set: (rr, Lr) => {
                rr.lowerRadiusLimit = Lr
              }
            },
            metadata: Kr
          }, aL, eL), (0, pr.h)(null, null, Er, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperRadiusLimit" in rr,
              get: rr => rr.upperRadiusLimit,
              set: (rr, Lr) => {
                rr.upperRadiusLimit = Lr
              }
            },
            metadata: Kr
          }, ZL, vL), (0, pr.h)(null, null, Yr, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerTargetYLimit" in rr,
              get: rr => rr.lowerTargetYLimit,
              set: (rr, Lr) => {
                rr.lowerTargetYLimit = Lr
              }
            },
            metadata: Kr
          }, wL, xL), (0, pr.h)(null, null, Fr, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialPanningX" in rr,
              get: rr => rr.inertialPanningX,
              set: (rr, Lr) => {
                rr.inertialPanningX = Lr
              }
            },
            metadata: Kr
          }, jL, gL), (0, pr.h)(null, null, ir, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialPanningY" in rr,
              get: rr => rr.inertialPanningY,
              set: (rr, Lr) => {
                rr.inertialPanningY = Lr
              }
            },
            metadata: Kr
          }, cL, lL), (0, pr.h)(null, null, nr, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchToPanMaxDistance" in rr,
              get: rr => rr.pinchToPanMaxDistance,
              set: (rr, Lr) => {
                rr.pinchToPanMaxDistance = Lr
              }
            },
            metadata: Kr
          }, fL, uL), (0, pr.h)(null, null, Tr, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningDistanceLimit" in rr,
              get: rr => rr.panningDistanceLimit,
              set: (rr, Lr) => {
                rr.panningDistanceLimit = Lr
              }
            },
            metadata: Kr
          }, HL, EL), (0, pr.h)(null, null, Jr, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningOriginTarget" in rr,
              get: rr => rr.panningOriginTarget,
              set: (rr, Lr) => {
                rr.panningOriginTarget = Lr
              }
            },
            metadata: Kr
          }, YL, FL), (0, pr.h)(null, null, Ar, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: rr => "zoomOnFactor" in rr,
              get: rr => rr.zoomOnFactor,
              set: (rr, Lr) => {
                rr.zoomOnFactor = Lr
              }
            },
            metadata: Kr
          }, iL, nL), (0, pr.h)(null, null, dr, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "targetScreenOffset" in rr,
              get: rr => rr.targetScreenOffset,
              set: (rr, Lr) => {
                rr.targetScreenOffset = Lr
              }
            },
            metadata: Kr
          }, DL, TL), (0, pr.h)(null, null, Ir, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: rr => "allowUpsideDown" in rr,
              get: rr => rr.allowUpsideDown,
              set: (rr, Lr) => {
                rr.allowUpsideDown = Lr
              }
            },
            metadata: Kr
          }, JL, WL), (0, pr.h)(null, null, Xr, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: rr => "useInputToRestoreState" in rr,
              get: rr => rr.useInputToRestoreState,
              set: (rr, Lr) => {
                rr.useInputToRestoreState = Lr
              }
            },
            metadata: Kr
          }, PL, oL), (0, pr.h)(null, null, Mr, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: rr => "restoreStateInterpolationFactor" in rr,
              get: rr => rr.restoreStateInterpolationFactor,
              set: (rr, Lr) => {
                rr.restoreStateInterpolationFactor = Lr
              }
            },
            metadata: Kr
          }, OL, AL), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Ar = !1;
    Ar || (Ar = !0, kr.d.AddNodeConstructor("ArcRotateCamera", ((rr, Lr) => () => new Or(rr, 0, 0, 1, Cr.r.Zero(), Lr))), (0, Tr.h)("BABYLON.ArcRotateCamera", Or))
  },
  43027: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.c
    });
    var pr = tr(43036);
    (0, pr.f)()
  },
  43036: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      f: () => yr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(39406),
      br = tr(43042),
      kr = tr(42988),
      Sr = tr(39332);
    let Rr = (() => {
        var rr;
        let Lr, tr, kr = br.e,
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        return rr = class extends kr {
          constructor(rr, Lr, tr, sr) {
            super(rr, tr, sr), this.groundColor = (0, pr.j)(this, Sr, new Cr.d(0, 0, 0)), this.direction = ((0, pr.j)(this, Rr), (0, pr.j)(this, Nr, void 0)), (0, pr.j)(this, yr), this.direction = Lr || Kr.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(rr) {
            return this.direction = Kr.r.Normalize(rr.subtract(Kr.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", tr.x, tr.y, tr.z, 0, Lr), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lr), this
          }
          transferToNodeMaterialEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return rr.setFloat3(Lr, tr.x, tr.y, tr.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kr.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return br.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(rr, Lr) {
            rr["HEMILIGHT" + Lr] = !0
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(kr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.o)()], tr = [(0, sr.P)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "groundColor" in rr,
              get: rr => rr.groundColor,
              set: (rr, Lr) => {
                rr.groundColor = Lr
              }
            },
            metadata: Kr
          }, Sr, Rr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: rr => "direction" in rr,
              get: rr => rr.direction,
              set: (rr, Lr) => {
                rr.direction = Lr
              }
            },
            metadata: Kr
          }, Nr, yr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Nr = !1;

    function yr() {
      Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);