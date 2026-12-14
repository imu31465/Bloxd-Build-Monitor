export const id = 314;
export const ids = [314];
export const modules = {
  41528: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => lT
    });
    var dT = NT(41319),
      yT = NT(41323),
      rT = NT(41278),
      xT = NT(41537),
      YT = NT(41571),
      GT = NT(41502),
      oT = NT(41408);
    let VT = (() => {
      var TT;
      let wT, NT, xT, YT, VT, hT, mT, WT, BT, FT, RT, ST = [],
        AT = [],
        DT = [],
        MT = [],
        uT = [],
        fT = [],
        kT = [],
        XT = [],
        UT = [],
        lT = [],
        bT = [],
        gT = [],
        eT = [],
        LT = [],
        ET = [],
        iT = [],
        cT = [],
        KT = [],
        jT = [],
        PT = [],
        qT = [],
        zT = [];
      return TT = class {
        constructor() {
          this.keysUp = (0, dT.k)(this, ST, [38]), this.keysUpward = ((0, dT.k)(this, AT), (0, dT.k)(this, DT, [33])), this.keysDown = ((0, dT.k)(this, MT), (0, dT.k)(this, uT, [40])), this.keysDownward = ((0, dT.k)(this, fT), (0, dT.k)(this, kT, [34])), this.keysLeft = ((0, dT.k)(this, XT), (0, dT.k)(this, UT, [37])), this.keysRight = ((0, dT.k)(this, lT), (0, dT.k)(this, bT, [39])), this.rotationSpeed = ((0, dT.k)(this, gT), (0, dT.k)(this, eT, .5)), this.keysRotateLeft = ((0, dT.k)(this, LT), (0, dT.k)(this, ET, [])), this.keysRotateRight = ((0, dT.k)(this, iT), (0, dT.k)(this, cT, [])), this.keysRotateUp = ((0, dT.k)(this, KT), (0, dT.k)(this, jT, [])), this.keysRotateDown = ((0, dT.k)(this, PT), (0, dT.k)(this, qT, [])), this._keys = ((0, dT.k)(this, zT), new Array)
        }
        attachControl(TT) {
          TT = oT.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.dTT(), this._engine = this._scene.bS(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((wT => {
            const NT = wT.event;
            if (!NT.metaKey)
              if (wT.type === GT.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysUpward.indexOf(NT.keyCode) || -1 !== this.keysDownward.indexOf(NT.keyCode) || -1 !== this.keysRotateLeft.indexOf(NT.keyCode) || -1 !== this.keysRotateRight.indexOf(NT.keyCode) || -1 !== this.keysRotateUp.indexOf(NT.keyCode) || -1 !== this.keysRotateDown.indexOf(NT.keyCode)) {
                  -1 === this._keys.indexOf(NT.keyCode) && this._keys.push(NT.keyCode), TT || NT.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysUpward.indexOf(NT.keyCode) || -1 !== this.keysDownward.indexOf(NT.keyCode) || -1 !== this.keysRotateLeft.indexOf(NT.keyCode) || -1 !== this.keysRotateRight.indexOf(NT.keyCode) || -1 !== this.keysRotateUp.indexOf(NT.keyCode) || -1 !== this.keysRotateDown.indexOf(NT.keyCode)) {
              const wT = this._keys.indexOf(NT.keyCode);
              wT >= 0 && this._keys.splice(wT, 1), TT || NT.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const TT = this.camera,
              wT = TT.movement.input,
              NT = wT.getEntry("keyboard", "translate"),
              dT = wT.getEntry("keyboard", "rotate"),
              yT = dT?.sensitivity ?? 1,
              xT = TT._localDirection.VdT(0, 0, 0);
            for (let rT = 0; rT < this._keys.length; rT++) {
              const wT = this._keys[rT]; - 1 !== this.keysLeft.indexOf(wT) ? xT.x -= 1 : -1 !== this.keysUp.indexOf(wT) ? xT.z += 1 : -1 !== this.keysRight.indexOf(wT) ? xT.x += 1 : -1 !== this.keysDown.indexOf(wT) ? xT.z -= 1 : -1 !== this.keysUpward.indexOf(wT) ? xT.y += 1 : -1 !== this.keysDownward.indexOf(wT) ? xT.y -= 1 : -1 !== this.keysRotateLeft.indexOf(wT) ? dT && (TT.cameraRotation.y -= this._getLocalRotation() * yT) : -1 !== this.keysRotateRight.indexOf(wT) ? dT && (TT.cameraRotation.y += this._getLocalRotation() * yT) : -1 !== this.keysRotateUp.indexOf(wT) ? dT && (TT.cameraRotation.x -= this._getLocalRotation() * yT) : -1 !== this.keysRotateDown.indexOf(wT) && dT && (TT.cameraRotation.x += this._getLocalRotation() * yT)
            }
            if (NT && (0 !== xT.x || 0 !== xT.y || 0 !== xT.z)) {
              const wT = TT._computeLocalCameraSpeed() * (NT.sensitivity ?? 1);
              xT.normalize().scaleInPlace(wT), TT.dTT().useRightHandedSystem && (xT.z *= -1), TT.getViewMatrix().invertToRef(TT._cameraTransformMatrix), rT.p.TransformNormalToRef(xT, TT._cameraTransformMatrix, TT._transformedDirection), TT.cameraDirection.addInPlace(TT._transformedDirection)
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
          const TT = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * TT
        }
      }, (() => {
        const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, yT.J)()], NT = [(0, yT.J)()], xT = [(0, yT.J)()], YT = [(0, yT.J)()], VT = [(0, yT.J)()], hT = [(0, yT.J)()], mT = [(0, yT.J)()], WT = [(0, yT.J)()], BT = [(0, yT.J)()], FT = [(0, yT.J)()], RT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysUp" in TT,
            get: TT => TT.keysUp,
            set: (TT, wT) => {
              TT.keysUp = wT
            }
          },
          metadata: rT
        }, ST, AT), (0, dT.h)(null, null, NT, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysUpward" in TT,
            get: TT => TT.keysUpward,
            set: (TT, wT) => {
              TT.keysUpward = wT
            }
          },
          metadata: rT
        }, DT, MT), (0, dT.h)(null, null, xT, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysDown" in TT,
            get: TT => TT.keysDown,
            set: (TT, wT) => {
              TT.keysDown = wT
            }
          },
          metadata: rT
        }, uT, fT), (0, dT.h)(null, null, YT, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysDownward" in TT,
            get: TT => TT.keysDownward,
            set: (TT, wT) => {
              TT.keysDownward = wT
            }
          },
          metadata: rT
        }, kT, XT), (0, dT.h)(null, null, VT, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysLeft" in TT,
            get: TT => TT.keysLeft,
            set: (TT, wT) => {
              TT.keysLeft = wT
            }
          },
          metadata: rT
        }, UT, lT), (0, dT.h)(null, null, hT, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRight" in TT,
            get: TT => TT.keysRight,
            set: (TT, wT) => {
              TT.keysRight = wT
            }
          },
          metadata: rT
        }, bT, gT), (0, dT.h)(null, null, mT, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: TT => "rotationSpeed" in TT,
            get: TT => TT.rotationSpeed,
            set: (TT, wT) => {
              TT.rotationSpeed = wT
            }
          },
          metadata: rT
        }, eT, LT), (0, dT.h)(null, null, WT, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRotateLeft" in TT,
            get: TT => TT.keysRotateLeft,
            set: (TT, wT) => {
              TT.keysRotateLeft = wT
            }
          },
          metadata: rT
        }, ET, iT), (0, dT.h)(null, null, BT, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRotateRight" in TT,
            get: TT => TT.keysRotateRight,
            set: (TT, wT) => {
              TT.keysRotateRight = wT
            }
          },
          metadata: rT
        }, cT, KT), (0, dT.h)(null, null, FT, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRotateUp" in TT,
            get: TT => TT.keysRotateUp,
            set: (TT, wT) => {
              TT.keysRotateUp = wT
            }
          },
          metadata: rT
        }, jT, PT), (0, dT.h)(null, null, RT, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRotateDown" in TT,
            get: TT => TT.keysRotateDown,
            set: (TT, wT) => {
              TT.keysRotateDown = wT
            }
          },
          metadata: rT
        }, qT, zT), rT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rT
        })
      })(), TT
    })();
    YT.c.FreeCameraKeyboardMoveInput = VT;
    var hT = NT(41143),
      mT = NT(41500);
    let WT = (() => {
      var TT;
      let wT, NT, rT = [],
        xT = [],
        YT = [],
        GT = [];
      return TT = class {
        _applyPointerRotation(TT, wT) {
          this._pointerConditions.button = this._currentActiveButton;
          const NT = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!NT || "rotate" !== NT.interaction) return;
          const dT = NT.B5 ?? NT.sensitivity ?? 1 / this.angularSensibility,
            yT = NT.T_ ?? NT.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += TT * dT, this.camera.cameraRotation.x += wT * yT
        }
        constructor() {
          let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = TT, this.buttons = (0, dT.k)(this, rT, [0, 1, 2]), this.angularSensibility = ((0, dT.k)(this, xT), (0, dT.k)(this, YT, 2e3)), this._pointerInput = (0, dT.k)(this, GT), this._previousPosition = null, this.onPointerMovedObservable = new hT.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(TT) {
          TT = oT.e.BackCompatCameraNoPreventDefault(arguments);
          const wT = this.camera.bS(),
            NT = wT.getInputElement();
          this._pointerInput || (this._pointerInput = dT => {
            const yT = dT.event,
              rT = "touch" === yT.pointerType;
            if (!this.touchEnabled && rT) return;
            if (dT.type !== mT.b.POINTERMOVE && -1 === this.buttons.indexOf(yT.button)) return;
            const xT = yT.target;
            if (dT.type === mT.b.POINTERDOWN) {
              if (rT && -1 !== this._activePointerId || !rT && -1 !== this._currentActiveButton) return;
              this._activePointerId = yT.pointerId;
              try {
                xT?.setPointerCapture(yT.pointerId)
              } catch (YT) {} - 1 === this._currentActiveButton && (this._currentActiveButton = yT.button), this._previousPosition = {
                x: yT.clientX,
                y: yT.clientY
              }, TT || (yT.preventDefault(), NT && NT.focus()), wT.isPointerLock && this._onMouseMove && this._onMouseMove(dT.event)
            } else if (dT.type === mT.b.POINTERUP) {
              if (rT && this._activePointerId !== yT.pointerId || !rT && this._currentActiveButton !== yT.button) return;
              try {
                xT?.releasePointerCapture(yT.pointerId)
              } catch (YT) {}
              this._currentActiveButton = -1, this._previousPosition = null, TT || yT.preventDefault(), this._activePointerId = -1
            } else if (dT.type === mT.b.POINTERMOVE && (this._activePointerId === yT.pointerId || !rT))
              if (wT.isPointerLock && this._onMouseMove) this._onMouseMove(dT.event);
              else if (this._previousPosition) {
              const wT = this.camera._calculateHandednessMultiplier(),
                NT = (yT.clientX - this._previousPosition.x) * wT,
                dT = (yT.clientY - this._previousPosition.y) * wT;
              this._allowCameraRotation && this._applyPointerRotation(NT, dT), this.onPointerMovedObservable.notifyObservers({
                offsetX: NT,
                offsetY: dT
              }), this._previousPosition = {
                x: yT.clientX,
                y: yT.clientY
              }, TT || yT.preventDefault()
            }
          }), this._onMouseMove = NT => {
            if (!wT.isPointerLock) return;
            const dT = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(NT.movementX * dT, NT.movementY * dT), this._previousPosition = null, TT || NT.preventDefault()
          }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._pointerInput, mT.b.POINTERDOWN | mT.b.POINTERUP | mT.b.POINTERMOVE), NT && (this._contextMenuBind = TT => this.onContextMenu(TT), NT.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(TT) {
          TT.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const TT = this.camera.bS().getInputElement();
              TT && TT.removeEventListener("contextmenu", this._contextMenuBind)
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
        const oT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, yT.J)()], NT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: TT => "buttons" in TT,
            get: TT => TT.buttons,
            set: (TT, wT) => {
              TT.buttons = wT
            }
          },
          metadata: oT
        }, rT, xT), (0, dT.h)(null, null, NT, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: TT => "angularSensibility" in TT,
            get: TT => TT.angularSensibility,
            set: (TT, wT) => {
              TT.angularSensibility = wT
            }
          },
          metadata: oT
        }, YT, GT), oT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oT
        })
      })(), TT
    })();
    YT.c.FreeCameraMouseInput = WT;
    var BT = NT(41506);
    let FT = (() => {
      var TT;
      let wT, NT, rT, xT = [],
        YT = [],
        GT = [],
        VT = [],
        WT = [],
        FT = [];
      return TT = class {
        constructor() {
          this.wheelPrecisionX = (0, dT.k)(this, xT, 3), this.wheelPrecisionY = ((0, dT.k)(this, YT), (0, dT.k)(this, GT, 3)), this.wheelPrecisionZ = ((0, dT.k)(this, VT), (0, dT.k)(this, WT, 3)), this.onChangedObservable = ((0, dT.k)(this, FT), new hT.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(TT) {
          TT = oT.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = wT => {
            if (wT.type !== mT.b.POINTERWHEEL) return;
            const NT = wT.event,
              dT = NT.deltaMode === BT.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * dT * NT.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * dT * NT.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * dT * NT.deltaZ / this._normalize, NT.preventDefault && (TT || NT.preventDefault())
          }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._wheel, mT.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const oT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, yT.J)()], NT = [(0, yT.J)()], rT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelPrecisionX" in TT,
            get: TT => TT.wheelPrecisionX,
            set: (TT, wT) => {
              TT.wheelPrecisionX = wT
            }
          },
          metadata: oT
        }, xT, YT), (0, dT.h)(null, null, NT, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelPrecisionY" in TT,
            get: TT => TT.wheelPrecisionY,
            set: (TT, wT) => {
              TT.wheelPrecisionY = wT
            }
          },
          metadata: oT
        }, GT, VT), (0, dT.h)(null, null, rT, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelPrecisionZ" in TT,
            get: TT => TT.wheelPrecisionZ,
            set: (TT, wT) => {
              TT.wheelPrecisionZ = wT
            }
          },
          metadata: oT
        }, WT, FT), oT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oT
        })
      })(), TT
    })();
    var RT;
    ! function(TT) {
      TT[TT.MoveRelative = 0] = "MoveRelative", TT[TT.RotateRelative = 1] = "RotateRelative", TT[TT.MoveScene = 2] = "MoveScene"
    }(RT || (RT = {}));
    let ST = (() => {
      var TT;
      let wT, NT, xT, YT, GT, oT, VT, hT, mT, WT = FT,
        BT = [];
      return TT = class extends WT {
        constructor() {
          super(...arguments), this.camera = (0, dT.k)(this, BT), this._moveRelative = rT.p.Zero(), this._rotateRelative = rT.p.Zero(), this._moveScene = rT.p.Zero(), this._wheelXAction = RT.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = RT.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(TT) {
          null === TT && this._wheelXAction !== RT.MoveRelative || (this._wheelXAction = RT.MoveRelative, this._wheelXActionCoordinate = TT)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== RT.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(TT) {
          null === TT && this._wheelYAction !== RT.MoveRelative || (this._wheelYAction = RT.MoveRelative, this._wheelYActionCoordinate = TT)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== RT.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(TT) {
          null === TT && this._wheelZAction !== RT.MoveRelative || (this._wheelZAction = RT.MoveRelative, this._wheelZActionCoordinate = TT)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== RT.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(TT) {
          null === TT && this._wheelXAction !== RT.RotateRelative || (this._wheelXAction = RT.RotateRelative, this._wheelXActionCoordinate = TT)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== RT.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(TT) {
          null === TT && this._wheelYAction !== RT.RotateRelative || (this._wheelYAction = RT.RotateRelative, this._wheelYActionCoordinate = TT)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== RT.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(TT) {
          null === TT && this._wheelZAction !== RT.RotateRelative || (this._wheelZAction = RT.RotateRelative, this._wheelZActionCoordinate = TT)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== RT.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(TT) {
          null === TT && this._wheelXAction !== RT.MoveScene || (this._wheelXAction = RT.MoveScene, this._wheelXActionCoordinate = TT)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== RT.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(TT) {
          null === TT && this._wheelYAction !== RT.MoveScene || (this._wheelYAction = RT.MoveScene, this._wheelYActionCoordinate = TT)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== RT.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(TT) {
          null === TT && this._wheelZAction !== RT.MoveScene || (this._wheelZAction = RT.MoveScene, this._wheelZActionCoordinate = TT)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== RT.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.I3(0), this._rotateRelative.I3(0), this._moveScene.I3(0), this._updateCamera(), this.camera.dTT().useRightHandedSystem && (this._moveRelative.z *= -1);
          const TT = rT.c.Zero();
          this.camera.getViewMatrix().invertToRef(TT);
          const wT = rT.p.Zero();
          rT.p.TransformNormalToRef(this._moveRelative, TT, wT), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(wT), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(TT, wT, NT) {
          if (0 === TT) return;
          if (null === wT || null === NT) return;
          let dT = null;
          switch (wT) {
            case RT.MoveRelative:
              dT = this._moveRelative;
              break;
            case RT.RotateRelative:
              dT = this._rotateRelative;
              break;
            case RT.MoveScene:
              dT = this._moveScene
          }
          switch (NT) {
            case 0:
              dT.set(TT, 0, 0);
              break;
            case 1:
              dT.set(0, TT, 0);
              break;
            case 2:
              dT.set(0, 0, TT)
          }
        }
      }, (() => {
        const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(WT[Symbol.metadata] ?? null) : void 0;
        wT = [(0, yT.J)()], NT = [(0, yT.J)()], xT = [(0, yT.J)()], YT = [(0, yT.J)()], GT = [(0, yT.J)()], oT = [(0, yT.J)()], VT = [(0, yT.J)()], hT = [(0, yT.J)()], mT = [(0, yT.J)()], (0, dT.h)(TT, null, wT, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelXMoveRelative" in TT,
            set: (TT, wT) => {
              TT.wheelXMoveRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, NT, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelYMoveRelative" in TT,
            set: (TT, wT) => {
              TT.wheelYMoveRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, xT, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelZMoveRelative" in TT,
            set: (TT, wT) => {
              TT.wheelZMoveRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, YT, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelXRotateRelative" in TT,
            set: (TT, wT) => {
              TT.wheelXRotateRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, GT, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelYRotateRelative" in TT,
            set: (TT, wT) => {
              TT.wheelYRotateRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, oT, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelZRotateRelative" in TT,
            set: (TT, wT) => {
              TT.wheelZRotateRelative = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, VT, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelXMoveScene" in TT,
            set: (TT, wT) => {
              TT.wheelXMoveScene = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, hT, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelYMoveScene" in TT,
            set: (TT, wT) => {
              TT.wheelYMoveScene = wT
            }
          },
          metadata: rT
        }, null, BT), (0, dT.h)(TT, null, mT, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelZMoveScene" in TT,
            set: (TT, wT) => {
              TT.wheelZMoveScene = wT
            }
          },
          metadata: rT
        }, null, BT), rT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rT
        })
      })(), TT
    })();
    YT.c.FreeCameraMouseWheelInput = ST;
    let AT = (() => {
      var TT;
      let wT, NT, xT = [],
        YT = [],
        GT = [],
        VT = [];
      return TT = class {
        constructor() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = TT, this.touchAngularSensibility = (0, dT.k)(this, xT, 2e5), this.touchMoveSensibility = ((0, dT.k)(this, YT), (0, dT.k)(this, GT, 250)), this.singleFingerRotate = ((0, dT.k)(this, VT), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = oT.e.IsSafari()
        }
        attachControl(TT) {
          TT = oT.e.BackCompatCameraNoPreventDefault(arguments);
          let wT = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = NT => {
              const dT = NT.event,
                yT = "mouse" === dT.pointerType || this._isSafari && "undefined" === typeof dT.pointerType;
              if (this.allowMouse || !yT)
                if (NT.type === mT.b.POINTERDOWN) {
                  if (TT || dT.preventDefault(), this._pointerPressed.push(dT.pointerId), 1 !== this._pointerPressed.length) return;
                  wT = {
                    x: dT.clientX,
                    y: dT.clientY
                  }
                } else if (NT.type === mT.b.POINTERUP) {
                TT || dT.preventDefault();
                const NT = this._pointerPressed.indexOf(dT.pointerId);
                if (-1 === NT) return;
                if (this._pointerPressed.splice(NT, 1), 0 != NT) return;
                wT = null, this._offsetX = null, this._offsetY = null
              } else if (NT.type === mT.b.POINTERMOVE) {
                if (TT || dT.preventDefault(), !wT) return;
                if (0 != this._pointerPressed.indexOf(dT.pointerId)) return;
                this._offsetX = dT.clientX - wT.x, this._offsetY = -(dT.clientY - wT.y)
              }
            }), this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._pointerInput, mT.b.POINTERDOWN | mT.b.POINTERUP | mT.b.POINTERMOVE), this._onLostFocus) {
            const TT = this.camera.bS().getInputElement();
            TT && TT.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const TT = this.camera.bS().getInputElement();
              TT && TT.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const TT = this.camera,
            wT = TT.movement.input,
            NT = wT.getEntry("touch", "rotate"),
            dT = wT.getEntry("touch", "translate"),
            yT = TT._calculateHandednessMultiplier(),
            xT = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (NT) {
            const wT = NT.sensitivity ?? 1 / this.touchAngularSensibility;
            TT.cameraRotation.y = this._offsetX * yT * wT, xT && (TT.cameraRotation.x = -this._offsetY * yT * wT)
          }
          if (!xT && dT) {
            const wT = TT._computeLocalCameraSpeed(),
              NT = dT.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              yT = rT.j.sE[0];
            yT.VdT(0, 0, wT * this._offsetY * NT), rT.c.RotationYawPitchRollToRef(TT.rotation.y, TT.rotation.x, 0, TT._cameraRotationMatrix), rT.p.TransformCoordinatesToRef(yT, TT._cameraRotationMatrix, yT), TT.cameraDirection.addInPlace(yT)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, yT.J)()], NT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: TT => "touchAngularSensibility" in TT,
            get: TT => TT.touchAngularSensibility,
            set: (TT, wT) => {
              TT.touchAngularSensibility = wT
            }
          },
          metadata: rT
        }, xT, YT), (0, dT.h)(null, null, NT, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: TT => "touchMoveSensibility" in TT,
            get: TT => TT.touchMoveSensibility,
            set: (TT, wT) => {
              TT.touchMoveSensibility = wT
            }
          },
          metadata: rT
        }, GT, VT), rT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rT
        })
      })(), TT
    })();
    YT.c.FreeCameraTouchInput = AT;
    var DT, MT, uT, fT = NT(41188);
    class kT extends YT.g {
      constructor(TT) {
        super(TT), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new VT), this
      }
      addMouse() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new WT(TT), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new ST, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new AT), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(DT = kT.prototype).addDeviceOrientation ?? (DT.addDeviceOrientation = (0, fT.k)("FreeCameraInputsManager", "addDeviceOrientation")), (MT = kT.prototype).addVirtualJoystick ?? (MT.addVirtualJoystick = (0, fT.k)("FreeCameraInputsManager", "addVirtualJoystick")), (uT = kT.prototype).addGamepad ?? (uT.addGamepad = (0, fT.k)("FreeCameraInputsManager", "addGamepad"));
    var XT = NT(41199),
      UT = NT(41311);
    let lT = (() => {
        var TT;
        let wT, NT, YT, GT, VT = xT.d,
          hT = [],
          mT = [],
          WT = [],
          BT = [],
          FT = [],
          RT = [],
          ST = [],
          AT = [];
        return TT = class extends VT {
          get angularSensibility() {
            const TT = this.inputs.attached.mouse;
            return TT ? TT.angularSensibility : 0
          }
          set angularSensibility(TT) {
            const wT = this.inputs.attached.mouse;
            wT && (wT.angularSensibility = TT)
          }
          get keysUp() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysUp : []
          }
          set keysUp(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysUp = TT)
          }
          get keysUpward() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysUpward : []
          }
          set keysUpward(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysUpward = TT)
          }
          get keysDown() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysDown : []
          }
          set keysDown(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysDown = TT)
          }
          get keysDownward() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysDownward : []
          }
          set keysDownward(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysDownward = TT)
          }
          get keysLeft() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysLeft : []
          }
          set keysLeft(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysLeft = TT)
          }
          get keysRight() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRight : []
          }
          set keysRight(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRight = TT)
          }
          get keysRotateLeft() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRotateLeft : []
          }
          set keysRotateLeft(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRotateLeft = TT)
          }
          get keysRotateRight() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRotateRight : []
          }
          set keysRotateRight(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRotateRight = TT)
          }
          get keysRotateUp() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRotateUp : []
          }
          set keysRotateUp(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRotateUp = TT)
          }
          get keysRotateDown() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRotateDown : []
          }
          set keysRotateDown(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRotateDown = TT)
          }
          constructor(TT, wT, NT) {
            var yT;
            super(TT, wT, NT, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), yT = this, this.ellipsoid = (0, dT.k)(this, hT, new rT.p(.5, 1, .5)), this.ellipsoidOffset = ((0, dT.k)(this, mT), (0, dT.k)(this, WT, new rT.p(0, 0, 0))), this.checkCollisions = ((0, dT.k)(this, BT), (0, dT.k)(this, FT, !1)), this.applyGravity = ((0, dT.k)(this, RT), (0, dT.k)(this, ST, !1)), this.inputs = (0, dT.k)(this, AT), this._needMoveForGravity = !1, this._oldPosition = rT.p.Zero(), this._diffPosition = rT.p.Zero(), this._newPosition = rT.p.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(TT, wT) {
              let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              yT._newPosition.I9(wT), yT._newPosition.subtractToRef(yT._oldPosition, yT._diffPosition), yT._diffPosition.length() > XT.c.CollisionsEpsilon && (yT.position.addToRef(yT._diffPosition, yT._deferredPositionUpdate), yT._deferOnly ? yT._deferredUpdated = !0 : yT.position.I9(yT._deferredPositionUpdate), yT.eB && NT && yT.eB(NT))
            }, this.inputs = new kT(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(TT, wT) {
            wT = oT.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(wT)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new rT.p(0, 0, 0), this.cameraRotation = new rT.l(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(TT) {
            this._collisionMask = isNaN(TT) ? -1 : TT
          }
          _collideWithWorld(TT) {
            let wT;
            wT = this.parent ? rT.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, wT.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const NT = this.dTT().collisionCoordinator;
            this._collider || (this._collider = NT.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let dT = TT;
            this.applyGravity && (dT = TT.add(this.dTT().gravity)), NT.getNewPosition(this._oldPosition, dT, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = rT.p.Zero(), this._transformedDirection = rT.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(TT) {
            this._needMoveForGravity = TT
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.dTT().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(VT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, yT.G)()], NT = [(0, yT.G)()], YT = [(0, yT.J)()], GT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: TT => "ellipsoid" in TT,
              get: TT => TT.ellipsoid,
              set: (TT, wT) => {
                TT.ellipsoid = wT
              }
            },
            metadata: rT
          }, hT, mT), (0, dT.h)(null, null, NT, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "ellipsoidOffset" in TT,
              get: TT => TT.ellipsoidOffset,
              set: (TT, wT) => {
                TT.ellipsoidOffset = wT
              }
            },
            metadata: rT
          }, WT, BT), (0, dT.h)(null, null, YT, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: TT => "checkCollisions" in TT,
              get: TT => TT.checkCollisions,
              set: (TT, wT) => {
                TT.checkCollisions = wT
              }
            },
            metadata: rT
          }, FT, RT), (0, dT.h)(null, null, GT, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: TT => "applyGravity" in TT,
              get: TT => TT.applyGravity,
              set: (TT, wT) => {
                TT.applyGravity = wT
              }
            },
            metadata: rT
          }, ST, AT), rT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rT
          })
        })(), TT
      })(),
      bT = !1;
    bT || (bT = !0, (0, UT.g)("BABYLON.FreeCamera", lT))
  },
  41745: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => uT,
      g: () => XT
    });
    var dT = NT(41349),
      yT = NT(41460),
      rT = NT(41708),
      xT = NT(41750),
      YT = NT(41597),
      GT = NT(41341),
      oT = NT(41400),
      VT = NT(41278),
      hT = NT(41663),
      mT = NT(41657),
      WT = NT(41643),
      BT = NT(41635),
      FT = NT(41673);
    const RT = {
      effect: null,
      subMesh: null
    };
    class ST extends mT.c {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(TT, wT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new VT.c, this._cachedWorldViewProjectionMatrix = new VT.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = NT, this._options = {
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
          ...dT
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(TT) {
        this._shaderPath = TT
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
      _checkUniform(TT) {
        -1 === this._options.uniforms.indexOf(TT) && this._options.uniforms.push(TT)
      }
      setTexture(TT, wT) {
        return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._textures[TT] = wT, this
      }
      setInternalTexture(TT, wT) {
        return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._internalTextures[TT] = wT, this
      }
      removeTexture(TT) {
        delete this._textures[TT]
      }
      setTextureArray(TT, wT) {
        return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._checkUniform(TT), this._textureArrays[TT] = wT, this
      }
      setExternalTexture(TT, wT) {
        return -1 === this._options.externalTextures.indexOf(TT) && this._options.externalTextures.push(TT), this._externalTextures[TT] = wT, this
      }
      setFloat(TT, wT) {
        return this._checkUniform(TT), this._floats[TT] = wT, this
      }
      setInt(TT, wT) {
        return this._checkUniform(TT), this._ints[TT] = wT, this
      }
      setUInt(TT, wT) {
        return this._checkUniform(TT), this._uints[TT] = wT, this
      }
      setFloats(TT, wT) {
        return this._checkUniform(TT), this._floatsArrays[TT] = wT, this
      }
      setColor3(TT, wT) {
        return this._checkUniform(TT), this._colors3[TT] = wT, this
      }
      setColor3Array(TT, wT) {
        return this._checkUniform(TT), this._colors3Arrays[TT] = wT.reduce(((TT, wT) => (TT.push(wT.r, wT.g, wT.b), TT)), []), this
      }
      setColor4(TT, wT) {
        return this._checkUniform(TT), this._colors4[TT] = wT, this
      }
      setColor4Array(TT, wT) {
        return this._checkUniform(TT), this._colors4Arrays[TT] = wT.reduce(((TT, wT) => (TT.push(wT.r, wT.g, wT.b, wT.a), TT)), []), this
      }
      setVector2(TT, wT) {
        return this._checkUniform(TT), this._vectors2[TT] = wT, this
      }
      setVector3(TT, wT) {
        return this._checkUniform(TT), this._vectors3[TT] = wT, this
      }
      setVector4(TT, wT) {
        return this._checkUniform(TT), this._vectors4[TT] = wT, this
      }
      setQuaternion(TT, wT) {
        return this._checkUniform(TT), this._quaternions[TT] = wT, this
      }
      setQuaternionArray(TT, wT) {
        return this._checkUniform(TT), this._quaternionsArrays[TT] = wT.reduce(((TT, wT) => (wT.toArray(TT, TT.length), TT)), []), this
      }
      setMatrix(TT, wT) {
        return this._checkUniform(TT), this._matrices[TT] = wT, this
      }
      setMatrices(TT, wT) {
        this._checkUniform(TT);
        const NT = new Float32Array(16 * wT.length);
        for (let dT = 0; dT < wT.length; dT++) {
          wT[dT].copyToArray(NT, 16 * dT)
        }
        return this._matrixArrays[TT] = NT, this
      }
      setMatrix3x3(TT, wT) {
        return this._checkUniform(TT), this._matrices3x3[TT] = wT, this
      }
      setMatrix2x2(TT, wT) {
        return this._checkUniform(TT), this._matrices2x2[TT] = wT, this
      }
      setArray2(TT, wT) {
        return this._checkUniform(TT), this._vectors2Arrays[TT] = wT, this
      }
      setArray3(TT, wT) {
        return this._checkUniform(TT), this._vectors3Arrays[TT] = wT, this
      }
      setArray4(TT, wT) {
        return this._checkUniform(TT), this._vectors4Arrays[TT] = wT, this
      }
      setUniformBuffer(TT, wT) {
        return -1 === this._options.uniformBuffers.indexOf(TT) && this._options.uniformBuffers.push(TT), this._uniformBuffers[TT] = wT, this
      }
      setTextureSampler(TT, wT) {
        return -1 === this._options.samplerObjects.indexOf(TT) && this._options.samplerObjects.push(TT), this._textureSamplers[TT] = wT, this
      }
      setStorageBuffer(TT, wT) {
        return -1 === this._options.storageBuffers.indexOf(TT) && this._options.storageBuffers.push(TT), this._storageBuffers[TT] = wT, this
      }
      setDefine(TT, wT) {
        const NT = TT.trimEnd() + " ",
          dT = this.options.defines.findIndex((wT => wT === TT || wT.startsWith(NT)));
        return dT >= 0 && this.options.defines.splice(dT, 1), ("boolean" !== typeof wT || wT) && this.options.defines.push(NT + wT), this
      }
      isReadyForSubMesh(TT, wT, NT) {
        return this.isReady(TT, NT, wT)
      }
      isReady(TT, wT, NT) {
        const dT = NT && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const TT = dT ? NT._drawWrapper : this._drawWrapper;
          if (TT.effect && TT._wasPreviouslyReady && TT._wasPreviouslyUsingInstances === wT) return !0
        }
        const rT = this.dTT(),
          xT = rT.bS(),
          YT = [],
          GT = [];
        let VT = null,
          mT = this._shaderPath,
          ST = this._options.uniforms,
          AT = this._options.uniformBuffers,
          DT = this._options.samplers;
        xT.getCaps().multiview && rT.activeCamera && rT.activeCamera.outputRenderTarget && rT.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, YT.push("#define MULTIVIEW"), -1 !== ST.indexOf("viewProjection") && -1 === ST.indexOf("viewProjectionR") && ST.push("viewProjectionR"));
        for (let yT = 0; yT < this._options.defines.length; yT++) {
          const TT = 0 === this._options.defines[yT].indexOf("#define") ? this._options.defines[yT] : `#define ${this._options.defines[yT]}`;
          YT.push(TT)
        }
        for (let yT = 0; yT < this._options.attributes.length; yT++) GT.push(this._options.attributes[yT]);
        if (TT && TT.isVerticesDataPresent(yT.j.ColorKind) && (-1 === GT.indexOf(yT.j.ColorKind) && GT.push(yT.j.ColorKind), YT.push("#define VERTEXCOLOR")), wT && (YT.push("#define INSTANCES"), (0, BT.tb)(GT, this._materialHelperNeedsPreviousMatrices), TT?.hasThinInstances && (YT.push("#define THIN_INSTANCES"), TT && TT.isVerticesDataPresent(yT.j.ColorInstanceKind) && (GT.push(yT.j.ColorInstanceKind), YT.push("#define INSTANCESCOLOR")))), TT && TT.useBones && TT.computeBonesUsingShaders && TT.skeleton) {
          GT.push(yT.j.MatricesIndicesKind), GT.push(yT.j.MatricesWeightsKind), TT.numBoneInfluencers > 4 && (GT.push(yT.j.MatricesIndicesExtraKind), GT.push(yT.j.MatricesWeightsExtraKind));
          const wT = TT.skeleton;
          YT.push("#define NUM_BONE_INFLUENCERS " + TT.numBoneInfluencers), VT = new hT.b, VT.addCPUSkinningFallback(0, TT), wT.isUsingTextureForMatrices ? (YT.push("#define BONETEXTURE"), -1 === ST.indexOf("boneTextureInfo") && ST.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (YT.push("#define BonesPerMesh " + (wT.bones.length + 1)), -1 === ST.indexOf("mBones") && ST.push("mBones"))
        } else YT.push("#define NUM_BONE_INFLUENCERS 0");
        let MT = 0;
        const uT = TT ? TT.morphTargetManager : null;
        if (uT) {
          const wT = -1 !== YT.indexOf("#define UV1"),
            NT = -1 !== YT.indexOf("#define UV2"),
            dT = -1 !== YT.indexOf("#define TANGENT"),
            yT = -1 !== YT.indexOf("#define NORMAL"),
            rT = -1 !== YT.indexOf("#define VERTEXCOLOR");
          MT = (0, BT.S)(uT, YT, GT, TT, !0, yT, dT, wT, NT, rT), uT.isUsingTextureForTargets && (-1 === ST.indexOf("morphTargetTextureIndices") && ST.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), MT > 0 && (ST = ST.slice(), ST.push("morphTargetInfluences"), ST.push("morphTargetCount"), ST.push("morphTargetTextureInfo"), ST.push("morphTargetTextureIndices"))
        } else YT.push("#define NUM_MORPH_INFLUENCERS 0");
        if (TT) {
          const NT = TT.bakedVertexAnimationManager;
          NT && NT.isEnabled && (YT.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === ST.indexOf("bakedVertexAnimationSettings") && ST.push("bakedVertexAnimationSettings"), -1 === ST.indexOf("bakedVertexAnimationTextureSizeInverted") && ST.push("bakedVertexAnimationTextureSizeInverted"), -1 === ST.indexOf("bakedVertexAnimationTime") && ST.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), wT && GT.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const yT in this._textures)
          if (!this._textures[yT].isReady()) return !1;
        for (const yT in this._internalTextures)
          if (!this._internalTextures[yT].isReady) return !1;
        TT && this.needAlphaTestingForMesh(TT) && YT.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, WT.c)(ST), (0, WT.k)(this, rT, YT)), rT.fogEnabled && TT?.applyFog && rT.fogMode !== oT.d.FOGMODE_NONE && (YT.push("#define FOG"), -1 === ST.indexOf("view") && ST.push("view"), -1 === ST.indexOf("vFogInfos") && ST.push("vFogInfos"), -1 === ST.indexOf("vFogColor") && ST.push("vFogColor")), this._useLogarithmicDepth && (YT.push("#define LOGARITHMICDEPTH"), -1 === ST.indexOf("logarithmicDepthConstant") && ST.push("logarithmicDepthConstant"));
        const fT = NT ? NT.getRenderingMesh() : TT;
        if (fT && this.useVertexPulling) {
          const TT = fT.geometry;
          TT && (this._vertexPullingMetadata = (0, FT.g)(TT), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((TT, wT) => {
            ST.push(`vp_${wT}_info`)
          }))), YT.push("#define USE_VERTEX_PULLING");
          const wT = fT.geometry?.getIndexBuffer();
          wT && !fT.isUnIndexed && (YT.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), wT.is32Bits && YT.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (ST = ST.slice(), AT = AT.slice(), DT = DT.slice(), mT = this.customShaderNameResolve(this.name, ST, AT, DT, YT, GT));
        const kT = dT ? NT._getDrawWrapper(void 0, !0) : this._drawWrapper,
          XT = kT?.effect ?? null,
          UT = kT?.defines ?? null,
          lT = YT.join("\n");
        let bT = XT;
        return UT !== lT && (bT = xT.createEffect(mT, {
          attributes: GT,
          uniformsNames: ST,
          uniformBuffersNames: AT,
          samplers: DT,
          defines: lT,
          fallbacks: VT,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: MT
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, xT), dT ? NT.setEffect(bT, lT, this._materialContext) : kT && kT.setEffect(bT, lT), this._onEffectCreatedObservable && (RT.effect = bT, RT.subMesh = NT ?? TT?.rK[0] ?? null, this._onEffectCreatedObservable.notifyObservers(RT))), kT._wasPreviouslyUsingInstances = !!wT, !!bT?.isReady() && (XT !== bT && rT.resetCachedMaterial(), kT._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(TT, wT) {
        const NT = wT ?? this.getEffect();
        if (!NT) return;
        const dT = this._options.uniforms; - 1 !== dT.indexOf("world") && NT.setMatrix("world", TT);
        const yT = this.dTT(); - 1 !== dT.indexOf("worldView") && (TT.multiplyToRef(yT.getViewMatrix(), this._cachedWorldViewMatrix), NT.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== dT.indexOf("worldViewProjection") && (TT.multiplyToRef(yT.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), NT.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== dT.indexOf("view") && NT.setMatrix("view", yT.getViewMatrix())
      }
      bindForSubMesh(TT, wT, NT) {
        this.bind(TT, wT, NT._drawWrapperOverride?.effect, NT)
      }
      bind(TT, wT, NT, dT) {
        const yT = dT && this._storeEffectOnSubMeshes,
          rT = NT ?? (yT ? dT.effect : this.getEffect());
        if (!rT) return;
        const xT = this.dTT();
        this._activeEffect = rT, this.bindOnlyWorldMatrix(TT, NT);
        const YT = this._options.uniformBuffers;
        let GT = !1;
        if (rT && YT && YT.length > 0 && xT.bS().supportsUniformBuffers)
          for (let VT = 0; VT < YT.length; ++VT) {
            switch (YT[VT]) {
              case "Mesh":
                wT && (wT.getMeshUniformBuffer().bindToEffect(rT, "Mesh"), wT.transferToEffect(TT));
                break;
              case "Scene":
                (0, BT.B)(rT, xT.getSceneUniformBuffer()), xT.finalizeSceneUbo(), GT = !0
            }
          }
        const oT = wT && yT ? this._mustRebind(xT, rT, dT, wT.visibility) : xT.getCachedMaterial() !== this;
        if (rT && oT) {
          let TT;
          for (TT in GT || -1 === this._options.uniforms.indexOf("view") || rT.setMatrix("view", xT.getViewMatrix()), GT || -1 === this._options.uniforms.indexOf("projection") || rT.setMatrix("projection", xT.getProjectionMatrix()), GT || -1 === this._options.uniforms.indexOf("viewProjection") || (rT.setMatrix("viewProjection", xT.getTransformMatrix()), this._multiview && rT.setMatrix("viewProjectionR", xT._transformMatrixR)), xT.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && rT.setVector3("cameraPosition", xT.activeCamera.globalPosition), (0, BT.h)(wT, rT), (0, WT.f)(rT, this, xT), this._vertexPullingMetadata && (0, FT.c)(rT, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, BT.t)(yT ? dT.materialDefines : rT.defines, rT, xT), wT && (0, BT.j)(xT, wT, rT), this._textures) rT.setTexture(TT, this._textures[TT]);
          for (TT in this._internalTextures) rT._bindTexture(TT, this._internalTextures[TT]);
          for (TT in this._textureArrays) rT.setTextureArray(TT, this._textureArrays[TT]);
          for (TT in this._ints) rT.setInt(TT, this._ints[TT]);
          for (TT in this._uints) rT.setUInt(TT, this._uints[TT]);
          for (TT in this._floats) rT.setFloat(TT, this._floats[TT]);
          for (TT in this._floatsArrays) rT.setArray(TT, this._floatsArrays[TT]);
          for (TT in this._colors3) rT.setColor3(TT, this._colors3[TT]);
          for (TT in this._colors3Arrays) rT.setArray3(TT, this._colors3Arrays[TT]);
          for (TT in this._colors4) {
            const wT = this._colors4[TT];
            rT.setFloat4(TT, wT.r, wT.g, wT.b, wT.a)
          }
          for (TT in this._colors4Arrays) rT.setArray4(TT, this._colors4Arrays[TT]);
          for (TT in this._vectors2) rT.setVector2(TT, this._vectors2[TT]);
          for (TT in this._vectors3) rT.setVector3(TT, this._vectors3[TT]);
          for (TT in this._vectors4) rT.setVector4(TT, this._vectors4[TT]);
          for (TT in this._quaternions) rT.setQuaternion(TT, this._quaternions[TT]);
          for (TT in this._matrices) rT.setMatrix(TT, this._matrices[TT]);
          for (TT in this._matrixArrays) rT.setMatrices(TT, this._matrixArrays[TT]);
          for (TT in this._matrices3x3) rT.setMatrix3x3(TT, this._matrices3x3[TT]);
          for (TT in this._matrices2x2) rT.setMatrix2x2(TT, this._matrices2x2[TT]);
          for (TT in this._vectors2Arrays) rT.setArray2(TT, this._vectors2Arrays[TT]);
          for (TT in this._vectors3Arrays) rT.setArray3(TT, this._vectors3Arrays[TT]);
          for (TT in this._vectors4Arrays) rT.setArray4(TT, this._vectors4Arrays[TT]);
          for (TT in this._quaternionsArrays) rT.setArray4(TT, this._quaternionsArrays[TT]);
          for (TT in this._uniformBuffers) {
            const wT = this._uniformBuffers[TT].getBuffer();
            wT && rT.bindUniformBuffer(wT, TT)
          }
          const NT = xT.bS(),
            YT = NT.setExternalTexture;
          if (YT)
            for (TT in this._externalTextures) YT.call(NT, TT, this._externalTextures[TT]);
          const oT = NT.setTextureSampler;
          if (oT)
            for (TT in this._textureSamplers) oT.call(NT, TT, this._textureSamplers[TT]);
          const VT = NT.setStorageBuffer;
          if (VT)
            for (TT in this._storageBuffers) VT.call(NT, TT, this._storageBuffers[TT])
        }
        if (rT && wT && (oT || !this.isFrozen)) {
          (0, BT.x)(wT, rT), wT.morphTargetManager && wT.morphTargetManager.isUsingTextureForTargets && wT.morphTargetManager._bind(rT);
          const TT = wT.bakedVertexAnimationManager;
          if (TT && TT.isEnabled) {
            const TT = yT ? dT._drawWrapper : this._drawWrapper;
            wT.bakedVertexAnimationManager?.bind(rT, !!TT._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(wT, rT, dT)
      }
      getActiveTextures() {
        const TT = super.getActiveTextures();
        for (const wT in this._textures) TT.push(this._textures[wT]);
        for (const wT in this._textureArrays) {
          const NT = this._textureArrays[wT];
          for (let wT = 0; wT < NT.length; wT++) TT.push(NT[wT])
        }
        return TT
      }
      hasTexture(TT) {
        if (super.hasTexture(TT)) return !0;
        for (const NT in this._textures)
          if (this._textures[NT] === TT) return !0;
        const wT = TT.getInternalTexture();
        for (const NT in this._internalTextures)
          if (this._internalTextures[NT] === wT) return !0;
        for (const NT in this._textureArrays) {
          const wT = this._textureArrays[NT];
          for (let NT = 0; NT < wT.length; NT++)
            if (wT[NT] === TT) return !0
        }
        return !1
      }
      clone(TT) {
        const wT = GT.b.Clone((() => new ST(TT, this.dTT(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        wT.name = TT, wT.id = TT, "object" === typeof wT._shaderPath && (wT._shaderPath = {
          ...wT._shaderPath
        }), this._options = {
          ...this._options
        };
        const NT = Object.keys(this._options);
        for (const dT of NT) {
          const TT = this._options[dT];
          Array.isArray(TT) && (this._options[dT] = TT.slice(0))
        }
        this.stencil.copyTo(wT.stencil);
        for (const dT in this._textures) wT.setTexture(dT, this._textures[dT]);
        for (const dT in this._internalTextures) wT.setInternalTexture(dT, this._internalTextures[dT]);
        for (const dT in this._textureArrays) wT.setTextureArray(dT, this._textureArrays[dT]);
        for (const dT in this._externalTextures) wT.setExternalTexture(dT, this._externalTextures[dT]);
        for (const dT in this._ints) wT.setInt(dT, this._ints[dT]);
        for (const dT in this._uints) wT.setUInt(dT, this._uints[dT]);
        for (const dT in this._floats) wT.setFloat(dT, this._floats[dT]);
        for (const dT in this._floatsArrays) wT.setFloats(dT, this._floatsArrays[dT]);
        for (const dT in this._colors3) wT.setColor3(dT, this._colors3[dT]);
        for (const dT in this._colors3Arrays) wT._colors3Arrays[dT] = this._colors3Arrays[dT];
        for (const dT in this._colors4) wT.setColor4(dT, this._colors4[dT]);
        for (const dT in this._colors4Arrays) wT._colors4Arrays[dT] = this._colors4Arrays[dT];
        for (const dT in this._vectors2) wT.setVector2(dT, this._vectors2[dT]);
        for (const dT in this._vectors3) wT.setVector3(dT, this._vectors3[dT]);
        for (const dT in this._vectors4) wT.setVector4(dT, this._vectors4[dT]);
        for (const dT in this._quaternions) wT.setQuaternion(dT, this._quaternions[dT]);
        for (const dT in this._quaternionsArrays) wT._quaternionsArrays[dT] = this._quaternionsArrays[dT];
        for (const dT in this._matrices) wT.setMatrix(dT, this._matrices[dT]);
        for (const dT in this._matrixArrays) wT._matrixArrays[dT] = this._matrixArrays[dT].slice();
        for (const dT in this._matrices3x3) wT.setMatrix3x3(dT, this._matrices3x3[dT]);
        for (const dT in this._matrices2x2) wT.setMatrix2x2(dT, this._matrices2x2[dT]);
        for (const dT in this._vectors2Arrays) wT.setArray2(dT, this._vectors2Arrays[dT]);
        for (const dT in this._vectors3Arrays) wT.setArray3(dT, this._vectors3Arrays[dT]);
        for (const dT in this._vectors4Arrays) wT.setArray4(dT, this._vectors4Arrays[dT]);
        for (const dT in this._uniformBuffers) wT.setUniformBuffer(dT, this._uniformBuffers[dT]);
        for (const dT in this._textureSamplers) wT.setTextureSampler(dT, this._textureSamplers[dT]);
        for (const dT in this._storageBuffers) wT.setStorageBuffer(dT, this._storageBuffers[dT]);
        return wT
      }
      dispose(TT, wT, NT) {
        if (wT) {
          let TT;
          for (TT in this._textures) this._textures[TT].dispose();
          for (TT in this._internalTextures) this._internalTextures[TT].dispose();
          for (TT in this._textureArrays) {
            const wT = this._textureArrays[TT];
            for (let TT = 0; TT < wT.length; TT++) wT[TT].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(TT, wT, NT)
      }
      serialize() {
        const TT = GT.b.Serialize(this);
        let wT;
        for (wT in TT.customType = "BABYLON.ShaderMaterial", TT.uniqueId = this.uniqueId, TT.options = this._options, TT.shaderPath = this._shaderPath, TT.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, TT.stencil = this.stencil.serialize(), TT.textures = {}, this._textures) TT.textures[wT] = this._textures[wT].serialize();
        for (wT in TT.textureArrays = {}, this._textureArrays) {
          TT.textureArrays[wT] = [];
          const NT = this._textureArrays[wT];
          for (let dT = 0; dT < NT.length; dT++) TT.textureArrays[wT].push(NT[dT].serialize())
        }
        for (wT in TT.ints = {}, this._ints) TT.ints[wT] = this._ints[wT];
        for (wT in TT.uints = {}, this._uints) TT.uints[wT] = this._uints[wT];
        for (wT in TT.floats = {}, this._floats) TT.floats[wT] = this._floats[wT];
        for (wT in TT.floatsArrays = {}, this._floatsArrays) TT.floatsArrays[wT] = this._floatsArrays[wT];
        for (wT in TT.colors3 = {}, this._colors3) {
          const NT = this._colors3[wT];
          TT.colors3[wT] = [NT.r, NT.g, NT.b]
        }
        for (wT in TT.colors3Arrays = {}, this._colors3Arrays) TT.colors3Arrays[wT] = this._colors3Arrays[wT];
        for (wT in TT.colors4 = {}, this._colors4) {
          const NT = this._colors4[wT];
          TT.colors4[wT] = [NT.r, NT.g, NT.b, NT.a]
        }
        for (wT in TT.colors4Arrays = {}, this._colors4Arrays) TT.colors4Arrays[wT] = this._colors4Arrays[wT];
        for (wT in TT.vectors2 = {}, this._vectors2) {
          const NT = this._vectors2[wT];
          TT.vectors2[wT] = [NT.x, NT.y]
        }
        for (wT in TT.vectors3 = {}, this._vectors3) {
          const NT = this._vectors3[wT];
          TT.vectors3[wT] = [NT.x, NT.y, NT.z]
        }
        for (wT in TT.vectors4 = {}, this._vectors4) {
          const NT = this._vectors4[wT];
          TT.vectors4[wT] = [NT.x, NT.y, NT.z, NT.w]
        }
        for (wT in TT.quaternions = {}, this._quaternions) TT.quaternions[wT] = this._quaternions[wT].xdT();
        for (wT in TT.matrices = {}, this._matrices) TT.matrices[wT] = this._matrices[wT].xdT();
        for (wT in TT.matrixArray = {}, this._matrixArrays) TT.matrixArray[wT] = this._matrixArrays[wT];
        for (wT in TT.matrices3x3 = {}, this._matrices3x3) TT.matrices3x3[wT] = this._matrices3x3[wT];
        for (wT in TT.matrices2x2 = {}, this._matrices2x2) TT.matrices2x2[wT] = this._matrices2x2[wT];
        for (wT in TT.vectors2Arrays = {}, this._vectors2Arrays) TT.vectors2Arrays[wT] = this._vectors2Arrays[wT];
        for (wT in TT.vectors3Arrays = {}, this._vectors3Arrays) TT.vectors3Arrays[wT] = this._vectors3Arrays[wT];
        for (wT in TT.vectors4Arrays = {}, this._vectors4Arrays) TT.vectors4Arrays[wT] = this._vectors4Arrays[wT];
        for (wT in TT.quaternionsArrays = {}, this._quaternionsArrays) TT.quaternionsArrays[wT] = this._quaternionsArrays[wT];
        return TT
      }
    }
    ST.SnippetUrl = "https://snippet.babylonjs.com";
    var AT, DT, MT = NT(41188);
    class uT extends rT.e {
      _isShaderMaterial(TT) {
        return !!TT && "ShaderMaterial" === TT.getClassName()
      }
      constructor(TT) {
        let wT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rT = arguments.length > 5 ? arguments[5] : void 0,
          xT = arguments.length > 6 ? arguments[6] : void 0,
          YT = arguments.length > 7 ? arguments[7] : void 0;
        super(TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, wT, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = rT, this.useVertexAlpha = xT, this.color = new dT.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, wT && (this.color = wT.color.clone(), this.alpha = wT.alpha, this.useVertexColor = wT.useVertexColor, this.useVertexAlpha = wT.useVertexAlpha), this.intersectionThreshold = .1;
        const GT = {
          attributes: [yT.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? GT.defines.push("#define VERTEXALPHA") : GT.needAlphaBlending = !1, this.useVertexColor ? (GT.defines.push("#define VERTEXCOLOR"), GT.attributes.push(yT.j.ColorKind)) : (GT.uniforms.push("color"), this._color4 = new dT.f), YT) this.material = YT;
        else {
          this.dTT().bS().isWebGPU && !uT.ForceGLSL && (this._shaderLanguage = 1), GT.shaderLanguage = this._shaderLanguage, GT.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([NT.e(371).then((() => NT(54323))), NT.e(374).then((() => NT(54326)))]) : await Promise.all([NT.e(361).then((() => NT(54333))), NT.e(364).then((() => NT(54342)))])
          };
          const TT = new ST("colorShader", this.dTT(), "color", GT, !1);
          TT.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(TT)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(TT) {
        const wT = this.material;
        if (wT === TT) return;
        const NT = wT && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(TT), NT && wT?.dispose()
      }
      _setInternalMaterial(TT) {
        this._setMaterial(TT), this.material && (this.material.fillMode = YT.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(TT) {}
      _bind(TT, wT) {
        if (!this._geometry) return this;
        const NT = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(wT, NT) : this._geometry._bind(wT, NT, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: TT,
            g: wT,
            b: NT
          } = this.color;
          this._color4.set(TT, wT, NT, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(TT, wT, NT) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const dT = this.dTT().bS();
        return this._unIndexed ? dT.drawArraysType(YT.e.LineListDrawMode, TT.verticesStart, TT.verticesCount, NT) : dT.drawElementsType(YT.e.LineListDrawMode, TT.indexStart, TT.indexCount, NT), this
      }
      dispose(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || wT) && this.material?.dispose(!1, !1, !0), super.dispose(TT)
      }
      clone(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        if (wT && void 0 === wT._addToSceneRootNodes) {
          const NT = wT;
          return NT.source = this, new uT(TT, this.dTT(), NT.parent, NT.source, NT.doNotCloneChildren)
        }
        return new uT(TT, this.dTT(), wT, this, NT)
      }
      createInstance(TT) {
        const wT = new fT(TT, this);
        if (this.nyT) {
          wT.nyT = {};
          for (const TT in this.nyT) wT.nyT[TT] = this.nyT[TT]
        }
        return wT
      }
      serialize(TT) {
        super.serialize(TT), TT.color = this.color.xdT(), TT.alpha = this.alpha
      }
      static Parse(TT, wT) {
        const NT = new uT(TT.name, wT);
        return NT.color = dT.d.FromArray(TT.color), NT.alpha = TT.alpha, NT
      }
    }
    uT.ForceGLSL = !1;
    class fT extends xT.e {
      constructor(TT, wT) {
        super(TT, wT), this.intersectionThreshold = wT.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let kT = !1;

    function XT() {
      kT || (kT = !0, rT.e._LinesMeshParser = (TT, wT) => uT.Parse(TT, wT))
    }(AT = uT.prototype).enableEdgesRendering ?? (AT.enableEdgesRendering = (0, MT.k)("LinesMesh", "enableEdgesRendering")), (DT = fT.prototype).enableEdgesRendering ?? (DT.enableEdgesRendering = (0, MT.k)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);