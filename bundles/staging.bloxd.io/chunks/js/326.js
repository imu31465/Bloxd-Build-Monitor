export const id = 326;
export const ids = [326];
export const modules = {
  44310: (xx, px, gx) => {
    gx.d(px, {
      e: () => Tx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(44314),
      Fx = gx(44347),
      fx = gx(44295),
      zx = gx(44214);
    let kx = (() => {
      var xx;
      let px, gx, bx, Fx, kx, sx, ax, wx, Nx, lx, Ix, cx = [],
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
        Lx = [],
        Tx = [],
        Cx = [],
        Hx = [],
        Bx = [],
        ex = [],
        Xx = [],
        yx = [],
        Dx = [],
        Jx = [],
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [];
      return xx = class {
        constructor() {
          this.keysUp = (0, Zx.l)(this, cx, [38]), this.keysUpward = ((0, Zx.l)(this, vx), (0, Zx.l)(this, dx, [33])), this.keysDown = ((0, Zx.l)(this, Yx), (0, Zx.l)(this, qx, [40])), this.keysDownward = ((0, Zx.l)(this, hx), (0, Zx.l)(this, nx, [34])), this.keysLeft = ((0, Zx.l)(this, ox), (0, Zx.l)(this, Lx, [37])), this.keysRight = ((0, Zx.l)(this, Tx), (0, Zx.l)(this, Cx, [39])), this.rotationSpeed = ((0, Zx.l)(this, Hx), (0, Zx.l)(this, Bx, .5)), this.keysRotateLeft = ((0, Zx.l)(this, ex), (0, Zx.l)(this, Xx, [])), this.keysRotateRight = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, [])), this.keysRotateUp = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, [])), this.keysRotateDown = ((0, Zx.l)(this, Kx), (0, Zx.l)(this, Wx, [])), this._keys = ((0, Zx.l)(this, tx), new Array)
        }
        attachControl(xx) {
          xx = zx.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pG(), this._engine = this._scene.uN(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((px => {
            const gx = px.event;
            if (!gx.metaKey)
              if (px.type === fx.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(gx.keyCode) || -1 !== this.keysDown.indexOf(gx.keyCode) || -1 !== this.keysLeft.indexOf(gx.keyCode) || -1 !== this.keysRight.indexOf(gx.keyCode) || -1 !== this.keysUpward.indexOf(gx.keyCode) || -1 !== this.keysDownward.indexOf(gx.keyCode) || -1 !== this.keysRotateLeft.indexOf(gx.keyCode) || -1 !== this.keysRotateRight.indexOf(gx.keyCode) || -1 !== this.keysRotateUp.indexOf(gx.keyCode) || -1 !== this.keysRotateDown.indexOf(gx.keyCode)) {
                  -1 === this._keys.indexOf(gx.keyCode) && this._keys.push(gx.keyCode), xx || gx.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(gx.keyCode) || -1 !== this.keysDown.indexOf(gx.keyCode) || -1 !== this.keysLeft.indexOf(gx.keyCode) || -1 !== this.keysRight.indexOf(gx.keyCode) || -1 !== this.keysUpward.indexOf(gx.keyCode) || -1 !== this.keysDownward.indexOf(gx.keyCode) || -1 !== this.keysRotateLeft.indexOf(gx.keyCode) || -1 !== this.keysRotateRight.indexOf(gx.keyCode) || -1 !== this.keysRotateUp.indexOf(gx.keyCode) || -1 !== this.keysRotateDown.indexOf(gx.keyCode)) {
              const px = this._keys.indexOf(gx.keyCode);
              px >= 0 && this._keys.splice(px, 1), xx || gx.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              px = xx.movement.input,
              gx = px.getEntry("keyboard", "translate"),
              Zx = px.getEntry("keyboard", "rotate"),
              Px = Zx?.sensitivity ?? 1,
              bx = xx._localDirection.Egx(0, 0, 0);
            for (let Ux = 0; Ux < this._keys.length; Ux++) {
              const px = this._keys[Ux]; - 1 !== this.keysLeft.indexOf(px) ? bx.x -= 1 : -1 !== this.keysUp.indexOf(px) ? bx.z += 1 : -1 !== this.keysRight.indexOf(px) ? bx.x += 1 : -1 !== this.keysDown.indexOf(px) ? bx.z -= 1 : -1 !== this.keysUpward.indexOf(px) ? bx.y += 1 : -1 !== this.keysDownward.indexOf(px) ? bx.y -= 1 : -1 !== this.keysRotateLeft.indexOf(px) ? Zx && (xx.cameraRotation.y -= this._getLocalRotation() * Px) : -1 !== this.keysRotateRight.indexOf(px) ? Zx && (xx.cameraRotation.y += this._getLocalRotation() * Px) : -1 !== this.keysRotateUp.indexOf(px) ? Zx && (xx.cameraRotation.x -= this._getLocalRotation() * Px) : -1 !== this.keysRotateDown.indexOf(px) && Zx && (xx.cameraRotation.x += this._getLocalRotation() * Px)
            }
            if (gx && (0 !== bx.x || 0 !== bx.y || 0 !== bx.z)) {
              const px = xx._computeLocalCameraSpeed() * (gx.sensitivity ?? 1);
              bx.normalize().scaleInPlace(px), xx.pG().useRightHandedSystem && (bx.z *= -1), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), Ux.o.TransformNormalToRef(bx, xx._cameraTransformMatrix, xx._transformedDirection), xx.cameraDirection.addInPlace(xx._transformedDirection)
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
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], bx = [(0, Px.L)()], Fx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.L)()], ax = [(0, Px.L)()], wx = [(0, Px.L)()], Nx = [(0, Px.L)()], lx = [(0, Px.L)()], Ix = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, px) => {
              xx.keysUp = px
            }
          },
          metadata: Ux
        }, cx, vx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUpward" in xx,
            get: xx => xx.keysUpward,
            set: (xx, px) => {
              xx.keysUpward = px
            }
          },
          metadata: Ux
        }, dx, Yx), (0, Zx.h)(null, null, bx, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, px) => {
              xx.keysDown = px
            }
          },
          metadata: Ux
        }, qx, hx), (0, Zx.h)(null, null, Fx, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDownward" in xx,
            get: xx => xx.keysDownward,
            set: (xx, px) => {
              xx.keysDownward = px
            }
          },
          metadata: Ux
        }, nx, ox), (0, Zx.h)(null, null, kx, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, px) => {
              xx.keysLeft = px
            }
          },
          metadata: Ux
        }, Lx, Tx), (0, Zx.h)(null, null, sx, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, px) => {
              xx.keysRight = px
            }
          },
          metadata: Ux
        }, Cx, Hx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "rotationSpeed" in xx,
            get: xx => xx.rotationSpeed,
            set: (xx, px) => {
              xx.rotationSpeed = px
            }
          },
          metadata: Ux
        }, Bx, ex), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateLeft" in xx,
            get: xx => xx.keysRotateLeft,
            set: (xx, px) => {
              xx.keysRotateLeft = px
            }
          },
          metadata: Ux
        }, Xx, yx), (0, Zx.h)(null, null, Nx, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateRight" in xx,
            get: xx => xx.keysRotateRight,
            set: (xx, px) => {
              xx.keysRotateRight = px
            }
          },
          metadata: Ux
        }, Dx, Jx), (0, Zx.h)(null, null, lx, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateUp" in xx,
            get: xx => xx.keysRotateUp,
            set: (xx, px) => {
              xx.keysRotateUp = px
            }
          },
          metadata: Ux
        }, Qx, Kx), (0, Zx.h)(null, null, Ix, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRotateDown" in xx,
            get: xx => xx.keysRotateDown,
            set: (xx, px) => {
              xx.keysRotateDown = px
            }
          },
          metadata: Ux
        }, Wx, tx), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx
    })();
    Fx.d.FreeCameraKeyboardMoveInput = kx;
    var sx = gx(40693),
      ax = gx(44288);
    let wx = (() => {
      var xx;
      let px, gx, Ux = [],
        bx = [],
        Fx = [],
        fx = [];
      return xx = class {
        _applyPointerRotation(xx, px) {
          this._pointerConditions.button = this._currentActiveButton;
          const gx = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!gx || "rotate" !== gx.interaction) return;
          const Zx = gx.Ixx ?? gx.sensitivity ?? 1 / this.angularSensibility,
            Px = gx.cxx ?? gx.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += xx * Zx, this.camera.cameraRotation.x += px * Px
        }
        constructor() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = xx, this.buttons = (0, Zx.l)(this, Ux, [0, 1, 2]), this.angularSensibility = ((0, Zx.l)(this, bx), (0, Zx.l)(this, Fx, 2e3)), this._pointerInput = (0, Zx.l)(this, fx), this._previousPosition = null, this.onPointerMovedObservable = new sx.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(xx) {
          xx = zx.e.BackCompatCameraNoPreventDefault(arguments);
          const px = this.camera.uN(),
            gx = px.getInputElement();
          this._pointerInput || (this._pointerInput = Zx => {
            const Px = Zx.event,
              Ux = "touch" === Px.pointerType;
            if (!this.touchEnabled && Ux) return;
            if (Zx.type !== ax.e.POINTERMOVE && -1 === this.buttons.indexOf(Px.button)) return;
            const bx = Px.target;
            if (Zx.type === ax.e.POINTERDOWN) {
              if (Ux && -1 !== this._activePointerId || !Ux && -1 !== this._currentActiveButton) return;
              this._activePointerId = Px.pointerId;
              try {
                bx?.setPointerCapture(Px.pointerId)
              } catch (Fx) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Px.button), this._previousPosition = {
                x: Px.clientX,
                y: Px.clientY
              }, xx || (Px.preventDefault(), gx && gx.focus()), px.isPointerLock && this._onMouseMove && this._onMouseMove(Zx.event)
            } else if (Zx.type === ax.e.POINTERUP) {
              if (Ux && this._activePointerId !== Px.pointerId || !Ux && this._currentActiveButton !== Px.button) return;
              try {
                bx?.releasePointerCapture(Px.pointerId)
              } catch (Fx) {}
              this._currentActiveButton = -1, this._previousPosition = null, xx || Px.preventDefault(), this._activePointerId = -1
            } else if (Zx.type === ax.e.POINTERMOVE && (this._activePointerId === Px.pointerId || !Ux))
              if (px.isPointerLock && this._onMouseMove) this._onMouseMove(Zx.event);
              else if (this._previousPosition) {
              const px = this.camera._calculateHandednessMultiplier(),
                gx = (Px.clientX - this._previousPosition.x) * px,
                Zx = (Px.clientY - this._previousPosition.y) * px;
              this._allowCameraRotation && this._applyPointerRotation(gx, Zx), this.onPointerMovedObservable.notifyObservers({
                offsetX: gx,
                offsetY: Zx
              }), this._previousPosition = {
                x: Px.clientX,
                y: Px.clientY
              }, xx || Px.preventDefault()
            }
          }), this._onMouseMove = gx => {
            if (!px.isPointerLock) return;
            const Zx = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(gx.movementX * Zx, gx.movementY * Zx), this._previousPosition = null, xx || gx.preventDefault()
          }, this._observer = this.camera.pG()._inputManager._addCameraPointerObserver(this._pointerInput, ax.e.POINTERDOWN | ax.e.POINTERUP | ax.e.POINTERMOVE), gx && (this._contextMenuBind = xx => this.onContextMenu(xx), gx.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(xx) {
          xx.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.pG()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const xx = this.camera.uN().getInputElement();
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
        const zx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: xx => "buttons" in xx,
            get: xx => xx.buttons,
            set: (xx, px) => {
              xx.buttons = px
            }
          },
          metadata: zx
        }, Ux, bx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSensibility" in xx,
            get: xx => xx.angularSensibility,
            set: (xx, px) => {
              xx.angularSensibility = px
            }
          },
          metadata: zx
        }, Fx, fx), zx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zx
        })
      })(), xx
    })();
    Fx.d.FreeCameraMouseInput = wx;
    var Nx = gx(44303);
    let lx = (() => {
      var xx;
      let px, gx, Ux, bx = [],
        Fx = [],
        fx = [],
        kx = [],
        wx = [],
        lx = [];
      return xx = class {
        constructor() {
          this.wheelPrecisionX = (0, Zx.l)(this, bx, 3), this.wheelPrecisionY = ((0, Zx.l)(this, Fx), (0, Zx.l)(this, fx, 3)), this.wheelPrecisionZ = ((0, Zx.l)(this, kx), (0, Zx.l)(this, wx, 3)), this.onChangedObservable = ((0, Zx.l)(this, lx), new sx.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(xx) {
          xx = zx.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = px => {
            if (px.type !== ax.e.POINTERWHEEL) return;
            const gx = px.event,
              Zx = gx.deltaMode === Nx.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Zx * gx.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Zx * gx.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Zx * gx.deltaZ / this._normalize, gx.preventDefault && (xx || gx.preventDefault())
          }, this._observer = this.camera.pG()._inputManager._addCameraPointerObserver(this._wheel, ax.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.pG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const zx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionX" in xx,
            get: xx => xx.wheelPrecisionX,
            set: (xx, px) => {
              xx.wheelPrecisionX = px
            }
          },
          metadata: zx
        }, bx, Fx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionY" in xx,
            get: xx => xx.wheelPrecisionY,
            set: (xx, px) => {
              xx.wheelPrecisionY = px
            }
          },
          metadata: zx
        }, fx, kx), (0, Zx.h)(null, null, Ux, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecisionZ" in xx,
            get: xx => xx.wheelPrecisionZ,
            set: (xx, px) => {
              xx.wheelPrecisionZ = px
            }
          },
          metadata: zx
        }, wx, lx), zx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zx
        })
      })(), xx
    })();
    var Ix;
    ! function(xx) {
      xx[xx.MoveRelative = 0] = "MoveRelative", xx[xx.RotateRelative = 1] = "RotateRelative", xx[xx.MoveScene = 2] = "MoveScene"
    }(Ix || (Ix = {}));
    let cx = (() => {
      var xx;
      let px, gx, bx, Fx, fx, zx, kx, sx, ax, wx = lx,
        Nx = [];
      return xx = class extends wx {
        constructor() {
          super(...arguments), this.camera = (0, Zx.l)(this, Nx), this._moveRelative = Ux.o.Zero(), this._rotateRelative = Ux.o.Zero(), this._moveScene = Ux.o.Zero(), this._wheelXAction = Ix.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ix.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(xx) {
          null === xx && this._wheelXAction !== Ix.MoveRelative || (this._wheelXAction = Ix.MoveRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Ix.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(xx) {
          null === xx && this._wheelYAction !== Ix.MoveRelative || (this._wheelYAction = Ix.MoveRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Ix.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(xx) {
          null === xx && this._wheelZAction !== Ix.MoveRelative || (this._wheelZAction = Ix.MoveRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Ix.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(xx) {
          null === xx && this._wheelXAction !== Ix.RotateRelative || (this._wheelXAction = Ix.RotateRelative, this._wheelXActionCoordinate = xx)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Ix.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(xx) {
          null === xx && this._wheelYAction !== Ix.RotateRelative || (this._wheelYAction = Ix.RotateRelative, this._wheelYActionCoordinate = xx)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Ix.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(xx) {
          null === xx && this._wheelZAction !== Ix.RotateRelative || (this._wheelZAction = Ix.RotateRelative, this._wheelZActionCoordinate = xx)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Ix.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(xx) {
          null === xx && this._wheelXAction !== Ix.MoveScene || (this._wheelXAction = Ix.MoveScene, this._wheelXActionCoordinate = xx)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Ix.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(xx) {
          null === xx && this._wheelYAction !== Ix.MoveScene || (this._wheelYAction = Ix.MoveScene, this._wheelYActionCoordinate = xx)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Ix.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(xx) {
          null === xx && this._wheelZAction !== Ix.MoveScene || (this._wheelZAction = Ix.MoveScene, this._wheelZActionCoordinate = xx)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Ix.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.dgx(0), this._rotateRelative.dgx(0), this._moveScene.dgx(0), this._updateCamera(), this.camera.pG().useRightHandedSystem && (this._moveRelative.z *= -1);
          const xx = Ux.b.Zero();
          this.camera.getViewMatrix().invertToRef(xx);
          const px = Ux.o.Zero();
          Ux.o.TransformNormalToRef(this._moveRelative, xx, px), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(px), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(xx, px, gx) {
          if (0 === xx) return;
          if (null === px || null === gx) return;
          let Zx = null;
          switch (px) {
            case Ix.MoveRelative:
              Zx = this._moveRelative;
              break;
            case Ix.RotateRelative:
              Zx = this._rotateRelative;
              break;
            case Ix.MoveScene:
              Zx = this._moveScene
          }
          switch (gx) {
            case 0:
              Zx.set(xx, 0, 0);
              break;
            case 1:
              Zx.set(0, xx, 0);
              break;
            case 2:
              Zx.set(0, 0, xx)
          }
        }
      }, (() => {
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(wx[Symbol.metadata] ?? null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], bx = [(0, Px.L)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.L)()], ax = [(0, Px.L)()], (0, Zx.h)(xx, null, px, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveRelative" in xx,
            set: (xx, px) => {
              xx.wheelXMoveRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, gx, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveRelative" in xx,
            set: (xx, px) => {
              xx.wheelYMoveRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, bx, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveRelative" in xx,
            set: (xx, px) => {
              xx.wheelZMoveRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, Fx, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXRotateRelative" in xx,
            set: (xx, px) => {
              xx.wheelXRotateRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, fx, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYRotateRelative" in xx,
            set: (xx, px) => {
              xx.wheelYRotateRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, zx, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZRotateRelative" in xx,
            set: (xx, px) => {
              xx.wheelZRotateRelative = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, kx, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelXMoveScene" in xx,
            set: (xx, px) => {
              xx.wheelXMoveScene = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, sx, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelYMoveScene" in xx,
            set: (xx, px) => {
              xx.wheelYMoveScene = px
            }
          },
          metadata: Ux
        }, null, Nx), (0, Zx.h)(xx, null, ax, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelZMoveScene" in xx,
            set: (xx, px) => {
              xx.wheelZMoveScene = px
            }
          },
          metadata: Ux
        }, null, Nx), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx
    })();
    Fx.d.FreeCameraMouseWheelInput = cx;
    let vx = (() => {
      var xx;
      let px, gx, bx = [],
        Fx = [],
        fx = [],
        kx = [];
      return xx = class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = xx, this.touchAngularSensibility = (0, Zx.l)(this, bx, 2e5), this.touchMoveSensibility = ((0, Zx.l)(this, Fx), (0, Zx.l)(this, fx, 250)), this.singleFingerRotate = ((0, Zx.l)(this, kx), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = zx.e.IsSafari()
        }
        attachControl(xx) {
          xx = zx.e.BackCompatCameraNoPreventDefault(arguments);
          let px = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = gx => {
              const Zx = gx.event,
                Px = "mouse" === Zx.pointerType || this._isSafari && "undefined" === typeof Zx.pointerType;
              if (this.allowMouse || !Px)
                if (gx.type === ax.e.POINTERDOWN) {
                  if (xx || Zx.preventDefault(), this._pointerPressed.push(Zx.pointerId), 1 !== this._pointerPressed.length) return;
                  px = {
                    x: Zx.clientX,
                    y: Zx.clientY
                  }
                } else if (gx.type === ax.e.POINTERUP) {
                xx || Zx.preventDefault();
                const gx = this._pointerPressed.indexOf(Zx.pointerId);
                if (-1 === gx) return;
                if (this._pointerPressed.splice(gx, 1), 0 != gx) return;
                px = null, this._offsetX = null, this._offsetY = null
              } else if (gx.type === ax.e.POINTERMOVE) {
                if (xx || Zx.preventDefault(), !px) return;
                if (0 != this._pointerPressed.indexOf(Zx.pointerId)) return;
                this._offsetX = Zx.clientX - px.x, this._offsetY = -(Zx.clientY - px.y)
              }
            }), this._observer = this.camera.pG()._inputManager._addCameraPointerObserver(this._pointerInput, ax.e.POINTERDOWN | ax.e.POINTERUP | ax.e.POINTERMOVE), this._onLostFocus) {
            const xx = this.camera.uN().getInputElement();
            xx && xx.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.pG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const xx = this.camera.uN().getInputElement();
              xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const xx = this.camera,
            px = xx.movement.input,
            gx = px.getEntry("touch", "rotate"),
            Zx = px.getEntry("touch", "translate"),
            Px = xx._calculateHandednessMultiplier(),
            bx = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (gx) {
            const px = gx.sensitivity ?? 1 / this.touchAngularSensibility;
            xx.cameraRotation.y = this._offsetX * Px * px, bx && (xx.cameraRotation.x = -this._offsetY * Px * px)
          }
          if (!bx && Zx) {
            const px = xx._computeLocalCameraSpeed(),
              gx = Zx.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Px = Ux.i.rN[0];
            Px.Egx(0, 0, px * this._offsetY * gx), Ux.b.RotationYawPitchRollToRef(xx.rotation.y, xx.rotation.x, 0, xx._cameraRotationMatrix), Ux.o.TransformCoordinatesToRef(Px, xx._cameraRotationMatrix, Px), xx.cameraDirection.addInPlace(Px)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchAngularSensibility" in xx,
            get: xx => xx.touchAngularSensibility,
            set: (xx, px) => {
              xx.touchAngularSensibility = px
            }
          },
          metadata: Ux
        }, bx, Fx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "touchMoveSensibility" in xx,
            get: xx => xx.touchMoveSensibility,
            set: (xx, px) => {
              xx.touchMoveSensibility = px
            }
          },
          metadata: Ux
        }, fx, kx), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx
    })();
    Fx.d.FreeCameraTouchInput = vx;
    var dx, Yx, qx, hx = gx(44002);
    class nx extends Fx.g {
      constructor(xx) {
        super(xx), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new kx), this
      }
      addMouse() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new wx(xx), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new cx, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new vx), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(dx = nx.prototype).addDeviceOrientation ?? (dx.addDeviceOrientation = (0, hx.l)("FreeCameraInputsManager", "addDeviceOrientation")), (Yx = nx.prototype).addVirtualJoystick ?? (Yx.addVirtualJoystick = (0, hx.l)("FreeCameraInputsManager", "addVirtualJoystick")), (qx = nx.prototype).addGamepad ?? (qx.addGamepad = (0, hx.l)("FreeCameraInputsManager", "addGamepad"));
    var ox = gx(44021),
      Lx = gx(40711);
    let Tx = (() => {
        var xx;
        let px, gx, Fx, fx, kx = bx.e,
          sx = [],
          ax = [],
          wx = [],
          Nx = [],
          lx = [],
          Ix = [],
          cx = [],
          vx = [];
        return xx = class extends kx {
          get angularSensibility() {
            const xx = this.inputs.attached.mouse;
            return xx ? xx.angularSensibility : 0
          }
          set angularSensibility(xx) {
            const px = this.inputs.attached.mouse;
            px && (px.angularSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysUp = xx)
          }
          get keysUpward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUpward : []
          }
          set keysUpward(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysUpward = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysDown = xx)
          }
          get keysDownward() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDownward : []
          }
          set keysDownward(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysDownward = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRight = xx)
          }
          get keysRotateLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateLeft : []
          }
          set keysRotateLeft(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRotateLeft = xx)
          }
          get keysRotateRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateRight : []
          }
          set keysRotateRight(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRotateRight = xx)
          }
          get keysRotateUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateUp : []
          }
          set keysRotateUp(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRotateUp = xx)
          }
          get keysRotateDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRotateDown : []
          }
          set keysRotateDown(xx) {
            const px = this.inputs.attached.keyboard;
            px && (px.keysRotateDown = xx)
          }
          constructor(xx, px, gx) {
            var Px;
            super(xx, px, gx, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Px = this, this.ellipsoid = (0, Zx.l)(this, sx, new Ux.o(.5, 1, .5)), this.ellipsoidOffset = ((0, Zx.l)(this, ax), (0, Zx.l)(this, wx, new Ux.o(0, 0, 0))), this.checkCollisions = ((0, Zx.l)(this, Nx), (0, Zx.l)(this, lx, !1)), this.applyGravity = ((0, Zx.l)(this, Ix), (0, Zx.l)(this, cx, !1)), this.inputs = (0, Zx.l)(this, vx), this._needMoveForGravity = !1, this._oldPosition = Ux.o.Zero(), this._diffPosition = Ux.o.Zero(), this._newPosition = Ux.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(xx, px) {
              let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Px._newPosition.iJ(px), Px._newPosition.subtractToRef(Px._oldPosition, Px._diffPosition), Px._diffPosition.length() > ox.c.CollisionsEpsilon && (Px.position.addToRef(Px._diffPosition, Px._deferredPositionUpdate), Px._deferOnly ? Px._deferredUpdated = !0 : Px.position.iJ(Px._deferredPositionUpdate), Px.ia && gx && Px.ia(gx))
            }, this.inputs = new nx(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(xx, px) {
            px = zx.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(px)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Ux.o(0, 0, 0), this.cameraRotation = new Ux.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(xx) {
            this._collisionMask = isNaN(xx) ? -1 : xx
          }
          _collideWithWorld(xx) {
            let px;
            px = this.parent ? Ux.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, px.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const gx = this.pG().collisionCoordinator;
            this._collider || (this._collider = gx.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Zx = xx;
            this.applyGravity && (Zx = xx.add(this.pG().gravity)), gx.getNewPosition(this._oldPosition, Zx, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Ux.o.Zero(), this._transformedDirection = Ux.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.pG().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(kx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.H)()], gx = [(0, Px.H)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoid" in xx,
              get: xx => xx.ellipsoid,
              set: (xx, px) => {
                xx.ellipsoid = px
              }
            },
            metadata: Ux
          }, sx, ax), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "ellipsoidOffset" in xx,
              get: xx => xx.ellipsoidOffset,
              set: (xx, px) => {
                xx.ellipsoidOffset = px
              }
            },
            metadata: Ux
          }, wx, Nx), (0, Zx.h)(null, null, Fx, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: xx => "checkCollisions" in xx,
              get: xx => xx.checkCollisions,
              set: (xx, px) => {
                xx.checkCollisions = px
              }
            },
            metadata: Ux
          }, lx, Ix), (0, Zx.h)(null, null, fx, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: xx => "applyGravity" in xx,
              get: xx => xx.applyGravity,
              set: (xx, px) => {
                xx.applyGravity = px
              }
            },
            metadata: Ux
          }, cx, vx), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      Cx = !1;
    Cx || (Cx = !0, (0, Lx.f)("BABYLON.FreeCamera", Tx))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);