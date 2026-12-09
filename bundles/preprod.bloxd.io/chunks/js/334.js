export const id = 334;
export const ids = [334];
export const modules = {
  45880: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Zt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41258),
      bt = ht(41225),
      Ut = ht(41267),
      Gt = ht(45047),
      et = ht(45242),
      kt = ht(45013),
      mt = ht(44747),
      Tt = ht(41232);
    class Ot {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(tt) {
        this._zoomStopsAnimation = tt
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(tt) {
        this._idleRotationSpeed = tt
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(tt) {
        this._idleRotationWaitTime = tt
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(tt) {
        this._idleRotationSpinupTime = tt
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
      attach(tt) {
        this._attachedCamera = tt;
        const pt = this._attachedCamera.bJ();
        this._onPrePointerObservableObserver = pt.onPrePointerObservable.add((tt => {
          tt.type !== kt.b.POINTERDOWN ? tt.type === kt.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const tt = mt.b.Now;
          let pt = 0;
          null != this._lastFrameTime && (pt = tt - this._lastFrameTime), this._lastFrameTime = tt, this._applyUserInteraction();
          const ht = tt - this._lastInteractionTime - this._idleRotationWaitTime,
            Lt = Math.max(Math.min(ht / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Lt, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (pt / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const tt = this._attachedCamera.bJ();
        this._onPrePointerObservableObserver && tt.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(tt) {
        this._lastInteractionTime = tt ?? mt.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Tt.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let tt = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (tt = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? tt : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = mt.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    ht(45888);
    class rt {
      constructor() {
        this._easingMode = rt.EASINGMODE_EASEIN
      }
      setEasingMode(tt) {
        const pt = Math.min(Math.max(tt, 0), 2);
        this._easingMode = pt
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(tt) {
        throw new Error("You must implement this method")
      }
      ease(tt) {
        switch (this._easingMode) {
          case rt.EASINGMODE_EASEIN:
            return this.easeInCore(tt);
          case rt.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - tt)
        }
        return tt >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - tt))) + .5 : .5 * this.easeInCore(2 * tt)
      }
    }
    rt.EASINGMODE_EASEIN = 0, rt.EASINGMODE_EASEOUT = 1, rt.EASINGMODE_EASEINOUT = 2;
    var ft = ht(45890);
    class Kt {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(tt) {
        if (this._autoTransitionRange === tt) return;
        this._autoTransitionRange = tt;
        const pt = this._attachedCamera;
        pt && (tt ? this._onMeshTargetChangedObserver = pt.onMeshTargetChangedObservable.add((tt => {
          if (tt && (tt.computeWorldMatrix(!0), tt.I6)) {
            const pt = tt.I6().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * pt, this.upperRadiusTransitionRange = .05 * pt
          }
        })) : this._onMeshTargetChangedObserver && pt.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(tt) {
        this._attachedCamera = tt, this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(tt) {
        return !!this._attachedCamera && (this._attachedCamera.radius === tt && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(tt) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Kt.EasingFunction.setEasingMode(Kt.EasingMode), this._radiusBounceTransition = ft.b.CreateAnimation("radius", ft.b.ANIMATIONTYPE_FLOAT, 60, Kt.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const pt = ft.b.TransitionTo("radius", this._attachedCamera.radius + tt, this._attachedCamera, this._attachedCamera.bJ(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        pt && this._animatables.push(pt)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Kt.EasingFunction = new class extends rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = tt
      }
      easeInCore(tt) {
        const pt = Math.max(0, this.amplitude);
        return Math.pow(tt, 3) - tt * pt * Math.sin(3.141592653589793 * tt)
      }
    }(.3), Kt.EasingMode = rt.EASINGMODE_EASEOUT;
    class it {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new At.c, this._mode = it.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(tt) {
        this._mode = tt
      }
      get mode() {
        return this._mode
      }
      set radiusScale(tt) {
        this._radiusScale = tt
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(tt) {
        this._positionScale = tt
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(tt) {
        this._defaultElevation = tt
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(tt) {
        this._elevationReturnTime = tt
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(tt) {
        this._elevationReturnWaitTime = tt
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(tt) {
        this._zoomStopsAnimation = tt
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(tt) {
        this._framingTime = tt
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(tt) {
        this._attachedCamera = tt;
        const pt = this._attachedCamera.bJ();
        it.EasingFunction.setEasingMode(it.EasingMode), this._onPrePointerObservableObserver = pt.onPrePointerObservable.add((tt => {
          tt.type !== kt.b.POINTERDOWN ? tt.type === kt.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = tt.onMeshTargetChangedObservable.add((tt => {
          tt && tt.I6 && this.zoomOnMesh(tt, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = tt.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const tt = this._attachedCamera.bJ();
        this._onPrePointerObservableObserver && tt.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        tt.computeWorldMatrix(!0);
        const Lt = tt.I6().boundingBox;
        this.zoomOnBoundingInfo(Lt.minimumWorld, Lt.maximumWorld, pt, ht)
      }
      zoomOnMeshHierarchy(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        tt.computeWorldMatrix(!0);
        const Lt = tt.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Lt.min, Lt.max, pt, ht)
      }
      zoomOnMeshesHierarchy(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Lt = new bt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Rt = new bt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let At = 0; At < tt.length; At++) {
          const pt = tt[At].getHierarchyBoundingVectors(!0);
          bt.s.CheckExtends(pt.min, Lt, Rt), bt.s.CheckExtends(pt.max, Lt, Rt)
        }
        this.zoomOnBoundingInfo(Lt, Rt, pt, ht)
      }
      zoomOnBoundingInfo(tt, pt) {
        let ht, Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const At = tt.y,
          Ut = At + (pt.y - At) * this._positionScale,
          Gt = pt.subtract(tt).scale(.5);
        if (!isFinite(Ut)) return !1;
        if (Lt) ht = new bt.s(0, Ut, 0);
        else {
          const pt = tt.add(Gt);
          ht = new bt.s(pt.x, Ut, pt.z)
        }
        this._vectorTransition || (this._vectorTransition = ft.b.CreateAnimation("target", ft.b.ANIMATIONTYPE_VECTOR3, 60, it.EasingFunction)), this._betaIsAnimating = !0;
        let et = ft.b.TransitionTo("target", ht, this._attachedCamera, this._attachedCamera.bJ(), 60, this._vectorTransition, this._framingTime);
        et && this._animatables.push(et);
        let kt = 0;
        if (this._mode === it.FitFrustumSidesMode) {
          const ht = this._calculateLowerRadiusFromModelBoundingSphere(tt, pt);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Gt.length() + this._attachedCamera.minZ), kt = ht
        } else this._mode === it.IgnoreBoundsSizeMode && (kt = this._calculateLowerRadiusFromModelBoundingSphere(tt, pt), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const ht = pt.subtract(tt).length();
          this._attachedCamera.panningSensibility = 5e3 / ht, this._attachedCamera.wheelPrecision = 100 / kt
        }
        return this._radiusTransition || (this._radiusTransition = ft.b.CreateAnimation("radius", ft.b.ANIMATIONTYPE_FLOAT, 60, it.EasingFunction)), et = ft.b.TransitionTo("radius", kt, this._attachedCamera, this._attachedCamera.bJ(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Rt && Rt(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), et && this._animatables.push(et), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(tt, pt) {
        const ht = this._attachedCamera;
        if (!ht) return 0;
        let Lt = ht._calculateLowerRadiusFromModelBoundingSphere(tt, pt, this._radiusScale);
        return ht.lowerRadiusLimit && this._mode === it.IgnoreBoundsSizeMode && (Lt = Lt < ht.lowerRadiusLimit ? ht.lowerRadiusLimit : Lt), ht.upperRadiusLimit && (Lt = Lt > ht.upperRadiusLimit ? ht.upperRadiusLimit : Lt), Lt
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const tt = mt.b.Now - this._lastInteractionTime,
          pt = .5 * Math.PI - this._defaultElevation,
          ht = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > ht && tt >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = ft.b.CreateAnimation("beta", ft.b.ANIMATIONTYPE_FLOAT, 60, it.EasingFunction));
          const tt = ft.b.TransitionTo("beta", pt, this._attachedCamera, this._attachedCamera.bJ(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          tt && this._animatables.push(tt)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = mt.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    it.EasingFunction = new class extends rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = tt
      }
      easeInCore(tt) {
        return this.exponent <= 0 ? tt : (Math.exp(this.exponent * tt) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, it.EasingMode = rt.EASINGMODE_EASEINOUT, it.IgnoreBoundsSizeMode = 0, it.FitFrustumSidesMode = 1;
    var qt = ht(45044),
      ot = ht(45036),
      It = ht(45069),
      Qt = ht(44928);
    let Yt = (() => {
        var tt;
        let pt, ht = [],
          At = [];
        return tt = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Lt.l)(this, ht, [0, 1, 2]), this._pointerInput = (0, Lt.l)(this, At)
          }
          attachControl(tt) {
            tt = Qt.j.BackCompatCameraNoPreventDefault(arguments);
            const pt = this.camera.Vr(),
              ht = pt.getInputElement();
            let Lt = 0,
              Rt = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = At => {
              const bt = At.event,
                Ut = "touch" === bt.pointerType;
              if (At.type !== kt.b.POINTERMOVE && -1 === this.buttons.indexOf(bt.button)) return;
              const Gt = bt.target;
              if (this._altKey = bt.altKey, this._ctrlKey = bt.ctrlKey, this._metaKey = bt.metaKey, this._shiftKey = bt.shiftKey, this._buttonsPressed = bt.buttons, pt.isPointerLock) {
                const tt = bt.movementX,
                  pt = bt.movementY;
                this.onTouch(null, tt, pt), this._pointA = null, this._pointB = null
              } else {
                if (At.type !== kt.b.POINTERDOWN && At.type !== kt.b.POINTERDOUBLETAP && Ut && this._pointA?.pointerId !== bt.pointerId && this._pointB?.pointerId !== bt.pointerId) return;
                if (At.type !== kt.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Ut)
                  if (At.type === kt.b.POINTERDOUBLETAP) this.onDoubleTap(bt.pointerType, bt);
                  else if (At.type !== kt.b.POINTERUP || this._currentMousePointerIdDown !== bt.pointerId && !Ut) {
                  if (At.type === kt.b.POINTERMOVE)
                    if (tt || bt.preventDefault(), this._pointA && null === this._pointB) {
                      const tt = bt.clientX - this._pointA.x,
                        pt = bt.clientY - this._pointA.y;
                      this._pointA.x = bt.clientX, this._pointA.y = bt.clientY, this.onTouch(this._pointA, tt, pt)
                    } else if (this._pointA && this._pointB) {
                    const tt = this._pointA.pointerId === bt.pointerId ? this._pointA : this._pointB;
                    tt.x = bt.clientX, tt.y = bt.clientY;
                    const pt = this._pointA.x - this._pointB.x,
                      ht = this._pointA.y - this._pointB.y,
                      Ut = pt * pt + ht * ht,
                      Gt = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: bt.pointerId,
                        type: At.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Lt, Ut, Rt, Gt), Rt = Gt, Lt = Ut
                  }
                } else {
                  try {
                    Gt?.releasePointerCapture(bt.pointerId)
                  } catch (et) {}
                  Ut || (this._pointB = null), pt._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == bt.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == bt.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Lt || Rt) && (this.onMultiTouch(this._pointA, this._pointB, Lt, 0, Rt, null), Lt = 0, Rt = null), this._currentMousePointerIdDown = -1, this.onButtonUp(bt), tt || bt.preventDefault()
                } else {
                  try {
                    Gt?.setPointerCapture(bt.pointerId)
                  } catch (et) {}
                  if (null === this._pointA) this._pointA = {
                    x: bt.clientX,
                    y: bt.clientY,
                    pointerId: bt.pointerId,
                    type: bt.pointerType,
                    button: bt.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: bt.clientX,
                      y: bt.clientY,
                      pointerId: bt.pointerId,
                      type: bt.pointerType,
                      button: bt.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Ut || (this._currentMousePointerIdDown = bt.pointerId), this.onButtonDown(bt), tt || (bt.preventDefault(), ht && ht.focus())
                }
              }
            }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._pointerInput, kt.b.POINTERDOWN | kt.b.POINTERUP | kt.b.POINTERMOVE | kt.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Lt = 0, Rt = null, this.onLostFocus()
            }, this._contextMenuBind = tt => this.onContextMenu(tt), ht && ht.addEventListener("contextmenu", this._contextMenuBind, !1);
            const At = this.camera.bJ().Vr().getHostWindow();
            At && Qt.j.RegisterTopRootEvents(At, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const tt = this.camera.bJ().Vr().getHostWindow();
              tt && Qt.j.UnregisterTopRootEvents(tt, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const tt = this.camera.bJ().Vr().getInputElement();
                tt && tt.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(tt, pt) {}
          onTouch(tt, pt, ht) {}
          onMultiTouch(tt, pt, ht, Lt, Rt, At) {}
          onContextMenu(tt) {
            tt.preventDefault()
          }
          onButtonDown(tt) {}
          onButtonUp(tt) {}
          onLostFocus() {}
        }, (() => {
          const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: tt => "buttons" in tt,
              get: tt => tt.buttons,
              set: (tt, pt) => {
                tt.buttons = pt
              }
            },
            metadata: bt
          }, ht, At), bt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bt
          })
        })(), tt
      })(),
      Bt = (() => {
        var tt;
        let pt, ht, At, bt = Yt,
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        return tt = class extends bt {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Lt.l)(this, Ut, !0), this.multiTouchPanning = ((0, Lt.l)(this, Gt), (0, Lt.l)(this, et, !0)), this.multiTouchPanAndZoom = ((0, Lt.l)(this, kt), (0, Lt.l)(this, mt, !0)), this._isPinching = ((0, Lt.l)(this, Tt), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(tt, pt) {}
          _computeMultiTouchPanning(tt, pt) {}
          onMultiTouch(tt, pt, ht, Lt, Rt, At) {
            0 === ht && null === Rt || 0 === Lt && null === At || (this.multiTouchPanAndZoom ? (this._computePinchZoom(ht, Lt), this._computeMultiTouchPanning(Rt, At)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(ht, Lt), this._isPinching = !0) : this._computeMultiTouchPanning(Rt, At)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Rt, At) : this.pinchZoom && this._computePinchZoom(ht, Lt))
          }
          onButtonUp(tt) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(bt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchZoom" in tt,
              get: tt => tt.pinchZoom,
              set: (tt, pt) => {
                tt.pinchZoom = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: tt => "multiTouchPanning" in tt,
              get: tt => tt.multiTouchPanning,
              set: (tt, pt) => {
                tt.multiTouchPanning = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Lt.h)(null, null, At, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "multiTouchPanAndZoom" in tt,
              get: tt => tt.multiTouchPanAndZoom,
              set: (tt, pt) => {
                tt.multiTouchPanAndZoom = pt
              }
            },
            metadata: Ot
          }, mt, Tt), Ot && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          })
        })(), tt
      })(),
      Dt = (() => {
        var tt;
        let pt, ht, At, bt, Ut, Gt, et, kt = Bt,
          mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [],
          it = [],
          qt = [],
          ot = [],
          It = [],
          Qt = [],
          Yt = [],
          Dt = [],
          Mt = [];
        return tt = class extends kt {
          constructor() {
            super(...arguments), this.buttons = (0, Lt.l)(this, mt, [0, 1, 2]), this.angularSensibilityX = ((0, Lt.l)(this, Tt), (0, Lt.l)(this, Ot, 1e3)), this.angularSensibilityY = ((0, Lt.l)(this, rt), (0, Lt.l)(this, ft, 1e3)), this.pinchPrecision = ((0, Lt.l)(this, Kt), (0, Lt.l)(this, it, 12)), this.pinchDeltaPercentage = ((0, Lt.l)(this, qt), (0, Lt.l)(this, ot, 0)), this.useNaturalPinchZoom = ((0, Lt.l)(this, It), (0, Lt.l)(this, Qt, !1)), this.panningSensibility = ((0, Lt.l)(this, Yt), (0, Lt.l)(this, Dt, 1e3)), this.pinchInwards = ((0, Lt.l)(this, Mt), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(tt, pt) {
            if (tt && pt) {
              const ht = pt.x - tt.x,
                Lt = pt.y - tt.y,
                Rt = this.camera.movement.input.getEntry("pointer", "pan"),
                At = Rt?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== At && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -ht * At, this.camera.movement.panAccumulatedPixels.y += Lt * At)
            }
          }
          _computePinchZoom(pt, ht) {
            const Lt = this.camera.radius || tt.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Lt * Math.sqrt(pt) / Math.sqrt(ht);
            else if (this.pinchDeltaPercentage) {
              const tt = .001 * (ht - pt) * Lt * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += tt
            } else {
              const tt = (ht - pt) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += tt
            }
          }
          onTouch(tt, pt, ht) {
            const Lt = this._activeEntry ?? (this.camera.Vr().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Lt)
              if ("pan" === Lt.interaction) {
                const tt = Lt.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== tt && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -pt * tt, this.camera.movement.panAccumulatedPixels.y += ht * tt)
              } else if ("rotate" === Lt.interaction) {
              const tt = Lt.wtt ?? Lt.sensitivity ?? 1 / this.angularSensibilityX,
                Rt = Lt.xtt ?? Lt.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -pt * tt, this.camera.movement.rotationAccumulatedPixels.y += -ht * Rt
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(tt, pt, ht, Lt, Rt, At) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Lt) - Math.sqrt(ht)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(tt, pt, ht, Lt, Rt, At)
          }
          onButtonDown(tt) {
            this._pointerConditions.button = tt.button, this._pointerModifiers.ctrl = tt.ctrlKey, this._pointerModifiers.alt = tt.altKey, this._pointerModifiers.shift = tt.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(tt)
          }
          onButtonUp(tt) {
            this._activeEntry = null, super.onButtonUp(tt)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(kt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: tt => "buttons" in tt,
              get: tt => tt.buttons,
              set: (tt, pt) => {
                tt.buttons = pt
              }
            },
            metadata: Bt
          }, mt, Tt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: tt => "angularSensibilityX" in tt,
              get: tt => tt.angularSensibilityX,
              set: (tt, pt) => {
                tt.angularSensibilityX = pt
              }
            },
            metadata: Bt
          }, Ot, rt), (0, Lt.h)(null, null, At, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: tt => "angularSensibilityY" in tt,
              get: tt => tt.angularSensibilityY,
              set: (tt, pt) => {
                tt.angularSensibilityY = pt
              }
            },
            metadata: Bt
          }, ft, Kt), (0, Lt.h)(null, null, bt, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchPrecision" in tt,
              get: tt => tt.pinchPrecision,
              set: (tt, pt) => {
                tt.pinchPrecision = pt
              }
            },
            metadata: Bt
          }, it, qt), (0, Lt.h)(null, null, Ut, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchDeltaPercentage" in tt,
              get: tt => tt.pinchDeltaPercentage,
              set: (tt, pt) => {
                tt.pinchDeltaPercentage = pt
              }
            },
            metadata: Bt
          }, ot, It), (0, Lt.h)(null, null, Gt, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: tt => "useNaturalPinchZoom" in tt,
              get: tt => tt.useNaturalPinchZoom,
              set: (tt, pt) => {
                tt.useNaturalPinchZoom = pt
              }
            },
            metadata: Bt
          }, Qt, Yt), (0, Lt.h)(null, null, et, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningSensibility" in tt,
              get: tt => tt.panningSensibility,
              set: (tt, pt) => {
                tt.panningSensibility = pt
              }
            },
            metadata: Bt
          }, Dt, Mt), Bt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bt
          })
        })(), tt.MinimumRadiusForPinch = .001, tt
      })();
    It.e.ArcRotateCameraPointersInput = Dt;
    var Mt = ht(45017);
    let Ct = (() => {
      var tt;
      let pt, ht, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft = [],
        Kt = [],
        it = [],
        qt = [],
        ot = [],
        It = [],
        Yt = [],
        Bt = [],
        Dt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [];
      return tt = class {
        constructor() {
          this.camera = (0, Lt.l)(this, ft), this.keysUp = (0, Lt.l)(this, Kt, [38]), this.keysDown = ((0, Lt.l)(this, it), (0, Lt.l)(this, qt, [40])), this.keysLeft = ((0, Lt.l)(this, ot), (0, Lt.l)(this, It, [37])), this.keysRight = ((0, Lt.l)(this, Yt), (0, Lt.l)(this, Bt, [39])), this.keysReset = ((0, Lt.l)(this, Dt), (0, Lt.l)(this, Ct, [220])), this.keysZoomIn = ((0, Lt.l)(this, jt), (0, Lt.l)(this, lt, [187, 107])), this.keysZoomOut = ((0, Lt.l)(this, Xt), (0, Lt.l)(this, st, [189, 109])), this.panningSensibility = ((0, Lt.l)(this, dt), (0, Lt.l)(this, Wt, 50)), this.zoomingSensibility = ((0, Lt.l)(this, ut), (0, Lt.l)(this, Pt, 25)), this.angularSpeed = ((0, Lt.l)(this, gt), (0, Lt.l)(this, Ft, .01)), this._useAltToZoom = ((0, Lt.l)(this, nt), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new bt.p, this._panDirection = new bt.p
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(tt) {
          this._useAltToZoom = tt, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const tt = this.camera.movement.input,
            pt = tt.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && pt ? tt.inputMap.splice(tt.inputMap.indexOf(pt), 1) : this._useAltToZoom && !pt && tt.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(tt) {
          tt = Qt.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.bJ(), this._engine = this._scene.Vr(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((pt => {
            const ht = pt.event;
            if (!ht.metaKey)
              if (pt.type === Mt.d.KEYDOWN) {
                if (this._ctrlPressed = ht.ctrlKey, this._altPressed = ht.altKey, -1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysReset.indexOf(ht.keyCode) || -1 !== this.keysZoomIn.indexOf(ht.keyCode) || -1 !== this.keysZoomOut.indexOf(ht.keyCode)) {
                  -1 === this._keys.indexOf(ht.keyCode) && this._keys.push(ht.keyCode), ht.preventDefault && (tt || ht.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysReset.indexOf(ht.keyCode) || -1 !== this.keysZoomIn.indexOf(ht.keyCode) || -1 !== this.keysZoomOut.indexOf(ht.keyCode)) {
              const pt = this._keys.indexOf(ht.keyCode);
              pt >= 0 && this._keys.splice(pt, 1), ht.preventDefault && (tt || ht.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const tt = this.camera,
              pt = tt.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const ht = this._rotateDirection.set(0, 0),
              Lt = this._panDirection.set(0, 0);
            let Rt = 0,
              At = 0;
            for (let bt = 0; bt < this._keys.length; bt++) {
              const Ut = this._keys[bt];
              if (this._keyboardConditions.key = Ut, -1 === this.keysReset.indexOf(Ut)) {
                const tt = pt.resolveInteraction("keyboard", this._keyboardConditions);
                if (tt)
                  if ("pan" === tt.interaction) At = Math.max(At, tt.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Ut) ? Lt.x -= 1 : -1 !== this.keysRight.indexOf(Ut) ? Lt.x += 1 : -1 !== this.keysUp.indexOf(Ut) ? Lt.y += 1 : -1 !== this.keysDown.indexOf(Ut) && (Lt.y -= 1);
                  else if ("zoom" === tt.interaction) {
                  const ht = tt.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Ut) || -1 !== this.keysZoomIn.indexOf(Ut) ? pt.handlers.zoom(ht) : -1 === this.keysDown.indexOf(Ut) && -1 === this.keysZoomOut.indexOf(Ut) || pt.handlers.zoom(-ht)
                } else "rotate" === tt.interaction && (Rt = Math.max(Rt, tt.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Ut) ? ht.x -= 1 : -1 !== this.keysRight.indexOf(Ut) ? ht.x += 1 : -1 !== this.keysUp.indexOf(Ut) ? ht.y -= 1 : -1 !== this.keysDown.indexOf(Ut) && (ht.y += 1))
              } - 1 !== this.keysReset.indexOf(Ut) && tt.useInputToRestoreState && tt.restoreState()
            }
            0 === ht.x && 0 === ht.y || (ht.normalize().scaleInPlace(Rt), pt.handlers.rotate(ht.x, ht.y)), 0 === Lt.x && 0 === Lt.y || (Lt.normalize().scaleInPlace(At), pt.handlers.pan(Lt.x, Lt.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], (0, Lt.h)(tt, null, rt, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAltToZoom" in tt,
            get: tt => tt.useAltToZoom
          },
          metadata: bt
        }, null, ft), (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUp" in tt,
            get: tt => tt.keysUp,
            set: (tt, pt) => {
              tt.keysUp = pt
            }
          },
          metadata: bt
        }, Kt, it), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDown" in tt,
            get: tt => tt.keysDown,
            set: (tt, pt) => {
              tt.keysDown = pt
            }
          },
          metadata: bt
        }, qt, ot), (0, Lt.h)(null, null, At, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysLeft" in tt,
            get: tt => tt.keysLeft,
            set: (tt, pt) => {
              tt.keysLeft = pt
            }
          },
          metadata: bt
        }, It, Yt), (0, Lt.h)(null, null, Ut, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRight" in tt,
            get: tt => tt.keysRight,
            set: (tt, pt) => {
              tt.keysRight = pt
            }
          },
          metadata: bt
        }, Bt, Dt), (0, Lt.h)(null, null, Gt, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysReset" in tt,
            get: tt => tt.keysReset,
            set: (tt, pt) => {
              tt.keysReset = pt
            }
          },
          metadata: bt
        }, Ct, jt), (0, Lt.h)(null, null, et, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysZoomIn" in tt,
            get: tt => tt.keysZoomIn,
            set: (tt, pt) => {
              tt.keysZoomIn = pt
            }
          },
          metadata: bt
        }, lt, Xt), (0, Lt.h)(null, null, kt, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysZoomOut" in tt,
            get: tt => tt.keysZoomOut,
            set: (tt, pt) => {
              tt.keysZoomOut = pt
            }
          },
          metadata: bt
        }, st, dt), (0, Lt.h)(null, null, mt, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "panningSensibility" in tt,
            get: tt => tt.panningSensibility,
            set: (tt, pt) => {
              tt.panningSensibility = pt
            }
          },
          metadata: bt
        }, Wt, ut), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "zoomingSensibility" in tt,
            get: tt => tt.zoomingSensibility,
            set: (tt, pt) => {
              tt.zoomingSensibility = pt
            }
          },
          metadata: bt
        }, Pt, gt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: tt => "angularSpeed" in tt,
            get: tt => tt.angularSpeed,
            set: (tt, pt) => {
              tt.angularSpeed = pt
            }
          },
          metadata: bt
        }, Ft, nt), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        })
      })(), tt
    })();
    It.e.ArcRotateCameraKeyboardMoveInput = Ct;
    var jt = ht(41957),
      lt = ht(45023);
    let Xt = (() => {
      var tt;
      let pt, ht, At, Gt = [],
        et = [],
        mt = [],
        Ot = [],
        rt = [],
        ft = [];
      return tt = class {
        constructor() {
          this.wheelPrecision = (0, Lt.l)(this, Gt, 3), this.zoomToMouseLocation = ((0, Lt.l)(this, et), (0, Lt.l)(this, mt, !1)), this.wheelDeltaPercentage = ((0, Lt.l)(this, Ot), (0, Lt.l)(this, rt, 0)), this.customComputeDeltaFromMouseWheel = ((0, Lt.l)(this, ft), null), this._viewOffset = new bt.s(0, 0, 0), this._globalOffset = new bt.s(0, 0, 0), this._inertialPanning = bt.s.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(tt, pt) {
          let ht;
          const Lt = .01 * tt * this.wheelDeltaPercentage * pt;
          return ht = tt > 0 ? Lt / (1 + this.wheelDeltaPercentage) : Lt * (1 + this.wheelDeltaPercentage), ht
        }
        attachControl(tt) {
          tt = Qt.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = pt => {
            if (pt.type !== kt.b.POINTERWHEEL) return;
            const ht = pt.event;
            let Lt;
            const Rt = ht.deltaMode === lt.c.DOM_DELTA_LINE ? 40 : 1,
              At = -ht.deltaY * Rt;
            if (this.customComputeDeltaFromMouseWheel) Lt = this.customComputeDeltaFromMouseWheel(At, this, ht);
            else if (this.wheelDeltaPercentage) {
              if (Lt = this._computeDeltaFromMouseWheelLegacyEvent(At, this.camera.radius), Lt > 0) {
                const tt = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let pt = this.camera.radius,
                  ht = tt + Lt;
                for (let Lt = 0; Lt < 20 && !(pt <= ht) && !(Math.abs(ht * this.camera.inertia) < .001); Lt++) pt -= ht, ht *= this.camera.inertia;
                pt = (0, Ut.Clamp)(pt, 0, Number.MAX_VALUE), Lt = this._computeDeltaFromMouseWheelLegacyEvent(At, pt)
              }
            } else {
              const tt = this.camera.movement.input.getEntry("wheel", "zoom");
              Lt = At * (tt?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Lt && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Lt)) : this.camera.movement.zoomAccumulatedPixels += Lt), ht.preventDefault && (tt || ht.preventDefault())
          }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._wheel, kt.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.Eht(0)
        }
        detachControl() {
          this._observer && (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const tt = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(tt.inertialAlphaOffset) + Math.abs(tt.inertialBetaOffset) + Math.abs(tt.inertialRadiusOffset)) {
            this._updateHitPlane(), tt.target.addInPlace(this._inertialPanning), tt.radius -= this._zoomToMouseRadiusOffset;
            const pt = tt.movement.getFrameIndependentDecay(tt.inertia);
            this._inertialPanning.scaleInPlace(pt), this._zoomToMouseRadiusOffset *= pt, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Tt.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const tt = this.camera,
            pt = tt.target.subtract(tt.position);
          this._hitPlane = jt.d.FromPositionAndNormal(tt.target, pt)
        }
        _getPosition() {
          const tt = this.camera,
            pt = tt.bJ(),
            ht = pt.createPickingRay(pt.pointerX, pt.pointerY, bt.c.Identity(), tt, !1);
          0 === tt.targetScreenOffset.x && 0 === tt.targetScreenOffset.y || (this._viewOffset.set(tt.targetScreenOffset.x, tt.targetScreenOffset.y, 0), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), this._globalOffset = bt.s.TransformNormal(this._viewOffset, tt._cameraTransformMatrix), ht.origin.addInPlace(this._globalOffset));
          let Lt = 0;
          return this._hitPlane && (Lt = ht.intersectsPlane(this._hitPlane) ?? 0), ht.origin.addInPlace(ht.direction.scaleInPlace(Lt))
        }
        _zoomToMouse(tt) {
          const pt = this.camera,
            ht = 1 - pt.inertia,
            Lt = pt.movement.getFrameIndependentInputScale(pt.inertia);
          if (pt.lowerRadiusLimit) {
            const Rt = pt.lowerRadiusLimit ?? 0;
            pt.radius - (this._zoomToMouseRadiusOffset + tt * Lt) / ht < Rt && (tt = ((pt.radius - Rt) * ht - this._zoomToMouseRadiusOffset) / Lt)
          }
          if (pt.upperRadiusLimit) {
            const Rt = pt.upperRadiusLimit ?? 0;
            pt.radius - (this._zoomToMouseRadiusOffset + tt * Lt) / ht > Rt && (tt = ((pt.radius - Rt) * ht - this._zoomToMouseRadiusOffset) / Lt)
          }
          const Rt = tt / ht / pt.radius,
            At = this._getPosition(),
            Ut = bt.n.ar[6];
          At.subtractToRef(pt.target, Ut), Ut.scaleInPlace(Rt), Ut.scaleInPlace(ht), Ut.scaleInPlace(Lt), this._inertialPanning.addInPlace(Ut), this._zoomToMouseRadiusOffset += tt * Lt
        }
        _zeroIfClose(tt) {
          Math.abs(tt.x) < Tt.d && (tt.x = 0), Math.abs(tt.y) < Tt.d && (tt.y = 0), Math.abs(tt.z) < Tt.d && (tt.z = 0)
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecision" in tt,
            get: tt => tt.wheelPrecision,
            set: (tt, pt) => {
              tt.wheelPrecision = pt
            }
          },
          metadata: bt
        }, Gt, et), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: tt => "zoomToMouseLocation" in tt,
            get: tt => tt.zoomToMouseLocation,
            set: (tt, pt) => {
              tt.zoomToMouseLocation = pt
            }
          },
          metadata: bt
        }, mt, Ot), (0, Lt.h)(null, null, At, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelDeltaPercentage" in tt,
            get: tt => tt.wheelDeltaPercentage,
            set: (tt, pt) => {
              tt.wheelDeltaPercentage = pt
            }
          },
          metadata: bt
        }, rt, ft), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        })
      })(), tt
    })();
    It.e.ArcRotateCameraMouseWheelInput = Xt;
    var st, dt, Wt = ht(44716);
    class ut extends It.g {
      constructor(tt) {
        super(tt)
      }
      addMouseWheel() {
        return this.add(new Xt), this
      }
      addPointers() {
        return this.add(new Dt), this
      }
      addKeyboard() {
        return this.add(new Ct), this
      }
    }(st = ut.prototype).addVRDeviceOrientation ?? (st.addVRDeviceOrientation = (0, Wt.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (dt = ut.prototype).addGamepad ?? (dt.addGamepad = (0, Wt.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var Pt = ht(41278),
      gt = ht(45057),
      Ft = ht(45063);
    class nt extends gt.e {
      constructor(tt, pt, ht) {
        super(tt, pt, ht), this.input = new Ft.e({
          pan: (tt, pt) => {
            this.panAccumulatedPixels.x += tt, this.panAccumulatedPixels.y += pt
          },
          rotate: (tt, pt) => {
            this.rotationAccumulatedPixels.x += tt, this.rotationAccumulatedPixels.y += pt
          },
          zoom: tt => {
            this.zoomAccumulatedPixels += tt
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

    function vt(tt, pt) {
      return isNaN(tt) ? pt : tt
    }
    let Zt = (() => {
        var tt;
        let pt, ht, Gt, kt, mt, rt, ft, It, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, Pt, gt, Ft, Zt, yt, Nt, wt, xt, Ht, Vt = ot.i,
          ct = [],
          zt = [],
          Et = [],
          St = [],
          Jt = [],
          tp = [],
          pp = [],
          hp = [],
          Lp = [],
          Rp = [],
          Ap = [],
          bp = [],
          Up = [],
          Gp = [],
          ep = [],
          kp = [],
          mp = [],
          Tp = [],
          Op = [],
          rp = [],
          fp = [],
          Kp = [],
          ip = [],
          qp = [],
          op = [],
          Ip = [],
          Qp = [],
          Yp = [],
          Bp = [],
          Dp = [],
          Mp = [],
          Cp = [],
          jp = [],
          lp = [],
          Xp = [],
          sp = [],
          dp = [],
          Wp = [],
          Pp = [],
          gp = [],
          Fp = [],
          np = [],
          vp = [],
          Zp = [],
          yp = [],
          Np = [],
          wp = [];
        return tt = class extends Vt {
          get target() {
            return this.gm
          }
          set target(tt) {
            this.setTarget(tt)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(tt) {
            tt && this.setTarget(tt)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(tt) {
            this.setPosition(tt)
          }
          set upVector(tt) {
            this._upToYMatrix || (this._yToUpMatrix = new bt.c, this._upToYMatrix = new bt.c, this._upVector = bt.s.Zero()), tt.normalize(), this._upVector.Jw(tt), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            bt.c.RotationAlignToRef(bt.s.UpReadOnly, this._upVector, this._yToUpMatrix), bt.c.RotationAlignToRef(this._upVector, bt.s.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const tt = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialAlphaOffset(tt) {
            this._inertialAlphaOffset = tt, 0 === tt && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const tt = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialBetaOffset(tt) {
            this._inertialBetaOffset = tt, 0 === tt && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const tt = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(tt) < this._rotationEpsilon ? 0 : tt
          }
          set inertialRadiusOffset(tt) {
            this._inertialRadiusOffset = tt, 0 === tt && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(tt) {
            this._panningInertia = tt, this.movement && (this.movement.panInertia = tt)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(tt) {
            this._inertia = tt, this.movement && (this.movement.rotationInertia = tt, this.movement.zoomInertia = tt)
          }
          get angularSensibilityX() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.angularSensibilityX : 0
          }
          set angularSensibilityX(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.angularSensibilityX = tt)
          }
          get angularSensibilityY() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.angularSensibilityY : 0
          }
          set angularSensibilityY(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.angularSensibilityY = tt)
          }
          get pinchPrecision() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.pinchPrecision : 0
          }
          set pinchPrecision(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.pinchPrecision = tt)
          }
          get pinchDeltaPercentage() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.pinchDeltaPercentage = tt)
          }
          get useNaturalPinchZoom() {
            const tt = this.inputs.attached.pointers;
            return !!tt && tt.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.useNaturalPinchZoom = tt)
          }
          get panningSensibility() {
            const tt = this.inputs.attached.pointers;
            return tt ? tt.panningSensibility : 0
          }
          set panningSensibility(tt) {
            const pt = this.inputs.attached.pointers;
            pt && (pt.panningSensibility = tt)
          }
          get keysUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUp : []
          }
          set keysUp(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysUp = tt)
          }
          get keysDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDown : []
          }
          set keysDown(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysDown = tt)
          }
          get keysLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysLeft : []
          }
          set keysLeft(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysLeft = tt)
          }
          get keysRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRight : []
          }
          set keysRight(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRight = tt)
          }
          get wheelPrecision() {
            const tt = this.inputs.attached.mousewheel;
            return tt ? tt.wheelPrecision : 0
          }
          set wheelPrecision(tt) {
            const pt = this.inputs.attached.mousewheel;
            pt && (pt.wheelPrecision = tt)
          }
          get zoomToMouseLocation() {
            const tt = this.inputs.attached.mousewheel;
            return !!tt && tt.zoomToMouseLocation
          }
          set zoomToMouseLocation(tt) {
            const pt = this.inputs.attached.mousewheel;
            pt && (pt.zoomToMouseLocation = tt)
          }
          get wheelDeltaPercentage() {
            const tt = this.inputs.attached.mousewheel;
            return tt ? tt.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(tt) {
            const pt = this.inputs.attached.mousewheel;
            pt && (pt.wheelDeltaPercentage = tt)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(tt) {
            this._useCtrlForPanningInternal = tt;
            const pt = this.movement.input,
              ht = pt.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !tt && ht ? pt.inputMap.splice(pt.inputMap.indexOf(ht), 1) : tt && !ht && pt.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Lt = pt.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !tt && Lt ? pt.inputMap.splice(pt.inputMap.indexOf(Lt), 1) : tt && !Lt && pt.addEntry({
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
          set _panningMouseButton(tt) {
            this._panningMouseButtonInternal = tt;
            const pt = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            pt && (pt.button = tt)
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
          set useBouncingBehavior(tt) {
            tt !== this.useBouncingBehavior && (tt ? (this._bouncingBehavior = new Kt, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(tt) {
            tt !== this.useFramingBehavior && (tt ? (this._framingBehavior = new it, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(tt) {
            tt !== this.useAutoRotationBehavior && (tt ? (this._autoRotationBehavior = new Ot, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(tt, pt, ht, Rt, Ut, Gt) {
            var et;
            let kt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(tt, bt.s.Zero(), Gt, kt), et = this, this.alpha = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, void 0)), this.beta = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, void 0)), this.radius = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, void 0)), this.gm = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, void 0)), this._targetHost = ((0, Lt.l)(this, Ap), (0, Lt.l)(this, bp, void 0)), this._upToYMatrix = (0, Lt.l)(this, Up), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Lt.l)(this, Gp, null), this.upperAlphaLimit = ((0, Lt.l)(this, ep), (0, Lt.l)(this, kp, null)), this.lowerBetaLimit = ((0, Lt.l)(this, mp), (0, Lt.l)(this, Tp, .01)), this.upperBetaLimit = ((0, Lt.l)(this, Op), (0, Lt.l)(this, rp, Math.PI - .01)), this.lowerRadiusLimit = ((0, Lt.l)(this, fp), (0, Lt.l)(this, Kp, null)), this.upperRadiusLimit = ((0, Lt.l)(this, ip), (0, Lt.l)(this, qp, null)), this.lowerTargetYLimit = ((0, Lt.l)(this, op), (0, Lt.l)(this, Ip, -1 / 0)), this.inertialPanningX = ((0, Lt.l)(this, Qp), (0, Lt.l)(this, Yp, 0)), this.inertialPanningY = ((0, Lt.l)(this, Bp), (0, Lt.l)(this, Dp, 0)), this.pinchToPanMaxDistance = ((0, Lt.l)(this, Mp), (0, Lt.l)(this, Cp, 20)), this.panningDistanceLimit = ((0, Lt.l)(this, jp), (0, Lt.l)(this, lp, null)), this.panningOriginTarget = ((0, Lt.l)(this, Xp), (0, Lt.l)(this, sp, bt.s.Zero())), this._panningInertia = ((0, Lt.l)(this, dp), .9), this._inertia = .9, this.zoomOnFactor = (0, Lt.l)(this, Wp, 1), this.targetScreenOffset = ((0, Lt.l)(this, Pp), (0, Lt.l)(this, gp, bt.p.Zero())), this.allowUpsideDown = ((0, Lt.l)(this, Fp), (0, Lt.l)(this, np, !0)), this.useInputToRestoreState = ((0, Lt.l)(this, vp), (0, Lt.l)(this, Zp, !0)), this.restoreStateInterpolationFactor = ((0, Lt.l)(this, yp), (0, Lt.l)(this, Np, 0)), this._currentInterpolationFactor = ((0, Lt.l)(this, wp), 0), this._viewMatrix = new bt.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new bt.s(1, 1, 0), this._transformedDirection = new bt.s, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new At.c, this.checkCollisions = !1, this.collisionRadius = new bt.s(.5, .5, .5), this._previousPosition = bt.s.Zero(), this._collisionVelocity = bt.s.Zero(), this._newPosition = bt.s.Zero(), this._computationVector = bt.s.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new bt.s(NaN, NaN, NaN), this._goalTargetScreenOffset = new bt.p(NaN, NaN), this._onCollisionPositionChange = function(tt, pt) {
              let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ht ? (et.setPosition(pt), et.NT && et.NT(ht)) : et._previousPosition.Jw(et._position);
              const Lt = Math.cos(et.alpha),
                Rt = Math.sin(et.alpha),
                At = Math.cos(et.beta);
              let bt = Math.sin(et.beta);
              0 === bt && (bt = 1e-4);
              const Ut = et._getTargetPosition();
              et._computationVector.MLt(et.radius * Lt * bt, et.radius * At, et.radius * Rt * bt), Ut.addToRef(et._computationVector, et._newPosition), et._position.Jw(et._newPosition);
              let Gt = et.upVector;
              et.allowUpsideDown && et.beta < 0 && (Gt = Gt.clone(), Gt = Gt.Of()), et._computeViewMatrix(et._position, Ut, Gt), et._viewMatrix.addAtIndex(12, et.targetScreenOffset.x), et._viewMatrix.addAtIndex(13, et.targetScreenOffset.y), et._collisionTriggered = !1
            }, this.gm = bt.s.Zero(), Ut && this.setTarget(Ut), this.alpha = pt, this.beta = ht, this.radius = Rt, this.getViewMatrix(), this.inputs = new ut(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new nt(this.bJ(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.gm = new bt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = bt.p.Zero()
          }
          _updateCache(tt) {
            tt || super._updateCache(), this._cache.gm.Jw(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Jw(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const tt = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? tt.addToRef(this._targetBoundingCenter, this.gm) : this.gm.Jw(tt)
            }
            const tt = this._getLockedTargetPosition();
            return tt || this.gm
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Tt.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              At = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != At ? this._currentInterpolationFactor = At : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = vt(tt, this._goalAlpha), this._goalBeta = vt(pt, this._goalBeta), this._goalRadius = vt(ht, this._goalRadius), this._goalTarget.set(vt(Lt.x, this._goalTarget.x), vt(Lt.y, this._goalTarget.y), vt(Lt.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(vt(Rt.x, this._goalTargetScreenOffset.x), vt(Rt.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Ut.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Ut.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Ut.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Ut.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.gm.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(tt, pt) {
            let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Rt = arguments;
            pt = Qt.j.BackCompatCameraNoPreventDefault(Rt), this._useCtrlForPanning = ht, this._panningMouseButton = Lt, "boolean" === typeof Rt[0] && (Rt.length > 1 && (this._useCtrlForPanning = Rt[1]), Rt.length > 2 && (this._panningMouseButton = Rt[2])), this.inputs.attachElement(pt), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(tt, pt, ht) {
            const Lt = this.invertRotation ? -1 : 1;
            let Rt = tt * this._calculateHandednessMultiplier();
            this.beta < 0 && (Rt *= -1), this.alpha += Rt * Lt, this.beta += pt * Lt, this.radius -= ht
          }
          _applyPanDelta(tt, pt) {
            const ht = bt.n.ar[0].MLt(tt, pt, pt);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), ht.multiplyInPlace(this.panningAxis), bt.s.TransformNormalToRef(ht, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const tt = this.upVector,
                pt = bt.s.CrossToRef(this._transformedDirection, tt, this._transformedDirection);
              bt.s.CrossToRef(tt, pt, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.gm);
                bt.s.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.gm.Jw(this._transformedDirection)
              } else {
                if (this.parent) {
                  const tt = bt.n.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(tt), tt.transposeToRef(tt), bt.s.TransformCoordinatesToRef(this._transformedDirection, tt, this._transformedDirection)
                }
                this.gm.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let tt = !1;
            this.movement.computeCurrentFrameDeltas();
            const pt = this.movement.rotationDeltaCurrentFrame,
              ht = this.movement.zoomDeltaCurrentFrame,
              Lt = this.movement.panDeltaCurrentFrame;
            if (0 === pt.x && 0 === pt.y && 0 === ht && 0 === Lt.x && 0 === Lt.y || (tt = !0, 0 === pt.x && 0 === pt.y && 0 === ht || this._applyRotationAndZoomDelta(pt.x, pt.y, ht), 0 === Lt.x && 0 === Lt.y || this._applyPanDelta(Lt.x, Lt.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), tt = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const pt = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < pt && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < pt && (this.inertialPanningY = 0), tt = !0
            }
            if (tt) this.stopInterpolation();
            else if (this._isInterpolating) {
              let tt = !1;
              const pt = this._scene.Vr().getDeltaTime() / 1e3,
                ht = 1 - Math.pow(2, -pt / this._currentInterpolationFactor),
                Lt = vt(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const pt = bt.n.ar[0].set(vt(this._goalTarget.x, this.gm.x), vt(this._goalTarget.y, this.gm.y), vt(this._goalTarget.z, this.gm.z));
                bt.s.LerpToRef(this.target, pt, ht, this.gm), 10 * bt.s.Distance(this.target, pt) / Lt < Tt.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Jw(pt), this.setTarget(this.target, !1, !0, !0)) : tt = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const pt = bt.g.RotationAlphaBetaGammaToRef(vt(this._goalAlpha, this.alpha), vt(this._goalBeta, this.beta), 0, bt.n.Quaternion[0]),
                  Lt = bt.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, bt.n.Quaternion[1]),
                  Rt = bt.g.SlerpToRef(Lt, pt, ht, bt.n.Quaternion[2]);
                Rt.normalize();
                const At = Rt.toAlphaBetaGammaToRef(bt.n.ar[0]);
                if (this.alpha = At.x, this.beta = At.y, Rt.isApprox(pt, Tt.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const tt = pt.toAlphaBetaGammaToRef(bt.n.ar[0]);
                  this.alpha = tt.x, this.beta = tt.y
                } else tt = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Lt - this.radius) * ht, Math.abs(Lt / this.radius - 1) < Tt.d ? (this._goalRadius = NaN, this.radius = Lt) : tt = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const pt = bt.n.Vector2[0].set(vt(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), vt(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                bt.p.LerpToRef(this.targetScreenOffset, pt, ht, this.targetScreenOffset), bt.p.Distance(this.targetScreenOffset, pt) < Tt.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Jw(pt)) : tt = !0
              }
              this._isInterpolating = tt
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bt.s.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const tt = this.alpha;
            var pt, ht;
            this.alpha = function(tt) {
              let pt = Math.PI / 2;
              return 0 === tt.x && 0 === tt.z || (pt = Math.acos(tt.x / Math.sqrt(Math.pow(tt.x, 2) + Math.pow(tt.z, 2)))), tt.z < 0 && (pt = 2 * Math.PI - pt), pt
            }(this._computationVector), this.beta = (pt = this._computationVector.y, ht = this.radius, Math.acos(pt / ht));
            const Lt = Math.round((tt - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Lt * Math.PI, this._checkLimits()
          }
          setPosition(tt) {
            this._position.equals(tt) || (this._position.Jw(tt), this.rebuildAnglesAndRadius())
          }
          setTarget(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Lt = this.overrideCloneAlphaBetaRadius ?? Lt, tt.computeWorldMatrix) pt && tt.I6 ? this._targetBoundingCenter = tt.I6().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, tt.computeWorldMatrix(), this._targetHost = tt, this.gm = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const pt = tt,
                Lt = this._getTargetPosition();
              if (Lt && !ht && Lt.equals(pt)) return;
              this._targetHost = null, this.gm = pt, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Lt || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const tt = Math.cos(this.alpha),
              pt = Math.sin(this.alpha),
              ht = Math.cos(this.beta);
            let Lt = Math.sin(this.beta);
            0 === Lt && (Lt = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Rt = this._getTargetPosition();
            if (this._computationVector.MLt(this.radius * tt * Lt, this.radius * ht, this.radius * pt * Lt), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || bt.s.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Rt.addToRef(this._computationVector, this._newPosition), this.bJ().collisionsEnabled && this.checkCollisions) {
              const tt = this.bJ().collisionCoordinator;
              this._collider || (this._collider = tt.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, tt.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Jw(this._newPosition);
              let tt = this.upVector;
              this.allowUpsideDown && Lt < 0 && (tt = tt.Of()), this._computeViewMatrix(this._position, Rt, tt), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Jw(Rt), this._viewMatrix
          }
          zoomOn(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            tt = tt || this.bJ().meshes;
            const ht = et.b.MinMax(tt);
            let Lt = this._calculateLowerRadiusFromModelBoundingSphere(ht.min, ht.max);
            if (Lt = Math.max(Math.min(Lt, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Lt * this.zoomOnFactor, this.mode === qt.c.ORTHOGRAPHIC_CAMERA) {
              const tt = this.bJ().Vr().getAspectRatio(this),
                pt = Lt * this.zoomOnFactor / 2;
              this.orthoLeft = -pt * tt, this.orthoRight = pt * tt, this.orthoBottom = -pt, this.orthoTop = pt
            }
            this.focusOn({
              min: ht.min,
              max: ht.max,
              LO: Lt
            }, pt)
          }
          focusOn(tt) {
            let pt, ht, Lt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === tt.min) {
              const Lt = tt || this.bJ().meshes;
              pt = et.b.MinMax(Lt), ht = bt.s.Distance(pt.min, pt.max)
            } else {
              pt = tt, ht = tt.LO
            }
            this.gm = et.b.Center(pt), Lt || (this.maxZ = 2 * ht)
          }
          createRigCamera(pt, ht) {
            let Lt = 0;
            switch (this.cameraRigMode) {
              case qt.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qt.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qt.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qt.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qt.c.RIG_MODE_VR:
                Lt = this._cameraRigParams.stereoHalfAngle * (0 === ht ? 1 : -1);
                break;
              case qt.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Lt = this._cameraRigParams.stereoHalfAngle * (0 === ht ? -1 : 1)
            }
            const Rt = new tt(pt, this.alpha + Lt, this.beta, this.radius, this.gm, this.bJ());
            return Rt._cameraRigParams = {}, Rt.isRigCamera = !0, Rt.rigParent = this, Rt.upVector = this.upVector, Rt.mode = this.mode, Rt.orthoLeft = this.orthoLeft, Rt.orthoRight = this.orthoRight, Rt.orthoBottom = this.orthoBottom, Rt.orthoTop = this.orthoTop, Rt
          }
          _updateRigCameras() {
            const tt = this._rigCameras[0],
              pt = this._rigCameras[1];
            switch (tt.beta = pt.beta = this.beta, this.cameraRigMode) {
              case qt.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qt.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qt.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qt.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qt.c.RIG_MODE_VR:
                tt.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, pt.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case qt.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                tt.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, pt.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Lt = bt.s.Distance(tt, pt),
              Rt = this.bJ().Vr().getAspectRatio(this),
              At = Math.tan(this.fov / 2),
              Ut = At * Rt,
              Gt = .5 * Lt * ht,
              et = Gt * Math.sqrt(1 + 1 / (Ut * Ut)),
              kt = Gt * Math.sqrt(1 + 1 / (At * At));
            return Math.max(et, kt)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], Gt = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.H)("target")], rt = [(0, Rt.u)("targetHost")], ft = [(0, Rt.I)()], It = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], st = [(0, Rt.I)()], dt = [(0, Rt.I)()], Wt = [(0, Rt.I)()], Pt = [(0, Rt.I)()], gt = [(0, Rt.H)()], Ft = [(0, Rt.I)()], Zt = [(0, Rt.I)()], yt = [(0, Rt.I)()], Nt = [(0, Rt.D)()], wt = [(0, Rt.I)()], xt = [(0, Rt.I)()], Ht = [(0, Rt.I)()], (0, Lt.h)(tt, null, ft, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialAlphaOffset" in tt,
              get: tt => tt.inertialAlphaOffset
            },
            metadata: At
          }, null, ct), (0, Lt.h)(tt, null, It, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialBetaOffset" in tt,
              get: tt => tt.inertialBetaOffset
            },
            metadata: At
          }, null, ct), (0, Lt.h)(tt, null, Yt, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialRadiusOffset" in tt,
              get: tt => tt.inertialRadiusOffset
            },
            metadata: At
          }, null, ct), (0, Lt.h)(tt, null, Ft, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningInertia" in tt,
              get: tt => tt.panningInertia
            },
            metadata: At
          }, null, ct), (0, Lt.h)(tt, null, Zt, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: tt => "zoomToMouseLocation" in tt,
              get: tt => tt.zoomToMouseLocation
            },
            metadata: At
          }, null, ct), (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "alpha" in tt,
              get: tt => tt.alpha,
              set: (tt, pt) => {
                tt.alpha = pt
              }
            },
            metadata: At
          }, zt, Et), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: tt => "beta" in tt,
              get: tt => tt.beta,
              set: (tt, pt) => {
                tt.beta = pt
              }
            },
            metadata: At
          }, St, Jt), (0, Lt.h)(null, null, Gt, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: tt => "radius" in tt,
              get: tt => tt.radius,
              set: (tt, pt) => {
                tt.radius = pt
              }
            },
            metadata: At
          }, tp, pp), (0, Lt.h)(null, null, kt, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: tt => "overrideCloneAlphaBetaRadius" in tt,
              get: tt => tt.overrideCloneAlphaBetaRadius,
              set: (tt, pt) => {
                tt.overrideCloneAlphaBetaRadius = pt
              }
            },
            metadata: At
          }, hp, Lp), (0, Lt.h)(null, null, mt, {
            kind: "field",
            name: "gm",
            static: !1,
            private: !1,
            access: {
              has: tt => "gm" in tt,
              get: tt => tt.gm,
              set: (tt, pt) => {
                tt.gm = pt
              }
            },
            metadata: At
          }, Rp, Ap), (0, Lt.h)(null, null, rt, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: tt => "_targetHost" in tt,
              get: tt => tt._targetHost,
              set: (tt, pt) => {
                tt._targetHost = pt
              }
            },
            metadata: At
          }, bp, Up), (0, Lt.h)(null, null, Bt, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerAlphaLimit" in tt,
              get: tt => tt.lowerAlphaLimit,
              set: (tt, pt) => {
                tt.lowerAlphaLimit = pt
              }
            },
            metadata: At
          }, Gp, ep), (0, Lt.h)(null, null, Dt, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperAlphaLimit" in tt,
              get: tt => tt.upperAlphaLimit,
              set: (tt, pt) => {
                tt.upperAlphaLimit = pt
              }
            },
            metadata: At
          }, kp, mp), (0, Lt.h)(null, null, Mt, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerBetaLimit" in tt,
              get: tt => tt.lowerBetaLimit,
              set: (tt, pt) => {
                tt.lowerBetaLimit = pt
              }
            },
            metadata: At
          }, Tp, Op), (0, Lt.h)(null, null, Ct, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperBetaLimit" in tt,
              get: tt => tt.upperBetaLimit,
              set: (tt, pt) => {
                tt.upperBetaLimit = pt
              }
            },
            metadata: At
          }, rp, fp), (0, Lt.h)(null, null, jt, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerRadiusLimit" in tt,
              get: tt => tt.lowerRadiusLimit,
              set: (tt, pt) => {
                tt.lowerRadiusLimit = pt
              }
            },
            metadata: At
          }, Kp, ip), (0, Lt.h)(null, null, lt, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "upperRadiusLimit" in tt,
              get: tt => tt.upperRadiusLimit,
              set: (tt, pt) => {
                tt.upperRadiusLimit = pt
              }
            },
            metadata: At
          }, qp, op), (0, Lt.h)(null, null, Xt, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "lowerTargetYLimit" in tt,
              get: tt => tt.lowerTargetYLimit,
              set: (tt, pt) => {
                tt.lowerTargetYLimit = pt
              }
            },
            metadata: At
          }, Ip, Qp), (0, Lt.h)(null, null, st, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialPanningX" in tt,
              get: tt => tt.inertialPanningX,
              set: (tt, pt) => {
                tt.inertialPanningX = pt
              }
            },
            metadata: At
          }, Yp, Bp), (0, Lt.h)(null, null, dt, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: tt => "inertialPanningY" in tt,
              get: tt => tt.inertialPanningY,
              set: (tt, pt) => {
                tt.inertialPanningY = pt
              }
            },
            metadata: At
          }, Dp, Mp), (0, Lt.h)(null, null, Wt, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: tt => "pinchToPanMaxDistance" in tt,
              get: tt => tt.pinchToPanMaxDistance,
              set: (tt, pt) => {
                tt.pinchToPanMaxDistance = pt
              }
            },
            metadata: At
          }, Cp, jp), (0, Lt.h)(null, null, Pt, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningDistanceLimit" in tt,
              get: tt => tt.panningDistanceLimit,
              set: (tt, pt) => {
                tt.panningDistanceLimit = pt
              }
            },
            metadata: At
          }, lp, Xp), (0, Lt.h)(null, null, gt, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: tt => "panningOriginTarget" in tt,
              get: tt => tt.panningOriginTarget,
              set: (tt, pt) => {
                tt.panningOriginTarget = pt
              }
            },
            metadata: At
          }, sp, dp), (0, Lt.h)(null, null, yt, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: tt => "zoomOnFactor" in tt,
              get: tt => tt.zoomOnFactor,
              set: (tt, pt) => {
                tt.zoomOnFactor = pt
              }
            },
            metadata: At
          }, Wp, Pp), (0, Lt.h)(null, null, Nt, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "targetScreenOffset" in tt,
              get: tt => tt.targetScreenOffset,
              set: (tt, pt) => {
                tt.targetScreenOffset = pt
              }
            },
            metadata: At
          }, gp, Fp), (0, Lt.h)(null, null, wt, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: tt => "allowUpsideDown" in tt,
              get: tt => tt.allowUpsideDown,
              set: (tt, pt) => {
                tt.allowUpsideDown = pt
              }
            },
            metadata: At
          }, np, vp), (0, Lt.h)(null, null, xt, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: tt => "useInputToRestoreState" in tt,
              get: tt => tt.useInputToRestoreState,
              set: (tt, pt) => {
                tt.useInputToRestoreState = pt
              }
            },
            metadata: At
          }, Zp, yp), (0, Lt.h)(null, null, Ht, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: tt => "restoreStateInterpolationFactor" in tt,
              get: tt => tt.restoreStateInterpolationFactor,
              set: (tt, pt) => {
                tt.restoreStateInterpolationFactor = pt
              }
            },
            metadata: At
          }, Np, wp), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      yt = !1;
    yt || (yt = !0, Gt.c.AddNodeConstructor("ArcRotateCamera", ((tt, pt) => () => new Zt(tt, 0, 0, 1, bt.s.Zero(), pt))), (0, Pt.e)("BABYLON.ArcRotateCamera", Zt))
  },
  45076: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.b
    });
    var Lt = ht(45082);
    (0, Lt.c)()
  },
  45082: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => Tt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(41329),
      Ut = ht(45084),
      Gt = ht(45047),
      et = ht(41278);
    let kt = (() => {
        var tt;
        let pt, ht, Gt = Ut.d,
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        return tt = class extends Gt {
          constructor(tt, pt, ht, Rt) {
            super(tt, ht, Rt), this.groundColor = (0, Lt.l)(this, et, new bt.c(0, 0, 0)), this.direction = ((0, Lt.l)(this, kt), (0, Lt.l)(this, mt, void 0)), (0, Lt.l)(this, Tt), this.direction = pt || At.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = At.s.Normalize(tt.subtract(At.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ht.x, ht.y, ht.z, 0, pt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), pt), this
          }
          transferToNodeMaterialEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return tt.setFloat3(pt, ht.x, ht.y, ht.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = At.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ut.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, pt) {
            tt["HEMILIGHT" + pt] = !0
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.m)()], ht = [(0, Rt.H)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, pt) => {
                tt.groundColor = pt
              }
            },
            metadata: At
          }, et, kt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: tt => "direction" in tt,
              get: tt => tt.direction,
              set: (tt, pt) => {
                tt.direction = pt
              }
            },
            metadata: At
          }, mt, Tt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      mt = !1;

    function Tt() {
      mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);