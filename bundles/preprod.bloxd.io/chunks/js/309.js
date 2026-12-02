export const id = 309;
export const ids = [309];
export const modules = {
  43537: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => FV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(43542),
      SV = PV(43565),
      gV = PV(43512),
      jV = PV(43439);
    let ZV = (() => {
      var VV;
      let XV, PV, IV, SV, ZV, cV, bV, kV, LV, TV, wV, nV = [],
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        OV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [];
      return VV = class {
        constructor() {
          this.keysUp = (0, tV.k)(this, nV, [38]), this.keysUpward = ((0, tV.k)(this, eV), (0, tV.k)(this, sV, [33])), this.keysDown = ((0, tV.k)(this, YV), (0, tV.k)(this, UV, [40])), this.keysDownward = ((0, tV.k)(this, CV), (0, tV.k)(this, lV, [34])), this.keysLeft = ((0, tV.k)(this, EV), (0, tV.k)(this, OV, [37])), this.keysRight = ((0, tV.k)(this, FV), (0, tV.k)(this, KV, [39])), this.rotationSpeed = ((0, tV.k)(this, rV), (0, tV.k)(this, WV, .5)), this.keysRotateLeft = ((0, tV.k)(this, dV), (0, tV.k)(this, aV, [])), this.keysRotateRight = ((0, tV.k)(this, iV), (0, tV.k)(this, zV, [])), this.keysRotateUp = ((0, tV.k)(this, uV), (0, tV.k)(this, vV, [])), this.keysRotateDown = ((0, tV.k)(this, DV), (0, tV.k)(this, BV, [])), this._keys = ((0, tV.k)(this, QV), new Array)
        }
        attachControl(VV) {
          VV = jV.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.xJ(), this._engine = this._scene.QL(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((XV => {
            const PV = XV.event;
            if (!PV.metaKey)
              if (XV.type === gV.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysUpward.indexOf(PV.keyCode) || -1 !== this.keysDownward.indexOf(PV.keyCode) || -1 !== this.keysRotateLeft.indexOf(PV.keyCode) || -1 !== this.keysRotateRight.indexOf(PV.keyCode) || -1 !== this.keysRotateUp.indexOf(PV.keyCode) || -1 !== this.keysRotateDown.indexOf(PV.keyCode)) {
                  -1 === this._keys.indexOf(PV.keyCode) && this._keys.push(PV.keyCode), VV || PV.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysUpward.indexOf(PV.keyCode) || -1 !== this.keysDownward.indexOf(PV.keyCode) || -1 !== this.keysRotateLeft.indexOf(PV.keyCode) || -1 !== this.keysRotateRight.indexOf(PV.keyCode) || -1 !== this.keysRotateUp.indexOf(PV.keyCode) || -1 !== this.keysRotateDown.indexOf(PV.keyCode)) {
              const XV = this._keys.indexOf(PV.keyCode);
              XV >= 0 && this._keys.splice(XV, 1), VV || PV.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const VV = this.camera,
              XV = VV.movement.input,
              PV = XV.getEntry("keyboard", "translate"),
              tV = XV.getEntry("keyboard", "rotate"),
              pV = tV?.sensitivity ?? 1,
              IV = VV._localDirection.IPV(0, 0, 0);
            for (let fV = 0; fV < this._keys.length; fV++) {
              const XV = this._keys[fV]; - 1 !== this.keysLeft.indexOf(XV) ? IV.x -= 1 : -1 !== this.keysUp.indexOf(XV) ? IV.z += 1 : -1 !== this.keysRight.indexOf(XV) ? IV.x += 1 : -1 !== this.keysDown.indexOf(XV) ? IV.z -= 1 : -1 !== this.keysUpward.indexOf(XV) ? IV.y += 1 : -1 !== this.keysDownward.indexOf(XV) ? IV.y -= 1 : -1 !== this.keysRotateLeft.indexOf(XV) ? tV && (VV.cameraRotation.y -= this._getLocalRotation() * pV) : -1 !== this.keysRotateRight.indexOf(XV) ? tV && (VV.cameraRotation.y += this._getLocalRotation() * pV) : -1 !== this.keysRotateUp.indexOf(XV) ? tV && (VV.cameraRotation.x -= this._getLocalRotation() * pV) : -1 !== this.keysRotateDown.indexOf(XV) && tV && (VV.cameraRotation.x += this._getLocalRotation() * pV)
            }
            if (PV && (0 !== IV.x || 0 !== IV.y || 0 !== IV.z)) {
              const XV = VV._computeLocalCameraSpeed() * (PV.sensitivity ?? 1);
              IV.normalize().scaleInPlace(XV), VV.xJ().useRightHandedSystem && (IV.z *= -1), VV.getViewMatrix().invertToRef(VV._cameraTransformMatrix), fV.o.TransformNormalToRef(IV, VV._cameraTransformMatrix, VV._transformedDirection), VV.cameraDirection.addInPlace(VV._transformedDirection)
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
          const VV = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * VV
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], wV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysUp" in VV,
            get: VV => VV.keysUp,
            set: (VV, XV) => {
              VV.keysUp = XV
            }
          },
          metadata: fV
        }, nV, eV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysUpward" in VV,
            get: VV => VV.keysUpward,
            set: (VV, XV) => {
              VV.keysUpward = XV
            }
          },
          metadata: fV
        }, sV, YV), (0, tV.j)(null, null, IV, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysDown" in VV,
            get: VV => VV.keysDown,
            set: (VV, XV) => {
              VV.keysDown = XV
            }
          },
          metadata: fV
        }, UV, CV), (0, tV.j)(null, null, SV, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysDownward" in VV,
            get: VV => VV.keysDownward,
            set: (VV, XV) => {
              VV.keysDownward = XV
            }
          },
          metadata: fV
        }, lV, EV), (0, tV.j)(null, null, ZV, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysLeft" in VV,
            get: VV => VV.keysLeft,
            set: (VV, XV) => {
              VV.keysLeft = XV
            }
          },
          metadata: fV
        }, OV, FV), (0, tV.j)(null, null, cV, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRight" in VV,
            get: VV => VV.keysRight,
            set: (VV, XV) => {
              VV.keysRight = XV
            }
          },
          metadata: fV
        }, KV, rV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: VV => "rotationSpeed" in VV,
            get: VV => VV.rotationSpeed,
            set: (VV, XV) => {
              VV.rotationSpeed = XV
            }
          },
          metadata: fV
        }, WV, dV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRotateLeft" in VV,
            get: VV => VV.keysRotateLeft,
            set: (VV, XV) => {
              VV.keysRotateLeft = XV
            }
          },
          metadata: fV
        }, aV, iV), (0, tV.j)(null, null, LV, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRotateRight" in VV,
            get: VV => VV.keysRotateRight,
            set: (VV, XV) => {
              VV.keysRotateRight = XV
            }
          },
          metadata: fV
        }, zV, uV), (0, tV.j)(null, null, TV, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRotateUp" in VV,
            get: VV => VV.keysRotateUp,
            set: (VV, XV) => {
              VV.keysRotateUp = XV
            }
          },
          metadata: fV
        }, vV, DV), (0, tV.j)(null, null, wV, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: VV => "keysRotateDown" in VV,
            get: VV => VV.keysRotateDown,
            set: (VV, XV) => {
              VV.keysRotateDown = XV
            }
          },
          metadata: fV
        }, BV, QV), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV
    })();
    SV.d.FreeCameraKeyboardMoveInput = ZV;
    var cV = PV(39997),
      bV = PV(43506);
    let kV = (() => {
      var VV;
      let XV, PV, fV = [],
        IV = [],
        SV = [],
        gV = [];
      return VV = class {
        _applyPointerRotation(VV, XV) {
          this._pointerConditions.button = this._currentActiveButton;
          const PV = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!PV || "rotate" !== PV.interaction) return;
          const tV = PV.Z5 ?? PV.sensitivity ?? 1 / this.angularSensibility,
            pV = PV.Y5 ?? PV.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += VV * tV, this.camera.cameraRotation.x += XV * pV
        }
        constructor() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = VV, this.buttons = (0, tV.k)(this, fV, [0, 1, 2]), this.angularSensibility = ((0, tV.k)(this, IV), (0, tV.k)(this, SV, 2e3)), this._pointerInput = (0, tV.k)(this, gV), this._previousPosition = null, this.onPointerMovedObservable = new cV.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(VV) {
          VV = jV.i.BackCompatCameraNoPreventDefault(arguments);
          const XV = this.camera.QL(),
            PV = XV.getInputElement();
          this._pointerInput || (this._pointerInput = tV => {
            const pV = tV.event,
              fV = "touch" === pV.pointerType;
            if (!this.touchEnabled && fV) return;
            if (tV.type !== bV.e.POINTERMOVE && -1 === this.buttons.indexOf(pV.button)) return;
            const IV = pV.target;
            if (tV.type === bV.e.POINTERDOWN) {
              if (fV && -1 !== this._activePointerId || !fV && -1 !== this._currentActiveButton) return;
              this._activePointerId = pV.pointerId;
              try {
                IV?.setPointerCapture(pV.pointerId)
              } catch (SV) {} - 1 === this._currentActiveButton && (this._currentActiveButton = pV.button), this._previousPosition = {
                x: pV.clientX,
                y: pV.clientY
              }, VV || (pV.preventDefault(), PV && PV.focus()), XV.isPointerLock && this._onMouseMove && this._onMouseMove(tV.event)
            } else if (tV.type === bV.e.POINTERUP) {
              if (fV && this._activePointerId !== pV.pointerId || !fV && this._currentActiveButton !== pV.button) return;
              try {
                IV?.releasePointerCapture(pV.pointerId)
              } catch (SV) {}
              this._currentActiveButton = -1, this._previousPosition = null, VV || pV.preventDefault(), this._activePointerId = -1
            } else if (tV.type === bV.e.POINTERMOVE && (this._activePointerId === pV.pointerId || !fV))
              if (XV.isPointerLock && this._onMouseMove) this._onMouseMove(tV.event);
              else if (this._previousPosition) {
              const XV = this.camera._calculateHandednessMultiplier(),
                PV = (pV.clientX - this._previousPosition.x) * XV,
                tV = (pV.clientY - this._previousPosition.y) * XV;
              this._allowCameraRotation && this._applyPointerRotation(PV, tV), this.onPointerMovedObservable.notifyObservers({
                offsetX: PV,
                offsetY: tV
              }), this._previousPosition = {
                x: pV.clientX,
                y: pV.clientY
              }, VV || pV.preventDefault()
            }
          }), this._onMouseMove = PV => {
            if (!XV.isPointerLock) return;
            const tV = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(PV.movementX * tV, PV.movementY * tV), this._previousPosition = null, VV || PV.preventDefault()
          }, this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._pointerInput, bV.e.POINTERDOWN | bV.e.POINTERUP | bV.e.POINTERMOVE), PV && (this._contextMenuBind = VV => this.onContextMenu(VV), PV.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(VV) {
          VV.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const VV = this.camera.QL().getInputElement();
              VV && VV.removeEventListener("contextmenu", this._contextMenuBind)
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
        const jV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: VV => "buttons" in VV,
            get: VV => VV.buttons,
            set: (VV, XV) => {
              VV.buttons = XV
            }
          },
          metadata: jV
        }, fV, IV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: VV => "angularSensibility" in VV,
            get: VV => VV.angularSensibility,
            set: (VV, XV) => {
              VV.angularSensibility = XV
            }
          },
          metadata: jV
        }, SV, gV), jV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jV
        })
      })(), VV
    })();
    SV.d.FreeCameraMouseInput = kV;
    var LV = PV(43520);
    let TV = (() => {
      var VV;
      let XV, PV, fV, IV = [],
        SV = [],
        gV = [],
        ZV = [],
        kV = [],
        TV = [];
      return VV = class {
        constructor() {
          this.wheelPrecisionX = (0, tV.k)(this, IV, 3), this.wheelPrecisionY = ((0, tV.k)(this, SV), (0, tV.k)(this, gV, 3)), this.wheelPrecisionZ = ((0, tV.k)(this, ZV), (0, tV.k)(this, kV, 3)), this.onChangedObservable = ((0, tV.k)(this, TV), new cV.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(VV) {
          VV = jV.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = XV => {
            if (XV.type !== bV.e.POINTERWHEEL) return;
            const PV = XV.event,
              tV = PV.deltaMode === LV.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * tV * PV.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * tV * PV.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * tV * PV.deltaZ / this._normalize, PV.preventDefault && (VV || PV.preventDefault())
          }, this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._wheel, bV.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const jV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelPrecisionX" in VV,
            get: VV => VV.wheelPrecisionX,
            set: (VV, XV) => {
              VV.wheelPrecisionX = XV
            }
          },
          metadata: jV
        }, IV, SV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelPrecisionY" in VV,
            get: VV => VV.wheelPrecisionY,
            set: (VV, XV) => {
              VV.wheelPrecisionY = XV
            }
          },
          metadata: jV
        }, gV, ZV), (0, tV.j)(null, null, fV, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelPrecisionZ" in VV,
            get: VV => VV.wheelPrecisionZ,
            set: (VV, XV) => {
              VV.wheelPrecisionZ = XV
            }
          },
          metadata: jV
        }, kV, TV), jV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jV
        })
      })(), VV
    })();
    var wV;
    ! function(VV) {
      VV[VV.MoveRelative = 0] = "MoveRelative", VV[VV.RotateRelative = 1] = "RotateRelative", VV[VV.MoveScene = 2] = "MoveScene"
    }(wV || (wV = {}));
    let nV = (() => {
      var VV;
      let XV, PV, IV, SV, gV, jV, ZV, cV, bV, kV = TV,
        LV = [];
      return VV = class extends kV {
        constructor() {
          super(...arguments), this.camera = (0, tV.k)(this, LV), this._moveRelative = fV.o.Zero(), this._rotateRelative = fV.o.Zero(), this._moveScene = fV.o.Zero(), this._wheelXAction = wV.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = wV.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(VV) {
          null === VV && this._wheelXAction !== wV.MoveRelative || (this._wheelXAction = wV.MoveRelative, this._wheelXActionCoordinate = VV)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== wV.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(VV) {
          null === VV && this._wheelYAction !== wV.MoveRelative || (this._wheelYAction = wV.MoveRelative, this._wheelYActionCoordinate = VV)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== wV.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(VV) {
          null === VV && this._wheelZAction !== wV.MoveRelative || (this._wheelZAction = wV.MoveRelative, this._wheelZActionCoordinate = VV)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== wV.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(VV) {
          null === VV && this._wheelXAction !== wV.RotateRelative || (this._wheelXAction = wV.RotateRelative, this._wheelXActionCoordinate = VV)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== wV.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(VV) {
          null === VV && this._wheelYAction !== wV.RotateRelative || (this._wheelYAction = wV.RotateRelative, this._wheelYActionCoordinate = VV)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== wV.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(VV) {
          null === VV && this._wheelZAction !== wV.RotateRelative || (this._wheelZAction = wV.RotateRelative, this._wheelZActionCoordinate = VV)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== wV.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(VV) {
          null === VV && this._wheelXAction !== wV.MoveScene || (this._wheelXAction = wV.MoveScene, this._wheelXActionCoordinate = VV)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== wV.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(VV) {
          null === VV && this._wheelYAction !== wV.MoveScene || (this._wheelYAction = wV.MoveScene, this._wheelYActionCoordinate = VV)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== wV.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(VV) {
          null === VV && this._wheelZAction !== wV.MoveScene || (this._wheelZAction = wV.MoveScene, this._wheelZActionCoordinate = VV)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== wV.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.KXV(0), this._rotateRelative.KXV(0), this._moveScene.KXV(0), this._updateCamera(), this.camera.xJ().useRightHandedSystem && (this._moveRelative.z *= -1);
          const VV = fV.b.Zero();
          this.camera.getViewMatrix().invertToRef(VV);
          const XV = fV.o.Zero();
          fV.o.TransformNormalToRef(this._moveRelative, VV, XV), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(XV), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(VV, XV, PV) {
          if (0 === VV) return;
          if (null === XV || null === PV) return;
          let tV = null;
          switch (XV) {
            case wV.MoveRelative:
              tV = this._moveRelative;
              break;
            case wV.RotateRelative:
              tV = this._rotateRelative;
              break;
            case wV.MoveScene:
              tV = this._moveScene
          }
          switch (PV) {
            case 0:
              tV.set(VV, 0, 0);
              break;
            case 1:
              tV.set(0, VV, 0);
              break;
            case 2:
              tV.set(0, 0, VV)
          }
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(kV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], (0, tV.j)(VV, null, XV, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelXMoveRelative" in VV,
            set: (VV, XV) => {
              VV.wheelXMoveRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, PV, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelYMoveRelative" in VV,
            set: (VV, XV) => {
              VV.wheelYMoveRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, IV, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelZMoveRelative" in VV,
            set: (VV, XV) => {
              VV.wheelZMoveRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, SV, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelXRotateRelative" in VV,
            set: (VV, XV) => {
              VV.wheelXRotateRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, gV, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelYRotateRelative" in VV,
            set: (VV, XV) => {
              VV.wheelYRotateRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, jV, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelZRotateRelative" in VV,
            set: (VV, XV) => {
              VV.wheelZRotateRelative = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, ZV, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelXMoveScene" in VV,
            set: (VV, XV) => {
              VV.wheelXMoveScene = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, cV, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelYMoveScene" in VV,
            set: (VV, XV) => {
              VV.wheelYMoveScene = XV
            }
          },
          metadata: fV
        }, null, LV), (0, tV.j)(VV, null, bV, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: VV => "wheelZMoveScene" in VV,
            set: (VV, XV) => {
              VV.wheelZMoveScene = XV
            }
          },
          metadata: fV
        }, null, LV), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV
    })();
    SV.d.FreeCameraMouseWheelInput = nV;
    let eV = (() => {
      var VV;
      let XV, PV, IV = [],
        SV = [],
        gV = [],
        ZV = [];
      return VV = class {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = VV, this.touchAngularSensibility = (0, tV.k)(this, IV, 2e5), this.touchMoveSensibility = ((0, tV.k)(this, SV), (0, tV.k)(this, gV, 250)), this.singleFingerRotate = ((0, tV.k)(this, ZV), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = jV.i.IsSafari()
        }
        attachControl(VV) {
          VV = jV.i.BackCompatCameraNoPreventDefault(arguments);
          let XV = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = PV => {
              const tV = PV.event,
                pV = "mouse" === tV.pointerType || this._isSafari && "undefined" === typeof tV.pointerType;
              if (this.allowMouse || !pV)
                if (PV.type === bV.e.POINTERDOWN) {
                  if (VV || tV.preventDefault(), this._pointerPressed.push(tV.pointerId), 1 !== this._pointerPressed.length) return;
                  XV = {
                    x: tV.clientX,
                    y: tV.clientY
                  }
                } else if (PV.type === bV.e.POINTERUP) {
                VV || tV.preventDefault();
                const PV = this._pointerPressed.indexOf(tV.pointerId);
                if (-1 === PV) return;
                if (this._pointerPressed.splice(PV, 1), 0 != PV) return;
                XV = null, this._offsetX = null, this._offsetY = null
              } else if (PV.type === bV.e.POINTERMOVE) {
                if (VV || tV.preventDefault(), !XV) return;
                if (0 != this._pointerPressed.indexOf(tV.pointerId)) return;
                this._offsetX = tV.clientX - XV.x, this._offsetY = -(tV.clientY - XV.y)
              }
            }), this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._pointerInput, bV.e.POINTERDOWN | bV.e.POINTERUP | bV.e.POINTERMOVE), this._onLostFocus) {
            const VV = this.camera.QL().getInputElement();
            VV && VV.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const VV = this.camera.QL().getInputElement();
              VV && VV.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const VV = this.camera,
            XV = VV.movement.input,
            PV = XV.getEntry("touch", "rotate"),
            tV = XV.getEntry("touch", "translate"),
            pV = VV._calculateHandednessMultiplier(),
            IV = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (PV) {
            const XV = PV.sensitivity ?? 1 / this.touchAngularSensibility;
            VV.cameraRotation.y = this._offsetX * pV * XV, IV && (VV.cameraRotation.x = -this._offsetY * pV * XV)
          }
          if (!IV && tV) {
            const XV = VV._computeLocalCameraSpeed(),
              PV = tV.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              pV = fV.l.hL[0];
            pV.IPV(0, 0, XV * this._offsetY * PV), fV.b.RotationYawPitchRollToRef(VV.rotation.y, VV.rotation.x, 0, VV._cameraRotationMatrix), fV.o.TransformCoordinatesToRef(pV, VV._cameraRotationMatrix, pV), VV.cameraDirection.addInPlace(pV)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: VV => "touchAngularSensibility" in VV,
            get: VV => VV.touchAngularSensibility,
            set: (VV, XV) => {
              VV.touchAngularSensibility = XV
            }
          },
          metadata: fV
        }, IV, SV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: VV => "touchMoveSensibility" in VV,
            get: VV => VV.touchMoveSensibility,
            set: (VV, XV) => {
              VV.touchMoveSensibility = XV
            }
          },
          metadata: fV
        }, gV, ZV), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV
    })();
    SV.d.FreeCameraTouchInput = eV;
    var sV, YV, UV, CV = PV(43221);
    class lV extends SV.h {
      constructor(VV) {
        super(VV), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new ZV), this
      }
      addMouse() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new kV(VV), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new nV, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new eV), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(sV = lV.prototype).addDeviceOrientation ?? (sV.addDeviceOrientation = (0, CV.j)("FreeCameraInputsManager", "addDeviceOrientation")), (YV = lV.prototype).addVirtualJoystick ?? (YV.addVirtualJoystick = (0, CV.j)("FreeCameraInputsManager", "addVirtualJoystick")), (UV = lV.prototype).addGamepad ?? (UV.addGamepad = (0, CV.j)("FreeCameraInputsManager", "addGamepad"));
    var EV = PV(43238),
      OV = PV(40011);
    let FV = (() => {
        var VV;
        let XV, PV, SV, gV, ZV = IV.h,
          cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [],
          nV = [],
          eV = [];
        return VV = class extends ZV {
          get angularSensibility() {
            const VV = this.inputs.attached.mouse;
            return VV ? VV.angularSensibility : 0
          }
          set angularSensibility(VV) {
            const XV = this.inputs.attached.mouse;
            XV && (XV.angularSensibility = VV)
          }
          get keysUp() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysUp : []
          }
          set keysUp(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysUp = VV)
          }
          get keysUpward() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysUpward : []
          }
          set keysUpward(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysUpward = VV)
          }
          get keysDown() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysDown : []
          }
          set keysDown(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysDown = VV)
          }
          get keysDownward() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysDownward : []
          }
          set keysDownward(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysDownward = VV)
          }
          get keysLeft() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysLeft : []
          }
          set keysLeft(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysLeft = VV)
          }
          get keysRight() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRight : []
          }
          set keysRight(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRight = VV)
          }
          get keysRotateLeft() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRotateLeft : []
          }
          set keysRotateLeft(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRotateLeft = VV)
          }
          get keysRotateRight() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRotateRight : []
          }
          set keysRotateRight(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRotateRight = VV)
          }
          get keysRotateUp() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRotateUp : []
          }
          set keysRotateUp(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRotateUp = VV)
          }
          get keysRotateDown() {
            const VV = this.inputs.attached.keyboard;
            return VV ? VV.keysRotateDown : []
          }
          set keysRotateDown(VV) {
            const XV = this.inputs.attached.keyboard;
            XV && (XV.keysRotateDown = VV)
          }
          constructor(VV, XV, PV) {
            var pV;
            super(VV, XV, PV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), pV = this, this.ellipsoid = (0, tV.k)(this, cV, new fV.o(.5, 1, .5)), this.ellipsoidOffset = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, new fV.o(0, 0, 0))), this.checkCollisions = ((0, tV.k)(this, LV), (0, tV.k)(this, TV, !1)), this.applyGravity = ((0, tV.k)(this, wV), (0, tV.k)(this, nV, !1)), this.inputs = (0, tV.k)(this, eV), this._needMoveForGravity = !1, this._oldPosition = fV.o.Zero(), this._diffPosition = fV.o.Zero(), this._newPosition = fV.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(VV, XV) {
              let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              pV._newPosition.oB(XV), pV._newPosition.subtractToRef(pV._oldPosition, pV._diffPosition), pV._diffPosition.length() > EV.d.CollisionsEpsilon && (pV.position.addToRef(pV._diffPosition, pV._deferredPositionUpdate), pV._deferOnly ? pV._deferredUpdated = !0 : pV.position.oB(pV._deferredPositionUpdate), pV.ub && PV && pV.ub(PV))
            }, this.inputs = new lV(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(VV, XV) {
            XV = jV.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(XV)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new fV.o(0, 0, 0), this.cameraRotation = new fV.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(VV) {
            this._collisionMask = isNaN(VV) ? -1 : VV
          }
          _collideWithWorld(VV) {
            let XV;
            XV = this.parent ? fV.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, XV.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const PV = this.xJ().collisionCoordinator;
            this._collider || (this._collider = PV.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let tV = VV;
            this.applyGravity && (tV = VV.add(this.xJ().gravity)), PV.getNewPosition(this._oldPosition, tV, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = fV.o.Zero(), this._transformedDirection = fV.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(VV) {
            this._needMoveForGravity = VV
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.xJ().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.G)()], PV = [(0, pV.G)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: VV => "ellipsoid" in VV,
              get: VV => VV.ellipsoid,
              set: (VV, XV) => {
                VV.ellipsoid = XV
              }
            },
            metadata: fV
          }, cV, bV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: VV => "ellipsoidOffset" in VV,
              get: VV => VV.ellipsoidOffset,
              set: (VV, XV) => {
                VV.ellipsoidOffset = XV
              }
            },
            metadata: fV
          }, kV, LV), (0, tV.j)(null, null, SV, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: VV => "checkCollisions" in VV,
              get: VV => VV.checkCollisions,
              set: (VV, XV) => {
                VV.checkCollisions = XV
              }
            },
            metadata: fV
          }, TV, wV), (0, tV.j)(null, null, gV, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: VV => "applyGravity" in VV,
              get: VV => VV.applyGravity,
              set: (VV, XV) => {
                VV.applyGravity = XV
              }
            },
            metadata: fV
          }, nV, eV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      KV = !1;
    KV || (KV = !0, (0, OV.g)("BABYLON.FreeCamera", FV))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);