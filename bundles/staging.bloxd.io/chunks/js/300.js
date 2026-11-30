export const id = 300;
export const ids = [300];
export const modules = {
  42747: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => SC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(42752),
      KC = lC(42781),
      LC = lC(42726),
      vC = lC(42651);
    let bC = (() => {
      var CC;
      let DC, lC, AC, KC, bC, cC, hC, kC, QC, rC, yC, iC = [],
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        jC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [];
      return CC = class {
        constructor() {
          this.keysUp = (0, oC.k)(this, iC, [38]), this.keysUpward = ((0, oC.k)(this, XC), (0, oC.k)(this, RC, [33])), this.keysDown = ((0, oC.k)(this, EC), (0, oC.k)(this, xC, [40])), this.keysDownward = ((0, oC.k)(this, nC), (0, oC.k)(this, wC, [34])), this.keysLeft = ((0, oC.k)(this, uC), (0, oC.k)(this, jC, [37])), this.keysRight = ((0, oC.k)(this, SC), (0, oC.k)(this, BC, [39])), this.rotationSpeed = ((0, oC.k)(this, sC), (0, oC.k)(this, ZC, .5)), this.keysRotateLeft = ((0, oC.k)(this, UC), (0, oC.k)(this, TC, [])), this.keysRotateRight = ((0, oC.k)(this, dC), (0, oC.k)(this, MC, [])), this.keysRotateUp = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, [])), this.keysRotateDown = ((0, oC.k)(this, qC), (0, oC.k)(this, tC, [])), this._keys = ((0, oC.k)(this, FC), new Array)
        }
        attachControl(CC) {
          CC = vC.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YV(), this._engine = this._scene.eQ(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DC => {
            const lC = DC.event;
            if (!lC.metaKey)
              if (DC.type === LC.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(lC.keyCode) || -1 !== this.keysRotateLeft.indexOf(lC.keyCode) || -1 !== this.keysRotateRight.indexOf(lC.keyCode) || -1 !== this.keysRotateUp.indexOf(lC.keyCode) || -1 !== this.keysRotateDown.indexOf(lC.keyCode)) {
                  -1 === this._keys.indexOf(lC.keyCode) && this._keys.push(lC.keyCode), CC || lC.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(lC.keyCode) || -1 !== this.keysRotateLeft.indexOf(lC.keyCode) || -1 !== this.keysRotateRight.indexOf(lC.keyCode) || -1 !== this.keysRotateUp.indexOf(lC.keyCode) || -1 !== this.keysRotateDown.indexOf(lC.keyCode)) {
              const DC = this._keys.indexOf(lC.keyCode);
              DC >= 0 && this._keys.splice(DC, 1), CC || lC.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const CC = this.camera,
              DC = CC.movement.input,
              lC = DC.getEntry("keyboard", "translate"),
              oC = DC.getEntry("keyboard", "rotate"),
              aC = oC?.sensitivity ?? 1,
              AC = CC._localDirection.ZDC(0, 0, 0);
            for (let PC = 0; PC < this._keys.length; PC++) {
              const DC = this._keys[PC]; - 1 !== this.keysLeft.indexOf(DC) ? AC.x -= 1 : -1 !== this.keysUp.indexOf(DC) ? AC.z += 1 : -1 !== this.keysRight.indexOf(DC) ? AC.x += 1 : -1 !== this.keysDown.indexOf(DC) ? AC.z -= 1 : -1 !== this.keysUpward.indexOf(DC) ? AC.y += 1 : -1 !== this.keysDownward.indexOf(DC) ? AC.y -= 1 : -1 !== this.keysRotateLeft.indexOf(DC) ? oC && (CC.cameraRotation.y -= this._getLocalRotation() * aC) : -1 !== this.keysRotateRight.indexOf(DC) ? oC && (CC.cameraRotation.y += this._getLocalRotation() * aC) : -1 !== this.keysRotateUp.indexOf(DC) ? oC && (CC.cameraRotation.x -= this._getLocalRotation() * aC) : -1 !== this.keysRotateDown.indexOf(DC) && oC && (CC.cameraRotation.x += this._getLocalRotation() * aC)
            }
            if (lC && (0 !== AC.x || 0 !== AC.y || 0 !== AC.z)) {
              const DC = CC._computeLocalCameraSpeed() * (lC.sensitivity ?? 1);
              AC.normalize().scaleInPlace(DC), CC.YV().useRightHandedSystem && (AC.z *= -1), CC.getViewMatrix().invertToRef(CC._cameraTransformMatrix), PC.k.TransformNormalToRef(AC, CC._cameraTransformMatrix, CC._transformedDirection), CC.cameraDirection.addInPlace(CC._transformedDirection)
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
          const CC = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * CC
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], AC = [(0, aC.J)()], KC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], kC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], yC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysUp" in CC,
            get: CC => CC.keysUp,
            set: (CC, DC) => {
              CC.keysUp = DC
            }
          },
          metadata: PC
        }, iC, XC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysUpward" in CC,
            get: CC => CC.keysUpward,
            set: (CC, DC) => {
              CC.keysUpward = DC
            }
          },
          metadata: PC
        }, RC, EC), (0, oC.g)(null, null, AC, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysDown" in CC,
            get: CC => CC.keysDown,
            set: (CC, DC) => {
              CC.keysDown = DC
            }
          },
          metadata: PC
        }, xC, nC), (0, oC.g)(null, null, KC, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysDownward" in CC,
            get: CC => CC.keysDownward,
            set: (CC, DC) => {
              CC.keysDownward = DC
            }
          },
          metadata: PC
        }, wC, uC), (0, oC.g)(null, null, bC, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysLeft" in CC,
            get: CC => CC.keysLeft,
            set: (CC, DC) => {
              CC.keysLeft = DC
            }
          },
          metadata: PC
        }, jC, SC), (0, oC.g)(null, null, cC, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRight" in CC,
            get: CC => CC.keysRight,
            set: (CC, DC) => {
              CC.keysRight = DC
            }
          },
          metadata: PC
        }, BC, sC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: CC => "rotationSpeed" in CC,
            get: CC => CC.rotationSpeed,
            set: (CC, DC) => {
              CC.rotationSpeed = DC
            }
          },
          metadata: PC
        }, ZC, UC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRotateLeft" in CC,
            get: CC => CC.keysRotateLeft,
            set: (CC, DC) => {
              CC.keysRotateLeft = DC
            }
          },
          metadata: PC
        }, TC, dC), (0, oC.g)(null, null, QC, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRotateRight" in CC,
            get: CC => CC.keysRotateRight,
            set: (CC, DC) => {
              CC.keysRotateRight = DC
            }
          },
          metadata: PC
        }, MC, IC), (0, oC.g)(null, null, rC, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRotateUp" in CC,
            get: CC => CC.keysRotateUp,
            set: (CC, DC) => {
              CC.keysRotateUp = DC
            }
          },
          metadata: PC
        }, eC, qC), (0, oC.g)(null, null, yC, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: CC => "keysRotateDown" in CC,
            get: CC => CC.keysRotateDown,
            set: (CC, DC) => {
              CC.keysRotateDown = DC
            }
          },
          metadata: PC
        }, tC, FC), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC
    })();
    KC.b.FreeCameraKeyboardMoveInput = bC;
    var cC = lC(39174),
      hC = lC(42724);
    let kC = (() => {
      var CC;
      let DC, lC, PC = [],
        AC = [],
        KC = [],
        LC = [];
      return CC = class {
        _applyPointerRotation(CC, DC) {
          this._pointerConditions.button = this._currentActiveButton;
          const lC = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!lC || "rotate" !== lC.interaction) return;
          const oC = lC.B3 ?? lC.sensitivity ?? 1 / this.angularSensibility,
            aC = lC.I3 ?? lC.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += CC * oC, this.camera.cameraRotation.x += DC * aC
        }
        constructor() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = CC, this.buttons = (0, oC.k)(this, PC, [0, 1, 2]), this.angularSensibility = ((0, oC.k)(this, AC), (0, oC.k)(this, KC, 2e3)), this._pointerInput = (0, oC.k)(this, LC), this._previousPosition = null, this.onPointerMovedObservable = new cC.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(CC) {
          CC = vC.j.BackCompatCameraNoPreventDefault(arguments);
          const DC = this.camera.eQ(),
            lC = DC.getInputElement();
          this._pointerInput || (this._pointerInput = oC => {
            const aC = oC.event,
              PC = "touch" === aC.pointerType;
            if (!this.touchEnabled && PC) return;
            if (oC.type !== hC.c.POINTERMOVE && -1 === this.buttons.indexOf(aC.button)) return;
            const AC = aC.target;
            if (oC.type === hC.c.POINTERDOWN) {
              if (PC && -1 !== this._activePointerId || !PC && -1 !== this._currentActiveButton) return;
              this._activePointerId = aC.pointerId;
              try {
                AC?.setPointerCapture(aC.pointerId)
              } catch (KC) {} - 1 === this._currentActiveButton && (this._currentActiveButton = aC.button), this._previousPosition = {
                x: aC.clientX,
                y: aC.clientY
              }, CC || (aC.preventDefault(), lC && lC.focus()), DC.isPointerLock && this._onMouseMove && this._onMouseMove(oC.event)
            } else if (oC.type === hC.c.POINTERUP) {
              if (PC && this._activePointerId !== aC.pointerId || !PC && this._currentActiveButton !== aC.button) return;
              try {
                AC?.releasePointerCapture(aC.pointerId)
              } catch (KC) {}
              this._currentActiveButton = -1, this._previousPosition = null, CC || aC.preventDefault(), this._activePointerId = -1
            } else if (oC.type === hC.c.POINTERMOVE && (this._activePointerId === aC.pointerId || !PC))
              if (DC.isPointerLock && this._onMouseMove) this._onMouseMove(oC.event);
              else if (this._previousPosition) {
              const DC = this.camera._calculateHandednessMultiplier(),
                lC = (aC.clientX - this._previousPosition.x) * DC,
                oC = (aC.clientY - this._previousPosition.y) * DC;
              this._allowCameraRotation && this._applyPointerRotation(lC, oC), this.onPointerMovedObservable.notifyObservers({
                offsetX: lC,
                offsetY: oC
              }), this._previousPosition = {
                x: aC.clientX,
                y: aC.clientY
              }, CC || aC.preventDefault()
            }
          }), this._onMouseMove = lC => {
            if (!DC.isPointerLock) return;
            const oC = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(lC.movementX * oC, lC.movementY * oC), this._previousPosition = null, CC || lC.preventDefault()
          }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._pointerInput, hC.c.POINTERDOWN | hC.c.POINTERUP | hC.c.POINTERMOVE), lC && (this._contextMenuBind = CC => this.onContextMenu(CC), lC.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(CC) {
          CC.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const CC = this.camera.eQ().getInputElement();
              CC && CC.removeEventListener("contextmenu", this._contextMenuBind)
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
        const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: CC => "buttons" in CC,
            get: CC => CC.buttons,
            set: (CC, DC) => {
              CC.buttons = DC
            }
          },
          metadata: vC
        }, PC, AC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: CC => "angularSensibility" in CC,
            get: CC => CC.angularSensibility,
            set: (CC, DC) => {
              CC.angularSensibility = DC
            }
          },
          metadata: vC
        }, KC, LC), vC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vC
        })
      })(), CC
    })();
    KC.b.FreeCameraMouseInput = kC;
    var QC = lC(42730);
    let rC = (() => {
      var CC;
      let DC, lC, PC, AC = [],
        KC = [],
        LC = [],
        bC = [],
        kC = [],
        rC = [];
      return CC = class {
        constructor() {
          this.wheelPrecisionX = (0, oC.k)(this, AC, 3), this.wheelPrecisionY = ((0, oC.k)(this, KC), (0, oC.k)(this, LC, 3)), this.wheelPrecisionZ = ((0, oC.k)(this, bC), (0, oC.k)(this, kC, 3)), this.onChangedObservable = ((0, oC.k)(this, rC), new cC.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(CC) {
          CC = vC.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = DC => {
            if (DC.type !== hC.c.POINTERWHEEL) return;
            const lC = DC.event,
              oC = lC.deltaMode === QC.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * oC * lC.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * oC * lC.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * oC * lC.deltaZ / this._normalize, lC.preventDefault && (CC || lC.preventDefault())
          }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._wheel, hC.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelPrecisionX" in CC,
            get: CC => CC.wheelPrecisionX,
            set: (CC, DC) => {
              CC.wheelPrecisionX = DC
            }
          },
          metadata: vC
        }, AC, KC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelPrecisionY" in CC,
            get: CC => CC.wheelPrecisionY,
            set: (CC, DC) => {
              CC.wheelPrecisionY = DC
            }
          },
          metadata: vC
        }, LC, bC), (0, oC.g)(null, null, PC, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelPrecisionZ" in CC,
            get: CC => CC.wheelPrecisionZ,
            set: (CC, DC) => {
              CC.wheelPrecisionZ = DC
            }
          },
          metadata: vC
        }, kC, rC), vC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vC
        })
      })(), CC
    })();
    var yC;
    ! function(CC) {
      CC[CC.MoveRelative = 0] = "MoveRelative", CC[CC.RotateRelative = 1] = "RotateRelative", CC[CC.MoveScene = 2] = "MoveScene"
    }(yC || (yC = {}));
    let iC = (() => {
      var CC;
      let DC, lC, AC, KC, LC, vC, bC, cC, hC, kC = rC,
        QC = [];
      return CC = class extends kC {
        constructor() {
          super(...arguments), this.camera = (0, oC.k)(this, QC), this._moveRelative = PC.k.Zero(), this._rotateRelative = PC.k.Zero(), this._moveScene = PC.k.Zero(), this._wheelXAction = yC.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = yC.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(CC) {
          null === CC && this._wheelXAction !== yC.MoveRelative || (this._wheelXAction = yC.MoveRelative, this._wheelXActionCoordinate = CC)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== yC.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(CC) {
          null === CC && this._wheelYAction !== yC.MoveRelative || (this._wheelYAction = yC.MoveRelative, this._wheelYActionCoordinate = CC)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== yC.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(CC) {
          null === CC && this._wheelZAction !== yC.MoveRelative || (this._wheelZAction = yC.MoveRelative, this._wheelZActionCoordinate = CC)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== yC.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(CC) {
          null === CC && this._wheelXAction !== yC.RotateRelative || (this._wheelXAction = yC.RotateRelative, this._wheelXActionCoordinate = CC)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== yC.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(CC) {
          null === CC && this._wheelYAction !== yC.RotateRelative || (this._wheelYAction = yC.RotateRelative, this._wheelYActionCoordinate = CC)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== yC.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(CC) {
          null === CC && this._wheelZAction !== yC.RotateRelative || (this._wheelZAction = yC.RotateRelative, this._wheelZActionCoordinate = CC)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== yC.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(CC) {
          null === CC && this._wheelXAction !== yC.MoveScene || (this._wheelXAction = yC.MoveScene, this._wheelXActionCoordinate = CC)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== yC.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(CC) {
          null === CC && this._wheelYAction !== yC.MoveScene || (this._wheelYAction = yC.MoveScene, this._wheelYActionCoordinate = CC)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== yC.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(CC) {
          null === CC && this._wheelZAction !== yC.MoveScene || (this._wheelZAction = yC.MoveScene, this._wheelZActionCoordinate = CC)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== yC.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.pCC(0), this._rotateRelative.pCC(0), this._moveScene.pCC(0), this._updateCamera(), this.camera.YV().useRightHandedSystem && (this._moveRelative.z *= -1);
          const CC = PC.d.Zero();
          this.camera.getViewMatrix().invertToRef(CC);
          const DC = PC.k.Zero();
          PC.k.TransformNormalToRef(this._moveRelative, CC, DC), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(DC), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(CC, DC, lC) {
          if (0 === CC) return;
          if (null === DC || null === lC) return;
          let oC = null;
          switch (DC) {
            case yC.MoveRelative:
              oC = this._moveRelative;
              break;
            case yC.RotateRelative:
              oC = this._rotateRelative;
              break;
            case yC.MoveScene:
              oC = this._moveScene
          }
          switch (lC) {
            case 0:
              oC.set(CC, 0, 0);
              break;
            case 1:
              oC.set(0, CC, 0);
              break;
            case 2:
              oC.set(0, 0, CC)
          }
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(kC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], AC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], (0, oC.g)(CC, null, DC, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelXMoveRelative" in CC,
            set: (CC, DC) => {
              CC.wheelXMoveRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, lC, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelYMoveRelative" in CC,
            set: (CC, DC) => {
              CC.wheelYMoveRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, AC, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelZMoveRelative" in CC,
            set: (CC, DC) => {
              CC.wheelZMoveRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, KC, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelXRotateRelative" in CC,
            set: (CC, DC) => {
              CC.wheelXRotateRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, LC, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelYRotateRelative" in CC,
            set: (CC, DC) => {
              CC.wheelYRotateRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, vC, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelZRotateRelative" in CC,
            set: (CC, DC) => {
              CC.wheelZRotateRelative = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, bC, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelXMoveScene" in CC,
            set: (CC, DC) => {
              CC.wheelXMoveScene = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, cC, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelYMoveScene" in CC,
            set: (CC, DC) => {
              CC.wheelYMoveScene = DC
            }
          },
          metadata: PC
        }, null, QC), (0, oC.g)(CC, null, hC, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: CC => "wheelZMoveScene" in CC,
            set: (CC, DC) => {
              CC.wheelZMoveScene = DC
            }
          },
          metadata: PC
        }, null, QC), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC
    })();
    KC.b.FreeCameraMouseWheelInput = iC;
    let XC = (() => {
      var CC;
      let DC, lC, AC = [],
        KC = [],
        LC = [],
        bC = [];
      return CC = class {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = CC, this.touchAngularSensibility = (0, oC.k)(this, AC, 2e5), this.touchMoveSensibility = ((0, oC.k)(this, KC), (0, oC.k)(this, LC, 250)), this.singleFingerRotate = ((0, oC.k)(this, bC), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = vC.j.IsSafari()
        }
        attachControl(CC) {
          CC = vC.j.BackCompatCameraNoPreventDefault(arguments);
          let DC = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = lC => {
              const oC = lC.event,
                aC = "mouse" === oC.pointerType || this._isSafari && "undefined" === typeof oC.pointerType;
              if (this.allowMouse || !aC)
                if (lC.type === hC.c.POINTERDOWN) {
                  if (CC || oC.preventDefault(), this._pointerPressed.push(oC.pointerId), 1 !== this._pointerPressed.length) return;
                  DC = {
                    x: oC.clientX,
                    y: oC.clientY
                  }
                } else if (lC.type === hC.c.POINTERUP) {
                CC || oC.preventDefault();
                const lC = this._pointerPressed.indexOf(oC.pointerId);
                if (-1 === lC) return;
                if (this._pointerPressed.splice(lC, 1), 0 != lC) return;
                DC = null, this._offsetX = null, this._offsetY = null
              } else if (lC.type === hC.c.POINTERMOVE) {
                if (CC || oC.preventDefault(), !DC) return;
                if (0 != this._pointerPressed.indexOf(oC.pointerId)) return;
                this._offsetX = oC.clientX - DC.x, this._offsetY = -(oC.clientY - DC.y)
              }
            }), this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._pointerInput, hC.c.POINTERDOWN | hC.c.POINTERUP | hC.c.POINTERMOVE), this._onLostFocus) {
            const CC = this.camera.eQ().getInputElement();
            CC && CC.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const CC = this.camera.eQ().getInputElement();
              CC && CC.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const CC = this.camera,
            DC = CC.movement.input,
            lC = DC.getEntry("touch", "rotate"),
            oC = DC.getEntry("touch", "translate"),
            aC = CC._calculateHandednessMultiplier(),
            AC = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (lC) {
            const DC = lC.sensitivity ?? 1 / this.touchAngularSensibility;
            CC.cameraRotation.y = this._offsetX * aC * DC, AC && (CC.cameraRotation.x = -this._offsetY * aC * DC)
          }
          if (!AC && oC) {
            const DC = CC._computeLocalCameraSpeed(),
              lC = oC.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              aC = PC.g.tQ[0];
            aC.ZDC(0, 0, DC * this._offsetY * lC), PC.d.RotationYawPitchRollToRef(CC.rotation.y, CC.rotation.x, 0, CC._cameraRotationMatrix), PC.k.TransformCoordinatesToRef(aC, CC._cameraRotationMatrix, aC), CC.cameraDirection.addInPlace(aC)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: CC => "touchAngularSensibility" in CC,
            get: CC => CC.touchAngularSensibility,
            set: (CC, DC) => {
              CC.touchAngularSensibility = DC
            }
          },
          metadata: PC
        }, AC, KC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: CC => "touchMoveSensibility" in CC,
            get: CC => CC.touchMoveSensibility,
            set: (CC, DC) => {
              CC.touchMoveSensibility = DC
            }
          },
          metadata: PC
        }, LC, bC), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC
    })();
    KC.b.FreeCameraTouchInput = XC;
    var RC, EC, xC, nC = lC(42405);
    class wC extends KC.d {
      constructor(CC) {
        super(CC), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new bC), this
      }
      addMouse() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new kC(CC), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new iC, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new XC), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(RC = wC.prototype).addDeviceOrientation ?? (RC.addDeviceOrientation = (0, nC.i)("FreeCameraInputsManager", "addDeviceOrientation")), (EC = wC.prototype).addVirtualJoystick ?? (EC.addVirtualJoystick = (0, nC.i)("FreeCameraInputsManager", "addVirtualJoystick")), (xC = wC.prototype).addGamepad ?? (xC.addGamepad = (0, nC.i)("FreeCameraInputsManager", "addGamepad"));
    var uC = lC(42421),
      jC = lC(39182);
    let SC = (() => {
        var CC;
        let DC, lC, KC, LC, bC = AC.f,
          cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [],
          iC = [],
          XC = [];
        return CC = class extends bC {
          get angularSensibility() {
            const CC = this.inputs.attached.mouse;
            return CC ? CC.angularSensibility : 0
          }
          set angularSensibility(CC) {
            const DC = this.inputs.attached.mouse;
            DC && (DC.angularSensibility = CC)
          }
          get keysUp() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysUp : []
          }
          set keysUp(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysUp = CC)
          }
          get keysUpward() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysUpward : []
          }
          set keysUpward(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysUpward = CC)
          }
          get keysDown() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysDown : []
          }
          set keysDown(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysDown = CC)
          }
          get keysDownward() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysDownward : []
          }
          set keysDownward(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysDownward = CC)
          }
          get keysLeft() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysLeft : []
          }
          set keysLeft(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysLeft = CC)
          }
          get keysRight() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRight : []
          }
          set keysRight(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRight = CC)
          }
          get keysRotateLeft() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRotateLeft : []
          }
          set keysRotateLeft(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRotateLeft = CC)
          }
          get keysRotateRight() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRotateRight : []
          }
          set keysRotateRight(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRotateRight = CC)
          }
          get keysRotateUp() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRotateUp : []
          }
          set keysRotateUp(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRotateUp = CC)
          }
          get keysRotateDown() {
            const CC = this.inputs.attached.keyboard;
            return CC ? CC.keysRotateDown : []
          }
          set keysRotateDown(CC) {
            const DC = this.inputs.attached.keyboard;
            DC && (DC.keysRotateDown = CC)
          }
          constructor(CC, DC, lC) {
            var aC;
            super(CC, DC, lC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), aC = this, this.ellipsoid = (0, oC.k)(this, cC, new PC.k(.5, 1, .5)), this.ellipsoidOffset = ((0, oC.k)(this, hC), (0, oC.k)(this, kC, new PC.k(0, 0, 0))), this.checkCollisions = ((0, oC.k)(this, QC), (0, oC.k)(this, rC, !1)), this.applyGravity = ((0, oC.k)(this, yC), (0, oC.k)(this, iC, !1)), this.inputs = (0, oC.k)(this, XC), this._needMoveForGravity = !1, this._oldPosition = PC.k.Zero(), this._diffPosition = PC.k.Zero(), this._newPosition = PC.k.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(CC, DC) {
              let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              aC._newPosition.mF(DC), aC._newPosition.subtractToRef(aC._oldPosition, aC._diffPosition), aC._diffPosition.length() > uC.c.CollisionsEpsilon && (aC.position.addToRef(aC._diffPosition, aC._deferredPositionUpdate), aC._deferOnly ? aC._deferredUpdated = !0 : aC.position.mF(aC._deferredPositionUpdate), aC.Mh && lC && aC.Mh(lC))
            }, this.inputs = new wC(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(CC, DC) {
            DC = vC.j.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(DC)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new PC.k(0, 0, 0), this.cameraRotation = new PC.i(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(CC) {
            this._collisionMask = isNaN(CC) ? -1 : CC
          }
          _collideWithWorld(CC) {
            let DC;
            DC = this.parent ? PC.k.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, DC.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const lC = this.YV().collisionCoordinator;
            this._collider || (this._collider = lC.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let oC = CC;
            this.applyGravity && (oC = CC.add(this.YV().gravity)), lC.getNewPosition(this._oldPosition, oC, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = PC.k.Zero(), this._transformedDirection = PC.k.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(CC) {
            this._needMoveForGravity = CC
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.YV().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(bC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.F)()], lC = [(0, aC.F)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: CC => "ellipsoid" in CC,
              get: CC => CC.ellipsoid,
              set: (CC, DC) => {
                CC.ellipsoid = DC
              }
            },
            metadata: PC
          }, cC, hC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: CC => "ellipsoidOffset" in CC,
              get: CC => CC.ellipsoidOffset,
              set: (CC, DC) => {
                CC.ellipsoidOffset = DC
              }
            },
            metadata: PC
          }, kC, QC), (0, oC.g)(null, null, KC, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: CC => "checkCollisions" in CC,
              get: CC => CC.checkCollisions,
              set: (CC, DC) => {
                CC.checkCollisions = DC
              }
            },
            metadata: PC
          }, rC, yC), (0, oC.g)(null, null, LC, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: CC => "applyGravity" in CC,
              get: CC => CC.applyGravity,
              set: (CC, DC) => {
                CC.applyGravity = DC
              }
            },
            metadata: PC
          }, iC, XC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      BC = !1;
    BC || (BC = !0, (0, jC.f)("BABYLON.FreeCamera", SC))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);