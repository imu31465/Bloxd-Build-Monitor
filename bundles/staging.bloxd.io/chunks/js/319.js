export const id = 319;
export const ids = [319];
export const modules = {
  43655: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => DF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(43663),
      iF = IF(43700),
      bF = IF(43628),
      oF = IF(43558);
    let rF = (() => {
      var FF;
      let cF, IF, uF, iF, rF, GF, kF, QF, YF, zF, BF, JF = [],
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        eF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [];
      return FF = class {
        constructor() {
          this.keysUp = (0, KF.h)(this, JF, [38]), this.keysUpward = ((0, KF.h)(this, SF), (0, KF.h)(this, VF, [33])), this.keysDown = ((0, KF.h)(this, tF), (0, KF.h)(this, RF, [40])), this.keysDownward = ((0, KF.h)(this, pF), (0, KF.h)(this, fF, [34])), this.keysLeft = ((0, KF.h)(this, MF), (0, KF.h)(this, eF, [37])), this.keysRight = ((0, KF.h)(this, DF), (0, KF.h)(this, LF, [39])), this.rotationSpeed = ((0, KF.h)(this, CF), (0, KF.h)(this, xF, .5)), this.keysRotateLeft = ((0, KF.h)(this, aF), (0, KF.h)(this, qF, [])), this.keysRotateRight = ((0, KF.h)(this, PF), (0, KF.h)(this, TF, [])), this.keysRotateUp = ((0, KF.h)(this, dF), (0, KF.h)(this, XF, [])), this.keysRotateDown = ((0, KF.h)(this, yF), (0, KF.h)(this, lF, [])), this._keys = ((0, KF.h)(this, HF), new Array)
        }
        attachControl(FF) {
          FF = oF.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.vN(), this._engine = this._scene.gY(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((cF => {
            const IF = cF.event;
            if (!IF.metaKey)
              if (cF.type === bF.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysUpward.indexOf(IF.keyCode) || -1 !== this.keysDownward.indexOf(IF.keyCode) || -1 !== this.keysRotateLeft.indexOf(IF.keyCode) || -1 !== this.keysRotateRight.indexOf(IF.keyCode) || -1 !== this.keysRotateUp.indexOf(IF.keyCode) || -1 !== this.keysRotateDown.indexOf(IF.keyCode)) {
                  -1 === this._keys.indexOf(IF.keyCode) && this._keys.push(IF.keyCode), FF || IF.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysUpward.indexOf(IF.keyCode) || -1 !== this.keysDownward.indexOf(IF.keyCode) || -1 !== this.keysRotateLeft.indexOf(IF.keyCode) || -1 !== this.keysRotateRight.indexOf(IF.keyCode) || -1 !== this.keysRotateUp.indexOf(IF.keyCode) || -1 !== this.keysRotateDown.indexOf(IF.keyCode)) {
              const cF = this._keys.indexOf(IF.keyCode);
              cF >= 0 && this._keys.splice(cF, 1), FF || IF.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const FF = this.camera,
              cF = FF.movement.input,
              IF = cF.getEntry("keyboard", "translate"),
              KF = cF.getEntry("keyboard", "rotate"),
              sF = KF?.sensitivity ?? 1,
              uF = FF._localDirection.gIF(0, 0, 0);
            for (let AF = 0; AF < this._keys.length; AF++) {
              const cF = this._keys[AF]; - 1 !== this.keysLeft.indexOf(cF) ? uF.x -= 1 : -1 !== this.keysUp.indexOf(cF) ? uF.z += 1 : -1 !== this.keysRight.indexOf(cF) ? uF.x += 1 : -1 !== this.keysDown.indexOf(cF) ? uF.z -= 1 : -1 !== this.keysUpward.indexOf(cF) ? uF.y += 1 : -1 !== this.keysDownward.indexOf(cF) ? uF.y -= 1 : -1 !== this.keysRotateLeft.indexOf(cF) ? KF && (FF.cameraRotation.y -= this._getLocalRotation() * sF) : -1 !== this.keysRotateRight.indexOf(cF) ? KF && (FF.cameraRotation.y += this._getLocalRotation() * sF) : -1 !== this.keysRotateUp.indexOf(cF) ? KF && (FF.cameraRotation.x -= this._getLocalRotation() * sF) : -1 !== this.keysRotateDown.indexOf(cF) && KF && (FF.cameraRotation.x += this._getLocalRotation() * sF)
            }
            if (IF && (0 !== uF.x || 0 !== uF.y || 0 !== uF.z)) {
              const cF = FF._computeLocalCameraSpeed() * (IF.sensitivity ?? 1);
              uF.normalize().scaleInPlace(cF), FF.vN().useRightHandedSystem && (uF.z *= -1), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), AF.o.TransformNormalToRef(uF, FF._cameraTransformMatrix, FF._transformedDirection), FF.cameraDirection.addInPlace(FF._transformedDirection)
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
          const FF = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * FF
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], BF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUp" in FF,
            get: FF => FF.keysUp,
            set: (FF, cF) => {
              FF.keysUp = cF
            }
          },
          metadata: AF
        }, JF, SF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUpward" in FF,
            get: FF => FF.keysUpward,
            set: (FF, cF) => {
              FF.keysUpward = cF
            }
          },
          metadata: AF
        }, VF, tF), (0, KF.f)(null, null, uF, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDown" in FF,
            get: FF => FF.keysDown,
            set: (FF, cF) => {
              FF.keysDown = cF
            }
          },
          metadata: AF
        }, RF, pF), (0, KF.f)(null, null, iF, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDownward" in FF,
            get: FF => FF.keysDownward,
            set: (FF, cF) => {
              FF.keysDownward = cF
            }
          },
          metadata: AF
        }, fF, MF), (0, KF.f)(null, null, rF, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysLeft" in FF,
            get: FF => FF.keysLeft,
            set: (FF, cF) => {
              FF.keysLeft = cF
            }
          },
          metadata: AF
        }, eF, DF), (0, KF.f)(null, null, GF, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRight" in FF,
            get: FF => FF.keysRight,
            set: (FF, cF) => {
              FF.keysRight = cF
            }
          },
          metadata: AF
        }, LF, CF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: FF => "rotationSpeed" in FF,
            get: FF => FF.rotationSpeed,
            set: (FF, cF) => {
              FF.rotationSpeed = cF
            }
          },
          metadata: AF
        }, xF, aF), (0, KF.f)(null, null, QF, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateLeft" in FF,
            get: FF => FF.keysRotateLeft,
            set: (FF, cF) => {
              FF.keysRotateLeft = cF
            }
          },
          metadata: AF
        }, qF, PF), (0, KF.f)(null, null, YF, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateRight" in FF,
            get: FF => FF.keysRotateRight,
            set: (FF, cF) => {
              FF.keysRotateRight = cF
            }
          },
          metadata: AF
        }, TF, dF), (0, KF.f)(null, null, zF, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateUp" in FF,
            get: FF => FF.keysRotateUp,
            set: (FF, cF) => {
              FF.keysRotateUp = cF
            }
          },
          metadata: AF
        }, XF, yF), (0, KF.f)(null, null, BF, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateDown" in FF,
            get: FF => FF.keysRotateDown,
            set: (FF, cF) => {
              FF.keysRotateDown = cF
            }
          },
          metadata: AF
        }, lF, HF), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF
    })();
    iF.d.FreeCameraKeyboardMoveInput = rF;
    var GF = IF(40097),
      kF = IF(43623);
    let QF = (() => {
      var FF;
      let cF, IF, AF = [],
        uF = [],
        iF = [],
        bF = [];
      return FF = class {
        _applyPointerRotation(FF, cF) {
          this._pointerConditions.button = this._currentActiveButton;
          const IF = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!IF || "rotate" !== IF.interaction) return;
          const KF = IF.JFF ?? IF.sensitivity ?? 1 / this.angularSensibility,
            sF = IF.SFF ?? IF.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += FF * KF, this.camera.cameraRotation.x += cF * sF
        }
        constructor() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = FF, this.buttons = (0, KF.h)(this, AF, [0, 1, 2]), this.angularSensibility = ((0, KF.h)(this, uF), (0, KF.h)(this, iF, 2e3)), this._pointerInput = (0, KF.h)(this, bF), this._previousPosition = null, this.onPointerMovedObservable = new GF.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(FF) {
          FF = oF.l.BackCompatCameraNoPreventDefault(arguments);
          const cF = this.camera.gY(),
            IF = cF.getInputElement();
          this._pointerInput || (this._pointerInput = KF => {
            const sF = KF.event,
              AF = "touch" === sF.pointerType;
            if (!this.touchEnabled && AF) return;
            if (KF.type !== kF.d.POINTERMOVE && -1 === this.buttons.indexOf(sF.button)) return;
            const uF = sF.target;
            if (KF.type === kF.d.POINTERDOWN) {
              if (AF && -1 !== this._activePointerId || !AF && -1 !== this._currentActiveButton) return;
              this._activePointerId = sF.pointerId;
              try {
                uF?.setPointerCapture(sF.pointerId)
              } catch (iF) {} - 1 === this._currentActiveButton && (this._currentActiveButton = sF.button), this._previousPosition = {
                x: sF.clientX,
                y: sF.clientY
              }, FF || (sF.preventDefault(), IF && IF.focus()), cF.isPointerLock && this._onMouseMove && this._onMouseMove(KF.event)
            } else if (KF.type === kF.d.POINTERUP) {
              if (AF && this._activePointerId !== sF.pointerId || !AF && this._currentActiveButton !== sF.button) return;
              try {
                uF?.releasePointerCapture(sF.pointerId)
              } catch (iF) {}
              this._currentActiveButton = -1, this._previousPosition = null, FF || sF.preventDefault(), this._activePointerId = -1
            } else if (KF.type === kF.d.POINTERMOVE && (this._activePointerId === sF.pointerId || !AF))
              if (cF.isPointerLock && this._onMouseMove) this._onMouseMove(KF.event);
              else if (this._previousPosition) {
              const cF = this.camera._calculateHandednessMultiplier(),
                IF = (sF.clientX - this._previousPosition.x) * cF,
                KF = (sF.clientY - this._previousPosition.y) * cF;
              this._allowCameraRotation && this._applyPointerRotation(IF, KF), this.onPointerMovedObservable.notifyObservers({
                offsetX: IF,
                offsetY: KF
              }), this._previousPosition = {
                x: sF.clientX,
                y: sF.clientY
              }, FF || sF.preventDefault()
            }
          }), this._onMouseMove = IF => {
            if (!cF.isPointerLock) return;
            const KF = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(IF.movementX * KF, IF.movementY * KF), this._previousPosition = null, FF || IF.preventDefault()
          }, this._observer = this.camera.vN()._inputManager._addCameraPointerObserver(this._pointerInput, kF.d.POINTERDOWN | kF.d.POINTERUP | kF.d.POINTERMOVE), IF && (this._contextMenuBind = FF => this.onContextMenu(FF), IF.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(FF) {
          FF.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.vN()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const FF = this.camera.gY().getInputElement();
              FF && FF.removeEventListener("contextmenu", this._contextMenuBind)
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
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: FF => "buttons" in FF,
            get: FF => FF.buttons,
            set: (FF, cF) => {
              FF.buttons = cF
            }
          },
          metadata: oF
        }, AF, uF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "angularSensibility" in FF,
            get: FF => FF.angularSensibility,
            set: (FF, cF) => {
              FF.angularSensibility = cF
            }
          },
          metadata: oF
        }, iF, bF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })(), FF
    })();
    iF.d.FreeCameraMouseInput = QF;
    var YF = IF(43637);
    let zF = (() => {
      var FF;
      let cF, IF, AF, uF = [],
        iF = [],
        bF = [],
        rF = [],
        QF = [],
        zF = [];
      return FF = class {
        constructor() {
          this.wheelPrecisionX = (0, KF.h)(this, uF, 3), this.wheelPrecisionY = ((0, KF.h)(this, iF), (0, KF.h)(this, bF, 3)), this.wheelPrecisionZ = ((0, KF.h)(this, rF), (0, KF.h)(this, QF, 3)), this.onChangedObservable = ((0, KF.h)(this, zF), new GF.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(FF) {
          FF = oF.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = cF => {
            if (cF.type !== kF.d.POINTERWHEEL) return;
            const IF = cF.event,
              KF = IF.deltaMode === YF.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * KF * IF.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * KF * IF.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * KF * IF.deltaZ / this._normalize, IF.preventDefault && (FF || IF.preventDefault())
          }, this._observer = this.camera.vN()._inputManager._addCameraPointerObserver(this._wheel, kF.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.vN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionX" in FF,
            get: FF => FF.wheelPrecisionX,
            set: (FF, cF) => {
              FF.wheelPrecisionX = cF
            }
          },
          metadata: oF
        }, uF, iF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionY" in FF,
            get: FF => FF.wheelPrecisionY,
            set: (FF, cF) => {
              FF.wheelPrecisionY = cF
            }
          },
          metadata: oF
        }, bF, rF), (0, KF.f)(null, null, AF, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionZ" in FF,
            get: FF => FF.wheelPrecisionZ,
            set: (FF, cF) => {
              FF.wheelPrecisionZ = cF
            }
          },
          metadata: oF
        }, QF, zF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })(), FF
    })();
    var BF;
    ! function(FF) {
      FF[FF.MoveRelative = 0] = "MoveRelative", FF[FF.RotateRelative = 1] = "RotateRelative", FF[FF.MoveScene = 2] = "MoveScene"
    }(BF || (BF = {}));
    let JF = (() => {
      var FF;
      let cF, IF, uF, iF, bF, oF, rF, GF, kF, QF = zF,
        YF = [];
      return FF = class extends QF {
        constructor() {
          super(...arguments), this.camera = (0, KF.h)(this, YF), this._moveRelative = AF.o.Zero(), this._rotateRelative = AF.o.Zero(), this._moveScene = AF.o.Zero(), this._wheelXAction = BF.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = BF.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(FF) {
          null === FF && this._wheelXAction !== BF.MoveRelative || (this._wheelXAction = BF.MoveRelative, this._wheelXActionCoordinate = FF)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== BF.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(FF) {
          null === FF && this._wheelYAction !== BF.MoveRelative || (this._wheelYAction = BF.MoveRelative, this._wheelYActionCoordinate = FF)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== BF.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(FF) {
          null === FF && this._wheelZAction !== BF.MoveRelative || (this._wheelZAction = BF.MoveRelative, this._wheelZActionCoordinate = FF)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== BF.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(FF) {
          null === FF && this._wheelXAction !== BF.RotateRelative || (this._wheelXAction = BF.RotateRelative, this._wheelXActionCoordinate = FF)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== BF.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(FF) {
          null === FF && this._wheelYAction !== BF.RotateRelative || (this._wheelYAction = BF.RotateRelative, this._wheelYActionCoordinate = FF)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== BF.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(FF) {
          null === FF && this._wheelZAction !== BF.RotateRelative || (this._wheelZAction = BF.RotateRelative, this._wheelZActionCoordinate = FF)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== BF.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(FF) {
          null === FF && this._wheelXAction !== BF.MoveScene || (this._wheelXAction = BF.MoveScene, this._wheelXActionCoordinate = FF)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== BF.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(FF) {
          null === FF && this._wheelYAction !== BF.MoveScene || (this._wheelYAction = BF.MoveScene, this._wheelYActionCoordinate = FF)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== BF.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(FF) {
          null === FF && this._wheelZAction !== BF.MoveScene || (this._wheelZAction = BF.MoveScene, this._wheelZActionCoordinate = FF)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== BF.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.RIF(0), this._rotateRelative.RIF(0), this._moveScene.RIF(0), this._updateCamera(), this.camera.vN().useRightHandedSystem && (this._moveRelative.z *= -1);
          const FF = AF.e.Zero();
          this.camera.getViewMatrix().invertToRef(FF);
          const cF = AF.o.Zero();
          AF.o.TransformNormalToRef(this._moveRelative, FF, cF), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(cF), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(FF, cF, IF) {
          if (0 === FF) return;
          if (null === cF || null === IF) return;
          let KF = null;
          switch (cF) {
            case BF.MoveRelative:
              KF = this._moveRelative;
              break;
            case BF.RotateRelative:
              KF = this._rotateRelative;
              break;
            case BF.MoveScene:
              KF = this._moveScene
          }
          switch (IF) {
            case 0:
              KF.set(FF, 0, 0);
              break;
            case 1:
              KF.set(0, FF, 0);
              break;
            case 2:
              KF.set(0, 0, FF)
          }
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(QF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], (0, KF.f)(FF, null, cF, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXMoveRelative" in FF,
            set: (FF, cF) => {
              FF.wheelXMoveRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, IF, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYMoveRelative" in FF,
            set: (FF, cF) => {
              FF.wheelYMoveRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, uF, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZMoveRelative" in FF,
            set: (FF, cF) => {
              FF.wheelZMoveRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, iF, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXRotateRelative" in FF,
            set: (FF, cF) => {
              FF.wheelXRotateRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, bF, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYRotateRelative" in FF,
            set: (FF, cF) => {
              FF.wheelYRotateRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, oF, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZRotateRelative" in FF,
            set: (FF, cF) => {
              FF.wheelZRotateRelative = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, rF, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXMoveScene" in FF,
            set: (FF, cF) => {
              FF.wheelXMoveScene = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, GF, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYMoveScene" in FF,
            set: (FF, cF) => {
              FF.wheelYMoveScene = cF
            }
          },
          metadata: AF
        }, null, YF), (0, KF.f)(FF, null, kF, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZMoveScene" in FF,
            set: (FF, cF) => {
              FF.wheelZMoveScene = cF
            }
          },
          metadata: AF
        }, null, YF), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF
    })();
    iF.d.FreeCameraMouseWheelInput = JF;
    let SF = (() => {
      var FF;
      let cF, IF, uF = [],
        iF = [],
        bF = [],
        rF = [];
      return FF = class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = FF, this.touchAngularSensibility = (0, KF.h)(this, uF, 2e5), this.touchMoveSensibility = ((0, KF.h)(this, iF), (0, KF.h)(this, bF, 250)), this.singleFingerRotate = ((0, KF.h)(this, rF), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = oF.l.IsSafari()
        }
        attachControl(FF) {
          FF = oF.l.BackCompatCameraNoPreventDefault(arguments);
          let cF = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = IF => {
              const KF = IF.event,
                sF = "mouse" === KF.pointerType || this._isSafari && "undefined" === typeof KF.pointerType;
              if (this.allowMouse || !sF)
                if (IF.type === kF.d.POINTERDOWN) {
                  if (FF || KF.preventDefault(), this._pointerPressed.push(KF.pointerId), 1 !== this._pointerPressed.length) return;
                  cF = {
                    x: KF.clientX,
                    y: KF.clientY
                  }
                } else if (IF.type === kF.d.POINTERUP) {
                FF || KF.preventDefault();
                const IF = this._pointerPressed.indexOf(KF.pointerId);
                if (-1 === IF) return;
                if (this._pointerPressed.splice(IF, 1), 0 != IF) return;
                cF = null, this._offsetX = null, this._offsetY = null
              } else if (IF.type === kF.d.POINTERMOVE) {
                if (FF || KF.preventDefault(), !cF) return;
                if (0 != this._pointerPressed.indexOf(KF.pointerId)) return;
                this._offsetX = KF.clientX - cF.x, this._offsetY = -(KF.clientY - cF.y)
              }
            }), this._observer = this.camera.vN()._inputManager._addCameraPointerObserver(this._pointerInput, kF.d.POINTERDOWN | kF.d.POINTERUP | kF.d.POINTERMOVE), this._onLostFocus) {
            const FF = this.camera.gY().getInputElement();
            FF && FF.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.vN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const FF = this.camera.gY().getInputElement();
              FF && FF.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const FF = this.camera,
            cF = FF.movement.input,
            IF = cF.getEntry("touch", "rotate"),
            KF = cF.getEntry("touch", "translate"),
            sF = FF._calculateHandednessMultiplier(),
            uF = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (IF) {
            const cF = IF.sensitivity ?? 1 / this.touchAngularSensibility;
            FF.cameraRotation.y = this._offsetX * sF * cF, uF && (FF.cameraRotation.x = -this._offsetY * sF * cF)
          }
          if (!uF && KF) {
            const cF = FF._computeLocalCameraSpeed(),
              IF = KF.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              sF = AF.l.vY[0];
            sF.gIF(0, 0, cF * this._offsetY * IF), AF.e.RotationYawPitchRollToRef(FF.rotation.y, FF.rotation.x, 0, FF._cameraRotationMatrix), AF.o.TransformCoordinatesToRef(sF, FF._cameraRotationMatrix, sF), FF.cameraDirection.addInPlace(sF)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "touchAngularSensibility" in FF,
            get: FF => FF.touchAngularSensibility,
            set: (FF, cF) => {
              FF.touchAngularSensibility = cF
            }
          },
          metadata: AF
        }, uF, iF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "touchMoveSensibility" in FF,
            get: FF => FF.touchMoveSensibility,
            set: (FF, cF) => {
              FF.touchMoveSensibility = cF
            }
          },
          metadata: AF
        }, bF, rF), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF
    })();
    iF.d.FreeCameraTouchInput = SF;
    var VF, tF, RF, pF = IF(43351);
    class fF extends iF.f {
      constructor(FF) {
        super(FF), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new rF), this
      }
      addMouse() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new QF(FF), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new JF, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new SF), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(VF = fF.prototype).addDeviceOrientation ?? (VF.addDeviceOrientation = (0, pF.h)("FreeCameraInputsManager", "addDeviceOrientation")), (tF = fF.prototype).addVirtualJoystick ?? (tF.addVirtualJoystick = (0, pF.h)("FreeCameraInputsManager", "addVirtualJoystick")), (RF = fF.prototype).addGamepad ?? (RF.addGamepad = (0, pF.h)("FreeCameraInputsManager", "addGamepad"));
    var MF = IF(43364),
      eF = IF(40111);
    let DF = (() => {
        var FF;
        let cF, IF, iF, bF, rF = uF.e,
          GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [],
          JF = [],
          SF = [];
        return FF = class extends rF {
          get angularSensibility() {
            const FF = this.inputs.attached.mouse;
            return FF ? FF.angularSensibility : 0
          }
          set angularSensibility(FF) {
            const cF = this.inputs.attached.mouse;
            cF && (cF.angularSensibility = FF)
          }
          get keysUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUp : []
          }
          set keysUp(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysUp = FF)
          }
          get keysUpward() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUpward : []
          }
          set keysUpward(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysUpward = FF)
          }
          get keysDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDown : []
          }
          set keysDown(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysDown = FF)
          }
          get keysDownward() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDownward : []
          }
          set keysDownward(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysDownward = FF)
          }
          get keysLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysLeft : []
          }
          set keysLeft(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysLeft = FF)
          }
          get keysRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRight : []
          }
          set keysRight(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRight = FF)
          }
          get keysRotateLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateLeft : []
          }
          set keysRotateLeft(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRotateLeft = FF)
          }
          get keysRotateRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateRight : []
          }
          set keysRotateRight(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRotateRight = FF)
          }
          get keysRotateUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateUp : []
          }
          set keysRotateUp(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRotateUp = FF)
          }
          get keysRotateDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateDown : []
          }
          set keysRotateDown(FF) {
            const cF = this.inputs.attached.keyboard;
            cF && (cF.keysRotateDown = FF)
          }
          constructor(FF, cF, IF) {
            var sF;
            super(FF, cF, IF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), sF = this, this.ellipsoid = (0, KF.h)(this, GF, new AF.o(.5, 1, .5)), this.ellipsoidOffset = ((0, KF.h)(this, kF), (0, KF.h)(this, QF, new AF.o(0, 0, 0))), this.checkCollisions = ((0, KF.h)(this, YF), (0, KF.h)(this, zF, !1)), this.applyGravity = ((0, KF.h)(this, BF), (0, KF.h)(this, JF, !1)), this.inputs = (0, KF.h)(this, SF), this._needMoveForGravity = !1, this._oldPosition = AF.o.Zero(), this._diffPosition = AF.o.Zero(), this._newPosition = AF.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(FF, cF) {
              let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              sF._newPosition.vy(cF), sF._newPosition.subtractToRef(sF._oldPosition, sF._diffPosition), sF._diffPosition.length() > MF.e.CollisionsEpsilon && (sF.position.addToRef(sF._diffPosition, sF._deferredPositionUpdate), sF._deferOnly ? sF._deferredUpdated = !0 : sF.position.vy(sF._deferredPositionUpdate), sF.vk && IF && sF.vk(IF))
            }, this.inputs = new fF(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(FF, cF) {
            cF = oF.l.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(cF)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new AF.o(0, 0, 0), this.cameraRotation = new AF.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(FF) {
            this._collisionMask = isNaN(FF) ? -1 : FF
          }
          _collideWithWorld(FF) {
            let cF;
            cF = this.parent ? AF.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, cF.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const IF = this.vN().collisionCoordinator;
            this._collider || (this._collider = IF.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let KF = FF;
            this.applyGravity && (KF = FF.add(this.vN().gravity)), IF.getNewPosition(this._oldPosition, KF, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = AF.o.Zero(), this._transformedDirection = AF.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(FF) {
            this._needMoveForGravity = FF
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.vN().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(rF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.I)()], IF = [(0, sF.I)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: FF => "ellipsoid" in FF,
              get: FF => FF.ellipsoid,
              set: (FF, cF) => {
                FF.ellipsoid = cF
              }
            },
            metadata: AF
          }, GF, kF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "ellipsoidOffset" in FF,
              get: FF => FF.ellipsoidOffset,
              set: (FF, cF) => {
                FF.ellipsoidOffset = cF
              }
            },
            metadata: AF
          }, QF, YF), (0, KF.f)(null, null, iF, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: FF => "checkCollisions" in FF,
              get: FF => FF.checkCollisions,
              set: (FF, cF) => {
                FF.checkCollisions = cF
              }
            },
            metadata: AF
          }, zF, BF), (0, KF.f)(null, null, bF, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyGravity" in FF,
              get: FF => FF.applyGravity,
              set: (FF, cF) => {
                FF.applyGravity = cF
              }
            },
            metadata: AF
          }, JF, SF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      LF = !1;
    LF || (LF = !0, (0, eF.i)("BABYLON.FreeCamera", DF))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);