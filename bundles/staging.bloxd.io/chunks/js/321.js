export const id = 321;
export const ids = [321];
export const modules = {
  42560: (pp, op, gp) => {
    gp.d(op, {
      e: () => yp
    });
    var Zp = gp(42356),
      Tp = gp(42358),
      zp = gp(42311),
      Op = gp(42569),
      Dp = gp(42617),
      ap = gp(42521),
      Bp = gp(42436);
    let Ip = (() => {
      var pp;
      let op, gp, Op, Dp, Ip, lp, bp, jp, qp, Cp, ip, Up = [],
        rp = [],
        dp = [],
        Vp = [],
        vp = [],
        Sp = [],
        Rp = [],
        Fp = [],
        Ap = [],
        yp = [],
        sp = [],
        Jp = [],
        Lp = [],
        kp = [],
        Mp = [],
        np = [],
        Xp = [],
        mp = [],
        Wp = [],
        cp = [],
        Gp = [],
        wp = [];
      return pp = class {
        constructor() {
          this.keysUp = (0, Zp.n)(this, Up, [38]), this.keysUpward = ((0, Zp.n)(this, rp), (0, Zp.n)(this, dp, [33])), this.keysDown = ((0, Zp.n)(this, Vp), (0, Zp.n)(this, vp, [40])), this.keysDownward = ((0, Zp.n)(this, Sp), (0, Zp.n)(this, Rp, [34])), this.keysLeft = ((0, Zp.n)(this, Fp), (0, Zp.n)(this, Ap, [37])), this.keysRight = ((0, Zp.n)(this, yp), (0, Zp.n)(this, sp, [39])), this.rotationSpeed = ((0, Zp.n)(this, Jp), (0, Zp.n)(this, Lp, .5)), this.keysRotateLeft = ((0, Zp.n)(this, kp), (0, Zp.n)(this, Mp, [])), this.keysRotateRight = ((0, Zp.n)(this, np), (0, Zp.n)(this, Xp, [])), this.keysRotateUp = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, [])), this.keysRotateDown = ((0, Zp.n)(this, cp), (0, Zp.n)(this, Gp, [])), this._keys = ((0, Zp.n)(this, wp), new Array)
        }
        attachControl(pp) {
          pp = Bp.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rK(), this._engine = this._scene.kU(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((op => {
            const gp = op.event;
            if (!gp.metaKey)
              if (op.type === ap.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(gp.keyCode) || -1 !== this.keysDown.indexOf(gp.keyCode) || -1 !== this.keysLeft.indexOf(gp.keyCode) || -1 !== this.keysRight.indexOf(gp.keyCode) || -1 !== this.keysUpward.indexOf(gp.keyCode) || -1 !== this.keysDownward.indexOf(gp.keyCode) || -1 !== this.keysRotateLeft.indexOf(gp.keyCode) || -1 !== this.keysRotateRight.indexOf(gp.keyCode) || -1 !== this.keysRotateUp.indexOf(gp.keyCode) || -1 !== this.keysRotateDown.indexOf(gp.keyCode)) {
                  -1 === this._keys.indexOf(gp.keyCode) && this._keys.push(gp.keyCode), pp || gp.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(gp.keyCode) || -1 !== this.keysDown.indexOf(gp.keyCode) || -1 !== this.keysLeft.indexOf(gp.keyCode) || -1 !== this.keysRight.indexOf(gp.keyCode) || -1 !== this.keysUpward.indexOf(gp.keyCode) || -1 !== this.keysDownward.indexOf(gp.keyCode) || -1 !== this.keysRotateLeft.indexOf(gp.keyCode) || -1 !== this.keysRotateRight.indexOf(gp.keyCode) || -1 !== this.keysRotateUp.indexOf(gp.keyCode) || -1 !== this.keysRotateDown.indexOf(gp.keyCode)) {
              const op = this._keys.indexOf(gp.keyCode);
              op >= 0 && this._keys.splice(op, 1), pp || gp.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const pp = this.camera,
              op = pp.movement.input,
              gp = op.getEntry("keyboard", "translate"),
              Zp = op.getEntry("keyboard", "rotate"),
              Tp = Zp?.sensitivity ?? 1,
              Op = pp._localDirection.lgp(0, 0, 0);
            for (let zp = 0; zp < this._keys.length; zp++) {
              const op = this._keys[zp]; - 1 !== this.keysLeft.indexOf(op) ? Op.x -= 1 : -1 !== this.keysUp.indexOf(op) ? Op.z += 1 : -1 !== this.keysRight.indexOf(op) ? Op.x += 1 : -1 !== this.keysDown.indexOf(op) ? Op.z -= 1 : -1 !== this.keysUpward.indexOf(op) ? Op.y += 1 : -1 !== this.keysDownward.indexOf(op) ? Op.y -= 1 : -1 !== this.keysRotateLeft.indexOf(op) ? Zp && (pp.cameraRotation.y -= this._getLocalRotation() * Tp) : -1 !== this.keysRotateRight.indexOf(op) ? Zp && (pp.cameraRotation.y += this._getLocalRotation() * Tp) : -1 !== this.keysRotateUp.indexOf(op) ? Zp && (pp.cameraRotation.x -= this._getLocalRotation() * Tp) : -1 !== this.keysRotateDown.indexOf(op) && Zp && (pp.cameraRotation.x += this._getLocalRotation() * Tp)
            }
            if (gp && (0 !== Op.x || 0 !== Op.y || 0 !== Op.z)) {
              const op = pp._computeLocalCameraSpeed() * (gp.sensitivity ?? 1);
              Op.normalize().scaleInPlace(op), pp.rK().useRightHandedSystem && (Op.z *= -1), pp.getViewMatrix().invertToRef(pp._cameraTransformMatrix), zp.r.TransformNormalToRef(Op, pp._cameraTransformMatrix, pp._transformedDirection), pp.cameraDirection.addInPlace(pp._transformedDirection)
            }
          }
        }
        getClassName() {
          return "FreeCameraKeyboardMoveInput"
        }
        _onLostFocus() {
          this._keys.length = 0
        }
        getSimpleName() {
          return "keyboard"
        }
        _getLocalRotation() {
          const pp = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * pp
        }
      }, (() => {
        const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, Tp.J)()], gp = [(0, Tp.J)()], Op = [(0, Tp.J)()], Dp = [(0, Tp.J)()], Ip = [(0, Tp.J)()], lp = [(0, Tp.J)()], bp = [(0, Tp.J)()], jp = [(0, Tp.J)()], qp = [(0, Tp.J)()], Cp = [(0, Tp.J)()], ip = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysUp" in pp,
            get: pp => pp.keysUp,
            set: (pp, op) => {
              pp.keysUp = op
            }
          },
          metadata: zp
        }, Up, rp), (0, Zp.j)(null, null, gp, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysUpward" in pp,
            get: pp => pp.keysUpward,
            set: (pp, op) => {
              pp.keysUpward = op
            }
          },
          metadata: zp
        }, dp, Vp), (0, Zp.j)(null, null, Op, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysDown" in pp,
            get: pp => pp.keysDown,
            set: (pp, op) => {
              pp.keysDown = op
            }
          },
          metadata: zp
        }, vp, Sp), (0, Zp.j)(null, null, Dp, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysDownward" in pp,
            get: pp => pp.keysDownward,
            set: (pp, op) => {
              pp.keysDownward = op
            }
          },
          metadata: zp
        }, Rp, Fp), (0, Zp.j)(null, null, Ip, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysLeft" in pp,
            get: pp => pp.keysLeft,
            set: (pp, op) => {
              pp.keysLeft = op
            }
          },
          metadata: zp
        }, Ap, yp), (0, Zp.j)(null, null, lp, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRight" in pp,
            get: pp => pp.keysRight,
            set: (pp, op) => {
              pp.keysRight = op
            }
          },
          metadata: zp
        }, sp, Jp), (0, Zp.j)(null, null, bp, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: pp => "rotationSpeed" in pp,
            get: pp => pp.rotationSpeed,
            set: (pp, op) => {
              pp.rotationSpeed = op
            }
          },
          metadata: zp
        }, Lp, kp), (0, Zp.j)(null, null, jp, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRotateLeft" in pp,
            get: pp => pp.keysRotateLeft,
            set: (pp, op) => {
              pp.keysRotateLeft = op
            }
          },
          metadata: zp
        }, Mp, np), (0, Zp.j)(null, null, qp, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRotateRight" in pp,
            get: pp => pp.keysRotateRight,
            set: (pp, op) => {
              pp.keysRotateRight = op
            }
          },
          metadata: zp
        }, Xp, mp), (0, Zp.j)(null, null, Cp, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRotateUp" in pp,
            get: pp => pp.keysRotateUp,
            set: (pp, op) => {
              pp.keysRotateUp = op
            }
          },
          metadata: zp
        }, Wp, cp), (0, Zp.j)(null, null, ip, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRotateDown" in pp,
            get: pp => pp.keysRotateDown,
            set: (pp, op) => {
              pp.keysRotateDown = op
            }
          },
          metadata: zp
        }, Gp, wp), zp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zp
        })
      })(), pp
    })();
    Dp.b.FreeCameraKeyboardMoveInput = Ip;
    var lp = gp(42143),
      bp = gp(42518);
    let jp = (() => {
      var pp;
      let op, gp, zp = [],
        Op = [],
        Dp = [],
        ap = [];
      return pp = class {
        _applyPointerRotation(pp, op) {
          this._pointerConditions.button = this._currentActiveButton;
          const gp = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!gp || "rotate" !== gp.interaction) return;
          const Zp = gp.pH ?? gp.sensitivity ?? 1 / this.angularSensibility,
            Tp = gp.DH ?? gp.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += pp * Zp, this.camera.cameraRotation.x += op * Tp
        }
        constructor() {
          let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = pp, this.buttons = (0, Zp.n)(this, zp, [0, 1, 2]), this.angularSensibility = ((0, Zp.n)(this, Op), (0, Zp.n)(this, Dp, 2e3)), this._pointerInput = (0, Zp.n)(this, ap), this._previousPosition = null, this.onPointerMovedObservable = new lp.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(pp) {
          pp = Bp.f.BackCompatCameraNoPreventDefault(arguments);
          const op = this.camera.kU(),
            gp = op.getInputElement();
          this._pointerInput || (this._pointerInput = Zp => {
            const Tp = Zp.event,
              zp = "touch" === Tp.pointerType;
            if (!this.touchEnabled && zp) return;
            if (Zp.type !== bp.b.POINTERMOVE && -1 === this.buttons.indexOf(Tp.button)) return;
            const Op = Tp.target;
            if (Zp.type === bp.b.POINTERDOWN) {
              if (zp && -1 !== this._activePointerId || !zp && -1 !== this._currentActiveButton) return;
              this._activePointerId = Tp.pointerId;
              try {
                Op?.setPointerCapture(Tp.pointerId)
              } catch (Dp) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Tp.button), this._previousPosition = {
                x: Tp.clientX,
                y: Tp.clientY
              }, pp || (Tp.preventDefault(), gp && gp.focus()), op.isPointerLock && this._onMouseMove && this._onMouseMove(Zp.event)
            } else if (Zp.type === bp.b.POINTERUP) {
              if (zp && this._activePointerId !== Tp.pointerId || !zp && this._currentActiveButton !== Tp.button) return;
              try {
                Op?.releasePointerCapture(Tp.pointerId)
              } catch (Dp) {}
              this._currentActiveButton = -1, this._previousPosition = null, pp || Tp.preventDefault(), this._activePointerId = -1
            } else if (Zp.type === bp.b.POINTERMOVE && (this._activePointerId === Tp.pointerId || !zp))
              if (op.isPointerLock && this._onMouseMove) this._onMouseMove(Zp.event);
              else if (this._previousPosition) {
              const op = this.camera._calculateHandednessMultiplier(),
                gp = (Tp.clientX - this._previousPosition.x) * op,
                Zp = (Tp.clientY - this._previousPosition.y) * op;
              this._allowCameraRotation && this._applyPointerRotation(gp, Zp), this.onPointerMovedObservable.notifyObservers({
                offsetX: gp,
                offsetY: Zp
              }), this._previousPosition = {
                x: Tp.clientX,
                y: Tp.clientY
              }, pp || Tp.preventDefault()
            }
          }), this._onMouseMove = gp => {
            if (!op.isPointerLock) return;
            const Zp = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(gp.movementX * Zp, gp.movementY * Zp), this._previousPosition = null, pp || gp.preventDefault()
          }, this._observer = this.camera.rK()._inputManager._addCameraPointerObserver(this._pointerInput, bp.b.POINTERDOWN | bp.b.POINTERUP | bp.b.POINTERMOVE), gp && (this._contextMenuBind = pp => this.onContextMenu(pp), gp.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(pp) {
          pp.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.rK()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const pp = this.camera.kU().getInputElement();
              pp && pp.removeEventListener("contextmenu", this._contextMenuBind)
            }
            this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
          }
          this._activePointerId = -1, this._currentActiveButton = -1
        }
        getClassName() {
          return "FreeCameraMouseInput"
        }
        getSimpleName() {
          return "mouse"
        }
      }, (() => {
        const Bp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, Tp.J)()], gp = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: pp => "buttons" in pp,
            get: pp => pp.buttons,
            set: (pp, op) => {
              pp.buttons = op
            }
          },
          metadata: Bp
        }, zp, Op), (0, Zp.j)(null, null, gp, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: pp => "angularSensibility" in pp,
            get: pp => pp.angularSensibility,
            set: (pp, op) => {
              pp.angularSensibility = op
            }
          },
          metadata: Bp
        }, Dp, ap), Bp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bp
        })
      })(), pp
    })();
    Dp.b.FreeCameraMouseInput = jp;
    var qp = gp(42525);
    let Cp = (() => {
      var pp;
      let op, gp, zp, Op = [],
        Dp = [],
        ap = [],
        Ip = [],
        jp = [],
        Cp = [];
      return pp = class {
        constructor() {
          this.wheelPrecisionX = (0, Zp.n)(this, Op, 3), this.wheelPrecisionY = ((0, Zp.n)(this, Dp), (0, Zp.n)(this, ap, 3)), this.wheelPrecisionZ = ((0, Zp.n)(this, Ip), (0, Zp.n)(this, jp, 3)), this.onChangedObservable = ((0, Zp.n)(this, Cp), new lp.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(pp) {
          pp = Bp.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = op => {
            if (op.type !== bp.b.POINTERWHEEL) return;
            const gp = op.event,
              Zp = gp.deltaMode === qp.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Zp * gp.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Zp * gp.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Zp * gp.deltaZ / this._normalize, gp.preventDefault && (pp || gp.preventDefault())
          }, this._observer = this.camera.rK()._inputManager._addCameraPointerObserver(this._wheel, bp.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.rK()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
        }
        checkInputs() {
          this.onChangedObservable.notifyObservers({
            wheelDeltaX: this._wheelDeltaX,
            wheelDeltaY: this._wheelDeltaY,
            wheelDeltaZ: this._wheelDeltaZ
          }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
        }
        getClassName() {
          return "BaseCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
      }, (() => {
        const Bp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, Tp.J)()], gp = [(0, Tp.J)()], zp = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelPrecisionX" in pp,
            get: pp => pp.wheelPrecisionX,
            set: (pp, op) => {
              pp.wheelPrecisionX = op
            }
          },
          metadata: Bp
        }, Op, Dp), (0, Zp.j)(null, null, gp, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelPrecisionY" in pp,
            get: pp => pp.wheelPrecisionY,
            set: (pp, op) => {
              pp.wheelPrecisionY = op
            }
          },
          metadata: Bp
        }, ap, Ip), (0, Zp.j)(null, null, zp, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelPrecisionZ" in pp,
            get: pp => pp.wheelPrecisionZ,
            set: (pp, op) => {
              pp.wheelPrecisionZ = op
            }
          },
          metadata: Bp
        }, jp, Cp), Bp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bp
        })
      })(), pp
    })();
    var ip;
    ! function(pp) {
      pp[pp.MoveRelative = 0] = "MoveRelative", pp[pp.RotateRelative = 1] = "RotateRelative", pp[pp.MoveScene = 2] = "MoveScene"
    }(ip || (ip = {}));
    let Up = (() => {
      var pp;
      let op, gp, Op, Dp, ap, Bp, Ip, lp, bp, jp = Cp,
        qp = [];
      return pp = class extends jp {
        constructor() {
          super(...arguments), this.camera = (0, Zp.n)(this, qp), this._moveRelative = zp.r.Zero(), this._rotateRelative = zp.r.Zero(), this._moveScene = zp.r.Zero(), this._wheelXAction = ip.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ip.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(pp) {
          null === pp && this._wheelXAction !== ip.MoveRelative || (this._wheelXAction = ip.MoveRelative, this._wheelXActionCoordinate = pp)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== ip.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(pp) {
          null === pp && this._wheelYAction !== ip.MoveRelative || (this._wheelYAction = ip.MoveRelative, this._wheelYActionCoordinate = pp)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== ip.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(pp) {
          null === pp && this._wheelZAction !== ip.MoveRelative || (this._wheelZAction = ip.MoveRelative, this._wheelZActionCoordinate = pp)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== ip.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(pp) {
          null === pp && this._wheelXAction !== ip.RotateRelative || (this._wheelXAction = ip.RotateRelative, this._wheelXActionCoordinate = pp)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== ip.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(pp) {
          null === pp && this._wheelYAction !== ip.RotateRelative || (this._wheelYAction = ip.RotateRelative, this._wheelYActionCoordinate = pp)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== ip.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(pp) {
          null === pp && this._wheelZAction !== ip.RotateRelative || (this._wheelZAction = ip.RotateRelative, this._wheelZActionCoordinate = pp)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== ip.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(pp) {
          null === pp && this._wheelXAction !== ip.MoveScene || (this._wheelXAction = ip.MoveScene, this._wheelXActionCoordinate = pp)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== ip.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(pp) {
          null === pp && this._wheelYAction !== ip.MoveScene || (this._wheelYAction = ip.MoveScene, this._wheelYActionCoordinate = pp)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== ip.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(pp) {
          null === pp && this._wheelZAction !== ip.MoveScene || (this._wheelZAction = ip.MoveScene, this._wheelZActionCoordinate = pp)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== ip.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.FQ(0), this._rotateRelative.FQ(0), this._moveScene.FQ(0), this._updateCamera(), this.camera.rK().useRightHandedSystem && (this._moveRelative.z *= -1);
          const pp = zp.c.Zero();
          this.camera.getViewMatrix().invertToRef(pp);
          const op = zp.r.Zero();
          zp.r.TransformNormalToRef(this._moveRelative, pp, op), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(op), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(pp, op, gp) {
          if (0 === pp) return;
          if (null === op || null === gp) return;
          let Zp = null;
          switch (op) {
            case ip.MoveRelative:
              Zp = this._moveRelative;
              break;
            case ip.RotateRelative:
              Zp = this._rotateRelative;
              break;
            case ip.MoveScene:
              Zp = this._moveScene
          }
          switch (gp) {
            case 0:
              Zp.set(pp, 0, 0);
              break;
            case 1:
              Zp.set(0, pp, 0);
              break;
            case 2:
              Zp.set(0, 0, pp)
          }
        }
      }, (() => {
        const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(jp[Symbol.metadata] ?? null) : void 0;
        op = [(0, Tp.J)()], gp = [(0, Tp.J)()], Op = [(0, Tp.J)()], Dp = [(0, Tp.J)()], ap = [(0, Tp.J)()], Bp = [(0, Tp.J)()], Ip = [(0, Tp.J)()], lp = [(0, Tp.J)()], bp = [(0, Tp.J)()], (0, Zp.j)(pp, null, op, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelXMoveRelative" in pp,
            set: (pp, op) => {
              pp.wheelXMoveRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, gp, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelYMoveRelative" in pp,
            set: (pp, op) => {
              pp.wheelYMoveRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, Op, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelZMoveRelative" in pp,
            set: (pp, op) => {
              pp.wheelZMoveRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, Dp, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelXRotateRelative" in pp,
            set: (pp, op) => {
              pp.wheelXRotateRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, ap, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelYRotateRelative" in pp,
            set: (pp, op) => {
              pp.wheelYRotateRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, Bp, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelZRotateRelative" in pp,
            set: (pp, op) => {
              pp.wheelZRotateRelative = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, Ip, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelXMoveScene" in pp,
            set: (pp, op) => {
              pp.wheelXMoveScene = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, lp, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelYMoveScene" in pp,
            set: (pp, op) => {
              pp.wheelYMoveScene = op
            }
          },
          metadata: zp
        }, null, qp), (0, Zp.j)(pp, null, bp, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelZMoveScene" in pp,
            set: (pp, op) => {
              pp.wheelZMoveScene = op
            }
          },
          metadata: zp
        }, null, qp), zp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zp
        })
      })(), pp
    })();
    Dp.b.FreeCameraMouseWheelInput = Up;
    let rp = (() => {
      var pp;
      let op, gp, Op = [],
        Dp = [],
        ap = [],
        Ip = [];
      return pp = class {
        constructor() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = pp, this.touchAngularSensibility = (0, Zp.n)(this, Op, 2e5), this.touchMoveSensibility = ((0, Zp.n)(this, Dp), (0, Zp.n)(this, ap, 250)), this.singleFingerRotate = ((0, Zp.n)(this, Ip), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Bp.f.IsSafari()
        }
        attachControl(pp) {
          pp = Bp.f.BackCompatCameraNoPreventDefault(arguments);
          let op = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = gp => {
              const Zp = gp.event,
                Tp = "mouse" === Zp.pointerType || this._isSafari && "undefined" === typeof Zp.pointerType;
              if (this.allowMouse || !Tp)
                if (gp.type === bp.b.POINTERDOWN) {
                  if (pp || Zp.preventDefault(), this._pointerPressed.push(Zp.pointerId), 1 !== this._pointerPressed.length) return;
                  op = {
                    x: Zp.clientX,
                    y: Zp.clientY
                  }
                } else if (gp.type === bp.b.POINTERUP) {
                pp || Zp.preventDefault();
                const gp = this._pointerPressed.indexOf(Zp.pointerId);
                if (-1 === gp) return;
                if (this._pointerPressed.splice(gp, 1), 0 != gp) return;
                op = null, this._offsetX = null, this._offsetY = null
              } else if (gp.type === bp.b.POINTERMOVE) {
                if (pp || Zp.preventDefault(), !op) return;
                if (0 != this._pointerPressed.indexOf(Zp.pointerId)) return;
                this._offsetX = Zp.clientX - op.x, this._offsetY = -(Zp.clientY - op.y)
              }
            }), this._observer = this.camera.rK()._inputManager._addCameraPointerObserver(this._pointerInput, bp.b.POINTERDOWN | bp.b.POINTERUP | bp.b.POINTERMOVE), this._onLostFocus) {
            const pp = this.camera.kU().getInputElement();
            pp && pp.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.rK()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const pp = this.camera.kU().getInputElement();
              pp && pp.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const pp = this.camera,
            op = pp.movement.input,
            gp = op.getEntry("touch", "rotate"),
            Zp = op.getEntry("touch", "translate"),
            Tp = pp._calculateHandednessMultiplier(),
            Op = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (gp) {
            const op = gp.sensitivity ?? 1 / this.touchAngularSensibility;
            pp.cameraRotation.y = this._offsetX * Tp * op, Op && (pp.cameraRotation.x = -this._offsetY * Tp * op)
          }
          if (!Op && Zp) {
            const op = pp._computeLocalCameraSpeed(),
              gp = Zp.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Tp = zp.l.Gy[0];
            Tp.lgp(0, 0, op * this._offsetY * gp), zp.c.RotationYawPitchRollToRef(pp.rotation.y, pp.rotation.x, 0, pp._cameraRotationMatrix), zp.r.TransformCoordinatesToRef(Tp, pp._cameraRotationMatrix, Tp), pp.cameraDirection.addInPlace(Tp)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, Tp.J)()], gp = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: pp => "touchAngularSensibility" in pp,
            get: pp => pp.touchAngularSensibility,
            set: (pp, op) => {
              pp.touchAngularSensibility = op
            }
          },
          metadata: zp
        }, Op, Dp), (0, Zp.j)(null, null, gp, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: pp => "touchMoveSensibility" in pp,
            get: pp => pp.touchMoveSensibility,
            set: (pp, op) => {
              pp.touchMoveSensibility = op
            }
          },
          metadata: zp
        }, ap, Ip), zp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zp
        })
      })(), pp
    })();
    Dp.b.FreeCameraTouchInput = rp;
    var dp, Vp, vp, Sp = gp(42190);
    class Rp extends Dp.f {
      constructor(pp) {
        super(pp), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Ip), this
      }
      addMouse() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new jp(pp), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Up, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new rp), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(dp = Rp.prototype).addDeviceOrientation ?? (dp.addDeviceOrientation = (0, Sp.f)("FreeCameraInputsManager", "addDeviceOrientation")), (Vp = Rp.prototype).addVirtualJoystick ?? (Vp.addVirtualJoystick = (0, Sp.f)("FreeCameraInputsManager", "addVirtualJoystick")), (vp = Rp.prototype).addGamepad ?? (vp.addGamepad = (0, Sp.f)("FreeCameraInputsManager", "addGamepad"));
    var Fp = gp(42199),
      Ap = gp(42347);
    let yp = (() => {
        var pp;
        let op, gp, Dp, ap, Ip = Op.c,
          lp = [],
          bp = [],
          jp = [],
          qp = [],
          Cp = [],
          ip = [],
          Up = [],
          rp = [];
        return pp = class extends Ip {
          get angularSensibility() {
            const pp = this.inputs.attached.mouse;
            return pp ? pp.angularSensibility : 0
          }
          set angularSensibility(pp) {
            const op = this.inputs.attached.mouse;
            op && (op.angularSensibility = pp)
          }
          get keysUp() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysUp : []
          }
          set keysUp(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysUp = pp)
          }
          get keysUpward() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysUpward : []
          }
          set keysUpward(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysUpward = pp)
          }
          get keysDown() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysDown : []
          }
          set keysDown(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysDown = pp)
          }
          get keysDownward() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysDownward : []
          }
          set keysDownward(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysDownward = pp)
          }
          get keysLeft() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysLeft : []
          }
          set keysLeft(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysLeft = pp)
          }
          get keysRight() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRight : []
          }
          set keysRight(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRight = pp)
          }
          get keysRotateLeft() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRotateLeft : []
          }
          set keysRotateLeft(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRotateLeft = pp)
          }
          get keysRotateRight() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRotateRight : []
          }
          set keysRotateRight(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRotateRight = pp)
          }
          get keysRotateUp() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRotateUp : []
          }
          set keysRotateUp(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRotateUp = pp)
          }
          get keysRotateDown() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRotateDown : []
          }
          set keysRotateDown(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRotateDown = pp)
          }
          constructor(pp, op, gp) {
            var Tp;
            super(pp, op, gp, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Tp = this, this.ellipsoid = (0, Zp.n)(this, lp, new zp.r(.5, 1, .5)), this.ellipsoidOffset = ((0, Zp.n)(this, bp), (0, Zp.n)(this, jp, new zp.r(0, 0, 0))), this.checkCollisions = ((0, Zp.n)(this, qp), (0, Zp.n)(this, Cp, !1)), this.applyGravity = ((0, Zp.n)(this, ip), (0, Zp.n)(this, Up, !1)), this.inputs = (0, Zp.n)(this, rp), this._needMoveForGravity = !1, this._oldPosition = zp.r.Zero(), this._diffPosition = zp.r.Zero(), this._newPosition = zp.r.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(pp, op) {
              let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Tp._newPosition.Ix(op), Tp._newPosition.subtractToRef(Tp._oldPosition, Tp._diffPosition), Tp._diffPosition.length() > Fp.d.CollisionsEpsilon && (Tp.position.addToRef(Tp._diffPosition, Tp._deferredPositionUpdate), Tp._deferOnly ? Tp._deferredUpdated = !0 : Tp.position.Ix(Tp._deferredPositionUpdate), Tp.zq && gp && Tp.zq(gp))
            }, this.inputs = new Rp(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(pp, op) {
            op = Bp.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(op)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new zp.r(0, 0, 0), this.cameraRotation = new zp.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(pp) {
            this._collisionMask = isNaN(pp) ? -1 : pp
          }
          _collideWithWorld(pp) {
            let op;
            op = this.parent ? zp.r.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, op.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const gp = this.rK().collisionCoordinator;
            this._collider || (this._collider = gp.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Zp = pp;
            this.applyGravity && (Zp = pp.add(this.rK().gravity)), gp.getNewPosition(this._oldPosition, Zp, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = zp.r.Zero(), this._transformedDirection = zp.r.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(pp) {
            this._needMoveForGravity = pp
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.rK().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ip[Symbol.metadata] ?? null) : void 0;
          op = [(0, Tp.I)()], gp = [(0, Tp.I)()], Dp = [(0, Tp.J)()], ap = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: pp => "ellipsoid" in pp,
              get: pp => pp.ellipsoid,
              set: (pp, op) => {
                pp.ellipsoid = op
              }
            },
            metadata: zp
          }, lp, bp), (0, Zp.j)(null, null, gp, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "ellipsoidOffset" in pp,
              get: pp => pp.ellipsoidOffset,
              set: (pp, op) => {
                pp.ellipsoidOffset = op
              }
            },
            metadata: zp
          }, jp, qp), (0, Zp.j)(null, null, Dp, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: pp => "checkCollisions" in pp,
              get: pp => pp.checkCollisions,
              set: (pp, op) => {
                pp.checkCollisions = op
              }
            },
            metadata: zp
          }, Cp, ip), (0, Zp.j)(null, null, ap, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: pp => "applyGravity" in pp,
              get: pp => pp.applyGravity,
              set: (pp, op) => {
                pp.applyGravity = op
              }
            },
            metadata: zp
          }, Up, rp), zp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zp
          })
        })(), pp
      })(),
      sp = !1;
    sp || (sp = !0, (0, Ap.g)("BABYLON.FreeCamera", yp))
  },
  42798: (pp, op, gp) => {
    gp.d(op, {
      e: () => vp,
      h: () => Fp
    });
    var Zp = gp(42390),
      Tp = gp(42482),
      zp = gp(42751),
      Op = gp(42806),
      Dp = gp(42649),
      ap = gp(42378),
      Bp = gp(42432),
      Ip = gp(42311),
      lp = gp(42714),
      bp = gp(42711),
      jp = gp(42701),
      qp = gp(42697),
      Cp = gp(42719);
    const ip = {
      effect: null,
      subMesh: null
    };
    class Up extends bp.d {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(pp, op, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Ip.c, this._cachedWorldViewProjectionMatrix = new Ip.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = gp, this._options = {
          needAlphaBlending: !1,
          needAlphaTesting: !1,
          attributes: ["position", "normal", "uv"],
          uniforms: ["worldViewProjection"],
          uniformBuffers: [],
          samplers: [],
          externalTextures: [],
          samplerObjects: [],
          storageBuffers: [],
          defines: [],
          useClipPlane: !1,
          ...Zp
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(pp) {
        this._shaderPath = pp
      }
      get options() {
        return this._options
      }
      get isMultiview() {
        return this._multiview
      }
      getClassName() {
        return "ShaderMaterial"
      }
      needAlphaBlending() {
        return this.alpha < 1 || this._options.needAlphaBlending
      }
      needAlphaTesting() {
        return this._options.needAlphaTesting
      }
      _checkUniform(pp) {
        -1 === this._options.uniforms.indexOf(pp) && this._options.uniforms.push(pp)
      }
      setTexture(pp, op) {
        return -1 === this._options.samplers.indexOf(pp) && this._options.samplers.push(pp), this._textures[pp] = op, this
      }
      setInternalTexture(pp, op) {
        return -1 === this._options.samplers.indexOf(pp) && this._options.samplers.push(pp), this._internalTextures[pp] = op, this
      }
      removeTexture(pp) {
        delete this._textures[pp]
      }
      setTextureArray(pp, op) {
        return -1 === this._options.samplers.indexOf(pp) && this._options.samplers.push(pp), this._checkUniform(pp), this._textureArrays[pp] = op, this
      }
      setExternalTexture(pp, op) {
        return -1 === this._options.externalTextures.indexOf(pp) && this._options.externalTextures.push(pp), this._externalTextures[pp] = op, this
      }
      setFloat(pp, op) {
        return this._checkUniform(pp), this._floats[pp] = op, this
      }
      setInt(pp, op) {
        return this._checkUniform(pp), this._ints[pp] = op, this
      }
      setUInt(pp, op) {
        return this._checkUniform(pp), this._uints[pp] = op, this
      }
      setFloats(pp, op) {
        return this._checkUniform(pp), this._floatsArrays[pp] = op, this
      }
      setColor3(pp, op) {
        return this._checkUniform(pp), this._colors3[pp] = op, this
      }
      setColor3Array(pp, op) {
        return this._checkUniform(pp), this._colors3Arrays[pp] = op.reduce(((pp, op) => (pp.push(op.r, op.g, op.b), pp)), []), this
      }
      setColor4(pp, op) {
        return this._checkUniform(pp), this._colors4[pp] = op, this
      }
      setColor4Array(pp, op) {
        return this._checkUniform(pp), this._colors4Arrays[pp] = op.reduce(((pp, op) => (pp.push(op.r, op.g, op.b, op.a), pp)), []), this
      }
      setVector2(pp, op) {
        return this._checkUniform(pp), this._vectors2[pp] = op, this
      }
      setVector3(pp, op) {
        return this._checkUniform(pp), this._vectors3[pp] = op, this
      }
      setVector4(pp, op) {
        return this._checkUniform(pp), this._vectors4[pp] = op, this
      }
      setQuaternion(pp, op) {
        return this._checkUniform(pp), this._quaternions[pp] = op, this
      }
      setQuaternionArray(pp, op) {
        return this._checkUniform(pp), this._quaternionsArrays[pp] = op.reduce(((pp, op) => (op.toArray(pp, pp.length), pp)), []), this
      }
      setMatrix(pp, op) {
        return this._checkUniform(pp), this._matrices[pp] = op, this
      }
      setMatrices(pp, op) {
        this._checkUniform(pp);
        const gp = new Float32Array(16 * op.length);
        for (let Zp = 0; Zp < op.length; Zp++) {
          op[Zp].copyToArray(gp, 16 * Zp)
        }
        return this._matrixArrays[pp] = gp, this
      }
      setMatrix3x3(pp, op) {
        return this._checkUniform(pp), this._matrices3x3[pp] = op, this
      }
      setMatrix2x2(pp, op) {
        return this._checkUniform(pp), this._matrices2x2[pp] = op, this
      }
      setArray2(pp, op) {
        return this._checkUniform(pp), this._vectors2Arrays[pp] = op, this
      }
      setArray3(pp, op) {
        return this._checkUniform(pp), this._vectors3Arrays[pp] = op, this
      }
      setArray4(pp, op) {
        return this._checkUniform(pp), this._vectors4Arrays[pp] = op, this
      }
      setUniformBuffer(pp, op) {
        return -1 === this._options.uniformBuffers.indexOf(pp) && this._options.uniformBuffers.push(pp), this._uniformBuffers[pp] = op, this
      }
      setTextureSampler(pp, op) {
        return -1 === this._options.samplerObjects.indexOf(pp) && this._options.samplerObjects.push(pp), this._textureSamplers[pp] = op, this
      }
      setStorageBuffer(pp, op) {
        return -1 === this._options.storageBuffers.indexOf(pp) && this._options.storageBuffers.push(pp), this._storageBuffers[pp] = op, this
      }
      setDefine(pp, op) {
        const gp = pp.trimEnd() + " ",
          Zp = this.options.defines.findIndex((op => op === pp || op.startsWith(gp)));
        return Zp >= 0 && this.options.defines.splice(Zp, 1), ("boolean" !== typeof op || op) && this.options.defines.push(gp + op), this
      }
      isReadyForSubMesh(pp, op, gp) {
        return this.isReady(pp, gp, op)
      }
      isReady(pp, op, gp) {
        const Zp = gp && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const pp = Zp ? gp._drawWrapper : this._drawWrapper;
          if (pp.effect && pp._wasPreviouslyReady && pp._wasPreviouslyUsingInstances === op) return !0
        }
        const zp = this.rK(),
          Op = zp.kU(),
          Dp = [],
          ap = [];
        let Ip = null,
          bp = this._shaderPath,
          Up = this._options.uniforms,
          rp = this._options.uniformBuffers,
          dp = this._options.samplers;
        Op.getCaps().multiview && zp.activeCamera && zp.activeCamera.outputRenderTarget && zp.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Dp.push("#define MULTIVIEW"), -1 !== Up.indexOf("viewProjection") && -1 === Up.indexOf("viewProjectionR") && Up.push("viewProjectionR"));
        for (let Tp = 0; Tp < this._options.defines.length; Tp++) {
          const pp = 0 === this._options.defines[Tp].indexOf("#define") ? this._options.defines[Tp] : `#define ${this._options.defines[Tp]}`;
          Dp.push(pp)
        }
        for (let Tp = 0; Tp < this._options.attributes.length; Tp++) ap.push(this._options.attributes[Tp]);
        if (pp && pp.isVerticesDataPresent(Tp.i.ColorKind) && (-1 === ap.indexOf(Tp.i.ColorKind) && ap.push(Tp.i.ColorKind), Dp.push("#define VERTEXCOLOR")), op && (Dp.push("#define INSTANCES"), (0, qp.tb)(ap, this._materialHelperNeedsPreviousMatrices), pp?.hasThinInstances && (Dp.push("#define THIN_INSTANCES"), pp && pp.isVerticesDataPresent(Tp.i.ColorInstanceKind) && (ap.push(Tp.i.ColorInstanceKind), Dp.push("#define INSTANCESCOLOR")))), pp && pp.useBones && pp.computeBonesUsingShaders && pp.skeleton) {
          ap.push(Tp.i.MatricesIndicesKind), ap.push(Tp.i.MatricesWeightsKind), pp.numBoneInfluencers > 4 && (ap.push(Tp.i.MatricesIndicesExtraKind), ap.push(Tp.i.MatricesWeightsExtraKind));
          const op = pp.skeleton;
          Dp.push("#define NUM_BONE_INFLUENCERS " + pp.numBoneInfluencers), Ip = new lp.b, Ip.addCPUSkinningFallback(0, pp), op.isUsingTextureForMatrices ? (Dp.push("#define BONETEXTURE"), -1 === Up.indexOf("boneTextureInfo") && Up.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Dp.push("#define BonesPerMesh " + (op.bones.length + 1)), -1 === Up.indexOf("mBones") && Up.push("mBones"))
        } else Dp.push("#define NUM_BONE_INFLUENCERS 0");
        let Vp = 0;
        const vp = pp ? pp.morphTargetManager : null;
        if (vp) {
          const op = -1 !== Dp.indexOf("#define UV1"),
            gp = -1 !== Dp.indexOf("#define UV2"),
            Zp = -1 !== Dp.indexOf("#define TANGENT"),
            Tp = -1 !== Dp.indexOf("#define NORMAL"),
            zp = -1 !== Dp.indexOf("#define VERTEXCOLOR");
          Vp = (0, qp.K)(vp, Dp, ap, pp, !0, Tp, Zp, op, gp, zp), vp.isUsingTextureForTargets && (-1 === Up.indexOf("morphTargetTextureIndices") && Up.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Vp > 0 && (Up = Up.slice(), Up.push("morphTargetInfluences"), Up.push("morphTargetCount"), Up.push("morphTargetTextureInfo"), Up.push("morphTargetTextureIndices"))
        } else Dp.push("#define NUM_MORPH_INFLUENCERS 0");
        if (pp) {
          const gp = pp.bakedVertexAnimationManager;
          gp && gp.isEnabled && (Dp.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Up.indexOf("bakedVertexAnimationSettings") && Up.push("bakedVertexAnimationSettings"), -1 === Up.indexOf("bakedVertexAnimationTextureSizeInverted") && Up.push("bakedVertexAnimationTextureSizeInverted"), -1 === Up.indexOf("bakedVertexAnimationTime") && Up.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), op && ap.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Tp in this._textures)
          if (!this._textures[Tp].isReady()) return !1;
        for (const Tp in this._internalTextures)
          if (!this._internalTextures[Tp].isReady) return !1;
        pp && this.needAlphaTestingForMesh(pp) && Dp.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, jp.c)(Up), (0, jp.l)(this, zp, Dp)), zp.fogEnabled && pp?.applyFog && zp.fogMode !== Bp.f.FOGMODE_NONE && (Dp.push("#define FOG"), -1 === Up.indexOf("view") && Up.push("view"), -1 === Up.indexOf("vFogInfos") && Up.push("vFogInfos"), -1 === Up.indexOf("vFogColor") && Up.push("vFogColor")), this._useLogarithmicDepth && (Dp.push("#define LOGARITHMICDEPTH"), -1 === Up.indexOf("logarithmicDepthConstant") && Up.push("logarithmicDepthConstant"));
        const Sp = gp ? gp.getRenderingMesh() : pp;
        if (Sp && this.useVertexPulling) {
          const pp = Sp.geometry;
          pp && (this._vertexPullingMetadata = (0, Cp.i)(pp), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((pp, op) => {
            Up.push(`vp_${op}_info`)
          }))), Dp.push("#define USE_VERTEX_PULLING");
          const op = Sp.geometry?.getIndexBuffer();
          op && !Sp.isUnIndexed && (Dp.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), op.is32Bits && Dp.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Up = Up.slice(), rp = rp.slice(), dp = dp.slice(), bp = this.customShaderNameResolve(this.name, Up, rp, dp, Dp, ap));
        const Rp = Zp ? gp._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Fp = Rp?.effect ?? null,
          Ap = Rp?.defines ?? null,
          yp = Dp.join("\n");
        let sp = Fp;
        return Ap !== yp && (sp = Op.createEffect(bp, {
          attributes: ap,
          uniformsNames: Up,
          uniformBuffersNames: rp,
          samplers: dp,
          defines: yp,
          fallbacks: Ip,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Vp
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Op), Zp ? gp.setEffect(sp, yp, this._materialContext) : Rp && Rp.setEffect(sp, yp), this._onEffectCreatedObservable && (ip.effect = sp, ip.subMesh = gp ?? pp?.Ey[0] ?? null, this._onEffectCreatedObservable.notifyObservers(ip))), Rp._wasPreviouslyUsingInstances = !!op, !!sp?.isReady() && (Fp !== sp && zp.resetCachedMaterial(), Rp._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(pp, op) {
        const gp = op ?? this.getEffect();
        if (!gp) return;
        const Zp = this._options.uniforms; - 1 !== Zp.indexOf("world") && gp.setMatrix("world", pp);
        const Tp = this.rK(); - 1 !== Zp.indexOf("worldView") && (pp.multiplyToRef(Tp.getViewMatrix(), this._cachedWorldViewMatrix), gp.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Zp.indexOf("worldViewProjection") && (pp.multiplyToRef(Tp.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), gp.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Zp.indexOf("view") && gp.setMatrix("view", Tp.getViewMatrix())
      }
      bindForSubMesh(pp, op, gp) {
        this.bind(pp, op, gp._drawWrapperOverride?.effect, gp)
      }
      bind(pp, op, gp, Zp) {
        const Tp = Zp && this._storeEffectOnSubMeshes,
          zp = gp ?? (Tp ? Zp.effect : this.getEffect());
        if (!zp) return;
        const Op = this.rK();
        this._activeEffect = zp, this.bindOnlyWorldMatrix(pp, gp);
        const Dp = this._options.uniformBuffers;
        let ap = !1;
        if (zp && Dp && Dp.length > 0 && Op.kU().supportsUniformBuffers)
          for (let Ip = 0; Ip < Dp.length; ++Ip) {
            switch (Dp[Ip]) {
              case "Mesh":
                op && (op.getMeshUniformBuffer().bindToEffect(zp, "Mesh"), op.transferToEffect(pp));
                break;
              case "Scene":
                (0, qp.u)(zp, Op.getSceneUniformBuffer()), Op.finalizeSceneUbo(), ap = !0
            }
          }
        const Bp = op && Tp ? this._mustRebind(Op, zp, Zp, op.visibility) : Op.getCachedMaterial() !== this;
        if (zp && Bp) {
          let pp;
          for (pp in ap || -1 === this._options.uniforms.indexOf("view") || zp.setMatrix("view", Op.getViewMatrix()), ap || -1 === this._options.uniforms.indexOf("projection") || zp.setMatrix("projection", Op.getProjectionMatrix()), ap || -1 === this._options.uniforms.indexOf("viewProjection") || (zp.setMatrix("viewProjection", Op.getTransformMatrix()), this._multiview && zp.setMatrix("viewProjectionR", Op._transformMatrixR)), Op.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && zp.setVector3("cameraPosition", Op.activeCamera.globalPosition), (0, qp.i)(op, zp), (0, jp.f)(zp, this, Op), this._vertexPullingMetadata && (0, Cp.e)(zp, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, qp.p)(Tp ? Zp.materialDefines : zp.defines, zp, Op), op && (0, qp.l)(Op, op, zp), this._textures) zp.setTexture(pp, this._textures[pp]);
          for (pp in this._internalTextures) zp._bindTexture(pp, this._internalTextures[pp]);
          for (pp in this._textureArrays) zp.setTextureArray(pp, this._textureArrays[pp]);
          for (pp in this._ints) zp.setInt(pp, this._ints[pp]);
          for (pp in this._uints) zp.setUInt(pp, this._uints[pp]);
          for (pp in this._floats) zp.setFloat(pp, this._floats[pp]);
          for (pp in this._floatsArrays) zp.setArray(pp, this._floatsArrays[pp]);
          for (pp in this._colors3) zp.setColor3(pp, this._colors3[pp]);
          for (pp in this._colors3Arrays) zp.setArray3(pp, this._colors3Arrays[pp]);
          for (pp in this._colors4) {
            const op = this._colors4[pp];
            zp.setFloat4(pp, op.r, op.g, op.b, op.a)
          }
          for (pp in this._colors4Arrays) zp.setArray4(pp, this._colors4Arrays[pp]);
          for (pp in this._vectors2) zp.setVector2(pp, this._vectors2[pp]);
          for (pp in this._vectors3) zp.setVector3(pp, this._vectors3[pp]);
          for (pp in this._vectors4) zp.setVector4(pp, this._vectors4[pp]);
          for (pp in this._quaternions) zp.setQuaternion(pp, this._quaternions[pp]);
          for (pp in this._matrices) zp.setMatrix(pp, this._matrices[pp]);
          for (pp in this._matrixArrays) zp.setMatrices(pp, this._matrixArrays[pp]);
          for (pp in this._matrices3x3) zp.setMatrix3x3(pp, this._matrices3x3[pp]);
          for (pp in this._matrices2x2) zp.setMatrix2x2(pp, this._matrices2x2[pp]);
          for (pp in this._vectors2Arrays) zp.setArray2(pp, this._vectors2Arrays[pp]);
          for (pp in this._vectors3Arrays) zp.setArray3(pp, this._vectors3Arrays[pp]);
          for (pp in this._vectors4Arrays) zp.setArray4(pp, this._vectors4Arrays[pp]);
          for (pp in this._quaternionsArrays) zp.setArray4(pp, this._quaternionsArrays[pp]);
          for (pp in this._uniformBuffers) {
            const op = this._uniformBuffers[pp].getBuffer();
            op && zp.bindUniformBuffer(op, pp)
          }
          const gp = Op.kU(),
            Dp = gp.setExternalTexture;
          if (Dp)
            for (pp in this._externalTextures) Dp.call(gp, pp, this._externalTextures[pp]);
          const Bp = gp.setTextureSampler;
          if (Bp)
            for (pp in this._textureSamplers) Bp.call(gp, pp, this._textureSamplers[pp]);
          const Ip = gp.setStorageBuffer;
          if (Ip)
            for (pp in this._storageBuffers) Ip.call(gp, pp, this._storageBuffers[pp])
        }
        if (zp && op && (Bp || !this.isFrozen)) {
          (0, qp.r)(op, zp), op.morphTargetManager && op.morphTargetManager.isUsingTextureForTargets && op.morphTargetManager._bind(zp);
          const pp = op.bakedVertexAnimationManager;
          if (pp && pp.isEnabled) {
            const pp = Tp ? Zp._drawWrapper : this._drawWrapper;
            op.bakedVertexAnimationManager?.bind(zp, !!pp._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(op, zp, Zp)
      }
      getActiveTextures() {
        const pp = super.getActiveTextures();
        for (const op in this._textures) pp.push(this._textures[op]);
        for (const op in this._textureArrays) {
          const gp = this._textureArrays[op];
          for (let op = 0; op < gp.length; op++) pp.push(gp[op])
        }
        return pp
      }
      hasTexture(pp) {
        if (super.hasTexture(pp)) return !0;
        for (const gp in this._textures)
          if (this._textures[gp] === pp) return !0;
        const op = pp.getInternalTexture();
        for (const gp in this._internalTextures)
          if (this._internalTextures[gp] === op) return !0;
        for (const gp in this._textureArrays) {
          const op = this._textureArrays[gp];
          for (let gp = 0; gp < op.length; gp++)
            if (op[gp] === pp) return !0
        }
        return !1
      }
      clone(pp) {
        const op = ap.d.Clone((() => new Up(pp, this.rK(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        op.name = pp, op.id = pp, "object" === typeof op._shaderPath && (op._shaderPath = {
          ...op._shaderPath
        }), this._options = {
          ...this._options
        };
        const gp = Object.keys(this._options);
        for (const Zp of gp) {
          const pp = this._options[Zp];
          Array.isArray(pp) && (this._options[Zp] = pp.slice(0))
        }
        this.stencil.copyTo(op.stencil);
        for (const Zp in this._textures) op.setTexture(Zp, this._textures[Zp]);
        for (const Zp in this._internalTextures) op.setInternalTexture(Zp, this._internalTextures[Zp]);
        for (const Zp in this._textureArrays) op.setTextureArray(Zp, this._textureArrays[Zp]);
        for (const Zp in this._externalTextures) op.setExternalTexture(Zp, this._externalTextures[Zp]);
        for (const Zp in this._ints) op.setInt(Zp, this._ints[Zp]);
        for (const Zp in this._uints) op.setUInt(Zp, this._uints[Zp]);
        for (const Zp in this._floats) op.setFloat(Zp, this._floats[Zp]);
        for (const Zp in this._floatsArrays) op.setFloats(Zp, this._floatsArrays[Zp]);
        for (const Zp in this._colors3) op.setColor3(Zp, this._colors3[Zp]);
        for (const Zp in this._colors3Arrays) op._colors3Arrays[Zp] = this._colors3Arrays[Zp];
        for (const Zp in this._colors4) op.setColor4(Zp, this._colors4[Zp]);
        for (const Zp in this._colors4Arrays) op._colors4Arrays[Zp] = this._colors4Arrays[Zp];
        for (const Zp in this._vectors2) op.setVector2(Zp, this._vectors2[Zp]);
        for (const Zp in this._vectors3) op.setVector3(Zp, this._vectors3[Zp]);
        for (const Zp in this._vectors4) op.setVector4(Zp, this._vectors4[Zp]);
        for (const Zp in this._quaternions) op.setQuaternion(Zp, this._quaternions[Zp]);
        for (const Zp in this._quaternionsArrays) op._quaternionsArrays[Zp] = this._quaternionsArrays[Zp];
        for (const Zp in this._matrices) op.setMatrix(Zp, this._matrices[Zp]);
        for (const Zp in this._matrixArrays) op._matrixArrays[Zp] = this._matrixArrays[Zp].slice();
        for (const Zp in this._matrices3x3) op.setMatrix3x3(Zp, this._matrices3x3[Zp]);
        for (const Zp in this._matrices2x2) op.setMatrix2x2(Zp, this._matrices2x2[Zp]);
        for (const Zp in this._vectors2Arrays) op.setArray2(Zp, this._vectors2Arrays[Zp]);
        for (const Zp in this._vectors3Arrays) op.setArray3(Zp, this._vectors3Arrays[Zp]);
        for (const Zp in this._vectors4Arrays) op.setArray4(Zp, this._vectors4Arrays[Zp]);
        for (const Zp in this._uniformBuffers) op.setUniformBuffer(Zp, this._uniformBuffers[Zp]);
        for (const Zp in this._textureSamplers) op.setTextureSampler(Zp, this._textureSamplers[Zp]);
        for (const Zp in this._storageBuffers) op.setStorageBuffer(Zp, this._storageBuffers[Zp]);
        return op
      }
      dispose(pp, op, gp) {
        if (op) {
          let pp;
          for (pp in this._textures) this._textures[pp].dispose();
          for (pp in this._internalTextures) this._internalTextures[pp].dispose();
          for (pp in this._textureArrays) {
            const op = this._textureArrays[pp];
            for (let pp = 0; pp < op.length; pp++) op[pp].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(pp, op, gp)
      }
      serialize() {
        const pp = ap.d.Serialize(this);
        let op;
        for (op in pp.customType = "BABYLON.ShaderMaterial", pp.uniqueId = this.uniqueId, pp.options = this._options, pp.shaderPath = this._shaderPath, pp.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, pp.stencil = this.stencil.serialize(), pp.textures = {}, this._textures) pp.textures[op] = this._textures[op].serialize();
        for (op in pp.textureArrays = {}, this._textureArrays) {
          pp.textureArrays[op] = [];
          const gp = this._textureArrays[op];
          for (let Zp = 0; Zp < gp.length; Zp++) pp.textureArrays[op].push(gp[Zp].serialize())
        }
        for (op in pp.ints = {}, this._ints) pp.ints[op] = this._ints[op];
        for (op in pp.uints = {}, this._uints) pp.uints[op] = this._uints[op];
        for (op in pp.floats = {}, this._floats) pp.floats[op] = this._floats[op];
        for (op in pp.floatsArrays = {}, this._floatsArrays) pp.floatsArrays[op] = this._floatsArrays[op];
        for (op in pp.colors3 = {}, this._colors3) {
          const gp = this._colors3[op];
          pp.colors3[op] = [gp.r, gp.g, gp.b]
        }
        for (op in pp.colors3Arrays = {}, this._colors3Arrays) pp.colors3Arrays[op] = this._colors3Arrays[op];
        for (op in pp.colors4 = {}, this._colors4) {
          const gp = this._colors4[op];
          pp.colors4[op] = [gp.r, gp.g, gp.b, gp.a]
        }
        for (op in pp.colors4Arrays = {}, this._colors4Arrays) pp.colors4Arrays[op] = this._colors4Arrays[op];
        for (op in pp.vectors2 = {}, this._vectors2) {
          const gp = this._vectors2[op];
          pp.vectors2[op] = [gp.x, gp.y]
        }
        for (op in pp.vectors3 = {}, this._vectors3) {
          const gp = this._vectors3[op];
          pp.vectors3[op] = [gp.x, gp.y, gp.z]
        }
        for (op in pp.vectors4 = {}, this._vectors4) {
          const gp = this._vectors4[op];
          pp.vectors4[op] = [gp.x, gp.y, gp.z, gp.w]
        }
        for (op in pp.quaternions = {}, this._quaternions) pp.quaternions[op] = this._quaternions[op].Dgp();
        for (op in pp.matrices = {}, this._matrices) pp.matrices[op] = this._matrices[op].Dgp();
        for (op in pp.matrixArray = {}, this._matrixArrays) pp.matrixArray[op] = this._matrixArrays[op];
        for (op in pp.matrices3x3 = {}, this._matrices3x3) pp.matrices3x3[op] = this._matrices3x3[op];
        for (op in pp.matrices2x2 = {}, this._matrices2x2) pp.matrices2x2[op] = this._matrices2x2[op];
        for (op in pp.vectors2Arrays = {}, this._vectors2Arrays) pp.vectors2Arrays[op] = this._vectors2Arrays[op];
        for (op in pp.vectors3Arrays = {}, this._vectors3Arrays) pp.vectors3Arrays[op] = this._vectors3Arrays[op];
        for (op in pp.vectors4Arrays = {}, this._vectors4Arrays) pp.vectors4Arrays[op] = this._vectors4Arrays[op];
        for (op in pp.quaternionsArrays = {}, this._quaternionsArrays) pp.quaternionsArrays[op] = this._quaternionsArrays[op];
        return pp
      }
    }
    Up.SnippetUrl = "https://snippet.babylonjs.com";
    var rp, dp, Vp = gp(42190);
    class vp extends zp.c {
      _isShaderMaterial(pp) {
        return !!pp && "ShaderMaterial" === pp.getClassName()
      }
      constructor(pp) {
        let op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          zp = arguments.length > 5 ? arguments[5] : void 0,
          Op = arguments.length > 6 ? arguments[6] : void 0,
          Dp = arguments.length > 7 ? arguments[7] : void 0;
        super(pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, op, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = zp, this.useVertexAlpha = Op, this.color = new Zp.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, op && (this.color = op.color.clone(), this.alpha = op.alpha, this.useVertexColor = op.useVertexColor, this.useVertexAlpha = op.useVertexAlpha), this.intersectionThreshold = .1;
        const ap = {
          attributes: [Tp.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? ap.defines.push("#define VERTEXALPHA") : ap.needAlphaBlending = !1, this.useVertexColor ? (ap.defines.push("#define VERTEXCOLOR"), ap.attributes.push(Tp.i.ColorKind)) : (ap.uniforms.push("color"), this._color4 = new Zp.c), Dp) this.material = Dp;
        else {
          this.rK().kU().isWebGPU && !vp.ForceGLSL && (this._shaderLanguage = 1), ap.shaderLanguage = this._shaderLanguage, ap.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([gp.e(385).then((() => gp(55531))), gp.e(388).then((() => gp(55535)))]) : await Promise.all([gp.e(375).then((() => gp(55543))), gp.e(378).then((() => gp(55546)))])
          };
          const pp = new Up("colorShader", this.rK(), "color", ap, !1);
          pp.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(pp)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(pp) {
        const op = this.material;
        if (op === pp) return;
        const gp = op && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(pp), gp && op?.dispose()
      }
      _setInternalMaterial(pp) {
        this._setMaterial(pp), this.material && (this.material.fillMode = Dp.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(pp) {}
      _bind(pp, op) {
        if (!this._geometry) return this;
        const gp = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(op, gp) : this._geometry._bind(op, gp, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: pp,
            g: op,
            b: gp
          } = this.color;
          this._color4.set(pp, op, gp, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(pp, op, gp) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Zp = this.rK().kU();
        return this._unIndexed ? Zp.drawArraysType(Dp.b.LineListDrawMode, pp.verticesStart, pp.verticesCount, gp) : Zp.drawElementsType(Dp.b.LineListDrawMode, pp.indexStart, pp.indexCount, gp), this
      }
      dispose(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || op) && this.material?.dispose(!1, !1, !0), super.dispose(pp)
      }
      clone(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        if (op && void 0 === op._addToSceneRootNodes) {
          const gp = op;
          return gp.source = this, new vp(pp, this.rK(), gp.parent, gp.source, gp.doNotCloneChildren)
        }
        return new vp(pp, this.rK(), op, this, gp)
      }
      createInstance(pp) {
        const op = new Sp(pp, this);
        if (this.PZp) {
          op.PZp = {};
          for (const pp in this.PZp) op.PZp[pp] = this.PZp[pp]
        }
        return op
      }
      serialize(pp) {
        super.serialize(pp), pp.color = this.color.Dgp(), pp.alpha = this.alpha
      }
      static Parse(pp, op) {
        const gp = new vp(pp.name, op);
        return gp.color = Zp.b.FromArray(pp.color), gp.alpha = pp.alpha, gp
      }
    }
    vp.ForceGLSL = !1;
    class Sp extends Op.e {
      constructor(pp, op) {
        super(pp, op), this.intersectionThreshold = op.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Rp = !1;

    function Fp() {
      Rp || (Rp = !0, zp.c._LinesMeshParser = (pp, op) => vp.Parse(pp, op))
    }(rp = vp.prototype).enableEdgesRendering ?? (rp.enableEdgesRendering = (0, Vp.f)("LinesMesh", "enableEdgesRendering")), (dp = Sp.prototype).enableEdgesRendering ?? (dp.enableEdgesRendering = (0, Vp.f)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);