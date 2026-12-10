export const id = 300;
export const ids = [300];
export const modules = {
  41614: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Cr
    });
    var mr = or(41414),
      xr = or(41421),
      Vr = or(41374),
      Zr = or(41621),
      dr = or(41657),
      Rr = or(41583),
      gr = or(41513);
    let Xr = (() => {
      var rr;
      let Wr, or, Zr, dr, Xr, nr, Sr, Er, Br, Nr, Ur, zr = [],
        Dr = [],
        pr = [],
        Kr = [],
        Lr = [],
        lr = [],
        Qr = [],
        Fr = [],
        ar = [],
        Cr = [],
        Ar = [],
        fr = [],
        wr = [],
        Or = [],
        kr = [],
        hr = [],
        cr = [],
        br = [],
        Gr = [],
        tr = [],
        er = [],
        Ir = [];
      return rr = class {
        constructor() {
          this.keysUp = (0, mr.k)(this, zr, [38]), this.keysUpward = ((0, mr.k)(this, Dr), (0, mr.k)(this, pr, [33])), this.keysDown = ((0, mr.k)(this, Kr), (0, mr.k)(this, Lr, [40])), this.keysDownward = ((0, mr.k)(this, lr), (0, mr.k)(this, Qr, [34])), this.keysLeft = ((0, mr.k)(this, Fr), (0, mr.k)(this, ar, [37])), this.keysRight = ((0, mr.k)(this, Cr), (0, mr.k)(this, Ar, [39])), this.rotationSpeed = ((0, mr.k)(this, fr), (0, mr.k)(this, wr, .5)), this.keysRotateLeft = ((0, mr.k)(this, Or), (0, mr.k)(this, kr, [])), this.keysRotateRight = ((0, mr.k)(this, hr), (0, mr.k)(this, cr, [])), this.keysRotateUp = ((0, mr.k)(this, br), (0, mr.k)(this, Gr, [])), this.keysRotateDown = ((0, mr.k)(this, tr), (0, mr.k)(this, er, [])), this._keys = ((0, mr.k)(this, Ir), new Array)
        }
        attachControl(rr) {
          rr = gr.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.U_(), this._engine = this._scene.pD(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Wr => {
            const or = Wr.event;
            if (!or.metaKey)
              if (Wr.type === Rr.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(or.keyCode) || -1 !== this.keysDown.indexOf(or.keyCode) || -1 !== this.keysLeft.indexOf(or.keyCode) || -1 !== this.keysRight.indexOf(or.keyCode) || -1 !== this.keysUpward.indexOf(or.keyCode) || -1 !== this.keysDownward.indexOf(or.keyCode) || -1 !== this.keysRotateLeft.indexOf(or.keyCode) || -1 !== this.keysRotateRight.indexOf(or.keyCode) || -1 !== this.keysRotateUp.indexOf(or.keyCode) || -1 !== this.keysRotateDown.indexOf(or.keyCode)) {
                  -1 === this._keys.indexOf(or.keyCode) && this._keys.push(or.keyCode), rr || or.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(or.keyCode) || -1 !== this.keysDown.indexOf(or.keyCode) || -1 !== this.keysLeft.indexOf(or.keyCode) || -1 !== this.keysRight.indexOf(or.keyCode) || -1 !== this.keysUpward.indexOf(or.keyCode) || -1 !== this.keysDownward.indexOf(or.keyCode) || -1 !== this.keysRotateLeft.indexOf(or.keyCode) || -1 !== this.keysRotateRight.indexOf(or.keyCode) || -1 !== this.keysRotateUp.indexOf(or.keyCode) || -1 !== this.keysRotateDown.indexOf(or.keyCode)) {
              const Wr = this._keys.indexOf(or.keyCode);
              Wr >= 0 && this._keys.splice(Wr, 1), rr || or.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const rr = this.camera,
              Wr = rr.movement.input,
              or = Wr.getEntry("keyboard", "translate"),
              mr = Wr.getEntry("keyboard", "rotate"),
              xr = mr?.sensitivity ?? 1,
              Zr = rr._localDirection.ior(0, 0, 0);
            for (let Vr = 0; Vr < this._keys.length; Vr++) {
              const Wr = this._keys[Vr]; - 1 !== this.keysLeft.indexOf(Wr) ? Zr.x -= 1 : -1 !== this.keysUp.indexOf(Wr) ? Zr.z += 1 : -1 !== this.keysRight.indexOf(Wr) ? Zr.x += 1 : -1 !== this.keysDown.indexOf(Wr) ? Zr.z -= 1 : -1 !== this.keysUpward.indexOf(Wr) ? Zr.y += 1 : -1 !== this.keysDownward.indexOf(Wr) ? Zr.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Wr) ? mr && (rr.cameraRotation.y -= this._getLocalRotation() * xr) : -1 !== this.keysRotateRight.indexOf(Wr) ? mr && (rr.cameraRotation.y += this._getLocalRotation() * xr) : -1 !== this.keysRotateUp.indexOf(Wr) ? mr && (rr.cameraRotation.x -= this._getLocalRotation() * xr) : -1 !== this.keysRotateDown.indexOf(Wr) && mr && (rr.cameraRotation.x += this._getLocalRotation() * xr)
            }
            if (or && (0 !== Zr.x || 0 !== Zr.y || 0 !== Zr.z)) {
              const Wr = rr._computeLocalCameraSpeed() * (or.sensitivity ?? 1);
              Zr.normalize().scaleInPlace(Wr), rr.U_().useRightHandedSystem && (Zr.z *= -1), rr.getViewMatrix().invertToRef(rr._cameraTransformMatrix), Vr.j.TransformNormalToRef(Zr, rr._cameraTransformMatrix, rr._transformedDirection), rr.cameraDirection.addInPlace(rr._transformedDirection)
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
          const rr = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * rr
        }
      }, (() => {
        const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, xr.G)()], or = [(0, xr.G)()], Zr = [(0, xr.G)()], dr = [(0, xr.G)()], Xr = [(0, xr.G)()], nr = [(0, xr.G)()], Sr = [(0, xr.G)()], Er = [(0, xr.G)()], Br = [(0, xr.G)()], Nr = [(0, xr.G)()], Ur = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysUp" in rr,
            get: rr => rr.keysUp,
            set: (rr, Wr) => {
              rr.keysUp = Wr
            }
          },
          metadata: Vr
        }, zr, Dr), (0, mr.g)(null, null, or, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysUpward" in rr,
            get: rr => rr.keysUpward,
            set: (rr, Wr) => {
              rr.keysUpward = Wr
            }
          },
          metadata: Vr
        }, pr, Kr), (0, mr.g)(null, null, Zr, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysDown" in rr,
            get: rr => rr.keysDown,
            set: (rr, Wr) => {
              rr.keysDown = Wr
            }
          },
          metadata: Vr
        }, Lr, lr), (0, mr.g)(null, null, dr, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysDownward" in rr,
            get: rr => rr.keysDownward,
            set: (rr, Wr) => {
              rr.keysDownward = Wr
            }
          },
          metadata: Vr
        }, Qr, Fr), (0, mr.g)(null, null, Xr, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysLeft" in rr,
            get: rr => rr.keysLeft,
            set: (rr, Wr) => {
              rr.keysLeft = Wr
            }
          },
          metadata: Vr
        }, ar, Cr), (0, mr.g)(null, null, nr, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRight" in rr,
            get: rr => rr.keysRight,
            set: (rr, Wr) => {
              rr.keysRight = Wr
            }
          },
          metadata: Vr
        }, Ar, fr), (0, mr.g)(null, null, Sr, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: rr => "rotationSpeed" in rr,
            get: rr => rr.rotationSpeed,
            set: (rr, Wr) => {
              rr.rotationSpeed = Wr
            }
          },
          metadata: Vr
        }, wr, Or), (0, mr.g)(null, null, Er, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateLeft" in rr,
            get: rr => rr.keysRotateLeft,
            set: (rr, Wr) => {
              rr.keysRotateLeft = Wr
            }
          },
          metadata: Vr
        }, kr, hr), (0, mr.g)(null, null, Br, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateRight" in rr,
            get: rr => rr.keysRotateRight,
            set: (rr, Wr) => {
              rr.keysRotateRight = Wr
            }
          },
          metadata: Vr
        }, cr, br), (0, mr.g)(null, null, Nr, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateUp" in rr,
            get: rr => rr.keysRotateUp,
            set: (rr, Wr) => {
              rr.keysRotateUp = Wr
            }
          },
          metadata: Vr
        }, Gr, tr), (0, mr.g)(null, null, Ur, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateDown" in rr,
            get: rr => rr.keysRotateDown,
            set: (rr, Wr) => {
              rr.keysRotateDown = Wr
            }
          },
          metadata: Vr
        }, er, Ir), Vr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vr
        })
      })(), rr
    })();
    dr.d.FreeCameraKeyboardMoveInput = Xr;
    var nr = or(41203),
      Sr = or(41580);
    let Er = (() => {
      var rr;
      let Wr, or, Vr = [],
        Zr = [],
        dr = [],
        Rr = [];
      return rr = class {
        _applyPointerRotation(rr, Wr) {
          this._pointerConditions.button = this._currentActiveButton;
          const or = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!or || "rotate" !== or.interaction) return;
          const mr = or.RY ?? or.sensitivity ?? 1 / this.angularSensibility,
            xr = or.EY ?? or.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += rr * mr, this.camera.cameraRotation.x += Wr * xr
        }
        constructor() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = rr, this.buttons = (0, mr.k)(this, Vr, [0, 1, 2]), this.angularSensibility = ((0, mr.k)(this, Zr), (0, mr.k)(this, dr, 2e3)), this._pointerInput = (0, mr.k)(this, Rr), this._previousPosition = null, this.onPointerMovedObservable = new nr.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(rr) {
          rr = gr.g.BackCompatCameraNoPreventDefault(arguments);
          const Wr = this.camera.pD(),
            or = Wr.getInputElement();
          this._pointerInput || (this._pointerInput = mr => {
            const xr = mr.event,
              Vr = "touch" === xr.pointerType;
            if (!this.touchEnabled && Vr) return;
            if (mr.type !== Sr.c.POINTERMOVE && -1 === this.buttons.indexOf(xr.button)) return;
            const Zr = xr.target;
            if (mr.type === Sr.c.POINTERDOWN) {
              if (Vr && -1 !== this._activePointerId || !Vr && -1 !== this._currentActiveButton) return;
              this._activePointerId = xr.pointerId;
              try {
                Zr?.setPointerCapture(xr.pointerId)
              } catch (dr) {} - 1 === this._currentActiveButton && (this._currentActiveButton = xr.button), this._previousPosition = {
                x: xr.clientX,
                y: xr.clientY
              }, rr || (xr.preventDefault(), or && or.focus()), Wr.isPointerLock && this._onMouseMove && this._onMouseMove(mr.event)
            } else if (mr.type === Sr.c.POINTERUP) {
              if (Vr && this._activePointerId !== xr.pointerId || !Vr && this._currentActiveButton !== xr.button) return;
              try {
                Zr?.releasePointerCapture(xr.pointerId)
              } catch (dr) {}
              this._currentActiveButton = -1, this._previousPosition = null, rr || xr.preventDefault(), this._activePointerId = -1
            } else if (mr.type === Sr.c.POINTERMOVE && (this._activePointerId === xr.pointerId || !Vr))
              if (Wr.isPointerLock && this._onMouseMove) this._onMouseMove(mr.event);
              else if (this._previousPosition) {
              const Wr = this.camera._calculateHandednessMultiplier(),
                or = (xr.clientX - this._previousPosition.x) * Wr,
                mr = (xr.clientY - this._previousPosition.y) * Wr;
              this._allowCameraRotation && this._applyPointerRotation(or, mr), this.onPointerMovedObservable.notifyObservers({
                offsetX: or,
                offsetY: mr
              }), this._previousPosition = {
                x: xr.clientX,
                y: xr.clientY
              }, rr || xr.preventDefault()
            }
          }), this._onMouseMove = or => {
            if (!Wr.isPointerLock) return;
            const mr = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(or.movementX * mr, or.movementY * mr), this._previousPosition = null, rr || or.preventDefault()
          }, this._observer = this.camera.U_()._inputManager._addCameraPointerObserver(this._pointerInput, Sr.c.POINTERDOWN | Sr.c.POINTERUP | Sr.c.POINTERMOVE), or && (this._contextMenuBind = rr => this.onContextMenu(rr), or.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(rr) {
          rr.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.U_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const rr = this.camera.pD().getInputElement();
              rr && rr.removeEventListener("contextmenu", this._contextMenuBind)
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
        const gr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, xr.G)()], or = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: rr => "buttons" in rr,
            get: rr => rr.buttons,
            set: (rr, Wr) => {
              rr.buttons = Wr
            }
          },
          metadata: gr
        }, Vr, Zr), (0, mr.g)(null, null, or, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "angularSensibility" in rr,
            get: rr => rr.angularSensibility,
            set: (rr, Wr) => {
              rr.angularSensibility = Wr
            }
          },
          metadata: gr
        }, dr, Rr), gr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gr
        })
      })(), rr
    })();
    dr.d.FreeCameraMouseInput = Er;
    var Br = or(41586);
    let Nr = (() => {
      var rr;
      let Wr, or, Vr, Zr = [],
        dr = [],
        Rr = [],
        Xr = [],
        Er = [],
        Nr = [];
      return rr = class {
        constructor() {
          this.wheelPrecisionX = (0, mr.k)(this, Zr, 3), this.wheelPrecisionY = ((0, mr.k)(this, dr), (0, mr.k)(this, Rr, 3)), this.wheelPrecisionZ = ((0, mr.k)(this, Xr), (0, mr.k)(this, Er, 3)), this.onChangedObservable = ((0, mr.k)(this, Nr), new nr.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(rr) {
          rr = gr.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Wr => {
            if (Wr.type !== Sr.c.POINTERWHEEL) return;
            const or = Wr.event,
              mr = or.deltaMode === Br.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * mr * or.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * mr * or.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * mr * or.deltaZ / this._normalize, or.preventDefault && (rr || or.preventDefault())
          }, this._observer = this.camera.U_()._inputManager._addCameraPointerObserver(this._wheel, Sr.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.U_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const gr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, xr.G)()], or = [(0, xr.G)()], Vr = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionX" in rr,
            get: rr => rr.wheelPrecisionX,
            set: (rr, Wr) => {
              rr.wheelPrecisionX = Wr
            }
          },
          metadata: gr
        }, Zr, dr), (0, mr.g)(null, null, or, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionY" in rr,
            get: rr => rr.wheelPrecisionY,
            set: (rr, Wr) => {
              rr.wheelPrecisionY = Wr
            }
          },
          metadata: gr
        }, Rr, Xr), (0, mr.g)(null, null, Vr, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionZ" in rr,
            get: rr => rr.wheelPrecisionZ,
            set: (rr, Wr) => {
              rr.wheelPrecisionZ = Wr
            }
          },
          metadata: gr
        }, Er, Nr), gr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gr
        })
      })(), rr
    })();
    var Ur;
    ! function(rr) {
      rr[rr.MoveRelative = 0] = "MoveRelative", rr[rr.RotateRelative = 1] = "RotateRelative", rr[rr.MoveScene = 2] = "MoveScene"
    }(Ur || (Ur = {}));
    let zr = (() => {
      var rr;
      let Wr, or, Zr, dr, Rr, gr, Xr, nr, Sr, Er = Nr,
        Br = [];
      return rr = class extends Er {
        constructor() {
          super(...arguments), this.camera = (0, mr.k)(this, Br), this._moveRelative = Vr.j.Zero(), this._rotateRelative = Vr.j.Zero(), this._moveScene = Vr.j.Zero(), this._wheelXAction = Ur.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ur.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(rr) {
          null === rr && this._wheelXAction !== Ur.MoveRelative || (this._wheelXAction = Ur.MoveRelative, this._wheelXActionCoordinate = rr)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Ur.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(rr) {
          null === rr && this._wheelYAction !== Ur.MoveRelative || (this._wheelYAction = Ur.MoveRelative, this._wheelYActionCoordinate = rr)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Ur.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(rr) {
          null === rr && this._wheelZAction !== Ur.MoveRelative || (this._wheelZAction = Ur.MoveRelative, this._wheelZActionCoordinate = rr)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Ur.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(rr) {
          null === rr && this._wheelXAction !== Ur.RotateRelative || (this._wheelXAction = Ur.RotateRelative, this._wheelXActionCoordinate = rr)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Ur.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(rr) {
          null === rr && this._wheelYAction !== Ur.RotateRelative || (this._wheelYAction = Ur.RotateRelative, this._wheelYActionCoordinate = rr)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Ur.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(rr) {
          null === rr && this._wheelZAction !== Ur.RotateRelative || (this._wheelZAction = Ur.RotateRelative, this._wheelZActionCoordinate = rr)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Ur.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(rr) {
          null === rr && this._wheelXAction !== Ur.MoveScene || (this._wheelXAction = Ur.MoveScene, this._wheelXActionCoordinate = rr)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Ur.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(rr) {
          null === rr && this._wheelYAction !== Ur.MoveScene || (this._wheelYAction = Ur.MoveScene, this._wheelYActionCoordinate = rr)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Ur.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(rr) {
          null === rr && this._wheelZAction !== Ur.MoveScene || (this._wheelZAction = Ur.MoveScene, this._wheelZActionCoordinate = rr)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Ur.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.H0(0), this._rotateRelative.H0(0), this._moveScene.H0(0), this._updateCamera(), this.camera.U_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const rr = Vr.b.Zero();
          this.camera.getViewMatrix().invertToRef(rr);
          const Wr = Vr.j.Zero();
          Vr.j.TransformNormalToRef(this._moveRelative, rr, Wr), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Wr), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(rr, Wr, or) {
          if (0 === rr) return;
          if (null === Wr || null === or) return;
          let mr = null;
          switch (Wr) {
            case Ur.MoveRelative:
              mr = this._moveRelative;
              break;
            case Ur.RotateRelative:
              mr = this._rotateRelative;
              break;
            case Ur.MoveScene:
              mr = this._moveScene
          }
          switch (or) {
            case 0:
              mr.set(rr, 0, 0);
              break;
            case 1:
              mr.set(0, rr, 0);
              break;
            case 2:
              mr.set(0, 0, rr)
          }
        }
      }, (() => {
        const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Er[Symbol.metadata] ?? null) : void 0;
        Wr = [(0, xr.G)()], or = [(0, xr.G)()], Zr = [(0, xr.G)()], dr = [(0, xr.G)()], Rr = [(0, xr.G)()], gr = [(0, xr.G)()], Xr = [(0, xr.G)()], nr = [(0, xr.G)()], Sr = [(0, xr.G)()], (0, mr.g)(rr, null, Wr, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXMoveRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelXMoveRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, or, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYMoveRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelYMoveRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, Zr, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZMoveRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelZMoveRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, dr, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXRotateRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelXRotateRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, Rr, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYRotateRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelYRotateRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, gr, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZRotateRelative" in rr,
            set: (rr, Wr) => {
              rr.wheelZRotateRelative = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, Xr, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXMoveScene" in rr,
            set: (rr, Wr) => {
              rr.wheelXMoveScene = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, nr, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYMoveScene" in rr,
            set: (rr, Wr) => {
              rr.wheelYMoveScene = Wr
            }
          },
          metadata: Vr
        }, null, Br), (0, mr.g)(rr, null, Sr, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZMoveScene" in rr,
            set: (rr, Wr) => {
              rr.wheelZMoveScene = Wr
            }
          },
          metadata: Vr
        }, null, Br), Vr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vr
        })
      })(), rr
    })();
    dr.d.FreeCameraMouseWheelInput = zr;
    let Dr = (() => {
      var rr;
      let Wr, or, Zr = [],
        dr = [],
        Rr = [],
        Xr = [];
      return rr = class {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = rr, this.touchAngularSensibility = (0, mr.k)(this, Zr, 2e5), this.touchMoveSensibility = ((0, mr.k)(this, dr), (0, mr.k)(this, Rr, 250)), this.singleFingerRotate = ((0, mr.k)(this, Xr), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = gr.g.IsSafari()
        }
        attachControl(rr) {
          rr = gr.g.BackCompatCameraNoPreventDefault(arguments);
          let Wr = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = or => {
              const mr = or.event,
                xr = "mouse" === mr.pointerType || this._isSafari && "undefined" === typeof mr.pointerType;
              if (this.allowMouse || !xr)
                if (or.type === Sr.c.POINTERDOWN) {
                  if (rr || mr.preventDefault(), this._pointerPressed.push(mr.pointerId), 1 !== this._pointerPressed.length) return;
                  Wr = {
                    x: mr.clientX,
                    y: mr.clientY
                  }
                } else if (or.type === Sr.c.POINTERUP) {
                rr || mr.preventDefault();
                const or = this._pointerPressed.indexOf(mr.pointerId);
                if (-1 === or) return;
                if (this._pointerPressed.splice(or, 1), 0 != or) return;
                Wr = null, this._offsetX = null, this._offsetY = null
              } else if (or.type === Sr.c.POINTERMOVE) {
                if (rr || mr.preventDefault(), !Wr) return;
                if (0 != this._pointerPressed.indexOf(mr.pointerId)) return;
                this._offsetX = mr.clientX - Wr.x, this._offsetY = -(mr.clientY - Wr.y)
              }
            }), this._observer = this.camera.U_()._inputManager._addCameraPointerObserver(this._pointerInput, Sr.c.POINTERDOWN | Sr.c.POINTERUP | Sr.c.POINTERMOVE), this._onLostFocus) {
            const rr = this.camera.pD().getInputElement();
            rr && rr.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.U_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const rr = this.camera.pD().getInputElement();
              rr && rr.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const rr = this.camera,
            Wr = rr.movement.input,
            or = Wr.getEntry("touch", "rotate"),
            mr = Wr.getEntry("touch", "translate"),
            xr = rr._calculateHandednessMultiplier(),
            Zr = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (or) {
            const Wr = or.sensitivity ?? 1 / this.touchAngularSensibility;
            rr.cameraRotation.y = this._offsetX * xr * Wr, Zr && (rr.cameraRotation.x = -this._offsetY * xr * Wr)
          }
          if (!Zr && mr) {
            const Wr = rr._computeLocalCameraSpeed(),
              or = mr.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              xr = Vr.h.uC[0];
            xr.ior(0, 0, Wr * this._offsetY * or), Vr.b.RotationYawPitchRollToRef(rr.rotation.y, rr.rotation.x, 0, rr._cameraRotationMatrix), Vr.j.TransformCoordinatesToRef(xr, rr._cameraRotationMatrix, xr), rr.cameraDirection.addInPlace(xr)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, xr.G)()], or = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "touchAngularSensibility" in rr,
            get: rr => rr.touchAngularSensibility,
            set: (rr, Wr) => {
              rr.touchAngularSensibility = Wr
            }
          },
          metadata: Vr
        }, Zr, dr), (0, mr.g)(null, null, or, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "touchMoveSensibility" in rr,
            get: rr => rr.touchMoveSensibility,
            set: (rr, Wr) => {
              rr.touchMoveSensibility = Wr
            }
          },
          metadata: Vr
        }, Rr, Xr), Vr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vr
        })
      })(), rr
    })();
    dr.d.FreeCameraTouchInput = Dr;
    var pr, Kr, Lr, lr = or(41263);
    class Qr extends dr.h {
      constructor(rr) {
        super(rr), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Xr), this
      }
      addMouse() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Er(rr), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new zr, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Dr), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(pr = Qr.prototype).addDeviceOrientation ?? (pr.addDeviceOrientation = (0, lr.f)("FreeCameraInputsManager", "addDeviceOrientation")), (Kr = Qr.prototype).addVirtualJoystick ?? (Kr.addVirtualJoystick = (0, lr.f)("FreeCameraInputsManager", "addVirtualJoystick")), (Lr = Qr.prototype).addGamepad ?? (Lr.addGamepad = (0, lr.f)("FreeCameraInputsManager", "addGamepad"));
    var Fr = or(41277),
      ar = or(41402);
    let Cr = (() => {
        var rr;
        let Wr, or, dr, Rr, Xr = Zr.e,
          nr = [],
          Sr = [],
          Er = [],
          Br = [],
          Nr = [],
          Ur = [],
          zr = [],
          Dr = [];
        return rr = class extends Xr {
          get angularSensibility() {
            const rr = this.inputs.attached.mouse;
            return rr ? rr.angularSensibility : 0
          }
          set angularSensibility(rr) {
            const Wr = this.inputs.attached.mouse;
            Wr && (Wr.angularSensibility = rr)
          }
          get keysUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUp : []
          }
          set keysUp(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysUp = rr)
          }
          get keysUpward() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUpward : []
          }
          set keysUpward(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysUpward = rr)
          }
          get keysDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDown : []
          }
          set keysDown(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysDown = rr)
          }
          get keysDownward() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDownward : []
          }
          set keysDownward(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysDownward = rr)
          }
          get keysLeft() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysLeft : []
          }
          set keysLeft(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysLeft = rr)
          }
          get keysRight() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRight : []
          }
          set keysRight(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRight = rr)
          }
          get keysRotateLeft() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateLeft : []
          }
          set keysRotateLeft(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRotateLeft = rr)
          }
          get keysRotateRight() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateRight : []
          }
          set keysRotateRight(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRotateRight = rr)
          }
          get keysRotateUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateUp : []
          }
          set keysRotateUp(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRotateUp = rr)
          }
          get keysRotateDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateDown : []
          }
          set keysRotateDown(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRotateDown = rr)
          }
          constructor(rr, Wr, or) {
            var xr;
            super(rr, Wr, or, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), xr = this, this.ellipsoid = (0, mr.k)(this, nr, new Vr.j(.5, 1, .5)), this.ellipsoidOffset = ((0, mr.k)(this, Sr), (0, mr.k)(this, Er, new Vr.j(0, 0, 0))), this.checkCollisions = ((0, mr.k)(this, Br), (0, mr.k)(this, Nr, !1)), this.applyGravity = ((0, mr.k)(this, Ur), (0, mr.k)(this, zr, !1)), this.inputs = (0, mr.k)(this, Dr), this._needMoveForGravity = !1, this._oldPosition = Vr.j.Zero(), this._diffPosition = Vr.j.Zero(), this._newPosition = Vr.j.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(rr, Wr) {
              let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              xr._newPosition.f4(Wr), xr._newPosition.subtractToRef(xr._oldPosition, xr._diffPosition), xr._diffPosition.length() > Fr.b.CollisionsEpsilon && (xr.position.addToRef(xr._diffPosition, xr._deferredPositionUpdate), xr._deferOnly ? xr._deferredUpdated = !0 : xr.position.f4(xr._deferredPositionUpdate), xr.OB && or && xr.OB(or))
            }, this.inputs = new Qr(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(rr, Wr) {
            Wr = gr.g.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Wr)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Vr.j(0, 0, 0), this.cameraRotation = new Vr.i(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(rr) {
            this._collisionMask = isNaN(rr) ? -1 : rr
          }
          _collideWithWorld(rr) {
            let Wr;
            Wr = this.parent ? Vr.j.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Wr.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const or = this.U_().collisionCoordinator;
            this._collider || (this._collider = or.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let mr = rr;
            this.applyGravity && (mr = rr.add(this.U_().gravity)), or.getNewPosition(this._oldPosition, mr, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Vr.j.Zero(), this._transformedDirection = Vr.j.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(rr) {
            this._needMoveForGravity = rr
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.U_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xr[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, xr.D)()], or = [(0, xr.D)()], dr = [(0, xr.G)()], Rr = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: rr => "ellipsoid" in rr,
              get: rr => rr.ellipsoid,
              set: (rr, Wr) => {
                rr.ellipsoid = Wr
              }
            },
            metadata: Vr
          }, nr, Sr), (0, mr.g)(null, null, or, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "ellipsoidOffset" in rr,
              get: rr => rr.ellipsoidOffset,
              set: (rr, Wr) => {
                rr.ellipsoidOffset = Wr
              }
            },
            metadata: Vr
          }, Er, Br), (0, mr.g)(null, null, dr, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: rr => "checkCollisions" in rr,
              get: rr => rr.checkCollisions,
              set: (rr, Wr) => {
                rr.checkCollisions = Wr
              }
            },
            metadata: Vr
          }, Nr, Ur), (0, mr.g)(null, null, Rr, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: rr => "applyGravity" in rr,
              get: rr => rr.applyGravity,
              set: (rr, Wr) => {
                rr.applyGravity = Wr
              }
            },
            metadata: Vr
          }, zr, Dr), Vr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vr
          })
        })(), rr
      })(),
      Ar = !1;
    Ar || (Ar = !0, (0, ar.f)("BABYLON.FreeCamera", Cr))
  },
  41835: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Lr,
      g: () => Fr
    });
    var mr = or(41457),
      xr = or(41544),
      Vr = or(41794),
      Zr = or(41842),
      dr = or(41690),
      Rr = or(41440),
      gr = or(41510),
      Xr = or(41374),
      nr = or(41759),
      Sr = or(41754),
      Er = or(41740),
      Br = or(41731),
      Nr = or(41767);
    const Ur = {
      effect: null,
      subMesh: null
    };
    class zr extends Sr.d {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(rr, Wr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Xr.b, this._cachedWorldViewProjectionMatrix = new Xr.b, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = or, this._options = {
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
          ...mr
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(rr) {
        this._shaderPath = rr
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
      _checkUniform(rr) {
        -1 === this._options.uniforms.indexOf(rr) && this._options.uniforms.push(rr)
      }
      setTexture(rr, Wr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._textures[rr] = Wr, this
      }
      setInternalTexture(rr, Wr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._internalTextures[rr] = Wr, this
      }
      removeTexture(rr) {
        delete this._textures[rr]
      }
      setTextureArray(rr, Wr) {
        return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._checkUniform(rr), this._textureArrays[rr] = Wr, this
      }
      setExternalTexture(rr, Wr) {
        return -1 === this._options.externalTextures.indexOf(rr) && this._options.externalTextures.push(rr), this._externalTextures[rr] = Wr, this
      }
      setFloat(rr, Wr) {
        return this._checkUniform(rr), this._floats[rr] = Wr, this
      }
      setInt(rr, Wr) {
        return this._checkUniform(rr), this._ints[rr] = Wr, this
      }
      setUInt(rr, Wr) {
        return this._checkUniform(rr), this._uints[rr] = Wr, this
      }
      setFloats(rr, Wr) {
        return this._checkUniform(rr), this._floatsArrays[rr] = Wr, this
      }
      setColor3(rr, Wr) {
        return this._checkUniform(rr), this._colors3[rr] = Wr, this
      }
      setColor3Array(rr, Wr) {
        return this._checkUniform(rr), this._colors3Arrays[rr] = Wr.reduce(((rr, Wr) => (rr.push(Wr.r, Wr.g, Wr.b), rr)), []), this
      }
      setColor4(rr, Wr) {
        return this._checkUniform(rr), this._colors4[rr] = Wr, this
      }
      setColor4Array(rr, Wr) {
        return this._checkUniform(rr), this._colors4Arrays[rr] = Wr.reduce(((rr, Wr) => (rr.push(Wr.r, Wr.g, Wr.b, Wr.a), rr)), []), this
      }
      setVector2(rr, Wr) {
        return this._checkUniform(rr), this._vectors2[rr] = Wr, this
      }
      setVector3(rr, Wr) {
        return this._checkUniform(rr), this._vectors3[rr] = Wr, this
      }
      setVector4(rr, Wr) {
        return this._checkUniform(rr), this._vectors4[rr] = Wr, this
      }
      setQuaternion(rr, Wr) {
        return this._checkUniform(rr), this._quaternions[rr] = Wr, this
      }
      setQuaternionArray(rr, Wr) {
        return this._checkUniform(rr), this._quaternionsArrays[rr] = Wr.reduce(((rr, Wr) => (Wr.toArray(rr, rr.length), rr)), []), this
      }
      setMatrix(rr, Wr) {
        return this._checkUniform(rr), this._matrices[rr] = Wr, this
      }
      setMatrices(rr, Wr) {
        this._checkUniform(rr);
        const or = new Float32Array(16 * Wr.length);
        for (let mr = 0; mr < Wr.length; mr++) {
          Wr[mr].copyToArray(or, 16 * mr)
        }
        return this._matrixArrays[rr] = or, this
      }
      setMatrix3x3(rr, Wr) {
        return this._checkUniform(rr), this._matrices3x3[rr] = Wr, this
      }
      setMatrix2x2(rr, Wr) {
        return this._checkUniform(rr), this._matrices2x2[rr] = Wr, this
      }
      setArray2(rr, Wr) {
        return this._checkUniform(rr), this._vectors2Arrays[rr] = Wr, this
      }
      setArray3(rr, Wr) {
        return this._checkUniform(rr), this._vectors3Arrays[rr] = Wr, this
      }
      setArray4(rr, Wr) {
        return this._checkUniform(rr), this._vectors4Arrays[rr] = Wr, this
      }
      setUniformBuffer(rr, Wr) {
        return -1 === this._options.uniformBuffers.indexOf(rr) && this._options.uniformBuffers.push(rr), this._uniformBuffers[rr] = Wr, this
      }
      setTextureSampler(rr, Wr) {
        return -1 === this._options.samplerObjects.indexOf(rr) && this._options.samplerObjects.push(rr), this._textureSamplers[rr] = Wr, this
      }
      setStorageBuffer(rr, Wr) {
        return -1 === this._options.storageBuffers.indexOf(rr) && this._options.storageBuffers.push(rr), this._storageBuffers[rr] = Wr, this
      }
      setDefine(rr, Wr) {
        const or = rr.trimEnd() + " ",
          mr = this.options.defines.findIndex((Wr => Wr === rr || Wr.startsWith(or)));
        return mr >= 0 && this.options.defines.splice(mr, 1), ("boolean" !== typeof Wr || Wr) && this.options.defines.push(or + Wr), this
      }
      isReadyForSubMesh(rr, Wr, or) {
        return this.isReady(rr, or, Wr)
      }
      isReady(rr, Wr, or) {
        const mr = or && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const rr = mr ? or._drawWrapper : this._drawWrapper;
          if (rr.effect && rr._wasPreviouslyReady && rr._wasPreviouslyUsingInstances === Wr) return !0
        }
        const Vr = this.U_(),
          Zr = Vr.pD(),
          dr = [],
          Rr = [];
        let Xr = null,
          Sr = this._shaderPath,
          zr = this._options.uniforms,
          Dr = this._options.uniformBuffers,
          pr = this._options.samplers;
        Zr.getCaps().multiview && Vr.activeCamera && Vr.activeCamera.outputRenderTarget && Vr.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, dr.push("#define MULTIVIEW"), -1 !== zr.indexOf("viewProjection") && -1 === zr.indexOf("viewProjectionR") && zr.push("viewProjectionR"));
        for (let xr = 0; xr < this._options.defines.length; xr++) {
          const rr = 0 === this._options.defines[xr].indexOf("#define") ? this._options.defines[xr] : `#define ${this._options.defines[xr]}`;
          dr.push(rr)
        }
        for (let xr = 0; xr < this._options.attributes.length; xr++) Rr.push(this._options.attributes[xr]);
        if (rr && rr.isVerticesDataPresent(xr.p.ColorKind) && (-1 === Rr.indexOf(xr.p.ColorKind) && Rr.push(xr.p.ColorKind), dr.push("#define VERTEXCOLOR")), Wr && (dr.push("#define INSTANCES"), (0, Br.ob)(Rr, this._materialHelperNeedsPreviousMatrices), rr?.hasThinInstances && (dr.push("#define THIN_INSTANCES"), rr && rr.isVerticesDataPresent(xr.p.ColorInstanceKind) && (Rr.push(xr.p.ColorInstanceKind), dr.push("#define INSTANCESCOLOR")))), rr && rr.useBones && rr.computeBonesUsingShaders && rr.skeleton) {
          Rr.push(xr.p.MatricesIndicesKind), Rr.push(xr.p.MatricesWeightsKind), rr.numBoneInfluencers > 4 && (Rr.push(xr.p.MatricesIndicesExtraKind), Rr.push(xr.p.MatricesWeightsExtraKind));
          const Wr = rr.skeleton;
          dr.push("#define NUM_BONE_INFLUENCERS " + rr.numBoneInfluencers), Xr = new nr.d, Xr.addCPUSkinningFallback(0, rr), Wr.isUsingTextureForMatrices ? (dr.push("#define BONETEXTURE"), -1 === zr.indexOf("boneTextureInfo") && zr.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (dr.push("#define BonesPerMesh " + (Wr.bones.length + 1)), -1 === zr.indexOf("mBones") && zr.push("mBones"))
        } else dr.push("#define NUM_BONE_INFLUENCERS 0");
        let Kr = 0;
        const Lr = rr ? rr.morphTargetManager : null;
        if (Lr) {
          const Wr = -1 !== dr.indexOf("#define UV1"),
            or = -1 !== dr.indexOf("#define UV2"),
            mr = -1 !== dr.indexOf("#define TANGENT"),
            xr = -1 !== dr.indexOf("#define NORMAL"),
            Vr = -1 !== dr.indexOf("#define VERTEXCOLOR");
          Kr = (0, Br.F)(Lr, dr, Rr, rr, !0, xr, mr, Wr, or, Vr), Lr.isUsingTextureForTargets && (-1 === zr.indexOf("morphTargetTextureIndices") && zr.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Kr > 0 && (zr = zr.slice(), zr.push("morphTargetInfluences"), zr.push("morphTargetCount"), zr.push("morphTargetTextureInfo"), zr.push("morphTargetTextureIndices"))
        } else dr.push("#define NUM_MORPH_INFLUENCERS 0");
        if (rr) {
          const or = rr.bakedVertexAnimationManager;
          or && or.isEnabled && (dr.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === zr.indexOf("bakedVertexAnimationSettings") && zr.push("bakedVertexAnimationSettings"), -1 === zr.indexOf("bakedVertexAnimationTextureSizeInverted") && zr.push("bakedVertexAnimationTextureSizeInverted"), -1 === zr.indexOf("bakedVertexAnimationTime") && zr.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Wr && Rr.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const xr in this._textures)
          if (!this._textures[xr].isReady()) return !1;
        for (const xr in this._internalTextures)
          if (!this._internalTextures[xr].isReady) return !1;
        rr && this.needAlphaTestingForMesh(rr) && dr.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Er.d)(zr), (0, Er.l)(this, Vr, dr)), Vr.fogEnabled && rr?.applyFog && Vr.fogMode !== gr.g.FOGMODE_NONE && (dr.push("#define FOG"), -1 === zr.indexOf("view") && zr.push("view"), -1 === zr.indexOf("vFogInfos") && zr.push("vFogInfos"), -1 === zr.indexOf("vFogColor") && zr.push("vFogColor")), this._useLogarithmicDepth && (dr.push("#define LOGARITHMICDEPTH"), -1 === zr.indexOf("logarithmicDepthConstant") && zr.push("logarithmicDepthConstant"));
        const lr = or ? or.getRenderingMesh() : rr;
        if (lr && this.useVertexPulling) {
          const rr = lr.geometry;
          rr && (this._vertexPullingMetadata = (0, Nr.d)(rr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Wr) => {
            zr.push(`vp_${Wr}_info`)
          }))), dr.push("#define USE_VERTEX_PULLING");
          const Wr = lr.geometry?.getIndexBuffer();
          Wr && !lr.isUnIndexed && (dr.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Wr.is32Bits && dr.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (zr = zr.slice(), Dr = Dr.slice(), pr = pr.slice(), Sr = this.customShaderNameResolve(this.name, zr, Dr, pr, dr, Rr));
        const Qr = mr ? or._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Fr = Qr?.effect ?? null,
          ar = Qr?.defines ?? null,
          Cr = dr.join("\n");
        let Ar = Fr;
        return ar !== Cr && (Ar = Zr.createEffect(Sr, {
          attributes: Rr,
          uniformsNames: zr,
          uniformBuffersNames: Dr,
          samplers: pr,
          defines: Cr,
          fallbacks: Xr,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Kr
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Zr), mr ? or.setEffect(Ar, Cr, this._materialContext) : Qr && Qr.setEffect(Ar, Cr), this._onEffectCreatedObservable && (Ur.effect = Ar, Ur.subMesh = or ?? rr?.Xw[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ur))), Qr._wasPreviouslyUsingInstances = !!Wr, !!Ar?.isReady() && (Fr !== Ar && Vr.resetCachedMaterial(), Qr._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(rr, Wr) {
        const or = Wr ?? this.getEffect();
        if (!or) return;
        const mr = this._options.uniforms; - 1 !== mr.indexOf("world") && or.setMatrix("world", rr);
        const xr = this.U_(); - 1 !== mr.indexOf("worldView") && (rr.multiplyToRef(xr.getViewMatrix(), this._cachedWorldViewMatrix), or.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== mr.indexOf("worldViewProjection") && (rr.multiplyToRef(xr.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), or.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== mr.indexOf("view") && or.setMatrix("view", xr.getViewMatrix())
      }
      bindForSubMesh(rr, Wr, or) {
        this.bind(rr, Wr, or._drawWrapperOverride?.effect, or)
      }
      bind(rr, Wr, or, mr) {
        const xr = mr && this._storeEffectOnSubMeshes,
          Vr = or ?? (xr ? mr.effect : this.getEffect());
        if (!Vr) return;
        const Zr = this.U_();
        this._activeEffect = Vr, this.bindOnlyWorldMatrix(rr, or);
        const dr = this._options.uniformBuffers;
        let Rr = !1;
        if (Vr && dr && dr.length > 0 && Zr.pD().supportsUniformBuffers)
          for (let Xr = 0; Xr < dr.length; ++Xr) {
            switch (dr[Xr]) {
              case "Mesh":
                Wr && (Wr.getMeshUniformBuffer().bindToEffect(Vr, "Mesh"), Wr.transferToEffect(rr));
                break;
              case "Scene":
                (0, Br.s)(Vr, Zr.getSceneUniformBuffer()), Zr.finalizeSceneUbo(), Rr = !0
            }
          }
        const gr = Wr && xr ? this._mustRebind(Zr, Vr, mr, Wr.visibility) : Zr.getCachedMaterial() !== this;
        if (Vr && gr) {
          let rr;
          for (rr in Rr || -1 === this._options.uniforms.indexOf("view") || Vr.setMatrix("view", Zr.getViewMatrix()), Rr || -1 === this._options.uniforms.indexOf("projection") || Vr.setMatrix("projection", Zr.getProjectionMatrix()), Rr || -1 === this._options.uniforms.indexOf("viewProjection") || (Vr.setMatrix("viewProjection", Zr.getTransformMatrix()), this._multiview && Vr.setMatrix("viewProjectionR", Zr._transformMatrixR)), Zr.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Vr.setVector3("cameraPosition", Zr.activeCamera.globalPosition), (0, Br.f)(Wr, Vr), (0, Er.f)(Vr, this, Zr), this._vertexPullingMetadata && (0, Nr.b)(Vr, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Br.n)(xr ? mr.materialDefines : Vr.defines, Vr, Zr), Wr && (0, Br.g)(Zr, Wr, Vr), this._textures) Vr.setTexture(rr, this._textures[rr]);
          for (rr in this._internalTextures) Vr._bindTexture(rr, this._internalTextures[rr]);
          for (rr in this._textureArrays) Vr.setTextureArray(rr, this._textureArrays[rr]);
          for (rr in this._ints) Vr.setInt(rr, this._ints[rr]);
          for (rr in this._uints) Vr.setUInt(rr, this._uints[rr]);
          for (rr in this._floats) Vr.setFloat(rr, this._floats[rr]);
          for (rr in this._floatsArrays) Vr.setArray(rr, this._floatsArrays[rr]);
          for (rr in this._colors3) Vr.setColor3(rr, this._colors3[rr]);
          for (rr in this._colors3Arrays) Vr.setArray3(rr, this._colors3Arrays[rr]);
          for (rr in this._colors4) {
            const Wr = this._colors4[rr];
            Vr.setFloat4(rr, Wr.r, Wr.g, Wr.b, Wr.a)
          }
          for (rr in this._colors4Arrays) Vr.setArray4(rr, this._colors4Arrays[rr]);
          for (rr in this._vectors2) Vr.setVector2(rr, this._vectors2[rr]);
          for (rr in this._vectors3) Vr.setVector3(rr, this._vectors3[rr]);
          for (rr in this._vectors4) Vr.setVector4(rr, this._vectors4[rr]);
          for (rr in this._quaternions) Vr.setQuaternion(rr, this._quaternions[rr]);
          for (rr in this._matrices) Vr.setMatrix(rr, this._matrices[rr]);
          for (rr in this._matrixArrays) Vr.setMatrices(rr, this._matrixArrays[rr]);
          for (rr in this._matrices3x3) Vr.setMatrix3x3(rr, this._matrices3x3[rr]);
          for (rr in this._matrices2x2) Vr.setMatrix2x2(rr, this._matrices2x2[rr]);
          for (rr in this._vectors2Arrays) Vr.setArray2(rr, this._vectors2Arrays[rr]);
          for (rr in this._vectors3Arrays) Vr.setArray3(rr, this._vectors3Arrays[rr]);
          for (rr in this._vectors4Arrays) Vr.setArray4(rr, this._vectors4Arrays[rr]);
          for (rr in this._quaternionsArrays) Vr.setArray4(rr, this._quaternionsArrays[rr]);
          for (rr in this._uniformBuffers) {
            const Wr = this._uniformBuffers[rr].getBuffer();
            Wr && Vr.bindUniformBuffer(Wr, rr)
          }
          const or = Zr.pD(),
            dr = or.setExternalTexture;
          if (dr)
            for (rr in this._externalTextures) dr.call(or, rr, this._externalTextures[rr]);
          const gr = or.setTextureSampler;
          if (gr)
            for (rr in this._textureSamplers) gr.call(or, rr, this._textureSamplers[rr]);
          const Xr = or.setStorageBuffer;
          if (Xr)
            for (rr in this._storageBuffers) Xr.call(or, rr, this._storageBuffers[rr])
        }
        if (Vr && Wr && (gr || !this.isFrozen)) {
          (0, Br.o)(Wr, Vr), Wr.morphTargetManager && Wr.morphTargetManager.isUsingTextureForTargets && Wr.morphTargetManager._bind(Vr);
          const rr = Wr.bakedVertexAnimationManager;
          if (rr && rr.isEnabled) {
            const rr = xr ? mr._drawWrapper : this._drawWrapper;
            Wr.bakedVertexAnimationManager?.bind(Vr, !!rr._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Wr, Vr, mr)
      }
      getActiveTextures() {
        const rr = super.getActiveTextures();
        for (const Wr in this._textures) rr.push(this._textures[Wr]);
        for (const Wr in this._textureArrays) {
          const or = this._textureArrays[Wr];
          for (let Wr = 0; Wr < or.length; Wr++) rr.push(or[Wr])
        }
        return rr
      }
      hasTexture(rr) {
        if (super.hasTexture(rr)) return !0;
        for (const or in this._textures)
          if (this._textures[or] === rr) return !0;
        const Wr = rr.getInternalTexture();
        for (const or in this._internalTextures)
          if (this._internalTextures[or] === Wr) return !0;
        for (const or in this._textureArrays) {
          const Wr = this._textureArrays[or];
          for (let or = 0; or < Wr.length; or++)
            if (Wr[or] === rr) return !0
        }
        return !1
      }
      clone(rr) {
        const Wr = Rr.c.Clone((() => new zr(rr, this.U_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Wr.name = rr, Wr.id = rr, "object" === typeof Wr._shaderPath && (Wr._shaderPath = {
          ...Wr._shaderPath
        }), this._options = {
          ...this._options
        };
        const or = Object.keys(this._options);
        for (const mr of or) {
          const rr = this._options[mr];
          Array.isArray(rr) && (this._options[mr] = rr.slice(0))
        }
        this.stencil.copyTo(Wr.stencil);
        for (const mr in this._textures) Wr.setTexture(mr, this._textures[mr]);
        for (const mr in this._internalTextures) Wr.setInternalTexture(mr, this._internalTextures[mr]);
        for (const mr in this._textureArrays) Wr.setTextureArray(mr, this._textureArrays[mr]);
        for (const mr in this._externalTextures) Wr.setExternalTexture(mr, this._externalTextures[mr]);
        for (const mr in this._ints) Wr.setInt(mr, this._ints[mr]);
        for (const mr in this._uints) Wr.setUInt(mr, this._uints[mr]);
        for (const mr in this._floats) Wr.setFloat(mr, this._floats[mr]);
        for (const mr in this._floatsArrays) Wr.setFloats(mr, this._floatsArrays[mr]);
        for (const mr in this._colors3) Wr.setColor3(mr, this._colors3[mr]);
        for (const mr in this._colors3Arrays) Wr._colors3Arrays[mr] = this._colors3Arrays[mr];
        for (const mr in this._colors4) Wr.setColor4(mr, this._colors4[mr]);
        for (const mr in this._colors4Arrays) Wr._colors4Arrays[mr] = this._colors4Arrays[mr];
        for (const mr in this._vectors2) Wr.setVector2(mr, this._vectors2[mr]);
        for (const mr in this._vectors3) Wr.setVector3(mr, this._vectors3[mr]);
        for (const mr in this._vectors4) Wr.setVector4(mr, this._vectors4[mr]);
        for (const mr in this._quaternions) Wr.setQuaternion(mr, this._quaternions[mr]);
        for (const mr in this._quaternionsArrays) Wr._quaternionsArrays[mr] = this._quaternionsArrays[mr];
        for (const mr in this._matrices) Wr.setMatrix(mr, this._matrices[mr]);
        for (const mr in this._matrixArrays) Wr._matrixArrays[mr] = this._matrixArrays[mr].slice();
        for (const mr in this._matrices3x3) Wr.setMatrix3x3(mr, this._matrices3x3[mr]);
        for (const mr in this._matrices2x2) Wr.setMatrix2x2(mr, this._matrices2x2[mr]);
        for (const mr in this._vectors2Arrays) Wr.setArray2(mr, this._vectors2Arrays[mr]);
        for (const mr in this._vectors3Arrays) Wr.setArray3(mr, this._vectors3Arrays[mr]);
        for (const mr in this._vectors4Arrays) Wr.setArray4(mr, this._vectors4Arrays[mr]);
        for (const mr in this._uniformBuffers) Wr.setUniformBuffer(mr, this._uniformBuffers[mr]);
        for (const mr in this._textureSamplers) Wr.setTextureSampler(mr, this._textureSamplers[mr]);
        for (const mr in this._storageBuffers) Wr.setStorageBuffer(mr, this._storageBuffers[mr]);
        return Wr
      }
      dispose(rr, Wr, or) {
        if (Wr) {
          let rr;
          for (rr in this._textures) this._textures[rr].dispose();
          for (rr in this._internalTextures) this._internalTextures[rr].dispose();
          for (rr in this._textureArrays) {
            const Wr = this._textureArrays[rr];
            for (let rr = 0; rr < Wr.length; rr++) Wr[rr].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(rr, Wr, or)
      }
      serialize() {
        const rr = Rr.c.Serialize(this);
        let Wr;
        for (Wr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._textures) rr.textures[Wr] = this._textures[Wr].serialize();
        for (Wr in rr.textureArrays = {}, this._textureArrays) {
          rr.textureArrays[Wr] = [];
          const or = this._textureArrays[Wr];
          for (let mr = 0; mr < or.length; mr++) rr.textureArrays[Wr].push(or[mr].serialize())
        }
        for (Wr in rr.ints = {}, this._ints) rr.ints[Wr] = this._ints[Wr];
        for (Wr in rr.uints = {}, this._uints) rr.uints[Wr] = this._uints[Wr];
        for (Wr in rr.floats = {}, this._floats) rr.floats[Wr] = this._floats[Wr];
        for (Wr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Wr] = this._floatsArrays[Wr];
        for (Wr in rr.colors3 = {}, this._colors3) {
          const or = this._colors3[Wr];
          rr.colors3[Wr] = [or.r, or.g, or.b]
        }
        for (Wr in rr.colors3Arrays = {}, this._colors3Arrays) rr.colors3Arrays[Wr] = this._colors3Arrays[Wr];
        for (Wr in rr.colors4 = {}, this._colors4) {
          const or = this._colors4[Wr];
          rr.colors4[Wr] = [or.r, or.g, or.b, or.a]
        }
        for (Wr in rr.colors4Arrays = {}, this._colors4Arrays) rr.colors4Arrays[Wr] = this._colors4Arrays[Wr];
        for (Wr in rr.vectors2 = {}, this._vectors2) {
          const or = this._vectors2[Wr];
          rr.vectors2[Wr] = [or.x, or.y]
        }
        for (Wr in rr.vectors3 = {}, this._vectors3) {
          const or = this._vectors3[Wr];
          rr.vectors3[Wr] = [or.x, or.y, or.z]
        }
        for (Wr in rr.vectors4 = {}, this._vectors4) {
          const or = this._vectors4[Wr];
          rr.vectors4[Wr] = [or.x, or.y, or.z, or.w]
        }
        for (Wr in rr.quaternions = {}, this._quaternions) rr.quaternions[Wr] = this._quaternions[Wr].uor();
        for (Wr in rr.matrices = {}, this._matrices) rr.matrices[Wr] = this._matrices[Wr].uor();
        for (Wr in rr.matrixArray = {}, this._matrixArrays) rr.matrixArray[Wr] = this._matrixArrays[Wr];
        for (Wr in rr.matrices3x3 = {}, this._matrices3x3) rr.matrices3x3[Wr] = this._matrices3x3[Wr];
        for (Wr in rr.matrices2x2 = {}, this._matrices2x2) rr.matrices2x2[Wr] = this._matrices2x2[Wr];
        for (Wr in rr.vectors2Arrays = {}, this._vectors2Arrays) rr.vectors2Arrays[Wr] = this._vectors2Arrays[Wr];
        for (Wr in rr.vectors3Arrays = {}, this._vectors3Arrays) rr.vectors3Arrays[Wr] = this._vectors3Arrays[Wr];
        for (Wr in rr.vectors4Arrays = {}, this._vectors4Arrays) rr.vectors4Arrays[Wr] = this._vectors4Arrays[Wr];
        for (Wr in rr.quaternionsArrays = {}, this._quaternionsArrays) rr.quaternionsArrays[Wr] = this._quaternionsArrays[Wr];
        return rr
      }
    }
    zr.SnippetUrl = "https://snippet.babylonjs.com";
    var Dr, pr, Kr = or(41263);
    class Lr extends Vr.e {
      _isShaderMaterial(rr) {
        return !!rr && "ShaderMaterial" === rr.getClassName()
      }
      constructor(rr) {
        let Wr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Vr = arguments.length > 5 ? arguments[5] : void 0,
          Zr = arguments.length > 6 ? arguments[6] : void 0,
          dr = arguments.length > 7 ? arguments[7] : void 0;
        super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Wr, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Vr, this.useVertexAlpha = Zr, this.color = new mr.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Wr && (this.color = Wr.color.clone(), this.alpha = Wr.alpha, this.useVertexColor = Wr.useVertexColor, this.useVertexAlpha = Wr.useVertexAlpha), this.intersectionThreshold = .1;
        const Rr = {
          attributes: [xr.p.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Rr.defines.push("#define VERTEXALPHA") : Rr.needAlphaBlending = !1, this.useVertexColor ? (Rr.defines.push("#define VERTEXCOLOR"), Rr.attributes.push(xr.p.ColorKind)) : (Rr.uniforms.push("color"), this._color4 = new mr.e), dr) this.material = dr;
        else {
          this.U_().pD().isWebGPU && !Lr.ForceGLSL && (this._shaderLanguage = 1), Rr.shaderLanguage = this._shaderLanguage, Rr.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([or.e(357).then((() => or(54182))), or.e(360).then((() => or(54191)))]) : await Promise.all([or.e(347).then((() => or(54200))), or.e(350).then((() => or(54204)))])
          };
          const rr = new zr("colorShader", this.U_(), "color", Rr, !1);
          rr.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(rr)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(rr) {
        const Wr = this.material;
        if (Wr === rr) return;
        const or = Wr && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(rr), or && Wr?.dispose()
      }
      _setInternalMaterial(rr) {
        this._setMaterial(rr), this.material && (this.material.fillMode = dr.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(rr) {}
      _bind(rr, Wr) {
        if (!this._geometry) return this;
        const or = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Wr, or) : this._geometry._bind(Wr, or, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: rr,
            g: Wr,
            b: or
          } = this.color;
          this._color4.set(rr, Wr, or, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(rr, Wr, or) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const mr = this.U_().pD();
        return this._unIndexed ? mr.drawArraysType(dr.d.LineListDrawMode, rr.verticesStart, rr.verticesCount, or) : mr.drawElementsType(dr.d.LineListDrawMode, rr.indexStart, rr.indexCount, or), this
      }
      dispose(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Wr) && this.material?.dispose(!1, !1, !0), super.dispose(rr)
      }
      clone(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 ? arguments[2] : void 0;
        if (Wr && void 0 === Wr._addToSceneRootNodes) {
          const or = Wr;
          return or.source = this, new Lr(rr, this.U_(), or.parent, or.source, or.doNotCloneChildren)
        }
        return new Lr(rr, this.U_(), Wr, this, or)
      }
      createInstance(rr) {
        const Wr = new lr(rr, this);
        if (this.Cxr) {
          Wr.Cxr = {};
          for (const rr in this.Cxr) Wr.Cxr[rr] = this.Cxr[rr]
        }
        return Wr
      }
      serialize(rr) {
        super.serialize(rr), rr.color = this.color.uor(), rr.alpha = this.alpha
      }
      static Parse(rr, Wr) {
        const or = new Lr(rr.name, Wr);
        return or.color = mr.d.FromArray(rr.color), or.alpha = rr.alpha, or
      }
    }
    Lr.ForceGLSL = !1;
    class lr extends Zr.b {
      constructor(rr, Wr) {
        super(rr, Wr), this.intersectionThreshold = Wr.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Qr = !1;

    function Fr() {
      Qr || (Qr = !0, Vr.e._LinesMeshParser = (rr, Wr) => Lr.Parse(rr, Wr))
    }(Dr = Lr.prototype).enableEdgesRendering ?? (Dr.enableEdgesRendering = (0, Kr.f)("LinesMesh", "enableEdgesRendering")), (pr = lr.prototype).enableEdgesRendering ?? (pr.enableEdgesRendering = (0, Kr.f)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);