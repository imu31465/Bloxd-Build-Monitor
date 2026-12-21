export const id = 342;
export const ids = [342];
export const modules = {
  43547: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ak
    });
    var rk = jk(43345),
      Yk = jk(43352),
      Qk = jk(43312),
      wk = jk(43549),
      Tk = jk(43578),
      ck = jk(43519),
      yk = jk(43420);
    let Uk = (() => {
      var kk;
      let Rk, jk, wk, Tk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk = [],
        Bk = [],
        Ik = [],
        dk = [],
        lk = [],
        Sk = [],
        qk = [],
        nk = [],
        Kk = [],
        ak = [],
        pk = [],
        zk = [],
        Fk = [],
        Hk = [],
        Zk = [],
        tk = [],
        Xk = [],
        xk = [],
        Jk = [],
        Nk = [],
        vk = [],
        fk = [];
      return kk = class {
        constructor() {
          this.keysUp = (0, rk.j)(this, bk, [38]), this.keysUpward = ((0, rk.j)(this, Bk), (0, rk.j)(this, Ik, [33])), this.keysDown = ((0, rk.j)(this, dk), (0, rk.j)(this, lk, [40])), this.keysDownward = ((0, rk.j)(this, Sk), (0, rk.j)(this, qk, [34])), this.keysLeft = ((0, rk.j)(this, nk), (0, rk.j)(this, Kk, [37])), this.keysRight = ((0, rk.j)(this, ak), (0, rk.j)(this, pk, [39])), this.rotationSpeed = ((0, rk.j)(this, zk), (0, rk.j)(this, Fk, .5)), this.keysRotateLeft = ((0, rk.j)(this, Hk), (0, rk.j)(this, Zk, [])), this.keysRotateRight = ((0, rk.j)(this, tk), (0, rk.j)(this, Xk, [])), this.keysRotateUp = ((0, rk.j)(this, xk), (0, rk.j)(this, Jk, [])), this.keysRotateDown = ((0, rk.j)(this, Nk), (0, rk.j)(this, vk, [])), this._keys = ((0, rk.j)(this, fk), new Array)
        }
        attachControl(kk) {
          kk = yk.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.e_(), this._engine = this._scene.YB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Rk => {
            const jk = Rk.event;
            if (!jk.metaKey)
              if (Rk.type === ck.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(jk.keyCode) || -1 !== this.keysDown.indexOf(jk.keyCode) || -1 !== this.keysLeft.indexOf(jk.keyCode) || -1 !== this.keysRight.indexOf(jk.keyCode) || -1 !== this.keysUpward.indexOf(jk.keyCode) || -1 !== this.keysDownward.indexOf(jk.keyCode) || -1 !== this.keysRotateLeft.indexOf(jk.keyCode) || -1 !== this.keysRotateRight.indexOf(jk.keyCode) || -1 !== this.keysRotateUp.indexOf(jk.keyCode) || -1 !== this.keysRotateDown.indexOf(jk.keyCode)) {
                  -1 === this._keys.indexOf(jk.keyCode) && this._keys.push(jk.keyCode), kk || jk.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(jk.keyCode) || -1 !== this.keysDown.indexOf(jk.keyCode) || -1 !== this.keysLeft.indexOf(jk.keyCode) || -1 !== this.keysRight.indexOf(jk.keyCode) || -1 !== this.keysUpward.indexOf(jk.keyCode) || -1 !== this.keysDownward.indexOf(jk.keyCode) || -1 !== this.keysRotateLeft.indexOf(jk.keyCode) || -1 !== this.keysRotateRight.indexOf(jk.keyCode) || -1 !== this.keysRotateUp.indexOf(jk.keyCode) || -1 !== this.keysRotateDown.indexOf(jk.keyCode)) {
              const Rk = this._keys.indexOf(jk.keyCode);
              Rk >= 0 && this._keys.splice(Rk, 1), kk || jk.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const kk = this.camera,
              Rk = kk.movement.input,
              jk = Rk.getEntry("keyboard", "translate"),
              rk = Rk.getEntry("keyboard", "rotate"),
              Yk = rk?.sensitivity ?? 1,
              wk = kk._localDirection.jrk(0, 0, 0);
            for (let Qk = 0; Qk < this._keys.length; Qk++) {
              const Rk = this._keys[Qk]; - 1 !== this.keysLeft.indexOf(Rk) ? wk.x -= 1 : -1 !== this.keysUp.indexOf(Rk) ? wk.z += 1 : -1 !== this.keysRight.indexOf(Rk) ? wk.x += 1 : -1 !== this.keysDown.indexOf(Rk) ? wk.z -= 1 : -1 !== this.keysUpward.indexOf(Rk) ? wk.y += 1 : -1 !== this.keysDownward.indexOf(Rk) ? wk.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Rk) ? rk && (kk.cameraRotation.y -= this._getLocalRotation() * Yk) : -1 !== this.keysRotateRight.indexOf(Rk) ? rk && (kk.cameraRotation.y += this._getLocalRotation() * Yk) : -1 !== this.keysRotateUp.indexOf(Rk) ? rk && (kk.cameraRotation.x -= this._getLocalRotation() * Yk) : -1 !== this.keysRotateDown.indexOf(Rk) && rk && (kk.cameraRotation.x += this._getLocalRotation() * Yk)
            }
            if (jk && (0 !== wk.x || 0 !== wk.y || 0 !== wk.z)) {
              const Rk = kk._computeLocalCameraSpeed() * (jk.sensitivity ?? 1);
              wk.normalize().scaleInPlace(Rk), kk.e_().useRightHandedSystem && (wk.z *= -1), kk.getViewMatrix().invertToRef(kk._cameraTransformMatrix), Qk.q.TransformNormalToRef(wk, kk._cameraTransformMatrix, kk._transformedDirection), kk.cameraDirection.addInPlace(kk._transformedDirection)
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
          const kk = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * kk
        }
      }, (() => {
        const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], wk = [(0, Yk.L)()], Tk = [(0, Yk.L)()], Uk = [(0, Yk.L)()], Ak = [(0, Yk.L)()], Ck = [(0, Yk.L)()], Ek = [(0, Yk.L)()], Gk = [(0, Yk.L)()], Lk = [(0, Yk.L)()], Dk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysUp" in kk,
            get: kk => kk.keysUp,
            set: (kk, Rk) => {
              kk.keysUp = Rk
            }
          },
          metadata: Qk
        }, bk, Bk), (0, rk.i)(null, null, jk, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysUpward" in kk,
            get: kk => kk.keysUpward,
            set: (kk, Rk) => {
              kk.keysUpward = Rk
            }
          },
          metadata: Qk
        }, Ik, dk), (0, rk.i)(null, null, wk, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysDown" in kk,
            get: kk => kk.keysDown,
            set: (kk, Rk) => {
              kk.keysDown = Rk
            }
          },
          metadata: Qk
        }, lk, Sk), (0, rk.i)(null, null, Tk, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysDownward" in kk,
            get: kk => kk.keysDownward,
            set: (kk, Rk) => {
              kk.keysDownward = Rk
            }
          },
          metadata: Qk
        }, qk, nk), (0, rk.i)(null, null, Uk, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysLeft" in kk,
            get: kk => kk.keysLeft,
            set: (kk, Rk) => {
              kk.keysLeft = Rk
            }
          },
          metadata: Qk
        }, Kk, ak), (0, rk.i)(null, null, Ak, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRight" in kk,
            get: kk => kk.keysRight,
            set: (kk, Rk) => {
              kk.keysRight = Rk
            }
          },
          metadata: Qk
        }, pk, zk), (0, rk.i)(null, null, Ck, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: kk => "rotationSpeed" in kk,
            get: kk => kk.rotationSpeed,
            set: (kk, Rk) => {
              kk.rotationSpeed = Rk
            }
          },
          metadata: Qk
        }, Fk, Hk), (0, rk.i)(null, null, Ek, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRotateLeft" in kk,
            get: kk => kk.keysRotateLeft,
            set: (kk, Rk) => {
              kk.keysRotateLeft = Rk
            }
          },
          metadata: Qk
        }, Zk, tk), (0, rk.i)(null, null, Gk, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRotateRight" in kk,
            get: kk => kk.keysRotateRight,
            set: (kk, Rk) => {
              kk.keysRotateRight = Rk
            }
          },
          metadata: Qk
        }, Xk, xk), (0, rk.i)(null, null, Lk, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRotateUp" in kk,
            get: kk => kk.keysRotateUp,
            set: (kk, Rk) => {
              kk.keysRotateUp = Rk
            }
          },
          metadata: Qk
        }, Jk, Nk), (0, rk.i)(null, null, Dk, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRotateDown" in kk,
            get: kk => kk.keysRotateDown,
            set: (kk, Rk) => {
              kk.keysRotateDown = Rk
            }
          },
          metadata: Qk
        }, vk, fk), Qk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qk
        })
      })(), kk
    })();
    Tk.d.FreeCameraKeyboardMoveInput = Uk;
    var Ak = jk(43169),
      Ck = jk(43512);
    let Ek = (() => {
      var kk;
      let Rk, jk, Qk = [],
        wk = [],
        Tk = [],
        ck = [];
      return kk = class {
        _applyPointerRotation(kk, Rk) {
          this._pointerConditions.button = this._currentActiveButton;
          const jk = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!jk || "rotate" !== jk.interaction) return;
          const rk = jk.Tm ?? jk.sensitivity ?? 1 / this.angularSensibility,
            Yk = jk.qm ?? jk.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += kk * rk, this.camera.cameraRotation.x += Rk * Yk
        }
        constructor() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = kk, this.buttons = (0, rk.j)(this, Qk, [0, 1, 2]), this.angularSensibility = ((0, rk.j)(this, wk), (0, rk.j)(this, Tk, 2e3)), this._pointerInput = (0, rk.j)(this, ck), this._previousPosition = null, this.onPointerMovedObservable = new Ak.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(kk) {
          kk = yk.f.BackCompatCameraNoPreventDefault(arguments);
          const Rk = this.camera.YB(),
            jk = Rk.getInputElement();
          this._pointerInput || (this._pointerInput = rk => {
            const Yk = rk.event,
              Qk = "touch" === Yk.pointerType;
            if (!this.touchEnabled && Qk) return;
            if (rk.type !== Ck.b.POINTERMOVE && -1 === this.buttons.indexOf(Yk.button)) return;
            const wk = Yk.target;
            if (rk.type === Ck.b.POINTERDOWN) {
              if (Qk && -1 !== this._activePointerId || !Qk && -1 !== this._currentActiveButton) return;
              this._activePointerId = Yk.pointerId;
              try {
                wk?.setPointerCapture(Yk.pointerId)
              } catch (Tk) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Yk.button), this._previousPosition = {
                x: Yk.clientX,
                y: Yk.clientY
              }, kk || (Yk.preventDefault(), jk && jk.focus()), Rk.isPointerLock && this._onMouseMove && this._onMouseMove(rk.event)
            } else if (rk.type === Ck.b.POINTERUP) {
              if (Qk && this._activePointerId !== Yk.pointerId || !Qk && this._currentActiveButton !== Yk.button) return;
              try {
                wk?.releasePointerCapture(Yk.pointerId)
              } catch (Tk) {}
              this._currentActiveButton = -1, this._previousPosition = null, kk || Yk.preventDefault(), this._activePointerId = -1
            } else if (rk.type === Ck.b.POINTERMOVE && (this._activePointerId === Yk.pointerId || !Qk))
              if (Rk.isPointerLock && this._onMouseMove) this._onMouseMove(rk.event);
              else if (this._previousPosition) {
              const Rk = this.camera._calculateHandednessMultiplier(),
                jk = (Yk.clientX - this._previousPosition.x) * Rk,
                rk = (Yk.clientY - this._previousPosition.y) * Rk;
              this._allowCameraRotation && this._applyPointerRotation(jk, rk), this.onPointerMovedObservable.notifyObservers({
                offsetX: jk,
                offsetY: rk
              }), this._previousPosition = {
                x: Yk.clientX,
                y: Yk.clientY
              }, kk || Yk.preventDefault()
            }
          }), this._onMouseMove = jk => {
            if (!Rk.isPointerLock) return;
            const rk = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(jk.movementX * rk, jk.movementY * rk), this._previousPosition = null, kk || jk.preventDefault()
          }, this._observer = this.camera.e_()._inputManager._addCameraPointerObserver(this._pointerInput, Ck.b.POINTERDOWN | Ck.b.POINTERUP | Ck.b.POINTERMOVE), jk && (this._contextMenuBind = kk => this.onContextMenu(kk), jk.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(kk) {
          kk.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.e_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const kk = this.camera.YB().getInputElement();
              kk && kk.removeEventListener("contextmenu", this._contextMenuBind)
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
        const yk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: kk => "buttons" in kk,
            get: kk => kk.buttons,
            set: (kk, Rk) => {
              kk.buttons = Rk
            }
          },
          metadata: yk
        }, Qk, wk), (0, rk.i)(null, null, jk, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: kk => "angularSensibility" in kk,
            get: kk => kk.angularSensibility,
            set: (kk, Rk) => {
              kk.angularSensibility = Rk
            }
          },
          metadata: yk
        }, Tk, ck), yk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yk
        })
      })(), kk
    })();
    Tk.d.FreeCameraMouseInput = Ek;
    var Gk = jk(43524);
    let Lk = (() => {
      var kk;
      let Rk, jk, Qk, wk = [],
        Tk = [],
        ck = [],
        Uk = [],
        Ek = [],
        Lk = [];
      return kk = class {
        constructor() {
          this.wheelPrecisionX = (0, rk.j)(this, wk, 3), this.wheelPrecisionY = ((0, rk.j)(this, Tk), (0, rk.j)(this, ck, 3)), this.wheelPrecisionZ = ((0, rk.j)(this, Uk), (0, rk.j)(this, Ek, 3)), this.onChangedObservable = ((0, rk.j)(this, Lk), new Ak.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(kk) {
          kk = yk.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Rk => {
            if (Rk.type !== Ck.b.POINTERWHEEL) return;
            const jk = Rk.event,
              rk = jk.deltaMode === Gk.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * rk * jk.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * rk * jk.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * rk * jk.deltaZ / this._normalize, jk.preventDefault && (kk || jk.preventDefault())
          }, this._observer = this.camera.e_()._inputManager._addCameraPointerObserver(this._wheel, Ck.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.e_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const yk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], Qk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelPrecisionX" in kk,
            get: kk => kk.wheelPrecisionX,
            set: (kk, Rk) => {
              kk.wheelPrecisionX = Rk
            }
          },
          metadata: yk
        }, wk, Tk), (0, rk.i)(null, null, jk, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelPrecisionY" in kk,
            get: kk => kk.wheelPrecisionY,
            set: (kk, Rk) => {
              kk.wheelPrecisionY = Rk
            }
          },
          metadata: yk
        }, ck, Uk), (0, rk.i)(null, null, Qk, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelPrecisionZ" in kk,
            get: kk => kk.wheelPrecisionZ,
            set: (kk, Rk) => {
              kk.wheelPrecisionZ = Rk
            }
          },
          metadata: yk
        }, Ek, Lk), yk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yk
        })
      })(), kk
    })();
    var Dk;
    ! function(kk) {
      kk[kk.MoveRelative = 0] = "MoveRelative", kk[kk.RotateRelative = 1] = "RotateRelative", kk[kk.MoveScene = 2] = "MoveScene"
    }(Dk || (Dk = {}));
    let bk = (() => {
      var kk;
      let Rk, jk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek = Lk,
        Gk = [];
      return kk = class extends Ek {
        constructor() {
          super(...arguments), this.camera = (0, rk.j)(this, Gk), this._moveRelative = Qk.q.Zero(), this._rotateRelative = Qk.q.Zero(), this._moveScene = Qk.q.Zero(), this._wheelXAction = Dk.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Dk.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(kk) {
          null === kk && this._wheelXAction !== Dk.MoveRelative || (this._wheelXAction = Dk.MoveRelative, this._wheelXActionCoordinate = kk)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Dk.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(kk) {
          null === kk && this._wheelYAction !== Dk.MoveRelative || (this._wheelYAction = Dk.MoveRelative, this._wheelYActionCoordinate = kk)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Dk.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(kk) {
          null === kk && this._wheelZAction !== Dk.MoveRelative || (this._wheelZAction = Dk.MoveRelative, this._wheelZActionCoordinate = kk)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Dk.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(kk) {
          null === kk && this._wheelXAction !== Dk.RotateRelative || (this._wheelXAction = Dk.RotateRelative, this._wheelXActionCoordinate = kk)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Dk.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(kk) {
          null === kk && this._wheelYAction !== Dk.RotateRelative || (this._wheelYAction = Dk.RotateRelative, this._wheelYActionCoordinate = kk)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Dk.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(kk) {
          null === kk && this._wheelZAction !== Dk.RotateRelative || (this._wheelZAction = Dk.RotateRelative, this._wheelZActionCoordinate = kk)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Dk.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(kk) {
          null === kk && this._wheelXAction !== Dk.MoveScene || (this._wheelXAction = Dk.MoveScene, this._wheelXActionCoordinate = kk)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Dk.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(kk) {
          null === kk && this._wheelYAction !== Dk.MoveScene || (this._wheelYAction = Dk.MoveScene, this._wheelYActionCoordinate = kk)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Dk.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(kk) {
          null === kk && this._wheelZAction !== Dk.MoveScene || (this._wheelZAction = Dk.MoveScene, this._wheelZActionCoordinate = kk)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Dk.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.B_(0), this._rotateRelative.B_(0), this._moveScene.B_(0), this._updateCamera(), this.camera.e_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const kk = Qk.e.Zero();
          this.camera.getViewMatrix().invertToRef(kk);
          const Rk = Qk.q.Zero();
          Qk.q.TransformNormalToRef(this._moveRelative, kk, Rk), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Rk), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(kk, Rk, jk) {
          if (0 === kk) return;
          if (null === Rk || null === jk) return;
          let rk = null;
          switch (Rk) {
            case Dk.MoveRelative:
              rk = this._moveRelative;
              break;
            case Dk.RotateRelative:
              rk = this._rotateRelative;
              break;
            case Dk.MoveScene:
              rk = this._moveScene
          }
          switch (jk) {
            case 0:
              rk.set(kk, 0, 0);
              break;
            case 1:
              rk.set(0, kk, 0);
              break;
            case 2:
              rk.set(0, 0, kk)
          }
        }
      }, (() => {
        const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ek[Symbol.metadata] ?? null) : void 0;
        Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], wk = [(0, Yk.L)()], Tk = [(0, Yk.L)()], ck = [(0, Yk.L)()], yk = [(0, Yk.L)()], Uk = [(0, Yk.L)()], Ak = [(0, Yk.L)()], Ck = [(0, Yk.L)()], (0, rk.i)(kk, null, Rk, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelXMoveRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelXMoveRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, jk, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelYMoveRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelYMoveRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, wk, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelZMoveRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelZMoveRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, Tk, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelXRotateRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelXRotateRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, ck, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelYRotateRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelYRotateRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, yk, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelZRotateRelative" in kk,
            set: (kk, Rk) => {
              kk.wheelZRotateRelative = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, Uk, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelXMoveScene" in kk,
            set: (kk, Rk) => {
              kk.wheelXMoveScene = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, Ak, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelYMoveScene" in kk,
            set: (kk, Rk) => {
              kk.wheelYMoveScene = Rk
            }
          },
          metadata: Qk
        }, null, Gk), (0, rk.i)(kk, null, Ck, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelZMoveScene" in kk,
            set: (kk, Rk) => {
              kk.wheelZMoveScene = Rk
            }
          },
          metadata: Qk
        }, null, Gk), Qk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qk
        })
      })(), kk
    })();
    Tk.d.FreeCameraMouseWheelInput = bk;
    let Bk = (() => {
      var kk;
      let Rk, jk, wk = [],
        Tk = [],
        ck = [],
        Uk = [];
      return kk = class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = kk, this.touchAngularSensibility = (0, rk.j)(this, wk, 2e5), this.touchMoveSensibility = ((0, rk.j)(this, Tk), (0, rk.j)(this, ck, 250)), this.singleFingerRotate = ((0, rk.j)(this, Uk), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = yk.f.IsSafari()
        }
        attachControl(kk) {
          kk = yk.f.BackCompatCameraNoPreventDefault(arguments);
          let Rk = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = jk => {
              const rk = jk.event,
                Yk = "mouse" === rk.pointerType || this._isSafari && "undefined" === typeof rk.pointerType;
              if (this.allowMouse || !Yk)
                if (jk.type === Ck.b.POINTERDOWN) {
                  if (kk || rk.preventDefault(), this._pointerPressed.push(rk.pointerId), 1 !== this._pointerPressed.length) return;
                  Rk = {
                    x: rk.clientX,
                    y: rk.clientY
                  }
                } else if (jk.type === Ck.b.POINTERUP) {
                kk || rk.preventDefault();
                const jk = this._pointerPressed.indexOf(rk.pointerId);
                if (-1 === jk) return;
                if (this._pointerPressed.splice(jk, 1), 0 != jk) return;
                Rk = null, this._offsetX = null, this._offsetY = null
              } else if (jk.type === Ck.b.POINTERMOVE) {
                if (kk || rk.preventDefault(), !Rk) return;
                if (0 != this._pointerPressed.indexOf(rk.pointerId)) return;
                this._offsetX = rk.clientX - Rk.x, this._offsetY = -(rk.clientY - Rk.y)
              }
            }), this._observer = this.camera.e_()._inputManager._addCameraPointerObserver(this._pointerInput, Ck.b.POINTERDOWN | Ck.b.POINTERUP | Ck.b.POINTERMOVE), this._onLostFocus) {
            const kk = this.camera.YB().getInputElement();
            kk && kk.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.e_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const kk = this.camera.YB().getInputElement();
              kk && kk.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const kk = this.camera,
            Rk = kk.movement.input,
            jk = Rk.getEntry("touch", "rotate"),
            rk = Rk.getEntry("touch", "translate"),
            Yk = kk._calculateHandednessMultiplier(),
            wk = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (jk) {
            const Rk = jk.sensitivity ?? 1 / this.touchAngularSensibility;
            kk.cameraRotation.y = this._offsetX * Yk * Rk, wk && (kk.cameraRotation.x = -this._offsetY * Yk * Rk)
          }
          if (!wk && rk) {
            const Rk = kk._computeLocalCameraSpeed(),
              jk = rk.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Yk = Qk.l.jF[0];
            Yk.jrk(0, 0, Rk * this._offsetY * jk), Qk.e.RotationYawPitchRollToRef(kk.rotation.y, kk.rotation.x, 0, kk._cameraRotationMatrix), Qk.q.TransformCoordinatesToRef(Yk, kk._cameraRotationMatrix, Yk), kk.cameraDirection.addInPlace(Yk)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: kk => "touchAngularSensibility" in kk,
            get: kk => kk.touchAngularSensibility,
            set: (kk, Rk) => {
              kk.touchAngularSensibility = Rk
            }
          },
          metadata: Qk
        }, wk, Tk), (0, rk.i)(null, null, jk, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: kk => "touchMoveSensibility" in kk,
            get: kk => kk.touchMoveSensibility,
            set: (kk, Rk) => {
              kk.touchMoveSensibility = Rk
            }
          },
          metadata: Qk
        }, ck, Uk), Qk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qk
        })
      })(), kk
    })();
    Tk.d.FreeCameraTouchInput = Bk;
    var Ik, dk, lk, Sk = jk(43216);
    class qk extends Tk.e {
      constructor(kk) {
        super(kk), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Uk), this
      }
      addMouse() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Ek(kk), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new bk, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Bk), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Ik = qk.prototype).addDeviceOrientation ?? (Ik.addDeviceOrientation = (0, Sk.m)("FreeCameraInputsManager", "addDeviceOrientation")), (dk = qk.prototype).addVirtualJoystick ?? (dk.addVirtualJoystick = (0, Sk.m)("FreeCameraInputsManager", "addVirtualJoystick")), (lk = qk.prototype).addGamepad ?? (lk.addGamepad = (0, Sk.m)("FreeCameraInputsManager", "addGamepad"));
    var nk = jk(43228),
      Kk = jk(43336);
    let ak = (() => {
        var kk;
        let Rk, jk, Tk, ck, Uk = wk.c,
          Ak = [],
          Ck = [],
          Ek = [],
          Gk = [],
          Lk = [],
          Dk = [],
          bk = [],
          Bk = [];
        return kk = class extends Uk {
          get angularSensibility() {
            const kk = this.inputs.attached.mouse;
            return kk ? kk.angularSensibility : 0
          }
          set angularSensibility(kk) {
            const Rk = this.inputs.attached.mouse;
            Rk && (Rk.angularSensibility = kk)
          }
          get keysUp() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysUp : []
          }
          set keysUp(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysUp = kk)
          }
          get keysUpward() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysUpward : []
          }
          set keysUpward(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysUpward = kk)
          }
          get keysDown() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysDown : []
          }
          set keysDown(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysDown = kk)
          }
          get keysDownward() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysDownward : []
          }
          set keysDownward(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysDownward = kk)
          }
          get keysLeft() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysLeft : []
          }
          set keysLeft(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysLeft = kk)
          }
          get keysRight() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRight : []
          }
          set keysRight(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRight = kk)
          }
          get keysRotateLeft() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRotateLeft : []
          }
          set keysRotateLeft(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRotateLeft = kk)
          }
          get keysRotateRight() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRotateRight : []
          }
          set keysRotateRight(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRotateRight = kk)
          }
          get keysRotateUp() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRotateUp : []
          }
          set keysRotateUp(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRotateUp = kk)
          }
          get keysRotateDown() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRotateDown : []
          }
          set keysRotateDown(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRotateDown = kk)
          }
          constructor(kk, Rk, jk) {
            var Yk;
            super(kk, Rk, jk, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Yk = this, this.ellipsoid = (0, rk.j)(this, Ak, new Qk.q(.5, 1, .5)), this.ellipsoidOffset = ((0, rk.j)(this, Ck), (0, rk.j)(this, Ek, new Qk.q(0, 0, 0))), this.checkCollisions = ((0, rk.j)(this, Gk), (0, rk.j)(this, Lk, !1)), this.applyGravity = ((0, rk.j)(this, Dk), (0, rk.j)(this, bk, !1)), this.inputs = (0, rk.j)(this, Bk), this._needMoveForGravity = !1, this._oldPosition = Qk.q.Zero(), this._diffPosition = Qk.q.Zero(), this._newPosition = Qk.q.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(kk, Rk) {
              let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Yk._newPosition.U_(Rk), Yk._newPosition.subtractToRef(Yk._oldPosition, Yk._diffPosition), Yk._diffPosition.length() > nk.e.CollisionsEpsilon && (Yk.position.addToRef(Yk._diffPosition, Yk._deferredPositionUpdate), Yk._deferOnly ? Yk._deferredUpdated = !0 : Yk.position.U_(Yk._deferredPositionUpdate), Yk.SG && jk && Yk.SG(jk))
            }, this.inputs = new qk(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(kk, Rk) {
            Rk = yk.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Rk)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Qk.q(0, 0, 0), this.cameraRotation = new Qk.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(kk) {
            this._collisionMask = isNaN(kk) ? -1 : kk
          }
          _collideWithWorld(kk) {
            let Rk;
            Rk = this.parent ? Qk.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Rk.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const jk = this.e_().collisionCoordinator;
            this._collider || (this._collider = jk.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let rk = kk;
            this.applyGravity && (rk = kk.add(this.e_().gravity)), jk.getNewPosition(this._oldPosition, rk, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Qk.q.Zero(), this._transformedDirection = Qk.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(kk) {
            this._needMoveForGravity = kk
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.e_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Uk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Yk.J)()], jk = [(0, Yk.J)()], Tk = [(0, Yk.L)()], ck = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: kk => "ellipsoid" in kk,
              get: kk => kk.ellipsoid,
              set: (kk, Rk) => {
                kk.ellipsoid = Rk
              }
            },
            metadata: Qk
          }, Ak, Ck), (0, rk.i)(null, null, jk, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "ellipsoidOffset" in kk,
              get: kk => kk.ellipsoidOffset,
              set: (kk, Rk) => {
                kk.ellipsoidOffset = Rk
              }
            },
            metadata: Qk
          }, Ek, Gk), (0, rk.i)(null, null, Tk, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: kk => "checkCollisions" in kk,
              get: kk => kk.checkCollisions,
              set: (kk, Rk) => {
                kk.checkCollisions = Rk
              }
            },
            metadata: Qk
          }, Lk, Dk), (0, rk.i)(null, null, ck, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: kk => "applyGravity" in kk,
              get: kk => kk.applyGravity,
              set: (kk, Rk) => {
                kk.applyGravity = Rk
              }
            },
            metadata: Qk
          }, bk, Bk), Qk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qk
          })
        })(), kk
      })(),
      pk = !1;
    pk || (pk = !0, (0, Kk.d)("BABYLON.FreeCamera", ak))
  },
  43750: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      e: () => nk
    });
    var rk = jk(43378),
      Yk = jk(43466),
      Qk = jk(43696),
      wk = jk(43757),
      Tk = jk(43607),
      ck = jk(43369),
      yk = jk(43416),
      Uk = jk(43312),
      Ak = jk(43661),
      Ck = jk(43657),
      Ek = jk(43646),
      Gk = jk(43639),
      Lk = jk(43676);
    const Dk = {
      effect: null,
      subMesh: null
    };
    class bk extends Ck.d {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(kk, Rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Uk.e, this._cachedWorldViewProjectionMatrix = new Uk.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = jk, this._options = {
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
          ...rk
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(kk) {
        this._shaderPath = kk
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
      _checkUniform(kk) {
        -1 === this._options.uniforms.indexOf(kk) && this._options.uniforms.push(kk)
      }
      setTexture(kk, Rk) {
        return -1 === this._options.samplers.indexOf(kk) && this._options.samplers.push(kk), this._textures[kk] = Rk, this
      }
      setInternalTexture(kk, Rk) {
        return -1 === this._options.samplers.indexOf(kk) && this._options.samplers.push(kk), this._internalTextures[kk] = Rk, this
      }
      removeTexture(kk) {
        delete this._textures[kk]
      }
      setTextureArray(kk, Rk) {
        return -1 === this._options.samplers.indexOf(kk) && this._options.samplers.push(kk), this._checkUniform(kk), this._textureArrays[kk] = Rk, this
      }
      setExternalTexture(kk, Rk) {
        return -1 === this._options.externalTextures.indexOf(kk) && this._options.externalTextures.push(kk), this._externalTextures[kk] = Rk, this
      }
      setFloat(kk, Rk) {
        return this._checkUniform(kk), this._floats[kk] = Rk, this
      }
      setInt(kk, Rk) {
        return this._checkUniform(kk), this._ints[kk] = Rk, this
      }
      setUInt(kk, Rk) {
        return this._checkUniform(kk), this._uints[kk] = Rk, this
      }
      setFloats(kk, Rk) {
        return this._checkUniform(kk), this._floatsArrays[kk] = Rk, this
      }
      setColor3(kk, Rk) {
        return this._checkUniform(kk), this._colors3[kk] = Rk, this
      }
      setColor3Array(kk, Rk) {
        return this._checkUniform(kk), this._colors3Arrays[kk] = Rk.reduce(((kk, Rk) => (kk.push(Rk.r, Rk.g, Rk.b), kk)), []), this
      }
      setColor4(kk, Rk) {
        return this._checkUniform(kk), this._colors4[kk] = Rk, this
      }
      setColor4Array(kk, Rk) {
        return this._checkUniform(kk), this._colors4Arrays[kk] = Rk.reduce(((kk, Rk) => (kk.push(Rk.r, Rk.g, Rk.b, Rk.a), kk)), []), this
      }
      setVector2(kk, Rk) {
        return this._checkUniform(kk), this._vectors2[kk] = Rk, this
      }
      setVector3(kk, Rk) {
        return this._checkUniform(kk), this._vectors3[kk] = Rk, this
      }
      setVector4(kk, Rk) {
        return this._checkUniform(kk), this._vectors4[kk] = Rk, this
      }
      setQuaternion(kk, Rk) {
        return this._checkUniform(kk), this._quaternions[kk] = Rk, this
      }
      setQuaternionArray(kk, Rk) {
        return this._checkUniform(kk), this._quaternionsArrays[kk] = Rk.reduce(((kk, Rk) => (Rk.toArray(kk, kk.length), kk)), []), this
      }
      setMatrix(kk, Rk) {
        return this._checkUniform(kk), this._matrices[kk] = Rk, this
      }
      setMatrices(kk, Rk) {
        this._checkUniform(kk);
        const jk = new Float32Array(16 * Rk.length);
        for (let rk = 0; rk < Rk.length; rk++) {
          Rk[rk].copyToArray(jk, 16 * rk)
        }
        return this._matrixArrays[kk] = jk, this
      }
      setMatrix3x3(kk, Rk) {
        return this._checkUniform(kk), this._matrices3x3[kk] = Rk, this
      }
      setMatrix2x2(kk, Rk) {
        return this._checkUniform(kk), this._matrices2x2[kk] = Rk, this
      }
      setArray2(kk, Rk) {
        return this._checkUniform(kk), this._vectors2Arrays[kk] = Rk, this
      }
      setArray3(kk, Rk) {
        return this._checkUniform(kk), this._vectors3Arrays[kk] = Rk, this
      }
      setArray4(kk, Rk) {
        return this._checkUniform(kk), this._vectors4Arrays[kk] = Rk, this
      }
      setUniformBuffer(kk, Rk) {
        return -1 === this._options.uniformBuffers.indexOf(kk) && this._options.uniformBuffers.push(kk), this._uniformBuffers[kk] = Rk, this
      }
      setTextureSampler(kk, Rk) {
        return -1 === this._options.samplerObjects.indexOf(kk) && this._options.samplerObjects.push(kk), this._textureSamplers[kk] = Rk, this
      }
      setStorageBuffer(kk, Rk) {
        return -1 === this._options.storageBuffers.indexOf(kk) && this._options.storageBuffers.push(kk), this._storageBuffers[kk] = Rk, this
      }
      setDefine(kk, Rk) {
        const jk = kk.trimEnd() + " ",
          rk = this.options.defines.findIndex((Rk => Rk === kk || Rk.startsWith(jk)));
        return rk >= 0 && this.options.defines.splice(rk, 1), ("boolean" !== typeof Rk || Rk) && this.options.defines.push(jk + Rk), this
      }
      isReadyForSubMesh(kk, Rk, jk) {
        return this.isReady(kk, jk, Rk)
      }
      isReady(kk, Rk, jk) {
        const rk = jk && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const kk = rk ? jk._drawWrapper : this._drawWrapper;
          if (kk.effect && kk._wasPreviouslyReady && kk._wasPreviouslyUsingInstances === Rk) return !0
        }
        const Qk = this.e_(),
          wk = Qk.YB(),
          Tk = [],
          ck = [];
        let Uk = null,
          Ck = this._shaderPath,
          bk = this._options.uniforms,
          Bk = this._options.uniformBuffers,
          Ik = this._options.samplers;
        wk.getCaps().multiview && Qk.activeCamera && Qk.activeCamera.outputRenderTarget && Qk.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Tk.push("#define MULTIVIEW"), -1 !== bk.indexOf("viewProjection") && -1 === bk.indexOf("viewProjectionR") && bk.push("viewProjectionR"));
        for (let Yk = 0; Yk < this._options.defines.length; Yk++) {
          const kk = 0 === this._options.defines[Yk].indexOf("#define") ? this._options.defines[Yk] : `#define ${this._options.defines[Yk]}`;
          Tk.push(kk)
        }
        for (let Yk = 0; Yk < this._options.attributes.length; Yk++) ck.push(this._options.attributes[Yk]);
        if (kk && kk.isVerticesDataPresent(Yk.i.ColorKind) && (-1 === ck.indexOf(Yk.i.ColorKind) && ck.push(Yk.i.ColorKind), Tk.push("#define VERTEXCOLOR")), Rk && (Tk.push("#define INSTANCES"), (0, Gk.Bb)(ck, this._materialHelperNeedsPreviousMatrices), kk?.hasThinInstances && (Tk.push("#define THIN_INSTANCES"), kk && kk.isVerticesDataPresent(Yk.i.ColorInstanceKind) && (ck.push(Yk.i.ColorInstanceKind), Tk.push("#define INSTANCESCOLOR")))), kk && kk.useBones && kk.computeBonesUsingShaders && kk.skeleton) {
          ck.push(Yk.i.MatricesIndicesKind), ck.push(Yk.i.MatricesWeightsKind), kk.numBoneInfluencers > 4 && (ck.push(Yk.i.MatricesIndicesExtraKind), ck.push(Yk.i.MatricesWeightsExtraKind));
          const Rk = kk.skeleton;
          Tk.push("#define NUM_BONE_INFLUENCERS " + kk.numBoneInfluencers), Uk = new Ak.c, Uk.addCPUSkinningFallback(0, kk), Rk.isUsingTextureForMatrices ? (Tk.push("#define BONETEXTURE"), -1 === bk.indexOf("boneTextureInfo") && bk.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Tk.push("#define BonesPerMesh " + (Rk.bones.length + 1)), -1 === bk.indexOf("mBones") && bk.push("mBones"))
        } else Tk.push("#define NUM_BONE_INFLUENCERS 0");
        let dk = 0;
        const lk = kk ? kk.morphTargetManager : null;
        if (lk) {
          const Rk = -1 !== Tk.indexOf("#define UV1"),
            jk = -1 !== Tk.indexOf("#define UV2"),
            rk = -1 !== Tk.indexOf("#define TANGENT"),
            Yk = -1 !== Tk.indexOf("#define NORMAL"),
            Qk = -1 !== Tk.indexOf("#define VERTEXCOLOR");
          dk = (0, Gk.V)(lk, Tk, ck, kk, !0, Yk, rk, Rk, jk, Qk), lk.isUsingTextureForTargets && (-1 === bk.indexOf("morphTargetTextureIndices") && bk.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), dk > 0 && (bk = bk.slice(), bk.push("morphTargetInfluences"), bk.push("morphTargetCount"), bk.push("morphTargetTextureInfo"), bk.push("morphTargetTextureIndices"))
        } else Tk.push("#define NUM_MORPH_INFLUENCERS 0");
        if (kk) {
          const jk = kk.bakedVertexAnimationManager;
          jk && jk.isEnabled && (Tk.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === bk.indexOf("bakedVertexAnimationSettings") && bk.push("bakedVertexAnimationSettings"), -1 === bk.indexOf("bakedVertexAnimationTextureSizeInverted") && bk.push("bakedVertexAnimationTextureSizeInverted"), -1 === bk.indexOf("bakedVertexAnimationTime") && bk.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Rk && ck.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Yk in this._textures)
          if (!this._textures[Yk].isReady()) return !1;
        for (const Yk in this._internalTextures)
          if (!this._internalTextures[Yk].isReady) return !1;
        kk && this.needAlphaTestingForMesh(kk) && Tk.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Ek.b)(bk), (0, Ek.g)(this, Qk, Tk)), Qk.fogEnabled && kk?.applyFog && Qk.fogMode !== yk.f.FOGMODE_NONE && (Tk.push("#define FOG"), -1 === bk.indexOf("view") && bk.push("view"), -1 === bk.indexOf("vFogInfos") && bk.push("vFogInfos"), -1 === bk.indexOf("vFogColor") && bk.push("vFogColor")), this._useLogarithmicDepth && (Tk.push("#define LOGARITHMICDEPTH"), -1 === bk.indexOf("logarithmicDepthConstant") && bk.push("logarithmicDepthConstant"));
        const Sk = jk ? jk.getRenderingMesh() : kk;
        if (Sk && this.useVertexPulling) {
          const kk = Sk.geometry;
          kk && (this._vertexPullingMetadata = (0, Lk.e)(kk), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((kk, Rk) => {
            bk.push(`vp_${Rk}_info`)
          }))), Tk.push("#define USE_VERTEX_PULLING");
          const Rk = Sk.geometry?.getIndexBuffer();
          Rk && !Sk.isUnIndexed && (Tk.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Rk.is32Bits && Tk.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (bk = bk.slice(), Bk = Bk.slice(), Ik = Ik.slice(), Ck = this.customShaderNameResolve(this.name, bk, Bk, Ik, Tk, ck));
        const qk = rk ? jk._getDrawWrapper(void 0, !0) : this._drawWrapper,
          nk = qk?.effect ?? null,
          Kk = qk?.defines ?? null,
          ak = Tk.join("\n");
        let pk = nk;
        return Kk !== ak && (pk = wk.createEffect(Ck, {
          attributes: ck,
          uniformsNames: bk,
          uniformBuffersNames: Bk,
          samplers: Ik,
          defines: ak,
          fallbacks: Uk,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: dk
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, wk), rk ? jk.setEffect(pk, ak, this._materialContext) : qk && qk.setEffect(pk, ak), this._onEffectCreatedObservable && (Dk.effect = pk, Dk.subMesh = jk ?? kk?.JF[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Dk))), qk._wasPreviouslyUsingInstances = !!Rk, !!pk?.isReady() && (nk !== pk && Qk.resetCachedMaterial(), qk._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(kk, Rk) {
        const jk = Rk ?? this.getEffect();
        if (!jk) return;
        const rk = this._options.uniforms; - 1 !== rk.indexOf("world") && jk.setMatrix("world", kk);
        const Yk = this.e_(); - 1 !== rk.indexOf("worldView") && (kk.multiplyToRef(Yk.getViewMatrix(), this._cachedWorldViewMatrix), jk.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== rk.indexOf("worldViewProjection") && (kk.multiplyToRef(Yk.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), jk.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== rk.indexOf("view") && jk.setMatrix("view", Yk.getViewMatrix())
      }
      bindForSubMesh(kk, Rk, jk) {
        this.bind(kk, Rk, jk._drawWrapperOverride?.effect, jk)
      }
      bind(kk, Rk, jk, rk) {
        const Yk = rk && this._storeEffectOnSubMeshes,
          Qk = jk ?? (Yk ? rk.effect : this.getEffect());
        if (!Qk) return;
        const wk = this.e_();
        this._activeEffect = Qk, this.bindOnlyWorldMatrix(kk, jk);
        const Tk = this._options.uniformBuffers;
        let ck = !1;
        if (Qk && Tk && Tk.length > 0 && wk.YB().supportsUniformBuffers)
          for (let Uk = 0; Uk < Tk.length; ++Uk) {
            switch (Tk[Uk]) {
              case "Mesh":
                Rk && (Rk.getMeshUniformBuffer().bindToEffect(Qk, "Mesh"), Rk.transferToEffect(kk));
                break;
              case "Scene":
                (0, Gk.z)(Qk, wk.getSceneUniformBuffer()), wk.finalizeSceneUbo(), ck = !0
            }
          }
        const yk = Rk && Yk ? this._mustRebind(wk, Qk, rk, Rk.visibility) : wk.getCachedMaterial() !== this;
        if (Qk && yk) {
          let kk;
          for (kk in ck || -1 === this._options.uniforms.indexOf("view") || Qk.setMatrix("view", wk.getViewMatrix()), ck || -1 === this._options.uniforms.indexOf("projection") || Qk.setMatrix("projection", wk.getProjectionMatrix()), ck || -1 === this._options.uniforms.indexOf("viewProjection") || (Qk.setMatrix("viewProjection", wk.getTransformMatrix()), this._multiview && Qk.setMatrix("viewProjectionR", wk._transformMatrixR)), wk.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Qk.setVector3("cameraPosition", wk.activeCamera.globalPosition), (0, Gk.h)(Rk, Qk), (0, Ek.d)(Qk, this, wk), this._vertexPullingMetadata && (0, Lk.d)(Qk, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Gk.t)(Yk ? rk.materialDefines : Qk.defines, Qk, wk), Rk && (0, Gk.l)(wk, Rk, Qk), this._textures) Qk.setTexture(kk, this._textures[kk]);
          for (kk in this._internalTextures) Qk._bindTexture(kk, this._internalTextures[kk]);
          for (kk in this._textureArrays) Qk.setTextureArray(kk, this._textureArrays[kk]);
          for (kk in this._ints) Qk.setInt(kk, this._ints[kk]);
          for (kk in this._uints) Qk.setUInt(kk, this._uints[kk]);
          for (kk in this._floats) Qk.setFloat(kk, this._floats[kk]);
          for (kk in this._floatsArrays) Qk.setArray(kk, this._floatsArrays[kk]);
          for (kk in this._colors3) Qk.setColor3(kk, this._colors3[kk]);
          for (kk in this._colors3Arrays) Qk.setArray3(kk, this._colors3Arrays[kk]);
          for (kk in this._colors4) {
            const Rk = this._colors4[kk];
            Qk.setFloat4(kk, Rk.r, Rk.g, Rk.b, Rk.a)
          }
          for (kk in this._colors4Arrays) Qk.setArray4(kk, this._colors4Arrays[kk]);
          for (kk in this._vectors2) Qk.setVector2(kk, this._vectors2[kk]);
          for (kk in this._vectors3) Qk.setVector3(kk, this._vectors3[kk]);
          for (kk in this._vectors4) Qk.setVector4(kk, this._vectors4[kk]);
          for (kk in this._quaternions) Qk.setQuaternion(kk, this._quaternions[kk]);
          for (kk in this._matrices) Qk.setMatrix(kk, this._matrices[kk]);
          for (kk in this._matrixArrays) Qk.setMatrices(kk, this._matrixArrays[kk]);
          for (kk in this._matrices3x3) Qk.setMatrix3x3(kk, this._matrices3x3[kk]);
          for (kk in this._matrices2x2) Qk.setMatrix2x2(kk, this._matrices2x2[kk]);
          for (kk in this._vectors2Arrays) Qk.setArray2(kk, this._vectors2Arrays[kk]);
          for (kk in this._vectors3Arrays) Qk.setArray3(kk, this._vectors3Arrays[kk]);
          for (kk in this._vectors4Arrays) Qk.setArray4(kk, this._vectors4Arrays[kk]);
          for (kk in this._quaternionsArrays) Qk.setArray4(kk, this._quaternionsArrays[kk]);
          for (kk in this._uniformBuffers) {
            const Rk = this._uniformBuffers[kk].getBuffer();
            Rk && Qk.bindUniformBuffer(Rk, kk)
          }
          const jk = wk.YB(),
            Tk = jk.setExternalTexture;
          if (Tk)
            for (kk in this._externalTextures) Tk.call(jk, kk, this._externalTextures[kk]);
          const yk = jk.setTextureSampler;
          if (yk)
            for (kk in this._textureSamplers) yk.call(jk, kk, this._textureSamplers[kk]);
          const Uk = jk.setStorageBuffer;
          if (Uk)
            for (kk in this._storageBuffers) Uk.call(jk, kk, this._storageBuffers[kk])
        }
        if (Qk && Rk && (yk || !this.isFrozen)) {
          (0, Gk.x)(Rk, Qk), Rk.morphTargetManager && Rk.morphTargetManager.isUsingTextureForTargets && Rk.morphTargetManager._bind(Qk);
          const kk = Rk.bakedVertexAnimationManager;
          if (kk && kk.isEnabled) {
            const kk = Yk ? rk._drawWrapper : this._drawWrapper;
            Rk.bakedVertexAnimationManager?.bind(Qk, !!kk._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Rk, Qk, rk)
      }
      getActiveTextures() {
        const kk = super.getActiveTextures();
        for (const Rk in this._textures) kk.push(this._textures[Rk]);
        for (const Rk in this._textureArrays) {
          const jk = this._textureArrays[Rk];
          for (let Rk = 0; Rk < jk.length; Rk++) kk.push(jk[Rk])
        }
        return kk
      }
      hasTexture(kk) {
        if (super.hasTexture(kk)) return !0;
        for (const jk in this._textures)
          if (this._textures[jk] === kk) return !0;
        const Rk = kk.getInternalTexture();
        for (const jk in this._internalTextures)
          if (this._internalTextures[jk] === Rk) return !0;
        for (const jk in this._textureArrays) {
          const Rk = this._textureArrays[jk];
          for (let jk = 0; jk < Rk.length; jk++)
            if (Rk[jk] === kk) return !0
        }
        return !1
      }
      clone(kk) {
        const Rk = ck.d.Clone((() => new bk(kk, this.e_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Rk.name = kk, Rk.id = kk, "object" === typeof Rk._shaderPath && (Rk._shaderPath = {
          ...Rk._shaderPath
        }), this._options = {
          ...this._options
        };
        const jk = Object.keys(this._options);
        for (const rk of jk) {
          const kk = this._options[rk];
          Array.isArray(kk) && (this._options[rk] = kk.slice(0))
        }
        this.stencil.copyTo(Rk.stencil);
        for (const rk in this._textures) Rk.setTexture(rk, this._textures[rk]);
        for (const rk in this._internalTextures) Rk.setInternalTexture(rk, this._internalTextures[rk]);
        for (const rk in this._textureArrays) Rk.setTextureArray(rk, this._textureArrays[rk]);
        for (const rk in this._externalTextures) Rk.setExternalTexture(rk, this._externalTextures[rk]);
        for (const rk in this._ints) Rk.setInt(rk, this._ints[rk]);
        for (const rk in this._uints) Rk.setUInt(rk, this._uints[rk]);
        for (const rk in this._floats) Rk.setFloat(rk, this._floats[rk]);
        for (const rk in this._floatsArrays) Rk.setFloats(rk, this._floatsArrays[rk]);
        for (const rk in this._colors3) Rk.setColor3(rk, this._colors3[rk]);
        for (const rk in this._colors3Arrays) Rk._colors3Arrays[rk] = this._colors3Arrays[rk];
        for (const rk in this._colors4) Rk.setColor4(rk, this._colors4[rk]);
        for (const rk in this._colors4Arrays) Rk._colors4Arrays[rk] = this._colors4Arrays[rk];
        for (const rk in this._vectors2) Rk.setVector2(rk, this._vectors2[rk]);
        for (const rk in this._vectors3) Rk.setVector3(rk, this._vectors3[rk]);
        for (const rk in this._vectors4) Rk.setVector4(rk, this._vectors4[rk]);
        for (const rk in this._quaternions) Rk.setQuaternion(rk, this._quaternions[rk]);
        for (const rk in this._quaternionsArrays) Rk._quaternionsArrays[rk] = this._quaternionsArrays[rk];
        for (const rk in this._matrices) Rk.setMatrix(rk, this._matrices[rk]);
        for (const rk in this._matrixArrays) Rk._matrixArrays[rk] = this._matrixArrays[rk].slice();
        for (const rk in this._matrices3x3) Rk.setMatrix3x3(rk, this._matrices3x3[rk]);
        for (const rk in this._matrices2x2) Rk.setMatrix2x2(rk, this._matrices2x2[rk]);
        for (const rk in this._vectors2Arrays) Rk.setArray2(rk, this._vectors2Arrays[rk]);
        for (const rk in this._vectors3Arrays) Rk.setArray3(rk, this._vectors3Arrays[rk]);
        for (const rk in this._vectors4Arrays) Rk.setArray4(rk, this._vectors4Arrays[rk]);
        for (const rk in this._uniformBuffers) Rk.setUniformBuffer(rk, this._uniformBuffers[rk]);
        for (const rk in this._textureSamplers) Rk.setTextureSampler(rk, this._textureSamplers[rk]);
        for (const rk in this._storageBuffers) Rk.setStorageBuffer(rk, this._storageBuffers[rk]);
        return Rk
      }
      dispose(kk, Rk, jk) {
        if (Rk) {
          let kk;
          for (kk in this._textures) this._textures[kk].dispose();
          for (kk in this._internalTextures) this._internalTextures[kk].dispose();
          for (kk in this._textureArrays) {
            const Rk = this._textureArrays[kk];
            for (let kk = 0; kk < Rk.length; kk++) Rk[kk].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(kk, Rk, jk)
      }
      serialize() {
        const kk = ck.d.Serialize(this);
        let Rk;
        for (Rk in kk.customType = "BABYLON.ShaderMaterial", kk.uniqueId = this.uniqueId, kk.options = this._options, kk.shaderPath = this._shaderPath, kk.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, kk.stencil = this.stencil.serialize(), kk.textures = {}, this._textures) kk.textures[Rk] = this._textures[Rk].serialize();
        for (Rk in kk.textureArrays = {}, this._textureArrays) {
          kk.textureArrays[Rk] = [];
          const jk = this._textureArrays[Rk];
          for (let rk = 0; rk < jk.length; rk++) kk.textureArrays[Rk].push(jk[rk].serialize())
        }
        for (Rk in kk.ints = {}, this._ints) kk.ints[Rk] = this._ints[Rk];
        for (Rk in kk.uints = {}, this._uints) kk.uints[Rk] = this._uints[Rk];
        for (Rk in kk.floats = {}, this._floats) kk.floats[Rk] = this._floats[Rk];
        for (Rk in kk.floatsArrays = {}, this._floatsArrays) kk.floatsArrays[Rk] = this._floatsArrays[Rk];
        for (Rk in kk.colors3 = {}, this._colors3) {
          const jk = this._colors3[Rk];
          kk.colors3[Rk] = [jk.r, jk.g, jk.b]
        }
        for (Rk in kk.colors3Arrays = {}, this._colors3Arrays) kk.colors3Arrays[Rk] = this._colors3Arrays[Rk];
        for (Rk in kk.colors4 = {}, this._colors4) {
          const jk = this._colors4[Rk];
          kk.colors4[Rk] = [jk.r, jk.g, jk.b, jk.a]
        }
        for (Rk in kk.colors4Arrays = {}, this._colors4Arrays) kk.colors4Arrays[Rk] = this._colors4Arrays[Rk];
        for (Rk in kk.vectors2 = {}, this._vectors2) {
          const jk = this._vectors2[Rk];
          kk.vectors2[Rk] = [jk.x, jk.y]
        }
        for (Rk in kk.vectors3 = {}, this._vectors3) {
          const jk = this._vectors3[Rk];
          kk.vectors3[Rk] = [jk.x, jk.y, jk.z]
        }
        for (Rk in kk.vectors4 = {}, this._vectors4) {
          const jk = this._vectors4[Rk];
          kk.vectors4[Rk] = [jk.x, jk.y, jk.z, jk.w]
        }
        for (Rk in kk.quaternions = {}, this._quaternions) kk.quaternions[Rk] = this._quaternions[Rk].Ojk();
        for (Rk in kk.matrices = {}, this._matrices) kk.matrices[Rk] = this._matrices[Rk].Ojk();
        for (Rk in kk.matrixArray = {}, this._matrixArrays) kk.matrixArray[Rk] = this._matrixArrays[Rk];
        for (Rk in kk.matrices3x3 = {}, this._matrices3x3) kk.matrices3x3[Rk] = this._matrices3x3[Rk];
        for (Rk in kk.matrices2x2 = {}, this._matrices2x2) kk.matrices2x2[Rk] = this._matrices2x2[Rk];
        for (Rk in kk.vectors2Arrays = {}, this._vectors2Arrays) kk.vectors2Arrays[Rk] = this._vectors2Arrays[Rk];
        for (Rk in kk.vectors3Arrays = {}, this._vectors3Arrays) kk.vectors3Arrays[Rk] = this._vectors3Arrays[Rk];
        for (Rk in kk.vectors4Arrays = {}, this._vectors4Arrays) kk.vectors4Arrays[Rk] = this._vectors4Arrays[Rk];
        for (Rk in kk.quaternionsArrays = {}, this._quaternionsArrays) kk.quaternionsArrays[Rk] = this._quaternionsArrays[Rk];
        return kk
      }
    }
    bk.SnippetUrl = "https://snippet.babylonjs.com";
    var Bk, Ik, dk = jk(43216);
    class lk extends Qk.b {
      _isShaderMaterial(kk) {
        return !!kk && "ShaderMaterial" === kk.getClassName()
      }
      constructor(kk) {
        let Rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Qk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          Tk = arguments.length > 7 ? arguments[7] : void 0;
        super(kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Rk, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Qk, this.useVertexAlpha = wk, this.color = new rk.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Rk && (this.color = Rk.color.clone(), this.alpha = Rk.alpha, this.useVertexColor = Rk.useVertexColor, this.useVertexAlpha = Rk.useVertexAlpha), this.intersectionThreshold = .1;
        const ck = {
          attributes: [Yk.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? ck.defines.push("#define VERTEXALPHA") : ck.needAlphaBlending = !1, this.useVertexColor ? (ck.defines.push("#define VERTEXCOLOR"), ck.attributes.push(Yk.i.ColorKind)) : (ck.uniforms.push("color"), this._color4 = new rk.e), Tk) this.material = Tk;
        else {
          this.e_().YB().isWebGPU && !lk.ForceGLSL && (this._shaderLanguage = 1), ck.shaderLanguage = this._shaderLanguage, ck.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([jk.e(404).then((() => jk(56263))), jk.e(407).then((() => jk(56267)))]) : await Promise.all([jk.e(394).then((() => jk(56269))), jk.e(397).then((() => jk(56275)))])
          };
          const kk = new bk("colorShader", this.e_(), "color", ck, !1);
          kk.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(kk)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(kk) {
        const Rk = this.material;
        if (Rk === kk) return;
        const jk = Rk && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(kk), jk && Rk?.dispose()
      }
      _setInternalMaterial(kk) {
        this._setMaterial(kk), this.material && (this.material.fillMode = Tk.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(kk) {}
      _bind(kk, Rk) {
        if (!this._geometry) return this;
        const jk = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Rk, jk) : this._geometry._bind(Rk, jk, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: kk,
            g: Rk,
            b: jk
          } = this.color;
          this._color4.set(kk, Rk, jk, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(kk, Rk, jk) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const rk = this.e_().YB();
        return this._unIndexed ? rk.drawArraysType(Tk.c.LineListDrawMode, kk.verticesStart, kk.verticesCount, jk) : rk.drawElementsType(Tk.c.LineListDrawMode, kk.indexStart, kk.indexCount, jk), this
      }
      dispose(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Rk) && this.material?.dispose(!1, !1, !0), super.dispose(kk)
      }
      clone(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        if (Rk && void 0 === Rk._addToSceneRootNodes) {
          const jk = Rk;
          return jk.source = this, new lk(kk, this.e_(), jk.parent, jk.source, jk.doNotCloneChildren)
        }
        return new lk(kk, this.e_(), Rk, this, jk)
      }
      createInstance(kk) {
        const Rk = new Sk(kk, this);
        if (this.pYk) {
          Rk.pYk = {};
          for (const kk in this.pYk) Rk.pYk[kk] = this.pYk[kk]
        }
        return Rk
      }
      serialize(kk) {
        super.serialize(kk), kk.color = this.color.Ojk(), kk.alpha = this.alpha
      }
      static Parse(kk, Rk) {
        const jk = new lk(kk.name, Rk);
        return jk.color = rk.d.FromArray(kk.color), jk.alpha = kk.alpha, jk
      }
    }
    lk.ForceGLSL = !1;
    class Sk extends wk.b {
      constructor(kk, Rk) {
        super(kk, Rk), this.intersectionThreshold = Rk.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let qk = !1;

    function nk() {
      qk || (qk = !0, Qk.b._LinesMeshParser = (kk, Rk) => lk.Parse(kk, Rk))
    }(Bk = lk.prototype).enableEdgesRendering ?? (Bk.enableEdgesRendering = (0, dk.m)("LinesMesh", "enableEdgesRendering")), (Ik = Sk.prototype).enableEdgesRendering ?? (Ik.enableEdgesRendering = (0, dk.m)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);