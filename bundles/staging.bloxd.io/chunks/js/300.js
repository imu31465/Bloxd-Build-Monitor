export const id = 300;
export const ids = [300];
export const modules = {
  42973: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ux
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(42981),
      Jx = Ox(43003),
      tx = Ox(42949),
      Sx = Ox(42853);
    let Dx = (() => {
      var xx;
      let Hx, Ox, cx, Jx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
        Fx = [],
        ux = [],
        dx = [],
        Gx = [],
        bx = [],
        Mx = [],
        Qx = [],
        mx = [],
        sx = [],
        nx = [],
        lx = [],
        ex = [],
        px = [],
        Ex = [];
      return xx = class {
        constructor() {
          this.keysUp = (0, rx.k)(this, Ax, [38]), this.keysUpward = ((0, rx.k)(this, fx), (0, rx.k)(this, Tx, [33])), this.keysDown = ((0, rx.k)(this, ax), (0, rx.k)(this, Px, [40])), this.keysDownward = ((0, rx.k)(this, zx), (0, rx.k)(this, Wx, [34])), this.keysLeft = ((0, rx.k)(this, Yx), (0, rx.k)(this, Fx, [37])), this.keysRight = ((0, rx.k)(this, ux), (0, rx.k)(this, dx, [39])), this.rotationSpeed = ((0, rx.k)(this, Gx), (0, rx.k)(this, bx, .5)), this.keysRotateLeft = ((0, rx.k)(this, Mx), (0, rx.k)(this, Qx, [])), this.keysRotateRight = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, [])), this.keysRotateUp = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, [])), this.keysRotateDown = ((0, rx.k)(this, ex), (0, rx.k)(this, px, [])), this._keys = ((0, rx.k)(this, Ex), new Array)
        }
        attachControl(xx) {
          xx = Sx.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.qL(), this._engine = this._scene.rj(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Hx => {
            const Ox = Hx.event;
            if (!Ox.metaKey)
              if (Hx.type === tx.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysUpward.indexOf(Ox.keyCode) || -1 !== this.keysDownward.indexOf(Ox.keyCode) || -1 !== this.keysRotateLeft.indexOf(Ox.keyCode) || -1 !== this.keysRotateRight.indexOf(Ox.keyCode) || -1 !== this.keysRotateUp.indexOf(Ox.keyCode) || -1 !== this.keysRotateDown.indexOf(Ox.keyCode)) {
                  -1 === this._keys.indexOf(Ox.keyCode) && this._keys.push(Ox.keyCode), xx || Ox.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysUpward.indexOf(Ox.keyCode) || -1 !== this.keysDownward.indexOf(Ox.keyCode) || -1 !== this.keysRotateLeft.indexOf(Ox.keyCode) || -1 !== this.keysRotateRight.indexOf(Ox.keyCode) || -1 !== this.keysRotateUp.indexOf(Ox.keyCode) || -1 !== this.keysRotateDown.indexOf(Ox.keyCode)) {
              const Hx = this._keys.indexOf(Ox.keyCode);
              Hx >= 0 && this._keys.splice(Hx, 1), xx || Ox.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              Hx = xx.movement.input,
              Ox = Hx.getEntry("keyboard", "translate"),
              rx = Hx.getEntry("keyboard", "rotate"),
              Kx = rx?.sensitivity ?? 1,
              cx = xx._localDirection.BHx(0, 0, 0);
            for (let hx = 0; hx < this._keys.length; hx++) {
              const Hx = this._keys[hx]; - 1 !== this.keysLeft.indexOf(Hx) ? cx.x -= 1 : -1 !== this.keysUp.indexOf(Hx) ? cx.z += 1 : -1 !== this.keysRight.indexOf(Hx) ? cx.x += 1 : -1 !== this.keysDown.indexOf(Hx) ? cx.z -= 1 : -1 !== this.keysUpward.indexOf(Hx) ? cx.y += 1 : -1 !== this.keysDownward.indexOf(Hx) ? cx.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Hx) ? rx && (xx.cameraRotation.y -= this._getLocalRotation() * Kx) : -1 !== this.keysRotateRight.indexOf(Hx) ? rx && (xx.cameraRotation.y += this._getLocalRotation() * Kx) : -1 !== this.keysRotateUp.indexOf(Hx) ? rx && (xx.cameraRotation.x -= this._getLocalRotation() * Kx) : -1 !== this.keysRotateDown.indexOf(Hx) && rx && (xx.cameraRotation.x += this._getLocalRotation() * Kx)
            }
            if (Ox && (0 !== cx.x || 0 !== cx.y || 0 !== cx.z)) {
              const Hx = xx._computeLocalCameraSpeed() * (Ox.sensitivity ?? 1);
              cx.normalize().scaleInPlace(Hx), xx.qL().useRightHandedSystem && (cx.z *= -1), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), hx.n.TransformNormalToRef(cx, xx._cameraTransformMatrix, xx._transformedDirection), xx.cameraDirection.addInPlace(xx._transformedDirection)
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
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], Nx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, Hx) => {
              xx.keysUp = Hx
            }
          },
          metadata: hx
        }, Ax, fx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUpward" in xx,
            get: xx => xx.keysUpward,
            set: (xx, Hx) => {
              xx.keysUpward = Hx
            }
          },
          metadata: hx
        }, Tx, ax), (0, rx.h)(null, null, cx, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, Hx) => {
              xx.keysDown = Hx
            }
          },
          metadata: hx
        }, Px, zx), (0, rx.h)(null, null, Jx, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDownward" in xx,
            get: xx => xx.keysDownward,
            set: (xx, Hx) => {
              xx.keysDownward = Hx
            }
          },
          metadata: hx
        }, Wx, Yx), (0, rx.h)(null, null, Dx, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, Hx) => {
              xx.keysLeft = Hx
            }
          },
          metadata: hx
        }, Fx, ux), (0, rx.h)(null, null, ox, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, Hx) => {
              xx.keysRight = Hx
            }
          },
          metadata: hx
        }, dx, Gx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "rotationSpeed" in xx,
            get: xx => xx.rotationSpeed,
            set: (xx, Hx) => {
              xx.rotationSpeed = Hx
            }
          },
          metadata: hx
        }, bx, Mx), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateLeft" in xx,
            get: xx => xx.keysRotateLeft,
            set: (xx, Hx) => {
              xx.keysRotateLeft = Hx
            }
          },
          metadata: hx
        }, Qx, mx), (0, rx.h)(null, null, Ix, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateRight" in xx,
            get: xx => xx.keysRotateRight,
            set: (xx, Hx) => {
              xx.keysRotateRight = Hx
            }
          },
          metadata: hx
        }, sx, nx), (0, rx.h)(null, null, jx, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateUp" in xx,
            get: xx => xx.keysRotateUp,
            set: (xx, Hx) => {
              xx.keysRotateUp = Hx
            }
          },
          metadata: hx
        }, lx, ex), (0, rx.h)(null, null, Nx, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateDown" in xx,
            get: xx => xx.keysRotateDown,
            set: (xx, Hx) => {
              xx.keysRotateDown = Hx
            }
          },
          metadata: hx
        }, px, Ex), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx
    })();
    Jx.d.FreeCameraKeyboardMoveInput = Dx;
    var ox = Ox(39463),
      ix = Ox(42946);
    let Xx = (() => {
      var xx;
      let Hx, Ox, hx = [],
        cx = [],
        Jx = [],
        tx = [];
      return xx = class {
        _applyPointerRotation(xx, Hx) {
          this._pointerConditions.button = this._currentActiveButton;
          const Ox = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Ox || "rotate" !== Ox.interaction) return;
          const rx = Ox.Y_ ?? Ox.sensitivity ?? 1 / this.angularSensibility,
            Kx = Ox.F_ ?? Ox.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += xx * rx, this.camera.cameraRotation.x += Hx * Kx
        }
        constructor() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = xx, this.buttons = (0, rx.k)(this, hx, [0, 1, 2]), this.angularSensibility = ((0, rx.k)(this, cx), (0, rx.k)(this, Jx, 2e3)), this._pointerInput = (0, rx.k)(this, tx), this._previousPosition = null, this.onPointerMovedObservable = new ox.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(xx) {
          xx = Sx.h.BackCompatCameraNoPreventDefault(arguments);
          const Hx = this.camera.rj(),
            Ox = Hx.getInputElement();
          this._pointerInput || (this._pointerInput = rx => {
            const Kx = rx.event,
              hx = "touch" === Kx.pointerType;
            if (!this.touchEnabled && hx) return;
            if (rx.type !== ix.d.POINTERMOVE && -1 === this.buttons.indexOf(Kx.button)) return;
            const cx = Kx.target;
            if (rx.type === ix.d.POINTERDOWN) {
              if (hx && -1 !== this._activePointerId || !hx && -1 !== this._currentActiveButton) return;
              this._activePointerId = Kx.pointerId;
              try {
                cx?.setPointerCapture(Kx.pointerId)
              } catch (Jx) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Kx.button), this._previousPosition = {
                x: Kx.clientX,
                y: Kx.clientY
              }, xx || (Kx.preventDefault(), Ox && Ox.focus()), Hx.isPointerLock && this._onMouseMove && this._onMouseMove(rx.event)
            } else if (rx.type === ix.d.POINTERUP) {
              if (hx && this._activePointerId !== Kx.pointerId || !hx && this._currentActiveButton !== Kx.button) return;
              try {
                cx?.releasePointerCapture(Kx.pointerId)
              } catch (Jx) {}
              this._currentActiveButton = -1, this._previousPosition = null, xx || Kx.preventDefault(), this._activePointerId = -1
            } else if (rx.type === ix.d.POINTERMOVE && (this._activePointerId === Kx.pointerId || !hx))
              if (Hx.isPointerLock && this._onMouseMove) this._onMouseMove(rx.event);
              else if (this._previousPosition) {
              const Hx = this.camera._calculateHandednessMultiplier(),
                Ox = (Kx.clientX - this._previousPosition.x) * Hx,
                rx = (Kx.clientY - this._previousPosition.y) * Hx;
              this._allowCameraRotation && this._applyPointerRotation(Ox, rx), this.onPointerMovedObservable.notifyObservers({
                offsetX: Ox,
                offsetY: rx
              }), this._previousPosition = {
                x: Kx.clientX,
                y: Kx.clientY
              }, xx || Kx.preventDefault()
            }
          }), this._onMouseMove = Ox => {
            if (!Hx.isPointerLock) return;
            const rx = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Ox.movementX * rx, Ox.movementY * rx), this._previousPosition = null, xx || Ox.preventDefault()
          }, this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._pointerInput, ix.d.POINTERDOWN | ix.d.POINTERUP | ix.d.POINTERMOVE), Ox && (this._contextMenuBind = xx => this.onContextMenu(xx), Ox.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(xx) {
          xx.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const xx = this.camera.rj().getInputElement();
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
        const Sx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: xx => "buttons" in xx,
            get: xx => xx.buttons,
            set: (xx, Hx) => {
              xx.buttons = Hx
            }
          },
          metadata: Sx
        }, hx, cx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSensibility" in xx,
            get: xx => xx.angularSensibility,
            set: (xx, Hx) => {
              xx.angularSensibility = Hx
            }
          },
          metadata: Sx
        }, Jx, tx), Sx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sx
        })
      })(), xx
    })();
    Jx.d.FreeCameraMouseInput = Xx;
    var Ix = Ox(42954);
    let jx = (() => {
      var xx;
      let Hx, Ox, hx, cx = [],
        Jx = [],
        tx = [],
        Dx = [],
        Xx = [],
        jx = [];
      return xx = class {
        constructor() {
          this.wheelPrecisionX = (0, rx.k)(this, cx, 3), this.wheelPrecisionY = ((0, rx.k)(this, Jx), (0, rx.k)(this, tx, 3)), this.wheelPrecisionZ = ((0, rx.k)(this, Dx), (0, rx.k)(this, Xx, 3)), this.onChangedObservable = ((0, rx.k)(this, jx), new ox.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(xx) {
          xx = Sx.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = Hx => {
            if (Hx.type !== ix.d.POINTERWHEEL) return;
            const Ox = Hx.event,
              rx = Ox.deltaMode === Ix.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * rx * Ox.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * rx * Ox.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * rx * Ox.deltaZ / this._normalize, Ox.preventDefault && (xx || Ox.preventDefault())
          }, this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._wheel, ix.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Sx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionX" in xx,
            get: xx => xx.wheelPrecisionX,
            set: (xx, Hx) => {
              xx.wheelPrecisionX = Hx
            }
          },
          metadata: Sx
        }, cx, Jx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionY" in xx,
            get: xx => xx.wheelPrecisionY,
            set: (xx, Hx) => {
              xx.wheelPrecisionY = Hx
            }
          },
          metadata: Sx
        }, tx, Dx), (0, rx.h)(null, null, hx, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionZ" in xx,
            get: xx => xx.wheelPrecisionZ,
            set: (xx, Hx) => {
              xx.wheelPrecisionZ = Hx
            }
          },
          metadata: Sx
        }, Xx, jx), Sx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sx
        })
      })(), xx
    })();
    var Nx;
    ! function(xx) {
      xx[xx.MoveRelative = 0] = "MoveRelative", xx[xx.RotateRelative = 1] = "RotateRelative", xx[xx.MoveScene = 2] = "MoveScene"
    }(Nx || (Nx = {}));
    let Ax = (() => {
      var xx;
      let Hx, Ox, cx, Jx, tx, Sx, Dx, ox, ix, Xx = jx,
        Ix = [];
      return xx = class extends Xx {
        constructor() {
          super(...arguments), this.camera = (0, rx.k)(this, Ix), this._moveRelative = hx.n.Zero(), this._rotateRelative = hx.n.Zero(), this._moveScene = hx.n.Zero(), this._wheelXAction = Nx.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Nx.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(xx) {
          null === xx && this._wheelXAction !== Nx.MoveRelative || (this._wheelXAction = Nx.MoveRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Nx.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(xx) {
          null === xx && this._wheelYAction !== Nx.MoveRelative || (this._wheelYAction = Nx.MoveRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Nx.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(xx) {
          null === xx && this._wheelZAction !== Nx.MoveRelative || (this._wheelZAction = Nx.MoveRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Nx.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(xx) {
          null === xx && this._wheelXAction !== Nx.RotateRelative || (this._wheelXAction = Nx.RotateRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Nx.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(xx) {
          null === xx && this._wheelYAction !== Nx.RotateRelative || (this._wheelYAction = Nx.RotateRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Nx.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(xx) {
          null === xx && this._wheelZAction !== Nx.RotateRelative || (this._wheelZAction = Nx.RotateRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Nx.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(xx) {
          null === xx && this._wheelXAction !== Nx.MoveScene || (this._wheelXAction = Nx.MoveScene, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Nx.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(xx) {
          null === xx && this._wheelYAction !== Nx.MoveScene || (this._wheelYAction = Nx.MoveScene, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Nx.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(xx) {
          null === xx && this._wheelZAction !== Nx.MoveScene || (this._wheelZAction = Nx.MoveScene, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Nx.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.NHx(0), this._rotateRelative.NHx(0), this._moveScene.NHx(0), this._updateCamera(), this.camera.qL().useRightHandedSystem && (this._moveRelative.z *= -1);
          const xx = hx.b.Zero();
          this.camera.getViewMatrix().invertToRef(xx);
          const Hx = hx.n.Zero();
          hx.n.TransformNormalToRef(this._moveRelative, xx, Hx), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Hx), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(xx, Hx, Ox) {
          if (0 === xx) return;
          if (null === Hx || null === Ox) return;
          let rx = null;
          switch (Hx) {
            case Nx.MoveRelative:
              rx = this._moveRelative;
              break;
            case Nx.RotateRelative:
              rx = this._rotateRelative;
              break;
            case Nx.MoveScene:
              rx = this._moveScene
          }
          switch (Ox) {
            case 0:
              rx.set(xx, 0, 0);
              break;
            case 1:
              rx.set(0, xx, 0);
              break;
            case 2:
              rx.set(0, 0, xx)
          }
        }
      }, (() => {
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], (0, rx.h)(xx, null, Hx, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelXMoveRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, Ox, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelYMoveRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, cx, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelZMoveRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, Jx, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXRotateRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelXRotateRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, tx, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYRotateRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelYRotateRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, Sx, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZRotateRelative" in xx,
            set: (xx, Hx) => {
              xx.wheelZRotateRelative = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, Dx, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveScene" in xx,
            set: (xx, Hx) => {
              xx.wheelXMoveScene = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, ox, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveScene" in xx,
            set: (xx, Hx) => {
              xx.wheelYMoveScene = Hx
            }
          },
          metadata: hx
        }, null, Ix), (0, rx.h)(xx, null, ix, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveScene" in xx,
            set: (xx, Hx) => {
              xx.wheelZMoveScene = Hx
            }
          },
          metadata: hx
        }, null, Ix), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx
    })();
    Jx.d.FreeCameraMouseWheelInput = Ax;
    let fx = (() => {
      var xx;
      let Hx, Ox, cx = [],
        Jx = [],
        tx = [],
        Dx = [];
      return xx = class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = xx, this.touchAngularSensibility = (0, rx.k)(this, cx, 2e5), this.touchMoveSensibility = ((0, rx.k)(this, Jx), (0, rx.k)(this, tx, 250)), this.singleFingerRotate = ((0, rx.k)(this, Dx), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Sx.h.IsSafari()
        }
        attachControl(xx) {
          xx = Sx.h.BackCompatCameraNoPreventDefault(arguments);
          let Hx = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Ox => {
              const rx = Ox.event,
                Kx = "mouse" === rx.pointerType || this._isSafari && "undefined" === typeof rx.pointerType;
              if (this.allowMouse || !Kx)
                if (Ox.type === ix.d.POINTERDOWN) {
                  if (xx || rx.preventDefault(), this._pointerPressed.push(rx.pointerId), 1 !== this._pointerPressed.length) return;
                  Hx = {
                    x: rx.clientX,
                    y: rx.clientY
                  }
                } else if (Ox.type === ix.d.POINTERUP) {
                xx || rx.preventDefault();
                const Ox = this._pointerPressed.indexOf(rx.pointerId);
                if (-1 === Ox) return;
                if (this._pointerPressed.splice(Ox, 1), 0 != Ox) return;
                Hx = null, this._offsetX = null, this._offsetY = null
              } else if (Ox.type === ix.d.POINTERMOVE) {
                if (xx || rx.preventDefault(), !Hx) return;
                if (0 != this._pointerPressed.indexOf(rx.pointerId)) return;
                this._offsetX = rx.clientX - Hx.x, this._offsetY = -(rx.clientY - Hx.y)
              }
            }), this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._pointerInput, ix.d.POINTERDOWN | ix.d.POINTERUP | ix.d.POINTERMOVE), this._onLostFocus) {
            const xx = this.camera.rj().getInputElement();
            xx && xx.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const xx = this.camera.rj().getInputElement();
              xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const xx = this.camera,
            Hx = xx.movement.input,
            Ox = Hx.getEntry("touch", "rotate"),
            rx = Hx.getEntry("touch", "translate"),
            Kx = xx._calculateHandednessMultiplier(),
            cx = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Ox) {
            const Hx = Ox.sensitivity ?? 1 / this.touchAngularSensibility;
            xx.cameraRotation.y = this._offsetX * Kx * Hx, cx && (xx.cameraRotation.x = -this._offsetY * Kx * Hx)
          }
          if (!cx && rx) {
            const Hx = xx._computeLocalCameraSpeed(),
              Ox = rx.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Kx = hx.j.hj[0];
            Kx.BHx(0, 0, Hx * this._offsetY * Ox), hx.b.RotationYawPitchRollToRef(xx.rotation.y, xx.rotation.x, 0, xx._cameraRotationMatrix), hx.n.TransformCoordinatesToRef(Kx, xx._cameraRotationMatrix, Kx), xx.cameraDirection.addInPlace(Kx)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchAngularSensibility" in xx,
            get: xx => xx.touchAngularSensibility,
            set: (xx, Hx) => {
              xx.touchAngularSensibility = Hx
            }
          },
          metadata: hx
        }, cx, Jx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchMoveSensibility" in xx,
            get: xx => xx.touchMoveSensibility,
            set: (xx, Hx) => {
              xx.touchMoveSensibility = Hx
            }
          },
          metadata: hx
        }, tx, Dx), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx
    })();
    Jx.d.FreeCameraTouchInput = fx;
    var Tx, ax, Px, zx = Ox(42595);
    class Wx extends Jx.e {
      constructor(xx) {
        super(xx), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Dx), this
      }
      addMouse() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Xx(xx), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Ax, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new fx), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Tx = Wx.prototype).addDeviceOrientation ?? (Tx.addDeviceOrientation = (0, zx.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ax = Wx.prototype).addVirtualJoystick ?? (ax.addVirtualJoystick = (0, zx.j)("FreeCameraInputsManager", "addVirtualJoystick")), (Px = Wx.prototype).addGamepad ?? (Px.addGamepad = (0, zx.j)("FreeCameraInputsManager", "addGamepad"));
    var Yx = Ox(42617),
      Fx = Ox(39478);
    let ux = (() => {
        var xx;
        let Hx, Ox, Jx, tx, Dx = cx.d,
          ox = [],
          ix = [],
          Xx = [],
          Ix = [],
          jx = [],
          Nx = [],
          Ax = [],
          fx = [];
        return xx = class extends Dx {
          get angularSensibility() {
            const xx = this.inputs.attached.mouse;
            return xx ? xx.angularSensibility : 0
          }
          set angularSensibility(xx) {
            const Hx = this.inputs.attached.mouse;
            Hx && (Hx.angularSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysUp = xx)
          }
          get keysUpward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUpward : []
          }
          set keysUpward(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysUpward = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysDown = xx)
          }
          get keysDownward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDownward : []
          }
          set keysDownward(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysDownward = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRight = xx)
          }
          get keysRotateLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateLeft : []
          }
          set keysRotateLeft(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRotateLeft = xx)
          }
          get keysRotateRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateRight : []
          }
          set keysRotateRight(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRotateRight = xx)
          }
          get keysRotateUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateUp : []
          }
          set keysRotateUp(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRotateUp = xx)
          }
          get keysRotateDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateDown : []
          }
          set keysRotateDown(xx) {
            const Hx = this.inputs.attached.keyboard;
            Hx && (Hx.keysRotateDown = xx)
          }
          constructor(xx, Hx, Ox) {
            var Kx;
            super(xx, Hx, Ox, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Kx = this, this.ellipsoid = (0, rx.k)(this, ox, new hx.n(.5, 1, .5)), this.ellipsoidOffset = ((0, rx.k)(this, ix), (0, rx.k)(this, Xx, new hx.n(0, 0, 0))), this.checkCollisions = ((0, rx.k)(this, Ix), (0, rx.k)(this, jx, !1)), this.applyGravity = ((0, rx.k)(this, Nx), (0, rx.k)(this, Ax, !1)), this.inputs = (0, rx.k)(this, fx), this._needMoveForGravity = !1, this._oldPosition = hx.n.Zero(), this._diffPosition = hx.n.Zero(), this._newPosition = hx.n.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(xx, Hx) {
              let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Kx._newPosition.xR(Hx), Kx._newPosition.subtractToRef(Kx._oldPosition, Kx._diffPosition), Kx._diffPosition.length() > Yx.d.CollisionsEpsilon && (Kx.position.addToRef(Kx._diffPosition, Kx._deferredPositionUpdate), Kx._deferOnly ? Kx._deferredUpdated = !0 : Kx.position.xR(Kx._deferredPositionUpdate), Kx.hX && Ox && Kx.hX(Ox))
            }, this.inputs = new Wx(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(xx, Hx) {
            Hx = Sx.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Hx)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new hx.n(0, 0, 0), this.cameraRotation = new hx.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(xx) {
            this._collisionMask = isNaN(xx) ? -1 : xx
          }
          _collideWithWorld(xx) {
            let Hx;
            Hx = this.parent ? hx.n.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Hx.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Ox = this.qL().collisionCoordinator;
            this._collider || (this._collider = Ox.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let rx = xx;
            this.applyGravity && (rx = xx.add(this.qL().gravity)), Ox.getNewPosition(this._oldPosition, rx, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = hx.n.Zero(), this._transformedDirection = hx.n.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.qL().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.J)()], Ox = [(0, Kx.J)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoid" in xx,
              get: xx => xx.ellipsoid,
              set: (xx, Hx) => {
                xx.ellipsoid = Hx
              }
            },
            metadata: hx
          }, ox, ix), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoidOffset" in xx,
              get: xx => xx.ellipsoidOffset,
              set: (xx, Hx) => {
                xx.ellipsoidOffset = Hx
              }
            },
            metadata: hx
          }, Xx, Ix), (0, rx.h)(null, null, Jx, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: xx => "checkCollisions" in xx,
              get: xx => xx.checkCollisions,
              set: (xx, Hx) => {
                xx.checkCollisions = Hx
              }
            },
            metadata: hx
          }, jx, Nx), (0, rx.h)(null, null, tx, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyGravity" in xx,
              get: xx => xx.applyGravity,
              set: (xx, Hx) => {
                xx.applyGravity = Hx
              }
            },
            metadata: hx
          }, Ax, fx), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      dx = !1;
    dx || (dx = !0, (0, Fx.f)("BABYLON.FreeCamera", ux))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);