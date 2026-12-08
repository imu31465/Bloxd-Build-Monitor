export const id = 328;
export const ids = [328];
export const modules = {
  44754: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => YP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(44758),
      GP = RP(44792),
      lP = RP(44731),
      wP = RP(44651);
    let IP = (() => {
      var PP;
      let JP, RP, SP, GP, IP, gP, jP, vP, yP, zP, pP, xP = [],
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        aP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [];
      return PP = class {
        constructor() {
          this.keysUp = (0, AP.l)(this, xP, [38]), this.keysUpward = ((0, AP.l)(this, LP), (0, AP.l)(this, HP, [33])), this.keysDown = ((0, AP.l)(this, ZP), (0, AP.l)(this, nP, [40])), this.keysDownward = ((0, AP.l)(this, DP), (0, AP.l)(this, TP, [34])), this.keysLeft = ((0, AP.l)(this, hP), (0, AP.l)(this, aP, [37])), this.keysRight = ((0, AP.l)(this, YP), (0, AP.l)(this, iP, [39])), this.rotationSpeed = ((0, AP.l)(this, WP), (0, AP.l)(this, mP, .5)), this.keysRotateLeft = ((0, AP.l)(this, OP), (0, AP.l)(this, rP, [])), this.keysRotateRight = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, [])), this.keysRotateUp = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, [])), this.keysRotateDown = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, [])), this._keys = ((0, AP.l)(this, qP), new Array)
        }
        attachControl(PP) {
          PP = wP.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YM(), this._engine = this._scene.Ky(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JP => {
            const RP = JP.event;
            if (!RP.metaKey)
              if (JP.type === lP.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysUpward.indexOf(RP.keyCode) || -1 !== this.keysDownward.indexOf(RP.keyCode) || -1 !== this.keysRotateLeft.indexOf(RP.keyCode) || -1 !== this.keysRotateRight.indexOf(RP.keyCode) || -1 !== this.keysRotateUp.indexOf(RP.keyCode) || -1 !== this.keysRotateDown.indexOf(RP.keyCode)) {
                  -1 === this._keys.indexOf(RP.keyCode) && this._keys.push(RP.keyCode), PP || RP.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysUpward.indexOf(RP.keyCode) || -1 !== this.keysDownward.indexOf(RP.keyCode) || -1 !== this.keysRotateLeft.indexOf(RP.keyCode) || -1 !== this.keysRotateRight.indexOf(RP.keyCode) || -1 !== this.keysRotateUp.indexOf(RP.keyCode) || -1 !== this.keysRotateDown.indexOf(RP.keyCode)) {
              const JP = this._keys.indexOf(RP.keyCode);
              JP >= 0 && this._keys.splice(JP, 1), PP || RP.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const PP = this.camera,
              JP = PP.movement.input,
              RP = JP.getEntry("keyboard", "translate"),
              AP = JP.getEntry("keyboard", "rotate"),
              fP = AP?.sensitivity ?? 1,
              SP = PP._localDirection.nAP(0, 0, 0);
            for (let sP = 0; sP < this._keys.length; sP++) {
              const JP = this._keys[sP]; - 1 !== this.keysLeft.indexOf(JP) ? SP.x -= 1 : -1 !== this.keysUp.indexOf(JP) ? SP.z += 1 : -1 !== this.keysRight.indexOf(JP) ? SP.x += 1 : -1 !== this.keysDown.indexOf(JP) ? SP.z -= 1 : -1 !== this.keysUpward.indexOf(JP) ? SP.y += 1 : -1 !== this.keysDownward.indexOf(JP) ? SP.y -= 1 : -1 !== this.keysRotateLeft.indexOf(JP) ? AP && (PP.cameraRotation.y -= this._getLocalRotation() * fP) : -1 !== this.keysRotateRight.indexOf(JP) ? AP && (PP.cameraRotation.y += this._getLocalRotation() * fP) : -1 !== this.keysRotateUp.indexOf(JP) ? AP && (PP.cameraRotation.x -= this._getLocalRotation() * fP) : -1 !== this.keysRotateDown.indexOf(JP) && AP && (PP.cameraRotation.x += this._getLocalRotation() * fP)
            }
            if (RP && (0 !== SP.x || 0 !== SP.y || 0 !== SP.z)) {
              const JP = PP._computeLocalCameraSpeed() * (RP.sensitivity ?? 1);
              SP.normalize().scaleInPlace(JP), PP.YM().useRightHandedSystem && (SP.z *= -1), PP.getViewMatrix().invertToRef(PP._cameraTransformMatrix), sP.s.TransformNormalToRef(SP, PP._cameraTransformMatrix, PP._transformedDirection), PP.cameraDirection.addInPlace(PP._transformedDirection)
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
          const PP = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * PP
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], SP = [(0, fP.F)()], GP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], pP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysUp" in PP,
            get: PP => PP.keysUp,
            set: (PP, JP) => {
              PP.keysUp = JP
            }
          },
          metadata: sP
        }, xP, LP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysUpward" in PP,
            get: PP => PP.keysUpward,
            set: (PP, JP) => {
              PP.keysUpward = JP
            }
          },
          metadata: sP
        }, HP, ZP), (0, AP.j)(null, null, SP, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysDown" in PP,
            get: PP => PP.keysDown,
            set: (PP, JP) => {
              PP.keysDown = JP
            }
          },
          metadata: sP
        }, nP, DP), (0, AP.j)(null, null, GP, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysDownward" in PP,
            get: PP => PP.keysDownward,
            set: (PP, JP) => {
              PP.keysDownward = JP
            }
          },
          metadata: sP
        }, TP, hP), (0, AP.j)(null, null, IP, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysLeft" in PP,
            get: PP => PP.keysLeft,
            set: (PP, JP) => {
              PP.keysLeft = JP
            }
          },
          metadata: sP
        }, aP, YP), (0, AP.j)(null, null, gP, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRight" in PP,
            get: PP => PP.keysRight,
            set: (PP, JP) => {
              PP.keysRight = JP
            }
          },
          metadata: sP
        }, iP, WP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: PP => "rotationSpeed" in PP,
            get: PP => PP.rotationSpeed,
            set: (PP, JP) => {
              PP.rotationSpeed = JP
            }
          },
          metadata: sP
        }, mP, OP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRotateLeft" in PP,
            get: PP => PP.keysRotateLeft,
            set: (PP, JP) => {
              PP.keysRotateLeft = JP
            }
          },
          metadata: sP
        }, rP, XP), (0, AP.j)(null, null, yP, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRotateRight" in PP,
            get: PP => PP.keysRotateRight,
            set: (PP, JP) => {
              PP.keysRotateRight = JP
            }
          },
          metadata: sP
        }, oP, NP), (0, AP.j)(null, null, zP, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRotateUp" in PP,
            get: PP => PP.keysRotateUp,
            set: (PP, JP) => {
              PP.keysRotateUp = JP
            }
          },
          metadata: sP
        }, cP, FP), (0, AP.j)(null, null, pP, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: PP => "keysRotateDown" in PP,
            get: PP => PP.keysRotateDown,
            set: (PP, JP) => {
              PP.keysRotateDown = JP
            }
          },
          metadata: sP
        }, kP, qP), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP
    })();
    GP.c.FreeCameraKeyboardMoveInput = IP;
    var gP = RP(40997),
      jP = RP(44722);
    let vP = (() => {
      var PP;
      let JP, RP, sP = [],
        SP = [],
        GP = [],
        lP = [];
      return PP = class {
        _applyPointerRotation(PP, JP) {
          this._pointerConditions.button = this._currentActiveButton;
          const RP = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!RP || "rotate" !== RP.interaction) return;
          const AP = RP.mPP ?? RP.sensitivity ?? 1 / this.angularSensibility,
            fP = RP.OPP ?? RP.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += PP * AP, this.camera.cameraRotation.x += JP * fP
        }
        constructor() {
          let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = PP, this.buttons = (0, AP.l)(this, sP, [0, 1, 2]), this.angularSensibility = ((0, AP.l)(this, SP), (0, AP.l)(this, GP, 2e3)), this._pointerInput = (0, AP.l)(this, lP), this._previousPosition = null, this.onPointerMovedObservable = new gP.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(PP) {
          PP = wP.e.BackCompatCameraNoPreventDefault(arguments);
          const JP = this.camera.Ky(),
            RP = JP.getInputElement();
          this._pointerInput || (this._pointerInput = AP => {
            const fP = AP.event,
              sP = "touch" === fP.pointerType;
            if (!this.touchEnabled && sP) return;
            if (AP.type !== jP.b.POINTERMOVE && -1 === this.buttons.indexOf(fP.button)) return;
            const SP = fP.target;
            if (AP.type === jP.b.POINTERDOWN) {
              if (sP && -1 !== this._activePointerId || !sP && -1 !== this._currentActiveButton) return;
              this._activePointerId = fP.pointerId;
              try {
                SP?.setPointerCapture(fP.pointerId)
              } catch (GP) {} - 1 === this._currentActiveButton && (this._currentActiveButton = fP.button), this._previousPosition = {
                x: fP.clientX,
                y: fP.clientY
              }, PP || (fP.preventDefault(), RP && RP.focus()), JP.isPointerLock && this._onMouseMove && this._onMouseMove(AP.event)
            } else if (AP.type === jP.b.POINTERUP) {
              if (sP && this._activePointerId !== fP.pointerId || !sP && this._currentActiveButton !== fP.button) return;
              try {
                SP?.releasePointerCapture(fP.pointerId)
              } catch (GP) {}
              this._currentActiveButton = -1, this._previousPosition = null, PP || fP.preventDefault(), this._activePointerId = -1
            } else if (AP.type === jP.b.POINTERMOVE && (this._activePointerId === fP.pointerId || !sP))
              if (JP.isPointerLock && this._onMouseMove) this._onMouseMove(AP.event);
              else if (this._previousPosition) {
              const JP = this.camera._calculateHandednessMultiplier(),
                RP = (fP.clientX - this._previousPosition.x) * JP,
                AP = (fP.clientY - this._previousPosition.y) * JP;
              this._allowCameraRotation && this._applyPointerRotation(RP, AP), this.onPointerMovedObservable.notifyObservers({
                offsetX: RP,
                offsetY: AP
              }), this._previousPosition = {
                x: fP.clientX,
                y: fP.clientY
              }, PP || fP.preventDefault()
            }
          }), this._onMouseMove = RP => {
            if (!JP.isPointerLock) return;
            const AP = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(RP.movementX * AP, RP.movementY * AP), this._previousPosition = null, PP || RP.preventDefault()
          }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, jP.b.POINTERDOWN | jP.b.POINTERUP | jP.b.POINTERMOVE), RP && (this._contextMenuBind = PP => this.onContextMenu(PP), RP.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(PP) {
          PP.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const PP = this.camera.Ky().getInputElement();
              PP && PP.removeEventListener("contextmenu", this._contextMenuBind)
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
        const wP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: PP => "buttons" in PP,
            get: PP => PP.buttons,
            set: (PP, JP) => {
              PP.buttons = JP
            }
          },
          metadata: wP
        }, sP, SP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: PP => "angularSensibility" in PP,
            get: PP => PP.angularSensibility,
            set: (PP, JP) => {
              PP.angularSensibility = JP
            }
          },
          metadata: wP
        }, GP, lP), wP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wP
        })
      })(), PP
    })();
    GP.c.FreeCameraMouseInput = vP;
    var yP = RP(44740);
    let zP = (() => {
      var PP;
      let JP, RP, sP, SP = [],
        GP = [],
        lP = [],
        IP = [],
        vP = [],
        zP = [];
      return PP = class {
        constructor() {
          this.wheelPrecisionX = (0, AP.l)(this, SP, 3), this.wheelPrecisionY = ((0, AP.l)(this, GP), (0, AP.l)(this, lP, 3)), this.wheelPrecisionZ = ((0, AP.l)(this, IP), (0, AP.l)(this, vP, 3)), this.onChangedObservable = ((0, AP.l)(this, zP), new gP.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(PP) {
          PP = wP.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = JP => {
            if (JP.type !== jP.b.POINTERWHEEL) return;
            const RP = JP.event,
              AP = RP.deltaMode === yP.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * AP * RP.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * AP * RP.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * AP * RP.deltaZ / this._normalize, RP.preventDefault && (PP || RP.preventDefault())
          }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._wheel, jP.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const wP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelPrecisionX" in PP,
            get: PP => PP.wheelPrecisionX,
            set: (PP, JP) => {
              PP.wheelPrecisionX = JP
            }
          },
          metadata: wP
        }, SP, GP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelPrecisionY" in PP,
            get: PP => PP.wheelPrecisionY,
            set: (PP, JP) => {
              PP.wheelPrecisionY = JP
            }
          },
          metadata: wP
        }, lP, IP), (0, AP.j)(null, null, sP, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelPrecisionZ" in PP,
            get: PP => PP.wheelPrecisionZ,
            set: (PP, JP) => {
              PP.wheelPrecisionZ = JP
            }
          },
          metadata: wP
        }, vP, zP), wP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wP
        })
      })(), PP
    })();
    var pP;
    ! function(PP) {
      PP[PP.MoveRelative = 0] = "MoveRelative", PP[PP.RotateRelative = 1] = "RotateRelative", PP[PP.MoveScene = 2] = "MoveScene"
    }(pP || (pP = {}));
    let xP = (() => {
      var PP;
      let JP, RP, SP, GP, lP, wP, IP, gP, jP, vP = zP,
        yP = [];
      return PP = class extends vP {
        constructor() {
          super(...arguments), this.camera = (0, AP.l)(this, yP), this._moveRelative = sP.s.Zero(), this._rotateRelative = sP.s.Zero(), this._moveScene = sP.s.Zero(), this._wheelXAction = pP.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = pP.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(PP) {
          null === PP && this._wheelXAction !== pP.MoveRelative || (this._wheelXAction = pP.MoveRelative, this._wheelXActionCoordinate = PP)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== pP.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(PP) {
          null === PP && this._wheelYAction !== pP.MoveRelative || (this._wheelYAction = pP.MoveRelative, this._wheelYActionCoordinate = PP)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== pP.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(PP) {
          null === PP && this._wheelZAction !== pP.MoveRelative || (this._wheelZAction = pP.MoveRelative, this._wheelZActionCoordinate = PP)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== pP.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(PP) {
          null === PP && this._wheelXAction !== pP.RotateRelative || (this._wheelXAction = pP.RotateRelative, this._wheelXActionCoordinate = PP)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== pP.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(PP) {
          null === PP && this._wheelYAction !== pP.RotateRelative || (this._wheelYAction = pP.RotateRelative, this._wheelYActionCoordinate = PP)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== pP.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(PP) {
          null === PP && this._wheelZAction !== pP.RotateRelative || (this._wheelZAction = pP.RotateRelative, this._wheelZActionCoordinate = PP)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== pP.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(PP) {
          null === PP && this._wheelXAction !== pP.MoveScene || (this._wheelXAction = pP.MoveScene, this._wheelXActionCoordinate = PP)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== pP.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(PP) {
          null === PP && this._wheelYAction !== pP.MoveScene || (this._wheelYAction = pP.MoveScene, this._wheelYActionCoordinate = PP)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== pP.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(PP) {
          null === PP && this._wheelZAction !== pP.MoveScene || (this._wheelZAction = pP.MoveScene, this._wheelZActionCoordinate = PP)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== pP.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.BRP(0), this._rotateRelative.BRP(0), this._moveScene.BRP(0), this._updateCamera(), this.camera.YM().useRightHandedSystem && (this._moveRelative.z *= -1);
          const PP = sP.d.Zero();
          this.camera.getViewMatrix().invertToRef(PP);
          const JP = sP.s.Zero();
          sP.s.TransformNormalToRef(this._moveRelative, PP, JP), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(JP), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(PP, JP, RP) {
          if (0 === PP) return;
          if (null === JP || null === RP) return;
          let AP = null;
          switch (JP) {
            case pP.MoveRelative:
              AP = this._moveRelative;
              break;
            case pP.RotateRelative:
              AP = this._rotateRelative;
              break;
            case pP.MoveScene:
              AP = this._moveScene
          }
          switch (RP) {
            case 0:
              AP.set(PP, 0, 0);
              break;
            case 1:
              AP.set(0, PP, 0);
              break;
            case 2:
              AP.set(0, 0, PP)
          }
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(vP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], SP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], (0, AP.j)(PP, null, JP, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelXMoveRelative" in PP,
            set: (PP, JP) => {
              PP.wheelXMoveRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, RP, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelYMoveRelative" in PP,
            set: (PP, JP) => {
              PP.wheelYMoveRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, SP, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelZMoveRelative" in PP,
            set: (PP, JP) => {
              PP.wheelZMoveRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, GP, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelXRotateRelative" in PP,
            set: (PP, JP) => {
              PP.wheelXRotateRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, lP, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelYRotateRelative" in PP,
            set: (PP, JP) => {
              PP.wheelYRotateRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, wP, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelZRotateRelative" in PP,
            set: (PP, JP) => {
              PP.wheelZRotateRelative = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, IP, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelXMoveScene" in PP,
            set: (PP, JP) => {
              PP.wheelXMoveScene = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, gP, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelYMoveScene" in PP,
            set: (PP, JP) => {
              PP.wheelYMoveScene = JP
            }
          },
          metadata: sP
        }, null, yP), (0, AP.j)(PP, null, jP, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: PP => "wheelZMoveScene" in PP,
            set: (PP, JP) => {
              PP.wheelZMoveScene = JP
            }
          },
          metadata: sP
        }, null, yP), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP
    })();
    GP.c.FreeCameraMouseWheelInput = xP;
    let LP = (() => {
      var PP;
      let JP, RP, SP = [],
        GP = [],
        lP = [],
        IP = [];
      return PP = class {
        constructor() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = PP, this.touchAngularSensibility = (0, AP.l)(this, SP, 2e5), this.touchMoveSensibility = ((0, AP.l)(this, GP), (0, AP.l)(this, lP, 250)), this.singleFingerRotate = ((0, AP.l)(this, IP), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = wP.e.IsSafari()
        }
        attachControl(PP) {
          PP = wP.e.BackCompatCameraNoPreventDefault(arguments);
          let JP = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = RP => {
              const AP = RP.event,
                fP = "mouse" === AP.pointerType || this._isSafari && "undefined" === typeof AP.pointerType;
              if (this.allowMouse || !fP)
                if (RP.type === jP.b.POINTERDOWN) {
                  if (PP || AP.preventDefault(), this._pointerPressed.push(AP.pointerId), 1 !== this._pointerPressed.length) return;
                  JP = {
                    x: AP.clientX,
                    y: AP.clientY
                  }
                } else if (RP.type === jP.b.POINTERUP) {
                PP || AP.preventDefault();
                const RP = this._pointerPressed.indexOf(AP.pointerId);
                if (-1 === RP) return;
                if (this._pointerPressed.splice(RP, 1), 0 != RP) return;
                JP = null, this._offsetX = null, this._offsetY = null
              } else if (RP.type === jP.b.POINTERMOVE) {
                if (PP || AP.preventDefault(), !JP) return;
                if (0 != this._pointerPressed.indexOf(AP.pointerId)) return;
                this._offsetX = AP.clientX - JP.x, this._offsetY = -(AP.clientY - JP.y)
              }
            }), this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, jP.b.POINTERDOWN | jP.b.POINTERUP | jP.b.POINTERMOVE), this._onLostFocus) {
            const PP = this.camera.Ky().getInputElement();
            PP && PP.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const PP = this.camera.Ky().getInputElement();
              PP && PP.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const PP = this.camera,
            JP = PP.movement.input,
            RP = JP.getEntry("touch", "rotate"),
            AP = JP.getEntry("touch", "translate"),
            fP = PP._calculateHandednessMultiplier(),
            SP = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (RP) {
            const JP = RP.sensitivity ?? 1 / this.touchAngularSensibility;
            PP.cameraRotation.y = this._offsetX * fP * JP, SP && (PP.cameraRotation.x = -this._offsetY * fP * JP)
          }
          if (!SP && AP) {
            const JP = PP._computeLocalCameraSpeed(),
              RP = AP.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              fP = sP.m.Cy[0];
            fP.nAP(0, 0, JP * this._offsetY * RP), sP.d.RotationYawPitchRollToRef(PP.rotation.y, PP.rotation.x, 0, PP._cameraRotationMatrix), sP.s.TransformCoordinatesToRef(fP, PP._cameraRotationMatrix, fP), PP.cameraDirection.addInPlace(fP)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: PP => "touchAngularSensibility" in PP,
            get: PP => PP.touchAngularSensibility,
            set: (PP, JP) => {
              PP.touchAngularSensibility = JP
            }
          },
          metadata: sP
        }, SP, GP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: PP => "touchMoveSensibility" in PP,
            get: PP => PP.touchMoveSensibility,
            set: (PP, JP) => {
              PP.touchMoveSensibility = JP
            }
          },
          metadata: sP
        }, lP, IP), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP
    })();
    GP.c.FreeCameraTouchInput = LP;
    var HP, ZP, nP, DP = RP(44430);
    class TP extends GP.e {
      constructor(PP) {
        super(PP), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new IP), this
      }
      addMouse() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new vP(PP), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new xP, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new LP), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(HP = TP.prototype).addDeviceOrientation ?? (HP.addDeviceOrientation = (0, DP.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ZP = TP.prototype).addVirtualJoystick ?? (ZP.addVirtualJoystick = (0, DP.j)("FreeCameraInputsManager", "addVirtualJoystick")), (nP = TP.prototype).addGamepad ?? (nP.addGamepad = (0, DP.j)("FreeCameraInputsManager", "addGamepad"));
    var hP = RP(44448),
      aP = RP(41014);
    let YP = (() => {
        var PP;
        let JP, RP, GP, lP, IP = SP.g,
          gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [],
          xP = [],
          LP = [];
        return PP = class extends IP {
          get angularSensibility() {
            const PP = this.inputs.attached.mouse;
            return PP ? PP.angularSensibility : 0
          }
          set angularSensibility(PP) {
            const JP = this.inputs.attached.mouse;
            JP && (JP.angularSensibility = PP)
          }
          get keysUp() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysUp : []
          }
          set keysUp(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysUp = PP)
          }
          get keysUpward() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysUpward : []
          }
          set keysUpward(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysUpward = PP)
          }
          get keysDown() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysDown : []
          }
          set keysDown(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysDown = PP)
          }
          get keysDownward() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysDownward : []
          }
          set keysDownward(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysDownward = PP)
          }
          get keysLeft() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysLeft : []
          }
          set keysLeft(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysLeft = PP)
          }
          get keysRight() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRight : []
          }
          set keysRight(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRight = PP)
          }
          get keysRotateLeft() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRotateLeft : []
          }
          set keysRotateLeft(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRotateLeft = PP)
          }
          get keysRotateRight() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRotateRight : []
          }
          set keysRotateRight(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRotateRight = PP)
          }
          get keysRotateUp() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRotateUp : []
          }
          set keysRotateUp(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRotateUp = PP)
          }
          get keysRotateDown() {
            const PP = this.inputs.attached.keyboard;
            return PP ? PP.keysRotateDown : []
          }
          set keysRotateDown(PP) {
            const JP = this.inputs.attached.keyboard;
            JP && (JP.keysRotateDown = PP)
          }
          constructor(PP, JP, RP) {
            var fP;
            super(PP, JP, RP, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), fP = this, this.ellipsoid = (0, AP.l)(this, gP, new sP.s(.5, 1, .5)), this.ellipsoidOffset = ((0, AP.l)(this, jP), (0, AP.l)(this, vP, new sP.s(0, 0, 0))), this.checkCollisions = ((0, AP.l)(this, yP), (0, AP.l)(this, zP, !1)), this.applyGravity = ((0, AP.l)(this, pP), (0, AP.l)(this, xP, !1)), this.inputs = (0, AP.l)(this, LP), this._needMoveForGravity = !1, this._oldPosition = sP.s.Zero(), this._diffPosition = sP.s.Zero(), this._newPosition = sP.s.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(PP, JP) {
              let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              fP._newPosition.Wk(JP), fP._newPosition.subtractToRef(fP._oldPosition, fP._diffPosition), fP._diffPosition.length() > hP.d.CollisionsEpsilon && (fP.position.addToRef(fP._diffPosition, fP._deferredPositionUpdate), fP._deferOnly ? fP._deferredUpdated = !0 : fP.position.Wk(fP._deferredPositionUpdate), fP.Nj && RP && fP.Nj(RP))
            }, this.inputs = new TP(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(PP, JP) {
            JP = wP.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JP)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new sP.s(0, 0, 0), this.cameraRotation = new sP.o(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(PP) {
            this._collisionMask = isNaN(PP) ? -1 : PP
          }
          _collideWithWorld(PP) {
            let JP;
            JP = this.parent ? sP.s.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JP.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const RP = this.YM().collisionCoordinator;
            this._collider || (this._collider = RP.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let AP = PP;
            this.applyGravity && (AP = PP.add(this.YM().gravity)), RP.getNewPosition(this._oldPosition, AP, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = sP.s.Zero(), this._transformedDirection = sP.s.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(PP) {
            this._needMoveForGravity = PP
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.YM().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(IP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.D)()], RP = [(0, fP.D)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: PP => "ellipsoid" in PP,
              get: PP => PP.ellipsoid,
              set: (PP, JP) => {
                PP.ellipsoid = JP
              }
            },
            metadata: sP
          }, gP, jP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: PP => "ellipsoidOffset" in PP,
              get: PP => PP.ellipsoidOffset,
              set: (PP, JP) => {
                PP.ellipsoidOffset = JP
              }
            },
            metadata: sP
          }, vP, yP), (0, AP.j)(null, null, GP, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: PP => "checkCollisions" in PP,
              get: PP => PP.checkCollisions,
              set: (PP, JP) => {
                PP.checkCollisions = JP
              }
            },
            metadata: sP
          }, zP, pP), (0, AP.j)(null, null, lP, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: PP => "applyGravity" in PP,
              get: PP => PP.applyGravity,
              set: (PP, JP) => {
                PP.applyGravity = JP
              }
            },
            metadata: sP
          }, xP, LP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      iP = !1;
    iP || (iP = !0, (0, aP.f)("BABYLON.FreeCamera", YP))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);