export const id = 328;
export const ids = [328];
export const modules = {
  45190: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Cb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40655),
      Sb = Qb(40628),
      rb = Qb(40659),
      fb = Qb(44415),
      mb = Qb(44600),
      Ab = Qb(44382),
      Fb = Qb(44091),
      wb = Qb(40630);
    class Xb {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(bb) {
        this._zoomStopsAnimation = bb
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(bb) {
        this._idleRotationSpeed = bb
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(bb) {
        this._idleRotationWaitTime = bb
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(bb) {
        this._idleRotationSpinupTime = bb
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
      attach(bb) {
        this._attachedCamera = bb;
        const Lb = this._attachedCamera.N_();
        this._onPrePointerObservableObserver = Lb.onPrePointerObservable.add((bb => {
          bb.type !== Ab.c.POINTERDOWN ? bb.type === Ab.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = bb.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const bb = Fb.b.Now;
          let Lb = 0;
          null != this._lastFrameTime && (Lb = bb - this._lastFrameTime), this._lastFrameTime = bb, this._applyUserInteraction();
          const Qb = bb - this._lastInteractionTime - this._idleRotationWaitTime,
            Yb = Math.max(Math.min(Qb / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Yb, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Lb / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const bb = this._attachedCamera.N_();
        this._onPrePointerObservableObserver && bb.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(bb) {
        this._lastInteractionTime = bb ?? Fb.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < wb.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let bb = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (bb = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? bb : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Fb.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Qb(45192);
    class Gb {
      constructor() {
        this._easingMode = Gb.EASINGMODE_EASEIN
      }
      setEasingMode(bb) {
        const Lb = Math.min(Math.max(bb, 0), 2);
        this._easingMode = Lb
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(bb) {
        throw new Error("You must implement this method")
      }
      ease(bb) {
        switch (this._easingMode) {
          case Gb.EASINGMODE_EASEIN:
            return this.easeInCore(bb);
          case Gb.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - bb)
        }
        return bb >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - bb))) + .5 : .5 * this.easeInCore(2 * bb)
      }
    }
    Gb.EASINGMODE_EASEIN = 0, Gb.EASINGMODE_EASEOUT = 1, Gb.EASINGMODE_EASEINOUT = 2;
    var Tb = Qb(45199);
    class kb {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(bb) {
        if (this._autoTransitionRange === bb) return;
        this._autoTransitionRange = bb;
        const Lb = this._attachedCamera;
        Lb && (bb ? this._onMeshTargetChangedObserver = Lb.onMeshTargetChangedObservable.add((bb => {
          if (bb && (bb.computeWorldMatrix(!0), bb.W9)) {
            const Lb = bb.W9().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Lb, this.upperRadiusTransitionRange = .05 * Lb
          }
        })) : this._onMeshTargetChangedObserver && Lb.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(bb) {
        this._attachedCamera = bb, this._onAfterCheckInputsObserver = bb.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(bb) {
        return !!this._attachedCamera && (this._attachedCamera.radius === bb && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(bb) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (kb.EasingFunction.setEasingMode(kb.EasingMode), this._radiusBounceTransition = Tb.d.CreateAnimation("radius", Tb.d.ANIMATIONTYPE_FLOAT, 60, kb.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Lb = Tb.d.TransitionTo("radius", this._attachedCamera.radius + bb, this._attachedCamera, this._attachedCamera.N_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Lb && this._animatables.push(Lb)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    kb.EasingFunction = new class extends Gb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = bb
      }
      easeInCore(bb) {
        const Lb = Math.max(0, this.amplitude);
        return Math.pow(bb, 3) - bb * Lb * Math.sin(3.141592653589793 * bb)
      }
    }(.3), kb.EasingMode = Gb.EASINGMODE_EASEOUT;
    class ib {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Hb.c, this._mode = ib.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(bb) {
        this._mode = bb
      }
      get mode() {
        return this._mode
      }
      set radiusScale(bb) {
        this._radiusScale = bb
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(bb) {
        this._positionScale = bb
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(bb) {
        this._defaultElevation = bb
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(bb) {
        this._elevationReturnTime = bb
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(bb) {
        this._elevationReturnWaitTime = bb
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(bb) {
        this._zoomStopsAnimation = bb
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(bb) {
        this._framingTime = bb
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(bb) {
        this._attachedCamera = bb;
        const Lb = this._attachedCamera.N_();
        ib.EasingFunction.setEasingMode(ib.EasingMode), this._onPrePointerObservableObserver = Lb.onPrePointerObservable.add((bb => {
          bb.type !== Ab.c.POINTERDOWN ? bb.type === Ab.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = bb.onMeshTargetChangedObservable.add((bb => {
          bb && bb.W9 && this.zoomOnMesh(bb, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = bb.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const bb = this._attachedCamera.N_();
        this._onPrePointerObservableObserver && bb.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        bb.computeWorldMatrix(!0);
        const Yb = bb.W9().boundingBox;
        this.zoomOnBoundingInfo(Yb.minimumWorld, Yb.maximumWorld, Lb, Qb)
      }
      zoomOnMeshHierarchy(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        bb.computeWorldMatrix(!0);
        const Yb = bb.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Yb.min, Yb.max, Lb, Qb)
      }
      zoomOnMeshesHierarchy(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Yb = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Vb = new Sb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Hb = 0; Hb < bb.length; Hb++) {
          const Lb = bb[Hb].getHierarchyBoundingVectors(!0);
          Sb.l.CheckExtends(Lb.min, Yb, Vb), Sb.l.CheckExtends(Lb.max, Yb, Vb)
        }
        this.zoomOnBoundingInfo(Yb, Vb, Lb, Qb)
      }
      zoomOnBoundingInfo(bb, Lb) {
        let Qb, Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Hb = bb.y,
          rb = Hb + (Lb.y - Hb) * this._positionScale,
          fb = Lb.subtract(bb).scale(.5);
        if (!isFinite(rb)) return !1;
        if (Yb) Qb = new Sb.l(0, rb, 0);
        else {
          const Lb = bb.add(fb);
          Qb = new Sb.l(Lb.x, rb, Lb.z)
        }
        this._vectorTransition || (this._vectorTransition = Tb.d.CreateAnimation("target", Tb.d.ANIMATIONTYPE_VECTOR3, 60, ib.EasingFunction)), this._betaIsAnimating = !0;
        let mb = Tb.d.TransitionTo("target", Qb, this._attachedCamera, this._attachedCamera.N_(), 60, this._vectorTransition, this._framingTime);
        mb && this._animatables.push(mb);
        let Ab = 0;
        if (this._mode === ib.FitFrustumSidesMode) {
          const Qb = this._calculateLowerRadiusFromModelBoundingSphere(bb, Lb);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = fb.length() + this._attachedCamera.minZ), Ab = Qb
        } else this._mode === ib.IgnoreBoundsSizeMode && (Ab = this._calculateLowerRadiusFromModelBoundingSphere(bb, Lb), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Qb = Lb.subtract(bb).length();
          this._attachedCamera.panningSensibility = 5e3 / Qb, this._attachedCamera.wheelPrecision = 100 / Ab
        }
        return this._radiusTransition || (this._radiusTransition = Tb.d.CreateAnimation("radius", Tb.d.ANIMATIONTYPE_FLOAT, 60, ib.EasingFunction)), mb = Tb.d.TransitionTo("radius", Ab, this._attachedCamera, this._attachedCamera.N_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Vb && Vb(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), mb && this._animatables.push(mb), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(bb, Lb) {
        const Qb = this._attachedCamera;
        if (!Qb) return 0;
        let Yb = Qb._calculateLowerRadiusFromModelBoundingSphere(bb, Lb, this._radiusScale);
        return Qb.lowerRadiusLimit && this._mode === ib.IgnoreBoundsSizeMode && (Yb = Yb < Qb.lowerRadiusLimit ? Qb.lowerRadiusLimit : Yb), Qb.upperRadiusLimit && (Yb = Yb > Qb.upperRadiusLimit ? Qb.upperRadiusLimit : Yb), Yb
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const bb = Fb.b.Now - this._lastInteractionTime,
          Lb = .5 * Math.PI - this._defaultElevation,
          Qb = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Qb && bb >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Tb.d.CreateAnimation("beta", Tb.d.ANIMATIONTYPE_FLOAT, 60, ib.EasingFunction));
          const bb = Tb.d.TransitionTo("beta", Lb, this._attachedCamera, this._attachedCamera.N_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          bb && this._animatables.push(bb)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Fb.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    ib.EasingFunction = new class extends Gb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = bb
      }
      easeInCore(bb) {
        return this.exponent <= 0 ? bb : (Math.exp(this.exponent * bb) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, ib.EasingMode = Gb.EASINGMODE_EASEINOUT, ib.IgnoreBoundsSizeMode = 0, ib.FitFrustumSidesMode = 1;
    var ab = Qb(44413),
      lb = Qb(44404),
      Nb = Qb(44437),
      sb = Qb(44290);
    let xb = (() => {
        var bb;
        let Lb, Qb = [],
          Hb = [];
        return bb = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Yb.l)(this, Qb, [0, 1, 2]), this._pointerInput = (0, Yb.l)(this, Hb)
          }
          attachControl(bb) {
            bb = sb.g.BackCompatCameraNoPreventDefault(arguments);
            const Lb = this.camera.MG(),
              Qb = Lb.getInputElement();
            let Yb = 0,
              Vb = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Hb => {
              const Sb = Hb.event,
                rb = "touch" === Sb.pointerType;
              if (Hb.type !== Ab.c.POINTERMOVE && -1 === this.buttons.indexOf(Sb.button)) return;
              const fb = Sb.target;
              if (this._altKey = Sb.altKey, this._ctrlKey = Sb.ctrlKey, this._metaKey = Sb.metaKey, this._shiftKey = Sb.shiftKey, this._buttonsPressed = Sb.buttons, Lb.isPointerLock) {
                const bb = Sb.movementX,
                  Lb = Sb.movementY;
                this.onTouch(null, bb, Lb), this._pointA = null, this._pointB = null
              } else {
                if (Hb.type !== Ab.c.POINTERDOWN && Hb.type !== Ab.c.POINTERDOUBLETAP && rb && this._pointA?.pointerId !== Sb.pointerId && this._pointB?.pointerId !== Sb.pointerId) return;
                if (Hb.type !== Ab.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !rb)
                  if (Hb.type === Ab.c.POINTERDOUBLETAP) this.onDoubleTap(Sb.pointerType, Sb);
                  else if (Hb.type !== Ab.c.POINTERUP || this._currentMousePointerIdDown !== Sb.pointerId && !rb) {
                  if (Hb.type === Ab.c.POINTERMOVE)
                    if (bb || Sb.preventDefault(), this._pointA && null === this._pointB) {
                      const bb = Sb.clientX - this._pointA.x,
                        Lb = Sb.clientY - this._pointA.y;
                      this._pointA.x = Sb.clientX, this._pointA.y = Sb.clientY, this.onTouch(this._pointA, bb, Lb)
                    } else if (this._pointA && this._pointB) {
                    const bb = this._pointA.pointerId === Sb.pointerId ? this._pointA : this._pointB;
                    bb.x = Sb.clientX, bb.y = Sb.clientY;
                    const Lb = this._pointA.x - this._pointB.x,
                      Qb = this._pointA.y - this._pointB.y,
                      rb = Lb * Lb + Qb * Qb,
                      fb = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Sb.pointerId,
                        type: Hb.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Yb, rb, Vb, fb), Vb = fb, Yb = rb
                  }
                } else {
                  try {
                    fb?.releasePointerCapture(Sb.pointerId)
                  } catch (mb) {}
                  rb || (this._pointB = null), Lb._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Sb.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Sb.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Yb || Vb) && (this.onMultiTouch(this._pointA, this._pointB, Yb, 0, Vb, null), Yb = 0, Vb = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Sb), bb || Sb.preventDefault()
                } else {
                  try {
                    fb?.setPointerCapture(Sb.pointerId)
                  } catch (mb) {}
                  if (null === this._pointA) this._pointA = {
                    x: Sb.clientX,
                    y: Sb.clientY,
                    pointerId: Sb.pointerId,
                    type: Sb.pointerType,
                    button: Sb.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Sb.clientX,
                      y: Sb.clientY,
                      pointerId: Sb.pointerId,
                      type: Sb.pointerType,
                      button: Sb.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || rb || (this._currentMousePointerIdDown = Sb.pointerId), this.onButtonDown(Sb), bb || (Sb.preventDefault(), Qb && Qb.focus())
                }
              }
            }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._pointerInput, Ab.c.POINTERDOWN | Ab.c.POINTERUP | Ab.c.POINTERMOVE | Ab.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Yb = 0, Vb = null, this.onLostFocus()
            }, this._contextMenuBind = bb => this.onContextMenu(bb), Qb && Qb.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Hb = this.camera.N_().MG().getHostWindow();
            Hb && sb.g.RegisterTopRootEvents(Hb, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const bb = this.camera.N_().MG().getHostWindow();
              bb && sb.g.UnregisterTopRootEvents(bb, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const bb = this.camera.N_().MG().getInputElement();
                bb && bb.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(bb, Lb) {}
          onTouch(bb, Lb, Qb) {}
          onMultiTouch(bb, Lb, Qb, Yb, Vb, Hb) {}
          onContextMenu(bb) {
            bb.preventDefault()
          }
          onButtonDown(bb) {}
          onButtonUp(bb) {}
          onLostFocus() {}
        }, (() => {
          const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: bb => "buttons" in bb,
              get: bb => bb.buttons,
              set: (bb, Lb) => {
                bb.buttons = Lb
              }
            },
            metadata: Sb
          }, Qb, Hb), Sb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Sb
          })
        })(), bb
      })(),
      zb = (() => {
        var bb;
        let Lb, Qb, Hb, Sb = xb,
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        return bb = class extends Sb {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Yb.l)(this, rb, !0), this.multiTouchPanning = ((0, Yb.l)(this, fb), (0, Yb.l)(this, mb, !0)), this.multiTouchPanAndZoom = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Fb, !0)), this._isPinching = ((0, Yb.l)(this, wb), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(bb, Lb) {}
          _computeMultiTouchPanning(bb, Lb) {}
          onMultiTouch(bb, Lb, Qb, Yb, Vb, Hb) {
            0 === Qb && null === Vb || 0 === Yb && null === Hb || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Qb, Yb), this._computeMultiTouchPanning(Vb, Hb)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Qb, Yb), this._isPinching = !0) : this._computeMultiTouchPanning(Vb, Hb)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Vb, Hb) : this.pinchZoom && this._computePinchZoom(Qb, Yb))
          }
          onButtonUp(bb) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: bb => "pinchZoom" in bb,
              get: bb => bb.pinchZoom,
              set: (bb, Lb) => {
                bb.pinchZoom = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: bb => "multiTouchPanning" in bb,
              get: bb => bb.multiTouchPanning,
              set: (bb, Lb) => {
                bb.multiTouchPanning = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, Yb.i)(null, null, Hb, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: bb => "multiTouchPanAndZoom" in bb,
              get: bb => bb.multiTouchPanAndZoom,
              set: (bb, Lb) => {
                bb.multiTouchPanAndZoom = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), Xb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          })
        })(), bb
      })(),
      Pb = (() => {
        var bb;
        let Lb, Qb, Hb, Sb, rb, fb, mb, Ab = zb,
          Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [],
          ib = [],
          ab = [],
          lb = [],
          Nb = [],
          sb = [],
          xb = [],
          Pb = [],
          gb = [];
        return bb = class extends Ab {
          constructor() {
            super(...arguments), this.buttons = (0, Yb.l)(this, Fb, [0, 1, 2]), this.angularSensibilityX = ((0, Yb.l)(this, wb), (0, Yb.l)(this, Xb, 1e3)), this.angularSensibilityY = ((0, Yb.l)(this, Gb), (0, Yb.l)(this, Tb, 1e3)), this.pinchPrecision = ((0, Yb.l)(this, kb), (0, Yb.l)(this, ib, 12)), this.pinchDeltaPercentage = ((0, Yb.l)(this, ab), (0, Yb.l)(this, lb, 0)), this.useNaturalPinchZoom = ((0, Yb.l)(this, Nb), (0, Yb.l)(this, sb, !1)), this.panningSensibility = ((0, Yb.l)(this, xb), (0, Yb.l)(this, Pb, 1e3)), this.pinchInwards = ((0, Yb.l)(this, gb), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(bb, Lb) {
            if (bb && Lb) {
              const Qb = Lb.x - bb.x,
                Yb = Lb.y - bb.y,
                Vb = this.camera.movement.input.getEntry("pointer", "pan"),
                Hb = Vb?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Hb && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Qb * Hb, this.camera.movement.panAccumulatedPixels.y += Yb * Hb)
            }
          }
          _computePinchZoom(Lb, Qb) {
            const Yb = this.camera.radius || bb.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Yb * Math.sqrt(Lb) / Math.sqrt(Qb);
            else if (this.pinchDeltaPercentage) {
              const bb = .001 * (Qb - Lb) * Yb * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += bb
            } else {
              const bb = (Qb - Lb) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += bb
            }
          }
          onTouch(bb, Lb, Qb) {
            const Yb = this._activeEntry ?? (this.camera.MG().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Yb)
              if ("pan" === Yb.interaction) {
                const bb = Yb.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== bb && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Lb * bb, this.camera.movement.panAccumulatedPixels.y += Qb * bb)
              } else if ("rotate" === Yb.interaction) {
              const bb = Yb.zLb ?? Yb.sensitivity ?? 1 / this.angularSensibilityX,
                Vb = Yb.PLb ?? Yb.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Lb * bb, this.camera.movement.rotationAccumulatedPixels.y += -Qb * Vb
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(bb, Lb, Qb, Yb, Vb, Hb) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Yb) - Math.sqrt(Qb)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(bb, Lb, Qb, Yb, Vb, Hb)
          }
          onButtonDown(bb) {
            this._pointerConditions.button = bb.button, this._pointerModifiers.ctrl = bb.ctrlKey, this._pointerModifiers.alt = bb.altKey, this._pointerModifiers.shift = bb.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(bb)
          }
          onButtonUp(bb) {
            this._activeEntry = null, super.onButtonUp(bb)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const zb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ab[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: bb => "buttons" in bb,
              get: bb => bb.buttons,
              set: (bb, Lb) => {
                bb.buttons = Lb
              }
            },
            metadata: zb
          }, Fb, wb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: bb => "angularSensibilityX" in bb,
              get: bb => bb.angularSensibilityX,
              set: (bb, Lb) => {
                bb.angularSensibilityX = Lb
              }
            },
            metadata: zb
          }, Xb, Gb), (0, Yb.i)(null, null, Hb, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: bb => "angularSensibilityY" in bb,
              get: bb => bb.angularSensibilityY,
              set: (bb, Lb) => {
                bb.angularSensibilityY = Lb
              }
            },
            metadata: zb
          }, Tb, kb), (0, Yb.i)(null, null, Sb, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: bb => "pinchPrecision" in bb,
              get: bb => bb.pinchPrecision,
              set: (bb, Lb) => {
                bb.pinchPrecision = Lb
              }
            },
            metadata: zb
          }, ib, ab), (0, Yb.i)(null, null, rb, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: bb => "pinchDeltaPercentage" in bb,
              get: bb => bb.pinchDeltaPercentage,
              set: (bb, Lb) => {
                bb.pinchDeltaPercentage = Lb
              }
            },
            metadata: zb
          }, lb, Nb), (0, Yb.i)(null, null, fb, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: bb => "useNaturalPinchZoom" in bb,
              get: bb => bb.useNaturalPinchZoom,
              set: (bb, Lb) => {
                bb.useNaturalPinchZoom = Lb
              }
            },
            metadata: zb
          }, sb, xb), (0, Yb.i)(null, null, mb, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: bb => "panningSensibility" in bb,
              get: bb => bb.panningSensibility,
              set: (bb, Lb) => {
                bb.panningSensibility = Lb
              }
            },
            metadata: zb
          }, Pb, gb), zb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zb
          })
        })(), bb.MinimumRadiusForPinch = .001, bb
      })();
    Nb.b.ArcRotateCameraPointersInput = Pb;
    var gb = Qb(44384);
    let Jb = (() => {
      var bb;
      let Lb, Qb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb = [],
        kb = [],
        ib = [],
        ab = [],
        lb = [],
        Nb = [],
        xb = [],
        zb = [],
        Pb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [];
      return bb = class {
        constructor() {
          this.camera = (0, Yb.l)(this, Tb), this.keysUp = (0, Yb.l)(this, kb, [38]), this.keysDown = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, [40])), this.keysLeft = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, [37])), this.keysRight = ((0, Yb.l)(this, xb), (0, Yb.l)(this, zb, [39])), this.keysReset = ((0, Yb.l)(this, Pb), (0, Yb.l)(this, Jb, [220])), this.keysZoomIn = ((0, Yb.l)(this, eb), (0, Yb.l)(this, Kb, [187, 107])), this.keysZoomOut = ((0, Yb.l)(this, pb), (0, Yb.l)(this, Mb, [189, 109])), this.panningSensibility = ((0, Yb.l)(this, ob), (0, Yb.l)(this, jb, 50)), this.zoomingSensibility = ((0, Yb.l)(this, Ib), (0, Yb.l)(this, Eb, 25)), this.angularSpeed = ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, .01)), this._useAltToZoom = ((0, Yb.l)(this, hb), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Sb.i, this._panDirection = new Sb.i
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(bb) {
          this._useAltToZoom = bb, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const bb = this.camera.movement.input,
            Lb = bb.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Lb ? bb.inputMap.splice(bb.inputMap.indexOf(Lb), 1) : this._useAltToZoom && !Lb && bb.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(bb) {
          bb = sb.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.N_(), this._engine = this._scene.MG(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lb => {
            const Qb = Lb.event;
            if (!Qb.metaKey)
              if (Lb.type === gb.b.KEYDOWN) {
                if (this._ctrlPressed = Qb.ctrlKey, this._altPressed = Qb.altKey, -1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysReset.indexOf(Qb.keyCode) || -1 !== this.keysZoomIn.indexOf(Qb.keyCode) || -1 !== this.keysZoomOut.indexOf(Qb.keyCode)) {
                  -1 === this._keys.indexOf(Qb.keyCode) && this._keys.push(Qb.keyCode), Qb.preventDefault && (bb || Qb.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysReset.indexOf(Qb.keyCode) || -1 !== this.keysZoomIn.indexOf(Qb.keyCode) || -1 !== this.keysZoomOut.indexOf(Qb.keyCode)) {
              const Lb = this._keys.indexOf(Qb.keyCode);
              Lb >= 0 && this._keys.splice(Lb, 1), Qb.preventDefault && (bb || Qb.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const bb = this.camera,
              Lb = bb.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Qb = this._rotateDirection.set(0, 0),
              Yb = this._panDirection.set(0, 0);
            let Vb = 0,
              Hb = 0;
            for (let Sb = 0; Sb < this._keys.length; Sb++) {
              const rb = this._keys[Sb];
              if (this._keyboardConditions.key = rb, -1 === this.keysReset.indexOf(rb)) {
                const bb = Lb.resolveInteraction("keyboard", this._keyboardConditions);
                if (bb)
                  if ("pan" === bb.interaction) Hb = Math.max(Hb, bb.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(rb) ? Yb.x -= 1 : -1 !== this.keysRight.indexOf(rb) ? Yb.x += 1 : -1 !== this.keysUp.indexOf(rb) ? Yb.y += 1 : -1 !== this.keysDown.indexOf(rb) && (Yb.y -= 1);
                  else if ("zoom" === bb.interaction) {
                  const Qb = bb.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(rb) || -1 !== this.keysZoomIn.indexOf(rb) ? Lb.handlers.zoom(Qb) : -1 === this.keysDown.indexOf(rb) && -1 === this.keysZoomOut.indexOf(rb) || Lb.handlers.zoom(-Qb)
                } else "rotate" === bb.interaction && (Vb = Math.max(Vb, bb.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(rb) ? Qb.x -= 1 : -1 !== this.keysRight.indexOf(rb) ? Qb.x += 1 : -1 !== this.keysUp.indexOf(rb) ? Qb.y -= 1 : -1 !== this.keysDown.indexOf(rb) && (Qb.y += 1))
              } - 1 !== this.keysReset.indexOf(rb) && bb.useInputToRestoreState && bb.restoreState()
            }
            0 === Qb.x && 0 === Qb.y || (Qb.normalize().scaleInPlace(Vb), Lb.handlers.rotate(Qb.x, Qb.y)), 0 === Yb.x && 0 === Yb.y || (Yb.normalize().scaleInPlace(Hb), Lb.handlers.pan(Yb.x, Yb.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Gb, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAltToZoom" in bb,
            get: bb => bb.useAltToZoom
          },
          metadata: Sb
        }, null, Tb), (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysUp" in bb,
            get: bb => bb.keysUp,
            set: (bb, Lb) => {
              bb.keysUp = Lb
            }
          },
          metadata: Sb
        }, kb, ib), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysDown" in bb,
            get: bb => bb.keysDown,
            set: (bb, Lb) => {
              bb.keysDown = Lb
            }
          },
          metadata: Sb
        }, ab, lb), (0, Yb.i)(null, null, Hb, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysLeft" in bb,
            get: bb => bb.keysLeft,
            set: (bb, Lb) => {
              bb.keysLeft = Lb
            }
          },
          metadata: Sb
        }, Nb, xb), (0, Yb.i)(null, null, rb, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRight" in bb,
            get: bb => bb.keysRight,
            set: (bb, Lb) => {
              bb.keysRight = Lb
            }
          },
          metadata: Sb
        }, zb, Pb), (0, Yb.i)(null, null, fb, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysReset" in bb,
            get: bb => bb.keysReset,
            set: (bb, Lb) => {
              bb.keysReset = Lb
            }
          },
          metadata: Sb
        }, Jb, eb), (0, Yb.i)(null, null, mb, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysZoomIn" in bb,
            get: bb => bb.keysZoomIn,
            set: (bb, Lb) => {
              bb.keysZoomIn = Lb
            }
          },
          metadata: Sb
        }, Kb, pb), (0, Yb.i)(null, null, Ab, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysZoomOut" in bb,
            get: bb => bb.keysZoomOut,
            set: (bb, Lb) => {
              bb.keysZoomOut = Lb
            }
          },
          metadata: Sb
        }, Mb, ob), (0, Yb.i)(null, null, Fb, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: bb => "panningSensibility" in bb,
            get: bb => bb.panningSensibility,
            set: (bb, Lb) => {
              bb.panningSensibility = Lb
            }
          },
          metadata: Sb
        }, jb, Ib), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: bb => "zoomingSensibility" in bb,
            get: bb => bb.zoomingSensibility,
            set: (bb, Lb) => {
              bb.zoomingSensibility = Lb
            }
          },
          metadata: Sb
        }, Eb, Ob), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: bb => "angularSpeed" in bb,
            get: bb => bb.angularSpeed,
            set: (bb, Lb) => {
              bb.angularSpeed = Lb
            }
          },
          metadata: Sb
        }, Bb, hb), Sb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sb
        })
      })(), bb
    })();
    Nb.b.ArcRotateCameraKeyboardMoveInput = Jb;
    var eb = Qb(41349),
      Kb = Qb(44391);
    let pb = (() => {
      var bb;
      let Lb, Qb, Hb, fb = [],
        mb = [],
        Fb = [],
        Xb = [],
        Gb = [],
        Tb = [];
      return bb = class {
        constructor() {
          this.wheelPrecision = (0, Yb.l)(this, fb, 3), this.zoomToMouseLocation = ((0, Yb.l)(this, mb), (0, Yb.l)(this, Fb, !1)), this.wheelDeltaPercentage = ((0, Yb.l)(this, Xb), (0, Yb.l)(this, Gb, 0)), this.customComputeDeltaFromMouseWheel = ((0, Yb.l)(this, Tb), null), this._viewOffset = new Sb.l(0, 0, 0), this._globalOffset = new Sb.l(0, 0, 0), this._inertialPanning = Sb.l.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(bb, Lb) {
          let Qb;
          const Yb = .01 * bb * this.wheelDeltaPercentage * Lb;
          return Qb = bb > 0 ? Yb / (1 + this.wheelDeltaPercentage) : Yb * (1 + this.wheelDeltaPercentage), Qb
        }
        attachControl(bb) {
          bb = sb.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lb => {
            if (Lb.type !== Ab.c.POINTERWHEEL) return;
            const Qb = Lb.event;
            let Yb;
            const Vb = Qb.deltaMode === Kb.b.DOM_DELTA_LINE ? 40 : 1,
              Hb = -Qb.deltaY * Vb;
            if (this.customComputeDeltaFromMouseWheel) Yb = this.customComputeDeltaFromMouseWheel(Hb, this, Qb);
            else if (this.wheelDeltaPercentage) {
              if (Yb = this._computeDeltaFromMouseWheelLegacyEvent(Hb, this.camera.radius), Yb > 0) {
                const bb = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Lb = this.camera.radius,
                  Qb = bb + Yb;
                for (let Yb = 0; Yb < 20 && !(Lb <= Qb) && !(Math.abs(Qb * this.camera.inertia) < .001); Yb++) Lb -= Qb, Qb *= this.camera.inertia;
                Lb = (0, rb.Clamp)(Lb, 0, Number.MAX_VALUE), Yb = this._computeDeltaFromMouseWheelLegacyEvent(Hb, Lb)
              }
            } else {
              const bb = this.camera.movement.input.getEntry("wheel", "zoom");
              Yb = Hb * (bb?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Yb && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Yb)) : this.camera.movement.zoomAccumulatedPixels += Yb), Qb.preventDefault && (bb || Qb.preventDefault())
          }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._wheel, Ab.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.sYb(0)
        }
        detachControl() {
          this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const bb = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(bb.inertialAlphaOffset) + Math.abs(bb.inertialBetaOffset) + Math.abs(bb.inertialRadiusOffset)) {
            this._updateHitPlane(), bb.target.addInPlace(this._inertialPanning), bb.radius -= this._zoomToMouseRadiusOffset;
            const Lb = bb.movement.getFrameIndependentDecay(bb.inertia);
            this._inertialPanning.scaleInPlace(Lb), this._zoomToMouseRadiusOffset *= Lb, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < wb.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const bb = this.camera,
            Lb = bb.target.subtract(bb.position);
          this._hitPlane = eb.e.FromPositionAndNormal(bb.target, Lb)
        }
        _getPosition() {
          const bb = this.camera,
            Lb = bb.N_(),
            Qb = Lb.createPickingRay(Lb.pointerX, Lb.pointerY, Sb.c.Identity(), bb, !1);
          0 === bb.targetScreenOffset.x && 0 === bb.targetScreenOffset.y || (this._viewOffset.set(bb.targetScreenOffset.x, bb.targetScreenOffset.y, 0), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), this._globalOffset = Sb.l.TransformNormal(this._viewOffset, bb._cameraTransformMatrix), Qb.origin.addInPlace(this._globalOffset));
          let Yb = 0;
          return this._hitPlane && (Yb = Qb.intersectsPlane(this._hitPlane) ?? 0), Qb.origin.addInPlace(Qb.direction.scaleInPlace(Yb))
        }
        _zoomToMouse(bb) {
          const Lb = this.camera,
            Qb = 1 - Lb.inertia,
            Yb = Lb.movement.getFrameIndependentInputScale(Lb.inertia);
          if (Lb.lowerRadiusLimit) {
            const Vb = Lb.lowerRadiusLimit ?? 0;
            Lb.radius - (this._zoomToMouseRadiusOffset + bb * Yb) / Qb < Vb && (bb = ((Lb.radius - Vb) * Qb - this._zoomToMouseRadiusOffset) / Yb)
          }
          if (Lb.upperRadiusLimit) {
            const Vb = Lb.upperRadiusLimit ?? 0;
            Lb.radius - (this._zoomToMouseRadiusOffset + bb * Yb) / Qb > Vb && (bb = ((Lb.radius - Vb) * Qb - this._zoomToMouseRadiusOffset) / Yb)
          }
          const Vb = bb / Qb / Lb.radius,
            Hb = this._getPosition(),
            rb = Sb.h.jG[6];
          Hb.subtractToRef(Lb.target, rb), rb.scaleInPlace(Vb), rb.scaleInPlace(Qb), rb.scaleInPlace(Yb), this._inertialPanning.addInPlace(rb), this._zoomToMouseRadiusOffset += bb * Yb
        }
        _zeroIfClose(bb) {
          Math.abs(bb.x) < wb.b && (bb.x = 0), Math.abs(bb.y) < wb.b && (bb.y = 0), Math.abs(bb.z) < wb.b && (bb.z = 0)
        }
      }, (() => {
        const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelPrecision" in bb,
            get: bb => bb.wheelPrecision,
            set: (bb, Lb) => {
              bb.wheelPrecision = Lb
            }
          },
          metadata: Sb
        }, fb, mb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: bb => "zoomToMouseLocation" in bb,
            get: bb => bb.zoomToMouseLocation,
            set: (bb, Lb) => {
              bb.zoomToMouseLocation = Lb
            }
          },
          metadata: Sb
        }, Fb, Xb), (0, Yb.i)(null, null, Hb, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelDeltaPercentage" in bb,
            get: bb => bb.wheelDeltaPercentage,
            set: (bb, Lb) => {
              bb.wheelDeltaPercentage = Lb
            }
          },
          metadata: Sb
        }, Gb, Tb), Sb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sb
        })
      })(), bb
    })();
    Nb.b.ArcRotateCameraMouseWheelInput = pb;
    var Mb, ob, jb = Qb(44066);
    class Ib extends Nb.e {
      constructor(bb) {
        super(bb)
      }
      addMouseWheel() {
        return this.add(new pb), this
      }
      addPointers() {
        return this.add(new Pb), this
      }
      addKeyboard() {
        return this.add(new Jb), this
      }
    }(Mb = Ib.prototype).addVRDeviceOrientation ?? (Mb.addVRDeviceOrientation = (0, jb.e)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ob = Ib.prototype).addGamepad ?? (ob.addGamepad = (0, jb.e)("ArcRotateCameraInputsManager", "addGamepad"));
    var Eb = Qb(40674),
      Ob = Qb(44426),
      Bb = Qb(44429);
    class hb extends Ob.c {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb), this.input = new Bb.b({
          pan: (bb, Lb) => {
            this.panAccumulatedPixels.x += bb, this.panAccumulatedPixels.y += Lb
          },
          rotate: (bb, Lb) => {
            this.rotationAccumulatedPixels.x += bb, this.rotationAccumulatedPixels.y += Lb
          },
          zoom: bb => {
            this.zoomAccumulatedPixels += bb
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

    function tb(bb, Lb) {
      return isNaN(bb) ? Lb : bb
    }
    let Cb = (() => {
        var bb;
        let Lb, Qb, fb, Ab, Fb, Gb, Tb, Nb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Eb, Ob, Bb, Cb, qb, ub, cb, yb, Wb, Db = lb.d,
          Ub = [],
          Zb = [],
          nb = [],
          vb = [],
          Rb = [],
          db = [],
          bL = [],
          LL = [],
          QL = [],
          YL = [],
          VL = [],
          HL = [],
          SL = [],
          rL = [],
          fL = [],
          mL = [],
          AL = [],
          FL = [],
          wL = [],
          XL = [],
          GL = [],
          TL = [],
          kL = [],
          iL = [],
          aL = [],
          lL = [],
          NL = [],
          sL = [],
          xL = [],
          zL = [],
          PL = [],
          gL = [],
          JL = [],
          eL = [],
          KL = [],
          pL = [],
          ML = [],
          oL = [],
          jL = [],
          IL = [],
          EL = [],
          OL = [],
          BL = [],
          hL = [],
          tL = [],
          CL = [],
          qL = [];
        return bb = class extends Db {
          get target() {
            return this.MF
          }
          set target(bb) {
            this.setTarget(bb)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(bb) {
            bb && this.setTarget(bb)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(bb) {
            this.setPosition(bb)
          }
          set upVector(bb) {
            this._upToYMatrix || (this._yToUpMatrix = new Sb.c, this._upToYMatrix = new Sb.c, this._upVector = Sb.l.Zero()), bb.normalize(), this._upVector.qD(bb), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Sb.c.RotationAlignToRef(Sb.l.UpReadOnly, this._upVector, this._yToUpMatrix), Sb.c.RotationAlignToRef(this._upVector, Sb.l.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const bb = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(bb) < this._rotationEpsilon ? 0 : bb
          }
          set inertialAlphaOffset(bb) {
            this._inertialAlphaOffset = bb, 0 === bb && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const bb = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(bb) < this._rotationEpsilon ? 0 : bb
          }
          set inertialBetaOffset(bb) {
            this._inertialBetaOffset = bb, 0 === bb && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const bb = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(bb) < this._rotationEpsilon ? 0 : bb
          }
          set inertialRadiusOffset(bb) {
            this._inertialRadiusOffset = bb, 0 === bb && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(bb) {
            this._panningInertia = bb, this.movement && (this.movement.panInertia = bb)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(bb) {
            this._inertia = bb, this.movement && (this.movement.rotationInertia = bb, this.movement.zoomInertia = bb)
          }
          get angularSensibilityX() {
            const bb = this.inputs.attached.pointers;
            return bb ? bb.angularSensibilityX : 0
          }
          set angularSensibilityX(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.angularSensibilityX = bb)
          }
          get angularSensibilityY() {
            const bb = this.inputs.attached.pointers;
            return bb ? bb.angularSensibilityY : 0
          }
          set angularSensibilityY(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.angularSensibilityY = bb)
          }
          get pinchPrecision() {
            const bb = this.inputs.attached.pointers;
            return bb ? bb.pinchPrecision : 0
          }
          set pinchPrecision(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.pinchPrecision = bb)
          }
          get pinchDeltaPercentage() {
            const bb = this.inputs.attached.pointers;
            return bb ? bb.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.pinchDeltaPercentage = bb)
          }
          get useNaturalPinchZoom() {
            const bb = this.inputs.attached.pointers;
            return !!bb && bb.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.useNaturalPinchZoom = bb)
          }
          get panningSensibility() {
            const bb = this.inputs.attached.pointers;
            return bb ? bb.panningSensibility : 0
          }
          set panningSensibility(bb) {
            const Lb = this.inputs.attached.pointers;
            Lb && (Lb.panningSensibility = bb)
          }
          get keysUp() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysUp : []
          }
          set keysUp(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysUp = bb)
          }
          get keysDown() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysDown : []
          }
          set keysDown(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysDown = bb)
          }
          get keysLeft() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysLeft : []
          }
          set keysLeft(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysLeft = bb)
          }
          get keysRight() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRight : []
          }
          set keysRight(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRight = bb)
          }
          get wheelPrecision() {
            const bb = this.inputs.attached.mousewheel;
            return bb ? bb.wheelPrecision : 0
          }
          set wheelPrecision(bb) {
            const Lb = this.inputs.attached.mousewheel;
            Lb && (Lb.wheelPrecision = bb)
          }
          get zoomToMouseLocation() {
            const bb = this.inputs.attached.mousewheel;
            return !!bb && bb.zoomToMouseLocation
          }
          set zoomToMouseLocation(bb) {
            const Lb = this.inputs.attached.mousewheel;
            Lb && (Lb.zoomToMouseLocation = bb)
          }
          get wheelDeltaPercentage() {
            const bb = this.inputs.attached.mousewheel;
            return bb ? bb.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(bb) {
            const Lb = this.inputs.attached.mousewheel;
            Lb && (Lb.wheelDeltaPercentage = bb)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(bb) {
            this._useCtrlForPanningInternal = bb;
            const Lb = this.movement.input,
              Qb = Lb.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !bb && Qb ? Lb.inputMap.splice(Lb.inputMap.indexOf(Qb), 1) : bb && !Qb && Lb.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Yb = Lb.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !bb && Yb ? Lb.inputMap.splice(Lb.inputMap.indexOf(Yb), 1) : bb && !Yb && Lb.addEntry({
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
          set _panningMouseButton(bb) {
            this._panningMouseButtonInternal = bb;
            const Lb = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Lb && (Lb.button = bb)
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
          set useBouncingBehavior(bb) {
            bb !== this.useBouncingBehavior && (bb ? (this._bouncingBehavior = new kb, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(bb) {
            bb !== this.useFramingBehavior && (bb ? (this._framingBehavior = new ib, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(bb) {
            bb !== this.useAutoRotationBehavior && (bb ? (this._autoRotationBehavior = new Xb, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(bb, Lb, Qb, Vb, rb, fb) {
            var mb;
            let Ab = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(bb, Sb.l.Zero(), fb, Ab), mb = this, this.alpha = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, void 0)), this.beta = ((0, Yb.l)(this, nb), (0, Yb.l)(this, vb, void 0)), this.radius = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, void 0)), this.MF = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, void 0)), this._targetHost = ((0, Yb.l)(this, VL), (0, Yb.l)(this, HL, void 0)), this._upToYMatrix = (0, Yb.l)(this, SL), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Yb.l)(this, rL, null), this.upperAlphaLimit = ((0, Yb.l)(this, fL), (0, Yb.l)(this, mL, null)), this.lowerBetaLimit = ((0, Yb.l)(this, AL), (0, Yb.l)(this, FL, .01)), this.upperBetaLimit = ((0, Yb.l)(this, wL), (0, Yb.l)(this, XL, Math.PI - .01)), this.lowerRadiusLimit = ((0, Yb.l)(this, GL), (0, Yb.l)(this, TL, null)), this.upperRadiusLimit = ((0, Yb.l)(this, kL), (0, Yb.l)(this, iL, null)), this.lowerTargetYLimit = ((0, Yb.l)(this, aL), (0, Yb.l)(this, lL, -1 / 0)), this.inertialPanningX = ((0, Yb.l)(this, NL), (0, Yb.l)(this, sL, 0)), this.inertialPanningY = ((0, Yb.l)(this, xL), (0, Yb.l)(this, zL, 0)), this.pinchToPanMaxDistance = ((0, Yb.l)(this, PL), (0, Yb.l)(this, gL, 20)), this.panningDistanceLimit = ((0, Yb.l)(this, JL), (0, Yb.l)(this, eL, null)), this.panningOriginTarget = ((0, Yb.l)(this, KL), (0, Yb.l)(this, pL, Sb.l.Zero())), this._panningInertia = ((0, Yb.l)(this, ML), .9), this._inertia = .9, this.zoomOnFactor = (0, Yb.l)(this, oL, 1), this.targetScreenOffset = ((0, Yb.l)(this, jL), (0, Yb.l)(this, IL, Sb.i.Zero())), this.allowUpsideDown = ((0, Yb.l)(this, EL), (0, Yb.l)(this, OL, !0)), this.useInputToRestoreState = ((0, Yb.l)(this, BL), (0, Yb.l)(this, hL, !0)), this.restoreStateInterpolationFactor = ((0, Yb.l)(this, tL), (0, Yb.l)(this, CL, 0)), this._currentInterpolationFactor = ((0, Yb.l)(this, qL), 0), this._viewMatrix = new Sb.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Sb.l(1, 1, 0), this._transformedDirection = new Sb.l, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Hb.c, this.checkCollisions = !1, this.collisionRadius = new Sb.l(.5, .5, .5), this._previousPosition = Sb.l.Zero(), this._collisionVelocity = Sb.l.Zero(), this._newPosition = Sb.l.Zero(), this._computationVector = Sb.l.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Sb.l(NaN, NaN, NaN), this._goalTargetScreenOffset = new Sb.i(NaN, NaN), this._onCollisionPositionChange = function(bb, Lb) {
              let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Qb ? (mb.setPosition(Lb), mb.Mw && mb.Mw(Qb)) : mb._previousPosition.qD(mb._position);
              const Yb = Math.cos(mb.alpha),
                Vb = Math.sin(mb.alpha),
                Hb = Math.cos(mb.beta);
              let Sb = Math.sin(mb.beta);
              0 === Sb && (Sb = 1e-4);
              const rb = mb._getTargetPosition();
              mb._computationVector.vYb(mb.radius * Yb * Sb, mb.radius * Hb, mb.radius * Vb * Sb), rb.addToRef(mb._computationVector, mb._newPosition), mb._position.qD(mb._newPosition);
              let fb = mb.upVector;
              mb.allowUpsideDown && mb.beta < 0 && (fb = fb.clone(), fb = fb.dT()), mb._computeViewMatrix(mb._position, rb, fb), mb._viewMatrix.addAtIndex(12, mb.targetScreenOffset.x), mb._viewMatrix.addAtIndex(13, mb.targetScreenOffset.y), mb._collisionTriggered = !1
            }, this.MF = Sb.l.Zero(), rb && this.setTarget(rb), this.alpha = Lb, this.beta = Qb, this.radius = Vb, this.getViewMatrix(), this.inputs = new Ib(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new hb(this.N_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.MF = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Sb.i.Zero()
          }
          _updateCache(bb) {
            bb || super._updateCache(), this._cache.MF.qD(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.qD(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const bb = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? bb.addToRef(this._targetBoundingCenter, this.MF) : this.MF.qD(bb)
            }
            const bb = this._getLockedTargetPosition();
            return bb || this.MF
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > wb.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Hb = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Hb ? this._currentInterpolationFactor = Hb : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = tb(bb, this._goalAlpha), this._goalBeta = tb(Lb, this._goalBeta), this._goalRadius = tb(Qb, this._goalRadius), this._goalTarget.set(tb(Yb.x, this._goalTarget.x), tb(Yb.y, this._goalTarget.y), tb(Yb.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(tb(Vb.x, this._goalTargetScreenOffset.x), tb(Vb.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, rb.Clamp)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, rb.Clamp)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, rb.Clamp)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, rb.Clamp)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.MF.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(bb, Lb) {
            let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Vb = arguments;
            Lb = sb.g.BackCompatCameraNoPreventDefault(Vb), this._useCtrlForPanning = Qb, this._panningMouseButton = Yb, "boolean" === typeof Vb[0] && (Vb.length > 1 && (this._useCtrlForPanning = Vb[1]), Vb.length > 2 && (this._panningMouseButton = Vb[2])), this.inputs.attachElement(Lb), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(bb, Lb, Qb) {
            const Yb = this.invertRotation ? -1 : 1;
            let Vb = bb * this._calculateHandednessMultiplier();
            this.beta < 0 && (Vb *= -1), this.alpha += Vb * Yb, this.beta += Lb * Yb, this.radius -= Qb
          }
          _applyPanDelta(bb, Lb) {
            const Qb = Sb.h.jG[0].vYb(bb, Lb, Lb);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Qb.multiplyInPlace(this.panningAxis), Sb.l.TransformNormalToRef(Qb, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const bb = this.upVector,
                Lb = Sb.l.CrossToRef(this._transformedDirection, bb, this._transformedDirection);
              Sb.l.CrossToRef(bb, Lb, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.MF);
                Sb.l.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.MF.qD(this._transformedDirection)
              } else {
                if (this.parent) {
                  const bb = Sb.h.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(bb), bb.transposeToRef(bb), Sb.l.TransformCoordinatesToRef(this._transformedDirection, bb, this._transformedDirection)
                }
                this.MF.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let bb = !1;
            this.movement.computeCurrentFrameDeltas();
            const Lb = this.movement.rotationDeltaCurrentFrame,
              Qb = this.movement.zoomDeltaCurrentFrame,
              Yb = this.movement.panDeltaCurrentFrame;
            if (0 === Lb.x && 0 === Lb.y && 0 === Qb && 0 === Yb.x && 0 === Yb.y || (bb = !0, 0 === Lb.x && 0 === Lb.y && 0 === Qb || this._applyRotationAndZoomDelta(Lb.x, Lb.y, Qb), 0 === Yb.x && 0 === Yb.y || this._applyPanDelta(Yb.x, Yb.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), bb = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Lb = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Lb && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Lb && (this.inertialPanningY = 0), bb = !0
            }
            if (bb) this.stopInterpolation();
            else if (this._isInterpolating) {
              let bb = !1;
              const Lb = this._scene.MG().getDeltaTime() / 1e3,
                Qb = 1 - Math.pow(2, -Lb / this._currentInterpolationFactor),
                Yb = tb(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Lb = Sb.h.jG[0].set(tb(this._goalTarget.x, this.MF.x), tb(this._goalTarget.y, this.MF.y), tb(this._goalTarget.z, this.MF.z));
                Sb.l.LerpToRef(this.target, Lb, Qb, this.MF), 10 * Sb.l.Distance(this.target, Lb) / Yb < wb.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.qD(Lb), this.setTarget(this.target, !1, !0, !0)) : bb = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Lb = Sb.d.RotationAlphaBetaGammaToRef(tb(this._goalAlpha, this.alpha), tb(this._goalBeta, this.beta), 0, Sb.h.Quaternion[0]),
                  Yb = Sb.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Sb.h.Quaternion[1]),
                  Vb = Sb.d.SlerpToRef(Yb, Lb, Qb, Sb.h.Quaternion[2]);
                Vb.normalize();
                const Hb = Vb.toAlphaBetaGammaToRef(Sb.h.jG[0]);
                if (this.alpha = Hb.x, this.beta = Hb.y, Vb.isApprox(Lb, wb.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const bb = Lb.toAlphaBetaGammaToRef(Sb.h.jG[0]);
                  this.alpha = bb.x, this.beta = bb.y
                } else bb = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Yb - this.radius) * Qb, Math.abs(Yb / this.radius - 1) < wb.b ? (this._goalRadius = NaN, this.radius = Yb) : bb = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Lb = Sb.h.Vector2[0].set(tb(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), tb(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Sb.i.LerpToRef(this.targetScreenOffset, Lb, Qb, this.targetScreenOffset), Sb.i.Distance(this.targetScreenOffset, Lb) < wb.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.qD(Lb)) : bb = !0
              }
              this._isInterpolating = bb
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Sb.l.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const bb = this.alpha;
            var Lb, Qb;
            this.alpha = function(bb) {
              let Lb = Math.PI / 2;
              return 0 === bb.x && 0 === bb.z || (Lb = Math.acos(bb.x / Math.sqrt(Math.pow(bb.x, 2) + Math.pow(bb.z, 2)))), bb.z < 0 && (Lb = 2 * Math.PI - Lb), Lb
            }(this._computationVector), this.beta = (Lb = this._computationVector.y, Qb = this.radius, Math.acos(Lb / Qb));
            const Yb = Math.round((bb - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Yb * Math.PI, this._checkLimits()
          }
          setPosition(bb) {
            this._position.equals(bb) || (this._position.qD(bb), this.rebuildAnglesAndRadius())
          }
          setTarget(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Yb = this.overrideCloneAlphaBetaRadius ?? Yb, bb.computeWorldMatrix) Lb && bb.W9 ? this._targetBoundingCenter = bb.W9().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, bb.computeWorldMatrix(), this._targetHost = bb, this.MF = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Lb = bb,
                Yb = this._getTargetPosition();
              if (Yb && !Qb && Yb.equals(Lb)) return;
              this._targetHost = null, this.MF = Lb, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Yb || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const bb = Math.cos(this.alpha),
              Lb = Math.sin(this.alpha),
              Qb = Math.cos(this.beta);
            let Yb = Math.sin(this.beta);
            0 === Yb && (Yb = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Vb = this._getTargetPosition();
            if (this._computationVector.vYb(this.radius * bb * Yb, this.radius * Qb, this.radius * Lb * Yb), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Sb.l.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Vb.addToRef(this._computationVector, this._newPosition), this.N_().collisionsEnabled && this.checkCollisions) {
              const bb = this.N_().collisionCoordinator;
              this._collider || (this._collider = bb.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, bb.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.qD(this._newPosition);
              let bb = this.upVector;
              this.allowUpsideDown && Yb < 0 && (bb = bb.dT()), this._computeViewMatrix(this._position, Vb, bb), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.qD(Vb), this._viewMatrix
          }
          zoomOn(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            bb = bb || this.N_().meshes;
            const Qb = mb.b.MinMax(bb);
            let Yb = this._calculateLowerRadiusFromModelBoundingSphere(Qb.min, Qb.max);
            if (Yb = Math.max(Math.min(Yb, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Yb * this.zoomOnFactor, this.mode === ab.d.ORTHOGRAPHIC_CAMERA) {
              const bb = this.N_().MG().getAspectRatio(this),
                Lb = Yb * this.zoomOnFactor / 2;
              this.orthoLeft = -Lb * bb, this.orthoRight = Lb * bb, this.orthoBottom = -Lb, this.orthoTop = Lb
            }
            this.focusOn({
              min: Qb.min,
              max: Qb.max,
              distance: Yb
            }, Lb)
          }
          focusOn(bb) {
            let Lb, Qb, Yb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === bb.min) {
              const Yb = bb || this.N_().meshes;
              Lb = mb.b.MinMax(Yb), Qb = Sb.l.Distance(Lb.min, Lb.max)
            } else {
              Lb = bb, Qb = bb.distance
            }
            this.MF = mb.b.Center(Lb), Yb || (this.maxZ = 2 * Qb)
          }
          createRigCamera(Lb, Qb) {
            let Yb = 0;
            switch (this.cameraRigMode) {
              case ab.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ab.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ab.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ab.d.RIG_MODE_VR:
                Yb = this._cameraRigParams.stereoHalfAngle * (0 === Qb ? 1 : -1);
                break;
              case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Yb = this._cameraRigParams.stereoHalfAngle * (0 === Qb ? -1 : 1)
            }
            const Vb = new bb(Lb, this.alpha + Yb, this.beta, this.radius, this.MF, this.N_());
            return Vb._cameraRigParams = {}, Vb.isRigCamera = !0, Vb.rigParent = this, Vb.upVector = this.upVector, Vb.mode = this.mode, Vb.orthoLeft = this.orthoLeft, Vb.orthoRight = this.orthoRight, Vb.orthoBottom = this.orthoBottom, Vb.orthoTop = this.orthoTop, Vb
          }
          _updateRigCameras() {
            const bb = this._rigCameras[0],
              Lb = this._rigCameras[1];
            switch (bb.beta = Lb.beta = this.beta, this.cameraRigMode) {
              case ab.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ab.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ab.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case ab.d.RIG_MODE_VR:
                bb.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Lb.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case ab.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                bb.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Lb.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Yb = Sb.l.Distance(bb, Lb),
              Vb = this.N_().MG().getAspectRatio(this),
              Hb = Math.tan(this.fov / 2),
              rb = Hb * Vb,
              fb = .5 * Yb * Qb,
              mb = fb * Math.sqrt(1 + 1 / (rb * rb)),
              Ab = fb * Math.sqrt(1 + 1 / (Hb * Hb));
            return Math.max(mb, Ab)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Db[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], fb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.A)("target")], Gb = [(0, Vb.s)("targetHost")], Tb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.E)()], Jb = [(0, Vb.E)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], Mb = [(0, Vb.E)()], ob = [(0, Vb.E)()], jb = [(0, Vb.E)()], Eb = [(0, Vb.E)()], Ob = [(0, Vb.A)()], Bb = [(0, Vb.E)()], Cb = [(0, Vb.E)()], qb = [(0, Vb.E)()], ub = [(0, Vb.y)()], cb = [(0, Vb.E)()], yb = [(0, Vb.E)()], Wb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Tb, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "inertialAlphaOffset" in bb,
              get: bb => bb.inertialAlphaOffset
            },
            metadata: Hb
          }, null, Ub), (0, Yb.i)(bb, null, Nb, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "inertialBetaOffset" in bb,
              get: bb => bb.inertialBetaOffset
            },
            metadata: Hb
          }, null, Ub), (0, Yb.i)(bb, null, xb, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "inertialRadiusOffset" in bb,
              get: bb => bb.inertialRadiusOffset
            },
            metadata: Hb
          }, null, Ub), (0, Yb.i)(bb, null, Bb, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: bb => "panningInertia" in bb,
              get: bb => bb.panningInertia
            },
            metadata: Hb
          }, null, Ub), (0, Yb.i)(bb, null, Cb, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: bb => "zoomToMouseLocation" in bb,
              get: bb => bb.zoomToMouseLocation
            },
            metadata: Hb
          }, null, Ub), (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "alpha" in bb,
              get: bb => bb.alpha,
              set: (bb, Lb) => {
                bb.alpha = Lb
              }
            },
            metadata: Hb
          }, Zb, nb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: bb => "beta" in bb,
              get: bb => bb.beta,
              set: (bb, Lb) => {
                bb.beta = Lb
              }
            },
            metadata: Hb
          }, vb, Rb), (0, Yb.i)(null, null, fb, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: bb => "radius" in bb,
              get: bb => bb.radius,
              set: (bb, Lb) => {
                bb.radius = Lb
              }
            },
            metadata: Hb
          }, db, bL), (0, Yb.i)(null, null, Ab, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: bb => "overrideCloneAlphaBetaRadius" in bb,
              get: bb => bb.overrideCloneAlphaBetaRadius,
              set: (bb, Lb) => {
                bb.overrideCloneAlphaBetaRadius = Lb
              }
            },
            metadata: Hb
          }, LL, QL), (0, Yb.i)(null, null, Fb, {
            kind: "field",
            name: "MF",
            static: !1,
            private: !1,
            access: {
              has: bb => "MF" in bb,
              get: bb => bb.MF,
              set: (bb, Lb) => {
                bb.MF = Lb
              }
            },
            metadata: Hb
          }, YL, VL), (0, Yb.i)(null, null, Gb, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: bb => "_targetHost" in bb,
              get: bb => bb._targetHost,
              set: (bb, Lb) => {
                bb._targetHost = Lb
              }
            },
            metadata: Hb
          }, HL, SL), (0, Yb.i)(null, null, zb, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "lowerAlphaLimit" in bb,
              get: bb => bb.lowerAlphaLimit,
              set: (bb, Lb) => {
                bb.lowerAlphaLimit = Lb
              }
            },
            metadata: Hb
          }, rL, fL), (0, Yb.i)(null, null, Pb, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "upperAlphaLimit" in bb,
              get: bb => bb.upperAlphaLimit,
              set: (bb, Lb) => {
                bb.upperAlphaLimit = Lb
              }
            },
            metadata: Hb
          }, mL, AL), (0, Yb.i)(null, null, gb, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "lowerBetaLimit" in bb,
              get: bb => bb.lowerBetaLimit,
              set: (bb, Lb) => {
                bb.lowerBetaLimit = Lb
              }
            },
            metadata: Hb
          }, FL, wL), (0, Yb.i)(null, null, Jb, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "upperBetaLimit" in bb,
              get: bb => bb.upperBetaLimit,
              set: (bb, Lb) => {
                bb.upperBetaLimit = Lb
              }
            },
            metadata: Hb
          }, XL, GL), (0, Yb.i)(null, null, eb, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "lowerRadiusLimit" in bb,
              get: bb => bb.lowerRadiusLimit,
              set: (bb, Lb) => {
                bb.lowerRadiusLimit = Lb
              }
            },
            metadata: Hb
          }, TL, kL), (0, Yb.i)(null, null, Kb, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "upperRadiusLimit" in bb,
              get: bb => bb.upperRadiusLimit,
              set: (bb, Lb) => {
                bb.upperRadiusLimit = Lb
              }
            },
            metadata: Hb
          }, iL, aL), (0, Yb.i)(null, null, pb, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "lowerTargetYLimit" in bb,
              get: bb => bb.lowerTargetYLimit,
              set: (bb, Lb) => {
                bb.lowerTargetYLimit = Lb
              }
            },
            metadata: Hb
          }, lL, NL), (0, Yb.i)(null, null, Mb, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: bb => "inertialPanningX" in bb,
              get: bb => bb.inertialPanningX,
              set: (bb, Lb) => {
                bb.inertialPanningX = Lb
              }
            },
            metadata: Hb
          }, sL, xL), (0, Yb.i)(null, null, ob, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: bb => "inertialPanningY" in bb,
              get: bb => bb.inertialPanningY,
              set: (bb, Lb) => {
                bb.inertialPanningY = Lb
              }
            },
            metadata: Hb
          }, zL, PL), (0, Yb.i)(null, null, jb, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: bb => "pinchToPanMaxDistance" in bb,
              get: bb => bb.pinchToPanMaxDistance,
              set: (bb, Lb) => {
                bb.pinchToPanMaxDistance = Lb
              }
            },
            metadata: Hb
          }, gL, JL), (0, Yb.i)(null, null, Eb, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: bb => "panningDistanceLimit" in bb,
              get: bb => bb.panningDistanceLimit,
              set: (bb, Lb) => {
                bb.panningDistanceLimit = Lb
              }
            },
            metadata: Hb
          }, eL, KL), (0, Yb.i)(null, null, Ob, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: bb => "panningOriginTarget" in bb,
              get: bb => bb.panningOriginTarget,
              set: (bb, Lb) => {
                bb.panningOriginTarget = Lb
              }
            },
            metadata: Hb
          }, pL, ML), (0, Yb.i)(null, null, qb, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: bb => "zoomOnFactor" in bb,
              get: bb => bb.zoomOnFactor,
              set: (bb, Lb) => {
                bb.zoomOnFactor = Lb
              }
            },
            metadata: Hb
          }, oL, jL), (0, Yb.i)(null, null, ub, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "targetScreenOffset" in bb,
              get: bb => bb.targetScreenOffset,
              set: (bb, Lb) => {
                bb.targetScreenOffset = Lb
              }
            },
            metadata: Hb
          }, IL, EL), (0, Yb.i)(null, null, cb, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: bb => "allowUpsideDown" in bb,
              get: bb => bb.allowUpsideDown,
              set: (bb, Lb) => {
                bb.allowUpsideDown = Lb
              }
            },
            metadata: Hb
          }, OL, BL), (0, Yb.i)(null, null, yb, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: bb => "useInputToRestoreState" in bb,
              get: bb => bb.useInputToRestoreState,
              set: (bb, Lb) => {
                bb.useInputToRestoreState = Lb
              }
            },
            metadata: Hb
          }, hL, tL), (0, Yb.i)(null, null, Wb, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: bb => "restoreStateInterpolationFactor" in bb,
              get: bb => bb.restoreStateInterpolationFactor,
              set: (bb, Lb) => {
                bb.restoreStateInterpolationFactor = Lb
              }
            },
            metadata: Hb
          }, CL, qL), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      qb = !1;
    qb || (qb = !0, fb.d.AddNodeConstructor("ArcRotateCamera", ((bb, Lb) => () => new Cb(bb, 0, 0, 1, Sb.l.Zero(), Lb))), (0, Eb.e)("BABYLON.ArcRotateCamera", Cb))
  },
  44442: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb.b
    });
    var Yb = Qb(44444);
    (0, Yb.e)()
  },
  44444: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      e: () => wb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(40749),
      rb = Qb(44450),
      fb = Qb(44415),
      mb = Qb(40674);
    let Ab = (() => {
        var bb;
        let Lb, Qb, fb = rb.e,
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        return bb = class extends fb {
          constructor(bb, Lb, Qb, Vb) {
            super(bb, Qb, Vb), this.groundColor = (0, Yb.l)(this, mb, new Sb.c(0, 0, 0)), this.direction = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Fb, void 0)), (0, Yb.l)(this, wb), this.direction = Lb || Hb.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(bb) {
            return this.direction = Hb.l.Normalize(bb.subtract(Hb.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Qb.x, Qb.y, Qb.z, 0, Lb), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lb), this
          }
          transferToNodeMaterialEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return bb.setFloat3(Lb, Qb.x, Qb.y, Qb.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Hb.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return rb.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(bb, Lb) {
            bb["HEMILIGHT" + Lb] = !0
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(fb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.k)()], Qb = [(0, Vb.A)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "groundColor" in bb,
              get: bb => bb.groundColor,
              set: (bb, Lb) => {
                bb.groundColor = Lb
              }
            },
            metadata: Hb
          }, mb, Ab), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: bb => "direction" in bb,
              get: bb => bb.direction,
              set: (bb, Lb) => {
                bb.direction = Lb
              }
            },
            metadata: Hb
          }, Fb, wb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      Fb = !1;

    function wb() {
      Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);