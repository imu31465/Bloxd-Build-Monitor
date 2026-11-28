export const id = 294;
export const ids = [294];
export const modules = {
  42150: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => HJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(42157),
      PJ = cJ(42195),
      xJ = cJ(42131),
      FJ = cJ(42042);
    let iJ = (() => {
      var JJ;
      let ZJ, cJ, WJ, PJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        EJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [];
      return JJ = class {
        constructor() {
          this.keysUp = (0, eJ.i)(this, pJ, [38]), this.keysUpward = ((0, eJ.i)(this, qJ), (0, eJ.i)(this, jJ, [33])), this.keysDown = ((0, eJ.i)(this, IJ), (0, eJ.i)(this, wJ, [40])), this.keysDownward = ((0, eJ.i)(this, LJ), (0, eJ.i)(this, AJ, [34])), this.keysLeft = ((0, eJ.i)(this, bJ), (0, eJ.i)(this, EJ, [37])), this.keysRight = ((0, eJ.i)(this, HJ), (0, eJ.i)(this, aJ, [39])), this.rotationSpeed = ((0, eJ.i)(this, vJ), (0, eJ.i)(this, zJ, .5)), this.keysRotateLeft = ((0, eJ.i)(this, QJ), (0, eJ.i)(this, VJ, [])), this.keysRotateRight = ((0, eJ.i)(this, GJ), (0, eJ.i)(this, kJ, [])), this.keysRotateUp = ((0, eJ.i)(this, dJ), (0, eJ.i)(this, MJ, [])), this.keysRotateDown = ((0, eJ.i)(this, YJ), (0, eJ.i)(this, uJ, [])), this._keys = ((0, eJ.i)(this, OJ), new Array)
        }
        attachControl(JJ) {
          JJ = FJ.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.TC(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ZJ => {
            const cJ = ZJ.event;
            if (!cJ.metaKey)
              if (ZJ.type === xJ.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(cJ.keyCode) || -1 !== this.keysDown.indexOf(cJ.keyCode) || -1 !== this.keysLeft.indexOf(cJ.keyCode) || -1 !== this.keysRight.indexOf(cJ.keyCode) || -1 !== this.keysUpward.indexOf(cJ.keyCode) || -1 !== this.keysDownward.indexOf(cJ.keyCode) || -1 !== this.keysRotateLeft.indexOf(cJ.keyCode) || -1 !== this.keysRotateRight.indexOf(cJ.keyCode) || -1 !== this.keysRotateUp.indexOf(cJ.keyCode) || -1 !== this.keysRotateDown.indexOf(cJ.keyCode)) {
                  -1 === this._keys.indexOf(cJ.keyCode) && this._keys.push(cJ.keyCode), JJ || cJ.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(cJ.keyCode) || -1 !== this.keysDown.indexOf(cJ.keyCode) || -1 !== this.keysLeft.indexOf(cJ.keyCode) || -1 !== this.keysRight.indexOf(cJ.keyCode) || -1 !== this.keysUpward.indexOf(cJ.keyCode) || -1 !== this.keysDownward.indexOf(cJ.keyCode) || -1 !== this.keysRotateLeft.indexOf(cJ.keyCode) || -1 !== this.keysRotateRight.indexOf(cJ.keyCode) || -1 !== this.keysRotateUp.indexOf(cJ.keyCode) || -1 !== this.keysRotateDown.indexOf(cJ.keyCode)) {
              const ZJ = this._keys.indexOf(cJ.keyCode);
              ZJ >= 0 && this._keys.splice(ZJ, 1), JJ || cJ.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const JJ = this.camera,
              ZJ = JJ.movement.input,
              cJ = ZJ.getEntry("keyboard", "translate"),
              eJ = ZJ.getEntry("keyboard", "rotate"),
              sJ = eJ?.sensitivity ?? 1,
              WJ = JJ._localDirection.VJJ(0, 0, 0);
            for (let nJ = 0; nJ < this._keys.length; nJ++) {
              const ZJ = this._keys[nJ]; - 1 !== this.keysLeft.indexOf(ZJ) ? WJ.x -= 1 : -1 !== this.keysUp.indexOf(ZJ) ? WJ.z += 1 : -1 !== this.keysRight.indexOf(ZJ) ? WJ.x += 1 : -1 !== this.keysDown.indexOf(ZJ) ? WJ.z -= 1 : -1 !== this.keysUpward.indexOf(ZJ) ? WJ.y += 1 : -1 !== this.keysDownward.indexOf(ZJ) ? WJ.y -= 1 : -1 !== this.keysRotateLeft.indexOf(ZJ) ? eJ && (JJ.cameraRotation.y -= this._getLocalRotation() * sJ) : -1 !== this.keysRotateRight.indexOf(ZJ) ? eJ && (JJ.cameraRotation.y += this._getLocalRotation() * sJ) : -1 !== this.keysRotateUp.indexOf(ZJ) ? eJ && (JJ.cameraRotation.x -= this._getLocalRotation() * sJ) : -1 !== this.keysRotateDown.indexOf(ZJ) && eJ && (JJ.cameraRotation.x += this._getLocalRotation() * sJ)
            }
            if (cJ && (0 !== WJ.x || 0 !== WJ.y || 0 !== WJ.z)) {
              const ZJ = JJ._computeLocalCameraSpeed() * (cJ.sensitivity ?? 1);
              WJ.normalize().scaleInPlace(ZJ), JJ.rM().useRightHandedSystem && (WJ.z *= -1), JJ.getViewMatrix().invertToRef(JJ._cameraTransformMatrix), nJ.o.TransformNormalToRef(WJ, JJ._cameraTransformMatrix, JJ._transformedDirection), JJ.cameraDirection.addInPlace(JJ._transformedDirection)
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
          const JJ = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * JJ
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], gJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysUp" in JJ,
            get: JJ => JJ.keysUp,
            set: (JJ, ZJ) => {
              JJ.keysUp = ZJ
            }
          },
          metadata: nJ
        }, pJ, qJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysUpward" in JJ,
            get: JJ => JJ.keysUpward,
            set: (JJ, ZJ) => {
              JJ.keysUpward = ZJ
            }
          },
          metadata: nJ
        }, jJ, IJ), (0, eJ.h)(null, null, WJ, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysDown" in JJ,
            get: JJ => JJ.keysDown,
            set: (JJ, ZJ) => {
              JJ.keysDown = ZJ
            }
          },
          metadata: nJ
        }, wJ, LJ), (0, eJ.h)(null, null, PJ, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysDownward" in JJ,
            get: JJ => JJ.keysDownward,
            set: (JJ, ZJ) => {
              JJ.keysDownward = ZJ
            }
          },
          metadata: nJ
        }, AJ, bJ), (0, eJ.h)(null, null, iJ, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysLeft" in JJ,
            get: JJ => JJ.keysLeft,
            set: (JJ, ZJ) => {
              JJ.keysLeft = ZJ
            }
          },
          metadata: nJ
        }, EJ, HJ), (0, eJ.h)(null, null, hJ, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRight" in JJ,
            get: JJ => JJ.keysRight,
            set: (JJ, ZJ) => {
              JJ.keysRight = ZJ
            }
          },
          metadata: nJ
        }, aJ, vJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: JJ => "rotationSpeed" in JJ,
            get: JJ => JJ.rotationSpeed,
            set: (JJ, ZJ) => {
              JJ.rotationSpeed = ZJ
            }
          },
          metadata: nJ
        }, zJ, QJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRotateLeft" in JJ,
            get: JJ => JJ.keysRotateLeft,
            set: (JJ, ZJ) => {
              JJ.keysRotateLeft = ZJ
            }
          },
          metadata: nJ
        }, VJ, GJ), (0, eJ.h)(null, null, CJ, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRotateRight" in JJ,
            get: JJ => JJ.keysRotateRight,
            set: (JJ, ZJ) => {
              JJ.keysRotateRight = ZJ
            }
          },
          metadata: nJ
        }, kJ, dJ), (0, eJ.h)(null, null, tJ, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRotateUp" in JJ,
            get: JJ => JJ.keysRotateUp,
            set: (JJ, ZJ) => {
              JJ.keysRotateUp = ZJ
            }
          },
          metadata: nJ
        }, MJ, YJ), (0, eJ.h)(null, null, gJ, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: JJ => "keysRotateDown" in JJ,
            get: JJ => JJ.keysRotateDown,
            set: (JJ, ZJ) => {
              JJ.keysRotateDown = ZJ
            }
          },
          metadata: nJ
        }, uJ, OJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ
    })();
    PJ.d.FreeCameraKeyboardMoveInput = iJ;
    var hJ = cJ(38612),
      SJ = cJ(42123);
    let RJ = (() => {
      var JJ;
      let ZJ, cJ, nJ = [],
        WJ = [],
        PJ = [],
        xJ = [];
      return JJ = class {
        _applyPointerRotation(JJ, ZJ) {
          this._pointerConditions.button = this._currentActiveButton;
          const cJ = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!cJ || "rotate" !== cJ.interaction) return;
          const eJ = cJ.Km ?? cJ.sensitivity ?? 1 / this.angularSensibility,
            sJ = cJ.Tm ?? cJ.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += JJ * eJ, this.camera.cameraRotation.x += ZJ * sJ
        }
        constructor() {
          let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = JJ, this.buttons = (0, eJ.i)(this, nJ, [0, 1, 2]), this.angularSensibility = ((0, eJ.i)(this, WJ), (0, eJ.i)(this, PJ, 2e3)), this._pointerInput = (0, eJ.i)(this, xJ), this._previousPosition = null, this.onPointerMovedObservable = new hJ.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(JJ) {
          JJ = FJ.h.BackCompatCameraNoPreventDefault(arguments);
          const ZJ = this.camera.TC(),
            cJ = ZJ.getInputElement();
          this._pointerInput || (this._pointerInput = eJ => {
            const sJ = eJ.event,
              nJ = "touch" === sJ.pointerType;
            if (!this.touchEnabled && nJ) return;
            if (eJ.type !== SJ.c.POINTERMOVE && -1 === this.buttons.indexOf(sJ.button)) return;
            const WJ = sJ.target;
            if (eJ.type === SJ.c.POINTERDOWN) {
              if (nJ && -1 !== this._activePointerId || !nJ && -1 !== this._currentActiveButton) return;
              this._activePointerId = sJ.pointerId;
              try {
                WJ?.setPointerCapture(sJ.pointerId)
              } catch (PJ) {} - 1 === this._currentActiveButton && (this._currentActiveButton = sJ.button), this._previousPosition = {
                x: sJ.clientX,
                y: sJ.clientY
              }, JJ || (sJ.preventDefault(), cJ && cJ.focus()), ZJ.isPointerLock && this._onMouseMove && this._onMouseMove(eJ.event)
            } else if (eJ.type === SJ.c.POINTERUP) {
              if (nJ && this._activePointerId !== sJ.pointerId || !nJ && this._currentActiveButton !== sJ.button) return;
              try {
                WJ?.releasePointerCapture(sJ.pointerId)
              } catch (PJ) {}
              this._currentActiveButton = -1, this._previousPosition = null, JJ || sJ.preventDefault(), this._activePointerId = -1
            } else if (eJ.type === SJ.c.POINTERMOVE && (this._activePointerId === sJ.pointerId || !nJ))
              if (ZJ.isPointerLock && this._onMouseMove) this._onMouseMove(eJ.event);
              else if (this._previousPosition) {
              const ZJ = this.camera._calculateHandednessMultiplier(),
                cJ = (sJ.clientX - this._previousPosition.x) * ZJ,
                eJ = (sJ.clientY - this._previousPosition.y) * ZJ;
              this._allowCameraRotation && this._applyPointerRotation(cJ, eJ), this.onPointerMovedObservable.notifyObservers({
                offsetX: cJ,
                offsetY: eJ
              }), this._previousPosition = {
                x: sJ.clientX,
                y: sJ.clientY
              }, JJ || sJ.preventDefault()
            }
          }), this._onMouseMove = cJ => {
            if (!ZJ.isPointerLock) return;
            const eJ = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(cJ.movementX * eJ, cJ.movementY * eJ), this._previousPosition = null, JJ || cJ.preventDefault()
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, SJ.c.POINTERDOWN | SJ.c.POINTERUP | SJ.c.POINTERMOVE), cJ && (this._contextMenuBind = JJ => this.onContextMenu(JJ), cJ.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(JJ) {
          JJ.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const JJ = this.camera.TC().getInputElement();
              JJ && JJ.removeEventListener("contextmenu", this._contextMenuBind)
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
        const FJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: JJ => "buttons" in JJ,
            get: JJ => JJ.buttons,
            set: (JJ, ZJ) => {
              JJ.buttons = ZJ
            }
          },
          metadata: FJ
        }, nJ, WJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: JJ => "angularSensibility" in JJ,
            get: JJ => JJ.angularSensibility,
            set: (JJ, ZJ) => {
              JJ.angularSensibility = ZJ
            }
          },
          metadata: FJ
        }, PJ, xJ), FJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FJ
        })
      })(), JJ
    })();
    PJ.d.FreeCameraMouseInput = RJ;
    var CJ = cJ(42139);
    let tJ = (() => {
      var JJ;
      let ZJ, cJ, nJ, WJ = [],
        PJ = [],
        xJ = [],
        iJ = [],
        RJ = [],
        tJ = [];
      return JJ = class {
        constructor() {
          this.wheelPrecisionX = (0, eJ.i)(this, WJ, 3), this.wheelPrecisionY = ((0, eJ.i)(this, PJ), (0, eJ.i)(this, xJ, 3)), this.wheelPrecisionZ = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, RJ, 3)), this.onChangedObservable = ((0, eJ.i)(this, tJ), new hJ.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(JJ) {
          JJ = FJ.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = ZJ => {
            if (ZJ.type !== SJ.c.POINTERWHEEL) return;
            const cJ = ZJ.event,
              eJ = cJ.deltaMode === CJ.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * eJ * cJ.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * eJ * cJ.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * eJ * cJ.deltaZ / this._normalize, cJ.preventDefault && (JJ || cJ.preventDefault())
          }, this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._wheel, SJ.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const FJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelPrecisionX" in JJ,
            get: JJ => JJ.wheelPrecisionX,
            set: (JJ, ZJ) => {
              JJ.wheelPrecisionX = ZJ
            }
          },
          metadata: FJ
        }, WJ, PJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelPrecisionY" in JJ,
            get: JJ => JJ.wheelPrecisionY,
            set: (JJ, ZJ) => {
              JJ.wheelPrecisionY = ZJ
            }
          },
          metadata: FJ
        }, xJ, iJ), (0, eJ.h)(null, null, nJ, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelPrecisionZ" in JJ,
            get: JJ => JJ.wheelPrecisionZ,
            set: (JJ, ZJ) => {
              JJ.wheelPrecisionZ = ZJ
            }
          },
          metadata: FJ
        }, RJ, tJ), FJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FJ
        })
      })(), JJ
    })();
    var gJ;
    ! function(JJ) {
      JJ[JJ.MoveRelative = 0] = "MoveRelative", JJ[JJ.RotateRelative = 1] = "RotateRelative", JJ[JJ.MoveScene = 2] = "MoveScene"
    }(gJ || (gJ = {}));
    let pJ = (() => {
      var JJ;
      let ZJ, cJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ = tJ,
        CJ = [];
      return JJ = class extends RJ {
        constructor() {
          super(...arguments), this.camera = (0, eJ.i)(this, CJ), this._moveRelative = nJ.o.Zero(), this._rotateRelative = nJ.o.Zero(), this._moveScene = nJ.o.Zero(), this._wheelXAction = gJ.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = gJ.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(JJ) {
          null === JJ && this._wheelXAction !== gJ.MoveRelative || (this._wheelXAction = gJ.MoveRelative, this._wheelXActionCoordinate = JJ)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== gJ.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(JJ) {
          null === JJ && this._wheelYAction !== gJ.MoveRelative || (this._wheelYAction = gJ.MoveRelative, this._wheelYActionCoordinate = JJ)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== gJ.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(JJ) {
          null === JJ && this._wheelZAction !== gJ.MoveRelative || (this._wheelZAction = gJ.MoveRelative, this._wheelZActionCoordinate = JJ)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== gJ.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(JJ) {
          null === JJ && this._wheelXAction !== gJ.RotateRelative || (this._wheelXAction = gJ.RotateRelative, this._wheelXActionCoordinate = JJ)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== gJ.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(JJ) {
          null === JJ && this._wheelYAction !== gJ.RotateRelative || (this._wheelYAction = gJ.RotateRelative, this._wheelYActionCoordinate = JJ)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== gJ.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(JJ) {
          null === JJ && this._wheelZAction !== gJ.RotateRelative || (this._wheelZAction = gJ.RotateRelative, this._wheelZActionCoordinate = JJ)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== gJ.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(JJ) {
          null === JJ && this._wheelXAction !== gJ.MoveScene || (this._wheelXAction = gJ.MoveScene, this._wheelXActionCoordinate = JJ)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== gJ.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(JJ) {
          null === JJ && this._wheelYAction !== gJ.MoveScene || (this._wheelYAction = gJ.MoveScene, this._wheelYActionCoordinate = JJ)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== gJ.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(JJ) {
          null === JJ && this._wheelZAction !== gJ.MoveScene || (this._wheelZAction = gJ.MoveScene, this._wheelZActionCoordinate = JJ)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== gJ.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.eJJ(0), this._rotateRelative.eJJ(0), this._moveScene.eJJ(0), this._updateCamera(), this.camera.rM().useRightHandedSystem && (this._moveRelative.z *= -1);
          const JJ = nJ.e.Zero();
          this.camera.getViewMatrix().invertToRef(JJ);
          const ZJ = nJ.o.Zero();
          nJ.o.TransformNormalToRef(this._moveRelative, JJ, ZJ), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(ZJ), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(JJ, ZJ, cJ) {
          if (0 === JJ) return;
          if (null === ZJ || null === cJ) return;
          let eJ = null;
          switch (ZJ) {
            case gJ.MoveRelative:
              eJ = this._moveRelative;
              break;
            case gJ.RotateRelative:
              eJ = this._rotateRelative;
              break;
            case gJ.MoveScene:
              eJ = this._moveScene
          }
          switch (cJ) {
            case 0:
              eJ.set(JJ, 0, 0);
              break;
            case 1:
              eJ.set(0, JJ, 0);
              break;
            case 2:
              eJ.set(0, 0, JJ)
          }
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(RJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, ZJ, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelXMoveRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelXMoveRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, cJ, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelYMoveRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelYMoveRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, WJ, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelZMoveRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelZMoveRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, PJ, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelXRotateRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelXRotateRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, xJ, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelYRotateRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelYRotateRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, FJ, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelZRotateRelative" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelZRotateRelative = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, iJ, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelXMoveScene" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelXMoveScene = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, hJ, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelYMoveScene" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelYMoveScene = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), (0, eJ.h)(JJ, null, SJ, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: JJ => "wheelZMoveScene" in JJ,
            set: (JJ, ZJ) => {
              JJ.wheelZMoveScene = ZJ
            }
          },
          metadata: nJ
        }, null, CJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ
    })();
    PJ.d.FreeCameraMouseWheelInput = pJ;
    let qJ = (() => {
      var JJ;
      let ZJ, cJ, WJ = [],
        PJ = [],
        xJ = [],
        iJ = [];
      return JJ = class {
        constructor() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = JJ, this.touchAngularSensibility = (0, eJ.i)(this, WJ, 2e5), this.touchMoveSensibility = ((0, eJ.i)(this, PJ), (0, eJ.i)(this, xJ, 250)), this.singleFingerRotate = ((0, eJ.i)(this, iJ), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = FJ.h.IsSafari()
        }
        attachControl(JJ) {
          JJ = FJ.h.BackCompatCameraNoPreventDefault(arguments);
          let ZJ = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = cJ => {
              const eJ = cJ.event,
                sJ = "mouse" === eJ.pointerType || this._isSafari && "undefined" === typeof eJ.pointerType;
              if (this.allowMouse || !sJ)
                if (cJ.type === SJ.c.POINTERDOWN) {
                  if (JJ || eJ.preventDefault(), this._pointerPressed.push(eJ.pointerId), 1 !== this._pointerPressed.length) return;
                  ZJ = {
                    x: eJ.clientX,
                    y: eJ.clientY
                  }
                } else if (cJ.type === SJ.c.POINTERUP) {
                JJ || eJ.preventDefault();
                const cJ = this._pointerPressed.indexOf(eJ.pointerId);
                if (-1 === cJ) return;
                if (this._pointerPressed.splice(cJ, 1), 0 != cJ) return;
                ZJ = null, this._offsetX = null, this._offsetY = null
              } else if (cJ.type === SJ.c.POINTERMOVE) {
                if (JJ || eJ.preventDefault(), !ZJ) return;
                if (0 != this._pointerPressed.indexOf(eJ.pointerId)) return;
                this._offsetX = eJ.clientX - ZJ.x, this._offsetY = -(eJ.clientY - ZJ.y)
              }
            }), this._observer = this.camera.rM()._inputManager._addCameraPointerObserver(this._pointerInput, SJ.c.POINTERDOWN | SJ.c.POINTERUP | SJ.c.POINTERMOVE), this._onLostFocus) {
            const JJ = this.camera.TC().getInputElement();
            JJ && JJ.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const JJ = this.camera.TC().getInputElement();
              JJ && JJ.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const JJ = this.camera,
            ZJ = JJ.movement.input,
            cJ = ZJ.getEntry("touch", "rotate"),
            eJ = ZJ.getEntry("touch", "translate"),
            sJ = JJ._calculateHandednessMultiplier(),
            WJ = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (cJ) {
            const ZJ = cJ.sensitivity ?? 1 / this.touchAngularSensibility;
            JJ.cameraRotation.y = this._offsetX * sJ * ZJ, WJ && (JJ.cameraRotation.x = -this._offsetY * sJ * ZJ)
          }
          if (!WJ && eJ) {
            const ZJ = JJ._computeLocalCameraSpeed(),
              cJ = eJ.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              sJ = nJ.k.Jt[0];
            sJ.VJJ(0, 0, ZJ * this._offsetY * cJ), nJ.e.RotationYawPitchRollToRef(JJ.rotation.y, JJ.rotation.x, 0, JJ._cameraRotationMatrix), nJ.o.TransformCoordinatesToRef(sJ, JJ._cameraRotationMatrix, sJ), JJ.cameraDirection.addInPlace(sJ)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: JJ => "touchAngularSensibility" in JJ,
            get: JJ => JJ.touchAngularSensibility,
            set: (JJ, ZJ) => {
              JJ.touchAngularSensibility = ZJ
            }
          },
          metadata: nJ
        }, WJ, PJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: JJ => "touchMoveSensibility" in JJ,
            get: JJ => JJ.touchMoveSensibility,
            set: (JJ, ZJ) => {
              JJ.touchMoveSensibility = ZJ
            }
          },
          metadata: nJ
        }, xJ, iJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ
    })();
    PJ.d.FreeCameraTouchInput = qJ;
    var jJ, IJ, wJ, LJ = cJ(41835);
    class AJ extends PJ.g {
      constructor(JJ) {
        super(JJ), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new iJ), this
      }
      addMouse() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new RJ(JJ), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new pJ, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new qJ), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(jJ = AJ.prototype).addDeviceOrientation ?? (jJ.addDeviceOrientation = (0, LJ.g)("FreeCameraInputsManager", "addDeviceOrientation")), (IJ = AJ.prototype).addVirtualJoystick ?? (IJ.addVirtualJoystick = (0, LJ.g)("FreeCameraInputsManager", "addVirtualJoystick")), (wJ = AJ.prototype).addGamepad ?? (wJ.addGamepad = (0, LJ.g)("FreeCameraInputsManager", "addGamepad"));
    var bJ = cJ(41858),
      EJ = cJ(38627);
    let HJ = (() => {
        var JJ;
        let ZJ, cJ, PJ, xJ, iJ = WJ.d,
          hJ = [],
          SJ = [],
          RJ = [],
          CJ = [],
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [];
        return JJ = class extends iJ {
          get angularSensibility() {
            const JJ = this.inputs.attached.mouse;
            return JJ ? JJ.angularSensibility : 0
          }
          set angularSensibility(JJ) {
            const ZJ = this.inputs.attached.mouse;
            ZJ && (ZJ.angularSensibility = JJ)
          }
          get keysUp() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysUp : []
          }
          set keysUp(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysUp = JJ)
          }
          get keysUpward() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysUpward : []
          }
          set keysUpward(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysUpward = JJ)
          }
          get keysDown() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysDown : []
          }
          set keysDown(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysDown = JJ)
          }
          get keysDownward() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysDownward : []
          }
          set keysDownward(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysDownward = JJ)
          }
          get keysLeft() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysLeft : []
          }
          set keysLeft(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysLeft = JJ)
          }
          get keysRight() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRight : []
          }
          set keysRight(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRight = JJ)
          }
          get keysRotateLeft() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRotateLeft : []
          }
          set keysRotateLeft(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRotateLeft = JJ)
          }
          get keysRotateRight() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRotateRight : []
          }
          set keysRotateRight(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRotateRight = JJ)
          }
          get keysRotateUp() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRotateUp : []
          }
          set keysRotateUp(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRotateUp = JJ)
          }
          get keysRotateDown() {
            const JJ = this.inputs.attached.keyboard;
            return JJ ? JJ.keysRotateDown : []
          }
          set keysRotateDown(JJ) {
            const ZJ = this.inputs.attached.keyboard;
            ZJ && (ZJ.keysRotateDown = JJ)
          }
          constructor(JJ, ZJ, cJ) {
            var sJ;
            super(JJ, ZJ, cJ, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), sJ = this, this.ellipsoid = (0, eJ.i)(this, hJ, new nJ.o(.5, 1, .5)), this.ellipsoidOffset = ((0, eJ.i)(this, SJ), (0, eJ.i)(this, RJ, new nJ.o(0, 0, 0))), this.checkCollisions = ((0, eJ.i)(this, CJ), (0, eJ.i)(this, tJ, !1)), this.applyGravity = ((0, eJ.i)(this, gJ), (0, eJ.i)(this, pJ, !1)), this.inputs = (0, eJ.i)(this, qJ), this._needMoveForGravity = !1, this._oldPosition = nJ.o.Zero(), this._diffPosition = nJ.o.Zero(), this._newPosition = nJ.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(JJ, ZJ) {
              let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              sJ._newPosition.yV(ZJ), sJ._newPosition.subtractToRef(sJ._oldPosition, sJ._diffPosition), sJ._diffPosition.length() > bJ.c.CollisionsEpsilon && (sJ.position.addToRef(sJ._diffPosition, sJ._deferredPositionUpdate), sJ._deferOnly ? sJ._deferredUpdated = !0 : sJ.position.yV(sJ._deferredPositionUpdate), sJ.JR && cJ && sJ.JR(cJ))
            }, this.inputs = new AJ(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(JJ, ZJ) {
            ZJ = FJ.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(ZJ)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new nJ.o(0, 0, 0), this.cameraRotation = new nJ.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(JJ) {
            this._collisionMask = isNaN(JJ) ? -1 : JJ
          }
          _collideWithWorld(JJ) {
            let ZJ;
            ZJ = this.parent ? nJ.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, ZJ.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const cJ = this.rM().collisionCoordinator;
            this._collider || (this._collider = cJ.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let eJ = JJ;
            this.applyGravity && (eJ = JJ.add(this.rM().gravity)), cJ.getNewPosition(this._oldPosition, eJ, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = nJ.o.Zero(), this._transformedDirection = nJ.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(JJ) {
            this._needMoveForGravity = JJ
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.rM().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(iJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.F)()], cJ = [(0, sJ.F)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ellipsoid" in JJ,
              get: JJ => JJ.ellipsoid,
              set: (JJ, ZJ) => {
                JJ.ellipsoid = ZJ
              }
            },
            metadata: nJ
          }, hJ, SJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: JJ => "ellipsoidOffset" in JJ,
              get: JJ => JJ.ellipsoidOffset,
              set: (JJ, ZJ) => {
                JJ.ellipsoidOffset = ZJ
              }
            },
            metadata: nJ
          }, RJ, CJ), (0, eJ.h)(null, null, PJ, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: JJ => "checkCollisions" in JJ,
              get: JJ => JJ.checkCollisions,
              set: (JJ, ZJ) => {
                JJ.checkCollisions = ZJ
              }
            },
            metadata: nJ
          }, tJ, gJ), (0, eJ.h)(null, null, xJ, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: JJ => "applyGravity" in JJ,
              get: JJ => JJ.applyGravity,
              set: (JJ, ZJ) => {
                JJ.applyGravity = ZJ
              }
            },
            metadata: nJ
          }, pJ, qJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      aJ = !1;
    aJ || (aJ = !0, (0, EJ.f)("BABYLON.FreeCamera", HJ))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);