export const id = 306;
export const ids = [306];
export const modules = {
  41770: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Qx
    });
    var Kx = Hx(41556),
      rx = Hx(41563),
      vx = Hx(41527),
      Bx = Hx(41774),
      ox = Hx(41814),
      fx = Hx(41736),
      cx = Hx(41636);
    let Tx = (() => {
      var xx;
      let Ex, Hx, Bx, ox, Tx, px, hx, Px, Zx, jx, Yx, Sx = [],
        dx = [],
        Gx = [],
        ux = [],
        ax = [],
        Rx = [],
        tx = [],
        Ax = [],
        bx = [],
        Qx = [],
        nx = [],
        wx = [],
        Dx = [],
        Fx = [],
        Xx = [],
        qx = [],
        gx = [],
        Vx = [],
        Ix = [],
        lx = [],
        yx = [],
        Ux = [];
      return xx = class {
        constructor() {
          this.keysUp = (0, Kx.j)(this, Sx, [38]), this.keysUpward = ((0, Kx.j)(this, dx), (0, Kx.j)(this, Gx, [33])), this.keysDown = ((0, Kx.j)(this, ux), (0, Kx.j)(this, ax, [40])), this.keysDownward = ((0, Kx.j)(this, Rx), (0, Kx.j)(this, tx, [34])), this.keysLeft = ((0, Kx.j)(this, Ax), (0, Kx.j)(this, bx, [37])), this.keysRight = ((0, Kx.j)(this, Qx), (0, Kx.j)(this, nx, [39])), this.rotationSpeed = ((0, Kx.j)(this, wx), (0, Kx.j)(this, Dx, .5)), this.keysRotateLeft = ((0, Kx.j)(this, Fx), (0, Kx.j)(this, Xx, [])), this.keysRotateRight = ((0, Kx.j)(this, qx), (0, Kx.j)(this, gx, [])), this.keysRotateUp = ((0, Kx.j)(this, Vx), (0, Kx.j)(this, Ix, [])), this.keysRotateDown = ((0, Kx.j)(this, lx), (0, Kx.j)(this, yx, [])), this._keys = ((0, Kx.j)(this, Ux), new Array)
        }
        attachControl(xx) {
          xx = cx.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.r_(), this._engine = this._scene.bS(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Ex => {
            const Hx = Ex.event;
            if (!Hx.metaKey)
              if (Ex.type === fx.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(Hx.keyCode) || -1 !== this.keysRotateLeft.indexOf(Hx.keyCode) || -1 !== this.keysRotateRight.indexOf(Hx.keyCode) || -1 !== this.keysRotateUp.indexOf(Hx.keyCode) || -1 !== this.keysRotateDown.indexOf(Hx.keyCode)) {
                  -1 === this._keys.indexOf(Hx.keyCode) && this._keys.push(Hx.keyCode), xx || Hx.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(Hx.keyCode) || -1 !== this.keysRotateLeft.indexOf(Hx.keyCode) || -1 !== this.keysRotateRight.indexOf(Hx.keyCode) || -1 !== this.keysRotateUp.indexOf(Hx.keyCode) || -1 !== this.keysRotateDown.indexOf(Hx.keyCode)) {
              const Ex = this._keys.indexOf(Hx.keyCode);
              Ex >= 0 && this._keys.splice(Ex, 1), xx || Hx.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              Ex = xx.movement.input,
              Hx = Ex.getEntry("keyboard", "translate"),
              Kx = Ex.getEntry("keyboard", "rotate"),
              rx = Kx?.sensitivity ?? 1,
              Bx = xx._localDirection.jHx(0, 0, 0);
            for (let vx = 0; vx < this._keys.length; vx++) {
              const Ex = this._keys[vx]; - 1 !== this.keysLeft.indexOf(Ex) ? Bx.x -= 1 : -1 !== this.keysUp.indexOf(Ex) ? Bx.z += 1 : -1 !== this.keysRight.indexOf(Ex) ? Bx.x += 1 : -1 !== this.keysDown.indexOf(Ex) ? Bx.z -= 1 : -1 !== this.keysUpward.indexOf(Ex) ? Bx.y += 1 : -1 !== this.keysDownward.indexOf(Ex) ? Bx.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Ex) ? Kx && (xx.cameraRotation.y -= this._getLocalRotation() * rx) : -1 !== this.keysRotateRight.indexOf(Ex) ? Kx && (xx.cameraRotation.y += this._getLocalRotation() * rx) : -1 !== this.keysRotateUp.indexOf(Ex) ? Kx && (xx.cameraRotation.x -= this._getLocalRotation() * rx) : -1 !== this.keysRotateDown.indexOf(Ex) && Kx && (xx.cameraRotation.x += this._getLocalRotation() * rx)
            }
            if (Hx && (0 !== Bx.x || 0 !== Bx.y || 0 !== Bx.z)) {
              const Ex = xx._computeLocalCameraSpeed() * (Hx.sensitivity ?? 1);
              Bx.normalize().scaleInPlace(Ex), xx.r_().useRightHandedSystem && (Bx.z *= -1), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), vx.m.TransformNormalToRef(Bx, xx._cameraTransformMatrix, xx._transformedDirection), xx.cameraDirection.addInPlace(xx._transformedDirection)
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
          const xx = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * xx
        }
      }, (() => {
        const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], Bx = [(0, rx.H)()], ox = [(0, rx.H)()], Tx = [(0, rx.H)()], px = [(0, rx.H)()], hx = [(0, rx.H)()], Px = [(0, rx.H)()], Zx = [(0, rx.H)()], jx = [(0, rx.H)()], Yx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, Ex) => {
              xx.keysUp = Ex
            }
          },
          metadata: vx
        }, Sx, dx), (0, Kx.g)(null, null, Hx, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUpward" in xx,
            get: xx => xx.keysUpward,
            set: (xx, Ex) => {
              xx.keysUpward = Ex
            }
          },
          metadata: vx
        }, Gx, ux), (0, Kx.g)(null, null, Bx, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, Ex) => {
              xx.keysDown = Ex
            }
          },
          metadata: vx
        }, ax, Rx), (0, Kx.g)(null, null, ox, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDownward" in xx,
            get: xx => xx.keysDownward,
            set: (xx, Ex) => {
              xx.keysDownward = Ex
            }
          },
          metadata: vx
        }, tx, Ax), (0, Kx.g)(null, null, Tx, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, Ex) => {
              xx.keysLeft = Ex
            }
          },
          metadata: vx
        }, bx, Qx), (0, Kx.g)(null, null, px, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, Ex) => {
              xx.keysRight = Ex
            }
          },
          metadata: vx
        }, nx, wx), (0, Kx.g)(null, null, hx, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "rotationSpeed" in xx,
            get: xx => xx.rotationSpeed,
            set: (xx, Ex) => {
              xx.rotationSpeed = Ex
            }
          },
          metadata: vx
        }, Dx, Fx), (0, Kx.g)(null, null, Px, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateLeft" in xx,
            get: xx => xx.keysRotateLeft,
            set: (xx, Ex) => {
              xx.keysRotateLeft = Ex
            }
          },
          metadata: vx
        }, Xx, qx), (0, Kx.g)(null, null, Zx, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateRight" in xx,
            get: xx => xx.keysRotateRight,
            set: (xx, Ex) => {
              xx.keysRotateRight = Ex
            }
          },
          metadata: vx
        }, gx, Vx), (0, Kx.g)(null, null, jx, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateUp" in xx,
            get: xx => xx.keysRotateUp,
            set: (xx, Ex) => {
              xx.keysRotateUp = Ex
            }
          },
          metadata: vx
        }, Ix, lx), (0, Kx.g)(null, null, Yx, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateDown" in xx,
            get: xx => xx.keysRotateDown,
            set: (xx, Ex) => {
              xx.keysRotateDown = Ex
            }
          },
          metadata: vx
        }, yx, Ux), vx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vx
        })
      })(), xx
    })();
    ox.c.FreeCameraKeyboardMoveInput = Tx;
    var px = Hx(41363),
      hx = Hx(41728);
    let Px = (() => {
      var xx;
      let Ex, Hx, vx = [],
        Bx = [],
        ox = [],
        fx = [];
      return xx = class {
        _applyPointerRotation(xx, Ex) {
          this._pointerConditions.button = this._currentActiveButton;
          const Hx = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Hx || "rotate" !== Hx.interaction) return;
          const Kx = Hx.iL ?? Hx.sensitivity ?? 1 / this.angularSensibility,
            rx = Hx.sL ?? Hx.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += xx * Kx, this.camera.cameraRotation.x += Ex * rx
        }
        constructor() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = xx, this.buttons = (0, Kx.j)(this, vx, [0, 1, 2]), this.angularSensibility = ((0, Kx.j)(this, Bx), (0, Kx.j)(this, ox, 2e3)), this._pointerInput = (0, Kx.j)(this, fx), this._previousPosition = null, this.onPointerMovedObservable = new px.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(xx) {
          xx = cx.e.BackCompatCameraNoPreventDefault(arguments);
          const Ex = this.camera.bS(),
            Hx = Ex.getInputElement();
          this._pointerInput || (this._pointerInput = Kx => {
            const rx = Kx.event,
              vx = "touch" === rx.pointerType;
            if (!this.touchEnabled && vx) return;
            if (Kx.type !== hx.c.POINTERMOVE && -1 === this.buttons.indexOf(rx.button)) return;
            const Bx = rx.target;
            if (Kx.type === hx.c.POINTERDOWN) {
              if (vx && -1 !== this._activePointerId || !vx && -1 !== this._currentActiveButton) return;
              this._activePointerId = rx.pointerId;
              try {
                Bx?.setPointerCapture(rx.pointerId)
              } catch (ox) {} - 1 === this._currentActiveButton && (this._currentActiveButton = rx.button), this._previousPosition = {
                x: rx.clientX,
                y: rx.clientY
              }, xx || (rx.preventDefault(), Hx && Hx.focus()), Ex.isPointerLock && this._onMouseMove && this._onMouseMove(Kx.event)
            } else if (Kx.type === hx.c.POINTERUP) {
              if (vx && this._activePointerId !== rx.pointerId || !vx && this._currentActiveButton !== rx.button) return;
              try {
                Bx?.releasePointerCapture(rx.pointerId)
              } catch (ox) {}
              this._currentActiveButton = -1, this._previousPosition = null, xx || rx.preventDefault(), this._activePointerId = -1
            } else if (Kx.type === hx.c.POINTERMOVE && (this._activePointerId === rx.pointerId || !vx))
              if (Ex.isPointerLock && this._onMouseMove) this._onMouseMove(Kx.event);
              else if (this._previousPosition) {
              const Ex = this.camera._calculateHandednessMultiplier(),
                Hx = (rx.clientX - this._previousPosition.x) * Ex,
                Kx = (rx.clientY - this._previousPosition.y) * Ex;
              this._allowCameraRotation && this._applyPointerRotation(Hx, Kx), this.onPointerMovedObservable.notifyObservers({
                offsetX: Hx,
                offsetY: Kx
              }), this._previousPosition = {
                x: rx.clientX,
                y: rx.clientY
              }, xx || rx.preventDefault()
            }
          }), this._onMouseMove = Hx => {
            if (!Ex.isPointerLock) return;
            const Kx = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Hx.movementX * Kx, Hx.movementY * Kx), this._previousPosition = null, xx || Hx.preventDefault()
          }, this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._pointerInput, hx.c.POINTERDOWN | hx.c.POINTERUP | hx.c.POINTERMOVE), Hx && (this._contextMenuBind = xx => this.onContextMenu(xx), Hx.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(xx) {
          xx.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const xx = this.camera.bS().getInputElement();
              xx && xx.removeEventListener("contextmenu", this._contextMenuBind)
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
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: xx => "buttons" in xx,
            get: xx => xx.buttons,
            set: (xx, Ex) => {
              xx.buttons = Ex
            }
          },
          metadata: cx
        }, vx, Bx), (0, Kx.g)(null, null, Hx, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSensibility" in xx,
            get: xx => xx.angularSensibility,
            set: (xx, Ex) => {
              xx.angularSensibility = Ex
            }
          },
          metadata: cx
        }, ox, fx), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        })
      })(), xx
    })();
    ox.c.FreeCameraMouseInput = Px;
    var Zx = Hx(41741);
    let jx = (() => {
      var xx;
      let Ex, Hx, vx, Bx = [],
        ox = [],
        fx = [],
        Tx = [],
        Px = [],
        jx = [];
      return xx = class {
        constructor() {
          this.wheelPrecisionX = (0, Kx.j)(this, Bx, 3), this.wheelPrecisionY = ((0, Kx.j)(this, ox), (0, Kx.j)(this, fx, 3)), this.wheelPrecisionZ = ((0, Kx.j)(this, Tx), (0, Kx.j)(this, Px, 3)), this.onChangedObservable = ((0, Kx.j)(this, jx), new px.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(xx) {
          xx = cx.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = Ex => {
            if (Ex.type !== hx.c.POINTERWHEEL) return;
            const Hx = Ex.event,
              Kx = Hx.deltaMode === Zx.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Kx * Hx.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Kx * Hx.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Kx * Hx.deltaZ / this._normalize, Hx.preventDefault && (xx || Hx.preventDefault())
          }, this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._wheel, hx.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], vx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionX" in xx,
            get: xx => xx.wheelPrecisionX,
            set: (xx, Ex) => {
              xx.wheelPrecisionX = Ex
            }
          },
          metadata: cx
        }, Bx, ox), (0, Kx.g)(null, null, Hx, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionY" in xx,
            get: xx => xx.wheelPrecisionY,
            set: (xx, Ex) => {
              xx.wheelPrecisionY = Ex
            }
          },
          metadata: cx
        }, fx, Tx), (0, Kx.g)(null, null, vx, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionZ" in xx,
            get: xx => xx.wheelPrecisionZ,
            set: (xx, Ex) => {
              xx.wheelPrecisionZ = Ex
            }
          },
          metadata: cx
        }, Px, jx), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        })
      })(), xx
    })();
    var Yx;
    ! function(xx) {
      xx[xx.MoveRelative = 0] = "MoveRelative", xx[xx.RotateRelative = 1] = "RotateRelative", xx[xx.MoveScene = 2] = "MoveScene"
    }(Yx || (Yx = {}));
    let Sx = (() => {
      var xx;
      let Ex, Hx, Bx, ox, fx, cx, Tx, px, hx, Px = jx,
        Zx = [];
      return xx = class extends Px {
        constructor() {
          super(...arguments), this.camera = (0, Kx.j)(this, Zx), this._moveRelative = vx.m.Zero(), this._rotateRelative = vx.m.Zero(), this._moveScene = vx.m.Zero(), this._wheelXAction = Yx.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Yx.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(xx) {
          null === xx && this._wheelXAction !== Yx.MoveRelative || (this._wheelXAction = Yx.MoveRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Yx.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(xx) {
          null === xx && this._wheelYAction !== Yx.MoveRelative || (this._wheelYAction = Yx.MoveRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Yx.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(xx) {
          null === xx && this._wheelZAction !== Yx.MoveRelative || (this._wheelZAction = Yx.MoveRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Yx.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(xx) {
          null === xx && this._wheelXAction !== Yx.RotateRelative || (this._wheelXAction = Yx.RotateRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Yx.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(xx) {
          null === xx && this._wheelYAction !== Yx.RotateRelative || (this._wheelYAction = Yx.RotateRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Yx.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(xx) {
          null === xx && this._wheelZAction !== Yx.RotateRelative || (this._wheelZAction = Yx.RotateRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Yx.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(xx) {
          null === xx && this._wheelXAction !== Yx.MoveScene || (this._wheelXAction = Yx.MoveScene, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Yx.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(xx) {
          null === xx && this._wheelYAction !== Yx.MoveScene || (this._wheelYAction = Yx.MoveScene, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Yx.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(xx) {
          null === xx && this._wheelZAction !== Yx.MoveScene || (this._wheelZAction = Yx.MoveScene, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Yx.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.mC(0), this._rotateRelative.mC(0), this._moveScene.mC(0), this._updateCamera(), this.camera.r_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const xx = vx.c.Zero();
          this.camera.getViewMatrix().invertToRef(xx);
          const Ex = vx.m.Zero();
          vx.m.TransformNormalToRef(this._moveRelative, xx, Ex), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Ex), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(xx, Ex, Hx) {
          if (0 === xx) return;
          if (null === Ex || null === Hx) return;
          let Kx = null;
          switch (Ex) {
            case Yx.MoveRelative:
              Kx = this._moveRelative;
              break;
            case Yx.RotateRelative:
              Kx = this._rotateRelative;
              break;
            case Yx.MoveScene:
              Kx = this._moveScene
          }
          switch (Hx) {
            case 0:
              Kx.set(xx, 0, 0);
              break;
            case 1:
              Kx.set(0, xx, 0);
              break;
            case 2:
              Kx.set(0, 0, xx)
          }
        }
      }, (() => {
        const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Px[Symbol.metadata] ?? null) : void 0;
        Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], Bx = [(0, rx.H)()], ox = [(0, rx.H)()], fx = [(0, rx.H)()], cx = [(0, rx.H)()], Tx = [(0, rx.H)()], px = [(0, rx.H)()], hx = [(0, rx.H)()], (0, Kx.g)(xx, null, Ex, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelXMoveRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, Hx, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelYMoveRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, Bx, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelZMoveRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, ox, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXRotateRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelXRotateRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, fx, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYRotateRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelYRotateRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, cx, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZRotateRelative" in xx,
            set: (xx, Ex) => {
              xx.wheelZRotateRelative = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, Tx, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveScene" in xx,
            set: (xx, Ex) => {
              xx.wheelXMoveScene = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, px, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveScene" in xx,
            set: (xx, Ex) => {
              xx.wheelYMoveScene = Ex
            }
          },
          metadata: vx
        }, null, Zx), (0, Kx.g)(xx, null, hx, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveScene" in xx,
            set: (xx, Ex) => {
              xx.wheelZMoveScene = Ex
            }
          },
          metadata: vx
        }, null, Zx), vx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vx
        })
      })(), xx
    })();
    ox.c.FreeCameraMouseWheelInput = Sx;
    let dx = (() => {
      var xx;
      let Ex, Hx, Bx = [],
        ox = [],
        fx = [],
        Tx = [];
      return xx = class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = xx, this.touchAngularSensibility = (0, Kx.j)(this, Bx, 2e5), this.touchMoveSensibility = ((0, Kx.j)(this, ox), (0, Kx.j)(this, fx, 250)), this.singleFingerRotate = ((0, Kx.j)(this, Tx), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = cx.e.IsSafari()
        }
        attachControl(xx) {
          xx = cx.e.BackCompatCameraNoPreventDefault(arguments);
          let Ex = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Hx => {
              const Kx = Hx.event,
                rx = "mouse" === Kx.pointerType || this._isSafari && "undefined" === typeof Kx.pointerType;
              if (this.allowMouse || !rx)
                if (Hx.type === hx.c.POINTERDOWN) {
                  if (xx || Kx.preventDefault(), this._pointerPressed.push(Kx.pointerId), 1 !== this._pointerPressed.length) return;
                  Ex = {
                    x: Kx.clientX,
                    y: Kx.clientY
                  }
                } else if (Hx.type === hx.c.POINTERUP) {
                xx || Kx.preventDefault();
                const Hx = this._pointerPressed.indexOf(Kx.pointerId);
                if (-1 === Hx) return;
                if (this._pointerPressed.splice(Hx, 1), 0 != Hx) return;
                Ex = null, this._offsetX = null, this._offsetY = null
              } else if (Hx.type === hx.c.POINTERMOVE) {
                if (xx || Kx.preventDefault(), !Ex) return;
                if (0 != this._pointerPressed.indexOf(Kx.pointerId)) return;
                this._offsetX = Kx.clientX - Ex.x, this._offsetY = -(Kx.clientY - Ex.y)
              }
            }), this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._pointerInput, hx.c.POINTERDOWN | hx.c.POINTERUP | hx.c.POINTERMOVE), this._onLostFocus) {
            const xx = this.camera.bS().getInputElement();
            xx && xx.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const xx = this.camera.bS().getInputElement();
              xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const xx = this.camera,
            Ex = xx.movement.input,
            Hx = Ex.getEntry("touch", "rotate"),
            Kx = Ex.getEntry("touch", "translate"),
            rx = xx._calculateHandednessMultiplier(),
            Bx = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Hx) {
            const Ex = Hx.sensitivity ?? 1 / this.touchAngularSensibility;
            xx.cameraRotation.y = this._offsetX * rx * Ex, Bx && (xx.cameraRotation.x = -this._offsetY * rx * Ex)
          }
          if (!Bx && Kx) {
            const Ex = xx._computeLocalCameraSpeed(),
              Hx = Kx.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              rx = vx.h.bD[0];
            rx.jHx(0, 0, Ex * this._offsetY * Hx), vx.c.RotationYawPitchRollToRef(xx.rotation.y, xx.rotation.x, 0, xx._cameraRotationMatrix), vx.m.TransformCoordinatesToRef(rx, xx._cameraRotationMatrix, rx), xx.cameraDirection.addInPlace(rx)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchAngularSensibility" in xx,
            get: xx => xx.touchAngularSensibility,
            set: (xx, Ex) => {
              xx.touchAngularSensibility = Ex
            }
          },
          metadata: vx
        }, Bx, ox), (0, Kx.g)(null, null, Hx, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchMoveSensibility" in xx,
            get: xx => xx.touchMoveSensibility,
            set: (xx, Ex) => {
              xx.touchMoveSensibility = Ex
            }
          },
          metadata: vx
        }, fx, Tx), vx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vx
        })
      })(), xx
    })();
    ox.c.FreeCameraTouchInput = dx;
    var Gx, ux, ax, Rx = Hx(41432);
    class tx extends ox.d {
      constructor(xx) {
        super(xx), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Tx), this
      }
      addMouse() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Px(xx), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Sx, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new dx), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Gx = tx.prototype).addDeviceOrientation ?? (Gx.addDeviceOrientation = (0, Rx.h)("FreeCameraInputsManager", "addDeviceOrientation")), (ux = tx.prototype).addVirtualJoystick ?? (ux.addVirtualJoystick = (0, Rx.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ax = tx.prototype).addGamepad ?? (ax.addGamepad = (0, Rx.h)("FreeCameraInputsManager", "addGamepad"));
    var Ax = Hx(41448),
      bx = Hx(41552);
    let Qx = (() => {
        var xx;
        let Ex, Hx, ox, fx, Tx = Bx.c,
          px = [],
          hx = [],
          Px = [],
          Zx = [],
          jx = [],
          Yx = [],
          Sx = [],
          dx = [];
        return xx = class extends Tx {
          get angularSensibility() {
            const xx = this.inputs.attached.mouse;
            return xx ? xx.angularSensibility : 0
          }
          set angularSensibility(xx) {
            const Ex = this.inputs.attached.mouse;
            Ex && (Ex.angularSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysUp = xx)
          }
          get keysUpward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUpward : []
          }
          set keysUpward(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysUpward = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysDown = xx)
          }
          get keysDownward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDownward : []
          }
          set keysDownward(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysDownward = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRight = xx)
          }
          get keysRotateLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateLeft : []
          }
          set keysRotateLeft(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRotateLeft = xx)
          }
          get keysRotateRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateRight : []
          }
          set keysRotateRight(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRotateRight = xx)
          }
          get keysRotateUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateUp : []
          }
          set keysRotateUp(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRotateUp = xx)
          }
          get keysRotateDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateDown : []
          }
          set keysRotateDown(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRotateDown = xx)
          }
          constructor(xx, Ex, Hx) {
            var rx;
            super(xx, Ex, Hx, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), rx = this, this.ellipsoid = (0, Kx.j)(this, px, new vx.m(.5, 1, .5)), this.ellipsoidOffset = ((0, Kx.j)(this, hx), (0, Kx.j)(this, Px, new vx.m(0, 0, 0))), this.checkCollisions = ((0, Kx.j)(this, Zx), (0, Kx.j)(this, jx, !1)), this.applyGravity = ((0, Kx.j)(this, Yx), (0, Kx.j)(this, Sx, !1)), this.inputs = (0, Kx.j)(this, dx), this._needMoveForGravity = !1, this._oldPosition = vx.m.Zero(), this._diffPosition = vx.m.Zero(), this._newPosition = vx.m.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(xx, Ex) {
              let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              rx._newPosition.bC(Ex), rx._newPosition.subtractToRef(rx._oldPosition, rx._diffPosition), rx._diffPosition.length() > Ax.d.CollisionsEpsilon && (rx.position.addToRef(rx._diffPosition, rx._deferredPositionUpdate), rx._deferOnly ? rx._deferredUpdated = !0 : rx.position.bC(rx._deferredPositionUpdate), rx.RZ && Hx && rx.RZ(Hx))
            }, this.inputs = new tx(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(xx, Ex) {
            Ex = cx.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Ex)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new vx.m(0, 0, 0), this.cameraRotation = new vx.j(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(xx) {
            this._collisionMask = isNaN(xx) ? -1 : xx
          }
          _collideWithWorld(xx) {
            let Ex;
            Ex = this.parent ? vx.m.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Ex.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Hx = this.r_().collisionCoordinator;
            this._collider || (this._collider = Hx.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Kx = xx;
            this.applyGravity && (Kx = xx.add(this.r_().gravity)), Hx.getNewPosition(this._oldPosition, Kx, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = vx.m.Zero(), this._transformedDirection = vx.m.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(xx) {
            this._needMoveForGravity = xx
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.r_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, rx.G)()], Hx = [(0, rx.G)()], ox = [(0, rx.H)()], fx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoid" in xx,
              get: xx => xx.ellipsoid,
              set: (xx, Ex) => {
                xx.ellipsoid = Ex
              }
            },
            metadata: vx
          }, px, hx), (0, Kx.g)(null, null, Hx, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoidOffset" in xx,
              get: xx => xx.ellipsoidOffset,
              set: (xx, Ex) => {
                xx.ellipsoidOffset = Ex
              }
            },
            metadata: vx
          }, Px, Zx), (0, Kx.g)(null, null, ox, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: xx => "checkCollisions" in xx,
              get: xx => xx.checkCollisions,
              set: (xx, Ex) => {
                xx.checkCollisions = Ex
              }
            },
            metadata: vx
          }, jx, Yx), (0, Kx.g)(null, null, fx, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyGravity" in xx,
              get: xx => xx.applyGravity,
              set: (xx, Ex) => {
                xx.applyGravity = Ex
              }
            },
            metadata: vx
          }, Sx, dx), vx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vx
          })
        })(), xx
      })(),
      nx = !1;
    nx || (nx = !0, (0, bx.f)("BABYLON.FreeCamera", Qx))
  },
  41978: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ax,
      g: () => Ax
    });
    var Kx = Hx(41593),
      rx = Hx(41691),
      vx = Hx(41949),
      Bx = Hx(41984),
      ox = Hx(41850),
      fx = Hx(41586),
      cx = Hx(41630),
      Tx = Hx(41527),
      px = Hx(41911),
      hx = Hx(41905),
      Px = Hx(41892),
      Zx = Hx(41886),
      jx = Hx(41921);
    const Yx = {
      effect: null,
      subMesh: null
    };
    class Sx extends hx.b {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(xx, Ex, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Tx.c, this._cachedWorldViewProjectionMatrix = new Tx.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Hx, this._options = {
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
          ...Kx
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(xx) {
        this._shaderPath = xx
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
      _checkUniform(xx) {
        -1 === this._options.uniforms.indexOf(xx) && this._options.uniforms.push(xx)
      }
      setTexture(xx, Ex) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = Ex, this
      }
      setInternalTexture(xx, Ex) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = Ex, this
      }
      removeTexture(xx) {
        delete this._textures[xx]
      }
      setTextureArray(xx, Ex) {
        return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._checkUniform(xx), this._textureArrays[xx] = Ex, this
      }
      setExternalTexture(xx, Ex) {
        return -1 === this._options.externalTextures.indexOf(xx) && this._options.externalTextures.push(xx), this._externalTextures[xx] = Ex, this
      }
      setFloat(xx, Ex) {
        return this._checkUniform(xx), this._floats[xx] = Ex, this
      }
      setInt(xx, Ex) {
        return this._checkUniform(xx), this._ints[xx] = Ex, this
      }
      setUInt(xx, Ex) {
        return this._checkUniform(xx), this._uints[xx] = Ex, this
      }
      setFloats(xx, Ex) {
        return this._checkUniform(xx), this._floatsArrays[xx] = Ex, this
      }
      setColor3(xx, Ex) {
        return this._checkUniform(xx), this._colors3[xx] = Ex, this
      }
      setColor3Array(xx, Ex) {
        return this._checkUniform(xx), this._colors3Arrays[xx] = Ex.reduce(((xx, Ex) => (xx.push(Ex.r, Ex.g, Ex.b), xx)), []), this
      }
      setColor4(xx, Ex) {
        return this._checkUniform(xx), this._colors4[xx] = Ex, this
      }
      setColor4Array(xx, Ex) {
        return this._checkUniform(xx), this._colors4Arrays[xx] = Ex.reduce(((xx, Ex) => (xx.push(Ex.r, Ex.g, Ex.b, Ex.a), xx)), []), this
      }
      setVector2(xx, Ex) {
        return this._checkUniform(xx), this._vectors2[xx] = Ex, this
      }
      setVector3(xx, Ex) {
        return this._checkUniform(xx), this._vectors3[xx] = Ex, this
      }
      setVector4(xx, Ex) {
        return this._checkUniform(xx), this._vectors4[xx] = Ex, this
      }
      setQuaternion(xx, Ex) {
        return this._checkUniform(xx), this._quaternions[xx] = Ex, this
      }
      setQuaternionArray(xx, Ex) {
        return this._checkUniform(xx), this._quaternionsArrays[xx] = Ex.reduce(((xx, Ex) => (Ex.toArray(xx, xx.length), xx)), []), this
      }
      setMatrix(xx, Ex) {
        return this._checkUniform(xx), this._matrices[xx] = Ex, this
      }
      setMatrices(xx, Ex) {
        this._checkUniform(xx);
        const Hx = new Float32Array(16 * Ex.length);
        for (let Kx = 0; Kx < Ex.length; Kx++) {
          Ex[Kx].copyToArray(Hx, 16 * Kx)
        }
        return this._matrixArrays[xx] = Hx, this
      }
      setMatrix3x3(xx, Ex) {
        return this._checkUniform(xx), this._matrices3x3[xx] = Ex, this
      }
      setMatrix2x2(xx, Ex) {
        return this._checkUniform(xx), this._matrices2x2[xx] = Ex, this
      }
      setArray2(xx, Ex) {
        return this._checkUniform(xx), this._vectors2Arrays[xx] = Ex, this
      }
      setArray3(xx, Ex) {
        return this._checkUniform(xx), this._vectors3Arrays[xx] = Ex, this
      }
      setArray4(xx, Ex) {
        return this._checkUniform(xx), this._vectors4Arrays[xx] = Ex, this
      }
      setUniformBuffer(xx, Ex) {
        return -1 === this._options.uniformBuffers.indexOf(xx) && this._options.uniformBuffers.push(xx), this._uniformBuffers[xx] = Ex, this
      }
      setTextureSampler(xx, Ex) {
        return -1 === this._options.samplerObjects.indexOf(xx) && this._options.samplerObjects.push(xx), this._textureSamplers[xx] = Ex, this
      }
      setStorageBuffer(xx, Ex) {
        return -1 === this._options.storageBuffers.indexOf(xx) && this._options.storageBuffers.push(xx), this._storageBuffers[xx] = Ex, this
      }
      setDefine(xx, Ex) {
        const Hx = xx.trimEnd() + " ",
          Kx = this.options.defines.findIndex((Ex => Ex === xx || Ex.startsWith(Hx)));
        return Kx >= 0 && this.options.defines.splice(Kx, 1), ("boolean" !== typeof Ex || Ex) && this.options.defines.push(Hx + Ex), this
      }
      isReadyForSubMesh(xx, Ex, Hx) {
        return this.isReady(xx, Hx, Ex)
      }
      isReady(xx, Ex, Hx) {
        const Kx = Hx && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const xx = Kx ? Hx._drawWrapper : this._drawWrapper;
          if (xx.effect && xx._wasPreviouslyReady && xx._wasPreviouslyUsingInstances === Ex) return !0
        }
        const vx = this.r_(),
          Bx = vx.bS(),
          ox = [],
          fx = [];
        let Tx = null,
          hx = this._shaderPath,
          Sx = this._options.uniforms,
          dx = this._options.uniformBuffers,
          Gx = this._options.samplers;
        Bx.getCaps().multiview && vx.activeCamera && vx.activeCamera.outputRenderTarget && vx.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, ox.push("#define MULTIVIEW"), -1 !== Sx.indexOf("viewProjection") && -1 === Sx.indexOf("viewProjectionR") && Sx.push("viewProjectionR"));
        for (let rx = 0; rx < this._options.defines.length; rx++) {
          const xx = 0 === this._options.defines[rx].indexOf("#define") ? this._options.defines[rx] : `#define ${this._options.defines[rx]}`;
          ox.push(xx)
        }
        for (let rx = 0; rx < this._options.attributes.length; rx++) fx.push(this._options.attributes[rx]);
        if (xx && xx.isVerticesDataPresent(rx.m.ColorKind) && (-1 === fx.indexOf(rx.m.ColorKind) && fx.push(rx.m.ColorKind), ox.push("#define VERTEXCOLOR")), Ex && (ox.push("#define INSTANCES"), (0, Zx.lb)(fx, this._materialHelperNeedsPreviousMatrices), xx?.hasThinInstances && (ox.push("#define THIN_INSTANCES"), xx && xx.isVerticesDataPresent(rx.m.ColorInstanceKind) && (fx.push(rx.m.ColorInstanceKind), ox.push("#define INSTANCESCOLOR")))), xx && xx.useBones && xx.computeBonesUsingShaders && xx.skeleton) {
          fx.push(rx.m.MatricesIndicesKind), fx.push(rx.m.MatricesWeightsKind), xx.numBoneInfluencers > 4 && (fx.push(rx.m.MatricesIndicesExtraKind), fx.push(rx.m.MatricesWeightsExtraKind));
          const Ex = xx.skeleton;
          ox.push("#define NUM_BONE_INFLUENCERS " + xx.numBoneInfluencers), Tx = new px.d, Tx.addCPUSkinningFallback(0, xx), Ex.isUsingTextureForMatrices ? (ox.push("#define BONETEXTURE"), -1 === Sx.indexOf("boneTextureInfo") && Sx.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (ox.push("#define BonesPerMesh " + (Ex.bones.length + 1)), -1 === Sx.indexOf("mBones") && Sx.push("mBones"))
        } else ox.push("#define NUM_BONE_INFLUENCERS 0");
        let ux = 0;
        const ax = xx ? xx.morphTargetManager : null;
        if (ax) {
          const Ex = -1 !== ox.indexOf("#define UV1"),
            Hx = -1 !== ox.indexOf("#define UV2"),
            Kx = -1 !== ox.indexOf("#define TANGENT"),
            rx = -1 !== ox.indexOf("#define NORMAL"),
            vx = -1 !== ox.indexOf("#define VERTEXCOLOR");
          ux = (0, Zx.K)(ax, ox, fx, xx, !0, rx, Kx, Ex, Hx, vx), ax.isUsingTextureForTargets && (-1 === Sx.indexOf("morphTargetTextureIndices") && Sx.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), ux > 0 && (Sx = Sx.slice(), Sx.push("morphTargetInfluences"), Sx.push("morphTargetCount"), Sx.push("morphTargetTextureInfo"), Sx.push("morphTargetTextureIndices"))
        } else ox.push("#define NUM_MORPH_INFLUENCERS 0");
        if (xx) {
          const Hx = xx.bakedVertexAnimationManager;
          Hx && Hx.isEnabled && (ox.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === Sx.indexOf("bakedVertexAnimationSettings") && Sx.push("bakedVertexAnimationSettings"), -1 === Sx.indexOf("bakedVertexAnimationTextureSizeInverted") && Sx.push("bakedVertexAnimationTextureSizeInverted"), -1 === Sx.indexOf("bakedVertexAnimationTime") && Sx.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Ex && fx.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const rx in this._textures)
          if (!this._textures[rx].isReady()) return !1;
        for (const rx in this._internalTextures)
          if (!this._internalTextures[rx].isReady) return !1;
        xx && this.needAlphaTestingForMesh(xx) && ox.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Px.d)(Sx), (0, Px.m)(this, vx, ox)), vx.fogEnabled && xx?.applyFog && vx.fogMode !== cx.g.FOGMODE_NONE && (ox.push("#define FOG"), -1 === Sx.indexOf("view") && Sx.push("view"), -1 === Sx.indexOf("vFogInfos") && Sx.push("vFogInfos"), -1 === Sx.indexOf("vFogColor") && Sx.push("vFogColor")), this._useLogarithmicDepth && (ox.push("#define LOGARITHMICDEPTH"), -1 === Sx.indexOf("logarithmicDepthConstant") && Sx.push("logarithmicDepthConstant"));
        const Rx = Hx ? Hx.getRenderingMesh() : xx;
        if (Rx && this.useVertexPulling) {
          const xx = Rx.geometry;
          xx && (this._vertexPullingMetadata = (0, jx.c)(xx), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((xx, Ex) => {
            Sx.push(`vp_${Ex}_info`)
          }))), ox.push("#define USE_VERTEX_PULLING");
          const Ex = Rx.geometry?.getIndexBuffer();
          Ex && !Rx.isUnIndexed && (ox.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Ex.is32Bits && ox.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (Sx = Sx.slice(), dx = dx.slice(), Gx = Gx.slice(), hx = this.customShaderNameResolve(this.name, Sx, dx, Gx, ox, fx));
        const tx = Kx ? Hx._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Ax = tx?.effect ?? null,
          bx = tx?.defines ?? null,
          Qx = ox.join("\n");
        let nx = Ax;
        return bx !== Qx && (nx = Bx.createEffect(hx, {
          attributes: fx,
          uniformsNames: Sx,
          uniformBuffersNames: dx,
          samplers: Gx,
          defines: Qx,
          fallbacks: Tx,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: ux
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Bx), Kx ? Hx.setEffect(nx, Qx, this._materialContext) : tx && tx.setEffect(nx, Qx), this._onEffectCreatedObservable && (Yx.effect = nx, Yx.subMesh = Hx ?? xx?.lD[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Yx))), tx._wasPreviouslyUsingInstances = !!Ex, !!nx?.isReady() && (Ax !== nx && vx.resetCachedMaterial(), tx._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(xx, Ex) {
        const Hx = Ex ?? this.getEffect();
        if (!Hx) return;
        const Kx = this._options.uniforms; - 1 !== Kx.indexOf("world") && Hx.setMatrix("world", xx);
        const rx = this.r_(); - 1 !== Kx.indexOf("worldView") && (xx.multiplyToRef(rx.getViewMatrix(), this._cachedWorldViewMatrix), Hx.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Kx.indexOf("worldViewProjection") && (xx.multiplyToRef(rx.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Hx.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Kx.indexOf("view") && Hx.setMatrix("view", rx.getViewMatrix())
      }
      bindForSubMesh(xx, Ex, Hx) {
        this.bind(xx, Ex, Hx._drawWrapperOverride?.effect, Hx)
      }
      bind(xx, Ex, Hx, Kx) {
        const rx = Kx && this._storeEffectOnSubMeshes,
          vx = Hx ?? (rx ? Kx.effect : this.getEffect());
        if (!vx) return;
        const Bx = this.r_();
        this._activeEffect = vx, this.bindOnlyWorldMatrix(xx, Hx);
        const ox = this._options.uniformBuffers;
        let fx = !1;
        if (vx && ox && ox.length > 0 && Bx.bS().supportsUniformBuffers)
          for (let Tx = 0; Tx < ox.length; ++Tx) {
            switch (ox[Tx]) {
              case "Mesh":
                Ex && (Ex.getMeshUniformBuffer().bindToEffect(vx, "Mesh"), Ex.transferToEffect(xx));
                break;
              case "Scene":
                (0, Zx.s)(vx, Bx.getSceneUniformBuffer()), Bx.finalizeSceneUbo(), fx = !0
            }
          }
        const cx = Ex && rx ? this._mustRebind(Bx, vx, Kx, Ex.visibility) : Bx.getCachedMaterial() !== this;
        if (vx && cx) {
          let xx;
          for (xx in fx || -1 === this._options.uniforms.indexOf("view") || vx.setMatrix("view", Bx.getViewMatrix()), fx || -1 === this._options.uniforms.indexOf("projection") || vx.setMatrix("projection", Bx.getProjectionMatrix()), fx || -1 === this._options.uniforms.indexOf("viewProjection") || (vx.setMatrix("viewProjection", Bx.getTransformMatrix()), this._multiview && vx.setMatrix("viewProjectionR", Bx._transformMatrixR)), Bx.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && vx.setVector3("cameraPosition", Bx.activeCamera.globalPosition), (0, Zx.i)(Ex, vx), (0, Px.g)(vx, this, Bx), this._vertexPullingMetadata && (0, jx.b)(vx, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Zx.q)(rx ? Kx.materialDefines : vx.defines, vx, Bx), Ex && (0, Zx.j)(Bx, Ex, vx), this._textures) vx.setTexture(xx, this._textures[xx]);
          for (xx in this._internalTextures) vx._bindTexture(xx, this._internalTextures[xx]);
          for (xx in this._textureArrays) vx.setTextureArray(xx, this._textureArrays[xx]);
          for (xx in this._ints) vx.setInt(xx, this._ints[xx]);
          for (xx in this._uints) vx.setUInt(xx, this._uints[xx]);
          for (xx in this._floats) vx.setFloat(xx, this._floats[xx]);
          for (xx in this._floatsArrays) vx.setArray(xx, this._floatsArrays[xx]);
          for (xx in this._colors3) vx.setColor3(xx, this._colors3[xx]);
          for (xx in this._colors3Arrays) vx.setArray3(xx, this._colors3Arrays[xx]);
          for (xx in this._colors4) {
            const Ex = this._colors4[xx];
            vx.setFloat4(xx, Ex.r, Ex.g, Ex.b, Ex.a)
          }
          for (xx in this._colors4Arrays) vx.setArray4(xx, this._colors4Arrays[xx]);
          for (xx in this._vectors2) vx.setVector2(xx, this._vectors2[xx]);
          for (xx in this._vectors3) vx.setVector3(xx, this._vectors3[xx]);
          for (xx in this._vectors4) vx.setVector4(xx, this._vectors4[xx]);
          for (xx in this._quaternions) vx.setQuaternion(xx, this._quaternions[xx]);
          for (xx in this._matrices) vx.setMatrix(xx, this._matrices[xx]);
          for (xx in this._matrixArrays) vx.setMatrices(xx, this._matrixArrays[xx]);
          for (xx in this._matrices3x3) vx.setMatrix3x3(xx, this._matrices3x3[xx]);
          for (xx in this._matrices2x2) vx.setMatrix2x2(xx, this._matrices2x2[xx]);
          for (xx in this._vectors2Arrays) vx.setArray2(xx, this._vectors2Arrays[xx]);
          for (xx in this._vectors3Arrays) vx.setArray3(xx, this._vectors3Arrays[xx]);
          for (xx in this._vectors4Arrays) vx.setArray4(xx, this._vectors4Arrays[xx]);
          for (xx in this._quaternionsArrays) vx.setArray4(xx, this._quaternionsArrays[xx]);
          for (xx in this._uniformBuffers) {
            const Ex = this._uniformBuffers[xx].getBuffer();
            Ex && vx.bindUniformBuffer(Ex, xx)
          }
          const Hx = Bx.bS(),
            ox = Hx.setExternalTexture;
          if (ox)
            for (xx in this._externalTextures) ox.call(Hx, xx, this._externalTextures[xx]);
          const cx = Hx.setTextureSampler;
          if (cx)
            for (xx in this._textureSamplers) cx.call(Hx, xx, this._textureSamplers[xx]);
          const Tx = Hx.setStorageBuffer;
          if (Tx)
            for (xx in this._storageBuffers) Tx.call(Hx, xx, this._storageBuffers[xx])
        }
        if (vx && Ex && (cx || !this.isFrozen)) {
          (0, Zx.r)(Ex, vx), Ex.morphTargetManager && Ex.morphTargetManager.isUsingTextureForTargets && Ex.morphTargetManager._bind(vx);
          const xx = Ex.bakedVertexAnimationManager;
          if (xx && xx.isEnabled) {
            const xx = rx ? Kx._drawWrapper : this._drawWrapper;
            Ex.bakedVertexAnimationManager?.bind(vx, !!xx._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Ex, vx, Kx)
      }
      getActiveTextures() {
        const xx = super.getActiveTextures();
        for (const Ex in this._textures) xx.push(this._textures[Ex]);
        for (const Ex in this._textureArrays) {
          const Hx = this._textureArrays[Ex];
          for (let Ex = 0; Ex < Hx.length; Ex++) xx.push(Hx[Ex])
        }
        return xx
      }
      hasTexture(xx) {
        if (super.hasTexture(xx)) return !0;
        for (const Hx in this._textures)
          if (this._textures[Hx] === xx) return !0;
        const Ex = xx.getInternalTexture();
        for (const Hx in this._internalTextures)
          if (this._internalTextures[Hx] === Ex) return !0;
        for (const Hx in this._textureArrays) {
          const Ex = this._textureArrays[Hx];
          for (let Hx = 0; Hx < Ex.length; Hx++)
            if (Ex[Hx] === xx) return !0
        }
        return !1
      }
      clone(xx) {
        const Ex = fx.b.Clone((() => new Sx(xx, this.r_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Ex.name = xx, Ex.id = xx, "object" === typeof Ex._shaderPath && (Ex._shaderPath = {
          ...Ex._shaderPath
        }), this._options = {
          ...this._options
        };
        const Hx = Object.keys(this._options);
        for (const Kx of Hx) {
          const xx = this._options[Kx];
          Array.isArray(xx) && (this._options[Kx] = xx.slice(0))
        }
        this.stencil.copyTo(Ex.stencil);
        for (const Kx in this._textures) Ex.setTexture(Kx, this._textures[Kx]);
        for (const Kx in this._internalTextures) Ex.setInternalTexture(Kx, this._internalTextures[Kx]);
        for (const Kx in this._textureArrays) Ex.setTextureArray(Kx, this._textureArrays[Kx]);
        for (const Kx in this._externalTextures) Ex.setExternalTexture(Kx, this._externalTextures[Kx]);
        for (const Kx in this._ints) Ex.setInt(Kx, this._ints[Kx]);
        for (const Kx in this._uints) Ex.setUInt(Kx, this._uints[Kx]);
        for (const Kx in this._floats) Ex.setFloat(Kx, this._floats[Kx]);
        for (const Kx in this._floatsArrays) Ex.setFloats(Kx, this._floatsArrays[Kx]);
        for (const Kx in this._colors3) Ex.setColor3(Kx, this._colors3[Kx]);
        for (const Kx in this._colors3Arrays) Ex._colors3Arrays[Kx] = this._colors3Arrays[Kx];
        for (const Kx in this._colors4) Ex.setColor4(Kx, this._colors4[Kx]);
        for (const Kx in this._colors4Arrays) Ex._colors4Arrays[Kx] = this._colors4Arrays[Kx];
        for (const Kx in this._vectors2) Ex.setVector2(Kx, this._vectors2[Kx]);
        for (const Kx in this._vectors3) Ex.setVector3(Kx, this._vectors3[Kx]);
        for (const Kx in this._vectors4) Ex.setVector4(Kx, this._vectors4[Kx]);
        for (const Kx in this._quaternions) Ex.setQuaternion(Kx, this._quaternions[Kx]);
        for (const Kx in this._quaternionsArrays) Ex._quaternionsArrays[Kx] = this._quaternionsArrays[Kx];
        for (const Kx in this._matrices) Ex.setMatrix(Kx, this._matrices[Kx]);
        for (const Kx in this._matrixArrays) Ex._matrixArrays[Kx] = this._matrixArrays[Kx].slice();
        for (const Kx in this._matrices3x3) Ex.setMatrix3x3(Kx, this._matrices3x3[Kx]);
        for (const Kx in this._matrices2x2) Ex.setMatrix2x2(Kx, this._matrices2x2[Kx]);
        for (const Kx in this._vectors2Arrays) Ex.setArray2(Kx, this._vectors2Arrays[Kx]);
        for (const Kx in this._vectors3Arrays) Ex.setArray3(Kx, this._vectors3Arrays[Kx]);
        for (const Kx in this._vectors4Arrays) Ex.setArray4(Kx, this._vectors4Arrays[Kx]);
        for (const Kx in this._uniformBuffers) Ex.setUniformBuffer(Kx, this._uniformBuffers[Kx]);
        for (const Kx in this._textureSamplers) Ex.setTextureSampler(Kx, this._textureSamplers[Kx]);
        for (const Kx in this._storageBuffers) Ex.setStorageBuffer(Kx, this._storageBuffers[Kx]);
        return Ex
      }
      dispose(xx, Ex, Hx) {
        if (Ex) {
          let xx;
          for (xx in this._textures) this._textures[xx].dispose();
          for (xx in this._internalTextures) this._internalTextures[xx].dispose();
          for (xx in this._textureArrays) {
            const Ex = this._textureArrays[xx];
            for (let xx = 0; xx < Ex.length; xx++) Ex[xx].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(xx, Ex, Hx)
      }
      serialize() {
        const xx = fx.b.Serialize(this);
        let Ex;
        for (Ex in xx.customType = "BABYLON.ShaderMaterial", xx.uniqueId = this.uniqueId, xx.options = this._options, xx.shaderPath = this._shaderPath, xx.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, xx.stencil = this.stencil.serialize(), xx.textures = {}, this._textures) xx.textures[Ex] = this._textures[Ex].serialize();
        for (Ex in xx.textureArrays = {}, this._textureArrays) {
          xx.textureArrays[Ex] = [];
          const Hx = this._textureArrays[Ex];
          for (let Kx = 0; Kx < Hx.length; Kx++) xx.textureArrays[Ex].push(Hx[Kx].serialize())
        }
        for (Ex in xx.ints = {}, this._ints) xx.ints[Ex] = this._ints[Ex];
        for (Ex in xx.uints = {}, this._uints) xx.uints[Ex] = this._uints[Ex];
        for (Ex in xx.floats = {}, this._floats) xx.floats[Ex] = this._floats[Ex];
        for (Ex in xx.floatsArrays = {}, this._floatsArrays) xx.floatsArrays[Ex] = this._floatsArrays[Ex];
        for (Ex in xx.colors3 = {}, this._colors3) {
          const Hx = this._colors3[Ex];
          xx.colors3[Ex] = [Hx.r, Hx.g, Hx.b]
        }
        for (Ex in xx.colors3Arrays = {}, this._colors3Arrays) xx.colors3Arrays[Ex] = this._colors3Arrays[Ex];
        for (Ex in xx.colors4 = {}, this._colors4) {
          const Hx = this._colors4[Ex];
          xx.colors4[Ex] = [Hx.r, Hx.g, Hx.b, Hx.a]
        }
        for (Ex in xx.colors4Arrays = {}, this._colors4Arrays) xx.colors4Arrays[Ex] = this._colors4Arrays[Ex];
        for (Ex in xx.vectors2 = {}, this._vectors2) {
          const Hx = this._vectors2[Ex];
          xx.vectors2[Ex] = [Hx.x, Hx.y]
        }
        for (Ex in xx.vectors3 = {}, this._vectors3) {
          const Hx = this._vectors3[Ex];
          xx.vectors3[Ex] = [Hx.x, Hx.y, Hx.z]
        }
        for (Ex in xx.vectors4 = {}, this._vectors4) {
          const Hx = this._vectors4[Ex];
          xx.vectors4[Ex] = [Hx.x, Hx.y, Hx.z, Hx.w]
        }
        for (Ex in xx.quaternions = {}, this._quaternions) xx.quaternions[Ex] = this._quaternions[Ex].THx();
        for (Ex in xx.matrices = {}, this._matrices) xx.matrices[Ex] = this._matrices[Ex].THx();
        for (Ex in xx.matrixArray = {}, this._matrixArrays) xx.matrixArray[Ex] = this._matrixArrays[Ex];
        for (Ex in xx.matrices3x3 = {}, this._matrices3x3) xx.matrices3x3[Ex] = this._matrices3x3[Ex];
        for (Ex in xx.matrices2x2 = {}, this._matrices2x2) xx.matrices2x2[Ex] = this._matrices2x2[Ex];
        for (Ex in xx.vectors2Arrays = {}, this._vectors2Arrays) xx.vectors2Arrays[Ex] = this._vectors2Arrays[Ex];
        for (Ex in xx.vectors3Arrays = {}, this._vectors3Arrays) xx.vectors3Arrays[Ex] = this._vectors3Arrays[Ex];
        for (Ex in xx.vectors4Arrays = {}, this._vectors4Arrays) xx.vectors4Arrays[Ex] = this._vectors4Arrays[Ex];
        for (Ex in xx.quaternionsArrays = {}, this._quaternionsArrays) xx.quaternionsArrays[Ex] = this._quaternionsArrays[Ex];
        return xx
      }
    }
    Sx.SnippetUrl = "https://snippet.babylonjs.com";
    var dx, Gx, ux = Hx(41432);
    class ax extends vx.e {
      _isShaderMaterial(xx) {
        return !!xx && "ShaderMaterial" === xx.getClassName()
      }
      constructor(xx) {
        let Ex = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          vx = arguments.length > 5 ? arguments[5] : void 0,
          Bx = arguments.length > 6 ? arguments[6] : void 0,
          ox = arguments.length > 7 ? arguments[7] : void 0;
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Ex, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = vx, this.useVertexAlpha = Bx, this.color = new Kx.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Ex && (this.color = Ex.color.clone(), this.alpha = Ex.alpha, this.useVertexColor = Ex.useVertexColor, this.useVertexAlpha = Ex.useVertexAlpha), this.intersectionThreshold = .1;
        const fx = {
          attributes: [rx.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? fx.defines.push("#define VERTEXALPHA") : fx.needAlphaBlending = !1, this.useVertexColor ? (fx.defines.push("#define VERTEXCOLOR"), fx.attributes.push(rx.m.ColorKind)) : (fx.uniforms.push("color"), this._color4 = new Kx.h), ox) this.material = ox;
        else {
          this.r_().bS().isWebGPU && !ax.ForceGLSL && (this._shaderLanguage = 1), fx.shaderLanguage = this._shaderLanguage, fx.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Hx.e(362).then((() => Hx(54360))), Hx.e(365).then((() => Hx(54365)))]) : await Promise.all([Hx.e(352).then((() => Hx(54367))), Hx.e(355).then((() => Hx(54373)))])
          };
          const xx = new Sx("colorShader", this.r_(), "color", fx, !1);
          xx.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(xx)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(xx) {
        const Ex = this.material;
        if (Ex === xx) return;
        const Hx = Ex && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(xx), Hx && Ex?.dispose()
      }
      _setInternalMaterial(xx) {
        this._setMaterial(xx), this.material && (this.material.fillMode = ox.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(xx) {}
      _bind(xx, Ex) {
        if (!this._geometry) return this;
        const Hx = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Ex, Hx) : this._geometry._bind(Ex, Hx, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: xx,
            g: Ex,
            b: Hx
          } = this.color;
          this._color4.set(xx, Ex, Hx, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(xx, Ex, Hx) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Kx = this.r_().bS();
        return this._unIndexed ? Kx.drawArraysType(ox.e.LineListDrawMode, xx.verticesStart, xx.verticesCount, Hx) : Kx.drawElementsType(ox.e.LineListDrawMode, xx.indexStart, xx.indexCount, Hx), this
      }
      dispose(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Ex) && this.material?.dispose(!1, !1, !0), super.dispose(xx)
      }
      clone(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (Ex && void 0 === Ex._addToSceneRootNodes) {
          const Hx = Ex;
          return Hx.source = this, new ax(xx, this.r_(), Hx.parent, Hx.source, Hx.doNotCloneChildren)
        }
        return new ax(xx, this.r_(), Ex, this, Hx)
      }
      createInstance(xx) {
        const Ex = new Rx(xx, this);
        if (this.kKx) {
          Ex.kKx = {};
          for (const xx in this.kKx) Ex.kKx[xx] = this.kKx[xx]
        }
        return Ex
      }
      serialize(xx) {
        super.serialize(xx), xx.color = this.color.THx(), xx.alpha = this.alpha
      }
      static Parse(xx, Ex) {
        const Hx = new ax(xx.name, Ex);
        return Hx.color = Kx.e.FromArray(xx.color), Hx.alpha = xx.alpha, Hx
      }
    }
    ax.ForceGLSL = !1;
    class Rx extends Bx.b {
      constructor(xx, Ex) {
        super(xx, Ex), this.intersectionThreshold = Ex.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let tx = !1;

    function Ax() {
      tx || (tx = !0, vx.e._LinesMeshParser = (xx, Ex) => ax.Parse(xx, Ex))
    }(dx = ax.prototype).enableEdgesRendering ?? (dx.enableEdgesRendering = (0, ux.h)("LinesMesh", "enableEdgesRendering")), (Gx = Rx.prototype).enableEdgesRendering ?? (Gx.enableEdgesRendering = (0, ux.h)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);