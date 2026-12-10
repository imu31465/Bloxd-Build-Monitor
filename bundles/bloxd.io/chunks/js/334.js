export const id = 334;
export const ids = [334];
export const modules = {
  45528: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ls
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41119),
      Es = Gs(41092),
      Ks = Gs(41124),
      bs = Gs(44736),
      os = Gs(44907),
      Zs = Gs(44687),
      Us = Gs(44411),
      Ps = Gs(41096);
    class xs {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ss) {
        this._zoomStopsAnimation = ss
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ss) {
        this._idleRotationSpeed = ss
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ss) {
        this._idleRotationWaitTime = ss
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ss) {
        this._idleRotationSpinupTime = ss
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
      attach(ss) {
        this._attachedCamera = ss;
        const ws = this._attachedCamera.RY();
        this._onPrePointerObservableObserver = ws.onPrePointerObservable.add((ss => {
          ss.type !== Zs.c.POINTERDOWN ? ss.type === Zs.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ss = Us.d.Now;
          let ws = 0;
          null != this._lastFrameTime && (ws = ss - this._lastFrameTime), this._lastFrameTime = ss, this._applyUserInteraction();
          const Gs = ss - this._lastInteractionTime - this._idleRotationWaitTime,
            us = Math.max(Math.min(Gs / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * us, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (ws / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.RY();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ss) {
        this._lastInteractionTime = ss ?? Us.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Ps.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ss = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ss = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ss : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Us.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Gs(45530);
    class qs {
      constructor() {
        this._easingMode = qs.EASINGMODE_EASEIN
      }
      setEasingMode(ss) {
        const ws = Math.min(Math.max(ss, 0), 2);
        this._easingMode = ws
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ss) {
        throw new Error("You must implement this method")
      }
      ease(ss) {
        switch (this._easingMode) {
          case qs.EASINGMODE_EASEIN:
            return this.easeInCore(ss);
          case qs.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ss)
        }
        return ss >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ss))) + .5 : .5 * this.easeInCore(2 * ss)
      }
    }
    qs.EASINGMODE_EASEIN = 0, qs.EASINGMODE_EASEOUT = 1, qs.EASINGMODE_EASEINOUT = 2;
    var ks = Gs(45536);
    class Qs {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ss) {
        if (this._autoTransitionRange === ss) return;
        this._autoTransitionRange = ss;
        const ws = this._attachedCamera;
        ws && (ss ? this._onMeshTargetChangedObserver = ws.onMeshTargetChangedObservable.add((ss => {
          if (ss && (ss.computeWorldMatrix(!0), ss.P_)) {
            const ws = ss.P_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * ws, this.upperRadiusTransitionRange = .05 * ws
          }
        })) : this._onMeshTargetChangedObserver && ws.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ss) {
        this._attachedCamera = ss, this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ss) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ss && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ss) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Qs.EasingFunction.setEasingMode(Qs.EasingMode), this._radiusBounceTransition = ks.d.CreateAnimation("radius", ks.d.ANIMATIONTYPE_FLOAT, 60, Qs.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const ws = ks.d.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.RY(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        ws && this._animatables.push(ws)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Qs.EasingFunction = new class extends qs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ss
      }
      easeInCore(ss) {
        const ws = Math.max(0, this.amplitude);
        return Math.pow(ss, 3) - ss * ws * Math.sin(3.141592653589793 * ss)
      }
    }(.3), Qs.EasingMode = qs.EASINGMODE_EASEOUT;
    class Ms {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new cs.b, this._mode = Ms.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ss) {
        this._mode = ss
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ss) {
        this._radiusScale = ss
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ss) {
        this._positionScale = ss
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ss) {
        this._defaultElevation = ss
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ss) {
        this._elevationReturnTime = ss
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ss) {
        this._elevationReturnWaitTime = ss
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ss) {
        this._zoomStopsAnimation = ss
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ss) {
        this._framingTime = ss
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ss) {
        this._attachedCamera = ss;
        const ws = this._attachedCamera.RY();
        Ms.EasingFunction.setEasingMode(Ms.EasingMode), this._onPrePointerObservableObserver = ws.onPrePointerObservable.add((ss => {
          ss.type !== Zs.c.POINTERDOWN ? ss.type === Zs.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ss.onMeshTargetChangedObservable.add((ss => {
          ss && ss.P_ && this.zoomOnMesh(ss, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ss.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ss = this._attachedCamera.RY();
        this._onPrePointerObservableObserver && ss.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const us = ss.P_().boundingBox;
        this.zoomOnBoundingInfo(us.minimumWorld, us.maximumWorld, ws, Gs)
      }
      zoomOnMeshHierarchy(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ss.computeWorldMatrix(!0);
        const us = ss.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(us.min, us.max, ws, Gs)
      }
      zoomOnMeshesHierarchy(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const us = new Es.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ns = new Es.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let cs = 0; cs < ss.length; cs++) {
          const ws = ss[cs].getHierarchyBoundingVectors(!0);
          Es.o.CheckExtends(ws.min, us, ns), Es.o.CheckExtends(ws.max, us, ns)
        }
        this.zoomOnBoundingInfo(us, ns, ws, Gs)
      }
      zoomOnBoundingInfo(ss, ws) {
        let Gs, us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const cs = ss.y,
          Ks = cs + (ws.y - cs) * this._positionScale,
          bs = ws.subtract(ss).scale(.5);
        if (!isFinite(Ks)) return !1;
        if (us) Gs = new Es.o(0, Ks, 0);
        else {
          const ws = ss.add(bs);
          Gs = new Es.o(ws.x, Ks, ws.z)
        }
        this._vectorTransition || (this._vectorTransition = ks.d.CreateAnimation("target", ks.d.ANIMATIONTYPE_VECTOR3, 60, Ms.EasingFunction)), this._betaIsAnimating = !0;
        let os = ks.d.TransitionTo("target", Gs, this._attachedCamera, this._attachedCamera.RY(), 60, this._vectorTransition, this._framingTime);
        os && this._animatables.push(os);
        let Zs = 0;
        if (this._mode === Ms.FitFrustumSidesMode) {
          const Gs = this._calculateLowerRadiusFromModelBoundingSphere(ss, ws);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = bs.length() + this._attachedCamera.minZ), Zs = Gs
        } else this._mode === Ms.IgnoreBoundsSizeMode && (Zs = this._calculateLowerRadiusFromModelBoundingSphere(ss, ws), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Gs = ws.subtract(ss).length();
          this._attachedCamera.panningSensibility = 5e3 / Gs, this._attachedCamera.wheelPrecision = 100 / Zs
        }
        return this._radiusTransition || (this._radiusTransition = ks.d.CreateAnimation("radius", ks.d.ANIMATIONTYPE_FLOAT, 60, Ms.EasingFunction)), os = ks.d.TransitionTo("radius", Zs, this._attachedCamera, this._attachedCamera.RY(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), ns && ns(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), os && this._animatables.push(os), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ss, ws) {
        const Gs = this._attachedCamera;
        if (!Gs) return 0;
        let us = Gs._calculateLowerRadiusFromModelBoundingSphere(ss, ws, this._radiusScale);
        return Gs.lowerRadiusLimit && this._mode === Ms.IgnoreBoundsSizeMode && (us = us < Gs.lowerRadiusLimit ? Gs.lowerRadiusLimit : us), Gs.upperRadiusLimit && (us = us > Gs.upperRadiusLimit ? Gs.upperRadiusLimit : us), us
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ss = Us.d.Now - this._lastInteractionTime,
          ws = .5 * Math.PI - this._defaultElevation,
          Gs = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Gs && ss >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = ks.d.CreateAnimation("beta", ks.d.ANIMATIONTYPE_FLOAT, 60, Ms.EasingFunction));
          const ss = ks.d.TransitionTo("beta", ws, this._attachedCamera, this._attachedCamera.RY(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ss && this._animatables.push(ss)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Us.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ms.EasingFunction = new class extends qs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ss
      }
      easeInCore(ss) {
        return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Ms.EasingMode = qs.EASINGMODE_EASEINOUT, Ms.IgnoreBoundsSizeMode = 0, Ms.FitFrustumSidesMode = 1;
    var ls = Gs(44732),
      Cs = Gs(44724),
      ms = Gs(44759),
      gs = Gs(44603);
    let rs = (() => {
        var ss;
        let ws, Gs = [],
          cs = [];
        return ss = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, us.g)(this, Gs, [0, 1, 2]), this._pointerInput = (0, us.g)(this, cs)
          }
          attachControl(ss) {
            ss = gs.h.BackCompatCameraNoPreventDefault(arguments);
            const ws = this.camera.NP(),
              Gs = ws.getInputElement();
            let us = 0,
              ns = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = cs => {
              const Es = cs.event,
                Ks = "touch" === Es.pointerType;
              if (cs.type !== Zs.c.POINTERMOVE && -1 === this.buttons.indexOf(Es.button)) return;
              const bs = Es.target;
              if (this._altKey = Es.altKey, this._ctrlKey = Es.ctrlKey, this._metaKey = Es.metaKey, this._shiftKey = Es.shiftKey, this._buttonsPressed = Es.buttons, ws.isPointerLock) {
                const ss = Es.movementX,
                  ws = Es.movementY;
                this.onTouch(null, ss, ws), this._pointA = null, this._pointB = null
              } else {
                if (cs.type !== Zs.c.POINTERDOWN && cs.type !== Zs.c.POINTERDOUBLETAP && Ks && this._pointA?.pointerId !== Es.pointerId && this._pointB?.pointerId !== Es.pointerId) return;
                if (cs.type !== Zs.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Ks)
                  if (cs.type === Zs.c.POINTERDOUBLETAP) this.onDoubleTap(Es.pointerType, Es);
                  else if (cs.type !== Zs.c.POINTERUP || this._currentMousePointerIdDown !== Es.pointerId && !Ks) {
                  if (cs.type === Zs.c.POINTERMOVE)
                    if (ss || Es.preventDefault(), this._pointA && null === this._pointB) {
                      const ss = Es.clientX - this._pointA.x,
                        ws = Es.clientY - this._pointA.y;
                      this._pointA.x = Es.clientX, this._pointA.y = Es.clientY, this.onTouch(this._pointA, ss, ws)
                    } else if (this._pointA && this._pointB) {
                    const ss = this._pointA.pointerId === Es.pointerId ? this._pointA : this._pointB;
                    ss.x = Es.clientX, ss.y = Es.clientY;
                    const ws = this._pointA.x - this._pointB.x,
                      Gs = this._pointA.y - this._pointB.y,
                      Ks = ws * ws + Gs * Gs,
                      bs = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Es.pointerId,
                        type: cs.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, us, Ks, ns, bs), ns = bs, us = Ks
                  }
                } else {
                  try {
                    bs?.releasePointerCapture(Es.pointerId)
                  } catch (os) {}
                  Ks || (this._pointB = null), ws._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Es.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Es.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== us || ns) && (this.onMultiTouch(this._pointA, this._pointB, us, 0, ns, null), us = 0, ns = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Es), ss || Es.preventDefault()
                } else {
                  try {
                    bs?.setPointerCapture(Es.pointerId)
                  } catch (os) {}
                  if (null === this._pointA) this._pointA = {
                    x: Es.clientX,
                    y: Es.clientY,
                    pointerId: Es.pointerId,
                    type: Es.pointerType,
                    button: Es.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Es.clientX,
                      y: Es.clientY,
                      pointerId: Es.pointerId,
                      type: Es.pointerType,
                      button: Es.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Ks || (this._currentMousePointerIdDown = Es.pointerId), this.onButtonDown(Es), ss || (Es.preventDefault(), Gs && Gs.focus())
                }
              }
            }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._pointerInput, Zs.c.POINTERDOWN | Zs.c.POINTERUP | Zs.c.POINTERMOVE | Zs.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, us = 0, ns = null, this.onLostFocus()
            }, this._contextMenuBind = ss => this.onContextMenu(ss), Gs && Gs.addEventListener("contextmenu", this._contextMenuBind, !1);
            const cs = this.camera.RY().NP().getHostWindow();
            cs && gs.h.RegisterTopRootEvents(cs, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ss = this.camera.RY().NP().getHostWindow();
              ss && gs.h.UnregisterTopRootEvents(ss, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ss = this.camera.RY().NP().getInputElement();
                ss && ss.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(ss, ws) {}
          onTouch(ss, ws, Gs) {}
          onMultiTouch(ss, ws, Gs, us, ns, cs) {}
          onContextMenu(ss) {
            ss.preventDefault()
          }
          onButtonDown(ss) {}
          onButtonUp(ss) {}
          onLostFocus() {}
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ws = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, ws) => {
                ss.buttons = ws
              }
            },
            metadata: Es
          }, Gs, cs), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      Ds = (() => {
        var ss;
        let ws, Gs, cs, Es = rs,
          Ks = [],
          bs = [],
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        return ss = class extends Es {
          constructor() {
            super(...arguments), this.pinchZoom = (0, us.g)(this, Ks, !0), this.multiTouchPanning = ((0, us.g)(this, bs), (0, us.g)(this, os, !0)), this.multiTouchPanAndZoom = ((0, us.g)(this, Zs), (0, us.g)(this, Us, !0)), this._isPinching = ((0, us.g)(this, Ps), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ss, ws) {}
          _computeMultiTouchPanning(ss, ws) {}
          onMultiTouch(ss, ws, Gs, us, ns, cs) {
            0 === Gs && null === ns || 0 === us && null === cs || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Gs, us), this._computeMultiTouchPanning(ns, cs)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Gs, us), this._isPinching = !0) : this._computeMultiTouchPanning(ns, cs)) : this.multiTouchPanning ? this._computeMultiTouchPanning(ns, cs) : this.pinchZoom && this._computePinchZoom(Gs, us))
          }
          onButtonUp(ss) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Es[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchZoom" in ss,
              get: ss => ss.pinchZoom,
              set: (ss, ws) => {
                ss.pinchZoom = ws
              }
            },
            metadata: xs
          }, Ks, bs), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanning" in ss,
              get: ss => ss.multiTouchPanning,
              set: (ss, ws) => {
                ss.multiTouchPanning = ws
              }
            },
            metadata: xs
          }, os, Zs), (0, us.f)(null, null, cs, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "multiTouchPanAndZoom" in ss,
              get: ss => ss.multiTouchPanAndZoom,
              set: (ss, ws) => {
                ss.multiTouchPanAndZoom = ws
              }
            },
            metadata: xs
          }, Us, Ps), xs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          })
        })(), ss
      })(),
      ys = (() => {
        var ss;
        let ws, Gs, cs, Es, Ks, bs, os, Zs = Ds,
          Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [],
          Ms = [],
          ls = [],
          Cs = [],
          ms = [],
          gs = [],
          rs = [],
          ys = [],
          Fs = [];
        return ss = class extends Zs {
          constructor() {
            super(...arguments), this.buttons = (0, us.g)(this, Us, [0, 1, 2]), this.angularSensibilityX = ((0, us.g)(this, Ps), (0, us.g)(this, xs, 1e3)), this.angularSensibilityY = ((0, us.g)(this, qs), (0, us.g)(this, ks, 1e3)), this.pinchPrecision = ((0, us.g)(this, Qs), (0, us.g)(this, Ms, 12)), this.pinchDeltaPercentage = ((0, us.g)(this, ls), (0, us.g)(this, Cs, 0)), this.useNaturalPinchZoom = ((0, us.g)(this, ms), (0, us.g)(this, gs, !1)), this.panningSensibility = ((0, us.g)(this, rs), (0, us.g)(this, ys, 1e3)), this.pinchInwards = ((0, us.g)(this, Fs), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ss, ws) {
            if (ss && ws) {
              const Gs = ws.x - ss.x,
                us = ws.y - ss.y,
                ns = this.camera.movement.input.getEntry("pointer", "pan"),
                cs = ns?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== cs && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Gs * cs, this.camera.movement.panAccumulatedPixels.y += us * cs)
            }
          }
          _computePinchZoom(ws, Gs) {
            const us = this.camera.radius || ss.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = us * Math.sqrt(ws) / Math.sqrt(Gs);
            else if (this.pinchDeltaPercentage) {
              const ss = .001 * (Gs - ws) * us * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            } else {
              const ss = (Gs - ws) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ss
            }
          }
          onTouch(ss, ws, Gs) {
            const us = this._activeEntry ?? (this.camera.NP().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (us)
              if ("pan" === us.interaction) {
                const ss = us.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ss && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -ws * ss, this.camera.movement.panAccumulatedPixels.y += Gs * ss)
              } else if ("rotate" === us.interaction) {
              const ss = us.Nss ?? us.sensitivity ?? 1 / this.angularSensibilityX,
                ns = us.Xss ?? us.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -ws * ss, this.camera.movement.rotationAccumulatedPixels.y += -Gs * ns
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ss, ws, Gs, us, ns, cs) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(us) - Math.sqrt(Gs)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ss, ws, Gs, us, ns, cs)
          }
          onButtonDown(ss) {
            this._pointerConditions.button = ss.button, this._pointerModifiers.ctrl = ss.ctrlKey, this._pointerModifiers.alt = ss.altKey, this._pointerModifiers.shift = ss.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ss)
          }
          onButtonUp(ss) {
            this._activeEntry = null, super.onButtonUp(ss)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Es = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ss => "buttons" in ss,
              get: ss => ss.buttons,
              set: (ss, ws) => {
                ss.buttons = ws
              }
            },
            metadata: Ds
          }, Us, Ps), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityX" in ss,
              get: ss => ss.angularSensibilityX,
              set: (ss, ws) => {
                ss.angularSensibilityX = ws
              }
            },
            metadata: Ds
          }, xs, qs), (0, us.f)(null, null, cs, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ss => "angularSensibilityY" in ss,
              get: ss => ss.angularSensibilityY,
              set: (ss, ws) => {
                ss.angularSensibilityY = ws
              }
            },
            metadata: Ds
          }, ks, Qs), (0, us.f)(null, null, Es, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchPrecision" in ss,
              get: ss => ss.pinchPrecision,
              set: (ss, ws) => {
                ss.pinchPrecision = ws
              }
            },
            metadata: Ds
          }, Ms, ls), (0, us.f)(null, null, Ks, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchDeltaPercentage" in ss,
              get: ss => ss.pinchDeltaPercentage,
              set: (ss, ws) => {
                ss.pinchDeltaPercentage = ws
              }
            },
            metadata: Ds
          }, Cs, ms), (0, us.f)(null, null, bs, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ss => "useNaturalPinchZoom" in ss,
              get: ss => ss.useNaturalPinchZoom,
              set: (ss, ws) => {
                ss.useNaturalPinchZoom = ws
              }
            },
            metadata: Ds
          }, gs, rs), (0, us.f)(null, null, os, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningSensibility" in ss,
              get: ss => ss.panningSensibility,
              set: (ss, ws) => {
                ss.panningSensibility = ws
              }
            },
            metadata: Ds
          }, ys, Fs), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss.MinimumRadiusForPinch = .001, ss
      })();
    ms.d.ArcRotateCameraPointersInput = ys;
    var Fs = Gs(44695);
    let zs = (() => {
      var ss;
      let ws, Gs, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ks = [],
        Qs = [],
        Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        rs = [],
        Ds = [],
        ys = [],
        zs = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [];
      return ss = class {
        constructor() {
          this.camera = (0, us.g)(this, ks), this.keysUp = (0, us.g)(this, Qs, [38]), this.keysDown = ((0, us.g)(this, Ms), (0, us.g)(this, ls, [40])), this.keysLeft = ((0, us.g)(this, Cs), (0, us.g)(this, ms, [37])), this.keysRight = ((0, us.g)(this, rs), (0, us.g)(this, Ds, [39])), this.keysReset = ((0, us.g)(this, ys), (0, us.g)(this, zs, [220])), this.keysZoomIn = ((0, us.g)(this, Os), (0, us.g)(this, Is, [187, 107])), this.keysZoomOut = ((0, us.g)(this, es), (0, us.g)(this, Bs, [189, 109])), this.panningSensibility = ((0, us.g)(this, Hs), (0, us.g)(this, Ts, 50)), this.zoomingSensibility = ((0, us.g)(this, hs), (0, us.g)(this, Ss, 25)), this.angularSpeed = ((0, us.g)(this, ts), (0, us.g)(this, Rs, .01)), this._useAltToZoom = ((0, us.g)(this, Ws), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Es.m, this._panDirection = new Es.m
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ss) {
          this._useAltToZoom = ss, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ss = this.camera.movement.input,
            ws = ss.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && ws ? ss.inputMap.splice(ss.inputMap.indexOf(ws), 1) : this._useAltToZoom && !ws && ss.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ss) {
          ss = gs.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.RY(), this._engine = this._scene.NP(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ws => {
            const Gs = ws.event;
            if (!Gs.metaKey)
              if (ws.type === Fs.c.KEYDOWN) {
                if (this._ctrlPressed = Gs.ctrlKey, this._altPressed = Gs.altKey, -1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysReset.indexOf(Gs.keyCode) || -1 !== this.keysZoomIn.indexOf(Gs.keyCode) || -1 !== this.keysZoomOut.indexOf(Gs.keyCode)) {
                  -1 === this._keys.indexOf(Gs.keyCode) && this._keys.push(Gs.keyCode), Gs.preventDefault && (ss || Gs.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysReset.indexOf(Gs.keyCode) || -1 !== this.keysZoomIn.indexOf(Gs.keyCode) || -1 !== this.keysZoomOut.indexOf(Gs.keyCode)) {
              const ws = this._keys.indexOf(Gs.keyCode);
              ws >= 0 && this._keys.splice(ws, 1), Gs.preventDefault && (ss || Gs.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              ws = ss.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Gs = this._rotateDirection.set(0, 0),
              us = this._panDirection.set(0, 0);
            let ns = 0,
              cs = 0;
            for (let Es = 0; Es < this._keys.length; Es++) {
              const Ks = this._keys[Es];
              if (this._keyboardConditions.key = Ks, -1 === this.keysReset.indexOf(Ks)) {
                const ss = ws.resolveInteraction("keyboard", this._keyboardConditions);
                if (ss)
                  if ("pan" === ss.interaction) cs = Math.max(cs, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Ks) ? us.x -= 1 : -1 !== this.keysRight.indexOf(Ks) ? us.x += 1 : -1 !== this.keysUp.indexOf(Ks) ? us.y += 1 : -1 !== this.keysDown.indexOf(Ks) && (us.y -= 1);
                  else if ("zoom" === ss.interaction) {
                  const Gs = ss.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Ks) || -1 !== this.keysZoomIn.indexOf(Ks) ? ws.handlers.zoom(Gs) : -1 === this.keysDown.indexOf(Ks) && -1 === this.keysZoomOut.indexOf(Ks) || ws.handlers.zoom(-Gs)
                } else "rotate" === ss.interaction && (ns = Math.max(ns, ss.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Ks) ? Gs.x -= 1 : -1 !== this.keysRight.indexOf(Ks) ? Gs.x += 1 : -1 !== this.keysUp.indexOf(Ks) ? Gs.y -= 1 : -1 !== this.keysDown.indexOf(Ks) && (Gs.y += 1))
              } - 1 !== this.keysReset.indexOf(Ks) && ss.useInputToRestoreState && ss.restoreState()
            }
            0 === Gs.x && 0 === Gs.y || (Gs.normalize().scaleInPlace(ns), ws.handlers.rotate(Gs.x, Gs.y)), 0 === us.x && 0 === us.y || (us.normalize().scaleInPlace(cs), ws.handlers.pan(us.x, us.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], (0, us.f)(ss, null, qs, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ss => "useAltToZoom" in ss,
            get: ss => ss.useAltToZoom
          },
          metadata: Es
        }, null, ks), (0, us.f)(null, null, ws, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, ws) => {
              ss.keysUp = ws
            }
          },
          metadata: Es
        }, Qs, Ms), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, ws) => {
              ss.keysDown = ws
            }
          },
          metadata: Es
        }, ls, Cs), (0, us.f)(null, null, cs, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, ws) => {
              ss.keysLeft = ws
            }
          },
          metadata: Es
        }, ms, rs), (0, us.f)(null, null, Ks, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, ws) => {
              ss.keysRight = ws
            }
          },
          metadata: Es
        }, Ds, ys), (0, us.f)(null, null, bs, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysReset" in ss,
            get: ss => ss.keysReset,
            set: (ss, ws) => {
              ss.keysReset = ws
            }
          },
          metadata: Es
        }, zs, Os), (0, us.f)(null, null, os, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomIn" in ss,
            get: ss => ss.keysZoomIn,
            set: (ss, ws) => {
              ss.keysZoomIn = ws
            }
          },
          metadata: Es
        }, Is, es), (0, us.f)(null, null, Zs, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysZoomOut" in ss,
            get: ss => ss.keysZoomOut,
            set: (ss, ws) => {
              ss.keysZoomOut = ws
            }
          },
          metadata: Es
        }, Bs, Hs), (0, us.f)(null, null, Us, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "panningSensibility" in ss,
            get: ss => ss.panningSensibility,
            set: (ss, ws) => {
              ss.panningSensibility = ws
            }
          },
          metadata: Es
        }, Ts, hs), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomingSensibility" in ss,
            get: ss => ss.zoomingSensibility,
            set: (ss, ws) => {
              ss.zoomingSensibility = ws
            }
          },
          metadata: Es
        }, Ss, ts), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSpeed" in ss,
            get: ss => ss.angularSpeed,
            set: (ss, ws) => {
              ss.angularSpeed = ws
            }
          },
          metadata: Es
        }, Rs, Ws), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    ms.d.ArcRotateCameraKeyboardMoveInput = zs;
    var Os = Gs(41747),
      Is = Gs(44701);
    let es = (() => {
      var ss;
      let ws, Gs, cs, bs = [],
        os = [],
        Us = [],
        xs = [],
        qs = [],
        ks = [];
      return ss = class {
        constructor() {
          this.wheelPrecision = (0, us.g)(this, bs, 3), this.zoomToMouseLocation = ((0, us.g)(this, os), (0, us.g)(this, Us, !1)), this.wheelDeltaPercentage = ((0, us.g)(this, xs), (0, us.g)(this, qs, 0)), this.customComputeDeltaFromMouseWheel = ((0, us.g)(this, ks), null), this._viewOffset = new Es.o(0, 0, 0), this._globalOffset = new Es.o(0, 0, 0), this._inertialPanning = Es.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ss, ws) {
          let Gs;
          const us = .01 * ss * this.wheelDeltaPercentage * ws;
          return Gs = ss > 0 ? us / (1 + this.wheelDeltaPercentage) : us * (1 + this.wheelDeltaPercentage), Gs
        }
        attachControl(ss) {
          ss = gs.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = ws => {
            if (ws.type !== Zs.c.POINTERWHEEL) return;
            const Gs = ws.event;
            let us;
            const ns = Gs.deltaMode === Is.e.DOM_DELTA_LINE ? 40 : 1,
              cs = -Gs.deltaY * ns;
            if (this.customComputeDeltaFromMouseWheel) us = this.customComputeDeltaFromMouseWheel(cs, this, Gs);
            else if (this.wheelDeltaPercentage) {
              if (us = this._computeDeltaFromMouseWheelLegacyEvent(cs, this.camera.radius), us > 0) {
                const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let ws = this.camera.radius,
                  Gs = ss + us;
                for (let us = 0; us < 20 && !(ws <= Gs) && !(Math.abs(Gs * this.camera.inertia) < .001); us++) ws -= Gs, Gs *= this.camera.inertia;
                ws = (0, Ks.Clamp)(ws, 0, Number.MAX_VALUE), us = this._computeDeltaFromMouseWheelLegacyEvent(cs, ws)
              }
            } else {
              const ss = this.camera.movement.input.getEntry("wheel", "zoom");
              us = cs * (ss?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            us && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(us)) : this.camera.movement.zoomAccumulatedPixels += us), Gs.preventDefault && (ss || Gs.preventDefault())
          }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._wheel, Zs.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.wus(0)
        }
        detachControl() {
          this._observer && (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ss = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
            this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
            const ws = ss.movement.getFrameIndependentDecay(ss.inertia);
            this._inertialPanning.scaleInPlace(ws), this._zoomToMouseRadiusOffset *= ws, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ps.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ss = this.camera,
            ws = ss.target.subtract(ss.position);
          this._hitPlane = Os.e.FromPositionAndNormal(ss.target, ws)
        }
        _getPosition() {
          const ss = this.camera,
            ws = ss.RY(),
            Gs = ws.createPickingRay(ws.pointerX, ws.pointerY, Es.d.Identity(), ss, !1);
          0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Es.o.TransformNormal(this._viewOffset, ss._cameraTransformMatrix), Gs.origin.addInPlace(this._globalOffset));
          let us = 0;
          return this._hitPlane && (us = Gs.intersectsPlane(this._hitPlane) ?? 0), Gs.origin.addInPlace(Gs.direction.scaleInPlace(us))
        }
        _zoomToMouse(ss) {
          const ws = this.camera,
            Gs = 1 - ws.inertia,
            us = ws.movement.getFrameIndependentInputScale(ws.inertia);
          if (ws.lowerRadiusLimit) {
            const ns = ws.lowerRadiusLimit ?? 0;
            ws.radius - (this._zoomToMouseRadiusOffset + ss * us) / Gs < ns && (ss = ((ws.radius - ns) * Gs - this._zoomToMouseRadiusOffset) / us)
          }
          if (ws.upperRadiusLimit) {
            const ns = ws.upperRadiusLimit ?? 0;
            ws.radius - (this._zoomToMouseRadiusOffset + ss * us) / Gs > ns && (ss = ((ws.radius - ns) * Gs - this._zoomToMouseRadiusOffset) / us)
          }
          const ns = ss / Gs / ws.radius,
            cs = this._getPosition(),
            Ks = Es.l.AP[6];
          cs.subtractToRef(ws.target, Ks), Ks.scaleInPlace(ns), Ks.scaleInPlace(Gs), Ks.scaleInPlace(us), this._inertialPanning.addInPlace(Ks), this._zoomToMouseRadiusOffset += ss * us
        }
        _zeroIfClose(ss) {
          Math.abs(ss.x) < Ps.d && (ss.x = 0), Math.abs(ss.y) < Ps.d && (ss.y = 0), Math.abs(ss.z) < Ps.d && (ss.z = 0)
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecision" in ss,
            get: ss => ss.wheelPrecision,
            set: (ss, ws) => {
              ss.wheelPrecision = ws
            }
          },
          metadata: Es
        }, bs, os), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ss => "zoomToMouseLocation" in ss,
            get: ss => ss.zoomToMouseLocation,
            set: (ss, ws) => {
              ss.zoomToMouseLocation = ws
            }
          },
          metadata: Es
        }, Us, xs), (0, us.f)(null, null, cs, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelDeltaPercentage" in ss,
            get: ss => ss.wheelDeltaPercentage,
            set: (ss, ws) => {
              ss.wheelDeltaPercentage = ws
            }
          },
          metadata: Es
        }, qs, ks), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    ms.d.ArcRotateCameraMouseWheelInput = es;
    var Bs, Hs, Ts = Gs(44391);
    class hs extends ms.g {
      constructor(ss) {
        super(ss)
      }
      addMouseWheel() {
        return this.add(new es), this
      }
      addPointers() {
        return this.add(new ys), this
      }
      addKeyboard() {
        return this.add(new zs), this
      }
    }(Bs = hs.prototype).addVRDeviceOrientation ?? (Bs.addVRDeviceOrientation = (0, Ts.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Hs = hs.prototype).addGamepad ?? (Hs.addGamepad = (0, Ts.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ss = Gs(41135),
      ts = Gs(44745),
      Rs = Gs(44751);
    class Ws extends ts.b {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs), this.input = new Rs.d({
          pan: (ss, ws) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += ws
          },
          rotate: (ss, ws) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += ws
          },
          zoom: ss => {
            this.zoomAccumulatedPixels += ss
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

    function Vs(ss, ws) {
      return isNaN(ss) ? ws : ss
    }
    let Ls = (() => {
        var ss;
        let ws, Gs, bs, Zs, Us, qs, ks, ms, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, Ss, ts, Rs, Ls, ps, vs, Ys, as, fs, Ns = Cs.g,
          Xs = [],
          As = [],
          ds = [],
          is = [],
          sw = [],
          ww = [],
          Gw = [],
          uw = [],
          nw = [],
          Ew = [],
          Jw = [],
          Kw = [],
          jw = [],
          bw = [],
          ow = [],
          Zw = [],
          Uw = [],
          Pw = [],
          xw = [],
          qw = [],
          kw = [],
          Qw = [],
          Mw = [],
          lw = [],
          Cw = [],
          mw = [],
          gw = [],
          rw = [],
          Dw = [],
          yw = [],
          Fw = [],
          zw = [],
          Ow = [],
          Iw = [],
          ew = [],
          Bw = [],
          Hw = [],
          Tw = [],
          hw = [],
          Sw = [],
          tw = [],
          Rw = [],
          Ww = [],
          Vw = [],
          Lw = [],
          pw = [],
          vw = [];
        return ss = class extends Ns {
          get target() {
            return this.Yo
          }
          set target(ss) {
            this.setTarget(ss)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ss) {
            ss && this.setTarget(ss)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ss) {
            this.setPosition(ss)
          }
          set upVector(ss) {
            this._upToYMatrix || (this._yToUpMatrix = new Es.d, this._upToYMatrix = new Es.d, this._upVector = Es.o.Zero()), ss.normalize(), this._upVector.iW(ss), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Es.d.RotationAlignToRef(Es.o.UpReadOnly, this._upVector, this._yToUpMatrix), Es.d.RotationAlignToRef(this._upVector, Es.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ss = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialAlphaOffset(ss) {
            this._inertialAlphaOffset = ss, 0 === ss && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ss = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialBetaOffset(ss) {
            this._inertialBetaOffset = ss, 0 === ss && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ss = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ss) < this._rotationEpsilon ? 0 : ss
          }
          set inertialRadiusOffset(ss) {
            this._inertialRadiusOffset = ss, 0 === ss && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ss) {
            this._panningInertia = ss, this.movement && (this.movement.panInertia = ss)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ss) {
            this._inertia = ss, this.movement && (this.movement.rotationInertia = ss, this.movement.zoomInertia = ss)
          }
          get angularSensibilityX() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityX : 0
          }
          set angularSensibilityX(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.angularSensibilityX = ss)
          }
          get angularSensibilityY() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.angularSensibilityY : 0
          }
          set angularSensibilityY(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.angularSensibilityY = ss)
          }
          get pinchPrecision() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchPrecision : 0
          }
          set pinchPrecision(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.pinchPrecision = ss)
          }
          get pinchDeltaPercentage() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.pinchDeltaPercentage = ss)
          }
          get useNaturalPinchZoom() {
            const ss = this.inputs.attached.pointers;
            return !!ss && ss.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.useNaturalPinchZoom = ss)
          }
          get panningSensibility() {
            const ss = this.inputs.attached.pointers;
            return ss ? ss.panningSensibility : 0
          }
          set panningSensibility(ss) {
            const ws = this.inputs.attached.pointers;
            ws && (ws.panningSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysUp = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysDown = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRight = ss)
          }
          get wheelPrecision() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelPrecision : 0
          }
          set wheelPrecision(ss) {
            const ws = this.inputs.attached.mousewheel;
            ws && (ws.wheelPrecision = ss)
          }
          get zoomToMouseLocation() {
            const ss = this.inputs.attached.mousewheel;
            return !!ss && ss.zoomToMouseLocation
          }
          set zoomToMouseLocation(ss) {
            const ws = this.inputs.attached.mousewheel;
            ws && (ws.zoomToMouseLocation = ss)
          }
          get wheelDeltaPercentage() {
            const ss = this.inputs.attached.mousewheel;
            return ss ? ss.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ss) {
            const ws = this.inputs.attached.mousewheel;
            ws && (ws.wheelDeltaPercentage = ss)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ss) {
            this._useCtrlForPanningInternal = ss;
            const ws = this.movement.input,
              Gs = ws.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ss && Gs ? ws.inputMap.splice(ws.inputMap.indexOf(Gs), 1) : ss && !Gs && ws.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const us = ws.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ss && us ? ws.inputMap.splice(ws.inputMap.indexOf(us), 1) : ss && !us && ws.addEntry({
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
          set _panningMouseButton(ss) {
            this._panningMouseButtonInternal = ss;
            const ws = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            ws && (ws.button = ss)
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
          set useBouncingBehavior(ss) {
            ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new Qs, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ss) {
            ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new Ms, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ss) {
            ss !== this.useAutoRotationBehavior && (ss ? (this._autoRotationBehavior = new xs, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ss, ws, Gs, ns, Ks, bs) {
            var os;
            let Zs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ss, Es.o.Zero(), bs, Zs), os = this, this.alpha = ((0, us.g)(this, Xs), (0, us.g)(this, As, void 0)), this.beta = ((0, us.g)(this, ds), (0, us.g)(this, is, void 0)), this.radius = ((0, us.g)(this, sw), (0, us.g)(this, ww, void 0)), this.overrideCloneAlphaBetaRadius = ((0, us.g)(this, Gw), (0, us.g)(this, uw, void 0)), this.Yo = ((0, us.g)(this, nw), (0, us.g)(this, Ew, void 0)), this._targetHost = ((0, us.g)(this, Jw), (0, us.g)(this, Kw, void 0)), this._upToYMatrix = (0, us.g)(this, jw), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, us.g)(this, bw, null), this.upperAlphaLimit = ((0, us.g)(this, ow), (0, us.g)(this, Zw, null)), this.lowerBetaLimit = ((0, us.g)(this, Uw), (0, us.g)(this, Pw, .01)), this.upperBetaLimit = ((0, us.g)(this, xw), (0, us.g)(this, qw, Math.PI - .01)), this.lowerRadiusLimit = ((0, us.g)(this, kw), (0, us.g)(this, Qw, null)), this.upperRadiusLimit = ((0, us.g)(this, Mw), (0, us.g)(this, lw, null)), this.lowerTargetYLimit = ((0, us.g)(this, Cw), (0, us.g)(this, mw, -1 / 0)), this.inertialPanningX = ((0, us.g)(this, gw), (0, us.g)(this, rw, 0)), this.inertialPanningY = ((0, us.g)(this, Dw), (0, us.g)(this, yw, 0)), this.pinchToPanMaxDistance = ((0, us.g)(this, Fw), (0, us.g)(this, zw, 20)), this.panningDistanceLimit = ((0, us.g)(this, Ow), (0, us.g)(this, Iw, null)), this.panningOriginTarget = ((0, us.g)(this, ew), (0, us.g)(this, Bw, Es.o.Zero())), this._panningInertia = ((0, us.g)(this, Hw), .9), this._inertia = .9, this.zoomOnFactor = (0, us.g)(this, Tw, 1), this.targetScreenOffset = ((0, us.g)(this, hw), (0, us.g)(this, Sw, Es.m.Zero())), this.allowUpsideDown = ((0, us.g)(this, tw), (0, us.g)(this, Rw, !0)), this.useInputToRestoreState = ((0, us.g)(this, Ww), (0, us.g)(this, Vw, !0)), this.restoreStateInterpolationFactor = ((0, us.g)(this, Lw), (0, us.g)(this, pw, 0)), this._currentInterpolationFactor = ((0, us.g)(this, vw), 0), this._viewMatrix = new Es.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Es.o(1, 1, 0), this._transformedDirection = new Es.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new cs.b, this.checkCollisions = !1, this.collisionRadius = new Es.o(.5, .5, .5), this._previousPosition = Es.o.Zero(), this._collisionVelocity = Es.o.Zero(), this._newPosition = Es.o.Zero(), this._computationVector = Es.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Es.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new Es.m(NaN, NaN), this._onCollisionPositionChange = function(ss, ws) {
              let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Gs ? (os.setPosition(ws), os.AZ && os.AZ(Gs)) : os._previousPosition.iW(os._position);
              const us = Math.cos(os.alpha),
                ns = Math.sin(os.alpha),
                cs = Math.cos(os.beta);
              let Es = Math.sin(os.beta);
              0 === Es && (Es = 1e-4);
              const Ks = os._getTargetPosition();
              os._computationVector.Hus(os.radius * us * Es, os.radius * cs, os.radius * ns * Es), Ks.addToRef(os._computationVector, os._newPosition), os._position.iW(os._newPosition);
              let bs = os.upVector;
              os.allowUpsideDown && os.beta < 0 && (bs = bs.clone(), bs = bs.Dq()), os._computeViewMatrix(os._position, Ks, bs), os._viewMatrix.addAtIndex(12, os.targetScreenOffset.x), os._viewMatrix.addAtIndex(13, os.targetScreenOffset.y), os._collisionTriggered = !1
            }, this.Yo = Es.o.Zero(), Ks && this.setTarget(Ks), this.alpha = ws, this.beta = Gs, this.radius = ns, this.getViewMatrix(), this.inputs = new hs(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Ws(this.RY(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Yo = new Es.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Es.m.Zero()
          }
          _updateCache(ss) {
            ss || super._updateCache(), this._cache.Yo.iW(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.iW(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ss = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.Yo) : this.Yo.iW(ss)
            }
            const ss = this._getLockedTargetPosition();
            return ss || this.Yo
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Ps.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              cs = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != cs ? this._currentInterpolationFactor = cs : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Vs(ss, this._goalAlpha), this._goalBeta = Vs(ws, this._goalBeta), this._goalRadius = Vs(Gs, this._goalRadius), this._goalTarget.set(Vs(us.x, this._goalTarget.x), Vs(us.y, this._goalTarget.y), Vs(us.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Vs(ns.x, this._goalTargetScreenOffset.x), Vs(ns.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Ks.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Ks.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Ks.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Ks.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Yo.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ss, ws) {
            let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const ns = arguments;
            ws = gs.h.BackCompatCameraNoPreventDefault(ns), this._useCtrlForPanning = Gs, this._panningMouseButton = us, "boolean" === typeof ns[0] && (ns.length > 1 && (this._useCtrlForPanning = ns[1]), ns.length > 2 && (this._panningMouseButton = ns[2])), this.inputs.attachElement(ws), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ss, ws, Gs) {
            const us = this.invertRotation ? -1 : 1;
            let ns = ss * this._calculateHandednessMultiplier();
            this.beta < 0 && (ns *= -1), this.alpha += ns * us, this.beta += ws * us, this.radius -= Gs
          }
          _applyPanDelta(ss, ws) {
            const Gs = Es.l.AP[0].Hus(ss, ws, ws);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Gs.multiplyInPlace(this.panningAxis), Es.o.TransformNormalToRef(Gs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ss = this.upVector,
                ws = Es.o.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
              Es.o.CrossToRef(ss, ws, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Yo);
                Es.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Yo.iW(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ss = Es.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), Es.o.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
                }
                this.Yo.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ss = !1;
            this.movement.computeCurrentFrameDeltas();
            const ws = this.movement.rotationDeltaCurrentFrame,
              Gs = this.movement.zoomDeltaCurrentFrame,
              us = this.movement.panDeltaCurrentFrame;
            if (0 === ws.x && 0 === ws.y && 0 === Gs && 0 === us.x && 0 === us.y || (ss = !0, 0 === ws.x && 0 === ws.y && 0 === Gs || this._applyRotationAndZoomDelta(ws.x, ws.y, Gs), 0 === us.x && 0 === us.y || this._applyPanDelta(us.x, us.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ss = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const ws = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < ws && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < ws && (this.inertialPanningY = 0), ss = !0
            }
            if (ss) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ss = !1;
              const ws = this._scene.NP().getDeltaTime() / 1e3,
                Gs = 1 - Math.pow(2, -ws / this._currentInterpolationFactor),
                us = Vs(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const ws = Es.l.AP[0].set(Vs(this._goalTarget.x, this.Yo.x), Vs(this._goalTarget.y, this.Yo.y), Vs(this._goalTarget.z, this.Yo.z));
                Es.o.LerpToRef(this.target, ws, Gs, this.Yo), 10 * Es.o.Distance(this.target, ws) / us < Ps.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.iW(ws), this.setTarget(this.target, !1, !0, !0)) : ss = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const ws = Es.g.RotationAlphaBetaGammaToRef(Vs(this._goalAlpha, this.alpha), Vs(this._goalBeta, this.beta), 0, Es.l.Quaternion[0]),
                  us = Es.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Es.l.Quaternion[1]),
                  ns = Es.g.SlerpToRef(us, ws, Gs, Es.l.Quaternion[2]);
                ns.normalize();
                const cs = ns.toAlphaBetaGammaToRef(Es.l.AP[0]);
                if (this.alpha = cs.x, this.beta = cs.y, ns.isApprox(ws, Ps.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ss = ws.toAlphaBetaGammaToRef(Es.l.AP[0]);
                  this.alpha = ss.x, this.beta = ss.y
                } else ss = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (us - this.radius) * Gs, Math.abs(us / this.radius - 1) < Ps.d ? (this._goalRadius = NaN, this.radius = us) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const ws = Es.l.Vector2[0].set(Vs(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Vs(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Es.m.LerpToRef(this.targetScreenOffset, ws, Gs, this.targetScreenOffset), Es.m.Distance(this.targetScreenOffset, ws) < Ps.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.iW(ws)) : ss = !0
              }
              this._isInterpolating = ss
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Es.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ss = this.alpha;
            var ws, Gs;
            this.alpha = function(ss) {
              let ws = Math.PI / 2;
              return 0 === ss.x && 0 === ss.z || (ws = Math.acos(ss.x / Math.sqrt(Math.pow(ss.x, 2) + Math.pow(ss.z, 2)))), ss.z < 0 && (ws = 2 * Math.PI - ws), ws
            }(this._computationVector), this.beta = (ws = this._computationVector.y, Gs = this.radius, Math.acos(ws / Gs));
            const us = Math.round((ss - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * us * Math.PI, this._checkLimits()
          }
          setPosition(ss) {
            this._position.equals(ss) || (this._position.iW(ss), this.rebuildAnglesAndRadius())
          }
          setTarget(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (us = this.overrideCloneAlphaBetaRadius ?? us, ss.computeWorldMatrix) ws && ss.P_ ? this._targetBoundingCenter = ss.P_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.Yo = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const ws = ss,
                us = this._getTargetPosition();
              if (us && !Gs && us.equals(ws)) return;
              this._targetHost = null, this.Yo = ws, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            us || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ss = Math.cos(this.alpha),
              ws = Math.sin(this.alpha),
              Gs = Math.cos(this.beta);
            let us = Math.sin(this.beta);
            0 === us && (us = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const ns = this._getTargetPosition();
            if (this._computationVector.Hus(this.radius * ss * us, this.radius * Gs, this.radius * ws * us), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Es.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), ns.addToRef(this._computationVector, this._newPosition), this.RY().collisionsEnabled && this.checkCollisions) {
              const ss = this.RY().collisionCoordinator;
              this._collider || (this._collider = ss.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ss.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.iW(this._newPosition);
              let ss = this.upVector;
              this.allowUpsideDown && us < 0 && (ss = ss.Dq()), this._computeViewMatrix(this._position, ns, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.iW(ns), this._viewMatrix
          }
          zoomOn(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ss = ss || this.RY().meshes;
            const Gs = os.d.MinMax(ss);
            let us = this._calculateLowerRadiusFromModelBoundingSphere(Gs.min, Gs.max);
            if (us = Math.max(Math.min(us, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = us * this.zoomOnFactor, this.mode === ls.e.ORTHOGRAPHIC_CAMERA) {
              const ss = this.RY().NP().getAspectRatio(this),
                ws = us * this.zoomOnFactor / 2;
              this.orthoLeft = -ws * ss, this.orthoRight = ws * ss, this.orthoBottom = -ws, this.orthoTop = ws
            }
            this.focusOn({
              min: Gs.min,
              max: Gs.max,
              oU: us
            }, ws)
          }
          focusOn(ss) {
            let ws, Gs, us = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ss.min) {
              const us = ss || this.RY().meshes;
              ws = os.d.MinMax(us), Gs = Es.o.Distance(ws.min, ws.max)
            } else {
              ws = ss, Gs = ss.oU
            }
            this.Yo = os.d.Center(ws), us || (this.maxZ = 2 * Gs)
          }
          createRigCamera(ws, Gs) {
            let us = 0;
            switch (this.cameraRigMode) {
              case ls.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ls.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ls.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ls.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ls.e.RIG_MODE_VR:
                us = this._cameraRigParams.stereoHalfAngle * (0 === Gs ? 1 : -1);
                break;
              case ls.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                us = this._cameraRigParams.stereoHalfAngle * (0 === Gs ? -1 : 1)
            }
            const ns = new ss(ws, this.alpha + us, this.beta, this.radius, this.Yo, this.RY());
            return ns._cameraRigParams = {}, ns.isRigCamera = !0, ns.rigParent = this, ns.upVector = this.upVector, ns.mode = this.mode, ns.orthoLeft = this.orthoLeft, ns.orthoRight = this.orthoRight, ns.orthoBottom = this.orthoBottom, ns.orthoTop = this.orthoTop, ns
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              ws = this._rigCameras[1];
            switch (ss.beta = ws.beta = this.beta, this.cameraRigMode) {
              case ls.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ls.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ls.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ls.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ls.e.RIG_MODE_VR:
                ss.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, ws.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case ls.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ss.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, ws.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const us = Es.o.Distance(ss, ws),
              ns = this.RY().NP().getAspectRatio(this),
              cs = Math.tan(this.fov / 2),
              Ks = cs * ns,
              bs = .5 * us * Gs,
              os = bs * Math.sqrt(1 + 1 / (Ks * Ks)),
              Zs = bs * Math.sqrt(1 + 1 / (cs * cs));
            return Math.max(os, Zs)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ns[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], bs = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.L)("target")], qs = [(0, ns.y)("targetHost")], ks = [(0, ns.P)()], ms = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.P)()], ys = [(0, ns.P)()], Fs = [(0, ns.P)()], zs = [(0, ns.P)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], Bs = [(0, ns.P)()], Hs = [(0, ns.P)()], Ts = [(0, ns.P)()], Ss = [(0, ns.P)()], ts = [(0, ns.L)()], Rs = [(0, ns.P)()], Ls = [(0, ns.P)()], ps = [(0, ns.P)()], vs = [(0, ns.H)()], Ys = [(0, ns.P)()], as = [(0, ns.P)()], fs = [(0, ns.P)()], (0, us.f)(ss, null, ks, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialAlphaOffset" in ss,
              get: ss => ss.inertialAlphaOffset
            },
            metadata: cs
          }, null, Xs), (0, us.f)(ss, null, ms, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialBetaOffset" in ss,
              get: ss => ss.inertialBetaOffset
            },
            metadata: cs
          }, null, Xs), (0, us.f)(ss, null, rs, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialRadiusOffset" in ss,
              get: ss => ss.inertialRadiusOffset
            },
            metadata: cs
          }, null, Xs), (0, us.f)(ss, null, Rs, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningInertia" in ss,
              get: ss => ss.panningInertia
            },
            metadata: cs
          }, null, Xs), (0, us.f)(ss, null, Ls, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomToMouseLocation" in ss,
              get: ss => ss.zoomToMouseLocation
            },
            metadata: cs
          }, null, Xs), (0, us.f)(null, null, ws, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ss => "alpha" in ss,
              get: ss => ss.alpha,
              set: (ss, ws) => {
                ss.alpha = ws
              }
            },
            metadata: cs
          }, As, ds), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ss => "beta" in ss,
              get: ss => ss.beta,
              set: (ss, ws) => {
                ss.beta = ws
              }
            },
            metadata: cs
          }, is, sw), (0, us.f)(null, null, bs, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ss => "radius" in ss,
              get: ss => ss.radius,
              set: (ss, ws) => {
                ss.radius = ws
              }
            },
            metadata: cs
          }, ww, Gw), (0, us.f)(null, null, Zs, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ss => "overrideCloneAlphaBetaRadius" in ss,
              get: ss => ss.overrideCloneAlphaBetaRadius,
              set: (ss, ws) => {
                ss.overrideCloneAlphaBetaRadius = ws
              }
            },
            metadata: cs
          }, uw, nw), (0, us.f)(null, null, Us, {
            kind: "field",
            name: "Yo",
            static: !1,
            private: !1,
            access: {
              has: ss => "Yo" in ss,
              get: ss => ss.Yo,
              set: (ss, ws) => {
                ss.Yo = ws
              }
            },
            metadata: cs
          }, Ew, Jw), (0, us.f)(null, null, qs, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ss => "_targetHost" in ss,
              get: ss => ss._targetHost,
              set: (ss, ws) => {
                ss._targetHost = ws
              }
            },
            metadata: cs
          }, Kw, jw), (0, us.f)(null, null, Ds, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerAlphaLimit" in ss,
              get: ss => ss.lowerAlphaLimit,
              set: (ss, ws) => {
                ss.lowerAlphaLimit = ws
              }
            },
            metadata: cs
          }, bw, ow), (0, us.f)(null, null, ys, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperAlphaLimit" in ss,
              get: ss => ss.upperAlphaLimit,
              set: (ss, ws) => {
                ss.upperAlphaLimit = ws
              }
            },
            metadata: cs
          }, Zw, Uw), (0, us.f)(null, null, Fs, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerBetaLimit" in ss,
              get: ss => ss.lowerBetaLimit,
              set: (ss, ws) => {
                ss.lowerBetaLimit = ws
              }
            },
            metadata: cs
          }, Pw, xw), (0, us.f)(null, null, zs, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperBetaLimit" in ss,
              get: ss => ss.upperBetaLimit,
              set: (ss, ws) => {
                ss.upperBetaLimit = ws
              }
            },
            metadata: cs
          }, qw, kw), (0, us.f)(null, null, Os, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerRadiusLimit" in ss,
              get: ss => ss.lowerRadiusLimit,
              set: (ss, ws) => {
                ss.lowerRadiusLimit = ws
              }
            },
            metadata: cs
          }, Qw, Mw), (0, us.f)(null, null, Is, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "upperRadiusLimit" in ss,
              get: ss => ss.upperRadiusLimit,
              set: (ss, ws) => {
                ss.upperRadiusLimit = ws
              }
            },
            metadata: cs
          }, lw, Cw), (0, us.f)(null, null, es, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "lowerTargetYLimit" in ss,
              get: ss => ss.lowerTargetYLimit,
              set: (ss, ws) => {
                ss.lowerTargetYLimit = ws
              }
            },
            metadata: cs
          }, mw, gw), (0, us.f)(null, null, Bs, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningX" in ss,
              get: ss => ss.inertialPanningX,
              set: (ss, ws) => {
                ss.inertialPanningX = ws
              }
            },
            metadata: cs
          }, rw, Dw), (0, us.f)(null, null, Hs, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ss => "inertialPanningY" in ss,
              get: ss => ss.inertialPanningY,
              set: (ss, ws) => {
                ss.inertialPanningY = ws
              }
            },
            metadata: cs
          }, yw, Fw), (0, us.f)(null, null, Ts, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ss => "pinchToPanMaxDistance" in ss,
              get: ss => ss.pinchToPanMaxDistance,
              set: (ss, ws) => {
                ss.pinchToPanMaxDistance = ws
              }
            },
            metadata: cs
          }, zw, Ow), (0, us.f)(null, null, Ss, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningDistanceLimit" in ss,
              get: ss => ss.panningDistanceLimit,
              set: (ss, ws) => {
                ss.panningDistanceLimit = ws
              }
            },
            metadata: cs
          }, Iw, ew), (0, us.f)(null, null, ts, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "panningOriginTarget" in ss,
              get: ss => ss.panningOriginTarget,
              set: (ss, ws) => {
                ss.panningOriginTarget = ws
              }
            },
            metadata: cs
          }, Bw, Hw), (0, us.f)(null, null, ps, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "zoomOnFactor" in ss,
              get: ss => ss.zoomOnFactor,
              set: (ss, ws) => {
                ss.zoomOnFactor = ws
              }
            },
            metadata: cs
          }, Tw, hw), (0, us.f)(null, null, vs, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "targetScreenOffset" in ss,
              get: ss => ss.targetScreenOffset,
              set: (ss, ws) => {
                ss.targetScreenOffset = ws
              }
            },
            metadata: cs
          }, Sw, tw), (0, us.f)(null, null, Ys, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ss => "allowUpsideDown" in ss,
              get: ss => ss.allowUpsideDown,
              set: (ss, ws) => {
                ss.allowUpsideDown = ws
              }
            },
            metadata: cs
          }, Rw, Ww), (0, us.f)(null, null, as, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ss => "useInputToRestoreState" in ss,
              get: ss => ss.useInputToRestoreState,
              set: (ss, ws) => {
                ss.useInputToRestoreState = ws
              }
            },
            metadata: cs
          }, Vw, Lw), (0, us.f)(null, null, fs, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ss => "restoreStateInterpolationFactor" in ss,
              get: ss => ss.restoreStateInterpolationFactor,
              set: (ss, ws) => {
                ss.restoreStateInterpolationFactor = ws
              }
            },
            metadata: cs
          }, pw, vw), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      ps = !1;
    ps || (ps = !0, bs.b.AddNodeConstructor("ArcRotateCamera", ((ss, ws) => () => new Ls(ss, 0, 0, 1, Es.o.Zero(), ws))), (0, Ss.c)("BABYLON.ArcRotateCamera", Ls))
  },
  44764: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.d
    });
    var us = Gs(44767);
    (0, us.e)()
  },
  44767: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => Ps
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(41193),
      Ks = Gs(44772),
      bs = Gs(44736),
      os = Gs(41135);
    let Zs = (() => {
        var ss;
        let ws, Gs, bs = Ks.e,
          os = [],
          Zs = [],
          Us = [],
          Ps = [];
        return ss = class extends bs {
          constructor(ss, ws, Gs, ns) {
            super(ss, Gs, ns), this.groundColor = (0, us.g)(this, os, new Es.d(0, 0, 0)), this.direction = ((0, us.g)(this, Zs), (0, us.g)(this, Us, void 0)), (0, us.g)(this, Ps), this.direction = ws || cs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = cs.o.Normalize(ss.subtract(cs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Gs.x, Gs.y, Gs.z, 0, ws), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ws), this
          }
          transferToNodeMaterialEffect(ss, ws) {
            const Gs = cs.o.Normalize(this.direction);
            return ss.setFloat3(ws, Gs.x, Gs.y, Gs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = cs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ks.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ws) {
            ss["HEMILIGHT" + ws] = !0
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.s)()], Gs = [(0, ns.L)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ws) => {
                ss.groundColor = ws
              }
            },
            metadata: cs
          }, os, Zs), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, ws) => {
                ss.direction = ws
              }
            },
            metadata: cs
          }, Us, Ps), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      Us = !1;

    function Ps() {
      Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);