export const id = 321;
export const ids = [321];
export const modules = {
  42832: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => jY
    });
    var lY = bY(42610),
      HY = bY(42618),
      vY = bY(42582),
      qY = bY(42839),
      BY = bY(42871),
      VY = bY(42801),
      yY = bY(42706);
    let pY = (() => {
      var YY;
      let QY, bY, qY, BY, pY, ZY, fY, CY, oY, FY, xY, KY = [],
        eY = [],
        DY = [],
        GY = [],
        AY = [],
        LY = [],
        mY = [],
        PY = [],
        rY = [],
        jY = [],
        cY = [],
        hY = [],
        wY = [],
        dY = [],
        gY = [],
        zY = [],
        iY = [],
        uY = [],
        OY = [],
        WY = [],
        tY = [],
        EY = [];
      return YY = class {
        constructor() {
          this.keysUp = (0, lY.l)(this, KY, [38]), this.keysUpward = ((0, lY.l)(this, eY), (0, lY.l)(this, DY, [33])), this.keysDown = ((0, lY.l)(this, GY), (0, lY.l)(this, AY, [40])), this.keysDownward = ((0, lY.l)(this, LY), (0, lY.l)(this, mY, [34])), this.keysLeft = ((0, lY.l)(this, PY), (0, lY.l)(this, rY, [37])), this.keysRight = ((0, lY.l)(this, jY), (0, lY.l)(this, cY, [39])), this.rotationSpeed = ((0, lY.l)(this, hY), (0, lY.l)(this, wY, .5)), this.keysRotateLeft = ((0, lY.l)(this, dY), (0, lY.l)(this, gY, [])), this.keysRotateRight = ((0, lY.l)(this, zY), (0, lY.l)(this, iY, [])), this.keysRotateUp = ((0, lY.l)(this, uY), (0, lY.l)(this, OY, [])), this.keysRotateDown = ((0, lY.l)(this, WY), (0, lY.l)(this, tY, [])), this._keys = ((0, lY.l)(this, EY), new Array)
        }
        attachControl(YY) {
          YY = yY.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.F_(), this._engine = this._scene.GK(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((QY => {
            const bY = QY.event;
            if (!bY.metaKey)
              if (QY.type === VY.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(bY.keyCode) || -1 !== this.keysDown.indexOf(bY.keyCode) || -1 !== this.keysLeft.indexOf(bY.keyCode) || -1 !== this.keysRight.indexOf(bY.keyCode) || -1 !== this.keysUpward.indexOf(bY.keyCode) || -1 !== this.keysDownward.indexOf(bY.keyCode) || -1 !== this.keysRotateLeft.indexOf(bY.keyCode) || -1 !== this.keysRotateRight.indexOf(bY.keyCode) || -1 !== this.keysRotateUp.indexOf(bY.keyCode) || -1 !== this.keysRotateDown.indexOf(bY.keyCode)) {
                  -1 === this._keys.indexOf(bY.keyCode) && this._keys.push(bY.keyCode), YY || bY.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(bY.keyCode) || -1 !== this.keysDown.indexOf(bY.keyCode) || -1 !== this.keysLeft.indexOf(bY.keyCode) || -1 !== this.keysRight.indexOf(bY.keyCode) || -1 !== this.keysUpward.indexOf(bY.keyCode) || -1 !== this.keysDownward.indexOf(bY.keyCode) || -1 !== this.keysRotateLeft.indexOf(bY.keyCode) || -1 !== this.keysRotateRight.indexOf(bY.keyCode) || -1 !== this.keysRotateUp.indexOf(bY.keyCode) || -1 !== this.keysRotateDown.indexOf(bY.keyCode)) {
              const QY = this._keys.indexOf(bY.keyCode);
              QY >= 0 && this._keys.splice(QY, 1), YY || bY.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const YY = this.camera,
              QY = YY.movement.input,
              bY = QY.getEntry("keyboard", "translate"),
              lY = QY.getEntry("keyboard", "rotate"),
              HY = lY?.sensitivity ?? 1,
              qY = YY._localDirection.TbY(0, 0, 0);
            for (let vY = 0; vY < this._keys.length; vY++) {
              const QY = this._keys[vY]; - 1 !== this.keysLeft.indexOf(QY) ? qY.x -= 1 : -1 !== this.keysUp.indexOf(QY) ? qY.z += 1 : -1 !== this.keysRight.indexOf(QY) ? qY.x += 1 : -1 !== this.keysDown.indexOf(QY) ? qY.z -= 1 : -1 !== this.keysUpward.indexOf(QY) ? qY.y += 1 : -1 !== this.keysDownward.indexOf(QY) ? qY.y -= 1 : -1 !== this.keysRotateLeft.indexOf(QY) ? lY && (YY.cameraRotation.y -= this._getLocalRotation() * HY) : -1 !== this.keysRotateRight.indexOf(QY) ? lY && (YY.cameraRotation.y += this._getLocalRotation() * HY) : -1 !== this.keysRotateUp.indexOf(QY) ? lY && (YY.cameraRotation.x -= this._getLocalRotation() * HY) : -1 !== this.keysRotateDown.indexOf(QY) && lY && (YY.cameraRotation.x += this._getLocalRotation() * HY)
            }
            if (bY && (0 !== qY.x || 0 !== qY.y || 0 !== qY.z)) {
              const QY = YY._computeLocalCameraSpeed() * (bY.sensitivity ?? 1);
              qY.normalize().scaleInPlace(QY), YY.F_().useRightHandedSystem && (qY.z *= -1), YY.getViewMatrix().invertToRef(YY._cameraTransformMatrix), vY.l.TransformNormalToRef(qY, YY._cameraTransformMatrix, YY._transformedDirection), YY.cameraDirection.addInPlace(YY._transformedDirection)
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
          const YY = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * YY
        }
      }, (() => {
        const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, HY.F)()], bY = [(0, HY.F)()], qY = [(0, HY.F)()], BY = [(0, HY.F)()], pY = [(0, HY.F)()], ZY = [(0, HY.F)()], fY = [(0, HY.F)()], CY = [(0, HY.F)()], oY = [(0, HY.F)()], FY = [(0, HY.F)()], xY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysUp" in YY,
            get: YY => YY.keysUp,
            set: (YY, QY) => {
              YY.keysUp = QY
            }
          },
          metadata: vY
        }, KY, eY), (0, lY.k)(null, null, bY, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysUpward" in YY,
            get: YY => YY.keysUpward,
            set: (YY, QY) => {
              YY.keysUpward = QY
            }
          },
          metadata: vY
        }, DY, GY), (0, lY.k)(null, null, qY, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysDown" in YY,
            get: YY => YY.keysDown,
            set: (YY, QY) => {
              YY.keysDown = QY
            }
          },
          metadata: vY
        }, AY, LY), (0, lY.k)(null, null, BY, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysDownward" in YY,
            get: YY => YY.keysDownward,
            set: (YY, QY) => {
              YY.keysDownward = QY
            }
          },
          metadata: vY
        }, mY, PY), (0, lY.k)(null, null, pY, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysLeft" in YY,
            get: YY => YY.keysLeft,
            set: (YY, QY) => {
              YY.keysLeft = QY
            }
          },
          metadata: vY
        }, rY, jY), (0, lY.k)(null, null, ZY, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRight" in YY,
            get: YY => YY.keysRight,
            set: (YY, QY) => {
              YY.keysRight = QY
            }
          },
          metadata: vY
        }, cY, hY), (0, lY.k)(null, null, fY, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: YY => "rotationSpeed" in YY,
            get: YY => YY.rotationSpeed,
            set: (YY, QY) => {
              YY.rotationSpeed = QY
            }
          },
          metadata: vY
        }, wY, dY), (0, lY.k)(null, null, CY, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRotateLeft" in YY,
            get: YY => YY.keysRotateLeft,
            set: (YY, QY) => {
              YY.keysRotateLeft = QY
            }
          },
          metadata: vY
        }, gY, zY), (0, lY.k)(null, null, oY, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRotateRight" in YY,
            get: YY => YY.keysRotateRight,
            set: (YY, QY) => {
              YY.keysRotateRight = QY
            }
          },
          metadata: vY
        }, iY, uY), (0, lY.k)(null, null, FY, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRotateUp" in YY,
            get: YY => YY.keysRotateUp,
            set: (YY, QY) => {
              YY.keysRotateUp = QY
            }
          },
          metadata: vY
        }, OY, WY), (0, lY.k)(null, null, xY, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRotateDown" in YY,
            get: YY => YY.keysRotateDown,
            set: (YY, QY) => {
              YY.keysRotateDown = QY
            }
          },
          metadata: vY
        }, tY, EY), vY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vY
        })
      })(), YY
    })();
    BY.b.FreeCameraKeyboardMoveInput = pY;
    var ZY = bY(42421),
      fY = bY(42792);
    let CY = (() => {
      var YY;
      let QY, bY, vY = [],
        qY = [],
        BY = [],
        VY = [];
      return YY = class {
        _applyPointerRotation(YY, QY) {
          this._pointerConditions.button = this._currentActiveButton;
          const bY = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!bY || "rotate" !== bY.interaction) return;
          const lY = bY.xJ ?? bY.sensitivity ?? 1 / this.angularSensibility,
            HY = bY.LJ ?? bY.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += YY * lY, this.camera.cameraRotation.x += QY * HY
        }
        constructor() {
          let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = YY, this.buttons = (0, lY.l)(this, vY, [0, 1, 2]), this.angularSensibility = ((0, lY.l)(this, qY), (0, lY.l)(this, BY, 2e3)), this._pointerInput = (0, lY.l)(this, VY), this._previousPosition = null, this.onPointerMovedObservable = new ZY.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(YY) {
          YY = yY.f.BackCompatCameraNoPreventDefault(arguments);
          const QY = this.camera.GK(),
            bY = QY.getInputElement();
          this._pointerInput || (this._pointerInput = lY => {
            const HY = lY.event,
              vY = "touch" === HY.pointerType;
            if (!this.touchEnabled && vY) return;
            if (lY.type !== fY.c.POINTERMOVE && -1 === this.buttons.indexOf(HY.button)) return;
            const qY = HY.target;
            if (lY.type === fY.c.POINTERDOWN) {
              if (vY && -1 !== this._activePointerId || !vY && -1 !== this._currentActiveButton) return;
              this._activePointerId = HY.pointerId;
              try {
                qY?.setPointerCapture(HY.pointerId)
              } catch (BY) {} - 1 === this._currentActiveButton && (this._currentActiveButton = HY.button), this._previousPosition = {
                x: HY.clientX,
                y: HY.clientY
              }, YY || (HY.preventDefault(), bY && bY.focus()), QY.isPointerLock && this._onMouseMove && this._onMouseMove(lY.event)
            } else if (lY.type === fY.c.POINTERUP) {
              if (vY && this._activePointerId !== HY.pointerId || !vY && this._currentActiveButton !== HY.button) return;
              try {
                qY?.releasePointerCapture(HY.pointerId)
              } catch (BY) {}
              this._currentActiveButton = -1, this._previousPosition = null, YY || HY.preventDefault(), this._activePointerId = -1
            } else if (lY.type === fY.c.POINTERMOVE && (this._activePointerId === HY.pointerId || !vY))
              if (QY.isPointerLock && this._onMouseMove) this._onMouseMove(lY.event);
              else if (this._previousPosition) {
              const QY = this.camera._calculateHandednessMultiplier(),
                bY = (HY.clientX - this._previousPosition.x) * QY,
                lY = (HY.clientY - this._previousPosition.y) * QY;
              this._allowCameraRotation && this._applyPointerRotation(bY, lY), this.onPointerMovedObservable.notifyObservers({
                offsetX: bY,
                offsetY: lY
              }), this._previousPosition = {
                x: HY.clientX,
                y: HY.clientY
              }, YY || HY.preventDefault()
            }
          }), this._onMouseMove = bY => {
            if (!QY.isPointerLock) return;
            const lY = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(bY.movementX * lY, bY.movementY * lY), this._previousPosition = null, YY || bY.preventDefault()
          }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._pointerInput, fY.c.POINTERDOWN | fY.c.POINTERUP | fY.c.POINTERMOVE), bY && (this._contextMenuBind = YY => this.onContextMenu(YY), bY.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(YY) {
          YY.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const YY = this.camera.GK().getInputElement();
              YY && YY.removeEventListener("contextmenu", this._contextMenuBind)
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
        const yY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, HY.F)()], bY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: YY => "buttons" in YY,
            get: YY => YY.buttons,
            set: (YY, QY) => {
              YY.buttons = QY
            }
          },
          metadata: yY
        }, vY, qY), (0, lY.k)(null, null, bY, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: YY => "angularSensibility" in YY,
            get: YY => YY.angularSensibility,
            set: (YY, QY) => {
              YY.angularSensibility = QY
            }
          },
          metadata: yY
        }, BY, VY), yY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yY
        })
      })(), YY
    })();
    BY.b.FreeCameraMouseInput = CY;
    var oY = bY(42806);
    let FY = (() => {
      var YY;
      let QY, bY, vY, qY = [],
        BY = [],
        VY = [],
        pY = [],
        CY = [],
        FY = [];
      return YY = class {
        constructor() {
          this.wheelPrecisionX = (0, lY.l)(this, qY, 3), this.wheelPrecisionY = ((0, lY.l)(this, BY), (0, lY.l)(this, VY, 3)), this.wheelPrecisionZ = ((0, lY.l)(this, pY), (0, lY.l)(this, CY, 3)), this.onChangedObservable = ((0, lY.l)(this, FY), new ZY.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(YY) {
          YY = yY.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = QY => {
            if (QY.type !== fY.c.POINTERWHEEL) return;
            const bY = QY.event,
              lY = bY.deltaMode === oY.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * lY * bY.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * lY * bY.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * lY * bY.deltaZ / this._normalize, bY.preventDefault && (YY || bY.preventDefault())
          }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._wheel, fY.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const yY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, HY.F)()], bY = [(0, HY.F)()], vY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelPrecisionX" in YY,
            get: YY => YY.wheelPrecisionX,
            set: (YY, QY) => {
              YY.wheelPrecisionX = QY
            }
          },
          metadata: yY
        }, qY, BY), (0, lY.k)(null, null, bY, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelPrecisionY" in YY,
            get: YY => YY.wheelPrecisionY,
            set: (YY, QY) => {
              YY.wheelPrecisionY = QY
            }
          },
          metadata: yY
        }, VY, pY), (0, lY.k)(null, null, vY, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelPrecisionZ" in YY,
            get: YY => YY.wheelPrecisionZ,
            set: (YY, QY) => {
              YY.wheelPrecisionZ = QY
            }
          },
          metadata: yY
        }, CY, FY), yY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: yY
        })
      })(), YY
    })();
    var xY;
    ! function(YY) {
      YY[YY.MoveRelative = 0] = "MoveRelative", YY[YY.RotateRelative = 1] = "RotateRelative", YY[YY.MoveScene = 2] = "MoveScene"
    }(xY || (xY = {}));
    let KY = (() => {
      var YY;
      let QY, bY, qY, BY, VY, yY, pY, ZY, fY, CY = FY,
        oY = [];
      return YY = class extends CY {
        constructor() {
          super(...arguments), this.camera = (0, lY.l)(this, oY), this._moveRelative = vY.l.Zero(), this._rotateRelative = vY.l.Zero(), this._moveScene = vY.l.Zero(), this._wheelXAction = xY.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = xY.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(YY) {
          null === YY && this._wheelXAction !== xY.MoveRelative || (this._wheelXAction = xY.MoveRelative, this._wheelXActionCoordinate = YY)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== xY.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(YY) {
          null === YY && this._wheelYAction !== xY.MoveRelative || (this._wheelYAction = xY.MoveRelative, this._wheelYActionCoordinate = YY)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== xY.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(YY) {
          null === YY && this._wheelZAction !== xY.MoveRelative || (this._wheelZAction = xY.MoveRelative, this._wheelZActionCoordinate = YY)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== xY.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(YY) {
          null === YY && this._wheelXAction !== xY.RotateRelative || (this._wheelXAction = xY.RotateRelative, this._wheelXActionCoordinate = YY)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== xY.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(YY) {
          null === YY && this._wheelYAction !== xY.RotateRelative || (this._wheelYAction = xY.RotateRelative, this._wheelYActionCoordinate = YY)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== xY.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(YY) {
          null === YY && this._wheelZAction !== xY.RotateRelative || (this._wheelZAction = xY.RotateRelative, this._wheelZActionCoordinate = YY)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== xY.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(YY) {
          null === YY && this._wheelXAction !== xY.MoveScene || (this._wheelXAction = xY.MoveScene, this._wheelXActionCoordinate = YY)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== xY.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(YY) {
          null === YY && this._wheelYAction !== xY.MoveScene || (this._wheelYAction = xY.MoveScene, this._wheelYActionCoordinate = YY)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== xY.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(YY) {
          null === YY && this._wheelZAction !== xY.MoveScene || (this._wheelZAction = xY.MoveScene, this._wheelZActionCoordinate = YY)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== xY.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.W8(0), this._rotateRelative.W8(0), this._moveScene.W8(0), this._updateCamera(), this.camera.F_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const YY = vY.d.Zero();
          this.camera.getViewMatrix().invertToRef(YY);
          const QY = vY.l.Zero();
          vY.l.TransformNormalToRef(this._moveRelative, YY, QY), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(QY), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(YY, QY, bY) {
          if (0 === YY) return;
          if (null === QY || null === bY) return;
          let lY = null;
          switch (QY) {
            case xY.MoveRelative:
              lY = this._moveRelative;
              break;
            case xY.RotateRelative:
              lY = this._rotateRelative;
              break;
            case xY.MoveScene:
              lY = this._moveScene
          }
          switch (bY) {
            case 0:
              lY.set(YY, 0, 0);
              break;
            case 1:
              lY.set(0, YY, 0);
              break;
            case 2:
              lY.set(0, 0, YY)
          }
        }
      }, (() => {
        const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(CY[Symbol.metadata] ?? null) : void 0;
        QY = [(0, HY.F)()], bY = [(0, HY.F)()], qY = [(0, HY.F)()], BY = [(0, HY.F)()], VY = [(0, HY.F)()], yY = [(0, HY.F)()], pY = [(0, HY.F)()], ZY = [(0, HY.F)()], fY = [(0, HY.F)()], (0, lY.k)(YY, null, QY, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelXMoveRelative" in YY,
            set: (YY, QY) => {
              YY.wheelXMoveRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, bY, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelYMoveRelative" in YY,
            set: (YY, QY) => {
              YY.wheelYMoveRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, qY, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelZMoveRelative" in YY,
            set: (YY, QY) => {
              YY.wheelZMoveRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, BY, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelXRotateRelative" in YY,
            set: (YY, QY) => {
              YY.wheelXRotateRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, VY, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelYRotateRelative" in YY,
            set: (YY, QY) => {
              YY.wheelYRotateRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, yY, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelZRotateRelative" in YY,
            set: (YY, QY) => {
              YY.wheelZRotateRelative = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, pY, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelXMoveScene" in YY,
            set: (YY, QY) => {
              YY.wheelXMoveScene = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, ZY, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelYMoveScene" in YY,
            set: (YY, QY) => {
              YY.wheelYMoveScene = QY
            }
          },
          metadata: vY
        }, null, oY), (0, lY.k)(YY, null, fY, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelZMoveScene" in YY,
            set: (YY, QY) => {
              YY.wheelZMoveScene = QY
            }
          },
          metadata: vY
        }, null, oY), vY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vY
        })
      })(), YY
    })();
    BY.b.FreeCameraMouseWheelInput = KY;
    let eY = (() => {
      var YY;
      let QY, bY, qY = [],
        BY = [],
        VY = [],
        pY = [];
      return YY = class {
        constructor() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = YY, this.touchAngularSensibility = (0, lY.l)(this, qY, 2e5), this.touchMoveSensibility = ((0, lY.l)(this, BY), (0, lY.l)(this, VY, 250)), this.singleFingerRotate = ((0, lY.l)(this, pY), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = yY.f.IsSafari()
        }
        attachControl(YY) {
          YY = yY.f.BackCompatCameraNoPreventDefault(arguments);
          let QY = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = bY => {
              const lY = bY.event,
                HY = "mouse" === lY.pointerType || this._isSafari && "undefined" === typeof lY.pointerType;
              if (this.allowMouse || !HY)
                if (bY.type === fY.c.POINTERDOWN) {
                  if (YY || lY.preventDefault(), this._pointerPressed.push(lY.pointerId), 1 !== this._pointerPressed.length) return;
                  QY = {
                    x: lY.clientX,
                    y: lY.clientY
                  }
                } else if (bY.type === fY.c.POINTERUP) {
                YY || lY.preventDefault();
                const bY = this._pointerPressed.indexOf(lY.pointerId);
                if (-1 === bY) return;
                if (this._pointerPressed.splice(bY, 1), 0 != bY) return;
                QY = null, this._offsetX = null, this._offsetY = null
              } else if (bY.type === fY.c.POINTERMOVE) {
                if (YY || lY.preventDefault(), !QY) return;
                if (0 != this._pointerPressed.indexOf(lY.pointerId)) return;
                this._offsetX = lY.clientX - QY.x, this._offsetY = -(lY.clientY - QY.y)
              }
            }), this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._pointerInput, fY.c.POINTERDOWN | fY.c.POINTERUP | fY.c.POINTERMOVE), this._onLostFocus) {
            const YY = this.camera.GK().getInputElement();
            YY && YY.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const YY = this.camera.GK().getInputElement();
              YY && YY.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const YY = this.camera,
            QY = YY.movement.input,
            bY = QY.getEntry("touch", "rotate"),
            lY = QY.getEntry("touch", "translate"),
            HY = YY._calculateHandednessMultiplier(),
            qY = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (bY) {
            const QY = bY.sensitivity ?? 1 / this.touchAngularSensibility;
            YY.cameraRotation.y = this._offsetX * HY * QY, qY && (YY.cameraRotation.x = -this._offsetY * HY * QY)
          }
          if (!qY && lY) {
            const QY = YY._computeLocalCameraSpeed(),
              bY = lY.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              HY = vY.h.Rm[0];
            HY.TbY(0, 0, QY * this._offsetY * bY), vY.d.RotationYawPitchRollToRef(YY.rotation.y, YY.rotation.x, 0, YY._cameraRotationMatrix), vY.l.TransformCoordinatesToRef(HY, YY._cameraRotationMatrix, HY), YY.cameraDirection.addInPlace(HY)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, HY.F)()], bY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: YY => "touchAngularSensibility" in YY,
            get: YY => YY.touchAngularSensibility,
            set: (YY, QY) => {
              YY.touchAngularSensibility = QY
            }
          },
          metadata: vY
        }, qY, BY), (0, lY.k)(null, null, bY, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: YY => "touchMoveSensibility" in YY,
            get: YY => YY.touchMoveSensibility,
            set: (YY, QY) => {
              YY.touchMoveSensibility = QY
            }
          },
          metadata: vY
        }, VY, pY), vY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vY
        })
      })(), YY
    })();
    BY.b.FreeCameraTouchInput = eY;
    var DY, GY, AY, LY = bY(42479);
    class mY extends BY.d {
      constructor(YY) {
        super(YY), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new pY), this
      }
      addMouse() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new CY(YY), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new KY, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new eY), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(DY = mY.prototype).addDeviceOrientation ?? (DY.addDeviceOrientation = (0, LY.e)("FreeCameraInputsManager", "addDeviceOrientation")), (GY = mY.prototype).addVirtualJoystick ?? (GY.addVirtualJoystick = (0, LY.e)("FreeCameraInputsManager", "addVirtualJoystick")), (AY = mY.prototype).addGamepad ?? (AY.addGamepad = (0, LY.e)("FreeCameraInputsManager", "addGamepad"));
    var PY = bY(42493),
      rY = bY(42601);
    let jY = (() => {
        var YY;
        let QY, bY, BY, VY, pY = qY.c,
          ZY = [],
          fY = [],
          CY = [],
          oY = [],
          FY = [],
          xY = [],
          KY = [],
          eY = [];
        return YY = class extends pY {
          get angularSensibility() {
            const YY = this.inputs.attached.mouse;
            return YY ? YY.angularSensibility : 0
          }
          set angularSensibility(YY) {
            const QY = this.inputs.attached.mouse;
            QY && (QY.angularSensibility = YY)
          }
          get keysUp() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysUp : []
          }
          set keysUp(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysUp = YY)
          }
          get keysUpward() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysUpward : []
          }
          set keysUpward(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysUpward = YY)
          }
          get keysDown() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysDown : []
          }
          set keysDown(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysDown = YY)
          }
          get keysDownward() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysDownward : []
          }
          set keysDownward(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysDownward = YY)
          }
          get keysLeft() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysLeft : []
          }
          set keysLeft(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysLeft = YY)
          }
          get keysRight() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRight : []
          }
          set keysRight(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRight = YY)
          }
          get keysRotateLeft() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRotateLeft : []
          }
          set keysRotateLeft(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRotateLeft = YY)
          }
          get keysRotateRight() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRotateRight : []
          }
          set keysRotateRight(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRotateRight = YY)
          }
          get keysRotateUp() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRotateUp : []
          }
          set keysRotateUp(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRotateUp = YY)
          }
          get keysRotateDown() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRotateDown : []
          }
          set keysRotateDown(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRotateDown = YY)
          }
          constructor(YY, QY, bY) {
            var HY;
            super(YY, QY, bY, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), HY = this, this.ellipsoid = (0, lY.l)(this, ZY, new vY.l(.5, 1, .5)), this.ellipsoidOffset = ((0, lY.l)(this, fY), (0, lY.l)(this, CY, new vY.l(0, 0, 0))), this.checkCollisions = ((0, lY.l)(this, oY), (0, lY.l)(this, FY, !1)), this.applyGravity = ((0, lY.l)(this, xY), (0, lY.l)(this, KY, !1)), this.inputs = (0, lY.l)(this, eY), this._needMoveForGravity = !1, this._oldPosition = vY.l.Zero(), this._diffPosition = vY.l.Zero(), this._newPosition = vY.l.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(YY, QY) {
              let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              HY._newPosition.K3(QY), HY._newPosition.subtractToRef(HY._oldPosition, HY._diffPosition), HY._diffPosition.length() > PY.e.CollisionsEpsilon && (HY.position.addToRef(HY._diffPosition, HY._deferredPositionUpdate), HY._deferOnly ? HY._deferredUpdated = !0 : HY.position.K3(HY._deferredPositionUpdate), HY.Vo && bY && HY.Vo(bY))
            }, this.inputs = new mY(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(YY, QY) {
            QY = yY.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(QY)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new vY.l(0, 0, 0), this.cameraRotation = new vY.i(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(YY) {
            this._collisionMask = isNaN(YY) ? -1 : YY
          }
          _collideWithWorld(YY) {
            let QY;
            QY = this.parent ? vY.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, QY.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const bY = this.F_().collisionCoordinator;
            this._collider || (this._collider = bY.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let lY = YY;
            this.applyGravity && (lY = YY.add(this.F_().gravity)), bY.getNewPosition(this._oldPosition, lY, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = vY.l.Zero(), this._transformedDirection = vY.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(YY) {
            this._needMoveForGravity = YY
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.F_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(pY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, HY.C)()], bY = [(0, HY.C)()], BY = [(0, HY.F)()], VY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: YY => "ellipsoid" in YY,
              get: YY => YY.ellipsoid,
              set: (YY, QY) => {
                YY.ellipsoid = QY
              }
            },
            metadata: vY
          }, ZY, fY), (0, lY.k)(null, null, bY, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "ellipsoidOffset" in YY,
              get: YY => YY.ellipsoidOffset,
              set: (YY, QY) => {
                YY.ellipsoidOffset = QY
              }
            },
            metadata: vY
          }, CY, oY), (0, lY.k)(null, null, BY, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: YY => "checkCollisions" in YY,
              get: YY => YY.checkCollisions,
              set: (YY, QY) => {
                YY.checkCollisions = QY
              }
            },
            metadata: vY
          }, FY, xY), (0, lY.k)(null, null, VY, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: YY => "applyGravity" in YY,
              get: YY => YY.applyGravity,
              set: (YY, QY) => {
                YY.applyGravity = QY
              }
            },
            metadata: vY
          }, KY, eY), vY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vY
          })
        })(), YY
      })(),
      cY = !1;
    cY || (cY = !0, (0, rY.h)("BABYLON.FreeCamera", jY))
  },
  43045: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => AY,
      i: () => PY
    });
    var lY = bY(42659),
      HY = bY(42751),
      vY = bY(43003),
      qY = bY(43050),
      BY = bY(42907),
      VY = bY(42642),
      yY = bY(42699),
      pY = bY(42582),
      ZY = bY(42963),
      fY = bY(42961),
      CY = bY(42952),
      oY = bY(42948),
      FY = bY(42973);
    const xY = {
      effect: null,
      subMesh: null
    };
    class KY extends fY.b {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(YY, QY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new pY.d, this._cachedWorldViewProjectionMatrix = new pY.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = bY, this._options = {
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
          ...lY
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(YY) {
        this._shaderPath = YY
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
      _checkUniform(YY) {
        -1 === this._options.uniforms.indexOf(YY) && this._options.uniforms.push(YY)
      }
      setTexture(YY, QY) {
        return -1 === this._options.samplers.indexOf(YY) && this._options.samplers.push(YY), this._textures[YY] = QY, this
      }
      setInternalTexture(YY, QY) {
        return -1 === this._options.samplers.indexOf(YY) && this._options.samplers.push(YY), this._internalTextures[YY] = QY, this
      }
      removeTexture(YY) {
        delete this._textures[YY]
      }
      setTextureArray(YY, QY) {
        return -1 === this._options.samplers.indexOf(YY) && this._options.samplers.push(YY), this._checkUniform(YY), this._textureArrays[YY] = QY, this
      }
      setExternalTexture(YY, QY) {
        return -1 === this._options.externalTextures.indexOf(YY) && this._options.externalTextures.push(YY), this._externalTextures[YY] = QY, this
      }
      setFloat(YY, QY) {
        return this._checkUniform(YY), this._floats[YY] = QY, this
      }
      setInt(YY, QY) {
        return this._checkUniform(YY), this._ints[YY] = QY, this
      }
      setUInt(YY, QY) {
        return this._checkUniform(YY), this._uints[YY] = QY, this
      }
      setFloats(YY, QY) {
        return this._checkUniform(YY), this._floatsArrays[YY] = QY, this
      }
      setColor3(YY, QY) {
        return this._checkUniform(YY), this._colors3[YY] = QY, this
      }
      setColor3Array(YY, QY) {
        return this._checkUniform(YY), this._colors3Arrays[YY] = QY.reduce(((YY, QY) => (YY.push(QY.r, QY.g, QY.b), YY)), []), this
      }
      setColor4(YY, QY) {
        return this._checkUniform(YY), this._colors4[YY] = QY, this
      }
      setColor4Array(YY, QY) {
        return this._checkUniform(YY), this._colors4Arrays[YY] = QY.reduce(((YY, QY) => (YY.push(QY.r, QY.g, QY.b, QY.a), YY)), []), this
      }
      setVector2(YY, QY) {
        return this._checkUniform(YY), this._vectors2[YY] = QY, this
      }
      setVector3(YY, QY) {
        return this._checkUniform(YY), this._vectors3[YY] = QY, this
      }
      setVector4(YY, QY) {
        return this._checkUniform(YY), this._vectors4[YY] = QY, this
      }
      setQuaternion(YY, QY) {
        return this._checkUniform(YY), this._quaternions[YY] = QY, this
      }
      setQuaternionArray(YY, QY) {
        return this._checkUniform(YY), this._quaternionsArrays[YY] = QY.reduce(((YY, QY) => (QY.toArray(YY, YY.length), YY)), []), this
      }
      setMatrix(YY, QY) {
        return this._checkUniform(YY), this._matrices[YY] = QY, this
      }
      setMatrices(YY, QY) {
        this._checkUniform(YY);
        const bY = new Float32Array(16 * QY.length);
        for (let lY = 0; lY < QY.length; lY++) {
          QY[lY].copyToArray(bY, 16 * lY)
        }
        return this._matrixArrays[YY] = bY, this
      }
      setMatrix3x3(YY, QY) {
        return this._checkUniform(YY), this._matrices3x3[YY] = QY, this
      }
      setMatrix2x2(YY, QY) {
        return this._checkUniform(YY), this._matrices2x2[YY] = QY, this
      }
      setArray2(YY, QY) {
        return this._checkUniform(YY), this._vectors2Arrays[YY] = QY, this
      }
      setArray3(YY, QY) {
        return this._checkUniform(YY), this._vectors3Arrays[YY] = QY, this
      }
      setArray4(YY, QY) {
        return this._checkUniform(YY), this._vectors4Arrays[YY] = QY, this
      }
      setUniformBuffer(YY, QY) {
        return -1 === this._options.uniformBuffers.indexOf(YY) && this._options.uniformBuffers.push(YY), this._uniformBuffers[YY] = QY, this
      }
      setTextureSampler(YY, QY) {
        return -1 === this._options.samplerObjects.indexOf(YY) && this._options.samplerObjects.push(YY), this._textureSamplers[YY] = QY, this
      }
      setStorageBuffer(YY, QY) {
        return -1 === this._options.storageBuffers.indexOf(YY) && this._options.storageBuffers.push(YY), this._storageBuffers[YY] = QY, this
      }
      setDefine(YY, QY) {
        const bY = YY.trimEnd() + " ",
          lY = this.options.defines.findIndex((QY => QY === YY || QY.startsWith(bY)));
        return lY >= 0 && this.options.defines.splice(lY, 1), ("boolean" !== typeof QY || QY) && this.options.defines.push(bY + QY), this
      }
      isReadyForSubMesh(YY, QY, bY) {
        return this.isReady(YY, bY, QY)
      }
      isReady(YY, QY, bY) {
        const lY = bY && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const YY = lY ? bY._drawWrapper : this._drawWrapper;
          if (YY.effect && YY._wasPreviouslyReady && YY._wasPreviouslyUsingInstances === QY) return !0
        }
        const vY = this.F_(),
          qY = vY.GK(),
          BY = [],
          VY = [];
        let pY = null,
          fY = this._shaderPath,
          KY = this._options.uniforms,
          eY = this._options.uniformBuffers,
          DY = this._options.samplers;
        qY.getCaps().multiview && vY.activeCamera && vY.activeCamera.outputRenderTarget && vY.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, BY.push("#define MULTIVIEW"), -1 !== KY.indexOf("viewProjection") && -1 === KY.indexOf("viewProjectionR") && KY.push("viewProjectionR"));
        for (let HY = 0; HY < this._options.defines.length; HY++) {
          const YY = 0 === this._options.defines[HY].indexOf("#define") ? this._options.defines[HY] : `#define ${this._options.defines[HY]}`;
          BY.push(YY)
        }
        for (let HY = 0; HY < this._options.attributes.length; HY++) VY.push(this._options.attributes[HY]);
        if (YY && YY.isVerticesDataPresent(HY.l.ColorKind) && (-1 === VY.indexOf(HY.l.ColorKind) && VY.push(HY.l.ColorKind), BY.push("#define VERTEXCOLOR")), QY && (BY.push("#define INSTANCES"), (0, oY.pb)(VY, this._materialHelperNeedsPreviousMatrices), YY?.hasThinInstances && (BY.push("#define THIN_INSTANCES"), YY && YY.isVerticesDataPresent(HY.l.ColorInstanceKind) && (VY.push(HY.l.ColorInstanceKind), BY.push("#define INSTANCESCOLOR")))), YY && YY.useBones && YY.computeBonesUsingShaders && YY.skeleton) {
          VY.push(HY.l.MatricesIndicesKind), VY.push(HY.l.MatricesWeightsKind), YY.numBoneInfluencers > 4 && (VY.push(HY.l.MatricesIndicesExtraKind), VY.push(HY.l.MatricesWeightsExtraKind));
          const QY = YY.skeleton;
          BY.push("#define NUM_BONE_INFLUENCERS " + YY.numBoneInfluencers), pY = new ZY.e, pY.addCPUSkinningFallback(0, YY), QY.isUsingTextureForMatrices ? (BY.push("#define BONETEXTURE"), -1 === KY.indexOf("boneTextureInfo") && KY.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (BY.push("#define BonesPerMesh " + (QY.bones.length + 1)), -1 === KY.indexOf("mBones") && KY.push("mBones"))
        } else BY.push("#define NUM_BONE_INFLUENCERS 0");
        let GY = 0;
        const AY = YY ? YY.morphTargetManager : null;
        if (AY) {
          const QY = -1 !== BY.indexOf("#define UV1"),
            bY = -1 !== BY.indexOf("#define UV2"),
            lY = -1 !== BY.indexOf("#define TANGENT"),
            HY = -1 !== BY.indexOf("#define NORMAL"),
            vY = -1 !== BY.indexOf("#define VERTEXCOLOR");
          GY = (0, oY.N)(AY, BY, VY, YY, !0, HY, lY, QY, bY, vY), AY.isUsingTextureForTargets && (-1 === KY.indexOf("morphTargetTextureIndices") && KY.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), GY > 0 && (KY = KY.slice(), KY.push("morphTargetInfluences"), KY.push("morphTargetCount"), KY.push("morphTargetTextureInfo"), KY.push("morphTargetTextureIndices"))
        } else BY.push("#define NUM_MORPH_INFLUENCERS 0");
        if (YY) {
          const bY = YY.bakedVertexAnimationManager;
          bY && bY.isEnabled && (BY.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === KY.indexOf("bakedVertexAnimationSettings") && KY.push("bakedVertexAnimationSettings"), -1 === KY.indexOf("bakedVertexAnimationTextureSizeInverted") && KY.push("bakedVertexAnimationTextureSizeInverted"), -1 === KY.indexOf("bakedVertexAnimationTime") && KY.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), QY && VY.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const HY in this._textures)
          if (!this._textures[HY].isReady()) return !1;
        for (const HY in this._internalTextures)
          if (!this._internalTextures[HY].isReady) return !1;
        YY && this.needAlphaTestingForMesh(YY) && BY.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, CY.e)(KY), (0, CY.j)(this, vY, BY)), vY.fogEnabled && YY?.applyFog && vY.fogMode !== yY.i.FOGMODE_NONE && (BY.push("#define FOG"), -1 === KY.indexOf("view") && KY.push("view"), -1 === KY.indexOf("vFogInfos") && KY.push("vFogInfos"), -1 === KY.indexOf("vFogColor") && KY.push("vFogColor")), this._useLogarithmicDepth && (BY.push("#define LOGARITHMICDEPTH"), -1 === KY.indexOf("logarithmicDepthConstant") && KY.push("logarithmicDepthConstant"));
        const LY = bY ? bY.getRenderingMesh() : YY;
        if (LY && this.useVertexPulling) {
          const YY = LY.geometry;
          YY && (this._vertexPullingMetadata = (0, FY.e)(YY), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((YY, QY) => {
            KY.push(`vp_${QY}_info`)
          }))), BY.push("#define USE_VERTEX_PULLING");
          const QY = LY.geometry?.getIndexBuffer();
          QY && !LY.isUnIndexed && (BY.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), QY.is32Bits && BY.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (KY = KY.slice(), eY = eY.slice(), DY = DY.slice(), fY = this.customShaderNameResolve(this.name, KY, eY, DY, BY, VY));
        const mY = lY ? bY._getDrawWrapper(void 0, !0) : this._drawWrapper,
          PY = mY?.effect ?? null,
          rY = mY?.defines ?? null,
          jY = BY.join("\n");
        let cY = PY;
        return rY !== jY && (cY = qY.createEffect(fY, {
          attributes: VY,
          uniformsNames: KY,
          uniformBuffersNames: eY,
          samplers: DY,
          defines: jY,
          fallbacks: pY,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: GY
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, qY), lY ? bY.setEffect(cY, jY, this._materialContext) : mY && mY.setEffect(cY, jY), this._onEffectCreatedObservable && (xY.effect = cY, xY.subMesh = bY ?? YY?.Gw[0] ?? null, this._onEffectCreatedObservable.notifyObservers(xY))), mY._wasPreviouslyUsingInstances = !!QY, !!cY?.isReady() && (PY !== cY && vY.resetCachedMaterial(), mY._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(YY, QY) {
        const bY = QY ?? this.getEffect();
        if (!bY) return;
        const lY = this._options.uniforms; - 1 !== lY.indexOf("world") && bY.setMatrix("world", YY);
        const HY = this.F_(); - 1 !== lY.indexOf("worldView") && (YY.multiplyToRef(HY.getViewMatrix(), this._cachedWorldViewMatrix), bY.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== lY.indexOf("worldViewProjection") && (YY.multiplyToRef(HY.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), bY.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== lY.indexOf("view") && bY.setMatrix("view", HY.getViewMatrix())
      }
      bindForSubMesh(YY, QY, bY) {
        this.bind(YY, QY, bY._drawWrapperOverride?.effect, bY)
      }
      bind(YY, QY, bY, lY) {
        const HY = lY && this._storeEffectOnSubMeshes,
          vY = bY ?? (HY ? lY.effect : this.getEffect());
        if (!vY) return;
        const qY = this.F_();
        this._activeEffect = vY, this.bindOnlyWorldMatrix(YY, bY);
        const BY = this._options.uniformBuffers;
        let VY = !1;
        if (vY && BY && BY.length > 0 && qY.GK().supportsUniformBuffers)
          for (let pY = 0; pY < BY.length; ++pY) {
            switch (BY[pY]) {
              case "Mesh":
                QY && (QY.getMeshUniformBuffer().bindToEffect(vY, "Mesh"), QY.transferToEffect(YY));
                break;
              case "Scene":
                (0, oY.x)(vY, qY.getSceneUniformBuffer()), qY.finalizeSceneUbo(), VY = !0
            }
          }
        const yY = QY && HY ? this._mustRebind(qY, vY, lY, QY.visibility) : qY.getCachedMaterial() !== this;
        if (vY && yY) {
          let YY;
          for (YY in VY || -1 === this._options.uniforms.indexOf("view") || vY.setMatrix("view", qY.getViewMatrix()), VY || -1 === this._options.uniforms.indexOf("projection") || vY.setMatrix("projection", qY.getProjectionMatrix()), VY || -1 === this._options.uniforms.indexOf("viewProjection") || (vY.setMatrix("viewProjection", qY.getTransformMatrix()), this._multiview && vY.setMatrix("viewProjectionR", qY._transformMatrixR)), qY.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && vY.setVector3("cameraPosition", qY.activeCamera.globalPosition), (0, oY.e)(QY, vY), (0, CY.f)(vY, this, qY), this._vertexPullingMetadata && (0, FY.c)(vY, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, oY.r)(HY ? lY.materialDefines : vY.defines, vY, qY), QY && (0, oY.h)(qY, QY, vY), this._textures) vY.setTexture(YY, this._textures[YY]);
          for (YY in this._internalTextures) vY._bindTexture(YY, this._internalTextures[YY]);
          for (YY in this._textureArrays) vY.setTextureArray(YY, this._textureArrays[YY]);
          for (YY in this._ints) vY.setInt(YY, this._ints[YY]);
          for (YY in this._uints) vY.setUInt(YY, this._uints[YY]);
          for (YY in this._floats) vY.setFloat(YY, this._floats[YY]);
          for (YY in this._floatsArrays) vY.setArray(YY, this._floatsArrays[YY]);
          for (YY in this._colors3) vY.setColor3(YY, this._colors3[YY]);
          for (YY in this._colors3Arrays) vY.setArray3(YY, this._colors3Arrays[YY]);
          for (YY in this._colors4) {
            const QY = this._colors4[YY];
            vY.setFloat4(YY, QY.r, QY.g, QY.b, QY.a)
          }
          for (YY in this._colors4Arrays) vY.setArray4(YY, this._colors4Arrays[YY]);
          for (YY in this._vectors2) vY.setVector2(YY, this._vectors2[YY]);
          for (YY in this._vectors3) vY.setVector3(YY, this._vectors3[YY]);
          for (YY in this._vectors4) vY.setVector4(YY, this._vectors4[YY]);
          for (YY in this._quaternions) vY.setQuaternion(YY, this._quaternions[YY]);
          for (YY in this._matrices) vY.setMatrix(YY, this._matrices[YY]);
          for (YY in this._matrixArrays) vY.setMatrices(YY, this._matrixArrays[YY]);
          for (YY in this._matrices3x3) vY.setMatrix3x3(YY, this._matrices3x3[YY]);
          for (YY in this._matrices2x2) vY.setMatrix2x2(YY, this._matrices2x2[YY]);
          for (YY in this._vectors2Arrays) vY.setArray2(YY, this._vectors2Arrays[YY]);
          for (YY in this._vectors3Arrays) vY.setArray3(YY, this._vectors3Arrays[YY]);
          for (YY in this._vectors4Arrays) vY.setArray4(YY, this._vectors4Arrays[YY]);
          for (YY in this._quaternionsArrays) vY.setArray4(YY, this._quaternionsArrays[YY]);
          for (YY in this._uniformBuffers) {
            const QY = this._uniformBuffers[YY].getBuffer();
            QY && vY.bindUniformBuffer(QY, YY)
          }
          const bY = qY.GK(),
            BY = bY.setExternalTexture;
          if (BY)
            for (YY in this._externalTextures) BY.call(bY, YY, this._externalTextures[YY]);
          const yY = bY.setTextureSampler;
          if (yY)
            for (YY in this._textureSamplers) yY.call(bY, YY, this._textureSamplers[YY]);
          const pY = bY.setStorageBuffer;
          if (pY)
            for (YY in this._storageBuffers) pY.call(bY, YY, this._storageBuffers[YY])
        }
        if (vY && QY && (yY || !this.isFrozen)) {
          (0, oY.v)(QY, vY), QY.morphTargetManager && QY.morphTargetManager.isUsingTextureForTargets && QY.morphTargetManager._bind(vY);
          const YY = QY.bakedVertexAnimationManager;
          if (YY && YY.isEnabled) {
            const YY = HY ? lY._drawWrapper : this._drawWrapper;
            QY.bakedVertexAnimationManager?.bind(vY, !!YY._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(QY, vY, lY)
      }
      getActiveTextures() {
        const YY = super.getActiveTextures();
        for (const QY in this._textures) YY.push(this._textures[QY]);
        for (const QY in this._textureArrays) {
          const bY = this._textureArrays[QY];
          for (let QY = 0; QY < bY.length; QY++) YY.push(bY[QY])
        }
        return YY
      }
      hasTexture(YY) {
        if (super.hasTexture(YY)) return !0;
        for (const bY in this._textures)
          if (this._textures[bY] === YY) return !0;
        const QY = YY.getInternalTexture();
        for (const bY in this._internalTextures)
          if (this._internalTextures[bY] === QY) return !0;
        for (const bY in this._textureArrays) {
          const QY = this._textureArrays[bY];
          for (let bY = 0; bY < QY.length; bY++)
            if (QY[bY] === YY) return !0
        }
        return !1
      }
      clone(YY) {
        const QY = VY.e.Clone((() => new KY(YY, this.F_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        QY.name = YY, QY.id = YY, "object" === typeof QY._shaderPath && (QY._shaderPath = {
          ...QY._shaderPath
        }), this._options = {
          ...this._options
        };
        const bY = Object.keys(this._options);
        for (const lY of bY) {
          const YY = this._options[lY];
          Array.isArray(YY) && (this._options[lY] = YY.slice(0))
        }
        this.stencil.copyTo(QY.stencil);
        for (const lY in this._textures) QY.setTexture(lY, this._textures[lY]);
        for (const lY in this._internalTextures) QY.setInternalTexture(lY, this._internalTextures[lY]);
        for (const lY in this._textureArrays) QY.setTextureArray(lY, this._textureArrays[lY]);
        for (const lY in this._externalTextures) QY.setExternalTexture(lY, this._externalTextures[lY]);
        for (const lY in this._ints) QY.setInt(lY, this._ints[lY]);
        for (const lY in this._uints) QY.setUInt(lY, this._uints[lY]);
        for (const lY in this._floats) QY.setFloat(lY, this._floats[lY]);
        for (const lY in this._floatsArrays) QY.setFloats(lY, this._floatsArrays[lY]);
        for (const lY in this._colors3) QY.setColor3(lY, this._colors3[lY]);
        for (const lY in this._colors3Arrays) QY._colors3Arrays[lY] = this._colors3Arrays[lY];
        for (const lY in this._colors4) QY.setColor4(lY, this._colors4[lY]);
        for (const lY in this._colors4Arrays) QY._colors4Arrays[lY] = this._colors4Arrays[lY];
        for (const lY in this._vectors2) QY.setVector2(lY, this._vectors2[lY]);
        for (const lY in this._vectors3) QY.setVector3(lY, this._vectors3[lY]);
        for (const lY in this._vectors4) QY.setVector4(lY, this._vectors4[lY]);
        for (const lY in this._quaternions) QY.setQuaternion(lY, this._quaternions[lY]);
        for (const lY in this._quaternionsArrays) QY._quaternionsArrays[lY] = this._quaternionsArrays[lY];
        for (const lY in this._matrices) QY.setMatrix(lY, this._matrices[lY]);
        for (const lY in this._matrixArrays) QY._matrixArrays[lY] = this._matrixArrays[lY].slice();
        for (const lY in this._matrices3x3) QY.setMatrix3x3(lY, this._matrices3x3[lY]);
        for (const lY in this._matrices2x2) QY.setMatrix2x2(lY, this._matrices2x2[lY]);
        for (const lY in this._vectors2Arrays) QY.setArray2(lY, this._vectors2Arrays[lY]);
        for (const lY in this._vectors3Arrays) QY.setArray3(lY, this._vectors3Arrays[lY]);
        for (const lY in this._vectors4Arrays) QY.setArray4(lY, this._vectors4Arrays[lY]);
        for (const lY in this._uniformBuffers) QY.setUniformBuffer(lY, this._uniformBuffers[lY]);
        for (const lY in this._textureSamplers) QY.setTextureSampler(lY, this._textureSamplers[lY]);
        for (const lY in this._storageBuffers) QY.setStorageBuffer(lY, this._storageBuffers[lY]);
        return QY
      }
      dispose(YY, QY, bY) {
        if (QY) {
          let YY;
          for (YY in this._textures) this._textures[YY].dispose();
          for (YY in this._internalTextures) this._internalTextures[YY].dispose();
          for (YY in this._textureArrays) {
            const QY = this._textureArrays[YY];
            for (let YY = 0; YY < QY.length; YY++) QY[YY].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(YY, QY, bY)
      }
      serialize() {
        const YY = VY.e.Serialize(this);
        let QY;
        for (QY in YY.customType = "BABYLON.ShaderMaterial", YY.uniqueId = this.uniqueId, YY.options = this._options, YY.shaderPath = this._shaderPath, YY.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, YY.stencil = this.stencil.serialize(), YY.textures = {}, this._textures) YY.textures[QY] = this._textures[QY].serialize();
        for (QY in YY.textureArrays = {}, this._textureArrays) {
          YY.textureArrays[QY] = [];
          const bY = this._textureArrays[QY];
          for (let lY = 0; lY < bY.length; lY++) YY.textureArrays[QY].push(bY[lY].serialize())
        }
        for (QY in YY.ints = {}, this._ints) YY.ints[QY] = this._ints[QY];
        for (QY in YY.uints = {}, this._uints) YY.uints[QY] = this._uints[QY];
        for (QY in YY.floats = {}, this._floats) YY.floats[QY] = this._floats[QY];
        for (QY in YY.floatsArrays = {}, this._floatsArrays) YY.floatsArrays[QY] = this._floatsArrays[QY];
        for (QY in YY.colors3 = {}, this._colors3) {
          const bY = this._colors3[QY];
          YY.colors3[QY] = [bY.r, bY.g, bY.b]
        }
        for (QY in YY.colors3Arrays = {}, this._colors3Arrays) YY.colors3Arrays[QY] = this._colors3Arrays[QY];
        for (QY in YY.colors4 = {}, this._colors4) {
          const bY = this._colors4[QY];
          YY.colors4[QY] = [bY.r, bY.g, bY.b, bY.a]
        }
        for (QY in YY.colors4Arrays = {}, this._colors4Arrays) YY.colors4Arrays[QY] = this._colors4Arrays[QY];
        for (QY in YY.vectors2 = {}, this._vectors2) {
          const bY = this._vectors2[QY];
          YY.vectors2[QY] = [bY.x, bY.y]
        }
        for (QY in YY.vectors3 = {}, this._vectors3) {
          const bY = this._vectors3[QY];
          YY.vectors3[QY] = [bY.x, bY.y, bY.z]
        }
        for (QY in YY.vectors4 = {}, this._vectors4) {
          const bY = this._vectors4[QY];
          YY.vectors4[QY] = [bY.x, bY.y, bY.z, bY.w]
        }
        for (QY in YY.quaternions = {}, this._quaternions) YY.quaternions[QY] = this._quaternions[QY].nbY();
        for (QY in YY.matrices = {}, this._matrices) YY.matrices[QY] = this._matrices[QY].nbY();
        for (QY in YY.matrixArray = {}, this._matrixArrays) YY.matrixArray[QY] = this._matrixArrays[QY];
        for (QY in YY.matrices3x3 = {}, this._matrices3x3) YY.matrices3x3[QY] = this._matrices3x3[QY];
        for (QY in YY.matrices2x2 = {}, this._matrices2x2) YY.matrices2x2[QY] = this._matrices2x2[QY];
        for (QY in YY.vectors2Arrays = {}, this._vectors2Arrays) YY.vectors2Arrays[QY] = this._vectors2Arrays[QY];
        for (QY in YY.vectors3Arrays = {}, this._vectors3Arrays) YY.vectors3Arrays[QY] = this._vectors3Arrays[QY];
        for (QY in YY.vectors4Arrays = {}, this._vectors4Arrays) YY.vectors4Arrays[QY] = this._vectors4Arrays[QY];
        for (QY in YY.quaternionsArrays = {}, this._quaternionsArrays) YY.quaternionsArrays[QY] = this._quaternionsArrays[QY];
        return YY
      }
    }
    KY.SnippetUrl = "https://snippet.babylonjs.com";
    var eY, DY, GY = bY(42479);
    class AY extends vY.d {
      _isShaderMaterial(YY) {
        return !!YY && "ShaderMaterial" === YY.getClassName()
      }
      constructor(YY) {
        let QY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          vY = arguments.length > 5 ? arguments[5] : void 0,
          qY = arguments.length > 6 ? arguments[6] : void 0,
          BY = arguments.length > 7 ? arguments[7] : void 0;
        super(YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, QY, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = vY, this.useVertexAlpha = qY, this.color = new lY.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, QY && (this.color = QY.color.clone(), this.alpha = QY.alpha, this.useVertexColor = QY.useVertexColor, this.useVertexAlpha = QY.useVertexAlpha), this.intersectionThreshold = .1;
        const VY = {
          attributes: [HY.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? VY.defines.push("#define VERTEXALPHA") : VY.needAlphaBlending = !1, this.useVertexColor ? (VY.defines.push("#define VERTEXCOLOR"), VY.attributes.push(HY.l.ColorKind)) : (VY.uniforms.push("color"), this._color4 = new lY.f), BY) this.material = BY;
        else {
          this.F_().GK().isWebGPU && !AY.ForceGLSL && (this._shaderLanguage = 1), VY.shaderLanguage = this._shaderLanguage, VY.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([bY.e(385).then((() => bY(55727))), bY.e(388).then((() => bY(55736)))]) : await Promise.all([bY.e(375).then((() => bY(55739))), bY.e(378).then((() => bY(55747)))])
          };
          const YY = new KY("colorShader", this.F_(), "color", VY, !1);
          YY.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(YY)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(YY) {
        const QY = this.material;
        if (QY === YY) return;
        const bY = QY && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(YY), bY && QY?.dispose()
      }
      _setInternalMaterial(YY) {
        this._setMaterial(YY), this.material && (this.material.fillMode = BY.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(YY) {}
      _bind(YY, QY) {
        if (!this._geometry) return this;
        const bY = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(QY, bY) : this._geometry._bind(QY, bY, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: YY,
            g: QY,
            b: bY
          } = this.color;
          this._color4.set(YY, QY, bY, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(YY, QY, bY) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const lY = this.F_().GK();
        return this._unIndexed ? lY.drawArraysType(BY.e.LineListDrawMode, YY.verticesStart, YY.verticesCount, bY) : lY.drawElementsType(BY.e.LineListDrawMode, YY.indexStart, YY.indexCount, bY), this
      }
      dispose(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || QY) && this.material?.dispose(!1, !1, !0), super.dispose(YY)
      }
      clone(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        if (QY && void 0 === QY._addToSceneRootNodes) {
          const bY = QY;
          return bY.source = this, new AY(YY, this.F_(), bY.parent, bY.source, bY.doNotCloneChildren)
        }
        return new AY(YY, this.F_(), QY, this, bY)
      }
      createInstance(YY) {
        const QY = new LY(YY, this);
        if (this.GHY) {
          QY.GHY = {};
          for (const YY in this.GHY) QY.GHY[YY] = this.GHY[YY]
        }
        return QY
      }
      serialize(YY) {
        super.serialize(YY), YY.color = this.color.nbY(), YY.alpha = this.alpha
      }
      static Parse(YY, QY) {
        const bY = new AY(YY.name, QY);
        return bY.color = lY.d.FromArray(YY.color), bY.alpha = YY.alpha, bY
      }
    }
    AY.ForceGLSL = !1;
    class LY extends qY.d {
      constructor(YY, QY) {
        super(YY, QY), this.intersectionThreshold = QY.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let mY = !1;

    function PY() {
      mY || (mY = !0, vY.d._LinesMeshParser = (YY, QY) => AY.Parse(YY, QY))
    }(eY = AY.prototype).enableEdgesRendering ?? (eY.enableEdgesRendering = (0, GY.e)("LinesMesh", "enableEdgesRendering")), (DY = LY.prototype).enableEdgesRendering ?? (DY.enableEdgesRendering = (0, GY.e)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);