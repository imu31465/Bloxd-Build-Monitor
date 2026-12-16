export const id = 341;
export const ids = [341];
export const modules = {
  43857: (II, JI, iI) => {
    iI.d(JI, {
      c: () => CI
    });
    var pI = iI(43640),
      rI = iI(43642),
      mI = iI(43596),
      EI = iI(43861),
      gI = iI(43907),
      wI = iI(43816),
      MI = iI(43740);
    let uI = (() => {
      var II;
      let JI, iI, EI, gI, uI, xI, kI, eI, PI, DI, LI, XI = [],
        HI = [],
        qI = [],
        hI = [],
        ZI = [],
        KI = [],
        yI = [],
        cI = [],
        nI = [],
        CI = [],
        FI = [],
        NI = [],
        AI = [],
        VI = [],
        bI = [],
        WI = [],
        GI = [],
        jI = [],
        oI = [],
        fI = [],
        sI = [],
        tI = [];
      return II = class {
        constructor() {
          this.keysUp = (0, pI.i)(this, XI, [38]), this.keysUpward = ((0, pI.i)(this, HI), (0, pI.i)(this, qI, [33])), this.keysDown = ((0, pI.i)(this, hI), (0, pI.i)(this, ZI, [40])), this.keysDownward = ((0, pI.i)(this, KI), (0, pI.i)(this, yI, [34])), this.keysLeft = ((0, pI.i)(this, cI), (0, pI.i)(this, nI, [37])), this.keysRight = ((0, pI.i)(this, CI), (0, pI.i)(this, FI, [39])), this.rotationSpeed = ((0, pI.i)(this, NI), (0, pI.i)(this, AI, .5)), this.keysRotateLeft = ((0, pI.i)(this, VI), (0, pI.i)(this, bI, [])), this.keysRotateRight = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, [])), this.keysRotateUp = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, [])), this.keysRotateDown = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, [])), this._keys = ((0, pI.i)(this, tI), new Array)
        }
        attachControl(II) {
          II = MI.c.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.k_(), this._engine = this._scene.DH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JI => {
            const iI = JI.event;
            if (!iI.metaKey)
              if (JI.type === wI.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(iI.keyCode) || -1 !== this.keysRotateLeft.indexOf(iI.keyCode) || -1 !== this.keysRotateRight.indexOf(iI.keyCode) || -1 !== this.keysRotateUp.indexOf(iI.keyCode) || -1 !== this.keysRotateDown.indexOf(iI.keyCode)) {
                  -1 === this._keys.indexOf(iI.keyCode) && this._keys.push(iI.keyCode), II || iI.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(iI.keyCode) || -1 !== this.keysRotateLeft.indexOf(iI.keyCode) || -1 !== this.keysRotateRight.indexOf(iI.keyCode) || -1 !== this.keysRotateUp.indexOf(iI.keyCode) || -1 !== this.keysRotateDown.indexOf(iI.keyCode)) {
              const JI = this._keys.indexOf(iI.keyCode);
              JI >= 0 && this._keys.splice(JI, 1), II || iI.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const II = this.camera,
              JI = II.movement.input,
              iI = JI.getEntry("keyboard", "translate"),
              pI = JI.getEntry("keyboard", "rotate"),
              rI = pI?.sensitivity ?? 1,
              EI = II._localDirection.WiI(0, 0, 0);
            for (let mI = 0; mI < this._keys.length; mI++) {
              const JI = this._keys[mI]; - 1 !== this.keysLeft.indexOf(JI) ? EI.x -= 1 : -1 !== this.keysUp.indexOf(JI) ? EI.z += 1 : -1 !== this.keysRight.indexOf(JI) ? EI.x += 1 : -1 !== this.keysDown.indexOf(JI) ? EI.z -= 1 : -1 !== this.keysUpward.indexOf(JI) ? EI.y += 1 : -1 !== this.keysDownward.indexOf(JI) ? EI.y -= 1 : -1 !== this.keysRotateLeft.indexOf(JI) ? pI && (II.cameraRotation.y -= this._getLocalRotation() * rI) : -1 !== this.keysRotateRight.indexOf(JI) ? pI && (II.cameraRotation.y += this._getLocalRotation() * rI) : -1 !== this.keysRotateUp.indexOf(JI) ? pI && (II.cameraRotation.x -= this._getLocalRotation() * rI) : -1 !== this.keysRotateDown.indexOf(JI) && pI && (II.cameraRotation.x += this._getLocalRotation() * rI)
            }
            if (iI && (0 !== EI.x || 0 !== EI.y || 0 !== EI.z)) {
              const JI = II._computeLocalCameraSpeed() * (iI.sensitivity ?? 1);
              EI.normalize().scaleInPlace(JI), II.k_().useRightHandedSystem && (EI.z *= -1), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), mI.v.TransformNormalToRef(EI, II._cameraTransformMatrix, II._transformedDirection), II.cameraDirection.addInPlace(II._transformedDirection)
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
          const II = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * II
        }
      }, (() => {
        const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], eI = [(0, rI.L)()], PI = [(0, rI.L)()], DI = [(0, rI.L)()], LI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUp" in II,
            get: II => II.keysUp,
            set: (II, JI) => {
              II.keysUp = JI
            }
          },
          metadata: mI
        }, XI, HI), (0, pI.g)(null, null, iI, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUpward" in II,
            get: II => II.keysUpward,
            set: (II, JI) => {
              II.keysUpward = JI
            }
          },
          metadata: mI
        }, qI, hI), (0, pI.g)(null, null, EI, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDown" in II,
            get: II => II.keysDown,
            set: (II, JI) => {
              II.keysDown = JI
            }
          },
          metadata: mI
        }, ZI, KI), (0, pI.g)(null, null, gI, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDownward" in II,
            get: II => II.keysDownward,
            set: (II, JI) => {
              II.keysDownward = JI
            }
          },
          metadata: mI
        }, yI, cI), (0, pI.g)(null, null, uI, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysLeft" in II,
            get: II => II.keysLeft,
            set: (II, JI) => {
              II.keysLeft = JI
            }
          },
          metadata: mI
        }, nI, CI), (0, pI.g)(null, null, xI, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRight" in II,
            get: II => II.keysRight,
            set: (II, JI) => {
              II.keysRight = JI
            }
          },
          metadata: mI
        }, FI, NI), (0, pI.g)(null, null, kI, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: II => "rotationSpeed" in II,
            get: II => II.rotationSpeed,
            set: (II, JI) => {
              II.rotationSpeed = JI
            }
          },
          metadata: mI
        }, AI, VI), (0, pI.g)(null, null, eI, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateLeft" in II,
            get: II => II.keysRotateLeft,
            set: (II, JI) => {
              II.keysRotateLeft = JI
            }
          },
          metadata: mI
        }, bI, WI), (0, pI.g)(null, null, PI, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateRight" in II,
            get: II => II.keysRotateRight,
            set: (II, JI) => {
              II.keysRotateRight = JI
            }
          },
          metadata: mI
        }, GI, jI), (0, pI.g)(null, null, DI, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateUp" in II,
            get: II => II.keysRotateUp,
            set: (II, JI) => {
              II.keysRotateUp = JI
            }
          },
          metadata: mI
        }, oI, fI), (0, pI.g)(null, null, LI, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateDown" in II,
            get: II => II.keysRotateDown,
            set: (II, JI) => {
              II.keysRotateDown = JI
            }
          },
          metadata: mI
        }, sI, tI), mI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mI
        })
      })(), II
    })();
    gI.b.FreeCameraKeyboardMoveInput = uI;
    var xI = iI(43440),
      kI = iI(43813);
    let eI = (() => {
      var II;
      let JI, iI, mI = [],
        EI = [],
        gI = [],
        wI = [];
      return II = class {
        _applyPointerRotation(II, JI) {
          this._pointerConditions.button = this._currentActiveButton;
          const iI = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!iI || "rotate" !== iI.interaction) return;
          const pI = iI.fY ?? iI.sensitivity ?? 1 / this.angularSensibility,
            rI = iI.TY ?? iI.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += II * pI, this.camera.cameraRotation.x += JI * rI
        }
        constructor() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = II, this.buttons = (0, pI.i)(this, mI, [0, 1, 2]), this.angularSensibility = ((0, pI.i)(this, EI), (0, pI.i)(this, gI, 2e3)), this._pointerInput = (0, pI.i)(this, wI), this._previousPosition = null, this.onPointerMovedObservable = new xI.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(II) {
          II = MI.c.BackCompatCameraNoPreventDefault(arguments);
          const JI = this.camera.DH(),
            iI = JI.getInputElement();
          this._pointerInput || (this._pointerInput = pI => {
            const rI = pI.event,
              mI = "touch" === rI.pointerType;
            if (!this.touchEnabled && mI) return;
            if (pI.type !== kI.b.POINTERMOVE && -1 === this.buttons.indexOf(rI.button)) return;
            const EI = rI.target;
            if (pI.type === kI.b.POINTERDOWN) {
              if (mI && -1 !== this._activePointerId || !mI && -1 !== this._currentActiveButton) return;
              this._activePointerId = rI.pointerId;
              try {
                EI?.setPointerCapture(rI.pointerId)
              } catch (gI) {} - 1 === this._currentActiveButton && (this._currentActiveButton = rI.button), this._previousPosition = {
                x: rI.clientX,
                y: rI.clientY
              }, II || (rI.preventDefault(), iI && iI.focus()), JI.isPointerLock && this._onMouseMove && this._onMouseMove(pI.event)
            } else if (pI.type === kI.b.POINTERUP) {
              if (mI && this._activePointerId !== rI.pointerId || !mI && this._currentActiveButton !== rI.button) return;
              try {
                EI?.releasePointerCapture(rI.pointerId)
              } catch (gI) {}
              this._currentActiveButton = -1, this._previousPosition = null, II || rI.preventDefault(), this._activePointerId = -1
            } else if (pI.type === kI.b.POINTERMOVE && (this._activePointerId === rI.pointerId || !mI))
              if (JI.isPointerLock && this._onMouseMove) this._onMouseMove(pI.event);
              else if (this._previousPosition) {
              const JI = this.camera._calculateHandednessMultiplier(),
                iI = (rI.clientX - this._previousPosition.x) * JI,
                pI = (rI.clientY - this._previousPosition.y) * JI;
              this._allowCameraRotation && this._applyPointerRotation(iI, pI), this.onPointerMovedObservable.notifyObservers({
                offsetX: iI,
                offsetY: pI
              }), this._previousPosition = {
                x: rI.clientX,
                y: rI.clientY
              }, II || rI.preventDefault()
            }
          }), this._onMouseMove = iI => {
            if (!JI.isPointerLock) return;
            const pI = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(iI.movementX * pI, iI.movementY * pI), this._previousPosition = null, II || iI.preventDefault()
          }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), iI && (this._contextMenuBind = II => this.onContextMenu(II), iI.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(II) {
          II.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const II = this.camera.DH().getInputElement();
              II && II.removeEventListener("contextmenu", this._contextMenuBind)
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
        const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, rI.L)()], iI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: II => "buttons" in II,
            get: II => II.buttons,
            set: (II, JI) => {
              II.buttons = JI
            }
          },
          metadata: MI
        }, mI, EI), (0, pI.g)(null, null, iI, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "angularSensibility" in II,
            get: II => II.angularSensibility,
            set: (II, JI) => {
              II.angularSensibility = JI
            }
          },
          metadata: MI
        }, gI, wI), MI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: MI
        })
      })(), II
    })();
    gI.b.FreeCameraMouseInput = eI;
    var PI = iI(43822);
    let DI = (() => {
      var II;
      let JI, iI, mI, EI = [],
        gI = [],
        wI = [],
        uI = [],
        eI = [],
        DI = [];
      return II = class {
        constructor() {
          this.wheelPrecisionX = (0, pI.i)(this, EI, 3), this.wheelPrecisionY = ((0, pI.i)(this, gI), (0, pI.i)(this, wI, 3)), this.wheelPrecisionZ = ((0, pI.i)(this, uI), (0, pI.i)(this, eI, 3)), this.onChangedObservable = ((0, pI.i)(this, DI), new xI.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(II) {
          II = MI.c.BackCompatCameraNoPreventDefault(arguments), this._wheel = JI => {
            if (JI.type !== kI.b.POINTERWHEEL) return;
            const iI = JI.event,
              pI = iI.deltaMode === PI.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * pI * iI.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * pI * iI.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * pI * iI.deltaZ / this._normalize, iI.preventDefault && (II || iI.preventDefault())
          }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._wheel, kI.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, rI.L)()], iI = [(0, rI.L)()], mI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionX" in II,
            get: II => II.wheelPrecisionX,
            set: (II, JI) => {
              II.wheelPrecisionX = JI
            }
          },
          metadata: MI
        }, EI, gI), (0, pI.g)(null, null, iI, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionY" in II,
            get: II => II.wheelPrecisionY,
            set: (II, JI) => {
              II.wheelPrecisionY = JI
            }
          },
          metadata: MI
        }, wI, uI), (0, pI.g)(null, null, mI, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionZ" in II,
            get: II => II.wheelPrecisionZ,
            set: (II, JI) => {
              II.wheelPrecisionZ = JI
            }
          },
          metadata: MI
        }, eI, DI), MI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: MI
        })
      })(), II
    })();
    var LI;
    ! function(II) {
      II[II.MoveRelative = 0] = "MoveRelative", II[II.RotateRelative = 1] = "RotateRelative", II[II.MoveScene = 2] = "MoveScene"
    }(LI || (LI = {}));
    let XI = (() => {
      var II;
      let JI, iI, EI, gI, wI, MI, uI, xI, kI, eI = DI,
        PI = [];
      return II = class extends eI {
        constructor() {
          super(...arguments), this.camera = (0, pI.i)(this, PI), this._moveRelative = mI.v.Zero(), this._rotateRelative = mI.v.Zero(), this._moveScene = mI.v.Zero(), this._wheelXAction = LI.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = LI.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(II) {
          null === II && this._wheelXAction !== LI.MoveRelative || (this._wheelXAction = LI.MoveRelative, this._wheelXActionCoordinate = II)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== LI.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(II) {
          null === II && this._wheelYAction !== LI.MoveRelative || (this._wheelYAction = LI.MoveRelative, this._wheelYActionCoordinate = II)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== LI.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(II) {
          null === II && this._wheelZAction !== LI.MoveRelative || (this._wheelZAction = LI.MoveRelative, this._wheelZActionCoordinate = II)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== LI.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(II) {
          null === II && this._wheelXAction !== LI.RotateRelative || (this._wheelXAction = LI.RotateRelative, this._wheelXActionCoordinate = II)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== LI.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(II) {
          null === II && this._wheelYAction !== LI.RotateRelative || (this._wheelYAction = LI.RotateRelative, this._wheelYActionCoordinate = II)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== LI.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(II) {
          null === II && this._wheelZAction !== LI.RotateRelative || (this._wheelZAction = LI.RotateRelative, this._wheelZActionCoordinate = II)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== LI.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(II) {
          null === II && this._wheelXAction !== LI.MoveScene || (this._wheelXAction = LI.MoveScene, this._wheelXActionCoordinate = II)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== LI.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(II) {
          null === II && this._wheelYAction !== LI.MoveScene || (this._wheelYAction = LI.MoveScene, this._wheelYActionCoordinate = II)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== LI.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(II) {
          null === II && this._wheelZAction !== LI.MoveScene || (this._wheelZAction = LI.MoveScene, this._wheelZActionCoordinate = II)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== LI.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.PB(0), this._rotateRelative.PB(0), this._moveScene.PB(0), this._updateCamera(), this.camera.k_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const II = mI.e.Zero();
          this.camera.getViewMatrix().invertToRef(II);
          const JI = mI.v.Zero();
          mI.v.TransformNormalToRef(this._moveRelative, II, JI), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(JI), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(II, JI, iI) {
          if (0 === II) return;
          if (null === JI || null === iI) return;
          let pI = null;
          switch (JI) {
            case LI.MoveRelative:
              pI = this._moveRelative;
              break;
            case LI.RotateRelative:
              pI = this._rotateRelative;
              break;
            case LI.MoveScene:
              pI = this._moveScene
          }
          switch (iI) {
            case 0:
              pI.set(II, 0, 0);
              break;
            case 1:
              pI.set(0, II, 0);
              break;
            case 2:
              pI.set(0, 0, II)
          }
        }
      }, (() => {
        const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
        JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], MI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], (0, pI.g)(II, null, JI, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXMoveRelative" in II,
            set: (II, JI) => {
              II.wheelXMoveRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, iI, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYMoveRelative" in II,
            set: (II, JI) => {
              II.wheelYMoveRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, EI, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZMoveRelative" in II,
            set: (II, JI) => {
              II.wheelZMoveRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, gI, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXRotateRelative" in II,
            set: (II, JI) => {
              II.wheelXRotateRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, wI, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYRotateRelative" in II,
            set: (II, JI) => {
              II.wheelYRotateRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, MI, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZRotateRelative" in II,
            set: (II, JI) => {
              II.wheelZRotateRelative = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, uI, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXMoveScene" in II,
            set: (II, JI) => {
              II.wheelXMoveScene = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, xI, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYMoveScene" in II,
            set: (II, JI) => {
              II.wheelYMoveScene = JI
            }
          },
          metadata: mI
        }, null, PI), (0, pI.g)(II, null, kI, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZMoveScene" in II,
            set: (II, JI) => {
              II.wheelZMoveScene = JI
            }
          },
          metadata: mI
        }, null, PI), mI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mI
        })
      })(), II
    })();
    gI.b.FreeCameraMouseWheelInput = XI;
    let HI = (() => {
      var II;
      let JI, iI, EI = [],
        gI = [],
        wI = [],
        uI = [];
      return II = class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = II, this.touchAngularSensibility = (0, pI.i)(this, EI, 2e5), this.touchMoveSensibility = ((0, pI.i)(this, gI), (0, pI.i)(this, wI, 250)), this.singleFingerRotate = ((0, pI.i)(this, uI), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = MI.c.IsSafari()
        }
        attachControl(II) {
          II = MI.c.BackCompatCameraNoPreventDefault(arguments);
          let JI = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = iI => {
              const pI = iI.event,
                rI = "mouse" === pI.pointerType || this._isSafari && "undefined" === typeof pI.pointerType;
              if (this.allowMouse || !rI)
                if (iI.type === kI.b.POINTERDOWN) {
                  if (II || pI.preventDefault(), this._pointerPressed.push(pI.pointerId), 1 !== this._pointerPressed.length) return;
                  JI = {
                    x: pI.clientX,
                    y: pI.clientY
                  }
                } else if (iI.type === kI.b.POINTERUP) {
                II || pI.preventDefault();
                const iI = this._pointerPressed.indexOf(pI.pointerId);
                if (-1 === iI) return;
                if (this._pointerPressed.splice(iI, 1), 0 != iI) return;
                JI = null, this._offsetX = null, this._offsetY = null
              } else if (iI.type === kI.b.POINTERMOVE) {
                if (II || pI.preventDefault(), !JI) return;
                if (0 != this._pointerPressed.indexOf(pI.pointerId)) return;
                this._offsetX = pI.clientX - JI.x, this._offsetY = -(pI.clientY - JI.y)
              }
            }), this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), this._onLostFocus) {
            const II = this.camera.DH().getInputElement();
            II && II.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const II = this.camera.DH().getInputElement();
              II && II.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const II = this.camera,
            JI = II.movement.input,
            iI = JI.getEntry("touch", "rotate"),
            pI = JI.getEntry("touch", "translate"),
            rI = II._calculateHandednessMultiplier(),
            EI = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (iI) {
            const JI = iI.sensitivity ?? 1 / this.touchAngularSensibility;
            II.cameraRotation.y = this._offsetX * rI * JI, EI && (II.cameraRotation.x = -this._offsetY * rI * JI)
          }
          if (!EI && pI) {
            const JI = II._computeLocalCameraSpeed(),
              iI = pI.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              rI = mI.p.pC[0];
            rI.WiI(0, 0, JI * this._offsetY * iI), mI.e.RotationYawPitchRollToRef(II.rotation.y, II.rotation.x, 0, II._cameraRotationMatrix), mI.v.TransformCoordinatesToRef(rI, II._cameraRotationMatrix, rI), II.cameraDirection.addInPlace(rI)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, rI.L)()], iI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "touchAngularSensibility" in II,
            get: II => II.touchAngularSensibility,
            set: (II, JI) => {
              II.touchAngularSensibility = JI
            }
          },
          metadata: mI
        }, EI, gI), (0, pI.g)(null, null, iI, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "touchMoveSensibility" in II,
            get: II => II.touchMoveSensibility,
            set: (II, JI) => {
              II.touchMoveSensibility = JI
            }
          },
          metadata: mI
        }, wI, uI), mI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mI
        })
      })(), II
    })();
    gI.b.FreeCameraTouchInput = HI;
    var qI, hI, ZI, KI = iI(43498);
    class yI extends gI.e {
      constructor(II) {
        super(II), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new uI), this
      }
      addMouse() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new eI(II), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new XI, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new HI), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(qI = yI.prototype).addDeviceOrientation ?? (qI.addDeviceOrientation = (0, KI.g)("FreeCameraInputsManager", "addDeviceOrientation")), (hI = yI.prototype).addVirtualJoystick ?? (hI.addVirtualJoystick = (0, KI.g)("FreeCameraInputsManager", "addVirtualJoystick")), (ZI = yI.prototype).addGamepad ?? (ZI.addGamepad = (0, KI.g)("FreeCameraInputsManager", "addGamepad"));
    var cI = iI(43520),
      nI = iI(43627);
    let CI = (() => {
        var II;
        let JI, iI, gI, wI, uI = EI.e,
          xI = [],
          kI = [],
          eI = [],
          PI = [],
          DI = [],
          LI = [],
          XI = [],
          HI = [];
        return II = class extends uI {
          get angularSensibility() {
            const II = this.inputs.attached.mouse;
            return II ? II.angularSensibility : 0
          }
          set angularSensibility(II) {
            const JI = this.inputs.attached.mouse;
            JI && (JI.angularSensibility = II)
          }
          get keysUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUp : []
          }
          set keysUp(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysUp = II)
          }
          get keysUpward() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUpward : []
          }
          set keysUpward(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysUpward = II)
          }
          get keysDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDown : []
          }
          set keysDown(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysDown = II)
          }
          get keysDownward() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDownward : []
          }
          set keysDownward(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysDownward = II)
          }
          get keysLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysLeft : []
          }
          set keysLeft(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysLeft = II)
          }
          get keysRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRight : []
          }
          set keysRight(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRight = II)
          }
          get keysRotateLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateLeft : []
          }
          set keysRotateLeft(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRotateLeft = II)
          }
          get keysRotateRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateRight : []
          }
          set keysRotateRight(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRotateRight = II)
          }
          get keysRotateUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateUp : []
          }
          set keysRotateUp(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRotateUp = II)
          }
          get keysRotateDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateDown : []
          }
          set keysRotateDown(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRotateDown = II)
          }
          constructor(II, JI, iI) {
            var rI;
            super(II, JI, iI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), rI = this, this.ellipsoid = (0, pI.i)(this, xI, new mI.v(.5, 1, .5)), this.ellipsoidOffset = ((0, pI.i)(this, kI), (0, pI.i)(this, eI, new mI.v(0, 0, 0))), this.checkCollisions = ((0, pI.i)(this, PI), (0, pI.i)(this, DI, !1)), this.applyGravity = ((0, pI.i)(this, LI), (0, pI.i)(this, XI, !1)), this.inputs = (0, pI.i)(this, HI), this._needMoveForGravity = !1, this._oldPosition = mI.v.Zero(), this._diffPosition = mI.v.Zero(), this._newPosition = mI.v.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(II, JI) {
              let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              rI._newPosition.WU(JI), rI._newPosition.subtractToRef(rI._oldPosition, rI._diffPosition), rI._diffPosition.length() > cI.d.CollisionsEpsilon && (rI.position.addToRef(rI._diffPosition, rI._deferredPositionUpdate), rI._deferOnly ? rI._deferredUpdated = !0 : rI.position.WU(rI._deferredPositionUpdate), rI.VP && iI && rI.VP(iI))
            }, this.inputs = new yI(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(II, JI) {
            JI = MI.c.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JI)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new mI.v(0, 0, 0), this.cameraRotation = new mI.t(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(II) {
            this._collisionMask = isNaN(II) ? -1 : II
          }
          _collideWithWorld(II) {
            let JI;
            JI = this.parent ? mI.v.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JI.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const iI = this.k_().collisionCoordinator;
            this._collider || (this._collider = iI.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let pI = II;
            this.applyGravity && (pI = II.add(this.k_().gravity)), iI.getNewPosition(this._oldPosition, pI, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = mI.v.Zero(), this._transformedDirection = mI.v.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(II) {
            this._needMoveForGravity = II
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.k_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(uI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, rI.J)()], iI = [(0, rI.J)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: II => "ellipsoid" in II,
              get: II => II.ellipsoid,
              set: (II, JI) => {
                II.ellipsoid = JI
              }
            },
            metadata: mI
          }, xI, kI), (0, pI.g)(null, null, iI, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "ellipsoidOffset" in II,
              get: II => II.ellipsoidOffset,
              set: (II, JI) => {
                II.ellipsoidOffset = JI
              }
            },
            metadata: mI
          }, eI, PI), (0, pI.g)(null, null, gI, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: II => "checkCollisions" in II,
              get: II => II.checkCollisions,
              set: (II, JI) => {
                II.checkCollisions = JI
              }
            },
            metadata: mI
          }, DI, LI), (0, pI.g)(null, null, wI, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: II => "applyGravity" in II,
              get: II => II.applyGravity,
              set: (II, JI) => {
                II.applyGravity = JI
              }
            },
            metadata: mI
          }, XI, HI), mI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: mI
          })
        })(), II
      })(),
      FI = !1;
    FI || (FI = !0, (0, nI.g)("BABYLON.FreeCamera", CI))
  },
  44070: (II, JI, iI) => {
    iI.d(JI, {
      d: () => ZI,
      g: () => cI
    });
    var pI = iI(43672),
      rI = iI(43780),
      mI = iI(44028),
      EI = iI(44077),
      gI = iI(43930),
      wI = iI(43662),
      MI = iI(43732),
      uI = iI(43596),
      xI = iI(43991),
      kI = iI(43987),
      eI = iI(43978),
      PI = iI(43970),
      DI = iI(43995);
    const LI = {
      effect: null,
      subMesh: null
    };
    class XI extends kI.e {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(II, JI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new uI.e, this._cachedWorldViewProjectionMatrix = new uI.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = iI, this._options = {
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
          ...pI
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(II) {
        this._shaderPath = II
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
      _checkUniform(II) {
        -1 === this._options.uniforms.indexOf(II) && this._options.uniforms.push(II)
      }
      setTexture(II, JI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._textures[II] = JI, this
      }
      setInternalTexture(II, JI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._internalTextures[II] = JI, this
      }
      removeTexture(II) {
        delete this._textures[II]
      }
      setTextureArray(II, JI) {
        return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._checkUniform(II), this._textureArrays[II] = JI, this
      }
      setExternalTexture(II, JI) {
        return -1 === this._options.externalTextures.indexOf(II) && this._options.externalTextures.push(II), this._externalTextures[II] = JI, this
      }
      setFloat(II, JI) {
        return this._checkUniform(II), this._floats[II] = JI, this
      }
      setInt(II, JI) {
        return this._checkUniform(II), this._ints[II] = JI, this
      }
      setUInt(II, JI) {
        return this._checkUniform(II), this._uints[II] = JI, this
      }
      setFloats(II, JI) {
        return this._checkUniform(II), this._floatsArrays[II] = JI, this
      }
      setColor3(II, JI) {
        return this._checkUniform(II), this._colors3[II] = JI, this
      }
      setColor3Array(II, JI) {
        return this._checkUniform(II), this._colors3Arrays[II] = JI.reduce(((II, JI) => (II.push(JI.r, JI.g, JI.b), II)), []), this
      }
      setColor4(II, JI) {
        return this._checkUniform(II), this._colors4[II] = JI, this
      }
      setColor4Array(II, JI) {
        return this._checkUniform(II), this._colors4Arrays[II] = JI.reduce(((II, JI) => (II.push(JI.r, JI.g, JI.b, JI.a), II)), []), this
      }
      setVector2(II, JI) {
        return this._checkUniform(II), this._vectors2[II] = JI, this
      }
      setVector3(II, JI) {
        return this._checkUniform(II), this._vectors3[II] = JI, this
      }
      setVector4(II, JI) {
        return this._checkUniform(II), this._vectors4[II] = JI, this
      }
      setQuaternion(II, JI) {
        return this._checkUniform(II), this._quaternions[II] = JI, this
      }
      setQuaternionArray(II, JI) {
        return this._checkUniform(II), this._quaternionsArrays[II] = JI.reduce(((II, JI) => (JI.toArray(II, II.length), II)), []), this
      }
      setMatrix(II, JI) {
        return this._checkUniform(II), this._matrices[II] = JI, this
      }
      setMatrices(II, JI) {
        this._checkUniform(II);
        const iI = new Float32Array(16 * JI.length);
        for (let pI = 0; pI < JI.length; pI++) {
          JI[pI].copyToArray(iI, 16 * pI)
        }
        return this._matrixArrays[II] = iI, this
      }
      setMatrix3x3(II, JI) {
        return this._checkUniform(II), this._matrices3x3[II] = JI, this
      }
      setMatrix2x2(II, JI) {
        return this._checkUniform(II), this._matrices2x2[II] = JI, this
      }
      setArray2(II, JI) {
        return this._checkUniform(II), this._vectors2Arrays[II] = JI, this
      }
      setArray3(II, JI) {
        return this._checkUniform(II), this._vectors3Arrays[II] = JI, this
      }
      setArray4(II, JI) {
        return this._checkUniform(II), this._vectors4Arrays[II] = JI, this
      }
      setUniformBuffer(II, JI) {
        return -1 === this._options.uniformBuffers.indexOf(II) && this._options.uniformBuffers.push(II), this._uniformBuffers[II] = JI, this
      }
      setTextureSampler(II, JI) {
        return -1 === this._options.samplerObjects.indexOf(II) && this._options.samplerObjects.push(II), this._textureSamplers[II] = JI, this
      }
      setStorageBuffer(II, JI) {
        return -1 === this._options.storageBuffers.indexOf(II) && this._options.storageBuffers.push(II), this._storageBuffers[II] = JI, this
      }
      setDefine(II, JI) {
        const iI = II.trimEnd() + " ",
          pI = this.options.defines.findIndex((JI => JI === II || JI.startsWith(iI)));
        return pI >= 0 && this.options.defines.splice(pI, 1), ("boolean" !== typeof JI || JI) && this.options.defines.push(iI + JI), this
      }
      isReadyForSubMesh(II, JI, iI) {
        return this.isReady(II, iI, JI)
      }
      isReady(II, JI, iI) {
        const pI = iI && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const II = pI ? iI._drawWrapper : this._drawWrapper;
          if (II.effect && II._wasPreviouslyReady && II._wasPreviouslyUsingInstances === JI) return !0
        }
        const mI = this.k_(),
          EI = mI.DH(),
          gI = [],
          wI = [];
        let uI = null,
          kI = this._shaderPath,
          XI = this._options.uniforms,
          HI = this._options.uniformBuffers,
          qI = this._options.samplers;
        EI.getCaps().multiview && mI.activeCamera && mI.activeCamera.outputRenderTarget && mI.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, gI.push("#define MULTIVIEW"), -1 !== XI.indexOf("viewProjection") && -1 === XI.indexOf("viewProjectionR") && XI.push("viewProjectionR"));
        for (let rI = 0; rI < this._options.defines.length; rI++) {
          const II = 0 === this._options.defines[rI].indexOf("#define") ? this._options.defines[rI] : `#define ${this._options.defines[rI]}`;
          gI.push(II)
        }
        for (let rI = 0; rI < this._options.attributes.length; rI++) wI.push(this._options.attributes[rI]);
        if (II && II.isVerticesDataPresent(rI.l.ColorKind) && (-1 === wI.indexOf(rI.l.ColorKind) && wI.push(rI.l.ColorKind), gI.push("#define VERTEXCOLOR")), JI && (gI.push("#define INSTANCES"), (0, PI.wb)(wI, this._materialHelperNeedsPreviousMatrices), II?.hasThinInstances && (gI.push("#define THIN_INSTANCES"), II && II.isVerticesDataPresent(rI.l.ColorInstanceKind) && (wI.push(rI.l.ColorInstanceKind), gI.push("#define INSTANCESCOLOR")))), II && II.useBones && II.computeBonesUsingShaders && II.skeleton) {
          wI.push(rI.l.MatricesIndicesKind), wI.push(rI.l.MatricesWeightsKind), II.numBoneInfluencers > 4 && (wI.push(rI.l.MatricesIndicesExtraKind), wI.push(rI.l.MatricesWeightsExtraKind));
          const JI = II.skeleton;
          gI.push("#define NUM_BONE_INFLUENCERS " + II.numBoneInfluencers), uI = new xI.c, uI.addCPUSkinningFallback(0, II), JI.isUsingTextureForMatrices ? (gI.push("#define BONETEXTURE"), -1 === XI.indexOf("boneTextureInfo") && XI.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (gI.push("#define BonesPerMesh " + (JI.bones.length + 1)), -1 === XI.indexOf("mBones") && XI.push("mBones"))
        } else gI.push("#define NUM_BONE_INFLUENCERS 0");
        let hI = 0;
        const ZI = II ? II.morphTargetManager : null;
        if (ZI) {
          const JI = -1 !== gI.indexOf("#define UV1"),
            iI = -1 !== gI.indexOf("#define UV2"),
            pI = -1 !== gI.indexOf("#define TANGENT"),
            rI = -1 !== gI.indexOf("#define NORMAL"),
            mI = -1 !== gI.indexOf("#define VERTEXCOLOR");
          hI = (0, PI.M)(ZI, gI, wI, II, !0, rI, pI, JI, iI, mI), ZI.isUsingTextureForTargets && (-1 === XI.indexOf("morphTargetTextureIndices") && XI.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), hI > 0 && (XI = XI.slice(), XI.push("morphTargetInfluences"), XI.push("morphTargetCount"), XI.push("morphTargetTextureInfo"), XI.push("morphTargetTextureIndices"))
        } else gI.push("#define NUM_MORPH_INFLUENCERS 0");
        if (II) {
          const iI = II.bakedVertexAnimationManager;
          iI && iI.isEnabled && (gI.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === XI.indexOf("bakedVertexAnimationSettings") && XI.push("bakedVertexAnimationSettings"), -1 === XI.indexOf("bakedVertexAnimationTextureSizeInverted") && XI.push("bakedVertexAnimationTextureSizeInverted"), -1 === XI.indexOf("bakedVertexAnimationTime") && XI.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), JI && wI.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const rI in this._textures)
          if (!this._textures[rI].isReady()) return !1;
        for (const rI in this._internalTextures)
          if (!this._internalTextures[rI].isReady) return !1;
        II && this.needAlphaTestingForMesh(II) && gI.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, eI.d)(XI), (0, eI.l)(this, mI, gI)), mI.fogEnabled && II?.applyFog && mI.fogMode !== MI.h.FOGMODE_NONE && (gI.push("#define FOG"), -1 === XI.indexOf("view") && XI.push("view"), -1 === XI.indexOf("vFogInfos") && XI.push("vFogInfos"), -1 === XI.indexOf("vFogColor") && XI.push("vFogColor")), this._useLogarithmicDepth && (gI.push("#define LOGARITHMICDEPTH"), -1 === XI.indexOf("logarithmicDepthConstant") && XI.push("logarithmicDepthConstant"));
        const KI = iI ? iI.getRenderingMesh() : II;
        if (KI && this.useVertexPulling) {
          const II = KI.geometry;
          II && (this._vertexPullingMetadata = (0, DI.g)(II), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, JI) => {
            XI.push(`vp_${JI}_info`)
          }))), gI.push("#define USE_VERTEX_PULLING");
          const JI = KI.geometry?.getIndexBuffer();
          JI && !KI.isUnIndexed && (gI.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), JI.is32Bits && gI.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (XI = XI.slice(), HI = HI.slice(), qI = qI.slice(), kI = this.customShaderNameResolve(this.name, XI, HI, qI, gI, wI));
        const yI = pI ? iI._getDrawWrapper(void 0, !0) : this._drawWrapper,
          cI = yI?.effect ?? null,
          nI = yI?.defines ?? null,
          CI = gI.join("\n");
        let FI = cI;
        return nI !== CI && (FI = EI.createEffect(kI, {
          attributes: wI,
          uniformsNames: XI,
          uniformBuffersNames: HI,
          samplers: qI,
          defines: CI,
          fallbacks: uI,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: hI
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, EI), pI ? iI.setEffect(FI, CI, this._materialContext) : yI && yI.setEffect(FI, CI), this._onEffectCreatedObservable && (LI.effect = FI, LI.subMesh = iI ?? II?.gC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(LI))), yI._wasPreviouslyUsingInstances = !!JI, !!FI?.isReady() && (cI !== FI && mI.resetCachedMaterial(), yI._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(II, JI) {
        const iI = JI ?? this.getEffect();
        if (!iI) return;
        const pI = this._options.uniforms; - 1 !== pI.indexOf("world") && iI.setMatrix("world", II);
        const rI = this.k_(); - 1 !== pI.indexOf("worldView") && (II.multiplyToRef(rI.getViewMatrix(), this._cachedWorldViewMatrix), iI.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== pI.indexOf("worldViewProjection") && (II.multiplyToRef(rI.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), iI.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== pI.indexOf("view") && iI.setMatrix("view", rI.getViewMatrix())
      }
      bindForSubMesh(II, JI, iI) {
        this.bind(II, JI, iI._drawWrapperOverride?.effect, iI)
      }
      bind(II, JI, iI, pI) {
        const rI = pI && this._storeEffectOnSubMeshes,
          mI = iI ?? (rI ? pI.effect : this.getEffect());
        if (!mI) return;
        const EI = this.k_();
        this._activeEffect = mI, this.bindOnlyWorldMatrix(II, iI);
        const gI = this._options.uniformBuffers;
        let wI = !1;
        if (mI && gI && gI.length > 0 && EI.DH().supportsUniformBuffers)
          for (let uI = 0; uI < gI.length; ++uI) {
            switch (gI[uI]) {
              case "Mesh":
                JI && (JI.getMeshUniformBuffer().bindToEffect(mI, "Mesh"), JI.transferToEffect(II));
                break;
              case "Scene":
                (0, PI.r)(mI, EI.getSceneUniformBuffer()), EI.finalizeSceneUbo(), wI = !0
            }
          }
        const MI = JI && rI ? this._mustRebind(EI, mI, pI, JI.visibility) : EI.getCachedMaterial() !== this;
        if (mI && MI) {
          let II;
          for (II in wI || -1 === this._options.uniforms.indexOf("view") || mI.setMatrix("view", EI.getViewMatrix()), wI || -1 === this._options.uniforms.indexOf("projection") || mI.setMatrix("projection", EI.getProjectionMatrix()), wI || -1 === this._options.uniforms.indexOf("viewProjection") || (mI.setMatrix("viewProjection", EI.getTransformMatrix()), this._multiview && mI.setMatrix("viewProjectionR", EI._transformMatrixR)), EI.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && mI.setVector3("cameraPosition", EI.activeCamera.globalPosition), (0, PI.d)(JI, mI), (0, eI.h)(mI, this, EI), this._vertexPullingMetadata && (0, DI.e)(mI, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, PI.n)(rI ? pI.materialDefines : mI.defines, mI, EI), JI && (0, PI.h)(EI, JI, mI), this._textures) mI.setTexture(II, this._textures[II]);
          for (II in this._internalTextures) mI._bindTexture(II, this._internalTextures[II]);
          for (II in this._textureArrays) mI.setTextureArray(II, this._textureArrays[II]);
          for (II in this._ints) mI.setInt(II, this._ints[II]);
          for (II in this._uints) mI.setUInt(II, this._uints[II]);
          for (II in this._floats) mI.setFloat(II, this._floats[II]);
          for (II in this._floatsArrays) mI.setArray(II, this._floatsArrays[II]);
          for (II in this._colors3) mI.setColor3(II, this._colors3[II]);
          for (II in this._colors3Arrays) mI.setArray3(II, this._colors3Arrays[II]);
          for (II in this._colors4) {
            const JI = this._colors4[II];
            mI.setFloat4(II, JI.r, JI.g, JI.b, JI.a)
          }
          for (II in this._colors4Arrays) mI.setArray4(II, this._colors4Arrays[II]);
          for (II in this._vectors2) mI.setVector2(II, this._vectors2[II]);
          for (II in this._vectors3) mI.setVector3(II, this._vectors3[II]);
          for (II in this._vectors4) mI.setVector4(II, this._vectors4[II]);
          for (II in this._quaternions) mI.setQuaternion(II, this._quaternions[II]);
          for (II in this._matrices) mI.setMatrix(II, this._matrices[II]);
          for (II in this._matrixArrays) mI.setMatrices(II, this._matrixArrays[II]);
          for (II in this._matrices3x3) mI.setMatrix3x3(II, this._matrices3x3[II]);
          for (II in this._matrices2x2) mI.setMatrix2x2(II, this._matrices2x2[II]);
          for (II in this._vectors2Arrays) mI.setArray2(II, this._vectors2Arrays[II]);
          for (II in this._vectors3Arrays) mI.setArray3(II, this._vectors3Arrays[II]);
          for (II in this._vectors4Arrays) mI.setArray4(II, this._vectors4Arrays[II]);
          for (II in this._quaternionsArrays) mI.setArray4(II, this._quaternionsArrays[II]);
          for (II in this._uniformBuffers) {
            const JI = this._uniformBuffers[II].getBuffer();
            JI && mI.bindUniformBuffer(JI, II)
          }
          const iI = EI.DH(),
            gI = iI.setExternalTexture;
          if (gI)
            for (II in this._externalTextures) gI.call(iI, II, this._externalTextures[II]);
          const MI = iI.setTextureSampler;
          if (MI)
            for (II in this._textureSamplers) MI.call(iI, II, this._textureSamplers[II]);
          const uI = iI.setStorageBuffer;
          if (uI)
            for (II in this._storageBuffers) uI.call(iI, II, this._storageBuffers[II])
        }
        if (mI && JI && (MI || !this.isFrozen)) {
          (0, PI.q)(JI, mI), JI.morphTargetManager && JI.morphTargetManager.isUsingTextureForTargets && JI.morphTargetManager._bind(mI);
          const II = JI.bakedVertexAnimationManager;
          if (II && II.isEnabled) {
            const II = rI ? pI._drawWrapper : this._drawWrapper;
            JI.bakedVertexAnimationManager?.bind(mI, !!II._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(JI, mI, pI)
      }
      getActiveTextures() {
        const II = super.getActiveTextures();
        for (const JI in this._textures) II.push(this._textures[JI]);
        for (const JI in this._textureArrays) {
          const iI = this._textureArrays[JI];
          for (let JI = 0; JI < iI.length; JI++) II.push(iI[JI])
        }
        return II
      }
      hasTexture(II) {
        if (super.hasTexture(II)) return !0;
        for (const iI in this._textures)
          if (this._textures[iI] === II) return !0;
        const JI = II.getInternalTexture();
        for (const iI in this._internalTextures)
          if (this._internalTextures[iI] === JI) return !0;
        for (const iI in this._textureArrays) {
          const JI = this._textureArrays[iI];
          for (let iI = 0; iI < JI.length; iI++)
            if (JI[iI] === II) return !0
        }
        return !1
      }
      clone(II) {
        const JI = wI.c.Clone((() => new XI(II, this.k_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        JI.name = II, JI.id = II, "object" === typeof JI._shaderPath && (JI._shaderPath = {
          ...JI._shaderPath
        }), this._options = {
          ...this._options
        };
        const iI = Object.keys(this._options);
        for (const pI of iI) {
          const II = this._options[pI];
          Array.isArray(II) && (this._options[pI] = II.slice(0))
        }
        this.stencil.copyTo(JI.stencil);
        for (const pI in this._textures) JI.setTexture(pI, this._textures[pI]);
        for (const pI in this._internalTextures) JI.setInternalTexture(pI, this._internalTextures[pI]);
        for (const pI in this._textureArrays) JI.setTextureArray(pI, this._textureArrays[pI]);
        for (const pI in this._externalTextures) JI.setExternalTexture(pI, this._externalTextures[pI]);
        for (const pI in this._ints) JI.setInt(pI, this._ints[pI]);
        for (const pI in this._uints) JI.setUInt(pI, this._uints[pI]);
        for (const pI in this._floats) JI.setFloat(pI, this._floats[pI]);
        for (const pI in this._floatsArrays) JI.setFloats(pI, this._floatsArrays[pI]);
        for (const pI in this._colors3) JI.setColor3(pI, this._colors3[pI]);
        for (const pI in this._colors3Arrays) JI._colors3Arrays[pI] = this._colors3Arrays[pI];
        for (const pI in this._colors4) JI.setColor4(pI, this._colors4[pI]);
        for (const pI in this._colors4Arrays) JI._colors4Arrays[pI] = this._colors4Arrays[pI];
        for (const pI in this._vectors2) JI.setVector2(pI, this._vectors2[pI]);
        for (const pI in this._vectors3) JI.setVector3(pI, this._vectors3[pI]);
        for (const pI in this._vectors4) JI.setVector4(pI, this._vectors4[pI]);
        for (const pI in this._quaternions) JI.setQuaternion(pI, this._quaternions[pI]);
        for (const pI in this._quaternionsArrays) JI._quaternionsArrays[pI] = this._quaternionsArrays[pI];
        for (const pI in this._matrices) JI.setMatrix(pI, this._matrices[pI]);
        for (const pI in this._matrixArrays) JI._matrixArrays[pI] = this._matrixArrays[pI].slice();
        for (const pI in this._matrices3x3) JI.setMatrix3x3(pI, this._matrices3x3[pI]);
        for (const pI in this._matrices2x2) JI.setMatrix2x2(pI, this._matrices2x2[pI]);
        for (const pI in this._vectors2Arrays) JI.setArray2(pI, this._vectors2Arrays[pI]);
        for (const pI in this._vectors3Arrays) JI.setArray3(pI, this._vectors3Arrays[pI]);
        for (const pI in this._vectors4Arrays) JI.setArray4(pI, this._vectors4Arrays[pI]);
        for (const pI in this._uniformBuffers) JI.setUniformBuffer(pI, this._uniformBuffers[pI]);
        for (const pI in this._textureSamplers) JI.setTextureSampler(pI, this._textureSamplers[pI]);
        for (const pI in this._storageBuffers) JI.setStorageBuffer(pI, this._storageBuffers[pI]);
        return JI
      }
      dispose(II, JI, iI) {
        if (JI) {
          let II;
          for (II in this._textures) this._textures[II].dispose();
          for (II in this._internalTextures) this._internalTextures[II].dispose();
          for (II in this._textureArrays) {
            const JI = this._textureArrays[II];
            for (let II = 0; II < JI.length; II++) JI[II].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(II, JI, iI)
      }
      serialize() {
        const II = wI.c.Serialize(this);
        let JI;
        for (JI in II.customType = "BABYLON.ShaderMaterial", II.uniqueId = this.uniqueId, II.options = this._options, II.shaderPath = this._shaderPath, II.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, II.stencil = this.stencil.serialize(), II.textures = {}, this._textures) II.textures[JI] = this._textures[JI].serialize();
        for (JI in II.textureArrays = {}, this._textureArrays) {
          II.textureArrays[JI] = [];
          const iI = this._textureArrays[JI];
          for (let pI = 0; pI < iI.length; pI++) II.textureArrays[JI].push(iI[pI].serialize())
        }
        for (JI in II.ints = {}, this._ints) II.ints[JI] = this._ints[JI];
        for (JI in II.uints = {}, this._uints) II.uints[JI] = this._uints[JI];
        for (JI in II.floats = {}, this._floats) II.floats[JI] = this._floats[JI];
        for (JI in II.floatsArrays = {}, this._floatsArrays) II.floatsArrays[JI] = this._floatsArrays[JI];
        for (JI in II.colors3 = {}, this._colors3) {
          const iI = this._colors3[JI];
          II.colors3[JI] = [iI.r, iI.g, iI.b]
        }
        for (JI in II.colors3Arrays = {}, this._colors3Arrays) II.colors3Arrays[JI] = this._colors3Arrays[JI];
        for (JI in II.colors4 = {}, this._colors4) {
          const iI = this._colors4[JI];
          II.colors4[JI] = [iI.r, iI.g, iI.b, iI.a]
        }
        for (JI in II.colors4Arrays = {}, this._colors4Arrays) II.colors4Arrays[JI] = this._colors4Arrays[JI];
        for (JI in II.vectors2 = {}, this._vectors2) {
          const iI = this._vectors2[JI];
          II.vectors2[JI] = [iI.x, iI.y]
        }
        for (JI in II.vectors3 = {}, this._vectors3) {
          const iI = this._vectors3[JI];
          II.vectors3[JI] = [iI.x, iI.y, iI.z]
        }
        for (JI in II.vectors4 = {}, this._vectors4) {
          const iI = this._vectors4[JI];
          II.vectors4[JI] = [iI.x, iI.y, iI.z, iI.w]
        }
        for (JI in II.quaternions = {}, this._quaternions) II.quaternions[JI] = this._quaternions[JI].NiI();
        for (JI in II.matrices = {}, this._matrices) II.matrices[JI] = this._matrices[JI].NiI();
        for (JI in II.matrixArray = {}, this._matrixArrays) II.matrixArray[JI] = this._matrixArrays[JI];
        for (JI in II.matrices3x3 = {}, this._matrices3x3) II.matrices3x3[JI] = this._matrices3x3[JI];
        for (JI in II.matrices2x2 = {}, this._matrices2x2) II.matrices2x2[JI] = this._matrices2x2[JI];
        for (JI in II.vectors2Arrays = {}, this._vectors2Arrays) II.vectors2Arrays[JI] = this._vectors2Arrays[JI];
        for (JI in II.vectors3Arrays = {}, this._vectors3Arrays) II.vectors3Arrays[JI] = this._vectors3Arrays[JI];
        for (JI in II.vectors4Arrays = {}, this._vectors4Arrays) II.vectors4Arrays[JI] = this._vectors4Arrays[JI];
        for (JI in II.quaternionsArrays = {}, this._quaternionsArrays) II.quaternionsArrays[JI] = this._quaternionsArrays[JI];
        return II
      }
    }
    XI.SnippetUrl = "https://snippet.babylonjs.com";
    var HI, qI, hI = iI(43498);
    class ZI extends mI.b {
      _isShaderMaterial(II) {
        return !!II && "ShaderMaterial" === II.getClassName()
      }
      constructor(II) {
        let JI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          mI = arguments.length > 5 ? arguments[5] : void 0,
          EI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0;
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JI, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = mI, this.useVertexAlpha = EI, this.color = new pI.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, JI && (this.color = JI.color.clone(), this.alpha = JI.alpha, this.useVertexColor = JI.useVertexColor, this.useVertexAlpha = JI.useVertexAlpha), this.intersectionThreshold = .1;
        const wI = {
          attributes: [rI.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? wI.defines.push("#define VERTEXALPHA") : wI.needAlphaBlending = !1, this.useVertexColor ? (wI.defines.push("#define VERTEXCOLOR"), wI.attributes.push(rI.l.ColorKind)) : (wI.uniforms.push("color"), this._color4 = new pI.e), gI) this.material = gI;
        else {
          this.k_().DH().isWebGPU && !ZI.ForceGLSL && (this._shaderLanguage = 1), wI.shaderLanguage = this._shaderLanguage, wI.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([iI.e(404).then((() => iI(57114))), iI.e(407).then((() => iI(57116)))]) : await Promise.all([iI.e(394).then((() => iI(57120))), iI.e(397).then((() => iI(57128)))])
          };
          const II = new XI("colorShader", this.k_(), "color", wI, !1);
          II.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(II)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(II) {
        const JI = this.material;
        if (JI === II) return;
        const iI = JI && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(II), iI && JI?.dispose()
      }
      _setInternalMaterial(II) {
        this._setMaterial(II), this.material && (this.material.fillMode = gI.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(II) {}
      _bind(II, JI) {
        if (!this._geometry) return this;
        const iI = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JI, iI) : this._geometry._bind(JI, iI, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: II,
            g: JI,
            b: iI
          } = this.color;
          this._color4.set(II, JI, iI, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(II, JI, iI) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const pI = this.k_().DH();
        return this._unIndexed ? pI.drawArraysType(gI.c.LineListDrawMode, II.verticesStart, II.verticesCount, iI) : pI.drawElementsType(gI.c.LineListDrawMode, II.indexStart, II.indexCount, iI), this
      }
      dispose(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JI) && this.material?.dispose(!1, !1, !0), super.dispose(II)
      }
      clone(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        if (JI && void 0 === JI._addToSceneRootNodes) {
          const iI = JI;
          return iI.source = this, new ZI(II, this.k_(), iI.parent, iI.source, iI.doNotCloneChildren)
        }
        return new ZI(II, this.k_(), JI, this, iI)
      }
      createInstance(II) {
        const JI = new KI(II, this);
        if (this.rrI) {
          JI.rrI = {};
          for (const II in this.rrI) JI.rrI[II] = this.rrI[II]
        }
        return JI
      }
      serialize(II) {
        super.serialize(II), II.color = this.color.NiI(), II.alpha = this.alpha
      }
      static Parse(II, JI) {
        const iI = new ZI(II.name, JI);
        return iI.color = pI.b.FromArray(II.color), iI.alpha = II.alpha, iI
      }
    }
    ZI.ForceGLSL = !1;
    class KI extends EI.c {
      constructor(II, JI) {
        super(II, JI), this.intersectionThreshold = JI.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let yI = !1;

    function cI() {
      yI || (yI = !0, mI.b._LinesMeshParser = (II, JI) => ZI.Parse(II, JI))
    }(HI = ZI.prototype).enableEdgesRendering ?? (HI.enableEdgesRendering = (0, hI.g)("LinesMesh", "enableEdgesRendering")), (qI = KI.prototype).enableEdgesRendering ?? (qI.enableEdgesRendering = (0, hI.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);