export const id = 320;
export const ids = [320];
export const modules = {
  43839: (II, RI, sI) => {
    sI.d(RI, {
      d: () => KI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(43847),
      gI = sI(43881),
      MI = sI(43818),
      OI = sI(43721);
    let lI = (() => {
      var II;
      let RI, sI, eI, gI, lI, AI, cI, zI, JI, qI, XI, wI = [],
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        vI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [];
      return II = class {
        constructor() {
          this.keysUp = (0, WI.l)(this, wI, [38]), this.keysUpward = ((0, WI.l)(this, EI), (0, WI.l)(this, kI, [33])), this.keysDown = ((0, WI.l)(this, bI), (0, WI.l)(this, xI, [40])), this.keysDownward = ((0, WI.l)(this, SI), (0, WI.l)(this, HI, [34])), this.keysLeft = ((0, WI.l)(this, pI), (0, WI.l)(this, vI, [37])), this.keysRight = ((0, WI.l)(this, KI), (0, WI.l)(this, rI, [39])), this.rotationSpeed = ((0, WI.l)(this, dI), (0, WI.l)(this, jI, .5)), this.keysRotateLeft = ((0, WI.l)(this, nI), (0, WI.l)(this, ZI, [])), this.keysRotateRight = ((0, WI.l)(this, LI), (0, WI.l)(this, CI, [])), this.keysRotateUp = ((0, WI.l)(this, FI), (0, WI.l)(this, iI, [])), this.keysRotateDown = ((0, WI.l)(this, mI), (0, WI.l)(this, VI, [])), this._keys = ((0, WI.l)(this, DI), new Array)
        }
        attachControl(II) {
          II = OI.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rU(), this._engine = this._scene.iJ(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((RI => {
            const sI = RI.event;
            if (!sI.metaKey)
              if (RI.type === MI.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(sI.keyCode) || -1 !== this.keysDown.indexOf(sI.keyCode) || -1 !== this.keysLeft.indexOf(sI.keyCode) || -1 !== this.keysRight.indexOf(sI.keyCode) || -1 !== this.keysUpward.indexOf(sI.keyCode) || -1 !== this.keysDownward.indexOf(sI.keyCode) || -1 !== this.keysRotateLeft.indexOf(sI.keyCode) || -1 !== this.keysRotateRight.indexOf(sI.keyCode) || -1 !== this.keysRotateUp.indexOf(sI.keyCode) || -1 !== this.keysRotateDown.indexOf(sI.keyCode)) {
                  -1 === this._keys.indexOf(sI.keyCode) && this._keys.push(sI.keyCode), II || sI.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(sI.keyCode) || -1 !== this.keysDown.indexOf(sI.keyCode) || -1 !== this.keysLeft.indexOf(sI.keyCode) || -1 !== this.keysRight.indexOf(sI.keyCode) || -1 !== this.keysUpward.indexOf(sI.keyCode) || -1 !== this.keysDownward.indexOf(sI.keyCode) || -1 !== this.keysRotateLeft.indexOf(sI.keyCode) || -1 !== this.keysRotateRight.indexOf(sI.keyCode) || -1 !== this.keysRotateUp.indexOf(sI.keyCode) || -1 !== this.keysRotateDown.indexOf(sI.keyCode)) {
              const RI = this._keys.indexOf(sI.keyCode);
              RI >= 0 && this._keys.splice(RI, 1), II || sI.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const II = this.camera,
              RI = II.movement.input,
              sI = RI.getEntry("keyboard", "translate"),
              WI = RI.getEntry("keyboard", "rotate"),
              QI = WI?.sensitivity ?? 1,
              eI = II._localDirection.GsI(0, 0, 0);
            for (let TI = 0; TI < this._keys.length; TI++) {
              const RI = this._keys[TI]; - 1 !== this.keysLeft.indexOf(RI) ? eI.x -= 1 : -1 !== this.keysUp.indexOf(RI) ? eI.z += 1 : -1 !== this.keysRight.indexOf(RI) ? eI.x += 1 : -1 !== this.keysDown.indexOf(RI) ? eI.z -= 1 : -1 !== this.keysUpward.indexOf(RI) ? eI.y += 1 : -1 !== this.keysDownward.indexOf(RI) ? eI.y -= 1 : -1 !== this.keysRotateLeft.indexOf(RI) ? WI && (II.cameraRotation.y -= this._getLocalRotation() * QI) : -1 !== this.keysRotateRight.indexOf(RI) ? WI && (II.cameraRotation.y += this._getLocalRotation() * QI) : -1 !== this.keysRotateUp.indexOf(RI) ? WI && (II.cameraRotation.x -= this._getLocalRotation() * QI) : -1 !== this.keysRotateDown.indexOf(RI) && WI && (II.cameraRotation.x += this._getLocalRotation() * QI)
            }
            if (sI && (0 !== eI.x || 0 !== eI.y || 0 !== eI.z)) {
              const RI = II._computeLocalCameraSpeed() * (sI.sensitivity ?? 1);
              eI.normalize().scaleInPlace(RI), II.rU().useRightHandedSystem && (eI.z *= -1), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), TI.n.TransformNormalToRef(eI, II._cameraTransformMatrix, II._transformedDirection), II.cameraDirection.addInPlace(II._transformedDirection)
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
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], eI = [(0, QI.D)()], gI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], zI = [(0, QI.D)()], JI = [(0, QI.D)()], qI = [(0, QI.D)()], XI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUp" in II,
            get: II => II.keysUp,
            set: (II, RI) => {
              II.keysUp = RI
            }
          },
          metadata: TI
        }, wI, EI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUpward" in II,
            get: II => II.keysUpward,
            set: (II, RI) => {
              II.keysUpward = RI
            }
          },
          metadata: TI
        }, kI, bI), (0, WI.k)(null, null, eI, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDown" in II,
            get: II => II.keysDown,
            set: (II, RI) => {
              II.keysDown = RI
            }
          },
          metadata: TI
        }, xI, SI), (0, WI.k)(null, null, gI, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDownward" in II,
            get: II => II.keysDownward,
            set: (II, RI) => {
              II.keysDownward = RI
            }
          },
          metadata: TI
        }, HI, pI), (0, WI.k)(null, null, lI, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysLeft" in II,
            get: II => II.keysLeft,
            set: (II, RI) => {
              II.keysLeft = RI
            }
          },
          metadata: TI
        }, vI, KI), (0, WI.k)(null, null, AI, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRight" in II,
            get: II => II.keysRight,
            set: (II, RI) => {
              II.keysRight = RI
            }
          },
          metadata: TI
        }, rI, dI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: II => "rotationSpeed" in II,
            get: II => II.rotationSpeed,
            set: (II, RI) => {
              II.rotationSpeed = RI
            }
          },
          metadata: TI
        }, jI, nI), (0, WI.k)(null, null, zI, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateLeft" in II,
            get: II => II.keysRotateLeft,
            set: (II, RI) => {
              II.keysRotateLeft = RI
            }
          },
          metadata: TI
        }, ZI, LI), (0, WI.k)(null, null, JI, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateRight" in II,
            get: II => II.keysRotateRight,
            set: (II, RI) => {
              II.keysRotateRight = RI
            }
          },
          metadata: TI
        }, CI, FI), (0, WI.k)(null, null, qI, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateUp" in II,
            get: II => II.keysRotateUp,
            set: (II, RI) => {
              II.keysRotateUp = RI
            }
          },
          metadata: TI
        }, iI, mI), (0, WI.k)(null, null, XI, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRotateDown" in II,
            get: II => II.keysRotateDown,
            set: (II, RI) => {
              II.keysRotateDown = RI
            }
          },
          metadata: TI
        }, VI, DI), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II
    })();
    gI.b.FreeCameraKeyboardMoveInput = lI;
    var AI = sI(40266),
      cI = sI(43811);
    let zI = (() => {
      var II;
      let RI, sI, TI = [],
        eI = [],
        gI = [],
        MI = [];
      return II = class {
        _applyPointerRotation(II, RI) {
          this._pointerConditions.button = this._currentActiveButton;
          const sI = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!sI || "rotate" !== sI.interaction) return;
          const WI = sI.JII ?? sI.sensitivity ?? 1 / this.angularSensibility,
            QI = sI.qII ?? sI.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += II * WI, this.camera.cameraRotation.x += RI * QI
        }
        constructor() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = II, this.buttons = (0, WI.l)(this, TI, [0, 1, 2]), this.angularSensibility = ((0, WI.l)(this, eI), (0, WI.l)(this, gI, 2e3)), this._pointerInput = (0, WI.l)(this, MI), this._previousPosition = null, this.onPointerMovedObservable = new AI.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(II) {
          II = OI.j.BackCompatCameraNoPreventDefault(arguments);
          const RI = this.camera.iJ(),
            sI = RI.getInputElement();
          this._pointerInput || (this._pointerInput = WI => {
            const QI = WI.event,
              TI = "touch" === QI.pointerType;
            if (!this.touchEnabled && TI) return;
            if (WI.type !== cI.b.POINTERMOVE && -1 === this.buttons.indexOf(QI.button)) return;
            const eI = QI.target;
            if (WI.type === cI.b.POINTERDOWN) {
              if (TI && -1 !== this._activePointerId || !TI && -1 !== this._currentActiveButton) return;
              this._activePointerId = QI.pointerId;
              try {
                eI?.setPointerCapture(QI.pointerId)
              } catch (gI) {} - 1 === this._currentActiveButton && (this._currentActiveButton = QI.button), this._previousPosition = {
                x: QI.clientX,
                y: QI.clientY
              }, II || (QI.preventDefault(), sI && sI.focus()), RI.isPointerLock && this._onMouseMove && this._onMouseMove(WI.event)
            } else if (WI.type === cI.b.POINTERUP) {
              if (TI && this._activePointerId !== QI.pointerId || !TI && this._currentActiveButton !== QI.button) return;
              try {
                eI?.releasePointerCapture(QI.pointerId)
              } catch (gI) {}
              this._currentActiveButton = -1, this._previousPosition = null, II || QI.preventDefault(), this._activePointerId = -1
            } else if (WI.type === cI.b.POINTERMOVE && (this._activePointerId === QI.pointerId || !TI))
              if (RI.isPointerLock && this._onMouseMove) this._onMouseMove(WI.event);
              else if (this._previousPosition) {
              const RI = this.camera._calculateHandednessMultiplier(),
                sI = (QI.clientX - this._previousPosition.x) * RI,
                WI = (QI.clientY - this._previousPosition.y) * RI;
              this._allowCameraRotation && this._applyPointerRotation(sI, WI), this.onPointerMovedObservable.notifyObservers({
                offsetX: sI,
                offsetY: WI
              }), this._previousPosition = {
                x: QI.clientX,
                y: QI.clientY
              }, II || QI.preventDefault()
            }
          }), this._onMouseMove = sI => {
            if (!RI.isPointerLock) return;
            const WI = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(sI.movementX * WI, sI.movementY * WI), this._previousPosition = null, II || sI.preventDefault()
          }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._pointerInput, cI.b.POINTERDOWN | cI.b.POINTERUP | cI.b.POINTERMOVE), sI && (this._contextMenuBind = II => this.onContextMenu(II), sI.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(II) {
          II.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const II = this.camera.iJ().getInputElement();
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
        const OI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: II => "buttons" in II,
            get: II => II.buttons,
            set: (II, RI) => {
              II.buttons = RI
            }
          },
          metadata: OI
        }, TI, eI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "angularSensibility" in II,
            get: II => II.angularSensibility,
            set: (II, RI) => {
              II.angularSensibility = RI
            }
          },
          metadata: OI
        }, gI, MI), OI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OI
        })
      })(), II
    })();
    gI.b.FreeCameraMouseInput = zI;
    var JI = sI(43821);
    let qI = (() => {
      var II;
      let RI, sI, TI, eI = [],
        gI = [],
        MI = [],
        lI = [],
        zI = [],
        qI = [];
      return II = class {
        constructor() {
          this.wheelPrecisionX = (0, WI.l)(this, eI, 3), this.wheelPrecisionY = ((0, WI.l)(this, gI), (0, WI.l)(this, MI, 3)), this.wheelPrecisionZ = ((0, WI.l)(this, lI), (0, WI.l)(this, zI, 3)), this.onChangedObservable = ((0, WI.l)(this, qI), new AI.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(II) {
          II = OI.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = RI => {
            if (RI.type !== cI.b.POINTERWHEEL) return;
            const sI = RI.event,
              WI = sI.deltaMode === JI.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * WI * sI.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * WI * sI.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * WI * sI.deltaZ / this._normalize, sI.preventDefault && (II || sI.preventDefault())
          }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._wheel, cI.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const OI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionX" in II,
            get: II => II.wheelPrecisionX,
            set: (II, RI) => {
              II.wheelPrecisionX = RI
            }
          },
          metadata: OI
        }, eI, gI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionY" in II,
            get: II => II.wheelPrecisionY,
            set: (II, RI) => {
              II.wheelPrecisionY = RI
            }
          },
          metadata: OI
        }, MI, lI), (0, WI.k)(null, null, TI, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecisionZ" in II,
            get: II => II.wheelPrecisionZ,
            set: (II, RI) => {
              II.wheelPrecisionZ = RI
            }
          },
          metadata: OI
        }, zI, qI), OI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OI
        })
      })(), II
    })();
    var XI;
    ! function(II) {
      II[II.MoveRelative = 0] = "MoveRelative", II[II.RotateRelative = 1] = "RotateRelative", II[II.MoveScene = 2] = "MoveScene"
    }(XI || (XI = {}));
    let wI = (() => {
      var II;
      let RI, sI, eI, gI, MI, OI, lI, AI, cI, zI = qI,
        JI = [];
      return II = class extends zI {
        constructor() {
          super(...arguments), this.camera = (0, WI.l)(this, JI), this._moveRelative = TI.n.Zero(), this._rotateRelative = TI.n.Zero(), this._moveScene = TI.n.Zero(), this._wheelXAction = XI.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = XI.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(II) {
          null === II && this._wheelXAction !== XI.MoveRelative || (this._wheelXAction = XI.MoveRelative, this._wheelXActionCoordinate = II)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== XI.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(II) {
          null === II && this._wheelYAction !== XI.MoveRelative || (this._wheelYAction = XI.MoveRelative, this._wheelYActionCoordinate = II)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== XI.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(II) {
          null === II && this._wheelZAction !== XI.MoveRelative || (this._wheelZAction = XI.MoveRelative, this._wheelZActionCoordinate = II)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== XI.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(II) {
          null === II && this._wheelXAction !== XI.RotateRelative || (this._wheelXAction = XI.RotateRelative, this._wheelXActionCoordinate = II)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== XI.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(II) {
          null === II && this._wheelYAction !== XI.RotateRelative || (this._wheelYAction = XI.RotateRelative, this._wheelYActionCoordinate = II)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== XI.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(II) {
          null === II && this._wheelZAction !== XI.RotateRelative || (this._wheelZAction = XI.RotateRelative, this._wheelZActionCoordinate = II)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== XI.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(II) {
          null === II && this._wheelXAction !== XI.MoveScene || (this._wheelXAction = XI.MoveScene, this._wheelXActionCoordinate = II)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== XI.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(II) {
          null === II && this._wheelYAction !== XI.MoveScene || (this._wheelYAction = XI.MoveScene, this._wheelYActionCoordinate = II)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== XI.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(II) {
          null === II && this._wheelZAction !== XI.MoveScene || (this._wheelZAction = XI.MoveScene, this._wheelZActionCoordinate = II)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== XI.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.qsI(0), this._rotateRelative.qsI(0), this._moveScene.qsI(0), this._updateCamera(), this.camera.rU().useRightHandedSystem && (this._moveRelative.z *= -1);
          const II = TI.c.Zero();
          this.camera.getViewMatrix().invertToRef(II);
          const RI = TI.n.Zero();
          TI.n.TransformNormalToRef(this._moveRelative, II, RI), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(RI), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(II, RI, sI) {
          if (0 === II) return;
          if (null === RI || null === sI) return;
          let WI = null;
          switch (RI) {
            case XI.MoveRelative:
              WI = this._moveRelative;
              break;
            case XI.RotateRelative:
              WI = this._rotateRelative;
              break;
            case XI.MoveScene:
              WI = this._moveScene
          }
          switch (sI) {
            case 0:
              WI.set(II, 0, 0);
              break;
            case 1:
              WI.set(0, II, 0);
              break;
            case 2:
              WI.set(0, 0, II)
          }
        }
      }, (() => {
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(zI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], eI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], (0, WI.k)(II, null, RI, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXMoveRelative" in II,
            set: (II, RI) => {
              II.wheelXMoveRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, sI, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYMoveRelative" in II,
            set: (II, RI) => {
              II.wheelYMoveRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, eI, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZMoveRelative" in II,
            set: (II, RI) => {
              II.wheelZMoveRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, gI, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXRotateRelative" in II,
            set: (II, RI) => {
              II.wheelXRotateRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, MI, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYRotateRelative" in II,
            set: (II, RI) => {
              II.wheelYRotateRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, OI, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZRotateRelative" in II,
            set: (II, RI) => {
              II.wheelZRotateRelative = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, lI, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelXMoveScene" in II,
            set: (II, RI) => {
              II.wheelXMoveScene = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, AI, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelYMoveScene" in II,
            set: (II, RI) => {
              II.wheelYMoveScene = RI
            }
          },
          metadata: TI
        }, null, JI), (0, WI.k)(II, null, cI, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelZMoveScene" in II,
            set: (II, RI) => {
              II.wheelZMoveScene = RI
            }
          },
          metadata: TI
        }, null, JI), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II
    })();
    gI.b.FreeCameraMouseWheelInput = wI;
    let EI = (() => {
      var II;
      let RI, sI, eI = [],
        gI = [],
        MI = [],
        lI = [];
      return II = class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = II, this.touchAngularSensibility = (0, WI.l)(this, eI, 2e5), this.touchMoveSensibility = ((0, WI.l)(this, gI), (0, WI.l)(this, MI, 250)), this.singleFingerRotate = ((0, WI.l)(this, lI), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = OI.j.IsSafari()
        }
        attachControl(II) {
          II = OI.j.BackCompatCameraNoPreventDefault(arguments);
          let RI = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = sI => {
              const WI = sI.event,
                QI = "mouse" === WI.pointerType || this._isSafari && "undefined" === typeof WI.pointerType;
              if (this.allowMouse || !QI)
                if (sI.type === cI.b.POINTERDOWN) {
                  if (II || WI.preventDefault(), this._pointerPressed.push(WI.pointerId), 1 !== this._pointerPressed.length) return;
                  RI = {
                    x: WI.clientX,
                    y: WI.clientY
                  }
                } else if (sI.type === cI.b.POINTERUP) {
                II || WI.preventDefault();
                const sI = this._pointerPressed.indexOf(WI.pointerId);
                if (-1 === sI) return;
                if (this._pointerPressed.splice(sI, 1), 0 != sI) return;
                RI = null, this._offsetX = null, this._offsetY = null
              } else if (sI.type === cI.b.POINTERMOVE) {
                if (II || WI.preventDefault(), !RI) return;
                if (0 != this._pointerPressed.indexOf(WI.pointerId)) return;
                this._offsetX = WI.clientX - RI.x, this._offsetY = -(WI.clientY - RI.y)
              }
            }), this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._pointerInput, cI.b.POINTERDOWN | cI.b.POINTERUP | cI.b.POINTERMOVE), this._onLostFocus) {
            const II = this.camera.iJ().getInputElement();
            II && II.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const II = this.camera.iJ().getInputElement();
              II && II.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const II = this.camera,
            RI = II.movement.input,
            sI = RI.getEntry("touch", "rotate"),
            WI = RI.getEntry("touch", "translate"),
            QI = II._calculateHandednessMultiplier(),
            eI = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (sI) {
            const RI = sI.sensitivity ?? 1 / this.touchAngularSensibility;
            II.cameraRotation.y = this._offsetX * QI * RI, eI && (II.cameraRotation.x = -this._offsetY * QI * RI)
          }
          if (!eI && WI) {
            const RI = II._computeLocalCameraSpeed(),
              sI = WI.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              QI = TI.i.VJ[0];
            QI.GsI(0, 0, RI * this._offsetY * sI), TI.c.RotationYawPitchRollToRef(II.rotation.y, II.rotation.x, 0, II._cameraRotationMatrix), TI.n.TransformCoordinatesToRef(QI, II._cameraRotationMatrix, QI), II.cameraDirection.addInPlace(QI)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "touchAngularSensibility" in II,
            get: II => II.touchAngularSensibility,
            set: (II, RI) => {
              II.touchAngularSensibility = RI
            }
          },
          metadata: TI
        }, eI, gI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "touchMoveSensibility" in II,
            get: II => II.touchMoveSensibility,
            set: (II, RI) => {
              II.touchMoveSensibility = RI
            }
          },
          metadata: TI
        }, MI, lI), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II
    })();
    gI.b.FreeCameraTouchInput = EI;
    var kI, bI, xI, SI = sI(43516);
    class HI extends gI.c {
      constructor(II) {
        super(II), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new lI), this
      }
      addMouse() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new zI(II), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new wI, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new EI), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(kI = HI.prototype).addDeviceOrientation ?? (kI.addDeviceOrientation = (0, SI.h)("FreeCameraInputsManager", "addDeviceOrientation")), (bI = HI.prototype).addVirtualJoystick ?? (bI.addVirtualJoystick = (0, SI.h)("FreeCameraInputsManager", "addVirtualJoystick")), (xI = HI.prototype).addGamepad ?? (xI.addGamepad = (0, SI.h)("FreeCameraInputsManager", "addGamepad"));
    var pI = sI(43527),
      vI = sI(40277);
    let KI = (() => {
        var II;
        let RI, sI, gI, MI, lI = eI.c,
          AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [],
          wI = [],
          EI = [];
        return II = class extends lI {
          get angularSensibility() {
            const II = this.inputs.attached.mouse;
            return II ? II.angularSensibility : 0
          }
          set angularSensibility(II) {
            const RI = this.inputs.attached.mouse;
            RI && (RI.angularSensibility = II)
          }
          get keysUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUp : []
          }
          set keysUp(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysUp = II)
          }
          get keysUpward() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUpward : []
          }
          set keysUpward(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysUpward = II)
          }
          get keysDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDown : []
          }
          set keysDown(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysDown = II)
          }
          get keysDownward() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDownward : []
          }
          set keysDownward(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysDownward = II)
          }
          get keysLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysLeft : []
          }
          set keysLeft(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysLeft = II)
          }
          get keysRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRight : []
          }
          set keysRight(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRight = II)
          }
          get keysRotateLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateLeft : []
          }
          set keysRotateLeft(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRotateLeft = II)
          }
          get keysRotateRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateRight : []
          }
          set keysRotateRight(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRotateRight = II)
          }
          get keysRotateUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateUp : []
          }
          set keysRotateUp(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRotateUp = II)
          }
          get keysRotateDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRotateDown : []
          }
          set keysRotateDown(II) {
            const RI = this.inputs.attached.keyboard;
            RI && (RI.keysRotateDown = II)
          }
          constructor(II, RI, sI) {
            var QI;
            super(II, RI, sI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), QI = this, this.ellipsoid = (0, WI.l)(this, AI, new TI.n(.5, 1, .5)), this.ellipsoidOffset = ((0, WI.l)(this, cI), (0, WI.l)(this, zI, new TI.n(0, 0, 0))), this.checkCollisions = ((0, WI.l)(this, JI), (0, WI.l)(this, qI, !1)), this.applyGravity = ((0, WI.l)(this, XI), (0, WI.l)(this, wI, !1)), this.inputs = (0, WI.l)(this, EI), this._needMoveForGravity = !1, this._oldPosition = TI.n.Zero(), this._diffPosition = TI.n.Zero(), this._newPosition = TI.n.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(II, RI) {
              let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              QI._newPosition.VV(RI), QI._newPosition.subtractToRef(QI._oldPosition, QI._diffPosition), QI._diffPosition.length() > pI.e.CollisionsEpsilon && (QI.position.addToRef(QI._diffPosition, QI._deferredPositionUpdate), QI._deferOnly ? QI._deferredUpdated = !0 : QI.position.VV(QI._deferredPositionUpdate), QI.Cc && sI && QI.Cc(sI))
            }, this.inputs = new HI(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(II, RI) {
            RI = OI.j.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(RI)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new TI.n(0, 0, 0), this.cameraRotation = new TI.j(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(II) {
            this._collisionMask = isNaN(II) ? -1 : II
          }
          _collideWithWorld(II) {
            let RI;
            RI = this.parent ? TI.n.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, RI.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const sI = this.rU().collisionCoordinator;
            this._collider || (this._collider = sI.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let WI = II;
            this.applyGravity && (WI = II.add(this.rU().gravity)), sI.getNewPosition(this._oldPosition, WI, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = TI.n.Zero(), this._transformedDirection = TI.n.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.rU().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(lI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.z)()], sI = [(0, QI.z)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: II => "ellipsoid" in II,
              get: II => II.ellipsoid,
              set: (II, RI) => {
                II.ellipsoid = RI
              }
            },
            metadata: TI
          }, AI, cI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "ellipsoidOffset" in II,
              get: II => II.ellipsoidOffset,
              set: (II, RI) => {
                II.ellipsoidOffset = RI
              }
            },
            metadata: TI
          }, zI, JI), (0, WI.k)(null, null, gI, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: II => "checkCollisions" in II,
              get: II => II.checkCollisions,
              set: (II, RI) => {
                II.checkCollisions = RI
              }
            },
            metadata: TI
          }, qI, XI), (0, WI.k)(null, null, MI, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: II => "applyGravity" in II,
              get: II => II.applyGravity,
              set: (II, RI) => {
                II.applyGravity = RI
              }
            },
            metadata: TI
          }, wI, EI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      rI = !1;
    rI || (rI = !0, (0, vI.e)("BABYLON.FreeCamera", KI))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);