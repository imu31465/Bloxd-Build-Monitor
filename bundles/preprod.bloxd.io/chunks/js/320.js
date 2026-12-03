export const id = 320;
export const ids = [320];
export const modules = {
  43964: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => EU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(43968),
      nU = FU(44008),
      NU = FU(43943),
      dU = FU(43859);
    let AU = (() => {
      var UU;
      let uU, FU, pU, nU, AU, oU, WU, KU, xU, LU, eU, bU = [],
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        hU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [];
      return UU = class {
        constructor() {
          this.keysUp = (0, tU.l)(this, bU, [38]), this.keysUpward = ((0, tU.l)(this, qU), (0, tU.l)(this, CU, [33])), this.keysDown = ((0, tU.l)(this, vU), (0, tU.l)(this, iU, [40])), this.keysDownward = ((0, tU.l)(this, sU), (0, tU.l)(this, GU, [34])), this.keysLeft = ((0, tU.l)(this, PU), (0, tU.l)(this, hU, [37])), this.keysRight = ((0, tU.l)(this, EU), (0, tU.l)(this, yU, [39])), this.rotationSpeed = ((0, tU.l)(this, cU), (0, tU.l)(this, zU, .5)), this.keysRotateLeft = ((0, tU.l)(this, JU), (0, tU.l)(this, SU, [])), this.keysRotateRight = ((0, tU.l)(this, ZU), (0, tU.l)(this, jU, [])), this.keysRotateUp = ((0, tU.l)(this, QU), (0, tU.l)(this, rU, [])), this.keysRotateDown = ((0, tU.l)(this, IU), (0, tU.l)(this, kU, [])), this._keys = ((0, tU.l)(this, BU), new Array)
        }
        attachControl(UU) {
          UU = dU.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.vY(), this._engine = this._scene.uL(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((uU => {
            const FU = uU.event;
            if (!FU.metaKey)
              if (uU.type === NU.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(FU.keyCode) || -1 !== this.keysDown.indexOf(FU.keyCode) || -1 !== this.keysLeft.indexOf(FU.keyCode) || -1 !== this.keysRight.indexOf(FU.keyCode) || -1 !== this.keysUpward.indexOf(FU.keyCode) || -1 !== this.keysDownward.indexOf(FU.keyCode) || -1 !== this.keysRotateLeft.indexOf(FU.keyCode) || -1 !== this.keysRotateRight.indexOf(FU.keyCode) || -1 !== this.keysRotateUp.indexOf(FU.keyCode) || -1 !== this.keysRotateDown.indexOf(FU.keyCode)) {
                  -1 === this._keys.indexOf(FU.keyCode) && this._keys.push(FU.keyCode), UU || FU.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(FU.keyCode) || -1 !== this.keysDown.indexOf(FU.keyCode) || -1 !== this.keysLeft.indexOf(FU.keyCode) || -1 !== this.keysRight.indexOf(FU.keyCode) || -1 !== this.keysUpward.indexOf(FU.keyCode) || -1 !== this.keysDownward.indexOf(FU.keyCode) || -1 !== this.keysRotateLeft.indexOf(FU.keyCode) || -1 !== this.keysRotateRight.indexOf(FU.keyCode) || -1 !== this.keysRotateUp.indexOf(FU.keyCode) || -1 !== this.keysRotateDown.indexOf(FU.keyCode)) {
              const uU = this._keys.indexOf(FU.keyCode);
              uU >= 0 && this._keys.splice(uU, 1), UU || FU.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const UU = this.camera,
              uU = UU.movement.input,
              FU = uU.getEntry("keyboard", "translate"),
              tU = uU.getEntry("keyboard", "rotate"),
              aU = tU?.sensitivity ?? 1,
              pU = UU._localDirection.lFU(0, 0, 0);
            for (let gU = 0; gU < this._keys.length; gU++) {
              const uU = this._keys[gU]; - 1 !== this.keysLeft.indexOf(uU) ? pU.x -= 1 : -1 !== this.keysUp.indexOf(uU) ? pU.z += 1 : -1 !== this.keysRight.indexOf(uU) ? pU.x += 1 : -1 !== this.keysDown.indexOf(uU) ? pU.z -= 1 : -1 !== this.keysUpward.indexOf(uU) ? pU.y += 1 : -1 !== this.keysDownward.indexOf(uU) ? pU.y -= 1 : -1 !== this.keysRotateLeft.indexOf(uU) ? tU && (UU.cameraRotation.y -= this._getLocalRotation() * aU) : -1 !== this.keysRotateRight.indexOf(uU) ? tU && (UU.cameraRotation.y += this._getLocalRotation() * aU) : -1 !== this.keysRotateUp.indexOf(uU) ? tU && (UU.cameraRotation.x -= this._getLocalRotation() * aU) : -1 !== this.keysRotateDown.indexOf(uU) && tU && (UU.cameraRotation.x += this._getLocalRotation() * aU)
            }
            if (FU && (0 !== pU.x || 0 !== pU.y || 0 !== pU.z)) {
              const uU = UU._computeLocalCameraSpeed() * (FU.sensitivity ?? 1);
              pU.normalize().scaleInPlace(uU), UU.vY().useRightHandedSystem && (pU.z *= -1), UU.getViewMatrix().invertToRef(UU._cameraTransformMatrix), gU.p.TransformNormalToRef(pU, UU._cameraTransformMatrix, UU._transformedDirection), UU.cameraDirection.addInPlace(UU._transformedDirection)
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
          const UU = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * UU
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], pU = [(0, aU.K)()], nU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.K)()], WU = [(0, aU.K)()], KU = [(0, aU.K)()], xU = [(0, aU.K)()], LU = [(0, aU.K)()], eU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUp" in UU,
            get: UU => UU.keysUp,
            set: (UU, uU) => {
              UU.keysUp = uU
            }
          },
          metadata: gU
        }, bU, qU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUpward" in UU,
            get: UU => UU.keysUpward,
            set: (UU, uU) => {
              UU.keysUpward = uU
            }
          },
          metadata: gU
        }, CU, vU), (0, tU.j)(null, null, pU, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDown" in UU,
            get: UU => UU.keysDown,
            set: (UU, uU) => {
              UU.keysDown = uU
            }
          },
          metadata: gU
        }, iU, sU), (0, tU.j)(null, null, nU, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDownward" in UU,
            get: UU => UU.keysDownward,
            set: (UU, uU) => {
              UU.keysDownward = uU
            }
          },
          metadata: gU
        }, GU, PU), (0, tU.j)(null, null, AU, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysLeft" in UU,
            get: UU => UU.keysLeft,
            set: (UU, uU) => {
              UU.keysLeft = uU
            }
          },
          metadata: gU
        }, hU, EU), (0, tU.j)(null, null, oU, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRight" in UU,
            get: UU => UU.keysRight,
            set: (UU, uU) => {
              UU.keysRight = uU
            }
          },
          metadata: gU
        }, yU, cU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: UU => "rotationSpeed" in UU,
            get: UU => UU.rotationSpeed,
            set: (UU, uU) => {
              UU.rotationSpeed = uU
            }
          },
          metadata: gU
        }, zU, JU), (0, tU.j)(null, null, KU, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateLeft" in UU,
            get: UU => UU.keysRotateLeft,
            set: (UU, uU) => {
              UU.keysRotateLeft = uU
            }
          },
          metadata: gU
        }, SU, ZU), (0, tU.j)(null, null, xU, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateRight" in UU,
            get: UU => UU.keysRotateRight,
            set: (UU, uU) => {
              UU.keysRotateRight = uU
            }
          },
          metadata: gU
        }, jU, QU), (0, tU.j)(null, null, LU, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateUp" in UU,
            get: UU => UU.keysRotateUp,
            set: (UU, uU) => {
              UU.keysRotateUp = uU
            }
          },
          metadata: gU
        }, rU, IU), (0, tU.j)(null, null, eU, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateDown" in UU,
            get: UU => UU.keysRotateDown,
            set: (UU, uU) => {
              UU.keysRotateDown = uU
            }
          },
          metadata: gU
        }, kU, BU), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU
    })();
    nU.d.FreeCameraKeyboardMoveInput = AU;
    var oU = FU(40427),
      WU = FU(43936);
    let KU = (() => {
      var UU;
      let uU, FU, gU = [],
        pU = [],
        nU = [],
        NU = [];
      return UU = class {
        _applyPointerRotation(UU, uU) {
          this._pointerConditions.button = this._currentActiveButton;
          const FU = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!FU || "rotate" !== FU.interaction) return;
          const tU = FU.eUU ?? FU.sensitivity ?? 1 / this.angularSensibility,
            aU = FU.bUU ?? FU.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += UU * tU, this.camera.cameraRotation.x += uU * aU
        }
        constructor() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = UU, this.buttons = (0, tU.l)(this, gU, [0, 1, 2]), this.angularSensibility = ((0, tU.l)(this, pU), (0, tU.l)(this, nU, 2e3)), this._pointerInput = (0, tU.l)(this, NU), this._previousPosition = null, this.onPointerMovedObservable = new oU.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(UU) {
          UU = dU.i.BackCompatCameraNoPreventDefault(arguments);
          const uU = this.camera.uL(),
            FU = uU.getInputElement();
          this._pointerInput || (this._pointerInput = tU => {
            const aU = tU.event,
              gU = "touch" === aU.pointerType;
            if (!this.touchEnabled && gU) return;
            if (tU.type !== WU.d.POINTERMOVE && -1 === this.buttons.indexOf(aU.button)) return;
            const pU = aU.target;
            if (tU.type === WU.d.POINTERDOWN) {
              if (gU && -1 !== this._activePointerId || !gU && -1 !== this._currentActiveButton) return;
              this._activePointerId = aU.pointerId;
              try {
                pU?.setPointerCapture(aU.pointerId)
              } catch (nU) {} - 1 === this._currentActiveButton && (this._currentActiveButton = aU.button), this._previousPosition = {
                x: aU.clientX,
                y: aU.clientY
              }, UU || (aU.preventDefault(), FU && FU.focus()), uU.isPointerLock && this._onMouseMove && this._onMouseMove(tU.event)
            } else if (tU.type === WU.d.POINTERUP) {
              if (gU && this._activePointerId !== aU.pointerId || !gU && this._currentActiveButton !== aU.button) return;
              try {
                pU?.releasePointerCapture(aU.pointerId)
              } catch (nU) {}
              this._currentActiveButton = -1, this._previousPosition = null, UU || aU.preventDefault(), this._activePointerId = -1
            } else if (tU.type === WU.d.POINTERMOVE && (this._activePointerId === aU.pointerId || !gU))
              if (uU.isPointerLock && this._onMouseMove) this._onMouseMove(tU.event);
              else if (this._previousPosition) {
              const uU = this.camera._calculateHandednessMultiplier(),
                FU = (aU.clientX - this._previousPosition.x) * uU,
                tU = (aU.clientY - this._previousPosition.y) * uU;
              this._allowCameraRotation && this._applyPointerRotation(FU, tU), this.onPointerMovedObservable.notifyObservers({
                offsetX: FU,
                offsetY: tU
              }), this._previousPosition = {
                x: aU.clientX,
                y: aU.clientY
              }, UU || aU.preventDefault()
            }
          }), this._onMouseMove = FU => {
            if (!uU.isPointerLock) return;
            const tU = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(FU.movementX * tU, FU.movementY * tU), this._previousPosition = null, UU || FU.preventDefault()
          }, this._observer = this.camera.vY()._inputManager._addCameraPointerObserver(this._pointerInput, WU.d.POINTERDOWN | WU.d.POINTERUP | WU.d.POINTERMOVE), FU && (this._contextMenuBind = UU => this.onContextMenu(UU), FU.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(UU) {
          UU.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.vY()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const UU = this.camera.uL().getInputElement();
              UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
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
        const dU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: UU => "buttons" in UU,
            get: UU => UU.buttons,
            set: (UU, uU) => {
              UU.buttons = uU
            }
          },
          metadata: dU
        }, gU, pU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "angularSensibility" in UU,
            get: UU => UU.angularSensibility,
            set: (UU, uU) => {
              UU.angularSensibility = uU
            }
          },
          metadata: dU
        }, nU, NU), dU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dU
        })
      })(), UU
    })();
    nU.d.FreeCameraMouseInput = KU;
    var xU = FU(43945);
    let LU = (() => {
      var UU;
      let uU, FU, gU, pU = [],
        nU = [],
        NU = [],
        AU = [],
        KU = [],
        LU = [];
      return UU = class {
        constructor() {
          this.wheelPrecisionX = (0, tU.l)(this, pU, 3), this.wheelPrecisionY = ((0, tU.l)(this, nU), (0, tU.l)(this, NU, 3)), this.wheelPrecisionZ = ((0, tU.l)(this, AU), (0, tU.l)(this, KU, 3)), this.onChangedObservable = ((0, tU.l)(this, LU), new oU.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(UU) {
          UU = dU.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = uU => {
            if (uU.type !== WU.d.POINTERWHEEL) return;
            const FU = uU.event,
              tU = FU.deltaMode === xU.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * tU * FU.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * tU * FU.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * tU * FU.deltaZ / this._normalize, FU.preventDefault && (UU || FU.preventDefault())
          }, this._observer = this.camera.vY()._inputManager._addCameraPointerObserver(this._wheel, WU.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.vY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const dU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionX" in UU,
            get: UU => UU.wheelPrecisionX,
            set: (UU, uU) => {
              UU.wheelPrecisionX = uU
            }
          },
          metadata: dU
        }, pU, nU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionY" in UU,
            get: UU => UU.wheelPrecisionY,
            set: (UU, uU) => {
              UU.wheelPrecisionY = uU
            }
          },
          metadata: dU
        }, NU, AU), (0, tU.j)(null, null, gU, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionZ" in UU,
            get: UU => UU.wheelPrecisionZ,
            set: (UU, uU) => {
              UU.wheelPrecisionZ = uU
            }
          },
          metadata: dU
        }, KU, LU), dU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dU
        })
      })(), UU
    })();
    var eU;
    ! function(UU) {
      UU[UU.MoveRelative = 0] = "MoveRelative", UU[UU.RotateRelative = 1] = "RotateRelative", UU[UU.MoveScene = 2] = "MoveScene"
    }(eU || (eU = {}));
    let bU = (() => {
      var UU;
      let uU, FU, pU, nU, NU, dU, AU, oU, WU, KU = LU,
        xU = [];
      return UU = class extends KU {
        constructor() {
          super(...arguments), this.camera = (0, tU.l)(this, xU), this._moveRelative = gU.p.Zero(), this._rotateRelative = gU.p.Zero(), this._moveScene = gU.p.Zero(), this._wheelXAction = eU.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = eU.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(UU) {
          null === UU && this._wheelXAction !== eU.MoveRelative || (this._wheelXAction = eU.MoveRelative, this._wheelXActionCoordinate = UU)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== eU.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(UU) {
          null === UU && this._wheelYAction !== eU.MoveRelative || (this._wheelYAction = eU.MoveRelative, this._wheelYActionCoordinate = UU)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== eU.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(UU) {
          null === UU && this._wheelZAction !== eU.MoveRelative || (this._wheelZAction = eU.MoveRelative, this._wheelZActionCoordinate = UU)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== eU.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(UU) {
          null === UU && this._wheelXAction !== eU.RotateRelative || (this._wheelXAction = eU.RotateRelative, this._wheelXActionCoordinate = UU)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== eU.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(UU) {
          null === UU && this._wheelYAction !== eU.RotateRelative || (this._wheelYAction = eU.RotateRelative, this._wheelYActionCoordinate = UU)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== eU.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(UU) {
          null === UU && this._wheelZAction !== eU.RotateRelative || (this._wheelZAction = eU.RotateRelative, this._wheelZActionCoordinate = UU)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== eU.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(UU) {
          null === UU && this._wheelXAction !== eU.MoveScene || (this._wheelXAction = eU.MoveScene, this._wheelXActionCoordinate = UU)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== eU.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(UU) {
          null === UU && this._wheelYAction !== eU.MoveScene || (this._wheelYAction = eU.MoveScene, this._wheelYActionCoordinate = UU)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== eU.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(UU) {
          null === UU && this._wheelZAction !== eU.MoveScene || (this._wheelZAction = eU.MoveScene, this._wheelZActionCoordinate = UU)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== eU.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.xFU(0), this._rotateRelative.xFU(0), this._moveScene.xFU(0), this._updateCamera(), this.camera.vY().useRightHandedSystem && (this._moveRelative.z *= -1);
          const UU = gU.e.Zero();
          this.camera.getViewMatrix().invertToRef(UU);
          const uU = gU.p.Zero();
          gU.p.TransformNormalToRef(this._moveRelative, UU, uU), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(uU), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(UU, uU, FU) {
          if (0 === UU) return;
          if (null === uU || null === FU) return;
          let tU = null;
          switch (uU) {
            case eU.MoveRelative:
              tU = this._moveRelative;
              break;
            case eU.RotateRelative:
              tU = this._rotateRelative;
              break;
            case eU.MoveScene:
              tU = this._moveScene
          }
          switch (FU) {
            case 0:
              tU.set(UU, 0, 0);
              break;
            case 1:
              tU.set(0, UU, 0);
              break;
            case 2:
              tU.set(0, 0, UU)
          }
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(KU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], pU = [(0, aU.K)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.K)()], WU = [(0, aU.K)()], (0, tU.j)(UU, null, uU, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXMoveRelative" in UU,
            set: (UU, uU) => {
              UU.wheelXMoveRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, FU, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYMoveRelative" in UU,
            set: (UU, uU) => {
              UU.wheelYMoveRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, pU, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZMoveRelative" in UU,
            set: (UU, uU) => {
              UU.wheelZMoveRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, nU, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXRotateRelative" in UU,
            set: (UU, uU) => {
              UU.wheelXRotateRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, NU, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYRotateRelative" in UU,
            set: (UU, uU) => {
              UU.wheelYRotateRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, dU, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZRotateRelative" in UU,
            set: (UU, uU) => {
              UU.wheelZRotateRelative = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, AU, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXMoveScene" in UU,
            set: (UU, uU) => {
              UU.wheelXMoveScene = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, oU, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYMoveScene" in UU,
            set: (UU, uU) => {
              UU.wheelYMoveScene = uU
            }
          },
          metadata: gU
        }, null, xU), (0, tU.j)(UU, null, WU, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZMoveScene" in UU,
            set: (UU, uU) => {
              UU.wheelZMoveScene = uU
            }
          },
          metadata: gU
        }, null, xU), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU
    })();
    nU.d.FreeCameraMouseWheelInput = bU;
    let qU = (() => {
      var UU;
      let uU, FU, pU = [],
        nU = [],
        NU = [],
        AU = [];
      return UU = class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = UU, this.touchAngularSensibility = (0, tU.l)(this, pU, 2e5), this.touchMoveSensibility = ((0, tU.l)(this, nU), (0, tU.l)(this, NU, 250)), this.singleFingerRotate = ((0, tU.l)(this, AU), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = dU.i.IsSafari()
        }
        attachControl(UU) {
          UU = dU.i.BackCompatCameraNoPreventDefault(arguments);
          let uU = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = FU => {
              const tU = FU.event,
                aU = "mouse" === tU.pointerType || this._isSafari && "undefined" === typeof tU.pointerType;
              if (this.allowMouse || !aU)
                if (FU.type === WU.d.POINTERDOWN) {
                  if (UU || tU.preventDefault(), this._pointerPressed.push(tU.pointerId), 1 !== this._pointerPressed.length) return;
                  uU = {
                    x: tU.clientX,
                    y: tU.clientY
                  }
                } else if (FU.type === WU.d.POINTERUP) {
                UU || tU.preventDefault();
                const FU = this._pointerPressed.indexOf(tU.pointerId);
                if (-1 === FU) return;
                if (this._pointerPressed.splice(FU, 1), 0 != FU) return;
                uU = null, this._offsetX = null, this._offsetY = null
              } else if (FU.type === WU.d.POINTERMOVE) {
                if (UU || tU.preventDefault(), !uU) return;
                if (0 != this._pointerPressed.indexOf(tU.pointerId)) return;
                this._offsetX = tU.clientX - uU.x, this._offsetY = -(tU.clientY - uU.y)
              }
            }), this._observer = this.camera.vY()._inputManager._addCameraPointerObserver(this._pointerInput, WU.d.POINTERDOWN | WU.d.POINTERUP | WU.d.POINTERMOVE), this._onLostFocus) {
            const UU = this.camera.uL().getInputElement();
            UU && UU.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.vY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const UU = this.camera.uL().getInputElement();
              UU && UU.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const UU = this.camera,
            uU = UU.movement.input,
            FU = uU.getEntry("touch", "rotate"),
            tU = uU.getEntry("touch", "translate"),
            aU = UU._calculateHandednessMultiplier(),
            pU = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (FU) {
            const uU = FU.sensitivity ?? 1 / this.touchAngularSensibility;
            UU.cameraRotation.y = this._offsetX * aU * uU, pU && (UU.cameraRotation.x = -this._offsetY * aU * uU)
          }
          if (!pU && tU) {
            const uU = UU._computeLocalCameraSpeed(),
              FU = tU.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              aU = gU.m.tL[0];
            aU.lFU(0, 0, uU * this._offsetY * FU), gU.e.RotationYawPitchRollToRef(UU.rotation.y, UU.rotation.x, 0, UU._cameraRotationMatrix), gU.p.TransformCoordinatesToRef(aU, UU._cameraRotationMatrix, aU), UU.cameraDirection.addInPlace(aU)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "touchAngularSensibility" in UU,
            get: UU => UU.touchAngularSensibility,
            set: (UU, uU) => {
              UU.touchAngularSensibility = uU
            }
          },
          metadata: gU
        }, pU, nU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "touchMoveSensibility" in UU,
            get: UU => UU.touchMoveSensibility,
            set: (UU, uU) => {
              UU.touchMoveSensibility = uU
            }
          },
          metadata: gU
        }, NU, AU), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU
    })();
    nU.d.FreeCameraTouchInput = qU;
    var CU, vU, iU, sU = FU(43658);
    class GU extends nU.e {
      constructor(UU) {
        super(UU), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new AU), this
      }
      addMouse() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new KU(UU), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new bU, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new qU), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(CU = GU.prototype).addDeviceOrientation ?? (CU.addDeviceOrientation = (0, sU.g)("FreeCameraInputsManager", "addDeviceOrientation")), (vU = GU.prototype).addVirtualJoystick ?? (vU.addVirtualJoystick = (0, sU.g)("FreeCameraInputsManager", "addVirtualJoystick")), (iU = GU.prototype).addGamepad ?? (iU.addGamepad = (0, sU.g)("FreeCameraInputsManager", "addGamepad"));
    var PU = FU(43673),
      hU = FU(40440);
    let EU = (() => {
        var UU;
        let uU, FU, nU, NU, AU = pU.e,
          oU = [],
          WU = [],
          KU = [],
          xU = [],
          LU = [],
          eU = [],
          bU = [],
          qU = [];
        return UU = class extends AU {
          get angularSensibility() {
            const UU = this.inputs.attached.mouse;
            return UU ? UU.angularSensibility : 0
          }
          set angularSensibility(UU) {
            const uU = this.inputs.attached.mouse;
            uU && (uU.angularSensibility = UU)
          }
          get keysUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUp : []
          }
          set keysUp(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysUp = UU)
          }
          get keysUpward() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUpward : []
          }
          set keysUpward(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysUpward = UU)
          }
          get keysDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDown : []
          }
          set keysDown(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysDown = UU)
          }
          get keysDownward() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDownward : []
          }
          set keysDownward(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysDownward = UU)
          }
          get keysLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysLeft : []
          }
          set keysLeft(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysLeft = UU)
          }
          get keysRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRight : []
          }
          set keysRight(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRight = UU)
          }
          get keysRotateLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateLeft : []
          }
          set keysRotateLeft(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRotateLeft = UU)
          }
          get keysRotateRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateRight : []
          }
          set keysRotateRight(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRotateRight = UU)
          }
          get keysRotateUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateUp : []
          }
          set keysRotateUp(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRotateUp = UU)
          }
          get keysRotateDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateDown : []
          }
          set keysRotateDown(UU) {
            const uU = this.inputs.attached.keyboard;
            uU && (uU.keysRotateDown = UU)
          }
          constructor(UU, uU, FU) {
            var aU;
            super(UU, uU, FU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), aU = this, this.ellipsoid = (0, tU.l)(this, oU, new gU.p(.5, 1, .5)), this.ellipsoidOffset = ((0, tU.l)(this, WU), (0, tU.l)(this, KU, new gU.p(0, 0, 0))), this.checkCollisions = ((0, tU.l)(this, xU), (0, tU.l)(this, LU, !1)), this.applyGravity = ((0, tU.l)(this, eU), (0, tU.l)(this, bU, !1)), this.inputs = (0, tU.l)(this, qU), this._needMoveForGravity = !1, this._oldPosition = gU.p.Zero(), this._diffPosition = gU.p.Zero(), this._newPosition = gU.p.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(UU, uU) {
              let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              aU._newPosition.XM(uU), aU._newPosition.subtractToRef(aU._oldPosition, aU._diffPosition), aU._diffPosition.length() > PU.b.CollisionsEpsilon && (aU.position.addToRef(aU._diffPosition, aU._deferredPositionUpdate), aU._deferOnly ? aU._deferredUpdated = !0 : aU.position.XM(aU._deferredPositionUpdate), aU.TW && FU && aU.TW(FU))
            }, this.inputs = new GU(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(UU, uU) {
            uU = dU.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(uU)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new gU.p(0, 0, 0), this.cameraRotation = new gU.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(UU) {
            this._collisionMask = isNaN(UU) ? -1 : UU
          }
          _collideWithWorld(UU) {
            let uU;
            uU = this.parent ? gU.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, uU.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const FU = this.vY().collisionCoordinator;
            this._collider || (this._collider = FU.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let tU = UU;
            this.applyGravity && (tU = UU.add(this.vY().gravity)), FU.getNewPosition(this._oldPosition, tU, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = gU.p.Zero(), this._transformedDirection = gU.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(UU) {
            this._needMoveForGravity = UU
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.vY().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(AU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.I)()], FU = [(0, aU.I)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: UU => "ellipsoid" in UU,
              get: UU => UU.ellipsoid,
              set: (UU, uU) => {
                UU.ellipsoid = uU
              }
            },
            metadata: gU
          }, oU, WU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "ellipsoidOffset" in UU,
              get: UU => UU.ellipsoidOffset,
              set: (UU, uU) => {
                UU.ellipsoidOffset = uU
              }
            },
            metadata: gU
          }, KU, xU), (0, tU.j)(null, null, nU, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: UU => "checkCollisions" in UU,
              get: UU => UU.checkCollisions,
              set: (UU, uU) => {
                UU.checkCollisions = uU
              }
            },
            metadata: gU
          }, LU, eU), (0, tU.j)(null, null, NU, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: UU => "applyGravity" in UU,
              get: UU => UU.applyGravity,
              set: (UU, uU) => {
                UU.applyGravity = uU
              }
            },
            metadata: gU
          }, bU, qU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      yU = !1;
    yU || (yU = !0, (0, hU.f)("BABYLON.FreeCamera", EU))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);