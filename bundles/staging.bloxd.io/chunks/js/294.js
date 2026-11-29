export const id = 294;
export const ids = [294];
export const modules = {
  42170: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => JX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(42176),
      oX = CX(42208),
      iX = CX(42150),
      LX = CX(42064);
    let cX = (() => {
      var XX;
      let RX, CX, AX, oX, cX, dX, hX, PX, GX, NX, eX, bX = [],
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        ZX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [];
      return XX = class {
        constructor() {
          this.keysUp = (0, fX.k)(this, bX, [38]), this.keysUpward = ((0, fX.k)(this, QX), (0, fX.k)(this, TX, [33])), this.keysDown = ((0, fX.k)(this, uX), (0, fX.k)(this, jX, [40])), this.keysDownward = ((0, fX.k)(this, SX), (0, fX.k)(this, zX, [34])), this.keysLeft = ((0, fX.k)(this, WX), (0, fX.k)(this, ZX, [37])), this.keysRight = ((0, fX.k)(this, JX), (0, fX.k)(this, pX, [39])), this.rotationSpeed = ((0, fX.k)(this, BX), (0, fX.k)(this, VX, .5)), this.keysRotateLeft = ((0, fX.k)(this, MX), (0, fX.k)(this, UX, [])), this.keysRotateRight = ((0, fX.k)(this, FX), (0, fX.k)(this, xX, [])), this.keysRotateUp = ((0, fX.k)(this, yX), (0, fX.k)(this, kX, [])), this.keysRotateDown = ((0, fX.k)(this, mX), (0, fX.k)(this, vX, [])), this._keys = ((0, fX.k)(this, KX), new Array)
        }
        attachControl(XX) {
          XX = LX.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Bx(), this._engine = this._scene.gG(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((RX => {
            const CX = RX.event;
            if (!CX.metaKey)
              if (RX.type === iX.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(CX.keyCode) || -1 !== this.keysDown.indexOf(CX.keyCode) || -1 !== this.keysLeft.indexOf(CX.keyCode) || -1 !== this.keysRight.indexOf(CX.keyCode) || -1 !== this.keysUpward.indexOf(CX.keyCode) || -1 !== this.keysDownward.indexOf(CX.keyCode) || -1 !== this.keysRotateLeft.indexOf(CX.keyCode) || -1 !== this.keysRotateRight.indexOf(CX.keyCode) || -1 !== this.keysRotateUp.indexOf(CX.keyCode) || -1 !== this.keysRotateDown.indexOf(CX.keyCode)) {
                  -1 === this._keys.indexOf(CX.keyCode) && this._keys.push(CX.keyCode), XX || CX.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(CX.keyCode) || -1 !== this.keysDown.indexOf(CX.keyCode) || -1 !== this.keysLeft.indexOf(CX.keyCode) || -1 !== this.keysRight.indexOf(CX.keyCode) || -1 !== this.keysUpward.indexOf(CX.keyCode) || -1 !== this.keysDownward.indexOf(CX.keyCode) || -1 !== this.keysRotateLeft.indexOf(CX.keyCode) || -1 !== this.keysRotateRight.indexOf(CX.keyCode) || -1 !== this.keysRotateUp.indexOf(CX.keyCode) || -1 !== this.keysRotateDown.indexOf(CX.keyCode)) {
              const RX = this._keys.indexOf(CX.keyCode);
              RX >= 0 && this._keys.splice(RX, 1), XX || CX.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const XX = this.camera,
              RX = XX.movement.input,
              CX = RX.getEntry("keyboard", "translate"),
              fX = RX.getEntry("keyboard", "rotate"),
              aX = fX?.sensitivity ?? 1,
              AX = XX._localDirection.LXX(0, 0, 0);
            for (let nX = 0; nX < this._keys.length; nX++) {
              const RX = this._keys[nX]; - 1 !== this.keysLeft.indexOf(RX) ? AX.x -= 1 : -1 !== this.keysUp.indexOf(RX) ? AX.z += 1 : -1 !== this.keysRight.indexOf(RX) ? AX.x += 1 : -1 !== this.keysDown.indexOf(RX) ? AX.z -= 1 : -1 !== this.keysUpward.indexOf(RX) ? AX.y += 1 : -1 !== this.keysDownward.indexOf(RX) ? AX.y -= 1 : -1 !== this.keysRotateLeft.indexOf(RX) ? fX && (XX.cameraRotation.y -= this._getLocalRotation() * aX) : -1 !== this.keysRotateRight.indexOf(RX) ? fX && (XX.cameraRotation.y += this._getLocalRotation() * aX) : -1 !== this.keysRotateUp.indexOf(RX) ? fX && (XX.cameraRotation.x -= this._getLocalRotation() * aX) : -1 !== this.keysRotateDown.indexOf(RX) && fX && (XX.cameraRotation.x += this._getLocalRotation() * aX)
            }
            if (CX && (0 !== AX.x || 0 !== AX.y || 0 !== AX.z)) {
              const RX = XX._computeLocalCameraSpeed() * (CX.sensitivity ?? 1);
              AX.normalize().scaleInPlace(RX), XX.Bx().useRightHandedSystem && (AX.z *= -1), XX.getViewMatrix().invertToRef(XX._cameraTransformMatrix), nX.r.TransformNormalToRef(AX, XX._cameraTransformMatrix, XX._transformedDirection), XX.cameraDirection.addInPlace(XX._transformedDirection)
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
          const XX = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * XX
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], PX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], eX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysUp" in XX,
            get: XX => XX.keysUp,
            set: (XX, RX) => {
              XX.keysUp = RX
            }
          },
          metadata: nX
        }, bX, QX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysUpward" in XX,
            get: XX => XX.keysUpward,
            set: (XX, RX) => {
              XX.keysUpward = RX
            }
          },
          metadata: nX
        }, TX, uX), (0, fX.j)(null, null, AX, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysDown" in XX,
            get: XX => XX.keysDown,
            set: (XX, RX) => {
              XX.keysDown = RX
            }
          },
          metadata: nX
        }, jX, SX), (0, fX.j)(null, null, oX, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysDownward" in XX,
            get: XX => XX.keysDownward,
            set: (XX, RX) => {
              XX.keysDownward = RX
            }
          },
          metadata: nX
        }, zX, WX), (0, fX.j)(null, null, cX, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysLeft" in XX,
            get: XX => XX.keysLeft,
            set: (XX, RX) => {
              XX.keysLeft = RX
            }
          },
          metadata: nX
        }, ZX, JX), (0, fX.j)(null, null, dX, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRight" in XX,
            get: XX => XX.keysRight,
            set: (XX, RX) => {
              XX.keysRight = RX
            }
          },
          metadata: nX
        }, pX, BX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: XX => "rotationSpeed" in XX,
            get: XX => XX.rotationSpeed,
            set: (XX, RX) => {
              XX.rotationSpeed = RX
            }
          },
          metadata: nX
        }, VX, MX), (0, fX.j)(null, null, PX, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRotateLeft" in XX,
            get: XX => XX.keysRotateLeft,
            set: (XX, RX) => {
              XX.keysRotateLeft = RX
            }
          },
          metadata: nX
        }, UX, FX), (0, fX.j)(null, null, GX, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRotateRight" in XX,
            get: XX => XX.keysRotateRight,
            set: (XX, RX) => {
              XX.keysRotateRight = RX
            }
          },
          metadata: nX
        }, xX, yX), (0, fX.j)(null, null, NX, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRotateUp" in XX,
            get: XX => XX.keysRotateUp,
            set: (XX, RX) => {
              XX.keysRotateUp = RX
            }
          },
          metadata: nX
        }, kX, mX), (0, fX.j)(null, null, eX, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: XX => "keysRotateDown" in XX,
            get: XX => XX.keysRotateDown,
            set: (XX, RX) => {
              XX.keysRotateDown = RX
            }
          },
          metadata: nX
        }, vX, KX), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX
    })();
    oX.c.FreeCameraKeyboardMoveInput = cX;
    var dX = CX(38580),
      hX = CX(42147);
    let PX = (() => {
      var XX;
      let RX, CX, nX = [],
        AX = [],
        oX = [],
        iX = [];
      return XX = class {
        _applyPointerRotation(XX, RX) {
          this._pointerConditions.button = this._currentActiveButton;
          const CX = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!CX || "rotate" !== CX.interaction) return;
          const fX = CX.KD ?? CX.sensitivity ?? 1 / this.angularSensibility,
            aX = CX.qD ?? CX.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += XX * fX, this.camera.cameraRotation.x += RX * aX
        }
        constructor() {
          let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = XX, this.buttons = (0, fX.k)(this, nX, [0, 1, 2]), this.angularSensibility = ((0, fX.k)(this, AX), (0, fX.k)(this, oX, 2e3)), this._pointerInput = (0, fX.k)(this, iX), this._previousPosition = null, this.onPointerMovedObservable = new dX.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(XX) {
          XX = LX.h.BackCompatCameraNoPreventDefault(arguments);
          const RX = this.camera.gG(),
            CX = RX.getInputElement();
          this._pointerInput || (this._pointerInput = fX => {
            const aX = fX.event,
              nX = "touch" === aX.pointerType;
            if (!this.touchEnabled && nX) return;
            if (fX.type !== hX.e.POINTERMOVE && -1 === this.buttons.indexOf(aX.button)) return;
            const AX = aX.target;
            if (fX.type === hX.e.POINTERDOWN) {
              if (nX && -1 !== this._activePointerId || !nX && -1 !== this._currentActiveButton) return;
              this._activePointerId = aX.pointerId;
              try {
                AX?.setPointerCapture(aX.pointerId)
              } catch (oX) {} - 1 === this._currentActiveButton && (this._currentActiveButton = aX.button), this._previousPosition = {
                x: aX.clientX,
                y: aX.clientY
              }, XX || (aX.preventDefault(), CX && CX.focus()), RX.isPointerLock && this._onMouseMove && this._onMouseMove(fX.event)
            } else if (fX.type === hX.e.POINTERUP) {
              if (nX && this._activePointerId !== aX.pointerId || !nX && this._currentActiveButton !== aX.button) return;
              try {
                AX?.releasePointerCapture(aX.pointerId)
              } catch (oX) {}
              this._currentActiveButton = -1, this._previousPosition = null, XX || aX.preventDefault(), this._activePointerId = -1
            } else if (fX.type === hX.e.POINTERMOVE && (this._activePointerId === aX.pointerId || !nX))
              if (RX.isPointerLock && this._onMouseMove) this._onMouseMove(fX.event);
              else if (this._previousPosition) {
              const RX = this.camera._calculateHandednessMultiplier(),
                CX = (aX.clientX - this._previousPosition.x) * RX,
                fX = (aX.clientY - this._previousPosition.y) * RX;
              this._allowCameraRotation && this._applyPointerRotation(CX, fX), this.onPointerMovedObservable.notifyObservers({
                offsetX: CX,
                offsetY: fX
              }), this._previousPosition = {
                x: aX.clientX,
                y: aX.clientY
              }, XX || aX.preventDefault()
            }
          }), this._onMouseMove = CX => {
            if (!RX.isPointerLock) return;
            const fX = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(CX.movementX * fX, CX.movementY * fX), this._previousPosition = null, XX || CX.preventDefault()
          }, this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._pointerInput, hX.e.POINTERDOWN | hX.e.POINTERUP | hX.e.POINTERMOVE), CX && (this._contextMenuBind = XX => this.onContextMenu(XX), CX.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(XX) {
          XX.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const XX = this.camera.gG().getInputElement();
              XX && XX.removeEventListener("contextmenu", this._contextMenuBind)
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
        const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: XX => "buttons" in XX,
            get: XX => XX.buttons,
            set: (XX, RX) => {
              XX.buttons = RX
            }
          },
          metadata: LX
        }, nX, AX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: XX => "angularSensibility" in XX,
            get: XX => XX.angularSensibility,
            set: (XX, RX) => {
              XX.angularSensibility = RX
            }
          },
          metadata: LX
        }, oX, iX), LX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LX
        })
      })(), XX
    })();
    oX.c.FreeCameraMouseInput = PX;
    var GX = CX(42154);
    let NX = (() => {
      var XX;
      let RX, CX, nX, AX = [],
        oX = [],
        iX = [],
        cX = [],
        PX = [],
        NX = [];
      return XX = class {
        constructor() {
          this.wheelPrecisionX = (0, fX.k)(this, AX, 3), this.wheelPrecisionY = ((0, fX.k)(this, oX), (0, fX.k)(this, iX, 3)), this.wheelPrecisionZ = ((0, fX.k)(this, cX), (0, fX.k)(this, PX, 3)), this.onChangedObservable = ((0, fX.k)(this, NX), new dX.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(XX) {
          XX = LX.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = RX => {
            if (RX.type !== hX.e.POINTERWHEEL) return;
            const CX = RX.event,
              fX = CX.deltaMode === GX.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * fX * CX.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * fX * CX.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * fX * CX.deltaZ / this._normalize, CX.preventDefault && (XX || CX.preventDefault())
          }, this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._wheel, hX.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelPrecisionX" in XX,
            get: XX => XX.wheelPrecisionX,
            set: (XX, RX) => {
              XX.wheelPrecisionX = RX
            }
          },
          metadata: LX
        }, AX, oX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelPrecisionY" in XX,
            get: XX => XX.wheelPrecisionY,
            set: (XX, RX) => {
              XX.wheelPrecisionY = RX
            }
          },
          metadata: LX
        }, iX, cX), (0, fX.j)(null, null, nX, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelPrecisionZ" in XX,
            get: XX => XX.wheelPrecisionZ,
            set: (XX, RX) => {
              XX.wheelPrecisionZ = RX
            }
          },
          metadata: LX
        }, PX, NX), LX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LX
        })
      })(), XX
    })();
    var eX;
    ! function(XX) {
      XX[XX.MoveRelative = 0] = "MoveRelative", XX[XX.RotateRelative = 1] = "RotateRelative", XX[XX.MoveScene = 2] = "MoveScene"
    }(eX || (eX = {}));
    let bX = (() => {
      var XX;
      let RX, CX, AX, oX, iX, LX, cX, dX, hX, PX = NX,
        GX = [];
      return XX = class extends PX {
        constructor() {
          super(...arguments), this.camera = (0, fX.k)(this, GX), this._moveRelative = nX.r.Zero(), this._rotateRelative = nX.r.Zero(), this._moveScene = nX.r.Zero(), this._wheelXAction = eX.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = eX.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(XX) {
          null === XX && this._wheelXAction !== eX.MoveRelative || (this._wheelXAction = eX.MoveRelative, this._wheelXActionCoordinate = XX)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== eX.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(XX) {
          null === XX && this._wheelYAction !== eX.MoveRelative || (this._wheelYAction = eX.MoveRelative, this._wheelYActionCoordinate = XX)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== eX.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(XX) {
          null === XX && this._wheelZAction !== eX.MoveRelative || (this._wheelZAction = eX.MoveRelative, this._wheelZActionCoordinate = XX)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== eX.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(XX) {
          null === XX && this._wheelXAction !== eX.RotateRelative || (this._wheelXAction = eX.RotateRelative, this._wheelXActionCoordinate = XX)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== eX.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(XX) {
          null === XX && this._wheelYAction !== eX.RotateRelative || (this._wheelYAction = eX.RotateRelative, this._wheelYActionCoordinate = XX)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== eX.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(XX) {
          null === XX && this._wheelZAction !== eX.RotateRelative || (this._wheelZAction = eX.RotateRelative, this._wheelZActionCoordinate = XX)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== eX.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(XX) {
          null === XX && this._wheelXAction !== eX.MoveScene || (this._wheelXAction = eX.MoveScene, this._wheelXActionCoordinate = XX)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== eX.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(XX) {
          null === XX && this._wheelYAction !== eX.MoveScene || (this._wheelYAction = eX.MoveScene, this._wheelYActionCoordinate = XX)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== eX.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(XX) {
          null === XX && this._wheelZAction !== eX.MoveScene || (this._wheelZAction = eX.MoveScene, this._wheelZActionCoordinate = XX)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== eX.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.v_(0), this._rotateRelative.v_(0), this._moveScene.v_(0), this._updateCamera(), this.camera.Bx().useRightHandedSystem && (this._moveRelative.z *= -1);
          const XX = nX.b.Zero();
          this.camera.getViewMatrix().invertToRef(XX);
          const RX = nX.r.Zero();
          nX.r.TransformNormalToRef(this._moveRelative, XX, RX), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(RX), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(XX, RX, CX) {
          if (0 === XX) return;
          if (null === RX || null === CX) return;
          let fX = null;
          switch (RX) {
            case eX.MoveRelative:
              fX = this._moveRelative;
              break;
            case eX.RotateRelative:
              fX = this._rotateRelative;
              break;
            case eX.MoveScene:
              fX = this._moveScene
          }
          switch (CX) {
            case 0:
              fX.set(XX, 0, 0);
              break;
            case 1:
              fX.set(0, XX, 0);
              break;
            case 2:
              fX.set(0, 0, XX)
          }
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(PX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelXMoveRelative" in XX,
            set: (XX, RX) => {
              XX.wheelXMoveRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, CX, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelYMoveRelative" in XX,
            set: (XX, RX) => {
              XX.wheelYMoveRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, AX, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelZMoveRelative" in XX,
            set: (XX, RX) => {
              XX.wheelZMoveRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, oX, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelXRotateRelative" in XX,
            set: (XX, RX) => {
              XX.wheelXRotateRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, iX, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelYRotateRelative" in XX,
            set: (XX, RX) => {
              XX.wheelYRotateRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, LX, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelZRotateRelative" in XX,
            set: (XX, RX) => {
              XX.wheelZRotateRelative = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, cX, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelXMoveScene" in XX,
            set: (XX, RX) => {
              XX.wheelXMoveScene = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, dX, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelYMoveScene" in XX,
            set: (XX, RX) => {
              XX.wheelYMoveScene = RX
            }
          },
          metadata: nX
        }, null, GX), (0, fX.j)(XX, null, hX, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: XX => "wheelZMoveScene" in XX,
            set: (XX, RX) => {
              XX.wheelZMoveScene = RX
            }
          },
          metadata: nX
        }, null, GX), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX
    })();
    oX.c.FreeCameraMouseWheelInput = bX;
    let QX = (() => {
      var XX;
      let RX, CX, AX = [],
        oX = [],
        iX = [],
        cX = [];
      return XX = class {
        constructor() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = XX, this.touchAngularSensibility = (0, fX.k)(this, AX, 2e5), this.touchMoveSensibility = ((0, fX.k)(this, oX), (0, fX.k)(this, iX, 250)), this.singleFingerRotate = ((0, fX.k)(this, cX), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = LX.h.IsSafari()
        }
        attachControl(XX) {
          XX = LX.h.BackCompatCameraNoPreventDefault(arguments);
          let RX = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = CX => {
              const fX = CX.event,
                aX = "mouse" === fX.pointerType || this._isSafari && "undefined" === typeof fX.pointerType;
              if (this.allowMouse || !aX)
                if (CX.type === hX.e.POINTERDOWN) {
                  if (XX || fX.preventDefault(), this._pointerPressed.push(fX.pointerId), 1 !== this._pointerPressed.length) return;
                  RX = {
                    x: fX.clientX,
                    y: fX.clientY
                  }
                } else if (CX.type === hX.e.POINTERUP) {
                XX || fX.preventDefault();
                const CX = this._pointerPressed.indexOf(fX.pointerId);
                if (-1 === CX) return;
                if (this._pointerPressed.splice(CX, 1), 0 != CX) return;
                RX = null, this._offsetX = null, this._offsetY = null
              } else if (CX.type === hX.e.POINTERMOVE) {
                if (XX || fX.preventDefault(), !RX) return;
                if (0 != this._pointerPressed.indexOf(fX.pointerId)) return;
                this._offsetX = fX.clientX - RX.x, this._offsetY = -(fX.clientY - RX.y)
              }
            }), this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._pointerInput, hX.e.POINTERDOWN | hX.e.POINTERUP | hX.e.POINTERMOVE), this._onLostFocus) {
            const XX = this.camera.gG().getInputElement();
            XX && XX.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const XX = this.camera.gG().getInputElement();
              XX && XX.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const XX = this.camera,
            RX = XX.movement.input,
            CX = RX.getEntry("touch", "rotate"),
            fX = RX.getEntry("touch", "translate"),
            aX = XX._calculateHandednessMultiplier(),
            AX = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (CX) {
            const RX = CX.sensitivity ?? 1 / this.touchAngularSensibility;
            XX.cameraRotation.y = this._offsetX * aX * RX, AX && (XX.cameraRotation.x = -this._offsetY * aX * RX)
          }
          if (!AX && fX) {
            const RX = XX._computeLocalCameraSpeed(),
              CX = fX.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              aX = nX.m.tG[0];
            aX.LXX(0, 0, RX * this._offsetY * CX), nX.b.RotationYawPitchRollToRef(XX.rotation.y, XX.rotation.x, 0, XX._cameraRotationMatrix), nX.r.TransformCoordinatesToRef(aX, XX._cameraRotationMatrix, aX), XX.cameraDirection.addInPlace(aX)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: XX => "touchAngularSensibility" in XX,
            get: XX => XX.touchAngularSensibility,
            set: (XX, RX) => {
              XX.touchAngularSensibility = RX
            }
          },
          metadata: nX
        }, AX, oX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: XX => "touchMoveSensibility" in XX,
            get: XX => XX.touchMoveSensibility,
            set: (XX, RX) => {
              XX.touchMoveSensibility = RX
            }
          },
          metadata: nX
        }, iX, cX), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX
    })();
    oX.c.FreeCameraTouchInput = QX;
    var TX, uX, jX, SX = CX(41861);
    class zX extends oX.d {
      constructor(XX) {
        super(XX), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new cX), this
      }
      addMouse() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new PX(XX), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new bX, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new QX), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(TX = zX.prototype).addDeviceOrientation ?? (TX.addDeviceOrientation = (0, SX.g)("FreeCameraInputsManager", "addDeviceOrientation")), (uX = zX.prototype).addVirtualJoystick ?? (uX.addVirtualJoystick = (0, SX.g)("FreeCameraInputsManager", "addVirtualJoystick")), (jX = zX.prototype).addGamepad ?? (jX.addGamepad = (0, SX.g)("FreeCameraInputsManager", "addGamepad"));
    var WX = CX(41880),
      ZX = CX(38593);
    let JX = (() => {
        var XX;
        let RX, CX, oX, iX, cX = AX.e,
          dX = [],
          hX = [],
          PX = [],
          GX = [],
          NX = [],
          eX = [],
          bX = [],
          QX = [];
        return XX = class extends cX {
          get angularSensibility() {
            const XX = this.inputs.attached.mouse;
            return XX ? XX.angularSensibility : 0
          }
          set angularSensibility(XX) {
            const RX = this.inputs.attached.mouse;
            RX && (RX.angularSensibility = XX)
          }
          get keysUp() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysUp : []
          }
          set keysUp(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysUp = XX)
          }
          get keysUpward() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysUpward : []
          }
          set keysUpward(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysUpward = XX)
          }
          get keysDown() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysDown : []
          }
          set keysDown(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysDown = XX)
          }
          get keysDownward() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysDownward : []
          }
          set keysDownward(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysDownward = XX)
          }
          get keysLeft() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysLeft : []
          }
          set keysLeft(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysLeft = XX)
          }
          get keysRight() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRight : []
          }
          set keysRight(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRight = XX)
          }
          get keysRotateLeft() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRotateLeft : []
          }
          set keysRotateLeft(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRotateLeft = XX)
          }
          get keysRotateRight() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRotateRight : []
          }
          set keysRotateRight(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRotateRight = XX)
          }
          get keysRotateUp() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRotateUp : []
          }
          set keysRotateUp(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRotateUp = XX)
          }
          get keysRotateDown() {
            const XX = this.inputs.attached.keyboard;
            return XX ? XX.keysRotateDown : []
          }
          set keysRotateDown(XX) {
            const RX = this.inputs.attached.keyboard;
            RX && (RX.keysRotateDown = XX)
          }
          constructor(XX, RX, CX) {
            var aX;
            super(XX, RX, CX, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), aX = this, this.ellipsoid = (0, fX.k)(this, dX, new nX.r(.5, 1, .5)), this.ellipsoidOffset = ((0, fX.k)(this, hX), (0, fX.k)(this, PX, new nX.r(0, 0, 0))), this.checkCollisions = ((0, fX.k)(this, GX), (0, fX.k)(this, NX, !1)), this.applyGravity = ((0, fX.k)(this, eX), (0, fX.k)(this, bX, !1)), this.inputs = (0, fX.k)(this, QX), this._needMoveForGravity = !1, this._oldPosition = nX.r.Zero(), this._diffPosition = nX.r.Zero(), this._newPosition = nX.r.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(XX, RX) {
              let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              aX._newPosition.YV(RX), aX._newPosition.subtractToRef(aX._oldPosition, aX._diffPosition), aX._diffPosition.length() > WX.e.CollisionsEpsilon && (aX.position.addToRef(aX._diffPosition, aX._deferredPositionUpdate), aX._deferOnly ? aX._deferredUpdated = !0 : aX.position.YV(aX._deferredPositionUpdate), aX.rh && CX && aX.rh(CX))
            }, this.inputs = new zX(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(XX, RX) {
            RX = LX.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(RX)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new nX.r(0, 0, 0), this.cameraRotation = new nX.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(XX) {
            this._collisionMask = isNaN(XX) ? -1 : XX
          }
          _collideWithWorld(XX) {
            let RX;
            RX = this.parent ? nX.r.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, RX.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const CX = this.Bx().collisionCoordinator;
            this._collider || (this._collider = CX.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let fX = XX;
            this.applyGravity && (fX = XX.add(this.Bx().gravity)), CX.getNewPosition(this._oldPosition, fX, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = nX.r.Zero(), this._transformedDirection = nX.r.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(XX) {
            this._needMoveForGravity = XX
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.Bx().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(cX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.G)()], CX = [(0, aX.G)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: XX => "ellipsoid" in XX,
              get: XX => XX.ellipsoid,
              set: (XX, RX) => {
                XX.ellipsoid = RX
              }
            },
            metadata: nX
          }, dX, hX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: XX => "ellipsoidOffset" in XX,
              get: XX => XX.ellipsoidOffset,
              set: (XX, RX) => {
                XX.ellipsoidOffset = RX
              }
            },
            metadata: nX
          }, PX, GX), (0, fX.j)(null, null, oX, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: XX => "checkCollisions" in XX,
              get: XX => XX.checkCollisions,
              set: (XX, RX) => {
                XX.checkCollisions = RX
              }
            },
            metadata: nX
          }, NX, eX), (0, fX.j)(null, null, iX, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: XX => "applyGravity" in XX,
              get: XX => XX.applyGravity,
              set: (XX, RX) => {
                XX.applyGravity = RX
              }
            },
            metadata: nX
          }, bX, QX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      pX = !1;
    pX || (pX = !0, (0, ZX.f)("BABYLON.FreeCamera", JX))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);