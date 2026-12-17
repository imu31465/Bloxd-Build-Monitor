export const id = 342;
export const ids = [342];
export const modules = {
  43449: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => RO
    });
    var TO = MO(43223),
      SO = MO(43227),
      HO = MO(43183),
      IO = MO(43452),
      uO = MO(43493),
      kO = MO(43409),
      aO = MO(43320);
    let QO = (() => {
      var OO;
      let DO, MO, IO, uO, QO, LO, gO, zO, EO, PO, xO, XO = [],
        pO = [],
        wO = [],
        CO = [],
        ZO = [],
        KO = [],
        UO = [],
        sO = [],
        AO = [],
        RO = [],
        jO = [],
        eO = [],
        yO = [],
        iO = [],
        YO = [],
        WO = [],
        fO = [],
        NO = [],
        lO = [],
        dO = [],
        qO = [],
        hO = [];
      return OO = class {
        constructor() {
          this.keysUp = (0, TO.m)(this, XO, [38]), this.keysUpward = ((0, TO.m)(this, pO), (0, TO.m)(this, wO, [33])), this.keysDown = ((0, TO.m)(this, CO), (0, TO.m)(this, ZO, [40])), this.keysDownward = ((0, TO.m)(this, KO), (0, TO.m)(this, UO, [34])), this.keysLeft = ((0, TO.m)(this, sO), (0, TO.m)(this, AO, [37])), this.keysRight = ((0, TO.m)(this, RO), (0, TO.m)(this, jO, [39])), this.rotationSpeed = ((0, TO.m)(this, eO), (0, TO.m)(this, yO, .5)), this.keysRotateLeft = ((0, TO.m)(this, iO), (0, TO.m)(this, YO, [])), this.keysRotateRight = ((0, TO.m)(this, WO), (0, TO.m)(this, fO, [])), this.keysRotateUp = ((0, TO.m)(this, NO), (0, TO.m)(this, lO, [])), this.keysRotateDown = ((0, TO.m)(this, dO), (0, TO.m)(this, qO, [])), this._keys = ((0, TO.m)(this, hO), new Array)
        }
        attachControl(OO) {
          OO = aO.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iG(), this._engine = this._scene.Dp(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DO => {
            const MO = DO.event;
            if (!MO.metaKey)
              if (DO.type === kO.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysUpward.indexOf(MO.keyCode) || -1 !== this.keysDownward.indexOf(MO.keyCode) || -1 !== this.keysRotateLeft.indexOf(MO.keyCode) || -1 !== this.keysRotateRight.indexOf(MO.keyCode) || -1 !== this.keysRotateUp.indexOf(MO.keyCode) || -1 !== this.keysRotateDown.indexOf(MO.keyCode)) {
                  -1 === this._keys.indexOf(MO.keyCode) && this._keys.push(MO.keyCode), OO || MO.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysUpward.indexOf(MO.keyCode) || -1 !== this.keysDownward.indexOf(MO.keyCode) || -1 !== this.keysRotateLeft.indexOf(MO.keyCode) || -1 !== this.keysRotateRight.indexOf(MO.keyCode) || -1 !== this.keysRotateUp.indexOf(MO.keyCode) || -1 !== this.keysRotateDown.indexOf(MO.keyCode)) {
              const DO = this._keys.indexOf(MO.keyCode);
              DO >= 0 && this._keys.splice(DO, 1), OO || MO.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const OO = this.camera,
              DO = OO.movement.input,
              MO = DO.getEntry("keyboard", "translate"),
              TO = DO.getEntry("keyboard", "rotate"),
              SO = TO?.sensitivity ?? 1,
              IO = OO._localDirection.EMO(0, 0, 0);
            for (let HO = 0; HO < this._keys.length; HO++) {
              const DO = this._keys[HO]; - 1 !== this.keysLeft.indexOf(DO) ? IO.x -= 1 : -1 !== this.keysUp.indexOf(DO) ? IO.z += 1 : -1 !== this.keysRight.indexOf(DO) ? IO.x += 1 : -1 !== this.keysDown.indexOf(DO) ? IO.z -= 1 : -1 !== this.keysUpward.indexOf(DO) ? IO.y += 1 : -1 !== this.keysDownward.indexOf(DO) ? IO.y -= 1 : -1 !== this.keysRotateLeft.indexOf(DO) ? TO && (OO.cameraRotation.y -= this._getLocalRotation() * SO) : -1 !== this.keysRotateRight.indexOf(DO) ? TO && (OO.cameraRotation.y += this._getLocalRotation() * SO) : -1 !== this.keysRotateUp.indexOf(DO) ? TO && (OO.cameraRotation.x -= this._getLocalRotation() * SO) : -1 !== this.keysRotateDown.indexOf(DO) && TO && (OO.cameraRotation.x += this._getLocalRotation() * SO)
            }
            if (MO && (0 !== IO.x || 0 !== IO.y || 0 !== IO.z)) {
              const DO = OO._computeLocalCameraSpeed() * (MO.sensitivity ?? 1);
              IO.normalize().scaleInPlace(DO), OO.iG().useRightHandedSystem && (IO.z *= -1), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), HO.p.TransformNormalToRef(IO, OO._cameraTransformMatrix, OO._transformedDirection), OO.cameraDirection.addInPlace(OO._transformedDirection)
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
          const OO = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * OO
        }
      }, (() => {
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], zO = [(0, SO.J)()], EO = [(0, SO.J)()], PO = [(0, SO.J)()], xO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUp" in OO,
            get: OO => OO.keysUp,
            set: (OO, DO) => {
              OO.keysUp = DO
            }
          },
          metadata: HO
        }, XO, pO), (0, TO.j)(null, null, MO, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUpward" in OO,
            get: OO => OO.keysUpward,
            set: (OO, DO) => {
              OO.keysUpward = DO
            }
          },
          metadata: HO
        }, wO, CO), (0, TO.j)(null, null, IO, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDown" in OO,
            get: OO => OO.keysDown,
            set: (OO, DO) => {
              OO.keysDown = DO
            }
          },
          metadata: HO
        }, ZO, KO), (0, TO.j)(null, null, uO, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDownward" in OO,
            get: OO => OO.keysDownward,
            set: (OO, DO) => {
              OO.keysDownward = DO
            }
          },
          metadata: HO
        }, UO, sO), (0, TO.j)(null, null, QO, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysLeft" in OO,
            get: OO => OO.keysLeft,
            set: (OO, DO) => {
              OO.keysLeft = DO
            }
          },
          metadata: HO
        }, AO, RO), (0, TO.j)(null, null, LO, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRight" in OO,
            get: OO => OO.keysRight,
            set: (OO, DO) => {
              OO.keysRight = DO
            }
          },
          metadata: HO
        }, jO, eO), (0, TO.j)(null, null, gO, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: OO => "rotationSpeed" in OO,
            get: OO => OO.rotationSpeed,
            set: (OO, DO) => {
              OO.rotationSpeed = DO
            }
          },
          metadata: HO
        }, yO, iO), (0, TO.j)(null, null, zO, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateLeft" in OO,
            get: OO => OO.keysRotateLeft,
            set: (OO, DO) => {
              OO.keysRotateLeft = DO
            }
          },
          metadata: HO
        }, YO, WO), (0, TO.j)(null, null, EO, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateRight" in OO,
            get: OO => OO.keysRotateRight,
            set: (OO, DO) => {
              OO.keysRotateRight = DO
            }
          },
          metadata: HO
        }, fO, NO), (0, TO.j)(null, null, PO, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateUp" in OO,
            get: OO => OO.keysRotateUp,
            set: (OO, DO) => {
              OO.keysRotateUp = DO
            }
          },
          metadata: HO
        }, lO, dO), (0, TO.j)(null, null, xO, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateDown" in OO,
            get: OO => OO.keysRotateDown,
            set: (OO, DO) => {
              OO.keysRotateDown = DO
            }
          },
          metadata: HO
        }, qO, hO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    uO.b.FreeCameraKeyboardMoveInput = QO;
    var LO = MO(43027),
      gO = MO(43405);
    let zO = (() => {
      var OO;
      let DO, MO, HO = [],
        IO = [],
        uO = [],
        kO = [];
      return OO = class {
        _applyPointerRotation(OO, DO) {
          this._pointerConditions.button = this._currentActiveButton;
          const MO = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!MO || "rotate" !== MO.interaction) return;
          const TO = MO.mq ?? MO.sensitivity ?? 1 / this.angularSensibility,
            SO = MO.Fq ?? MO.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += OO * TO, this.camera.cameraRotation.x += DO * SO
        }
        constructor() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = OO, this.buttons = (0, TO.m)(this, HO, [0, 1, 2]), this.angularSensibility = ((0, TO.m)(this, IO), (0, TO.m)(this, uO, 2e3)), this._pointerInput = (0, TO.m)(this, kO), this._previousPosition = null, this.onPointerMovedObservable = new LO.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(OO) {
          OO = aO.f.BackCompatCameraNoPreventDefault(arguments);
          const DO = this.camera.Dp(),
            MO = DO.getInputElement();
          this._pointerInput || (this._pointerInput = TO => {
            const SO = TO.event,
              HO = "touch" === SO.pointerType;
            if (!this.touchEnabled && HO) return;
            if (TO.type !== gO.e.POINTERMOVE && -1 === this.buttons.indexOf(SO.button)) return;
            const IO = SO.target;
            if (TO.type === gO.e.POINTERDOWN) {
              if (HO && -1 !== this._activePointerId || !HO && -1 !== this._currentActiveButton) return;
              this._activePointerId = SO.pointerId;
              try {
                IO?.setPointerCapture(SO.pointerId)
              } catch (uO) {} - 1 === this._currentActiveButton && (this._currentActiveButton = SO.button), this._previousPosition = {
                x: SO.clientX,
                y: SO.clientY
              }, OO || (SO.preventDefault(), MO && MO.focus()), DO.isPointerLock && this._onMouseMove && this._onMouseMove(TO.event)
            } else if (TO.type === gO.e.POINTERUP) {
              if (HO && this._activePointerId !== SO.pointerId || !HO && this._currentActiveButton !== SO.button) return;
              try {
                IO?.releasePointerCapture(SO.pointerId)
              } catch (uO) {}
              this._currentActiveButton = -1, this._previousPosition = null, OO || SO.preventDefault(), this._activePointerId = -1
            } else if (TO.type === gO.e.POINTERMOVE && (this._activePointerId === SO.pointerId || !HO))
              if (DO.isPointerLock && this._onMouseMove) this._onMouseMove(TO.event);
              else if (this._previousPosition) {
              const DO = this.camera._calculateHandednessMultiplier(),
                MO = (SO.clientX - this._previousPosition.x) * DO,
                TO = (SO.clientY - this._previousPosition.y) * DO;
              this._allowCameraRotation && this._applyPointerRotation(MO, TO), this.onPointerMovedObservable.notifyObservers({
                offsetX: MO,
                offsetY: TO
              }), this._previousPosition = {
                x: SO.clientX,
                y: SO.clientY
              }, OO || SO.preventDefault()
            }
          }), this._onMouseMove = MO => {
            if (!DO.isPointerLock) return;
            const TO = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(MO.movementX * TO, MO.movementY * TO), this._previousPosition = null, OO || MO.preventDefault()
          }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._pointerInput, gO.e.POINTERDOWN | gO.e.POINTERUP | gO.e.POINTERMOVE), MO && (this._contextMenuBind = OO => this.onContextMenu(OO), MO.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(OO) {
          OO.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const OO = this.camera.Dp().getInputElement();
              OO && OO.removeEventListener("contextmenu", this._contextMenuBind)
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
        const aO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: OO => "buttons" in OO,
            get: OO => OO.buttons,
            set: (OO, DO) => {
              OO.buttons = DO
            }
          },
          metadata: aO
        }, HO, IO), (0, TO.j)(null, null, MO, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "angularSensibility" in OO,
            get: OO => OO.angularSensibility,
            set: (OO, DO) => {
              OO.angularSensibility = DO
            }
          },
          metadata: aO
        }, uO, kO), aO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aO
        })
      })(), OO
    })();
    uO.b.FreeCameraMouseInput = zO;
    var EO = MO(43414);
    let PO = (() => {
      var OO;
      let DO, MO, HO, IO = [],
        uO = [],
        kO = [],
        QO = [],
        zO = [],
        PO = [];
      return OO = class {
        constructor() {
          this.wheelPrecisionX = (0, TO.m)(this, IO, 3), this.wheelPrecisionY = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 3)), this.wheelPrecisionZ = ((0, TO.m)(this, QO), (0, TO.m)(this, zO, 3)), this.onChangedObservable = ((0, TO.m)(this, PO), new LO.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(OO) {
          OO = aO.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = DO => {
            if (DO.type !== gO.e.POINTERWHEEL) return;
            const MO = DO.event,
              TO = MO.deltaMode === EO.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * TO * MO.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * TO * MO.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * TO * MO.deltaZ / this._normalize, MO.preventDefault && (OO || MO.preventDefault())
          }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._wheel, gO.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const aO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, SO.J)()], MO = [(0, SO.J)()], HO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionX" in OO,
            get: OO => OO.wheelPrecisionX,
            set: (OO, DO) => {
              OO.wheelPrecisionX = DO
            }
          },
          metadata: aO
        }, IO, uO), (0, TO.j)(null, null, MO, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionY" in OO,
            get: OO => OO.wheelPrecisionY,
            set: (OO, DO) => {
              OO.wheelPrecisionY = DO
            }
          },
          metadata: aO
        }, kO, QO), (0, TO.j)(null, null, HO, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionZ" in OO,
            get: OO => OO.wheelPrecisionZ,
            set: (OO, DO) => {
              OO.wheelPrecisionZ = DO
            }
          },
          metadata: aO
        }, zO, PO), aO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aO
        })
      })(), OO
    })();
    var xO;
    ! function(OO) {
      OO[OO.MoveRelative = 0] = "MoveRelative", OO[OO.RotateRelative = 1] = "RotateRelative", OO[OO.MoveScene = 2] = "MoveScene"
    }(xO || (xO = {}));
    let XO = (() => {
      var OO;
      let DO, MO, IO, uO, kO, aO, QO, LO, gO, zO = PO,
        EO = [];
      return OO = class extends zO {
        constructor() {
          super(...arguments), this.camera = (0, TO.m)(this, EO), this._moveRelative = HO.p.Zero(), this._rotateRelative = HO.p.Zero(), this._moveScene = HO.p.Zero(), this._wheelXAction = xO.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = xO.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(OO) {
          null === OO && this._wheelXAction !== xO.MoveRelative || (this._wheelXAction = xO.MoveRelative, this._wheelXActionCoordinate = OO)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== xO.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(OO) {
          null === OO && this._wheelYAction !== xO.MoveRelative || (this._wheelYAction = xO.MoveRelative, this._wheelYActionCoordinate = OO)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== xO.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(OO) {
          null === OO && this._wheelZAction !== xO.MoveRelative || (this._wheelZAction = xO.MoveRelative, this._wheelZActionCoordinate = OO)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== xO.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(OO) {
          null === OO && this._wheelXAction !== xO.RotateRelative || (this._wheelXAction = xO.RotateRelative, this._wheelXActionCoordinate = OO)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== xO.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(OO) {
          null === OO && this._wheelYAction !== xO.RotateRelative || (this._wheelYAction = xO.RotateRelative, this._wheelYActionCoordinate = OO)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== xO.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(OO) {
          null === OO && this._wheelZAction !== xO.RotateRelative || (this._wheelZAction = xO.RotateRelative, this._wheelZActionCoordinate = OO)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== xO.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(OO) {
          null === OO && this._wheelXAction !== xO.MoveScene || (this._wheelXAction = xO.MoveScene, this._wheelXActionCoordinate = OO)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== xO.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(OO) {
          null === OO && this._wheelYAction !== xO.MoveScene || (this._wheelYAction = xO.MoveScene, this._wheelYActionCoordinate = OO)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== xO.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(OO) {
          null === OO && this._wheelZAction !== xO.MoveScene || (this._wheelZAction = xO.MoveScene, this._wheelZActionCoordinate = OO)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== xO.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.Qv(0), this._rotateRelative.Qv(0), this._moveScene.Qv(0), this._updateCamera(), this.camera.iG().useRightHandedSystem && (this._moveRelative.z *= -1);
          const OO = HO.d.Zero();
          this.camera.getViewMatrix().invertToRef(OO);
          const DO = HO.p.Zero();
          HO.p.TransformNormalToRef(this._moveRelative, OO, DO), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(DO), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(OO, DO, MO) {
          if (0 === OO) return;
          if (null === DO || null === MO) return;
          let TO = null;
          switch (DO) {
            case xO.MoveRelative:
              TO = this._moveRelative;
              break;
            case xO.RotateRelative:
              TO = this._rotateRelative;
              break;
            case xO.MoveScene:
              TO = this._moveScene
          }
          switch (MO) {
            case 0:
              TO.set(OO, 0, 0);
              break;
            case 1:
              TO.set(0, OO, 0);
              break;
            case 2:
              TO.set(0, 0, OO)
          }
        }
      }, (() => {
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(zO[Symbol.metadata] ?? null) : void 0;
        DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], aO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], (0, TO.j)(OO, null, DO, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXMoveRelative" in OO,
            set: (OO, DO) => {
              OO.wheelXMoveRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, MO, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYMoveRelative" in OO,
            set: (OO, DO) => {
              OO.wheelYMoveRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, IO, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZMoveRelative" in OO,
            set: (OO, DO) => {
              OO.wheelZMoveRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, uO, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXRotateRelative" in OO,
            set: (OO, DO) => {
              OO.wheelXRotateRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, kO, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYRotateRelative" in OO,
            set: (OO, DO) => {
              OO.wheelYRotateRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, aO, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZRotateRelative" in OO,
            set: (OO, DO) => {
              OO.wheelZRotateRelative = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, QO, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXMoveScene" in OO,
            set: (OO, DO) => {
              OO.wheelXMoveScene = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, LO, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYMoveScene" in OO,
            set: (OO, DO) => {
              OO.wheelYMoveScene = DO
            }
          },
          metadata: HO
        }, null, EO), (0, TO.j)(OO, null, gO, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZMoveScene" in OO,
            set: (OO, DO) => {
              OO.wheelZMoveScene = DO
            }
          },
          metadata: HO
        }, null, EO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    uO.b.FreeCameraMouseWheelInput = XO;
    let pO = (() => {
      var OO;
      let DO, MO, IO = [],
        uO = [],
        kO = [],
        QO = [];
      return OO = class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = OO, this.touchAngularSensibility = (0, TO.m)(this, IO, 2e5), this.touchMoveSensibility = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 250)), this.singleFingerRotate = ((0, TO.m)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = aO.f.IsSafari()
        }
        attachControl(OO) {
          OO = aO.f.BackCompatCameraNoPreventDefault(arguments);
          let DO = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = MO => {
              const TO = MO.event,
                SO = "mouse" === TO.pointerType || this._isSafari && "undefined" === typeof TO.pointerType;
              if (this.allowMouse || !SO)
                if (MO.type === gO.e.POINTERDOWN) {
                  if (OO || TO.preventDefault(), this._pointerPressed.push(TO.pointerId), 1 !== this._pointerPressed.length) return;
                  DO = {
                    x: TO.clientX,
                    y: TO.clientY
                  }
                } else if (MO.type === gO.e.POINTERUP) {
                OO || TO.preventDefault();
                const MO = this._pointerPressed.indexOf(TO.pointerId);
                if (-1 === MO) return;
                if (this._pointerPressed.splice(MO, 1), 0 != MO) return;
                DO = null, this._offsetX = null, this._offsetY = null
              } else if (MO.type === gO.e.POINTERMOVE) {
                if (OO || TO.preventDefault(), !DO) return;
                if (0 != this._pointerPressed.indexOf(TO.pointerId)) return;
                this._offsetX = TO.clientX - DO.x, this._offsetY = -(TO.clientY - DO.y)
              }
            }), this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._pointerInput, gO.e.POINTERDOWN | gO.e.POINTERUP | gO.e.POINTERMOVE), this._onLostFocus) {
            const OO = this.camera.Dp().getInputElement();
            OO && OO.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const OO = this.camera.Dp().getInputElement();
              OO && OO.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const OO = this.camera,
            DO = OO.movement.input,
            MO = DO.getEntry("touch", "rotate"),
            TO = DO.getEntry("touch", "translate"),
            SO = OO._calculateHandednessMultiplier(),
            IO = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (MO) {
            const DO = MO.sensitivity ?? 1 / this.touchAngularSensibility;
            OO.cameraRotation.y = this._offsetX * SO * DO, IO && (OO.cameraRotation.x = -this._offsetY * SO * DO)
          }
          if (!IO && TO) {
            const DO = OO._computeLocalCameraSpeed(),
              MO = TO.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              SO = HO.i.rK[0];
            SO.EMO(0, 0, DO * this._offsetY * MO), HO.d.RotationYawPitchRollToRef(OO.rotation.y, OO.rotation.x, 0, OO._cameraRotationMatrix), HO.p.TransformCoordinatesToRef(SO, OO._cameraRotationMatrix, SO), OO.cameraDirection.addInPlace(SO)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "touchAngularSensibility" in OO,
            get: OO => OO.touchAngularSensibility,
            set: (OO, DO) => {
              OO.touchAngularSensibility = DO
            }
          },
          metadata: HO
        }, IO, uO), (0, TO.j)(null, null, MO, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "touchMoveSensibility" in OO,
            get: OO => OO.touchMoveSensibility,
            set: (OO, DO) => {
              OO.touchMoveSensibility = DO
            }
          },
          metadata: HO
        }, kO, QO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    uO.b.FreeCameraTouchInput = pO;
    var wO, CO, ZO, KO = MO(43074);
    class UO extends uO.e {
      constructor(OO) {
        super(OO), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new QO), this
      }
      addMouse() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new zO(OO), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new XO, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new pO), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(wO = UO.prototype).addDeviceOrientation ?? (wO.addDeviceOrientation = (0, KO.h)("FreeCameraInputsManager", "addDeviceOrientation")), (CO = UO.prototype).addVirtualJoystick ?? (CO.addVirtualJoystick = (0, KO.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ZO = UO.prototype).addGamepad ?? (ZO.addGamepad = (0, KO.h)("FreeCameraInputsManager", "addGamepad"));
    var sO = MO(43088),
      AO = MO(43214);
    let RO = (() => {
        var OO;
        let DO, MO, uO, kO, QO = IO.d,
          LO = [],
          gO = [],
          zO = [],
          EO = [],
          PO = [],
          xO = [],
          XO = [],
          pO = [];
        return OO = class extends QO {
          get angularSensibility() {
            const OO = this.inputs.attached.mouse;
            return OO ? OO.angularSensibility : 0
          }
          set angularSensibility(OO) {
            const DO = this.inputs.attached.mouse;
            DO && (DO.angularSensibility = OO)
          }
          get keysUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUp : []
          }
          set keysUp(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysUp = OO)
          }
          get keysUpward() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUpward : []
          }
          set keysUpward(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysUpward = OO)
          }
          get keysDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDown : []
          }
          set keysDown(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysDown = OO)
          }
          get keysDownward() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDownward : []
          }
          set keysDownward(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysDownward = OO)
          }
          get keysLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysLeft : []
          }
          set keysLeft(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysLeft = OO)
          }
          get keysRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRight : []
          }
          set keysRight(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRight = OO)
          }
          get keysRotateLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateLeft : []
          }
          set keysRotateLeft(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRotateLeft = OO)
          }
          get keysRotateRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateRight : []
          }
          set keysRotateRight(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRotateRight = OO)
          }
          get keysRotateUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateUp : []
          }
          set keysRotateUp(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRotateUp = OO)
          }
          get keysRotateDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateDown : []
          }
          set keysRotateDown(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRotateDown = OO)
          }
          constructor(OO, DO, MO) {
            var SO;
            super(OO, DO, MO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), SO = this, this.ellipsoid = (0, TO.m)(this, LO, new HO.p(.5, 1, .5)), this.ellipsoidOffset = ((0, TO.m)(this, gO), (0, TO.m)(this, zO, new HO.p(0, 0, 0))), this.checkCollisions = ((0, TO.m)(this, EO), (0, TO.m)(this, PO, !1)), this.applyGravity = ((0, TO.m)(this, xO), (0, TO.m)(this, XO, !1)), this.inputs = (0, TO.m)(this, pO), this._needMoveForGravity = !1, this._oldPosition = HO.p.Zero(), this._diffPosition = HO.p.Zero(), this._newPosition = HO.p.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(OO, DO) {
              let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              SO._newPosition.lF(DO), SO._newPosition.subtractToRef(SO._oldPosition, SO._diffPosition), SO._diffPosition.length() > sO.d.CollisionsEpsilon && (SO.position.addToRef(SO._diffPosition, SO._deferredPositionUpdate), SO._deferOnly ? SO._deferredUpdated = !0 : SO.position.lF(SO._deferredPositionUpdate), SO.ZE && MO && SO.ZE(MO))
            }, this.inputs = new UO(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(OO, DO) {
            DO = aO.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(DO)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new HO.p(0, 0, 0), this.cameraRotation = new HO.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(OO) {
            this._collisionMask = isNaN(OO) ? -1 : OO
          }
          _collideWithWorld(OO) {
            let DO;
            DO = this.parent ? HO.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, DO.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const MO = this.iG().collisionCoordinator;
            this._collider || (this._collider = MO.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let TO = OO;
            this.applyGravity && (TO = OO.add(this.iG().gravity)), MO.getNewPosition(this._oldPosition, TO, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = HO.p.Zero(), this._transformedDirection = HO.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(OO) {
            this._needMoveForGravity = OO
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.iG().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, SO.I)()], MO = [(0, SO.I)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: OO => "ellipsoid" in OO,
              get: OO => OO.ellipsoid,
              set: (OO, DO) => {
                OO.ellipsoid = DO
              }
            },
            metadata: HO
          }, LO, gO), (0, TO.j)(null, null, MO, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "ellipsoidOffset" in OO,
              get: OO => OO.ellipsoidOffset,
              set: (OO, DO) => {
                OO.ellipsoidOffset = DO
              }
            },
            metadata: HO
          }, zO, EO), (0, TO.j)(null, null, uO, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: OO => "checkCollisions" in OO,
              get: OO => OO.checkCollisions,
              set: (OO, DO) => {
                OO.checkCollisions = DO
              }
            },
            metadata: HO
          }, PO, xO), (0, TO.j)(null, null, kO, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: OO => "applyGravity" in OO,
              get: OO => OO.applyGravity,
              set: (OO, DO) => {
                OO.applyGravity = DO
              }
            },
            metadata: HO
          }, XO, pO), HO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HO
          })
        })(), OO
      })(),
      jO = !1;
    jO || (jO = !0, (0, AO.d)("BABYLON.FreeCamera", RO))
  },
  43682: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => ZO,
      h: () => sO
    });
    var TO = MO(43256),
      SO = MO(43360),
      HO = MO(43635),
      IO = MO(43688),
      uO = MO(43531),
      kO = MO(43247),
      aO = MO(43316),
      QO = MO(43183),
      LO = MO(43599),
      gO = MO(43592),
      zO = MO(43580),
      EO = MO(43571),
      PO = MO(43607);
    const xO = {
      effect: null,
      subMesh: null
    };
    class XO extends gO.e {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(OO, DO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new QO.d, this._cachedWorldViewProjectionMatrix = new QO.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = MO, this._options = {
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
          ...TO
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(OO) {
        this._shaderPath = OO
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
      _checkUniform(OO) {
        -1 === this._options.uniforms.indexOf(OO) && this._options.uniforms.push(OO)
      }
      setTexture(OO, DO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._textures[OO] = DO, this
      }
      setInternalTexture(OO, DO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._internalTextures[OO] = DO, this
      }
      removeTexture(OO) {
        delete this._textures[OO]
      }
      setTextureArray(OO, DO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._checkUniform(OO), this._textureArrays[OO] = DO, this
      }
      setExternalTexture(OO, DO) {
        return -1 === this._options.externalTextures.indexOf(OO) && this._options.externalTextures.push(OO), this._externalTextures[OO] = DO, this
      }
      setFloat(OO, DO) {
        return this._checkUniform(OO), this._floats[OO] = DO, this
      }
      setInt(OO, DO) {
        return this._checkUniform(OO), this._ints[OO] = DO, this
      }
      setUInt(OO, DO) {
        return this._checkUniform(OO), this._uints[OO] = DO, this
      }
      setFloats(OO, DO) {
        return this._checkUniform(OO), this._floatsArrays[OO] = DO, this
      }
      setColor3(OO, DO) {
        return this._checkUniform(OO), this._colors3[OO] = DO, this
      }
      setColor3Array(OO, DO) {
        return this._checkUniform(OO), this._colors3Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b), OO)), []), this
      }
      setColor4(OO, DO) {
        return this._checkUniform(OO), this._colors4[OO] = DO, this
      }
      setColor4Array(OO, DO) {
        return this._checkUniform(OO), this._colors4Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b, DO.a), OO)), []), this
      }
      setVector2(OO, DO) {
        return this._checkUniform(OO), this._vectors2[OO] = DO, this
      }
      setVector3(OO, DO) {
        return this._checkUniform(OO), this._vectors3[OO] = DO, this
      }
      setVector4(OO, DO) {
        return this._checkUniform(OO), this._vectors4[OO] = DO, this
      }
      setQuaternion(OO, DO) {
        return this._checkUniform(OO), this._quaternions[OO] = DO, this
      }
      setQuaternionArray(OO, DO) {
        return this._checkUniform(OO), this._quaternionsArrays[OO] = DO.reduce(((OO, DO) => (DO.toArray(OO, OO.length), OO)), []), this
      }
      setMatrix(OO, DO) {
        return this._checkUniform(OO), this._matrices[OO] = DO, this
      }
      setMatrices(OO, DO) {
        this._checkUniform(OO);
        const MO = new Float32Array(16 * DO.length);
        for (let TO = 0; TO < DO.length; TO++) {
          DO[TO].copyToArray(MO, 16 * TO)
        }
        return this._matrixArrays[OO] = MO, this
      }
      setMatrix3x3(OO, DO) {
        return this._checkUniform(OO), this._matrices3x3[OO] = DO, this
      }
      setMatrix2x2(OO, DO) {
        return this._checkUniform(OO), this._matrices2x2[OO] = DO, this
      }
      setArray2(OO, DO) {
        return this._checkUniform(OO), this._vectors2Arrays[OO] = DO, this
      }
      setArray3(OO, DO) {
        return this._checkUniform(OO), this._vectors3Arrays[OO] = DO, this
      }
      setArray4(OO, DO) {
        return this._checkUniform(OO), this._vectors4Arrays[OO] = DO, this
      }
      setUniformBuffer(OO, DO) {
        return -1 === this._options.uniformBuffers.indexOf(OO) && this._options.uniformBuffers.push(OO), this._uniformBuffers[OO] = DO, this
      }
      setTextureSampler(OO, DO) {
        return -1 === this._options.samplerObjects.indexOf(OO) && this._options.samplerObjects.push(OO), this._textureSamplers[OO] = DO, this
      }
      setStorageBuffer(OO, DO) {
        return -1 === this._options.storageBuffers.indexOf(OO) && this._options.storageBuffers.push(OO), this._storageBuffers[OO] = DO, this
      }
      setDefine(OO, DO) {
        const MO = OO.trimEnd() + " ",
          TO = this.options.defines.findIndex((DO => DO === OO || DO.startsWith(MO)));
        return TO >= 0 && this.options.defines.splice(TO, 1), ("boolean" !== typeof DO || DO) && this.options.defines.push(MO + DO), this
      }
      isReadyForSubMesh(OO, DO, MO) {
        return this.isReady(OO, MO, DO)
      }
      isReady(OO, DO, MO) {
        const TO = MO && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const OO = TO ? MO._drawWrapper : this._drawWrapper;
          if (OO.effect && OO._wasPreviouslyReady && OO._wasPreviouslyUsingInstances === DO) return !0
        }
        const HO = this.iG(),
          IO = HO.Dp(),
          uO = [],
          kO = [];
        let QO = null,
          gO = this._shaderPath,
          XO = this._options.uniforms,
          pO = this._options.uniformBuffers,
          wO = this._options.samplers;
        IO.getCaps().multiview && HO.activeCamera && HO.activeCamera.outputRenderTarget && HO.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, uO.push("#define MULTIVIEW"), -1 !== XO.indexOf("viewProjection") && -1 === XO.indexOf("viewProjectionR") && XO.push("viewProjectionR"));
        for (let SO = 0; SO < this._options.defines.length; SO++) {
          const OO = 0 === this._options.defines[SO].indexOf("#define") ? this._options.defines[SO] : `#define ${this._options.defines[SO]}`;
          uO.push(OO)
        }
        for (let SO = 0; SO < this._options.attributes.length; SO++) kO.push(this._options.attributes[SO]);
        if (OO && OO.isVerticesDataPresent(SO.l.ColorKind) && (-1 === kO.indexOf(SO.l.ColorKind) && kO.push(SO.l.ColorKind), uO.push("#define VERTEXCOLOR")), DO && (uO.push("#define INSTANCES"), (0, EO.ob)(kO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (uO.push("#define THIN_INSTANCES"), OO && OO.isVerticesDataPresent(SO.l.ColorInstanceKind) && (kO.push(SO.l.ColorInstanceKind), uO.push("#define INSTANCESCOLOR")))), OO && OO.useBones && OO.computeBonesUsingShaders && OO.skeleton) {
          kO.push(SO.l.MatricesIndicesKind), kO.push(SO.l.MatricesWeightsKind), OO.numBoneInfluencers > 4 && (kO.push(SO.l.MatricesIndicesExtraKind), kO.push(SO.l.MatricesWeightsExtraKind));
          const DO = OO.skeleton;
          uO.push("#define NUM_BONE_INFLUENCERS " + OO.numBoneInfluencers), QO = new LO.b, QO.addCPUSkinningFallback(0, OO), DO.isUsingTextureForMatrices ? (uO.push("#define BONETEXTURE"), -1 === XO.indexOf("boneTextureInfo") && XO.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (uO.push("#define BonesPerMesh " + (DO.bones.length + 1)), -1 === XO.indexOf("mBones") && XO.push("mBones"))
        } else uO.push("#define NUM_BONE_INFLUENCERS 0");
        let CO = 0;
        const ZO = OO ? OO.morphTargetManager : null;
        if (ZO) {
          const DO = -1 !== uO.indexOf("#define UV1"),
            MO = -1 !== uO.indexOf("#define UV2"),
            TO = -1 !== uO.indexOf("#define TANGENT"),
            SO = -1 !== uO.indexOf("#define NORMAL"),
            HO = -1 !== uO.indexOf("#define VERTEXCOLOR");
          CO = (0, EO.O)(ZO, uO, kO, OO, !0, SO, TO, DO, MO, HO), ZO.isUsingTextureForTargets && (-1 === XO.indexOf("morphTargetTextureIndices") && XO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), CO > 0 && (XO = XO.slice(), XO.push("morphTargetInfluences"), XO.push("morphTargetCount"), XO.push("morphTargetTextureInfo"), XO.push("morphTargetTextureIndices"))
        } else uO.push("#define NUM_MORPH_INFLUENCERS 0");
        if (OO) {
          const MO = OO.bakedVertexAnimationManager;
          MO && MO.isEnabled && (uO.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === XO.indexOf("bakedVertexAnimationSettings") && XO.push("bakedVertexAnimationSettings"), -1 === XO.indexOf("bakedVertexAnimationTextureSizeInverted") && XO.push("bakedVertexAnimationTextureSizeInverted"), -1 === XO.indexOf("bakedVertexAnimationTime") && XO.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), DO && kO.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const SO in this._textures)
          if (!this._textures[SO].isReady()) return !1;
        for (const SO in this._internalTextures)
          if (!this._internalTextures[SO].isReady) return !1;
        OO && this.needAlphaTestingForMesh(OO) && uO.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, zO.c)(XO), (0, zO.m)(this, HO, uO)), HO.fogEnabled && OO?.applyFog && HO.fogMode !== aO.f.FOGMODE_NONE && (uO.push("#define FOG"), -1 === XO.indexOf("view") && XO.push("view"), -1 === XO.indexOf("vFogInfos") && XO.push("vFogInfos"), -1 === XO.indexOf("vFogColor") && XO.push("vFogColor")), this._useLogarithmicDepth && (uO.push("#define LOGARITHMICDEPTH"), -1 === XO.indexOf("logarithmicDepthConstant") && XO.push("logarithmicDepthConstant"));
        const KO = MO ? MO.getRenderingMesh() : OO;
        if (KO && this.useVertexPulling) {
          const OO = KO.geometry;
          OO && (this._vertexPullingMetadata = (0, PO.f)(OO), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((OO, DO) => {
            XO.push(`vp_${DO}_info`)
          }))), uO.push("#define USE_VERTEX_PULLING");
          const DO = KO.geometry?.getIndexBuffer();
          DO && !KO.isUnIndexed && (uO.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), DO.is32Bits && uO.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (XO = XO.slice(), pO = pO.slice(), wO = wO.slice(), gO = this.customShaderNameResolve(this.name, XO, pO, wO, uO, kO));
        const UO = TO ? MO._getDrawWrapper(void 0, !0) : this._drawWrapper,
          sO = UO?.effect ?? null,
          AO = UO?.defines ?? null,
          RO = uO.join("\n");
        let jO = sO;
        return AO !== RO && (jO = IO.createEffect(gO, {
          attributes: kO,
          uniformsNames: XO,
          uniformBuffersNames: pO,
          samplers: wO,
          defines: RO,
          fallbacks: QO,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: CO
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, IO), TO ? MO.setEffect(jO, RO, this._materialContext) : UO && UO.setEffect(jO, RO), this._onEffectCreatedObservable && (xO.effect = jO, xO.subMesh = MO ?? OO?.IU[0] ?? null, this._onEffectCreatedObservable.notifyObservers(xO))), UO._wasPreviouslyUsingInstances = !!DO, !!jO?.isReady() && (sO !== jO && HO.resetCachedMaterial(), UO._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(OO, DO) {
        const MO = DO ?? this.getEffect();
        if (!MO) return;
        const TO = this._options.uniforms; - 1 !== TO.indexOf("world") && MO.setMatrix("world", OO);
        const SO = this.iG(); - 1 !== TO.indexOf("worldView") && (OO.multiplyToRef(SO.getViewMatrix(), this._cachedWorldViewMatrix), MO.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== TO.indexOf("worldViewProjection") && (OO.multiplyToRef(SO.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), MO.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== TO.indexOf("view") && MO.setMatrix("view", SO.getViewMatrix())
      }
      bindForSubMesh(OO, DO, MO) {
        this.bind(OO, DO, MO._drawWrapperOverride?.effect, MO)
      }
      bind(OO, DO, MO, TO) {
        const SO = TO && this._storeEffectOnSubMeshes,
          HO = MO ?? (SO ? TO.effect : this.getEffect());
        if (!HO) return;
        const IO = this.iG();
        this._activeEffect = HO, this.bindOnlyWorldMatrix(OO, MO);
        const uO = this._options.uniformBuffers;
        let kO = !1;
        if (HO && uO && uO.length > 0 && IO.Dp().supportsUniformBuffers)
          for (let QO = 0; QO < uO.length; ++QO) {
            switch (uO[QO]) {
              case "Mesh":
                DO && (DO.getMeshUniformBuffer().bindToEffect(HO, "Mesh"), DO.transferToEffect(OO));
                break;
              case "Scene":
                (0, EO.y)(HO, IO.getSceneUniformBuffer()), IO.finalizeSceneUbo(), kO = !0
            }
          }
        const aO = DO && SO ? this._mustRebind(IO, HO, TO, DO.visibility) : IO.getCachedMaterial() !== this;
        if (HO && aO) {
          let OO;
          for (OO in kO || -1 === this._options.uniforms.indexOf("view") || HO.setMatrix("view", IO.getViewMatrix()), kO || -1 === this._options.uniforms.indexOf("projection") || HO.setMatrix("projection", IO.getProjectionMatrix()), kO || -1 === this._options.uniforms.indexOf("viewProjection") || (HO.setMatrix("viewProjection", IO.getTransformMatrix()), this._multiview && HO.setMatrix("viewProjectionR", IO._transformMatrixR)), IO.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && HO.setVector3("cameraPosition", IO.activeCamera.globalPosition), (0, EO.e)(DO, HO), (0, zO.g)(HO, this, IO), this._vertexPullingMetadata && (0, PO.c)(HO, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, EO.r)(SO ? TO.materialDefines : HO.defines, HO, IO), DO && (0, EO.i)(IO, DO, HO), this._textures) HO.setTexture(OO, this._textures[OO]);
          for (OO in this._internalTextures) HO._bindTexture(OO, this._internalTextures[OO]);
          for (OO in this._textureArrays) HO.setTextureArray(OO, this._textureArrays[OO]);
          for (OO in this._ints) HO.setInt(OO, this._ints[OO]);
          for (OO in this._uints) HO.setUInt(OO, this._uints[OO]);
          for (OO in this._floats) HO.setFloat(OO, this._floats[OO]);
          for (OO in this._floatsArrays) HO.setArray(OO, this._floatsArrays[OO]);
          for (OO in this._colors3) HO.setColor3(OO, this._colors3[OO]);
          for (OO in this._colors3Arrays) HO.setArray3(OO, this._colors3Arrays[OO]);
          for (OO in this._colors4) {
            const DO = this._colors4[OO];
            HO.setFloat4(OO, DO.r, DO.g, DO.b, DO.a)
          }
          for (OO in this._colors4Arrays) HO.setArray4(OO, this._colors4Arrays[OO]);
          for (OO in this._vectors2) HO.setVector2(OO, this._vectors2[OO]);
          for (OO in this._vectors3) HO.setVector3(OO, this._vectors3[OO]);
          for (OO in this._vectors4) HO.setVector4(OO, this._vectors4[OO]);
          for (OO in this._quaternions) HO.setQuaternion(OO, this._quaternions[OO]);
          for (OO in this._matrices) HO.setMatrix(OO, this._matrices[OO]);
          for (OO in this._matrixArrays) HO.setMatrices(OO, this._matrixArrays[OO]);
          for (OO in this._matrices3x3) HO.setMatrix3x3(OO, this._matrices3x3[OO]);
          for (OO in this._matrices2x2) HO.setMatrix2x2(OO, this._matrices2x2[OO]);
          for (OO in this._vectors2Arrays) HO.setArray2(OO, this._vectors2Arrays[OO]);
          for (OO in this._vectors3Arrays) HO.setArray3(OO, this._vectors3Arrays[OO]);
          for (OO in this._vectors4Arrays) HO.setArray4(OO, this._vectors4Arrays[OO]);
          for (OO in this._quaternionsArrays) HO.setArray4(OO, this._quaternionsArrays[OO]);
          for (OO in this._uniformBuffers) {
            const DO = this._uniformBuffers[OO].getBuffer();
            DO && HO.bindUniformBuffer(DO, OO)
          }
          const MO = IO.Dp(),
            uO = MO.setExternalTexture;
          if (uO)
            for (OO in this._externalTextures) uO.call(MO, OO, this._externalTextures[OO]);
          const aO = MO.setTextureSampler;
          if (aO)
            for (OO in this._textureSamplers) aO.call(MO, OO, this._textureSamplers[OO]);
          const QO = MO.setStorageBuffer;
          if (QO)
            for (OO in this._storageBuffers) QO.call(MO, OO, this._storageBuffers[OO])
        }
        if (HO && DO && (aO || !this.isFrozen)) {
          (0, EO.v)(DO, HO), DO.morphTargetManager && DO.morphTargetManager.isUsingTextureForTargets && DO.morphTargetManager._bind(HO);
          const OO = DO.bakedVertexAnimationManager;
          if (OO && OO.isEnabled) {
            const OO = SO ? TO._drawWrapper : this._drawWrapper;
            DO.bakedVertexAnimationManager?.bind(HO, !!OO._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(DO, HO, TO)
      }
      getActiveTextures() {
        const OO = super.getActiveTextures();
        for (const DO in this._textures) OO.push(this._textures[DO]);
        for (const DO in this._textureArrays) {
          const MO = this._textureArrays[DO];
          for (let DO = 0; DO < MO.length; DO++) OO.push(MO[DO])
        }
        return OO
      }
      hasTexture(OO) {
        if (super.hasTexture(OO)) return !0;
        for (const MO in this._textures)
          if (this._textures[MO] === OO) return !0;
        const DO = OO.getInternalTexture();
        for (const MO in this._internalTextures)
          if (this._internalTextures[MO] === DO) return !0;
        for (const MO in this._textureArrays) {
          const DO = this._textureArrays[MO];
          for (let MO = 0; MO < DO.length; MO++)
            if (DO[MO] === OO) return !0
        }
        return !1
      }
      clone(OO) {
        const DO = kO.d.Clone((() => new XO(OO, this.iG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        DO.name = OO, DO.id = OO, "object" === typeof DO._shaderPath && (DO._shaderPath = {
          ...DO._shaderPath
        }), this._options = {
          ...this._options
        };
        const MO = Object.keys(this._options);
        for (const TO of MO) {
          const OO = this._options[TO];
          Array.isArray(OO) && (this._options[TO] = OO.slice(0))
        }
        this.stencil.copyTo(DO.stencil);
        for (const TO in this._textures) DO.setTexture(TO, this._textures[TO]);
        for (const TO in this._internalTextures) DO.setInternalTexture(TO, this._internalTextures[TO]);
        for (const TO in this._textureArrays) DO.setTextureArray(TO, this._textureArrays[TO]);
        for (const TO in this._externalTextures) DO.setExternalTexture(TO, this._externalTextures[TO]);
        for (const TO in this._ints) DO.setInt(TO, this._ints[TO]);
        for (const TO in this._uints) DO.setUInt(TO, this._uints[TO]);
        for (const TO in this._floats) DO.setFloat(TO, this._floats[TO]);
        for (const TO in this._floatsArrays) DO.setFloats(TO, this._floatsArrays[TO]);
        for (const TO in this._colors3) DO.setColor3(TO, this._colors3[TO]);
        for (const TO in this._colors3Arrays) DO._colors3Arrays[TO] = this._colors3Arrays[TO];
        for (const TO in this._colors4) DO.setColor4(TO, this._colors4[TO]);
        for (const TO in this._colors4Arrays) DO._colors4Arrays[TO] = this._colors4Arrays[TO];
        for (const TO in this._vectors2) DO.setVector2(TO, this._vectors2[TO]);
        for (const TO in this._vectors3) DO.setVector3(TO, this._vectors3[TO]);
        for (const TO in this._vectors4) DO.setVector4(TO, this._vectors4[TO]);
        for (const TO in this._quaternions) DO.setQuaternion(TO, this._quaternions[TO]);
        for (const TO in this._quaternionsArrays) DO._quaternionsArrays[TO] = this._quaternionsArrays[TO];
        for (const TO in this._matrices) DO.setMatrix(TO, this._matrices[TO]);
        for (const TO in this._matrixArrays) DO._matrixArrays[TO] = this._matrixArrays[TO].slice();
        for (const TO in this._matrices3x3) DO.setMatrix3x3(TO, this._matrices3x3[TO]);
        for (const TO in this._matrices2x2) DO.setMatrix2x2(TO, this._matrices2x2[TO]);
        for (const TO in this._vectors2Arrays) DO.setArray2(TO, this._vectors2Arrays[TO]);
        for (const TO in this._vectors3Arrays) DO.setArray3(TO, this._vectors3Arrays[TO]);
        for (const TO in this._vectors4Arrays) DO.setArray4(TO, this._vectors4Arrays[TO]);
        for (const TO in this._uniformBuffers) DO.setUniformBuffer(TO, this._uniformBuffers[TO]);
        for (const TO in this._textureSamplers) DO.setTextureSampler(TO, this._textureSamplers[TO]);
        for (const TO in this._storageBuffers) DO.setStorageBuffer(TO, this._storageBuffers[TO]);
        return DO
      }
      dispose(OO, DO, MO) {
        if (DO) {
          let OO;
          for (OO in this._textures) this._textures[OO].dispose();
          for (OO in this._internalTextures) this._internalTextures[OO].dispose();
          for (OO in this._textureArrays) {
            const DO = this._textureArrays[OO];
            for (let OO = 0; OO < DO.length; OO++) DO[OO].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(OO, DO, MO)
      }
      serialize() {
        const OO = kO.d.Serialize(this);
        let DO;
        for (DO in OO.customType = "BABYLON.ShaderMaterial", OO.uniqueId = this.uniqueId, OO.options = this._options, OO.shaderPath = this._shaderPath, OO.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, OO.stencil = this.stencil.serialize(), OO.textures = {}, this._textures) OO.textures[DO] = this._textures[DO].serialize();
        for (DO in OO.textureArrays = {}, this._textureArrays) {
          OO.textureArrays[DO] = [];
          const MO = this._textureArrays[DO];
          for (let TO = 0; TO < MO.length; TO++) OO.textureArrays[DO].push(MO[TO].serialize())
        }
        for (DO in OO.ints = {}, this._ints) OO.ints[DO] = this._ints[DO];
        for (DO in OO.uints = {}, this._uints) OO.uints[DO] = this._uints[DO];
        for (DO in OO.floats = {}, this._floats) OO.floats[DO] = this._floats[DO];
        for (DO in OO.floatsArrays = {}, this._floatsArrays) OO.floatsArrays[DO] = this._floatsArrays[DO];
        for (DO in OO.colors3 = {}, this._colors3) {
          const MO = this._colors3[DO];
          OO.colors3[DO] = [MO.r, MO.g, MO.b]
        }
        for (DO in OO.colors3Arrays = {}, this._colors3Arrays) OO.colors3Arrays[DO] = this._colors3Arrays[DO];
        for (DO in OO.colors4 = {}, this._colors4) {
          const MO = this._colors4[DO];
          OO.colors4[DO] = [MO.r, MO.g, MO.b, MO.a]
        }
        for (DO in OO.colors4Arrays = {}, this._colors4Arrays) OO.colors4Arrays[DO] = this._colors4Arrays[DO];
        for (DO in OO.vectors2 = {}, this._vectors2) {
          const MO = this._vectors2[DO];
          OO.vectors2[DO] = [MO.x, MO.y]
        }
        for (DO in OO.vectors3 = {}, this._vectors3) {
          const MO = this._vectors3[DO];
          OO.vectors3[DO] = [MO.x, MO.y, MO.z]
        }
        for (DO in OO.vectors4 = {}, this._vectors4) {
          const MO = this._vectors4[DO];
          OO.vectors4[DO] = [MO.x, MO.y, MO.z, MO.w]
        }
        for (DO in OO.quaternions = {}, this._quaternions) OO.quaternions[DO] = this._quaternions[DO].QMO();
        for (DO in OO.matrices = {}, this._matrices) OO.matrices[DO] = this._matrices[DO].QMO();
        for (DO in OO.matrixArray = {}, this._matrixArrays) OO.matrixArray[DO] = this._matrixArrays[DO];
        for (DO in OO.matrices3x3 = {}, this._matrices3x3) OO.matrices3x3[DO] = this._matrices3x3[DO];
        for (DO in OO.matrices2x2 = {}, this._matrices2x2) OO.matrices2x2[DO] = this._matrices2x2[DO];
        for (DO in OO.vectors2Arrays = {}, this._vectors2Arrays) OO.vectors2Arrays[DO] = this._vectors2Arrays[DO];
        for (DO in OO.vectors3Arrays = {}, this._vectors3Arrays) OO.vectors3Arrays[DO] = this._vectors3Arrays[DO];
        for (DO in OO.vectors4Arrays = {}, this._vectors4Arrays) OO.vectors4Arrays[DO] = this._vectors4Arrays[DO];
        for (DO in OO.quaternionsArrays = {}, this._quaternionsArrays) OO.quaternionsArrays[DO] = this._quaternionsArrays[DO];
        return OO
      }
    }
    XO.SnippetUrl = "https://snippet.babylonjs.com";
    var pO, wO, CO = MO(43074);
    class ZO extends HO.d {
      _isShaderMaterial(OO) {
        return !!OO && "ShaderMaterial" === OO.getClassName()
      }
      constructor(OO) {
        let DO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          HO = arguments.length > 5 ? arguments[5] : void 0,
          IO = arguments.length > 6 ? arguments[6] : void 0,
          uO = arguments.length > 7 ? arguments[7] : void 0;
        super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DO, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HO, this.useVertexAlpha = IO, this.color = new TO.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, DO && (this.color = DO.color.clone(), this.alpha = DO.alpha, this.useVertexColor = DO.useVertexColor, this.useVertexAlpha = DO.useVertexAlpha), this.intersectionThreshold = .1;
        const kO = {
          attributes: [SO.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? kO.defines.push("#define VERTEXALPHA") : kO.needAlphaBlending = !1, this.useVertexColor ? (kO.defines.push("#define VERTEXCOLOR"), kO.attributes.push(SO.l.ColorKind)) : (kO.uniforms.push("color"), this._color4 = new TO.e), uO) this.material = uO;
        else {
          this.iG().Dp().isWebGPU && !ZO.ForceGLSL && (this._shaderLanguage = 1), kO.shaderLanguage = this._shaderLanguage, kO.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([MO.e(401).then((() => MO(56459))), MO.e(404).then((() => MO(56464)))]) : await Promise.all([MO.e(391).then((() => MO(56468))), MO.e(394).then((() => MO(56476)))])
          };
          const OO = new XO("colorShader", this.iG(), "color", kO, !1);
          OO.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(OO)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(OO) {
        const DO = this.material;
        if (DO === OO) return;
        const MO = DO && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(OO), MO && DO?.dispose()
      }
      _setInternalMaterial(OO) {
        this._setMaterial(OO), this.material && (this.material.fillMode = uO.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(OO) {}
      _bind(OO, DO) {
        if (!this._geometry) return this;
        const MO = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DO, MO) : this._geometry._bind(DO, MO, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: OO,
            g: DO,
            b: MO
          } = this.color;
          this._color4.set(OO, DO, MO, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(OO, DO, MO) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const TO = this.iG().Dp();
        return this._unIndexed ? TO.drawArraysType(uO.e.LineListDrawMode, OO.verticesStart, OO.verticesCount, MO) : TO.drawElementsType(uO.e.LineListDrawMode, OO.indexStart, OO.indexCount, MO), this
      }
      dispose(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DO) && this.material?.dispose(!1, !1, !0), super.dispose(OO)
      }
      clone(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        if (DO && void 0 === DO._addToSceneRootNodes) {
          const MO = DO;
          return MO.source = this, new ZO(OO, this.iG(), MO.parent, MO.source, MO.doNotCloneChildren)
        }
        return new ZO(OO, this.iG(), DO, this, MO)
      }
      createInstance(OO) {
        const DO = new KO(OO, this);
        if (this.JTO) {
          DO.JTO = {};
          for (const OO in this.JTO) DO.JTO[OO] = this.JTO[OO]
        }
        return DO
      }
      serialize(OO) {
        super.serialize(OO), OO.color = this.color.QMO(), OO.alpha = this.alpha
      }
      static Parse(OO, DO) {
        const MO = new ZO(OO.name, DO);
        return MO.color = TO.c.FromArray(OO.color), MO.alpha = OO.alpha, MO
      }
    }
    ZO.ForceGLSL = !1;
    class KO extends IO.d {
      constructor(OO, DO) {
        super(OO, DO), this.intersectionThreshold = DO.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let UO = !1;

    function sO() {
      UO || (UO = !0, HO.d._LinesMeshParser = (OO, DO) => ZO.Parse(OO, DO))
    }(pO = ZO.prototype).enableEdgesRendering ?? (pO.enableEdgesRendering = (0, CO.h)("LinesMesh", "enableEdgesRendering")), (wO = KO.prototype).enableEdgesRendering ?? (wO.enableEdgesRendering = (0, CO.h)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);