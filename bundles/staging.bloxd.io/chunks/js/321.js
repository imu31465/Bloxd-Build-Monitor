export const id = 321;
export const ids = [321];
export const modules = {
  42478: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => vO
    });
    var kO = EO(42254),
      LO = EO(42259),
      zO = EO(42213),
      nO = EO(42483),
      dO = EO(42519),
      BO = EO(42445),
      HO = EO(42358);
    let QO = (() => {
      var OO;
      let yO, EO, nO, dO, QO, hO, VO, tO, gO, wO, bO, DO = [],
        UO = [],
        RO = [],
        KO = [],
        cO = [],
        FO = [],
        fO = [],
        GO = [],
        ZO = [],
        vO = [],
        JO = [],
        pO = [],
        mO = [],
        jO = [],
        sO = [],
        oO = [],
        iO = [],
        lO = [],
        TO = [],
        uO = [],
        qO = [],
        xO = [];
      return OO = class {
        constructor() {
          this.keysUp = (0, kO.p)(this, DO, [38]), this.keysUpward = ((0, kO.p)(this, UO), (0, kO.p)(this, RO, [33])), this.keysDown = ((0, kO.p)(this, KO), (0, kO.p)(this, cO, [40])), this.keysDownward = ((0, kO.p)(this, FO), (0, kO.p)(this, fO, [34])), this.keysLeft = ((0, kO.p)(this, GO), (0, kO.p)(this, ZO, [37])), this.keysRight = ((0, kO.p)(this, vO), (0, kO.p)(this, JO, [39])), this.rotationSpeed = ((0, kO.p)(this, pO), (0, kO.p)(this, mO, .5)), this.keysRotateLeft = ((0, kO.p)(this, jO), (0, kO.p)(this, sO, [])), this.keysRotateRight = ((0, kO.p)(this, oO), (0, kO.p)(this, iO, [])), this.keysRotateUp = ((0, kO.p)(this, lO), (0, kO.p)(this, TO, [])), this.keysRotateDown = ((0, kO.p)(this, uO), (0, kO.p)(this, qO, [])), this._keys = ((0, kO.p)(this, xO), new Array)
        }
        attachControl(OO) {
          OO = HO.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.p_(), this._engine = this._scene.IU(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((yO => {
            const EO = yO.event;
            if (!EO.metaKey)
              if (yO.type === BO.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(EO.keyCode) || -1 !== this.keysDown.indexOf(EO.keyCode) || -1 !== this.keysLeft.indexOf(EO.keyCode) || -1 !== this.keysRight.indexOf(EO.keyCode) || -1 !== this.keysUpward.indexOf(EO.keyCode) || -1 !== this.keysDownward.indexOf(EO.keyCode) || -1 !== this.keysRotateLeft.indexOf(EO.keyCode) || -1 !== this.keysRotateRight.indexOf(EO.keyCode) || -1 !== this.keysRotateUp.indexOf(EO.keyCode) || -1 !== this.keysRotateDown.indexOf(EO.keyCode)) {
                  -1 === this._keys.indexOf(EO.keyCode) && this._keys.push(EO.keyCode), OO || EO.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(EO.keyCode) || -1 !== this.keysDown.indexOf(EO.keyCode) || -1 !== this.keysLeft.indexOf(EO.keyCode) || -1 !== this.keysRight.indexOf(EO.keyCode) || -1 !== this.keysUpward.indexOf(EO.keyCode) || -1 !== this.keysDownward.indexOf(EO.keyCode) || -1 !== this.keysRotateLeft.indexOf(EO.keyCode) || -1 !== this.keysRotateRight.indexOf(EO.keyCode) || -1 !== this.keysRotateUp.indexOf(EO.keyCode) || -1 !== this.keysRotateDown.indexOf(EO.keyCode)) {
              const yO = this._keys.indexOf(EO.keyCode);
              yO >= 0 && this._keys.splice(yO, 1), OO || EO.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const OO = this.camera,
              yO = OO.movement.input,
              EO = yO.getEntry("keyboard", "translate"),
              kO = yO.getEntry("keyboard", "rotate"),
              LO = kO?.sensitivity ?? 1,
              nO = OO._localDirection.xEO(0, 0, 0);
            for (let zO = 0; zO < this._keys.length; zO++) {
              const yO = this._keys[zO]; - 1 !== this.keysLeft.indexOf(yO) ? nO.x -= 1 : -1 !== this.keysUp.indexOf(yO) ? nO.z += 1 : -1 !== this.keysRight.indexOf(yO) ? nO.x += 1 : -1 !== this.keysDown.indexOf(yO) ? nO.z -= 1 : -1 !== this.keysUpward.indexOf(yO) ? nO.y += 1 : -1 !== this.keysDownward.indexOf(yO) ? nO.y -= 1 : -1 !== this.keysRotateLeft.indexOf(yO) ? kO && (OO.cameraRotation.y -= this._getLocalRotation() * LO) : -1 !== this.keysRotateRight.indexOf(yO) ? kO && (OO.cameraRotation.y += this._getLocalRotation() * LO) : -1 !== this.keysRotateUp.indexOf(yO) ? kO && (OO.cameraRotation.x -= this._getLocalRotation() * LO) : -1 !== this.keysRotateDown.indexOf(yO) && kO && (OO.cameraRotation.x += this._getLocalRotation() * LO)
            }
            if (EO && (0 !== nO.x || 0 !== nO.y || 0 !== nO.z)) {
              const yO = OO._computeLocalCameraSpeed() * (EO.sensitivity ?? 1);
              nO.normalize().scaleInPlace(yO), OO.p_().useRightHandedSystem && (nO.z *= -1), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), zO.p.TransformNormalToRef(nO, OO._cameraTransformMatrix, OO._transformedDirection), OO.cameraDirection.addInPlace(OO._transformedDirection)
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
        const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, LO.O)()], EO = [(0, LO.O)()], nO = [(0, LO.O)()], dO = [(0, LO.O)()], QO = [(0, LO.O)()], hO = [(0, LO.O)()], VO = [(0, LO.O)()], tO = [(0, LO.O)()], gO = [(0, LO.O)()], wO = [(0, LO.O)()], bO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUp" in OO,
            get: OO => OO.keysUp,
            set: (OO, yO) => {
              OO.keysUp = yO
            }
          },
          metadata: zO
        }, DO, UO), (0, kO.l)(null, null, EO, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUpward" in OO,
            get: OO => OO.keysUpward,
            set: (OO, yO) => {
              OO.keysUpward = yO
            }
          },
          metadata: zO
        }, RO, KO), (0, kO.l)(null, null, nO, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDown" in OO,
            get: OO => OO.keysDown,
            set: (OO, yO) => {
              OO.keysDown = yO
            }
          },
          metadata: zO
        }, cO, FO), (0, kO.l)(null, null, dO, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDownward" in OO,
            get: OO => OO.keysDownward,
            set: (OO, yO) => {
              OO.keysDownward = yO
            }
          },
          metadata: zO
        }, fO, GO), (0, kO.l)(null, null, QO, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysLeft" in OO,
            get: OO => OO.keysLeft,
            set: (OO, yO) => {
              OO.keysLeft = yO
            }
          },
          metadata: zO
        }, ZO, vO), (0, kO.l)(null, null, hO, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRight" in OO,
            get: OO => OO.keysRight,
            set: (OO, yO) => {
              OO.keysRight = yO
            }
          },
          metadata: zO
        }, JO, pO), (0, kO.l)(null, null, VO, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: OO => "rotationSpeed" in OO,
            get: OO => OO.rotationSpeed,
            set: (OO, yO) => {
              OO.rotationSpeed = yO
            }
          },
          metadata: zO
        }, mO, jO), (0, kO.l)(null, null, tO, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateLeft" in OO,
            get: OO => OO.keysRotateLeft,
            set: (OO, yO) => {
              OO.keysRotateLeft = yO
            }
          },
          metadata: zO
        }, sO, oO), (0, kO.l)(null, null, gO, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateRight" in OO,
            get: OO => OO.keysRotateRight,
            set: (OO, yO) => {
              OO.keysRotateRight = yO
            }
          },
          metadata: zO
        }, iO, lO), (0, kO.l)(null, null, wO, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateUp" in OO,
            get: OO => OO.keysRotateUp,
            set: (OO, yO) => {
              OO.keysRotateUp = yO
            }
          },
          metadata: zO
        }, TO, uO), (0, kO.l)(null, null, bO, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRotateDown" in OO,
            get: OO => OO.keysRotateDown,
            set: (OO, yO) => {
              OO.keysRotateDown = yO
            }
          },
          metadata: zO
        }, qO, xO), zO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zO
        })
      })(), OO
    })();
    dO.e.FreeCameraKeyboardMoveInput = QO;
    var hO = EO(42057),
      VO = EO(42443);
    let tO = (() => {
      var OO;
      let yO, EO, zO = [],
        nO = [],
        dO = [],
        BO = [];
      return OO = class {
        _applyPointerRotation(OO, yO) {
          this._pointerConditions.button = this._currentActiveButton;
          const EO = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!EO || "rotate" !== EO.interaction) return;
          const kO = EO.nC ?? EO.sensitivity ?? 1 / this.angularSensibility,
            LO = EO.hC ?? EO.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += OO * kO, this.camera.cameraRotation.x += yO * LO
        }
        constructor() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = OO, this.buttons = (0, kO.p)(this, zO, [0, 1, 2]), this.angularSensibility = ((0, kO.p)(this, nO), (0, kO.p)(this, dO, 2e3)), this._pointerInput = (0, kO.p)(this, BO), this._previousPosition = null, this.onPointerMovedObservable = new hO.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(OO) {
          OO = HO.i.BackCompatCameraNoPreventDefault(arguments);
          const yO = this.camera.IU(),
            EO = yO.getInputElement();
          this._pointerInput || (this._pointerInput = kO => {
            const LO = kO.event,
              zO = "touch" === LO.pointerType;
            if (!this.touchEnabled && zO) return;
            if (kO.type !== VO.b.POINTERMOVE && -1 === this.buttons.indexOf(LO.button)) return;
            const nO = LO.target;
            if (kO.type === VO.b.POINTERDOWN) {
              if (zO && -1 !== this._activePointerId || !zO && -1 !== this._currentActiveButton) return;
              this._activePointerId = LO.pointerId;
              try {
                nO?.setPointerCapture(LO.pointerId)
              } catch (dO) {} - 1 === this._currentActiveButton && (this._currentActiveButton = LO.button), this._previousPosition = {
                x: LO.clientX,
                y: LO.clientY
              }, OO || (LO.preventDefault(), EO && EO.focus()), yO.isPointerLock && this._onMouseMove && this._onMouseMove(kO.event)
            } else if (kO.type === VO.b.POINTERUP) {
              if (zO && this._activePointerId !== LO.pointerId || !zO && this._currentActiveButton !== LO.button) return;
              try {
                nO?.releasePointerCapture(LO.pointerId)
              } catch (dO) {}
              this._currentActiveButton = -1, this._previousPosition = null, OO || LO.preventDefault(), this._activePointerId = -1
            } else if (kO.type === VO.b.POINTERMOVE && (this._activePointerId === LO.pointerId || !zO))
              if (yO.isPointerLock && this._onMouseMove) this._onMouseMove(kO.event);
              else if (this._previousPosition) {
              const yO = this.camera._calculateHandednessMultiplier(),
                EO = (LO.clientX - this._previousPosition.x) * yO,
                kO = (LO.clientY - this._previousPosition.y) * yO;
              this._allowCameraRotation && this._applyPointerRotation(EO, kO), this.onPointerMovedObservable.notifyObservers({
                offsetX: EO,
                offsetY: kO
              }), this._previousPosition = {
                x: LO.clientX,
                y: LO.clientY
              }, OO || LO.preventDefault()
            }
          }), this._onMouseMove = EO => {
            if (!yO.isPointerLock) return;
            const kO = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(EO.movementX * kO, EO.movementY * kO), this._previousPosition = null, OO || EO.preventDefault()
          }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._pointerInput, VO.b.POINTERDOWN | VO.b.POINTERUP | VO.b.POINTERMOVE), EO && (this._contextMenuBind = OO => this.onContextMenu(OO), EO.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(OO) {
          OO.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const OO = this.camera.IU().getInputElement();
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
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, LO.O)()], EO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: OO => "buttons" in OO,
            get: OO => OO.buttons,
            set: (OO, yO) => {
              OO.buttons = yO
            }
          },
          metadata: HO
        }, zO, nO), (0, kO.l)(null, null, EO, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "angularSensibility" in OO,
            get: OO => OO.angularSensibility,
            set: (OO, yO) => {
              OO.angularSensibility = yO
            }
          },
          metadata: HO
        }, dO, BO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    dO.e.FreeCameraMouseInput = tO;
    var gO = EO(42448);
    let wO = (() => {
      var OO;
      let yO, EO, zO, nO = [],
        dO = [],
        BO = [],
        QO = [],
        tO = [],
        wO = [];
      return OO = class {
        constructor() {
          this.wheelPrecisionX = (0, kO.p)(this, nO, 3), this.wheelPrecisionY = ((0, kO.p)(this, dO), (0, kO.p)(this, BO, 3)), this.wheelPrecisionZ = ((0, kO.p)(this, QO), (0, kO.p)(this, tO, 3)), this.onChangedObservable = ((0, kO.p)(this, wO), new hO.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(OO) {
          OO = HO.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = yO => {
            if (yO.type !== VO.b.POINTERWHEEL) return;
            const EO = yO.event,
              kO = EO.deltaMode === gO.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * kO * EO.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * kO * EO.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * kO * EO.deltaZ / this._normalize, EO.preventDefault && (OO || EO.preventDefault())
          }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._wheel, VO.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, LO.O)()], EO = [(0, LO.O)()], zO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionX" in OO,
            get: OO => OO.wheelPrecisionX,
            set: (OO, yO) => {
              OO.wheelPrecisionX = yO
            }
          },
          metadata: HO
        }, nO, dO), (0, kO.l)(null, null, EO, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionY" in OO,
            get: OO => OO.wheelPrecisionY,
            set: (OO, yO) => {
              OO.wheelPrecisionY = yO
            }
          },
          metadata: HO
        }, BO, QO), (0, kO.l)(null, null, zO, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecisionZ" in OO,
            get: OO => OO.wheelPrecisionZ,
            set: (OO, yO) => {
              OO.wheelPrecisionZ = yO
            }
          },
          metadata: HO
        }, tO, wO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    var bO;
    ! function(OO) {
      OO[OO.MoveRelative = 0] = "MoveRelative", OO[OO.RotateRelative = 1] = "RotateRelative", OO[OO.MoveScene = 2] = "MoveScene"
    }(bO || (bO = {}));
    let DO = (() => {
      var OO;
      let yO, EO, nO, dO, BO, HO, QO, hO, VO, tO = wO,
        gO = [];
      return OO = class extends tO {
        constructor() {
          super(...arguments), this.camera = (0, kO.p)(this, gO), this._moveRelative = zO.p.Zero(), this._rotateRelative = zO.p.Zero(), this._moveScene = zO.p.Zero(), this._wheelXAction = bO.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = bO.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(OO) {
          null === OO && this._wheelXAction !== bO.MoveRelative || (this._wheelXAction = bO.MoveRelative, this._wheelXActionCoordinate = OO)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== bO.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(OO) {
          null === OO && this._wheelYAction !== bO.MoveRelative || (this._wheelYAction = bO.MoveRelative, this._wheelYActionCoordinate = OO)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== bO.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(OO) {
          null === OO && this._wheelZAction !== bO.MoveRelative || (this._wheelZAction = bO.MoveRelative, this._wheelZActionCoordinate = OO)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== bO.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(OO) {
          null === OO && this._wheelXAction !== bO.RotateRelative || (this._wheelXAction = bO.RotateRelative, this._wheelXActionCoordinate = OO)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== bO.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(OO) {
          null === OO && this._wheelYAction !== bO.RotateRelative || (this._wheelYAction = bO.RotateRelative, this._wheelYActionCoordinate = OO)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== bO.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(OO) {
          null === OO && this._wheelZAction !== bO.RotateRelative || (this._wheelZAction = bO.RotateRelative, this._wheelZActionCoordinate = OO)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== bO.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(OO) {
          null === OO && this._wheelXAction !== bO.MoveScene || (this._wheelXAction = bO.MoveScene, this._wheelXActionCoordinate = OO)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== bO.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(OO) {
          null === OO && this._wheelYAction !== bO.MoveScene || (this._wheelYAction = bO.MoveScene, this._wheelYActionCoordinate = OO)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== bO.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(OO) {
          null === OO && this._wheelZAction !== bO.MoveScene || (this._wheelZAction = bO.MoveScene, this._wheelZActionCoordinate = OO)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== bO.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.H0(0), this._rotateRelative.H0(0), this._moveScene.H0(0), this._updateCamera(), this.camera.p_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const OO = zO.d.Zero();
          this.camera.getViewMatrix().invertToRef(OO);
          const yO = zO.p.Zero();
          zO.p.TransformNormalToRef(this._moveRelative, OO, yO), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(yO), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(OO, yO, EO) {
          if (0 === OO) return;
          if (null === yO || null === EO) return;
          let kO = null;
          switch (yO) {
            case bO.MoveRelative:
              kO = this._moveRelative;
              break;
            case bO.RotateRelative:
              kO = this._rotateRelative;
              break;
            case bO.MoveScene:
              kO = this._moveScene
          }
          switch (EO) {
            case 0:
              kO.set(OO, 0, 0);
              break;
            case 1:
              kO.set(0, OO, 0);
              break;
            case 2:
              kO.set(0, 0, OO)
          }
        }
      }, (() => {
        const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(tO[Symbol.metadata] ?? null) : void 0;
        yO = [(0, LO.O)()], EO = [(0, LO.O)()], nO = [(0, LO.O)()], dO = [(0, LO.O)()], BO = [(0, LO.O)()], HO = [(0, LO.O)()], QO = [(0, LO.O)()], hO = [(0, LO.O)()], VO = [(0, LO.O)()], (0, kO.l)(OO, null, yO, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXMoveRelative" in OO,
            set: (OO, yO) => {
              OO.wheelXMoveRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, EO, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYMoveRelative" in OO,
            set: (OO, yO) => {
              OO.wheelYMoveRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, nO, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZMoveRelative" in OO,
            set: (OO, yO) => {
              OO.wheelZMoveRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, dO, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXRotateRelative" in OO,
            set: (OO, yO) => {
              OO.wheelXRotateRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, BO, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYRotateRelative" in OO,
            set: (OO, yO) => {
              OO.wheelYRotateRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, HO, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZRotateRelative" in OO,
            set: (OO, yO) => {
              OO.wheelZRotateRelative = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, QO, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelXMoveScene" in OO,
            set: (OO, yO) => {
              OO.wheelXMoveScene = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, hO, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelYMoveScene" in OO,
            set: (OO, yO) => {
              OO.wheelYMoveScene = yO
            }
          },
          metadata: zO
        }, null, gO), (0, kO.l)(OO, null, VO, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelZMoveScene" in OO,
            set: (OO, yO) => {
              OO.wheelZMoveScene = yO
            }
          },
          metadata: zO
        }, null, gO), zO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zO
        })
      })(), OO
    })();
    dO.e.FreeCameraMouseWheelInput = DO;
    let UO = (() => {
      var OO;
      let yO, EO, nO = [],
        dO = [],
        BO = [],
        QO = [];
      return OO = class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = OO, this.touchAngularSensibility = (0, kO.p)(this, nO, 2e5), this.touchMoveSensibility = ((0, kO.p)(this, dO), (0, kO.p)(this, BO, 250)), this.singleFingerRotate = ((0, kO.p)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = HO.i.IsSafari()
        }
        attachControl(OO) {
          OO = HO.i.BackCompatCameraNoPreventDefault(arguments);
          let yO = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = EO => {
              const kO = EO.event,
                LO = "mouse" === kO.pointerType || this._isSafari && "undefined" === typeof kO.pointerType;
              if (this.allowMouse || !LO)
                if (EO.type === VO.b.POINTERDOWN) {
                  if (OO || kO.preventDefault(), this._pointerPressed.push(kO.pointerId), 1 !== this._pointerPressed.length) return;
                  yO = {
                    x: kO.clientX,
                    y: kO.clientY
                  }
                } else if (EO.type === VO.b.POINTERUP) {
                OO || kO.preventDefault();
                const EO = this._pointerPressed.indexOf(kO.pointerId);
                if (-1 === EO) return;
                if (this._pointerPressed.splice(EO, 1), 0 != EO) return;
                yO = null, this._offsetX = null, this._offsetY = null
              } else if (EO.type === VO.b.POINTERMOVE) {
                if (OO || kO.preventDefault(), !yO) return;
                if (0 != this._pointerPressed.indexOf(kO.pointerId)) return;
                this._offsetX = kO.clientX - yO.x, this._offsetY = -(kO.clientY - yO.y)
              }
            }), this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._pointerInput, VO.b.POINTERDOWN | VO.b.POINTERUP | VO.b.POINTERMOVE), this._onLostFocus) {
            const OO = this.camera.IU().getInputElement();
            OO && OO.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const OO = this.camera.IU().getInputElement();
              OO && OO.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const OO = this.camera,
            yO = OO.movement.input,
            EO = yO.getEntry("touch", "rotate"),
            kO = yO.getEntry("touch", "translate"),
            LO = OO._calculateHandednessMultiplier(),
            nO = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (EO) {
            const yO = EO.sensitivity ?? 1 / this.touchAngularSensibility;
            OO.cameraRotation.y = this._offsetX * LO * yO, nO && (OO.cameraRotation.x = -this._offsetY * LO * yO)
          }
          if (!nO && kO) {
            const yO = OO._computeLocalCameraSpeed(),
              EO = kO.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              LO = zO.k.mG[0];
            LO.xEO(0, 0, yO * this._offsetY * EO), zO.d.RotationYawPitchRollToRef(OO.rotation.y, OO.rotation.x, 0, OO._cameraRotationMatrix), zO.p.TransformCoordinatesToRef(LO, OO._cameraRotationMatrix, LO), OO.cameraDirection.addInPlace(LO)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, LO.O)()], EO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "touchAngularSensibility" in OO,
            get: OO => OO.touchAngularSensibility,
            set: (OO, yO) => {
              OO.touchAngularSensibility = yO
            }
          },
          metadata: zO
        }, nO, dO), (0, kO.l)(null, null, EO, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "touchMoveSensibility" in OO,
            get: OO => OO.touchMoveSensibility,
            set: (OO, yO) => {
              OO.touchMoveSensibility = yO
            }
          },
          metadata: zO
        }, BO, QO), zO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zO
        })
      })(), OO
    })();
    dO.e.FreeCameraTouchInput = UO;
    var RO, KO, cO, FO = EO(42109);
    class fO extends dO.h {
      constructor(OO) {
        super(OO), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new QO), this
      }
      addMouse() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new tO(OO), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new DO, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new UO), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(RO = fO.prototype).addDeviceOrientation ?? (RO.addDeviceOrientation = (0, FO.k)("FreeCameraInputsManager", "addDeviceOrientation")), (KO = fO.prototype).addVirtualJoystick ?? (KO.addVirtualJoystick = (0, FO.k)("FreeCameraInputsManager", "addVirtualJoystick")), (cO = fO.prototype).addGamepad ?? (cO.addGamepad = (0, FO.k)("FreeCameraInputsManager", "addGamepad"));
    var GO = EO(42122),
      ZO = EO(42246);
    let vO = (() => {
        var OO;
        let yO, EO, dO, BO, QO = nO.e,
          hO = [],
          VO = [],
          tO = [],
          gO = [],
          wO = [],
          bO = [],
          DO = [],
          UO = [];
        return OO = class extends QO {
          get angularSensibility() {
            const OO = this.inputs.attached.mouse;
            return OO ? OO.angularSensibility : 0
          }
          set angularSensibility(OO) {
            const yO = this.inputs.attached.mouse;
            yO && (yO.angularSensibility = OO)
          }
          get keysUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUp : []
          }
          set keysUp(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysUp = OO)
          }
          get keysUpward() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUpward : []
          }
          set keysUpward(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysUpward = OO)
          }
          get keysDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDown : []
          }
          set keysDown(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysDown = OO)
          }
          get keysDownward() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDownward : []
          }
          set keysDownward(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysDownward = OO)
          }
          get keysLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysLeft : []
          }
          set keysLeft(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysLeft = OO)
          }
          get keysRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRight : []
          }
          set keysRight(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRight = OO)
          }
          get keysRotateLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateLeft : []
          }
          set keysRotateLeft(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRotateLeft = OO)
          }
          get keysRotateRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateRight : []
          }
          set keysRotateRight(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRotateRight = OO)
          }
          get keysRotateUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateUp : []
          }
          set keysRotateUp(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRotateUp = OO)
          }
          get keysRotateDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRotateDown : []
          }
          set keysRotateDown(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRotateDown = OO)
          }
          constructor(OO, yO, EO) {
            var LO;
            super(OO, yO, EO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), LO = this, this.ellipsoid = (0, kO.p)(this, hO, new zO.p(.5, 1, .5)), this.ellipsoidOffset = ((0, kO.p)(this, VO), (0, kO.p)(this, tO, new zO.p(0, 0, 0))), this.checkCollisions = ((0, kO.p)(this, gO), (0, kO.p)(this, wO, !1)), this.applyGravity = ((0, kO.p)(this, bO), (0, kO.p)(this, DO, !1)), this.inputs = (0, kO.p)(this, UO), this._needMoveForGravity = !1, this._oldPosition = zO.p.Zero(), this._diffPosition = zO.p.Zero(), this._newPosition = zO.p.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(OO, yO) {
              let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              LO._newPosition.bS(yO), LO._newPosition.subtractToRef(LO._oldPosition, LO._diffPosition), LO._diffPosition.length() > GO.e.CollisionsEpsilon && (LO.position.addToRef(LO._diffPosition, LO._deferredPositionUpdate), LO._deferOnly ? LO._deferredUpdated = !0 : LO.position.bS(LO._deferredPositionUpdate), LO.Rg && EO && LO.Rg(EO))
            }, this.inputs = new fO(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(OO, yO) {
            yO = HO.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(yO)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new zO.p(0, 0, 0), this.cameraRotation = new zO.o(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(OO) {
            this._collisionMask = isNaN(OO) ? -1 : OO
          }
          _collideWithWorld(OO) {
            let yO;
            yO = this.parent ? zO.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, yO.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const EO = this.p_().collisionCoordinator;
            this._collider || (this._collider = EO.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let kO = OO;
            this.applyGravity && (kO = OO.add(this.p_().gravity)), EO.getNewPosition(this._oldPosition, kO, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = zO.p.Zero(), this._transformedDirection = zO.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.p_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, LO.N)()], EO = [(0, LO.N)()], dO = [(0, LO.O)()], BO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: OO => "ellipsoid" in OO,
              get: OO => OO.ellipsoid,
              set: (OO, yO) => {
                OO.ellipsoid = yO
              }
            },
            metadata: zO
          }, hO, VO), (0, kO.l)(null, null, EO, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "ellipsoidOffset" in OO,
              get: OO => OO.ellipsoidOffset,
              set: (OO, yO) => {
                OO.ellipsoidOffset = yO
              }
            },
            metadata: zO
          }, tO, gO), (0, kO.l)(null, null, dO, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: OO => "checkCollisions" in OO,
              get: OO => OO.checkCollisions,
              set: (OO, yO) => {
                OO.checkCollisions = yO
              }
            },
            metadata: zO
          }, wO, bO), (0, kO.l)(null, null, BO, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: OO => "applyGravity" in OO,
              get: OO => OO.applyGravity,
              set: (OO, yO) => {
                OO.applyGravity = yO
              }
            },
            metadata: zO
          }, DO, UO), zO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zO
          })
        })(), OO
      })(),
      JO = !1;
    JO || (JO = !0, (0, ZO.d)("BABYLON.FreeCamera", vO))
  },
  42696: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => cO,
      d: () => GO
    });
    var kO = EO(42297),
      LO = EO(42406),
      zO = EO(42660),
      nO = EO(42699),
      dO = EO(42549),
      BO = EO(42284),
      HO = EO(42353),
      QO = EO(42213),
      hO = EO(42623),
      VO = EO(42615),
      tO = EO(42601),
      gO = EO(42592),
      wO = EO(42633);
    const bO = {
      effect: null,
      subMesh: null
    };
    class DO extends VO.c {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(OO, yO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new QO.d, this._cachedWorldViewProjectionMatrix = new QO.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = EO, this._options = {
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
          ...kO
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
      setTexture(OO, yO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._textures[OO] = yO, this
      }
      setInternalTexture(OO, yO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._internalTextures[OO] = yO, this
      }
      removeTexture(OO) {
        delete this._textures[OO]
      }
      setTextureArray(OO, yO) {
        return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._checkUniform(OO), this._textureArrays[OO] = yO, this
      }
      setExternalTexture(OO, yO) {
        return -1 === this._options.externalTextures.indexOf(OO) && this._options.externalTextures.push(OO), this._externalTextures[OO] = yO, this
      }
      setFloat(OO, yO) {
        return this._checkUniform(OO), this._floats[OO] = yO, this
      }
      setInt(OO, yO) {
        return this._checkUniform(OO), this._ints[OO] = yO, this
      }
      setUInt(OO, yO) {
        return this._checkUniform(OO), this._uints[OO] = yO, this
      }
      setFloats(OO, yO) {
        return this._checkUniform(OO), this._floatsArrays[OO] = yO, this
      }
      setColor3(OO, yO) {
        return this._checkUniform(OO), this._colors3[OO] = yO, this
      }
      setColor3Array(OO, yO) {
        return this._checkUniform(OO), this._colors3Arrays[OO] = yO.reduce(((OO, yO) => (OO.push(yO.r, yO.g, yO.b), OO)), []), this
      }
      setColor4(OO, yO) {
        return this._checkUniform(OO), this._colors4[OO] = yO, this
      }
      setColor4Array(OO, yO) {
        return this._checkUniform(OO), this._colors4Arrays[OO] = yO.reduce(((OO, yO) => (OO.push(yO.r, yO.g, yO.b, yO.a), OO)), []), this
      }
      setVector2(OO, yO) {
        return this._checkUniform(OO), this._vectors2[OO] = yO, this
      }
      setVector3(OO, yO) {
        return this._checkUniform(OO), this._vectors3[OO] = yO, this
      }
      setVector4(OO, yO) {
        return this._checkUniform(OO), this._vectors4[OO] = yO, this
      }
      setQuaternion(OO, yO) {
        return this._checkUniform(OO), this._quaternions[OO] = yO, this
      }
      setQuaternionArray(OO, yO) {
        return this._checkUniform(OO), this._quaternionsArrays[OO] = yO.reduce(((OO, yO) => (yO.toArray(OO, OO.length), OO)), []), this
      }
      setMatrix(OO, yO) {
        return this._checkUniform(OO), this._matrices[OO] = yO, this
      }
      setMatrices(OO, yO) {
        this._checkUniform(OO);
        const EO = new Float32Array(16 * yO.length);
        for (let kO = 0; kO < yO.length; kO++) {
          yO[kO].copyToArray(EO, 16 * kO)
        }
        return this._matrixArrays[OO] = EO, this
      }
      setMatrix3x3(OO, yO) {
        return this._checkUniform(OO), this._matrices3x3[OO] = yO, this
      }
      setMatrix2x2(OO, yO) {
        return this._checkUniform(OO), this._matrices2x2[OO] = yO, this
      }
      setArray2(OO, yO) {
        return this._checkUniform(OO), this._vectors2Arrays[OO] = yO, this
      }
      setArray3(OO, yO) {
        return this._checkUniform(OO), this._vectors3Arrays[OO] = yO, this
      }
      setArray4(OO, yO) {
        return this._checkUniform(OO), this._vectors4Arrays[OO] = yO, this
      }
      setUniformBuffer(OO, yO) {
        return -1 === this._options.uniformBuffers.indexOf(OO) && this._options.uniformBuffers.push(OO), this._uniformBuffers[OO] = yO, this
      }
      setTextureSampler(OO, yO) {
        return -1 === this._options.samplerObjects.indexOf(OO) && this._options.samplerObjects.push(OO), this._textureSamplers[OO] = yO, this
      }
      setStorageBuffer(OO, yO) {
        return -1 === this._options.storageBuffers.indexOf(OO) && this._options.storageBuffers.push(OO), this._storageBuffers[OO] = yO, this
      }
      setDefine(OO, yO) {
        const EO = OO.trimEnd() + " ",
          kO = this.options.defines.findIndex((yO => yO === OO || yO.startsWith(EO)));
        return kO >= 0 && this.options.defines.splice(kO, 1), ("boolean" !== typeof yO || yO) && this.options.defines.push(EO + yO), this
      }
      isReadyForSubMesh(OO, yO, EO) {
        return this.isReady(OO, EO, yO)
      }
      isReady(OO, yO, EO) {
        const kO = EO && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const OO = kO ? EO._drawWrapper : this._drawWrapper;
          if (OO.effect && OO._wasPreviouslyReady && OO._wasPreviouslyUsingInstances === yO) return !0
        }
        const zO = this.p_(),
          nO = zO.IU(),
          dO = [],
          BO = [];
        let QO = null,
          VO = this._shaderPath,
          DO = this._options.uniforms,
          UO = this._options.uniformBuffers,
          RO = this._options.samplers;
        nO.getCaps().multiview && zO.activeCamera && zO.activeCamera.outputRenderTarget && zO.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, dO.push("#define MULTIVIEW"), -1 !== DO.indexOf("viewProjection") && -1 === DO.indexOf("viewProjectionR") && DO.push("viewProjectionR"));
        for (let LO = 0; LO < this._options.defines.length; LO++) {
          const OO = 0 === this._options.defines[LO].indexOf("#define") ? this._options.defines[LO] : `#define ${this._options.defines[LO]}`;
          dO.push(OO)
        }
        for (let LO = 0; LO < this._options.attributes.length; LO++) BO.push(this._options.attributes[LO]);
        if (OO && OO.isVerticesDataPresent(LO.h.ColorKind) && (-1 === BO.indexOf(LO.h.ColorKind) && BO.push(LO.h.ColorKind), dO.push("#define VERTEXCOLOR")), yO && (dO.push("#define INSTANCES"), (0, gO.rb)(BO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (dO.push("#define THIN_INSTANCES"), OO && OO.isVerticesDataPresent(LO.h.ColorInstanceKind) && (BO.push(LO.h.ColorInstanceKind), dO.push("#define INSTANCESCOLOR")))), OO && OO.useBones && OO.computeBonesUsingShaders && OO.skeleton) {
          BO.push(LO.h.MatricesIndicesKind), BO.push(LO.h.MatricesWeightsKind), OO.numBoneInfluencers > 4 && (BO.push(LO.h.MatricesIndicesExtraKind), BO.push(LO.h.MatricesWeightsExtraKind));
          const yO = OO.skeleton;
          dO.push("#define NUM_BONE_INFLUENCERS " + OO.numBoneInfluencers), QO = new hO.e, QO.addCPUSkinningFallback(0, OO), yO.isUsingTextureForMatrices ? (dO.push("#define BONETEXTURE"), -1 === DO.indexOf("boneTextureInfo") && DO.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (dO.push("#define BonesPerMesh " + (yO.bones.length + 1)), -1 === DO.indexOf("mBones") && DO.push("mBones"))
        } else dO.push("#define NUM_BONE_INFLUENCERS 0");
        let KO = 0;
        const cO = OO ? OO.morphTargetManager : null;
        if (cO) {
          const yO = -1 !== dO.indexOf("#define UV1"),
            EO = -1 !== dO.indexOf("#define UV2"),
            kO = -1 !== dO.indexOf("#define TANGENT"),
            LO = -1 !== dO.indexOf("#define NORMAL"),
            zO = -1 !== dO.indexOf("#define VERTEXCOLOR");
          KO = (0, gO.P)(cO, dO, BO, OO, !0, LO, kO, yO, EO, zO), cO.isUsingTextureForTargets && (-1 === DO.indexOf("morphTargetTextureIndices") && DO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), KO > 0 && (DO = DO.slice(), DO.push("morphTargetInfluences"), DO.push("morphTargetCount"), DO.push("morphTargetTextureInfo"), DO.push("morphTargetTextureIndices"))
        } else dO.push("#define NUM_MORPH_INFLUENCERS 0");
        if (OO) {
          const EO = OO.bakedVertexAnimationManager;
          EO && EO.isEnabled && (dO.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === DO.indexOf("bakedVertexAnimationSettings") && DO.push("bakedVertexAnimationSettings"), -1 === DO.indexOf("bakedVertexAnimationTextureSizeInverted") && DO.push("bakedVertexAnimationTextureSizeInverted"), -1 === DO.indexOf("bakedVertexAnimationTime") && DO.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), yO && BO.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const LO in this._textures)
          if (!this._textures[LO].isReady()) return !1;
        for (const LO in this._internalTextures)
          if (!this._internalTextures[LO].isReady) return !1;
        OO && this.needAlphaTestingForMesh(OO) && dO.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, tO.d)(DO), (0, tO.n)(this, zO, dO)), zO.fogEnabled && OO?.applyFog && zO.fogMode !== HO.h.FOGMODE_NONE && (dO.push("#define FOG"), -1 === DO.indexOf("view") && DO.push("view"), -1 === DO.indexOf("vFogInfos") && DO.push("vFogInfos"), -1 === DO.indexOf("vFogColor") && DO.push("vFogColor")), this._useLogarithmicDepth && (dO.push("#define LOGARITHMICDEPTH"), -1 === DO.indexOf("logarithmicDepthConstant") && DO.push("logarithmicDepthConstant"));
        const FO = EO ? EO.getRenderingMesh() : OO;
        if (FO && this.useVertexPulling) {
          const OO = FO.geometry;
          OO && (this._vertexPullingMetadata = (0, wO.g)(OO), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((OO, yO) => {
            DO.push(`vp_${yO}_info`)
          }))), dO.push("#define USE_VERTEX_PULLING");
          const yO = FO.geometry?.getIndexBuffer();
          yO && !FO.isUnIndexed && (dO.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), yO.is32Bits && dO.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (DO = DO.slice(), UO = UO.slice(), RO = RO.slice(), VO = this.customShaderNameResolve(this.name, DO, UO, RO, dO, BO));
        const fO = kO ? EO._getDrawWrapper(void 0, !0) : this._drawWrapper,
          GO = fO?.effect ?? null,
          ZO = fO?.defines ?? null,
          vO = dO.join("\n");
        let JO = GO;
        return ZO !== vO && (JO = nO.createEffect(VO, {
          attributes: BO,
          uniformsNames: DO,
          uniformBuffersNames: UO,
          samplers: RO,
          defines: vO,
          fallbacks: QO,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: KO
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, nO), kO ? EO.setEffect(JO, vO, this._materialContext) : fO && fO.setEffect(JO, vO), this._onEffectCreatedObservable && (bO.effect = JO, bO.subMesh = EO ?? OO?.xG[0] ?? null, this._onEffectCreatedObservable.notifyObservers(bO))), fO._wasPreviouslyUsingInstances = !!yO, !!JO?.isReady() && (GO !== JO && zO.resetCachedMaterial(), fO._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(OO, yO) {
        const EO = yO ?? this.getEffect();
        if (!EO) return;
        const kO = this._options.uniforms; - 1 !== kO.indexOf("world") && EO.setMatrix("world", OO);
        const LO = this.p_(); - 1 !== kO.indexOf("worldView") && (OO.multiplyToRef(LO.getViewMatrix(), this._cachedWorldViewMatrix), EO.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== kO.indexOf("worldViewProjection") && (OO.multiplyToRef(LO.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), EO.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== kO.indexOf("view") && EO.setMatrix("view", LO.getViewMatrix())
      }
      bindForSubMesh(OO, yO, EO) {
        this.bind(OO, yO, EO._drawWrapperOverride?.effect, EO)
      }
      bind(OO, yO, EO, kO) {
        const LO = kO && this._storeEffectOnSubMeshes,
          zO = EO ?? (LO ? kO.effect : this.getEffect());
        if (!zO) return;
        const nO = this.p_();
        this._activeEffect = zO, this.bindOnlyWorldMatrix(OO, EO);
        const dO = this._options.uniformBuffers;
        let BO = !1;
        if (zO && dO && dO.length > 0 && nO.IU().supportsUniformBuffers)
          for (let QO = 0; QO < dO.length; ++QO) {
            switch (dO[QO]) {
              case "Mesh":
                yO && (yO.getMeshUniformBuffer().bindToEffect(zO, "Mesh"), yO.transferToEffect(OO));
                break;
              case "Scene":
                (0, gO.u)(zO, nO.getSceneUniformBuffer()), nO.finalizeSceneUbo(), BO = !0
            }
          }
        const HO = yO && LO ? this._mustRebind(nO, zO, kO, yO.visibility) : nO.getCachedMaterial() !== this;
        if (zO && HO) {
          let OO;
          for (OO in BO || -1 === this._options.uniforms.indexOf("view") || zO.setMatrix("view", nO.getViewMatrix()), BO || -1 === this._options.uniforms.indexOf("projection") || zO.setMatrix("projection", nO.getProjectionMatrix()), BO || -1 === this._options.uniforms.indexOf("viewProjection") || (zO.setMatrix("viewProjection", nO.getTransformMatrix()), this._multiview && zO.setMatrix("viewProjectionR", nO._transformMatrixR)), nO.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && zO.setVector3("cameraPosition", nO.activeCamera.globalPosition), (0, gO.g)(yO, zO), (0, tO.g)(zO, this, nO), this._vertexPullingMetadata && (0, wO.c)(zO, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, gO.p)(LO ? kO.materialDefines : zO.defines, zO, nO), yO && (0, gO.j)(nO, yO, zO), this._textures) zO.setTexture(OO, this._textures[OO]);
          for (OO in this._internalTextures) zO._bindTexture(OO, this._internalTextures[OO]);
          for (OO in this._textureArrays) zO.setTextureArray(OO, this._textureArrays[OO]);
          for (OO in this._ints) zO.setInt(OO, this._ints[OO]);
          for (OO in this._uints) zO.setUInt(OO, this._uints[OO]);
          for (OO in this._floats) zO.setFloat(OO, this._floats[OO]);
          for (OO in this._floatsArrays) zO.setArray(OO, this._floatsArrays[OO]);
          for (OO in this._colors3) zO.setColor3(OO, this._colors3[OO]);
          for (OO in this._colors3Arrays) zO.setArray3(OO, this._colors3Arrays[OO]);
          for (OO in this._colors4) {
            const yO = this._colors4[OO];
            zO.setFloat4(OO, yO.r, yO.g, yO.b, yO.a)
          }
          for (OO in this._colors4Arrays) zO.setArray4(OO, this._colors4Arrays[OO]);
          for (OO in this._vectors2) zO.setVector2(OO, this._vectors2[OO]);
          for (OO in this._vectors3) zO.setVector3(OO, this._vectors3[OO]);
          for (OO in this._vectors4) zO.setVector4(OO, this._vectors4[OO]);
          for (OO in this._quaternions) zO.setQuaternion(OO, this._quaternions[OO]);
          for (OO in this._matrices) zO.setMatrix(OO, this._matrices[OO]);
          for (OO in this._matrixArrays) zO.setMatrices(OO, this._matrixArrays[OO]);
          for (OO in this._matrices3x3) zO.setMatrix3x3(OO, this._matrices3x3[OO]);
          for (OO in this._matrices2x2) zO.setMatrix2x2(OO, this._matrices2x2[OO]);
          for (OO in this._vectors2Arrays) zO.setArray2(OO, this._vectors2Arrays[OO]);
          for (OO in this._vectors3Arrays) zO.setArray3(OO, this._vectors3Arrays[OO]);
          for (OO in this._vectors4Arrays) zO.setArray4(OO, this._vectors4Arrays[OO]);
          for (OO in this._quaternionsArrays) zO.setArray4(OO, this._quaternionsArrays[OO]);
          for (OO in this._uniformBuffers) {
            const yO = this._uniformBuffers[OO].getBuffer();
            yO && zO.bindUniformBuffer(yO, OO)
          }
          const EO = nO.IU(),
            dO = EO.setExternalTexture;
          if (dO)
            for (OO in this._externalTextures) dO.call(EO, OO, this._externalTextures[OO]);
          const HO = EO.setTextureSampler;
          if (HO)
            for (OO in this._textureSamplers) HO.call(EO, OO, this._textureSamplers[OO]);
          const QO = EO.setStorageBuffer;
          if (QO)
            for (OO in this._storageBuffers) QO.call(EO, OO, this._storageBuffers[OO])
        }
        if (zO && yO && (HO || !this.isFrozen)) {
          (0, gO.t)(yO, zO), yO.morphTargetManager && yO.morphTargetManager.isUsingTextureForTargets && yO.morphTargetManager._bind(zO);
          const OO = yO.bakedVertexAnimationManager;
          if (OO && OO.isEnabled) {
            const OO = LO ? kO._drawWrapper : this._drawWrapper;
            yO.bakedVertexAnimationManager?.bind(zO, !!OO._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(yO, zO, kO)
      }
      getActiveTextures() {
        const OO = super.getActiveTextures();
        for (const yO in this._textures) OO.push(this._textures[yO]);
        for (const yO in this._textureArrays) {
          const EO = this._textureArrays[yO];
          for (let yO = 0; yO < EO.length; yO++) OO.push(EO[yO])
        }
        return OO
      }
      hasTexture(OO) {
        if (super.hasTexture(OO)) return !0;
        for (const EO in this._textures)
          if (this._textures[EO] === OO) return !0;
        const yO = OO.getInternalTexture();
        for (const EO in this._internalTextures)
          if (this._internalTextures[EO] === yO) return !0;
        for (const EO in this._textureArrays) {
          const yO = this._textureArrays[EO];
          for (let EO = 0; EO < yO.length; EO++)
            if (yO[EO] === OO) return !0
        }
        return !1
      }
      clone(OO) {
        const yO = BO.c.Clone((() => new DO(OO, this.p_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        yO.name = OO, yO.id = OO, "object" === typeof yO._shaderPath && (yO._shaderPath = {
          ...yO._shaderPath
        }), this._options = {
          ...this._options
        };
        const EO = Object.keys(this._options);
        for (const kO of EO) {
          const OO = this._options[kO];
          Array.isArray(OO) && (this._options[kO] = OO.slice(0))
        }
        this.stencil.copyTo(yO.stencil);
        for (const kO in this._textures) yO.setTexture(kO, this._textures[kO]);
        for (const kO in this._internalTextures) yO.setInternalTexture(kO, this._internalTextures[kO]);
        for (const kO in this._textureArrays) yO.setTextureArray(kO, this._textureArrays[kO]);
        for (const kO in this._externalTextures) yO.setExternalTexture(kO, this._externalTextures[kO]);
        for (const kO in this._ints) yO.setInt(kO, this._ints[kO]);
        for (const kO in this._uints) yO.setUInt(kO, this._uints[kO]);
        for (const kO in this._floats) yO.setFloat(kO, this._floats[kO]);
        for (const kO in this._floatsArrays) yO.setFloats(kO, this._floatsArrays[kO]);
        for (const kO in this._colors3) yO.setColor3(kO, this._colors3[kO]);
        for (const kO in this._colors3Arrays) yO._colors3Arrays[kO] = this._colors3Arrays[kO];
        for (const kO in this._colors4) yO.setColor4(kO, this._colors4[kO]);
        for (const kO in this._colors4Arrays) yO._colors4Arrays[kO] = this._colors4Arrays[kO];
        for (const kO in this._vectors2) yO.setVector2(kO, this._vectors2[kO]);
        for (const kO in this._vectors3) yO.setVector3(kO, this._vectors3[kO]);
        for (const kO in this._vectors4) yO.setVector4(kO, this._vectors4[kO]);
        for (const kO in this._quaternions) yO.setQuaternion(kO, this._quaternions[kO]);
        for (const kO in this._quaternionsArrays) yO._quaternionsArrays[kO] = this._quaternionsArrays[kO];
        for (const kO in this._matrices) yO.setMatrix(kO, this._matrices[kO]);
        for (const kO in this._matrixArrays) yO._matrixArrays[kO] = this._matrixArrays[kO].slice();
        for (const kO in this._matrices3x3) yO.setMatrix3x3(kO, this._matrices3x3[kO]);
        for (const kO in this._matrices2x2) yO.setMatrix2x2(kO, this._matrices2x2[kO]);
        for (const kO in this._vectors2Arrays) yO.setArray2(kO, this._vectors2Arrays[kO]);
        for (const kO in this._vectors3Arrays) yO.setArray3(kO, this._vectors3Arrays[kO]);
        for (const kO in this._vectors4Arrays) yO.setArray4(kO, this._vectors4Arrays[kO]);
        for (const kO in this._uniformBuffers) yO.setUniformBuffer(kO, this._uniformBuffers[kO]);
        for (const kO in this._textureSamplers) yO.setTextureSampler(kO, this._textureSamplers[kO]);
        for (const kO in this._storageBuffers) yO.setStorageBuffer(kO, this._storageBuffers[kO]);
        return yO
      }
      dispose(OO, yO, EO) {
        if (yO) {
          let OO;
          for (OO in this._textures) this._textures[OO].dispose();
          for (OO in this._internalTextures) this._internalTextures[OO].dispose();
          for (OO in this._textureArrays) {
            const yO = this._textureArrays[OO];
            for (let OO = 0; OO < yO.length; OO++) yO[OO].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(OO, yO, EO)
      }
      serialize() {
        const OO = BO.c.Serialize(this);
        let yO;
        for (yO in OO.customType = "BABYLON.ShaderMaterial", OO.uniqueId = this.uniqueId, OO.options = this._options, OO.shaderPath = this._shaderPath, OO.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, OO.stencil = this.stencil.serialize(), OO.textures = {}, this._textures) OO.textures[yO] = this._textures[yO].serialize();
        for (yO in OO.textureArrays = {}, this._textureArrays) {
          OO.textureArrays[yO] = [];
          const EO = this._textureArrays[yO];
          for (let kO = 0; kO < EO.length; kO++) OO.textureArrays[yO].push(EO[kO].serialize())
        }
        for (yO in OO.ints = {}, this._ints) OO.ints[yO] = this._ints[yO];
        for (yO in OO.uints = {}, this._uints) OO.uints[yO] = this._uints[yO];
        for (yO in OO.floats = {}, this._floats) OO.floats[yO] = this._floats[yO];
        for (yO in OO.floatsArrays = {}, this._floatsArrays) OO.floatsArrays[yO] = this._floatsArrays[yO];
        for (yO in OO.colors3 = {}, this._colors3) {
          const EO = this._colors3[yO];
          OO.colors3[yO] = [EO.r, EO.g, EO.b]
        }
        for (yO in OO.colors3Arrays = {}, this._colors3Arrays) OO.colors3Arrays[yO] = this._colors3Arrays[yO];
        for (yO in OO.colors4 = {}, this._colors4) {
          const EO = this._colors4[yO];
          OO.colors4[yO] = [EO.r, EO.g, EO.b, EO.a]
        }
        for (yO in OO.colors4Arrays = {}, this._colors4Arrays) OO.colors4Arrays[yO] = this._colors4Arrays[yO];
        for (yO in OO.vectors2 = {}, this._vectors2) {
          const EO = this._vectors2[yO];
          OO.vectors2[yO] = [EO.x, EO.y]
        }
        for (yO in OO.vectors3 = {}, this._vectors3) {
          const EO = this._vectors3[yO];
          OO.vectors3[yO] = [EO.x, EO.y, EO.z]
        }
        for (yO in OO.vectors4 = {}, this._vectors4) {
          const EO = this._vectors4[yO];
          OO.vectors4[yO] = [EO.x, EO.y, EO.z, EO.w]
        }
        for (yO in OO.quaternions = {}, this._quaternions) OO.quaternions[yO] = this._quaternions[yO].lEO();
        for (yO in OO.matrices = {}, this._matrices) OO.matrices[yO] = this._matrices[yO].lEO();
        for (yO in OO.matrixArray = {}, this._matrixArrays) OO.matrixArray[yO] = this._matrixArrays[yO];
        for (yO in OO.matrices3x3 = {}, this._matrices3x3) OO.matrices3x3[yO] = this._matrices3x3[yO];
        for (yO in OO.matrices2x2 = {}, this._matrices2x2) OO.matrices2x2[yO] = this._matrices2x2[yO];
        for (yO in OO.vectors2Arrays = {}, this._vectors2Arrays) OO.vectors2Arrays[yO] = this._vectors2Arrays[yO];
        for (yO in OO.vectors3Arrays = {}, this._vectors3Arrays) OO.vectors3Arrays[yO] = this._vectors3Arrays[yO];
        for (yO in OO.vectors4Arrays = {}, this._vectors4Arrays) OO.vectors4Arrays[yO] = this._vectors4Arrays[yO];
        for (yO in OO.quaternionsArrays = {}, this._quaternionsArrays) OO.quaternionsArrays[yO] = this._quaternionsArrays[yO];
        return OO
      }
    }
    DO.SnippetUrl = "https://snippet.babylonjs.com";
    var UO, RO, KO = EO(42109);
    class cO extends zO.c {
      _isShaderMaterial(OO) {
        return !!OO && "ShaderMaterial" === OO.getClassName()
      }
      constructor(OO) {
        let yO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          zO = arguments.length > 5 ? arguments[5] : void 0,
          nO = arguments.length > 6 ? arguments[6] : void 0,
          dO = arguments.length > 7 ? arguments[7] : void 0;
        super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, yO, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = zO, this.useVertexAlpha = nO, this.color = new kO.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, yO && (this.color = yO.color.clone(), this.alpha = yO.alpha, this.useVertexColor = yO.useVertexColor, this.useVertexAlpha = yO.useVertexAlpha), this.intersectionThreshold = .1;
        const BO = {
          attributes: [LO.h.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? BO.defines.push("#define VERTEXALPHA") : BO.needAlphaBlending = !1, this.useVertexColor ? (BO.defines.push("#define VERTEXCOLOR"), BO.attributes.push(LO.h.ColorKind)) : (BO.uniforms.push("color"), this._color4 = new kO.e), dO) this.material = dO;
        else {
          this.p_().IU().isWebGPU && !cO.ForceGLSL && (this._shaderLanguage = 1), BO.shaderLanguage = this._shaderLanguage, BO.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([EO.e(385).then((() => EO(55393))), EO.e(388).then((() => EO(55400)))]) : await Promise.all([EO.e(375).then((() => EO(55404))), EO.e(378).then((() => EO(55408)))])
          };
          const OO = new DO("colorShader", this.p_(), "color", BO, !1);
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
        const yO = this.material;
        if (yO === OO) return;
        const EO = yO && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(OO), EO && yO?.dispose()
      }
      _setInternalMaterial(OO) {
        this._setMaterial(OO), this.material && (this.material.fillMode = dO.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(OO) {}
      _bind(OO, yO) {
        if (!this._geometry) return this;
        const EO = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(yO, EO) : this._geometry._bind(yO, EO, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: OO,
            g: yO,
            b: EO
          } = this.color;
          this._color4.set(OO, yO, EO, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(OO, yO, EO) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const kO = this.p_().IU();
        return this._unIndexed ? kO.drawArraysType(dO.d.LineListDrawMode, OO.verticesStart, OO.verticesCount, EO) : kO.drawElementsType(dO.d.LineListDrawMode, OO.indexStart, OO.indexCount, EO), this
      }
      dispose(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || yO) && this.material?.dispose(!1, !1, !0), super.dispose(OO)
      }
      clone(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        if (yO && void 0 === yO._addToSceneRootNodes) {
          const EO = yO;
          return EO.source = this, new cO(OO, this.p_(), EO.parent, EO.source, EO.doNotCloneChildren)
        }
        return new cO(OO, this.p_(), yO, this, EO)
      }
      createInstance(OO) {
        const yO = new FO(OO, this);
        if (this.bLO) {
          yO.bLO = {};
          for (const OO in this.bLO) yO.bLO[OO] = this.bLO[OO]
        }
        return yO
      }
      serialize(OO) {
        super.serialize(OO), OO.color = this.color.lEO(), OO.alpha = this.alpha
      }
      static Parse(OO, yO) {
        const EO = new cO(OO.name, yO);
        return EO.color = kO.d.FromArray(OO.color), EO.alpha = OO.alpha, EO
      }
    }
    cO.ForceGLSL = !1;
    class FO extends nO.b {
      constructor(OO, yO) {
        super(OO, yO), this.intersectionThreshold = yO.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let fO = !1;

    function GO() {
      fO || (fO = !0, zO.c._LinesMeshParser = (OO, yO) => cO.Parse(OO, yO))
    }(UO = cO.prototype).enableEdgesRendering ?? (UO.enableEdgesRendering = (0, KO.k)("LinesMesh", "enableEdgesRendering")), (RO = FO.prototype).enableEdgesRendering ?? (RO.enableEdgesRendering = (0, KO.k)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);