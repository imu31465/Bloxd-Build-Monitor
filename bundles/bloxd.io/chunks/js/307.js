export const id = 307;
export const ids = [307];
export const modules = {
  42970: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ur
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(42973),
      br = tr(43019),
      kr = tr(42942),
      Sr = tr(42866);
    let Rr = (() => {
      var rr;
      let Lr, tr, Cr, br, Rr, Nr, yr, qr, Br, ar, er, Zr = [],
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        fr = [],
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
        Pr = [],
        or = [];
      return rr = class {
        constructor() {
          this.keysUp = (0, pr.j)(this, Zr, [38]), this.keysUpward = ((0, pr.j)(this, vr), (0, pr.j)(this, wr, [33])), this.keysDown = ((0, pr.j)(this, xr), (0, pr.j)(this, jr, [40])), this.keysDownward = ((0, pr.j)(this, gr), (0, pr.j)(this, cr, [34])), this.keysLeft = ((0, pr.j)(this, lr), (0, pr.j)(this, fr, [37])), this.keysRight = ((0, pr.j)(this, ur), (0, pr.j)(this, Hr, [39])), this.rotationSpeed = ((0, pr.j)(this, Er), (0, pr.j)(this, Yr, .5)), this.keysRotateLeft = ((0, pr.j)(this, Fr), (0, pr.j)(this, ir, [])), this.keysRotateRight = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, [])), this.keysRotateUp = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, [])), this.keysRotateDown = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, [])), this._keys = ((0, pr.j)(this, or), new Array)
        }
        attachControl(rr) {
          rr = Sr.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.zB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lr => {
            const tr = Lr.event;
            if (!tr.metaKey)
              if (Lr.type === kr.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(tr.keyCode) || -1 !== this.keysRotateLeft.indexOf(tr.keyCode) || -1 !== this.keysRotateRight.indexOf(tr.keyCode) || -1 !== this.keysRotateUp.indexOf(tr.keyCode) || -1 !== this.keysRotateDown.indexOf(tr.keyCode)) {
                  -1 === this._keys.indexOf(tr.keyCode) && this._keys.push(tr.keyCode), rr || tr.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(tr.keyCode) || -1 !== this.keysRotateLeft.indexOf(tr.keyCode) || -1 !== this.keysRotateRight.indexOf(tr.keyCode) || -1 !== this.keysRotateUp.indexOf(tr.keyCode) || -1 !== this.keysRotateDown.indexOf(tr.keyCode)) {
              const Lr = this._keys.indexOf(tr.keyCode);
              Lr >= 0 && this._keys.splice(Lr, 1), rr || tr.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const rr = this.camera,
              Lr = rr.movement.input,
              tr = Lr.getEntry("keyboard", "translate"),
              pr = Lr.getEntry("keyboard", "rotate"),
              sr = pr?.sensitivity ?? 1,
              Cr = rr._localDirection.jtr(0, 0, 0);
            for (let Kr = 0; Kr < this._keys.length; Kr++) {
              const Lr = this._keys[Kr]; - 1 !== this.keysLeft.indexOf(Lr) ? Cr.x -= 1 : -1 !== this.keysUp.indexOf(Lr) ? Cr.z += 1 : -1 !== this.keysRight.indexOf(Lr) ? Cr.x += 1 : -1 !== this.keysDown.indexOf(Lr) ? Cr.z -= 1 : -1 !== this.keysUpward.indexOf(Lr) ? Cr.y += 1 : -1 !== this.keysDownward.indexOf(Lr) ? Cr.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Lr) ? pr && (rr.cameraRotation.y -= this._getLocalRotation() * sr) : -1 !== this.keysRotateRight.indexOf(Lr) ? pr && (rr.cameraRotation.y += this._getLocalRotation() * sr) : -1 !== this.keysRotateUp.indexOf(Lr) ? pr && (rr.cameraRotation.x -= this._getLocalRotation() * sr) : -1 !== this.keysRotateDown.indexOf(Lr) && pr && (rr.cameraRotation.x += this._getLocalRotation() * sr)
            }
            if (tr && (0 !== Cr.x || 0 !== Cr.y || 0 !== Cr.z)) {
              const Lr = rr._computeLocalCameraSpeed() * (tr.sensitivity ?? 1);
              Cr.normalize().scaleInPlace(Lr), rr.rM().useRightHandedSystem && (Cr.z *= -1), rr.getViewMatrix().invertToRef(rr._cameraTransformMatrix), Kr.r.TransformNormalToRef(Cr, rr._cameraTransformMatrix, rr._transformedDirection), rr.cameraDirection.addInPlace(rr._transformedDirection)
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
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], er = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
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
          metadata: Kr
        }, Zr, vr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysUpward" in rr,
            get: rr => rr.keysUpward,
            set: (rr, Lr) => {
              rr.keysUpward = Lr
            }
          },
          metadata: Kr
        }, wr, xr), (0, pr.h)(null, null, Cr, {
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
          metadata: Kr
        }, jr, gr), (0, pr.h)(null, null, br, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysDownward" in rr,
            get: rr => rr.keysDownward,
            set: (rr, Lr) => {
              rr.keysDownward = Lr
            }
          },
          metadata: Kr
        }, cr, lr), (0, pr.h)(null, null, Rr, {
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
          metadata: Kr
        }, fr, ur), (0, pr.h)(null, null, Nr, {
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
          metadata: Kr
        }, Hr, Er), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: rr => "rotationSpeed" in rr,
            get: rr => rr.rotationSpeed,
            set: (rr, Lr) => {
              rr.rotationSpeed = Lr
            }
          },
          metadata: Kr
        }, Yr, Fr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateLeft" in rr,
            get: rr => rr.keysRotateLeft,
            set: (rr, Lr) => {
              rr.keysRotateLeft = Lr
            }
          },
          metadata: Kr
        }, ir, nr), (0, pr.h)(null, null, Br, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateRight" in rr,
            get: rr => rr.keysRotateRight,
            set: (rr, Lr) => {
              rr.keysRotateRight = Lr
            }
          },
          metadata: Kr
        }, Dr, Tr), (0, pr.h)(null, null, ar, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateUp" in rr,
            get: rr => rr.keysRotateUp,
            set: (rr, Lr) => {
              rr.keysRotateUp = Lr
            }
          },
          metadata: Kr
        }, Jr, Wr), (0, pr.h)(null, null, er, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRotateDown" in rr,
            get: rr => rr.keysRotateDown,
            set: (rr, Lr) => {
              rr.keysRotateDown = Lr
            }
          },
          metadata: Kr
        }, Pr, or), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr
    })();
    br.d.FreeCameraKeyboardMoveInput = Rr;
    var Nr = tr(39312),
      yr = tr(42940);
    let qr = (() => {
      var rr;
      let Lr, tr, Kr = [],
        Cr = [],
        br = [],
        kr = [];
      return rr = class {
        _applyPointerRotation(rr, Lr) {
          this._pointerConditions.button = this._currentActiveButton;
          const tr = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!tr || "rotate" !== tr.interaction) return;
          const pr = tr.K4 ?? tr.sensitivity ?? 1 / this.angularSensibility,
            sr = tr.f4 ?? tr.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += rr * pr, this.camera.cameraRotation.x += Lr * sr
        }
        constructor() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = rr, this.buttons = (0, pr.j)(this, Kr, [0, 1, 2]), this.angularSensibility = ((0, pr.j)(this, Cr), (0, pr.j)(this, br, 2e3)), this._pointerInput = (0, pr.j)(this, kr), this._previousPosition = null, this.onPointerMovedObservable = new Nr.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(rr) {
          rr = Sr.j.BackCompatCameraNoPreventDefault(arguments);
          const Lr = this.camera.zB(),
            tr = Lr.getInputElement();
          this._pointerInput || (this._pointerInput = pr => {
            const sr = pr.event,
              Kr = "touch" === sr.pointerType;
            if (!this.touchEnabled && Kr) return;
            if (pr.type !== yr.e.POINTERMOVE && -1 === this.buttons.indexOf(sr.button)) return;
            const Cr = sr.target;
            if (pr.type === yr.e.POINTERDOWN) {
              if (Kr && -1 !== this._activePointerId || !Kr && -1 !== this._currentActiveButton) return;
              this._activePointerId = sr.pointerId;
              try {
                Cr?.setPointerCapture(sr.pointerId)
              } catch (br) {} - 1 === this._currentActiveButton && (this._currentActiveButton = sr.button), this._previousPosition = {
                x: sr.clientX,
                y: sr.clientY
              }, rr || (sr.preventDefault(), tr && tr.focus()), Lr.isPointerLock && this._onMouseMove && this._onMouseMove(pr.event)
            } else if (pr.type === yr.e.POINTERUP) {
              if (Kr && this._activePointerId !== sr.pointerId || !Kr && this._currentActiveButton !== sr.button) return;
              try {
                Cr?.releasePointerCapture(sr.pointerId)
              } catch (br) {}
              this._currentActiveButton = -1, this._previousPosition = null, rr || sr.preventDefault(), this._activePointerId = -1
            } else if (pr.type === yr.e.POINTERMOVE && (this._activePointerId === sr.pointerId || !Kr))
              if (Lr.isPointerLock && this._onMouseMove) this._onMouseMove(pr.event);
              else if (this._previousPosition) {
              const Lr = this.camera._calculateHandednessMultiplier(),
                tr = (sr.clientX - this._previousPosition.x) * Lr,
                pr = (sr.clientY - this._previousPosition.y) * Lr;
              this._allowCameraRotation && this._applyPointerRotation(tr, pr), this.onPointerMovedObservable.notifyObservers({
                offsetX: tr,
                offsetY: pr
              }), this._previousPosition = {
                x: sr.clientX,
                y: sr.clientY
              }, rr || sr.preventDefault()
            }
          }), this._onMouseMove = tr => {
            if (!Lr.isPointerLock) return;
            const pr = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(tr.movementX * pr, tr.movementY * pr), this._previousPosition = null, rr || tr.preventDefault()
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, yr.e.POINTERDOWN | yr.e.POINTERUP | yr.e.POINTERMOVE), tr && (this._contextMenuBind = rr => this.onContextMenu(rr), tr.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(rr) {
          rr.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const rr = this.camera.zB().getInputElement();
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
        const Sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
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
          metadata: Sr
        }, Kr, Cr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "angularSensibility" in rr,
            get: rr => rr.angularSensibility,
            set: (rr, Lr) => {
              rr.angularSensibility = Lr
            }
          },
          metadata: Sr
        }, br, kr), Sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sr
        })
      })(), rr
    })();
    br.d.FreeCameraMouseInput = qr;
    var Br = tr(42949);
    let ar = (() => {
      var rr;
      let Lr, tr, Kr, Cr = [],
        br = [],
        kr = [],
        Rr = [],
        qr = [],
        ar = [];
      return rr = class {
        constructor() {
          this.wheelPrecisionX = (0, pr.j)(this, Cr, 3), this.wheelPrecisionY = ((0, pr.j)(this, br), (0, pr.j)(this, kr, 3)), this.wheelPrecisionZ = ((0, pr.j)(this, Rr), (0, pr.j)(this, qr, 3)), this.onChangedObservable = ((0, pr.j)(this, ar), new Nr.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(rr) {
          rr = Sr.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lr => {
            if (Lr.type !== yr.e.POINTERWHEEL) return;
            const tr = Lr.event,
              pr = tr.deltaMode === Br.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * pr * tr.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * pr * tr.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * pr * tr.deltaZ / this._normalize, tr.preventDefault && (rr || tr.preventDefault())
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._wheel, yr.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionX" in rr,
            get: rr => rr.wheelPrecisionX,
            set: (rr, Lr) => {
              rr.wheelPrecisionX = Lr
            }
          },
          metadata: Sr
        }, Cr, br), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionY" in rr,
            get: rr => rr.wheelPrecisionY,
            set: (rr, Lr) => {
              rr.wheelPrecisionY = Lr
            }
          },
          metadata: Sr
        }, kr, Rr), (0, pr.h)(null, null, Kr, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecisionZ" in rr,
            get: rr => rr.wheelPrecisionZ,
            set: (rr, Lr) => {
              rr.wheelPrecisionZ = Lr
            }
          },
          metadata: Sr
        }, qr, ar), Sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sr
        })
      })(), rr
    })();
    var er;
    ! function(rr) {
      rr[rr.MoveRelative = 0] = "MoveRelative", rr[rr.RotateRelative = 1] = "RotateRelative", rr[rr.MoveScene = 2] = "MoveScene"
    }(er || (er = {}));
    let Zr = (() => {
      var rr;
      let Lr, tr, Cr, br, kr, Sr, Rr, Nr, yr, qr = ar,
        Br = [];
      return rr = class extends qr {
        constructor() {
          super(...arguments), this.camera = (0, pr.j)(this, Br), this._moveRelative = Kr.r.Zero(), this._rotateRelative = Kr.r.Zero(), this._moveScene = Kr.r.Zero(), this._wheelXAction = er.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = er.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(rr) {
          null === rr && this._wheelXAction !== er.MoveRelative || (this._wheelXAction = er.MoveRelative, this._wheelXActionCoordinate = rr)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== er.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(rr) {
          null === rr && this._wheelYAction !== er.MoveRelative || (this._wheelYAction = er.MoveRelative, this._wheelYActionCoordinate = rr)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== er.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(rr) {
          null === rr && this._wheelZAction !== er.MoveRelative || (this._wheelZAction = er.MoveRelative, this._wheelZActionCoordinate = rr)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== er.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(rr) {
          null === rr && this._wheelXAction !== er.RotateRelative || (this._wheelXAction = er.RotateRelative, this._wheelXActionCoordinate = rr)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== er.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(rr) {
          null === rr && this._wheelYAction !== er.RotateRelative || (this._wheelYAction = er.RotateRelative, this._wheelYActionCoordinate = rr)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== er.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(rr) {
          null === rr && this._wheelZAction !== er.RotateRelative || (this._wheelZAction = er.RotateRelative, this._wheelZActionCoordinate = rr)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== er.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(rr) {
          null === rr && this._wheelXAction !== er.MoveScene || (this._wheelXAction = er.MoveScene, this._wheelXActionCoordinate = rr)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== er.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(rr) {
          null === rr && this._wheelYAction !== er.MoveScene || (this._wheelYAction = er.MoveScene, this._wheelYActionCoordinate = rr)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== er.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(rr) {
          null === rr && this._wheelZAction !== er.MoveScene || (this._wheelZAction = er.MoveScene, this._wheelZActionCoordinate = rr)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== er.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.ILr(0), this._rotateRelative.ILr(0), this._moveScene.ILr(0), this._updateCamera(), this.camera.rM().useRightHandedSystem && (this._moveRelative.z *= -1);
          const rr = Kr.c.Zero();
          this.camera.getViewMatrix().invertToRef(rr);
          const Lr = Kr.r.Zero();
          Kr.r.TransformNormalToRef(this._moveRelative, rr, Lr), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Lr), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(rr, Lr, tr) {
          if (0 === rr) return;
          if (null === Lr || null === tr) return;
          let pr = null;
          switch (Lr) {
            case er.MoveRelative:
              pr = this._moveRelative;
              break;
            case er.RotateRelative:
              pr = this._rotateRelative;
              break;
            case er.MoveScene:
              pr = this._moveScene
          }
          switch (tr) {
            case 0:
              pr.set(rr, 0, 0);
              break;
            case 1:
              pr.set(0, rr, 0);
              break;
            case 2:
              pr.set(0, 0, rr)
          }
        }
      }, (() => {
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(qr[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], (0, pr.h)(rr, null, Lr, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXMoveRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelXMoveRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, tr, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYMoveRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelYMoveRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, Cr, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZMoveRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelZMoveRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, br, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXRotateRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelXRotateRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, kr, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYRotateRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelYRotateRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, Sr, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZRotateRelative" in rr,
            set: (rr, Lr) => {
              rr.wheelZRotateRelative = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, Rr, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelXMoveScene" in rr,
            set: (rr, Lr) => {
              rr.wheelXMoveScene = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, Nr, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelYMoveScene" in rr,
            set: (rr, Lr) => {
              rr.wheelYMoveScene = Lr
            }
          },
          metadata: Kr
        }, null, Br), (0, pr.h)(rr, null, yr, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelZMoveScene" in rr,
            set: (rr, Lr) => {
              rr.wheelZMoveScene = Lr
            }
          },
          metadata: Kr
        }, null, Br), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr
    })();
    br.d.FreeCameraMouseWheelInput = Zr;
    let vr = (() => {
      var rr;
      let Lr, tr, Cr = [],
        br = [],
        kr = [],
        Rr = [];
      return rr = class {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = rr, this.touchAngularSensibility = (0, pr.j)(this, Cr, 2e5), this.touchMoveSensibility = ((0, pr.j)(this, br), (0, pr.j)(this, kr, 250)), this.singleFingerRotate = ((0, pr.j)(this, Rr), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Sr.j.IsSafari()
        }
        attachControl(rr) {
          rr = Sr.j.BackCompatCameraNoPreventDefault(arguments);
          let Lr = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = tr => {
              const pr = tr.event,
                sr = "mouse" === pr.pointerType || this._isSafari && "undefined" === typeof pr.pointerType;
              if (this.allowMouse || !sr)
                if (tr.type === yr.e.POINTERDOWN) {
                  if (rr || pr.preventDefault(), this._pointerPressed.push(pr.pointerId), 1 !== this._pointerPressed.length) return;
                  Lr = {
                    x: pr.clientX,
                    y: pr.clientY
                  }
                } else if (tr.type === yr.e.POINTERUP) {
                rr || pr.preventDefault();
                const tr = this._pointerPressed.indexOf(pr.pointerId);
                if (-1 === tr) return;
                if (this._pointerPressed.splice(tr, 1), 0 != tr) return;
                Lr = null, this._offsetX = null, this._offsetY = null
              } else if (tr.type === yr.e.POINTERMOVE) {
                if (rr || pr.preventDefault(), !Lr) return;
                if (0 != this._pointerPressed.indexOf(pr.pointerId)) return;
                this._offsetX = pr.clientX - Lr.x, this._offsetY = -(pr.clientY - Lr.y)
              }
            }), this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, yr.e.POINTERDOWN | yr.e.POINTERUP | yr.e.POINTERMOVE), this._onLostFocus) {
            const rr = this.camera.zB().getInputElement();
            rr && rr.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const rr = this.camera.zB().getInputElement();
              rr && rr.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const rr = this.camera,
            Lr = rr.movement.input,
            tr = Lr.getEntry("touch", "rotate"),
            pr = Lr.getEntry("touch", "translate"),
            sr = rr._calculateHandednessMultiplier(),
            Cr = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (tr) {
            const Lr = tr.sensitivity ?? 1 / this.touchAngularSensibility;
            rr.cameraRotation.y = this._offsetX * sr * Lr, Cr && (rr.cameraRotation.x = -this._offsetY * sr * Lr)
          }
          if (!Cr && pr) {
            const Lr = rr._computeLocalCameraSpeed(),
              tr = pr.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              sr = Kr.k.ra[0];
            sr.jtr(0, 0, Lr * this._offsetY * tr), Kr.c.RotationYawPitchRollToRef(rr.rotation.y, rr.rotation.x, 0, rr._cameraRotationMatrix), Kr.r.TransformCoordinatesToRef(sr, rr._cameraRotationMatrix, sr), rr.cameraDirection.addInPlace(sr)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "touchAngularSensibility" in rr,
            get: rr => rr.touchAngularSensibility,
            set: (rr, Lr) => {
              rr.touchAngularSensibility = Lr
            }
          },
          metadata: Kr
        }, Cr, br), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "touchMoveSensibility" in rr,
            get: rr => rr.touchMoveSensibility,
            set: (rr, Lr) => {
              rr.touchMoveSensibility = Lr
            }
          },
          metadata: Kr
        }, kr, Rr), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr
    })();
    br.d.FreeCameraTouchInput = vr;
    var wr, xr, jr, gr = tr(42666);
    class cr extends br.g {
      constructor(rr) {
        super(rr), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Rr), this
      }
      addMouse() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new qr(rr), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Zr, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new vr), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(wr = cr.prototype).addDeviceOrientation ?? (wr.addDeviceOrientation = (0, gr.h)("FreeCameraInputsManager", "addDeviceOrientation")), (xr = cr.prototype).addVirtualJoystick ?? (xr.addVirtualJoystick = (0, gr.h)("FreeCameraInputsManager", "addVirtualJoystick")), (jr = cr.prototype).addGamepad ?? (jr.addGamepad = (0, gr.h)("FreeCameraInputsManager", "addGamepad"));
    var lr = tr(42680),
      fr = tr(39332);
    let ur = (() => {
        var rr;
        let Lr, tr, br, kr, Rr = Cr.e,
          Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [],
          Zr = [],
          vr = [];
        return rr = class extends Rr {
          get angularSensibility() {
            const rr = this.inputs.attached.mouse;
            return rr ? rr.angularSensibility : 0
          }
          set angularSensibility(rr) {
            const Lr = this.inputs.attached.mouse;
            Lr && (Lr.angularSensibility = rr)
          }
          get keysUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUp : []
          }
          set keysUp(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysUp = rr)
          }
          get keysUpward() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUpward : []
          }
          set keysUpward(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysUpward = rr)
          }
          get keysDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDown : []
          }
          set keysDown(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysDown = rr)
          }
          get keysDownward() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDownward : []
          }
          set keysDownward(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysDownward = rr)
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
          get keysRotateLeft() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateLeft : []
          }
          set keysRotateLeft(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysRotateLeft = rr)
          }
          get keysRotateRight() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateRight : []
          }
          set keysRotateRight(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysRotateRight = rr)
          }
          get keysRotateUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateUp : []
          }
          set keysRotateUp(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysRotateUp = rr)
          }
          get keysRotateDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRotateDown : []
          }
          set keysRotateDown(rr) {
            const Lr = this.inputs.attached.keyboard;
            Lr && (Lr.keysRotateDown = rr)
          }
          constructor(rr, Lr, tr) {
            var sr;
            super(rr, Lr, tr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), sr = this, this.ellipsoid = (0, pr.j)(this, Nr, new Kr.r(.5, 1, .5)), this.ellipsoidOffset = ((0, pr.j)(this, yr), (0, pr.j)(this, qr, new Kr.r(0, 0, 0))), this.checkCollisions = ((0, pr.j)(this, Br), (0, pr.j)(this, ar, !1)), this.applyGravity = ((0, pr.j)(this, er), (0, pr.j)(this, Zr, !1)), this.inputs = (0, pr.j)(this, vr), this._needMoveForGravity = !1, this._oldPosition = Kr.r.Zero(), this._diffPosition = Kr.r.Zero(), this._newPosition = Kr.r.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(rr, Lr) {
              let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              sr._newPosition.gJ(Lr), sr._newPosition.subtractToRef(sr._oldPosition, sr._diffPosition), sr._diffPosition.length() > lr.e.CollisionsEpsilon && (sr.position.addToRef(sr._diffPosition, sr._deferredPositionUpdate), sr._deferOnly ? sr._deferredUpdated = !0 : sr.position.gJ(sr._deferredPositionUpdate), sr.Vy && tr && sr.Vy(tr))
            }, this.inputs = new cr(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(rr, Lr) {
            Lr = Sr.j.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Lr)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Kr.r(0, 0, 0), this.cameraRotation = new Kr.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(rr) {
            this._collisionMask = isNaN(rr) ? -1 : rr
          }
          _collideWithWorld(rr) {
            let Lr;
            Lr = this.parent ? Kr.r.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Lr.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const tr = this.rM().collisionCoordinator;
            this._collider || (this._collider = tr.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let pr = rr;
            this.applyGravity && (pr = rr.add(this.rM().gravity)), tr.getNewPosition(this._oldPosition, pr, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Kr.r.Zero(), this._transformedDirection = Kr.r.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.rM().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.P)()], tr = [(0, sr.P)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: rr => "ellipsoid" in rr,
              get: rr => rr.ellipsoid,
              set: (rr, Lr) => {
                rr.ellipsoid = Lr
              }
            },
            metadata: Kr
          }, Nr, yr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "ellipsoidOffset" in rr,
              get: rr => rr.ellipsoidOffset,
              set: (rr, Lr) => {
                rr.ellipsoidOffset = Lr
              }
            },
            metadata: Kr
          }, qr, Br), (0, pr.h)(null, null, br, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: rr => "checkCollisions" in rr,
              get: rr => rr.checkCollisions,
              set: (rr, Lr) => {
                rr.checkCollisions = Lr
              }
            },
            metadata: Kr
          }, ar, er), (0, pr.h)(null, null, kr, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: rr => "applyGravity" in rr,
              get: rr => rr.applyGravity,
              set: (rr, Lr) => {
                rr.applyGravity = Lr
              }
            },
            metadata: Kr
          }, Zr, vr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Hr = !1;
    Hr || (Hr = !0, (0, fr.h)("BABYLON.FreeCamera", ur))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);