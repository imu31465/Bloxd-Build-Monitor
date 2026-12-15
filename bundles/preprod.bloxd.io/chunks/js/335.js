export const id = 335;
export const ids = [335];
export const modules = {
  43510: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => CD
    });
    var kD = FD(43307),
      sD = FD(43310),
      UD = FD(43276),
      xD = FD(43516),
      dD = FD(43548),
      uD = FD(43470),
      pD = FD(43397);
    let zD = (() => {
      var DD;
      let JD, FD, xD, dD, zD, jD, tD, eD, yD, hD, rD, GD = [],
        BD = [],
        LD = [],
        SD = [],
        fD = [],
        nD = [],
        qD = [],
        ID = [],
        cD = [],
        CD = [],
        ZD = [],
        VD = [],
        bD = [],
        TD = [],
        iD = [],
        mD = [],
        KD = [],
        ED = [],
        YD = [],
        MD = [],
        ND = [],
        aD = [];
      return DD = class {
        constructor() {
          this.keysUp = (0, kD.l)(this, GD, [38]), this.keysUpward = ((0, kD.l)(this, BD), (0, kD.l)(this, LD, [33])), this.keysDown = ((0, kD.l)(this, SD), (0, kD.l)(this, fD, [40])), this.keysDownward = ((0, kD.l)(this, nD), (0, kD.l)(this, qD, [34])), this.keysLeft = ((0, kD.l)(this, ID), (0, kD.l)(this, cD, [37])), this.keysRight = ((0, kD.l)(this, CD), (0, kD.l)(this, ZD, [39])), this.rotationSpeed = ((0, kD.l)(this, VD), (0, kD.l)(this, bD, .5)), this.keysRotateLeft = ((0, kD.l)(this, TD), (0, kD.l)(this, iD, [])), this.keysRotateRight = ((0, kD.l)(this, mD), (0, kD.l)(this, KD, [])), this.keysRotateUp = ((0, kD.l)(this, ED), (0, kD.l)(this, YD, [])), this.keysRotateDown = ((0, kD.l)(this, MD), (0, kD.l)(this, ND, [])), this._keys = ((0, kD.l)(this, aD), new Array)
        }
        attachControl(DD) {
          DD = pD.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pW(), this._engine = this._scene.vG(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JD => {
            const FD = JD.event;
            if (!FD.metaKey)
              if (JD.type === uD.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(FD.keyCode) || -1 !== this.keysDown.indexOf(FD.keyCode) || -1 !== this.keysLeft.indexOf(FD.keyCode) || -1 !== this.keysRight.indexOf(FD.keyCode) || -1 !== this.keysUpward.indexOf(FD.keyCode) || -1 !== this.keysDownward.indexOf(FD.keyCode) || -1 !== this.keysRotateLeft.indexOf(FD.keyCode) || -1 !== this.keysRotateRight.indexOf(FD.keyCode) || -1 !== this.keysRotateUp.indexOf(FD.keyCode) || -1 !== this.keysRotateDown.indexOf(FD.keyCode)) {
                  -1 === this._keys.indexOf(FD.keyCode) && this._keys.push(FD.keyCode), DD || FD.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(FD.keyCode) || -1 !== this.keysDown.indexOf(FD.keyCode) || -1 !== this.keysLeft.indexOf(FD.keyCode) || -1 !== this.keysRight.indexOf(FD.keyCode) || -1 !== this.keysUpward.indexOf(FD.keyCode) || -1 !== this.keysDownward.indexOf(FD.keyCode) || -1 !== this.keysRotateLeft.indexOf(FD.keyCode) || -1 !== this.keysRotateRight.indexOf(FD.keyCode) || -1 !== this.keysRotateUp.indexOf(FD.keyCode) || -1 !== this.keysRotateDown.indexOf(FD.keyCode)) {
              const JD = this._keys.indexOf(FD.keyCode);
              JD >= 0 && this._keys.splice(JD, 1), DD || FD.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const DD = this.camera,
              JD = DD.movement.input,
              FD = JD.getEntry("keyboard", "translate"),
              kD = JD.getEntry("keyboard", "rotate"),
              sD = kD?.sensitivity ?? 1,
              xD = DD._localDirection.LFD(0, 0, 0);
            for (let UD = 0; UD < this._keys.length; UD++) {
              const JD = this._keys[UD]; - 1 !== this.keysLeft.indexOf(JD) ? xD.x -= 1 : -1 !== this.keysUp.indexOf(JD) ? xD.z += 1 : -1 !== this.keysRight.indexOf(JD) ? xD.x += 1 : -1 !== this.keysDown.indexOf(JD) ? xD.z -= 1 : -1 !== this.keysUpward.indexOf(JD) ? xD.y += 1 : -1 !== this.keysDownward.indexOf(JD) ? xD.y -= 1 : -1 !== this.keysRotateLeft.indexOf(JD) ? kD && (DD.cameraRotation.y -= this._getLocalRotation() * sD) : -1 !== this.keysRotateRight.indexOf(JD) ? kD && (DD.cameraRotation.y += this._getLocalRotation() * sD) : -1 !== this.keysRotateUp.indexOf(JD) ? kD && (DD.cameraRotation.x -= this._getLocalRotation() * sD) : -1 !== this.keysRotateDown.indexOf(JD) && kD && (DD.cameraRotation.x += this._getLocalRotation() * sD)
            }
            if (FD && (0 !== xD.x || 0 !== xD.y || 0 !== xD.z)) {
              const JD = DD._computeLocalCameraSpeed() * (FD.sensitivity ?? 1);
              xD.normalize().scaleInPlace(JD), DD.pW().useRightHandedSystem && (xD.z *= -1), DD.getViewMatrix().invertToRef(DD._cameraTransformMatrix), UD.l.TransformNormalToRef(xD, DD._cameraTransformMatrix, DD._transformedDirection), DD.cameraDirection.addInPlace(DD._transformedDirection)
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
          const DD = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * DD
        }
      }, (() => {
        const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, sD.I)()], FD = [(0, sD.I)()], xD = [(0, sD.I)()], dD = [(0, sD.I)()], zD = [(0, sD.I)()], jD = [(0, sD.I)()], tD = [(0, sD.I)()], eD = [(0, sD.I)()], yD = [(0, sD.I)()], hD = [(0, sD.I)()], rD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysUp" in DD,
            get: DD => DD.keysUp,
            set: (DD, JD) => {
              DD.keysUp = JD
            }
          },
          metadata: UD
        }, GD, BD), (0, kD.h)(null, null, FD, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysUpward" in DD,
            get: DD => DD.keysUpward,
            set: (DD, JD) => {
              DD.keysUpward = JD
            }
          },
          metadata: UD
        }, LD, SD), (0, kD.h)(null, null, xD, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysDown" in DD,
            get: DD => DD.keysDown,
            set: (DD, JD) => {
              DD.keysDown = JD
            }
          },
          metadata: UD
        }, fD, nD), (0, kD.h)(null, null, dD, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysDownward" in DD,
            get: DD => DD.keysDownward,
            set: (DD, JD) => {
              DD.keysDownward = JD
            }
          },
          metadata: UD
        }, qD, ID), (0, kD.h)(null, null, zD, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysLeft" in DD,
            get: DD => DD.keysLeft,
            set: (DD, JD) => {
              DD.keysLeft = JD
            }
          },
          metadata: UD
        }, cD, CD), (0, kD.h)(null, null, jD, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRight" in DD,
            get: DD => DD.keysRight,
            set: (DD, JD) => {
              DD.keysRight = JD
            }
          },
          metadata: UD
        }, ZD, VD), (0, kD.h)(null, null, tD, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: DD => "rotationSpeed" in DD,
            get: DD => DD.rotationSpeed,
            set: (DD, JD) => {
              DD.rotationSpeed = JD
            }
          },
          metadata: UD
        }, bD, TD), (0, kD.h)(null, null, eD, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRotateLeft" in DD,
            get: DD => DD.keysRotateLeft,
            set: (DD, JD) => {
              DD.keysRotateLeft = JD
            }
          },
          metadata: UD
        }, iD, mD), (0, kD.h)(null, null, yD, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRotateRight" in DD,
            get: DD => DD.keysRotateRight,
            set: (DD, JD) => {
              DD.keysRotateRight = JD
            }
          },
          metadata: UD
        }, KD, ED), (0, kD.h)(null, null, hD, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRotateUp" in DD,
            get: DD => DD.keysRotateUp,
            set: (DD, JD) => {
              DD.keysRotateUp = JD
            }
          },
          metadata: UD
        }, YD, MD), (0, kD.h)(null, null, rD, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRotateDown" in DD,
            get: DD => DD.keysRotateDown,
            set: (DD, JD) => {
              DD.keysRotateDown = JD
            }
          },
          metadata: UD
        }, ND, aD), UD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: UD
        })
      })(), DD
    })();
    dD.e.FreeCameraKeyboardMoveInput = zD;
    var jD = FD(43112),
      tD = FD(43467);
    let eD = (() => {
      var DD;
      let JD, FD, UD = [],
        xD = [],
        dD = [],
        uD = [];
      return DD = class {
        _applyPointerRotation(DD, JD) {
          this._pointerConditions.button = this._currentActiveButton;
          const FD = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!FD || "rotate" !== FD.interaction) return;
          const kD = FD.lN ?? FD.sensitivity ?? 1 / this.angularSensibility,
            sD = FD.JR ?? FD.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += DD * kD, this.camera.cameraRotation.x += JD * sD
        }
        constructor() {
          let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = DD, this.buttons = (0, kD.l)(this, UD, [0, 1, 2]), this.angularSensibility = ((0, kD.l)(this, xD), (0, kD.l)(this, dD, 2e3)), this._pointerInput = (0, kD.l)(this, uD), this._previousPosition = null, this.onPointerMovedObservable = new jD.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(DD) {
          DD = pD.g.BackCompatCameraNoPreventDefault(arguments);
          const JD = this.camera.vG(),
            FD = JD.getInputElement();
          this._pointerInput || (this._pointerInput = kD => {
            const sD = kD.event,
              UD = "touch" === sD.pointerType;
            if (!this.touchEnabled && UD) return;
            if (kD.type !== tD.d.POINTERMOVE && -1 === this.buttons.indexOf(sD.button)) return;
            const xD = sD.target;
            if (kD.type === tD.d.POINTERDOWN) {
              if (UD && -1 !== this._activePointerId || !UD && -1 !== this._currentActiveButton) return;
              this._activePointerId = sD.pointerId;
              try {
                xD?.setPointerCapture(sD.pointerId)
              } catch (dD) {} - 1 === this._currentActiveButton && (this._currentActiveButton = sD.button), this._previousPosition = {
                x: sD.clientX,
                y: sD.clientY
              }, DD || (sD.preventDefault(), FD && FD.focus()), JD.isPointerLock && this._onMouseMove && this._onMouseMove(kD.event)
            } else if (kD.type === tD.d.POINTERUP) {
              if (UD && this._activePointerId !== sD.pointerId || !UD && this._currentActiveButton !== sD.button) return;
              try {
                xD?.releasePointerCapture(sD.pointerId)
              } catch (dD) {}
              this._currentActiveButton = -1, this._previousPosition = null, DD || sD.preventDefault(), this._activePointerId = -1
            } else if (kD.type === tD.d.POINTERMOVE && (this._activePointerId === sD.pointerId || !UD))
              if (JD.isPointerLock && this._onMouseMove) this._onMouseMove(kD.event);
              else if (this._previousPosition) {
              const JD = this.camera._calculateHandednessMultiplier(),
                FD = (sD.clientX - this._previousPosition.x) * JD,
                kD = (sD.clientY - this._previousPosition.y) * JD;
              this._allowCameraRotation && this._applyPointerRotation(FD, kD), this.onPointerMovedObservable.notifyObservers({
                offsetX: FD,
                offsetY: kD
              }), this._previousPosition = {
                x: sD.clientX,
                y: sD.clientY
              }, DD || sD.preventDefault()
            }
          }), this._onMouseMove = FD => {
            if (!JD.isPointerLock) return;
            const kD = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(FD.movementX * kD, FD.movementY * kD), this._previousPosition = null, DD || FD.preventDefault()
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, tD.d.POINTERDOWN | tD.d.POINTERUP | tD.d.POINTERMOVE), FD && (this._contextMenuBind = DD => this.onContextMenu(DD), FD.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(DD) {
          DD.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const DD = this.camera.vG().getInputElement();
              DD && DD.removeEventListener("contextmenu", this._contextMenuBind)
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
        const pD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, sD.I)()], FD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: DD => "buttons" in DD,
            get: DD => DD.buttons,
            set: (DD, JD) => {
              DD.buttons = JD
            }
          },
          metadata: pD
        }, UD, xD), (0, kD.h)(null, null, FD, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: DD => "angularSensibility" in DD,
            get: DD => DD.angularSensibility,
            set: (DD, JD) => {
              DD.angularSensibility = JD
            }
          },
          metadata: pD
        }, dD, uD), pD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pD
        })
      })(), DD
    })();
    dD.e.FreeCameraMouseInput = eD;
    var yD = FD(43476);
    let hD = (() => {
      var DD;
      let JD, FD, UD, xD = [],
        dD = [],
        uD = [],
        zD = [],
        eD = [],
        hD = [];
      return DD = class {
        constructor() {
          this.wheelPrecisionX = (0, kD.l)(this, xD, 3), this.wheelPrecisionY = ((0, kD.l)(this, dD), (0, kD.l)(this, uD, 3)), this.wheelPrecisionZ = ((0, kD.l)(this, zD), (0, kD.l)(this, eD, 3)), this.onChangedObservable = ((0, kD.l)(this, hD), new jD.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(DD) {
          DD = pD.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = JD => {
            if (JD.type !== tD.d.POINTERWHEEL) return;
            const FD = JD.event,
              kD = FD.deltaMode === yD.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * kD * FD.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * kD * FD.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * kD * FD.deltaZ / this._normalize, FD.preventDefault && (DD || FD.preventDefault())
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._wheel, tD.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const pD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, sD.I)()], FD = [(0, sD.I)()], UD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelPrecisionX" in DD,
            get: DD => DD.wheelPrecisionX,
            set: (DD, JD) => {
              DD.wheelPrecisionX = JD
            }
          },
          metadata: pD
        }, xD, dD), (0, kD.h)(null, null, FD, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelPrecisionY" in DD,
            get: DD => DD.wheelPrecisionY,
            set: (DD, JD) => {
              DD.wheelPrecisionY = JD
            }
          },
          metadata: pD
        }, uD, zD), (0, kD.h)(null, null, UD, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelPrecisionZ" in DD,
            get: DD => DD.wheelPrecisionZ,
            set: (DD, JD) => {
              DD.wheelPrecisionZ = JD
            }
          },
          metadata: pD
        }, eD, hD), pD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pD
        })
      })(), DD
    })();
    var rD;
    ! function(DD) {
      DD[DD.MoveRelative = 0] = "MoveRelative", DD[DD.RotateRelative = 1] = "RotateRelative", DD[DD.MoveScene = 2] = "MoveScene"
    }(rD || (rD = {}));
    let GD = (() => {
      var DD;
      let JD, FD, xD, dD, uD, pD, zD, jD, tD, eD = hD,
        yD = [];
      return DD = class extends eD {
        constructor() {
          super(...arguments), this.camera = (0, kD.l)(this, yD), this._moveRelative = UD.l.Zero(), this._rotateRelative = UD.l.Zero(), this._moveScene = UD.l.Zero(), this._wheelXAction = rD.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = rD.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(DD) {
          null === DD && this._wheelXAction !== rD.MoveRelative || (this._wheelXAction = rD.MoveRelative, this._wheelXActionCoordinate = DD)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== rD.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(DD) {
          null === DD && this._wheelYAction !== rD.MoveRelative || (this._wheelYAction = rD.MoveRelative, this._wheelYActionCoordinate = DD)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== rD.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(DD) {
          null === DD && this._wheelZAction !== rD.MoveRelative || (this._wheelZAction = rD.MoveRelative, this._wheelZActionCoordinate = DD)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== rD.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(DD) {
          null === DD && this._wheelXAction !== rD.RotateRelative || (this._wheelXAction = rD.RotateRelative, this._wheelXActionCoordinate = DD)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== rD.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(DD) {
          null === DD && this._wheelYAction !== rD.RotateRelative || (this._wheelYAction = rD.RotateRelative, this._wheelYActionCoordinate = DD)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== rD.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(DD) {
          null === DD && this._wheelZAction !== rD.RotateRelative || (this._wheelZAction = rD.RotateRelative, this._wheelZActionCoordinate = DD)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== rD.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(DD) {
          null === DD && this._wheelXAction !== rD.MoveScene || (this._wheelXAction = rD.MoveScene, this._wheelXActionCoordinate = DD)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== rD.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(DD) {
          null === DD && this._wheelYAction !== rD.MoveScene || (this._wheelYAction = rD.MoveScene, this._wheelYActionCoordinate = DD)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== rD.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(DD) {
          null === DD && this._wheelZAction !== rD.MoveScene || (this._wheelZAction = rD.MoveScene, this._wheelZActionCoordinate = DD)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== rD.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.JQ(0), this._rotateRelative.JQ(0), this._moveScene.JQ(0), this._updateCamera(), this.camera.pW().useRightHandedSystem && (this._moveRelative.z *= -1);
          const DD = UD.c.Zero();
          this.camera.getViewMatrix().invertToRef(DD);
          const JD = UD.l.Zero();
          UD.l.TransformNormalToRef(this._moveRelative, DD, JD), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(JD), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(DD, JD, FD) {
          if (0 === DD) return;
          if (null === JD || null === FD) return;
          let kD = null;
          switch (JD) {
            case rD.MoveRelative:
              kD = this._moveRelative;
              break;
            case rD.RotateRelative:
              kD = this._rotateRelative;
              break;
            case rD.MoveScene:
              kD = this._moveScene
          }
          switch (FD) {
            case 0:
              kD.set(DD, 0, 0);
              break;
            case 1:
              kD.set(0, DD, 0);
              break;
            case 2:
              kD.set(0, 0, DD)
          }
        }
      }, (() => {
        const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(eD[Symbol.metadata] ?? null) : void 0;
        JD = [(0, sD.I)()], FD = [(0, sD.I)()], xD = [(0, sD.I)()], dD = [(0, sD.I)()], uD = [(0, sD.I)()], pD = [(0, sD.I)()], zD = [(0, sD.I)()], jD = [(0, sD.I)()], tD = [(0, sD.I)()], (0, kD.h)(DD, null, JD, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelXMoveRelative" in DD,
            set: (DD, JD) => {
              DD.wheelXMoveRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, FD, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelYMoveRelative" in DD,
            set: (DD, JD) => {
              DD.wheelYMoveRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, xD, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelZMoveRelative" in DD,
            set: (DD, JD) => {
              DD.wheelZMoveRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, dD, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelXRotateRelative" in DD,
            set: (DD, JD) => {
              DD.wheelXRotateRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, uD, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelYRotateRelative" in DD,
            set: (DD, JD) => {
              DD.wheelYRotateRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, pD, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelZRotateRelative" in DD,
            set: (DD, JD) => {
              DD.wheelZRotateRelative = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, zD, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelXMoveScene" in DD,
            set: (DD, JD) => {
              DD.wheelXMoveScene = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, jD, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelYMoveScene" in DD,
            set: (DD, JD) => {
              DD.wheelYMoveScene = JD
            }
          },
          metadata: UD
        }, null, yD), (0, kD.h)(DD, null, tD, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelZMoveScene" in DD,
            set: (DD, JD) => {
              DD.wheelZMoveScene = JD
            }
          },
          metadata: UD
        }, null, yD), UD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: UD
        })
      })(), DD
    })();
    dD.e.FreeCameraMouseWheelInput = GD;
    let BD = (() => {
      var DD;
      let JD, FD, xD = [],
        dD = [],
        uD = [],
        zD = [];
      return DD = class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = DD, this.touchAngularSensibility = (0, kD.l)(this, xD, 2e5), this.touchMoveSensibility = ((0, kD.l)(this, dD), (0, kD.l)(this, uD, 250)), this.singleFingerRotate = ((0, kD.l)(this, zD), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = pD.g.IsSafari()
        }
        attachControl(DD) {
          DD = pD.g.BackCompatCameraNoPreventDefault(arguments);
          let JD = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = FD => {
              const kD = FD.event,
                sD = "mouse" === kD.pointerType || this._isSafari && "undefined" === typeof kD.pointerType;
              if (this.allowMouse || !sD)
                if (FD.type === tD.d.POINTERDOWN) {
                  if (DD || kD.preventDefault(), this._pointerPressed.push(kD.pointerId), 1 !== this._pointerPressed.length) return;
                  JD = {
                    x: kD.clientX,
                    y: kD.clientY
                  }
                } else if (FD.type === tD.d.POINTERUP) {
                DD || kD.preventDefault();
                const FD = this._pointerPressed.indexOf(kD.pointerId);
                if (-1 === FD) return;
                if (this._pointerPressed.splice(FD, 1), 0 != FD) return;
                JD = null, this._offsetX = null, this._offsetY = null
              } else if (FD.type === tD.d.POINTERMOVE) {
                if (DD || kD.preventDefault(), !JD) return;
                if (0 != this._pointerPressed.indexOf(kD.pointerId)) return;
                this._offsetX = kD.clientX - JD.x, this._offsetY = -(kD.clientY - JD.y)
              }
            }), this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, tD.d.POINTERDOWN | tD.d.POINTERUP | tD.d.POINTERMOVE), this._onLostFocus) {
            const DD = this.camera.vG().getInputElement();
            DD && DD.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const DD = this.camera.vG().getInputElement();
              DD && DD.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const DD = this.camera,
            JD = DD.movement.input,
            FD = JD.getEntry("touch", "rotate"),
            kD = JD.getEntry("touch", "translate"),
            sD = DD._calculateHandednessMultiplier(),
            xD = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (FD) {
            const JD = FD.sensitivity ?? 1 / this.touchAngularSensibility;
            DD.cameraRotation.y = this._offsetX * sD * JD, xD && (DD.cameraRotation.x = -this._offsetY * sD * JD)
          }
          if (!xD && kD) {
            const JD = DD._computeLocalCameraSpeed(),
              FD = kD.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              sD = UD.i.mC[0];
            sD.LFD(0, 0, JD * this._offsetY * FD), UD.c.RotationYawPitchRollToRef(DD.rotation.y, DD.rotation.x, 0, DD._cameraRotationMatrix), UD.l.TransformCoordinatesToRef(sD, DD._cameraRotationMatrix, sD), DD.cameraDirection.addInPlace(sD)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, sD.I)()], FD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: DD => "touchAngularSensibility" in DD,
            get: DD => DD.touchAngularSensibility,
            set: (DD, JD) => {
              DD.touchAngularSensibility = JD
            }
          },
          metadata: UD
        }, xD, dD), (0, kD.h)(null, null, FD, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: DD => "touchMoveSensibility" in DD,
            get: DD => DD.touchMoveSensibility,
            set: (DD, JD) => {
              DD.touchMoveSensibility = JD
            }
          },
          metadata: UD
        }, uD, zD), UD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: UD
        })
      })(), DD
    })();
    dD.e.FreeCameraTouchInput = BD;
    var LD, SD, fD, nD = FD(43163);
    class qD extends dD.g {
      constructor(DD) {
        super(DD), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new zD), this
      }
      addMouse() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new eD(DD), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new GD, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new BD), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(LD = qD.prototype).addDeviceOrientation ?? (LD.addDeviceOrientation = (0, nD.g)("FreeCameraInputsManager", "addDeviceOrientation")), (SD = qD.prototype).addVirtualJoystick ?? (SD.addVirtualJoystick = (0, nD.g)("FreeCameraInputsManager", "addVirtualJoystick")), (fD = qD.prototype).addGamepad ?? (fD.addGamepad = (0, nD.g)("FreeCameraInputsManager", "addGamepad"));
    var ID = FD(43182),
      cD = FD(43300);
    let CD = (() => {
        var DD;
        let JD, FD, dD, uD, zD = xD.d,
          jD = [],
          tD = [],
          eD = [],
          yD = [],
          hD = [],
          rD = [],
          GD = [],
          BD = [];
        return DD = class extends zD {
          get angularSensibility() {
            const DD = this.inputs.attached.mouse;
            return DD ? DD.angularSensibility : 0
          }
          set angularSensibility(DD) {
            const JD = this.inputs.attached.mouse;
            JD && (JD.angularSensibility = DD)
          }
          get keysUp() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysUp : []
          }
          set keysUp(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysUp = DD)
          }
          get keysUpward() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysUpward : []
          }
          set keysUpward(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysUpward = DD)
          }
          get keysDown() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysDown : []
          }
          set keysDown(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysDown = DD)
          }
          get keysDownward() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysDownward : []
          }
          set keysDownward(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysDownward = DD)
          }
          get keysLeft() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysLeft : []
          }
          set keysLeft(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysLeft = DD)
          }
          get keysRight() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRight : []
          }
          set keysRight(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRight = DD)
          }
          get keysRotateLeft() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRotateLeft : []
          }
          set keysRotateLeft(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRotateLeft = DD)
          }
          get keysRotateRight() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRotateRight : []
          }
          set keysRotateRight(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRotateRight = DD)
          }
          get keysRotateUp() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRotateUp : []
          }
          set keysRotateUp(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRotateUp = DD)
          }
          get keysRotateDown() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRotateDown : []
          }
          set keysRotateDown(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRotateDown = DD)
          }
          constructor(DD, JD, FD) {
            var sD;
            super(DD, JD, FD, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), sD = this, this.ellipsoid = (0, kD.l)(this, jD, new UD.l(.5, 1, .5)), this.ellipsoidOffset = ((0, kD.l)(this, tD), (0, kD.l)(this, eD, new UD.l(0, 0, 0))), this.checkCollisions = ((0, kD.l)(this, yD), (0, kD.l)(this, hD, !1)), this.applyGravity = ((0, kD.l)(this, rD), (0, kD.l)(this, GD, !1)), this.inputs = (0, kD.l)(this, BD), this._needMoveForGravity = !1, this._oldPosition = UD.l.Zero(), this._diffPosition = UD.l.Zero(), this._newPosition = UD.l.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(DD, JD) {
              let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              sD._newPosition.lH(JD), sD._newPosition.subtractToRef(sD._oldPosition, sD._diffPosition), sD._diffPosition.length() > ID.e.CollisionsEpsilon && (sD.position.addToRef(sD._diffPosition, sD._deferredPositionUpdate), sD._deferOnly ? sD._deferredUpdated = !0 : sD.position.lH(sD._deferredPositionUpdate), sD.Ry && FD && sD.Ry(FD))
            }, this.inputs = new qD(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(DD, JD) {
            JD = pD.g.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JD)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new UD.l(0, 0, 0), this.cameraRotation = new UD.k(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(DD) {
            this._collisionMask = isNaN(DD) ? -1 : DD
          }
          _collideWithWorld(DD) {
            let JD;
            JD = this.parent ? UD.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JD.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const FD = this.pW().collisionCoordinator;
            this._collider || (this._collider = FD.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let kD = DD;
            this.applyGravity && (kD = DD.add(this.pW().gravity)), FD.getNewPosition(this._oldPosition, kD, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = UD.l.Zero(), this._transformedDirection = UD.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(DD) {
            this._needMoveForGravity = DD
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.pW().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(zD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, sD.G)()], FD = [(0, sD.G)()], dD = [(0, sD.I)()], uD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: DD => "ellipsoid" in DD,
              get: DD => DD.ellipsoid,
              set: (DD, JD) => {
                DD.ellipsoid = JD
              }
            },
            metadata: UD
          }, jD, tD), (0, kD.h)(null, null, FD, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "ellipsoidOffset" in DD,
              get: DD => DD.ellipsoidOffset,
              set: (DD, JD) => {
                DD.ellipsoidOffset = JD
              }
            },
            metadata: UD
          }, eD, yD), (0, kD.h)(null, null, dD, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: DD => "checkCollisions" in DD,
              get: DD => DD.checkCollisions,
              set: (DD, JD) => {
                DD.checkCollisions = JD
              }
            },
            metadata: UD
          }, hD, rD), (0, kD.h)(null, null, uD, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: DD => "applyGravity" in DD,
              get: DD => DD.applyGravity,
              set: (DD, JD) => {
                DD.applyGravity = JD
              }
            },
            metadata: UD
          }, GD, BD), UD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: UD
          })
        })(), DD
      })(),
      ZD = !1;
    ZD || (ZD = !0, (0, cD.c)("BABYLON.FreeCamera", CD))
  },
  43737: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => fD,
      h: () => ID
    });
    var kD = FD(43340),
      sD = FD(43442),
      UD = FD(43691),
      xD = FD(43739),
      dD = FD(43587),
      uD = FD(43329),
      pD = FD(43390),
      zD = FD(43276),
      jD = FD(43653),
      tD = FD(43648),
      eD = FD(43641),
      yD = FD(43632),
      hD = FD(43660);
    const rD = {
      effect: null,
      subMesh: null
    };
    class GD extends tD.b {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(DD, JD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new zD.c, this._cachedWorldViewProjectionMatrix = new zD.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = FD, this._options = {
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
          ...kD
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(DD) {
        this._shaderPath = DD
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
      _checkUniform(DD) {
        -1 === this._options.uniforms.indexOf(DD) && this._options.uniforms.push(DD)
      }
      setTexture(DD, JD) {
        return -1 === this._options.samplers.indexOf(DD) && this._options.samplers.push(DD), this._textures[DD] = JD, this
      }
      setInternalTexture(DD, JD) {
        return -1 === this._options.samplers.indexOf(DD) && this._options.samplers.push(DD), this._internalTextures[DD] = JD, this
      }
      removeTexture(DD) {
        delete this._textures[DD]
      }
      setTextureArray(DD, JD) {
        return -1 === this._options.samplers.indexOf(DD) && this._options.samplers.push(DD), this._checkUniform(DD), this._textureArrays[DD] = JD, this
      }
      setExternalTexture(DD, JD) {
        return -1 === this._options.externalTextures.indexOf(DD) && this._options.externalTextures.push(DD), this._externalTextures[DD] = JD, this
      }
      setFloat(DD, JD) {
        return this._checkUniform(DD), this._floats[DD] = JD, this
      }
      setInt(DD, JD) {
        return this._checkUniform(DD), this._ints[DD] = JD, this
      }
      setUInt(DD, JD) {
        return this._checkUniform(DD), this._uints[DD] = JD, this
      }
      setFloats(DD, JD) {
        return this._checkUniform(DD), this._floatsArrays[DD] = JD, this
      }
      setColor3(DD, JD) {
        return this._checkUniform(DD), this._colors3[DD] = JD, this
      }
      setColor3Array(DD, JD) {
        return this._checkUniform(DD), this._colors3Arrays[DD] = JD.reduce(((DD, JD) => (DD.push(JD.r, JD.g, JD.b), DD)), []), this
      }
      setColor4(DD, JD) {
        return this._checkUniform(DD), this._colors4[DD] = JD, this
      }
      setColor4Array(DD, JD) {
        return this._checkUniform(DD), this._colors4Arrays[DD] = JD.reduce(((DD, JD) => (DD.push(JD.r, JD.g, JD.b, JD.a), DD)), []), this
      }
      setVector2(DD, JD) {
        return this._checkUniform(DD), this._vectors2[DD] = JD, this
      }
      setVector3(DD, JD) {
        return this._checkUniform(DD), this._vectors3[DD] = JD, this
      }
      setVector4(DD, JD) {
        return this._checkUniform(DD), this._vectors4[DD] = JD, this
      }
      setQuaternion(DD, JD) {
        return this._checkUniform(DD), this._quaternions[DD] = JD, this
      }
      setQuaternionArray(DD, JD) {
        return this._checkUniform(DD), this._quaternionsArrays[DD] = JD.reduce(((DD, JD) => (JD.toArray(DD, DD.length), DD)), []), this
      }
      setMatrix(DD, JD) {
        return this._checkUniform(DD), this._matrices[DD] = JD, this
      }
      setMatrices(DD, JD) {
        this._checkUniform(DD);
        const FD = new Float32Array(16 * JD.length);
        for (let kD = 0; kD < JD.length; kD++) {
          JD[kD].copyToArray(FD, 16 * kD)
        }
        return this._matrixArrays[DD] = FD, this
      }
      setMatrix3x3(DD, JD) {
        return this._checkUniform(DD), this._matrices3x3[DD] = JD, this
      }
      setMatrix2x2(DD, JD) {
        return this._checkUniform(DD), this._matrices2x2[DD] = JD, this
      }
      setArray2(DD, JD) {
        return this._checkUniform(DD), this._vectors2Arrays[DD] = JD, this
      }
      setArray3(DD, JD) {
        return this._checkUniform(DD), this._vectors3Arrays[DD] = JD, this
      }
      setArray4(DD, JD) {
        return this._checkUniform(DD), this._vectors4Arrays[DD] = JD, this
      }
      setUniformBuffer(DD, JD) {
        return -1 === this._options.uniformBuffers.indexOf(DD) && this._options.uniformBuffers.push(DD), this._uniformBuffers[DD] = JD, this
      }
      setTextureSampler(DD, JD) {
        return -1 === this._options.samplerObjects.indexOf(DD) && this._options.samplerObjects.push(DD), this._textureSamplers[DD] = JD, this
      }
      setStorageBuffer(DD, JD) {
        return -1 === this._options.storageBuffers.indexOf(DD) && this._options.storageBuffers.push(DD), this._storageBuffers[DD] = JD, this
      }
      setDefine(DD, JD) {
        const FD = DD.trimEnd() + " ",
          kD = this.options.defines.findIndex((JD => JD === DD || JD.startsWith(FD)));
        return kD >= 0 && this.options.defines.splice(kD, 1), ("boolean" !== typeof JD || JD) && this.options.defines.push(FD + JD), this
      }
      isReadyForSubMesh(DD, JD, FD) {
        return this.isReady(DD, FD, JD)
      }
      isReady(DD, JD, FD) {
        const kD = FD && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const DD = kD ? FD._drawWrapper : this._drawWrapper;
          if (DD.effect && DD._wasPreviouslyReady && DD._wasPreviouslyUsingInstances === JD) return !0
        }
        const UD = this.pW(),
          xD = UD.vG(),
          dD = [],
          uD = [];
        let zD = null,
          tD = this._shaderPath,
          GD = this._options.uniforms,
          BD = this._options.uniformBuffers,
          LD = this._options.samplers;
        xD.getCaps().multiview && UD.activeCamera && UD.activeCamera.outputRenderTarget && UD.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, dD.push("#define MULTIVIEW"), -1 !== GD.indexOf("viewProjection") && -1 === GD.indexOf("viewProjectionR") && GD.push("viewProjectionR"));
        for (let sD = 0; sD < this._options.defines.length; sD++) {
          const DD = 0 === this._options.defines[sD].indexOf("#define") ? this._options.defines[sD] : `#define ${this._options.defines[sD]}`;
          dD.push(DD)
        }
        for (let sD = 0; sD < this._options.attributes.length; sD++) uD.push(this._options.attributes[sD]);
        if (DD && DD.isVerticesDataPresent(sD.k.ColorKind) && (-1 === uD.indexOf(sD.k.ColorKind) && uD.push(sD.k.ColorKind), dD.push("#define VERTEXCOLOR")), JD && (dD.push("#define INSTANCES"), (0, yD.qb)(uD, this._materialHelperNeedsPreviousMatrices), DD?.hasThinInstances && (dD.push("#define THIN_INSTANCES"), DD && DD.isVerticesDataPresent(sD.k.ColorInstanceKind) && (uD.push(sD.k.ColorInstanceKind), dD.push("#define INSTANCESCOLOR")))), DD && DD.useBones && DD.computeBonesUsingShaders && DD.skeleton) {
          uD.push(sD.k.MatricesIndicesKind), uD.push(sD.k.MatricesWeightsKind), DD.numBoneInfluencers > 4 && (uD.push(sD.k.MatricesIndicesExtraKind), uD.push(sD.k.MatricesWeightsExtraKind));
          const JD = DD.skeleton;
          dD.push("#define NUM_BONE_INFLUENCERS " + DD.numBoneInfluencers), zD = new jD.d, zD.addCPUSkinningFallback(0, DD), JD.isUsingTextureForMatrices ? (dD.push("#define BONETEXTURE"), -1 === GD.indexOf("boneTextureInfo") && GD.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (dD.push("#define BonesPerMesh " + (JD.bones.length + 1)), -1 === GD.indexOf("mBones") && GD.push("mBones"))
        } else dD.push("#define NUM_BONE_INFLUENCERS 0");
        let SD = 0;
        const fD = DD ? DD.morphTargetManager : null;
        if (fD) {
          const JD = -1 !== dD.indexOf("#define UV1"),
            FD = -1 !== dD.indexOf("#define UV2"),
            kD = -1 !== dD.indexOf("#define TANGENT"),
            sD = -1 !== dD.indexOf("#define NORMAL"),
            UD = -1 !== dD.indexOf("#define VERTEXCOLOR");
          SD = (0, yD.P)(fD, dD, uD, DD, !0, sD, kD, JD, FD, UD), fD.isUsingTextureForTargets && (-1 === GD.indexOf("morphTargetTextureIndices") && GD.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), SD > 0 && (GD = GD.slice(), GD.push("morphTargetInfluences"), GD.push("morphTargetCount"), GD.push("morphTargetTextureInfo"), GD.push("morphTargetTextureIndices"))
        } else dD.push("#define NUM_MORPH_INFLUENCERS 0");
        if (DD) {
          const FD = DD.bakedVertexAnimationManager;
          FD && FD.isEnabled && (dD.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === GD.indexOf("bakedVertexAnimationSettings") && GD.push("bakedVertexAnimationSettings"), -1 === GD.indexOf("bakedVertexAnimationTextureSizeInverted") && GD.push("bakedVertexAnimationTextureSizeInverted"), -1 === GD.indexOf("bakedVertexAnimationTime") && GD.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), JD && uD.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const sD in this._textures)
          if (!this._textures[sD].isReady()) return !1;
        for (const sD in this._internalTextures)
          if (!this._internalTextures[sD].isReady) return !1;
        DD && this.needAlphaTestingForMesh(DD) && dD.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, eD.e)(GD), (0, eD.m)(this, UD, dD)), UD.fogEnabled && DD?.applyFog && UD.fogMode !== pD.f.FOGMODE_NONE && (dD.push("#define FOG"), -1 === GD.indexOf("view") && GD.push("view"), -1 === GD.indexOf("vFogInfos") && GD.push("vFogInfos"), -1 === GD.indexOf("vFogColor") && GD.push("vFogColor")), this._useLogarithmicDepth && (dD.push("#define LOGARITHMICDEPTH"), -1 === GD.indexOf("logarithmicDepthConstant") && GD.push("logarithmicDepthConstant"));
        const nD = FD ? FD.getRenderingMesh() : DD;
        if (nD && this.useVertexPulling) {
          const DD = nD.geometry;
          DD && (this._vertexPullingMetadata = (0, hD.g)(DD), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((DD, JD) => {
            GD.push(`vp_${JD}_info`)
          }))), dD.push("#define USE_VERTEX_PULLING");
          const JD = nD.geometry?.getIndexBuffer();
          JD && !nD.isUnIndexed && (dD.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), JD.is32Bits && dD.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (GD = GD.slice(), BD = BD.slice(), LD = LD.slice(), tD = this.customShaderNameResolve(this.name, GD, BD, LD, dD, uD));
        const qD = kD ? FD._getDrawWrapper(void 0, !0) : this._drawWrapper,
          ID = qD?.effect ?? null,
          cD = qD?.defines ?? null,
          CD = dD.join("\n");
        let ZD = ID;
        return cD !== CD && (ZD = xD.createEffect(tD, {
          attributes: uD,
          uniformsNames: GD,
          uniformBuffersNames: BD,
          samplers: LD,
          defines: CD,
          fallbacks: zD,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: SD
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, xD), kD ? FD.setEffect(ZD, CD, this._materialContext) : qD && qD.setEffect(ZD, CD), this._onEffectCreatedObservable && (rD.effect = ZD, rD.subMesh = FD ?? DD?.eZ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(rD))), qD._wasPreviouslyUsingInstances = !!JD, !!ZD?.isReady() && (ID !== ZD && UD.resetCachedMaterial(), qD._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(DD, JD) {
        const FD = JD ?? this.getEffect();
        if (!FD) return;
        const kD = this._options.uniforms; - 1 !== kD.indexOf("world") && FD.setMatrix("world", DD);
        const sD = this.pW(); - 1 !== kD.indexOf("worldView") && (DD.multiplyToRef(sD.getViewMatrix(), this._cachedWorldViewMatrix), FD.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== kD.indexOf("worldViewProjection") && (DD.multiplyToRef(sD.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), FD.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== kD.indexOf("view") && FD.setMatrix("view", sD.getViewMatrix())
      }
      bindForSubMesh(DD, JD, FD) {
        this.bind(DD, JD, FD._drawWrapperOverride?.effect, FD)
      }
      bind(DD, JD, FD, kD) {
        const sD = kD && this._storeEffectOnSubMeshes,
          UD = FD ?? (sD ? kD.effect : this.getEffect());
        if (!UD) return;
        const xD = this.pW();
        this._activeEffect = UD, this.bindOnlyWorldMatrix(DD, FD);
        const dD = this._options.uniformBuffers;
        let uD = !1;
        if (UD && dD && dD.length > 0 && xD.vG().supportsUniformBuffers)
          for (let zD = 0; zD < dD.length; ++zD) {
            switch (dD[zD]) {
              case "Mesh":
                JD && (JD.getMeshUniformBuffer().bindToEffect(UD, "Mesh"), JD.transferToEffect(DD));
                break;
              case "Scene":
                (0, yD.w)(UD, xD.getSceneUniformBuffer()), xD.finalizeSceneUbo(), uD = !0
            }
          }
        const pD = JD && sD ? this._mustRebind(xD, UD, kD, JD.visibility) : xD.getCachedMaterial() !== this;
        if (UD && pD) {
          let DD;
          for (DD in uD || -1 === this._options.uniforms.indexOf("view") || UD.setMatrix("view", xD.getViewMatrix()), uD || -1 === this._options.uniforms.indexOf("projection") || UD.setMatrix("projection", xD.getProjectionMatrix()), uD || -1 === this._options.uniforms.indexOf("viewProjection") || (UD.setMatrix("viewProjection", xD.getTransformMatrix()), this._multiview && UD.setMatrix("viewProjectionR", xD._transformMatrixR)), xD.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && UD.setVector3("cameraPosition", xD.activeCamera.globalPosition), (0, yD.h)(JD, UD), (0, eD.f)(UD, this, xD), this._vertexPullingMetadata && (0, hD.e)(UD, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, yD.p)(sD ? kD.materialDefines : UD.defines, UD, xD), JD && (0, yD.l)(xD, JD, UD), this._textures) UD.setTexture(DD, this._textures[DD]);
          for (DD in this._internalTextures) UD._bindTexture(DD, this._internalTextures[DD]);
          for (DD in this._textureArrays) UD.setTextureArray(DD, this._textureArrays[DD]);
          for (DD in this._ints) UD.setInt(DD, this._ints[DD]);
          for (DD in this._uints) UD.setUInt(DD, this._uints[DD]);
          for (DD in this._floats) UD.setFloat(DD, this._floats[DD]);
          for (DD in this._floatsArrays) UD.setArray(DD, this._floatsArrays[DD]);
          for (DD in this._colors3) UD.setColor3(DD, this._colors3[DD]);
          for (DD in this._colors3Arrays) UD.setArray3(DD, this._colors3Arrays[DD]);
          for (DD in this._colors4) {
            const JD = this._colors4[DD];
            UD.setFloat4(DD, JD.r, JD.g, JD.b, JD.a)
          }
          for (DD in this._colors4Arrays) UD.setArray4(DD, this._colors4Arrays[DD]);
          for (DD in this._vectors2) UD.setVector2(DD, this._vectors2[DD]);
          for (DD in this._vectors3) UD.setVector3(DD, this._vectors3[DD]);
          for (DD in this._vectors4) UD.setVector4(DD, this._vectors4[DD]);
          for (DD in this._quaternions) UD.setQuaternion(DD, this._quaternions[DD]);
          for (DD in this._matrices) UD.setMatrix(DD, this._matrices[DD]);
          for (DD in this._matrixArrays) UD.setMatrices(DD, this._matrixArrays[DD]);
          for (DD in this._matrices3x3) UD.setMatrix3x3(DD, this._matrices3x3[DD]);
          for (DD in this._matrices2x2) UD.setMatrix2x2(DD, this._matrices2x2[DD]);
          for (DD in this._vectors2Arrays) UD.setArray2(DD, this._vectors2Arrays[DD]);
          for (DD in this._vectors3Arrays) UD.setArray3(DD, this._vectors3Arrays[DD]);
          for (DD in this._vectors4Arrays) UD.setArray4(DD, this._vectors4Arrays[DD]);
          for (DD in this._quaternionsArrays) UD.setArray4(DD, this._quaternionsArrays[DD]);
          for (DD in this._uniformBuffers) {
            const JD = this._uniformBuffers[DD].getBuffer();
            JD && UD.bindUniformBuffer(JD, DD)
          }
          const FD = xD.vG(),
            dD = FD.setExternalTexture;
          if (dD)
            for (DD in this._externalTextures) dD.call(FD, DD, this._externalTextures[DD]);
          const pD = FD.setTextureSampler;
          if (pD)
            for (DD in this._textureSamplers) pD.call(FD, DD, this._textureSamplers[DD]);
          const zD = FD.setStorageBuffer;
          if (zD)
            for (DD in this._storageBuffers) zD.call(FD, DD, this._storageBuffers[DD])
        }
        if (UD && JD && (pD || !this.isFrozen)) {
          (0, yD.s)(JD, UD), JD.morphTargetManager && JD.morphTargetManager.isUsingTextureForTargets && JD.morphTargetManager._bind(UD);
          const DD = JD.bakedVertexAnimationManager;
          if (DD && DD.isEnabled) {
            const DD = sD ? kD._drawWrapper : this._drawWrapper;
            JD.bakedVertexAnimationManager?.bind(UD, !!DD._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(JD, UD, kD)
      }
      getActiveTextures() {
        const DD = super.getActiveTextures();
        for (const JD in this._textures) DD.push(this._textures[JD]);
        for (const JD in this._textureArrays) {
          const FD = this._textureArrays[JD];
          for (let JD = 0; JD < FD.length; JD++) DD.push(FD[JD])
        }
        return DD
      }
      hasTexture(DD) {
        if (super.hasTexture(DD)) return !0;
        for (const FD in this._textures)
          if (this._textures[FD] === DD) return !0;
        const JD = DD.getInternalTexture();
        for (const FD in this._internalTextures)
          if (this._internalTextures[FD] === JD) return !0;
        for (const FD in this._textureArrays) {
          const JD = this._textureArrays[FD];
          for (let FD = 0; FD < JD.length; FD++)
            if (JD[FD] === DD) return !0
        }
        return !1
      }
      clone(DD) {
        const JD = uD.b.Clone((() => new GD(DD, this.pW(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        JD.name = DD, JD.id = DD, "object" === typeof JD._shaderPath && (JD._shaderPath = {
          ...JD._shaderPath
        }), this._options = {
          ...this._options
        };
        const FD = Object.keys(this._options);
        for (const kD of FD) {
          const DD = this._options[kD];
          Array.isArray(DD) && (this._options[kD] = DD.slice(0))
        }
        this.stencil.copyTo(JD.stencil);
        for (const kD in this._textures) JD.setTexture(kD, this._textures[kD]);
        for (const kD in this._internalTextures) JD.setInternalTexture(kD, this._internalTextures[kD]);
        for (const kD in this._textureArrays) JD.setTextureArray(kD, this._textureArrays[kD]);
        for (const kD in this._externalTextures) JD.setExternalTexture(kD, this._externalTextures[kD]);
        for (const kD in this._ints) JD.setInt(kD, this._ints[kD]);
        for (const kD in this._uints) JD.setUInt(kD, this._uints[kD]);
        for (const kD in this._floats) JD.setFloat(kD, this._floats[kD]);
        for (const kD in this._floatsArrays) JD.setFloats(kD, this._floatsArrays[kD]);
        for (const kD in this._colors3) JD.setColor3(kD, this._colors3[kD]);
        for (const kD in this._colors3Arrays) JD._colors3Arrays[kD] = this._colors3Arrays[kD];
        for (const kD in this._colors4) JD.setColor4(kD, this._colors4[kD]);
        for (const kD in this._colors4Arrays) JD._colors4Arrays[kD] = this._colors4Arrays[kD];
        for (const kD in this._vectors2) JD.setVector2(kD, this._vectors2[kD]);
        for (const kD in this._vectors3) JD.setVector3(kD, this._vectors3[kD]);
        for (const kD in this._vectors4) JD.setVector4(kD, this._vectors4[kD]);
        for (const kD in this._quaternions) JD.setQuaternion(kD, this._quaternions[kD]);
        for (const kD in this._quaternionsArrays) JD._quaternionsArrays[kD] = this._quaternionsArrays[kD];
        for (const kD in this._matrices) JD.setMatrix(kD, this._matrices[kD]);
        for (const kD in this._matrixArrays) JD._matrixArrays[kD] = this._matrixArrays[kD].slice();
        for (const kD in this._matrices3x3) JD.setMatrix3x3(kD, this._matrices3x3[kD]);
        for (const kD in this._matrices2x2) JD.setMatrix2x2(kD, this._matrices2x2[kD]);
        for (const kD in this._vectors2Arrays) JD.setArray2(kD, this._vectors2Arrays[kD]);
        for (const kD in this._vectors3Arrays) JD.setArray3(kD, this._vectors3Arrays[kD]);
        for (const kD in this._vectors4Arrays) JD.setArray4(kD, this._vectors4Arrays[kD]);
        for (const kD in this._uniformBuffers) JD.setUniformBuffer(kD, this._uniformBuffers[kD]);
        for (const kD in this._textureSamplers) JD.setTextureSampler(kD, this._textureSamplers[kD]);
        for (const kD in this._storageBuffers) JD.setStorageBuffer(kD, this._storageBuffers[kD]);
        return JD
      }
      dispose(DD, JD, FD) {
        if (JD) {
          let DD;
          for (DD in this._textures) this._textures[DD].dispose();
          for (DD in this._internalTextures) this._internalTextures[DD].dispose();
          for (DD in this._textureArrays) {
            const JD = this._textureArrays[DD];
            for (let DD = 0; DD < JD.length; DD++) JD[DD].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(DD, JD, FD)
      }
      serialize() {
        const DD = uD.b.Serialize(this);
        let JD;
        for (JD in DD.customType = "BABYLON.ShaderMaterial", DD.uniqueId = this.uniqueId, DD.options = this._options, DD.shaderPath = this._shaderPath, DD.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, DD.stencil = this.stencil.serialize(), DD.textures = {}, this._textures) DD.textures[JD] = this._textures[JD].serialize();
        for (JD in DD.textureArrays = {}, this._textureArrays) {
          DD.textureArrays[JD] = [];
          const FD = this._textureArrays[JD];
          for (let kD = 0; kD < FD.length; kD++) DD.textureArrays[JD].push(FD[kD].serialize())
        }
        for (JD in DD.ints = {}, this._ints) DD.ints[JD] = this._ints[JD];
        for (JD in DD.uints = {}, this._uints) DD.uints[JD] = this._uints[JD];
        for (JD in DD.floats = {}, this._floats) DD.floats[JD] = this._floats[JD];
        for (JD in DD.floatsArrays = {}, this._floatsArrays) DD.floatsArrays[JD] = this._floatsArrays[JD];
        for (JD in DD.colors3 = {}, this._colors3) {
          const FD = this._colors3[JD];
          DD.colors3[JD] = [FD.r, FD.g, FD.b]
        }
        for (JD in DD.colors3Arrays = {}, this._colors3Arrays) DD.colors3Arrays[JD] = this._colors3Arrays[JD];
        for (JD in DD.colors4 = {}, this._colors4) {
          const FD = this._colors4[JD];
          DD.colors4[JD] = [FD.r, FD.g, FD.b, FD.a]
        }
        for (JD in DD.colors4Arrays = {}, this._colors4Arrays) DD.colors4Arrays[JD] = this._colors4Arrays[JD];
        for (JD in DD.vectors2 = {}, this._vectors2) {
          const FD = this._vectors2[JD];
          DD.vectors2[JD] = [FD.x, FD.y]
        }
        for (JD in DD.vectors3 = {}, this._vectors3) {
          const FD = this._vectors3[JD];
          DD.vectors3[JD] = [FD.x, FD.y, FD.z]
        }
        for (JD in DD.vectors4 = {}, this._vectors4) {
          const FD = this._vectors4[JD];
          DD.vectors4[JD] = [FD.x, FD.y, FD.z, FD.w]
        }
        for (JD in DD.quaternions = {}, this._quaternions) DD.quaternions[JD] = this._quaternions[JD].hFD();
        for (JD in DD.matrices = {}, this._matrices) DD.matrices[JD] = this._matrices[JD].hFD();
        for (JD in DD.matrixArray = {}, this._matrixArrays) DD.matrixArray[JD] = this._matrixArrays[JD];
        for (JD in DD.matrices3x3 = {}, this._matrices3x3) DD.matrices3x3[JD] = this._matrices3x3[JD];
        for (JD in DD.matrices2x2 = {}, this._matrices2x2) DD.matrices2x2[JD] = this._matrices2x2[JD];
        for (JD in DD.vectors2Arrays = {}, this._vectors2Arrays) DD.vectors2Arrays[JD] = this._vectors2Arrays[JD];
        for (JD in DD.vectors3Arrays = {}, this._vectors3Arrays) DD.vectors3Arrays[JD] = this._vectors3Arrays[JD];
        for (JD in DD.vectors4Arrays = {}, this._vectors4Arrays) DD.vectors4Arrays[JD] = this._vectors4Arrays[JD];
        for (JD in DD.quaternionsArrays = {}, this._quaternionsArrays) DD.quaternionsArrays[JD] = this._quaternionsArrays[JD];
        return DD
      }
    }
    GD.SnippetUrl = "https://snippet.babylonjs.com";
    var BD, LD, SD = FD(43163);
    class fD extends UD.b {
      _isShaderMaterial(DD) {
        return !!DD && "ShaderMaterial" === DD.getClassName()
      }
      constructor(DD) {
        let JD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          UD = arguments.length > 5 ? arguments[5] : void 0,
          xD = arguments.length > 6 ? arguments[6] : void 0,
          dD = arguments.length > 7 ? arguments[7] : void 0;
        super(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JD, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = UD, this.useVertexAlpha = xD, this.color = new kD.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, JD && (this.color = JD.color.clone(), this.alpha = JD.alpha, this.useVertexColor = JD.useVertexColor, this.useVertexAlpha = JD.useVertexAlpha), this.intersectionThreshold = .1;
        const uD = {
          attributes: [sD.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? uD.defines.push("#define VERTEXALPHA") : uD.needAlphaBlending = !1, this.useVertexColor ? (uD.defines.push("#define VERTEXCOLOR"), uD.attributes.push(sD.k.ColorKind)) : (uD.uniforms.push("color"), this._color4 = new kD.h), dD) this.material = dD;
        else {
          this.pW().vG().isWebGPU && !fD.ForceGLSL && (this._shaderLanguage = 1), uD.shaderLanguage = this._shaderLanguage, uD.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([FD.e(398).then((() => FD(56428))), FD.e(401).then((() => FD(56432)))]) : await Promise.all([FD.e(388).then((() => FD(56438))), FD.e(391).then((() => FD(56444)))])
          };
          const DD = new GD("colorShader", this.pW(), "color", uD, !1);
          DD.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(DD)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(DD) {
        const JD = this.material;
        if (JD === DD) return;
        const FD = JD && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(DD), FD && JD?.dispose()
      }
      _setInternalMaterial(DD) {
        this._setMaterial(DD), this.material && (this.material.fillMode = dD.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(DD) {}
      _bind(DD, JD) {
        if (!this._geometry) return this;
        const FD = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JD, FD) : this._geometry._bind(JD, FD, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: DD,
            g: JD,
            b: FD
          } = this.color;
          this._color4.set(DD, JD, FD, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(DD, JD, FD) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const kD = this.pW().vG();
        return this._unIndexed ? kD.drawArraysType(dD.e.LineListDrawMode, DD.verticesStart, DD.verticesCount, FD) : kD.drawElementsType(dD.e.LineListDrawMode, DD.indexStart, DD.indexCount, FD), this
      }
      dispose(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JD) && this.material?.dispose(!1, !1, !0), super.dispose(DD)
      }
      clone(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        if (JD && void 0 === JD._addToSceneRootNodes) {
          const FD = JD;
          return FD.source = this, new fD(DD, this.pW(), FD.parent, FD.source, FD.doNotCloneChildren)
        }
        return new fD(DD, this.pW(), JD, this, FD)
      }
      createInstance(DD) {
        const JD = new nD(DD, this);
        if (this.QkD) {
          JD.QkD = {};
          for (const DD in this.QkD) JD.QkD[DD] = this.QkD[DD]
        }
        return JD
      }
      serialize(DD) {
        super.serialize(DD), DD.color = this.color.hFD(), DD.alpha = this.alpha
      }
      static Parse(DD, JD) {
        const FD = new fD(DD.name, JD);
        return FD.color = kD.d.FromArray(DD.color), FD.alpha = DD.alpha, FD
      }
    }
    fD.ForceGLSL = !1;
    class nD extends xD.b {
      constructor(DD, JD) {
        super(DD, JD), this.intersectionThreshold = JD.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let qD = !1;

    function ID() {
      qD || (qD = !0, UD.b._LinesMeshParser = (DD, JD) => fD.Parse(DD, JD))
    }(BD = fD.prototype).enableEdgesRendering ?? (BD.enableEdgesRendering = (0, SD.g)("LinesMesh", "enableEdgesRendering")), (LD = nD.prototype).enableEdgesRendering ?? (LD.enableEdgesRendering = (0, SD.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);