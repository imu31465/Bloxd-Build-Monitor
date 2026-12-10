export const id = 332;
export const ids = [332];
export const modules = {
  44976: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => bN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(44979),
      KN = eN(45016),
      HN = eN(44952),
      FN = eN(44874);
    let fN = (() => {
      var NN;
      let nN, eN, uN, KN, fN, rN, dN, LN, BN, jN, TN, hN = [],
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        ZN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [];
      return NN = class {
        constructor() {
          this.keysUp = (0, tN.m)(this, hN, [38]), this.keysUpward = ((0, tN.m)(this, RN), (0, tN.m)(this, XN, [33])), this.keysDown = ((0, tN.m)(this, YN), (0, tN.m)(this, gN, [40])), this.keysDownward = ((0, tN.m)(this, JN), (0, tN.m)(this, iN, [34])), this.keysLeft = ((0, tN.m)(this, wN), (0, tN.m)(this, ZN, [37])), this.keysRight = ((0, tN.m)(this, bN), (0, tN.m)(this, GN, [39])), this.rotationSpeed = ((0, tN.m)(this, sN), (0, tN.m)(this, cN, .5)), this.keysRotateLeft = ((0, tN.m)(this, oN), (0, tN.m)(this, yN, [])), this.keysRotateRight = ((0, tN.m)(this, CN), (0, tN.m)(this, MN, [])), this.keysRotateUp = ((0, tN.m)(this, DN), (0, tN.m)(this, pN, [])), this.keysRotateDown = ((0, tN.m)(this, vN), (0, tN.m)(this, IN, [])), this._keys = ((0, tN.m)(this, SN), new Array)
        }
        attachControl(NN) {
          NN = FN.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.UW(), this._engine = this._scene.zB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((nN => {
            const eN = nN.event;
            if (!eN.metaKey)
              if (nN.type === HN.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(eN.keyCode) || -1 !== this.keysDown.indexOf(eN.keyCode) || -1 !== this.keysLeft.indexOf(eN.keyCode) || -1 !== this.keysRight.indexOf(eN.keyCode) || -1 !== this.keysUpward.indexOf(eN.keyCode) || -1 !== this.keysDownward.indexOf(eN.keyCode) || -1 !== this.keysRotateLeft.indexOf(eN.keyCode) || -1 !== this.keysRotateRight.indexOf(eN.keyCode) || -1 !== this.keysRotateUp.indexOf(eN.keyCode) || -1 !== this.keysRotateDown.indexOf(eN.keyCode)) {
                  -1 === this._keys.indexOf(eN.keyCode) && this._keys.push(eN.keyCode), NN || eN.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(eN.keyCode) || -1 !== this.keysDown.indexOf(eN.keyCode) || -1 !== this.keysLeft.indexOf(eN.keyCode) || -1 !== this.keysRight.indexOf(eN.keyCode) || -1 !== this.keysUpward.indexOf(eN.keyCode) || -1 !== this.keysDownward.indexOf(eN.keyCode) || -1 !== this.keysRotateLeft.indexOf(eN.keyCode) || -1 !== this.keysRotateRight.indexOf(eN.keyCode) || -1 !== this.keysRotateUp.indexOf(eN.keyCode) || -1 !== this.keysRotateDown.indexOf(eN.keyCode)) {
              const nN = this._keys.indexOf(eN.keyCode);
              nN >= 0 && this._keys.splice(nN, 1), NN || eN.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const NN = this.camera,
              nN = NN.movement.input,
              eN = nN.getEntry("keyboard", "translate"),
              tN = nN.getEntry("keyboard", "rotate"),
              ON = tN?.sensitivity ?? 1,
              uN = NN._localDirection.RtN(0, 0, 0);
            for (let VN = 0; VN < this._keys.length; VN++) {
              const nN = this._keys[VN]; - 1 !== this.keysLeft.indexOf(nN) ? uN.x -= 1 : -1 !== this.keysUp.indexOf(nN) ? uN.z += 1 : -1 !== this.keysRight.indexOf(nN) ? uN.x += 1 : -1 !== this.keysDown.indexOf(nN) ? uN.z -= 1 : -1 !== this.keysUpward.indexOf(nN) ? uN.y += 1 : -1 !== this.keysDownward.indexOf(nN) ? uN.y -= 1 : -1 !== this.keysRotateLeft.indexOf(nN) ? tN && (NN.cameraRotation.y -= this._getLocalRotation() * ON) : -1 !== this.keysRotateRight.indexOf(nN) ? tN && (NN.cameraRotation.y += this._getLocalRotation() * ON) : -1 !== this.keysRotateUp.indexOf(nN) ? tN && (NN.cameraRotation.x -= this._getLocalRotation() * ON) : -1 !== this.keysRotateDown.indexOf(nN) && tN && (NN.cameraRotation.x += this._getLocalRotation() * ON)
            }
            if (eN && (0 !== uN.x || 0 !== uN.y || 0 !== uN.z)) {
              const nN = NN._computeLocalCameraSpeed() * (eN.sensitivity ?? 1);
              uN.normalize().scaleInPlace(nN), NN.UW().useRightHandedSystem && (uN.z *= -1), NN.getViewMatrix().invertToRef(NN._cameraTransformMatrix), VN.q.TransformNormalToRef(uN, NN._cameraTransformMatrix, NN._transformedDirection), NN.cameraDirection.addInPlace(NN._transformedDirection)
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
          const NN = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * NN
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], uN = [(0, ON.A)()], KN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.A)()], dN = [(0, ON.A)()], LN = [(0, ON.A)()], BN = [(0, ON.A)()], jN = [(0, ON.A)()], TN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysUp" in NN,
            get: NN => NN.keysUp,
            set: (NN, nN) => {
              NN.keysUp = nN
            }
          },
          metadata: VN
        }, hN, RN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysUpward" in NN,
            get: NN => NN.keysUpward,
            set: (NN, nN) => {
              NN.keysUpward = nN
            }
          },
          metadata: VN
        }, XN, YN), (0, tN.i)(null, null, uN, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysDown" in NN,
            get: NN => NN.keysDown,
            set: (NN, nN) => {
              NN.keysDown = nN
            }
          },
          metadata: VN
        }, gN, JN), (0, tN.i)(null, null, KN, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysDownward" in NN,
            get: NN => NN.keysDownward,
            set: (NN, nN) => {
              NN.keysDownward = nN
            }
          },
          metadata: VN
        }, iN, wN), (0, tN.i)(null, null, fN, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysLeft" in NN,
            get: NN => NN.keysLeft,
            set: (NN, nN) => {
              NN.keysLeft = nN
            }
          },
          metadata: VN
        }, ZN, bN), (0, tN.i)(null, null, rN, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRight" in NN,
            get: NN => NN.keysRight,
            set: (NN, nN) => {
              NN.keysRight = nN
            }
          },
          metadata: VN
        }, GN, sN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: NN => "rotationSpeed" in NN,
            get: NN => NN.rotationSpeed,
            set: (NN, nN) => {
              NN.rotationSpeed = nN
            }
          },
          metadata: VN
        }, cN, oN), (0, tN.i)(null, null, LN, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRotateLeft" in NN,
            get: NN => NN.keysRotateLeft,
            set: (NN, nN) => {
              NN.keysRotateLeft = nN
            }
          },
          metadata: VN
        }, yN, CN), (0, tN.i)(null, null, BN, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRotateRight" in NN,
            get: NN => NN.keysRotateRight,
            set: (NN, nN) => {
              NN.keysRotateRight = nN
            }
          },
          metadata: VN
        }, MN, DN), (0, tN.i)(null, null, jN, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRotateUp" in NN,
            get: NN => NN.keysRotateUp,
            set: (NN, nN) => {
              NN.keysRotateUp = nN
            }
          },
          metadata: VN
        }, pN, vN), (0, tN.i)(null, null, TN, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: NN => "keysRotateDown" in NN,
            get: NN => NN.keysRotateDown,
            set: (NN, nN) => {
              NN.keysRotateDown = nN
            }
          },
          metadata: VN
        }, IN, SN), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN
    })();
    KN.c.FreeCameraKeyboardMoveInput = fN;
    var rN = eN(41280),
      dN = eN(44947);
    let LN = (() => {
      var NN;
      let nN, eN, VN = [],
        uN = [],
        KN = [],
        HN = [];
      return NN = class {
        _applyPointerRotation(NN, nN) {
          this._pointerConditions.button = this._currentActiveButton;
          const eN = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!eN || "rotate" !== eN.interaction) return;
          const tN = eN.kNN ?? eN.sensitivity ?? 1 / this.angularSensibility,
            ON = eN.UNN ?? eN.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += NN * tN, this.camera.cameraRotation.x += nN * ON
        }
        constructor() {
          let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = NN, this.buttons = (0, tN.m)(this, VN, [0, 1, 2]), this.angularSensibility = ((0, tN.m)(this, uN), (0, tN.m)(this, KN, 2e3)), this._pointerInput = (0, tN.m)(this, HN), this._previousPosition = null, this.onPointerMovedObservable = new rN.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(NN) {
          NN = FN.l.BackCompatCameraNoPreventDefault(arguments);
          const nN = this.camera.zB(),
            eN = nN.getInputElement();
          this._pointerInput || (this._pointerInput = tN => {
            const ON = tN.event,
              VN = "touch" === ON.pointerType;
            if (!this.touchEnabled && VN) return;
            if (tN.type !== dN.c.POINTERMOVE && -1 === this.buttons.indexOf(ON.button)) return;
            const uN = ON.target;
            if (tN.type === dN.c.POINTERDOWN) {
              if (VN && -1 !== this._activePointerId || !VN && -1 !== this._currentActiveButton) return;
              this._activePointerId = ON.pointerId;
              try {
                uN?.setPointerCapture(ON.pointerId)
              } catch (KN) {} - 1 === this._currentActiveButton && (this._currentActiveButton = ON.button), this._previousPosition = {
                x: ON.clientX,
                y: ON.clientY
              }, NN || (ON.preventDefault(), eN && eN.focus()), nN.isPointerLock && this._onMouseMove && this._onMouseMove(tN.event)
            } else if (tN.type === dN.c.POINTERUP) {
              if (VN && this._activePointerId !== ON.pointerId || !VN && this._currentActiveButton !== ON.button) return;
              try {
                uN?.releasePointerCapture(ON.pointerId)
              } catch (KN) {}
              this._currentActiveButton = -1, this._previousPosition = null, NN || ON.preventDefault(), this._activePointerId = -1
            } else if (tN.type === dN.c.POINTERMOVE && (this._activePointerId === ON.pointerId || !VN))
              if (nN.isPointerLock && this._onMouseMove) this._onMouseMove(tN.event);
              else if (this._previousPosition) {
              const nN = this.camera._calculateHandednessMultiplier(),
                eN = (ON.clientX - this._previousPosition.x) * nN,
                tN = (ON.clientY - this._previousPosition.y) * nN;
              this._allowCameraRotation && this._applyPointerRotation(eN, tN), this.onPointerMovedObservable.notifyObservers({
                offsetX: eN,
                offsetY: tN
              }), this._previousPosition = {
                x: ON.clientX,
                y: ON.clientY
              }, NN || ON.preventDefault()
            }
          }), this._onMouseMove = eN => {
            if (!nN.isPointerLock) return;
            const tN = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(eN.movementX * tN, eN.movementY * tN), this._previousPosition = null, NN || eN.preventDefault()
          }, this._observer = this.camera.UW()._inputManager._addCameraPointerObserver(this._pointerInput, dN.c.POINTERDOWN | dN.c.POINTERUP | dN.c.POINTERMOVE), eN && (this._contextMenuBind = NN => this.onContextMenu(NN), eN.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(NN) {
          NN.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.UW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const NN = this.camera.zB().getInputElement();
              NN && NN.removeEventListener("contextmenu", this._contextMenuBind)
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
        const FN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: NN => "buttons" in NN,
            get: NN => NN.buttons,
            set: (NN, nN) => {
              NN.buttons = nN
            }
          },
          metadata: FN
        }, VN, uN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: NN => "angularSensibility" in NN,
            get: NN => NN.angularSensibility,
            set: (NN, nN) => {
              NN.angularSensibility = nN
            }
          },
          metadata: FN
        }, KN, HN), FN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FN
        })
      })(), NN
    })();
    KN.c.FreeCameraMouseInput = LN;
    var BN = eN(44959);
    let jN = (() => {
      var NN;
      let nN, eN, VN, uN = [],
        KN = [],
        HN = [],
        fN = [],
        LN = [],
        jN = [];
      return NN = class {
        constructor() {
          this.wheelPrecisionX = (0, tN.m)(this, uN, 3), this.wheelPrecisionY = ((0, tN.m)(this, KN), (0, tN.m)(this, HN, 3)), this.wheelPrecisionZ = ((0, tN.m)(this, fN), (0, tN.m)(this, LN, 3)), this.onChangedObservable = ((0, tN.m)(this, jN), new rN.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(NN) {
          NN = FN.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = nN => {
            if (nN.type !== dN.c.POINTERWHEEL) return;
            const eN = nN.event,
              tN = eN.deltaMode === BN.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * tN * eN.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * tN * eN.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * tN * eN.deltaZ / this._normalize, eN.preventDefault && (NN || eN.preventDefault())
          }, this._observer = this.camera.UW()._inputManager._addCameraPointerObserver(this._wheel, dN.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.UW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const FN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelPrecisionX" in NN,
            get: NN => NN.wheelPrecisionX,
            set: (NN, nN) => {
              NN.wheelPrecisionX = nN
            }
          },
          metadata: FN
        }, uN, KN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelPrecisionY" in NN,
            get: NN => NN.wheelPrecisionY,
            set: (NN, nN) => {
              NN.wheelPrecisionY = nN
            }
          },
          metadata: FN
        }, HN, fN), (0, tN.i)(null, null, VN, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelPrecisionZ" in NN,
            get: NN => NN.wheelPrecisionZ,
            set: (NN, nN) => {
              NN.wheelPrecisionZ = nN
            }
          },
          metadata: FN
        }, LN, jN), FN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FN
        })
      })(), NN
    })();
    var TN;
    ! function(NN) {
      NN[NN.MoveRelative = 0] = "MoveRelative", NN[NN.RotateRelative = 1] = "RotateRelative", NN[NN.MoveScene = 2] = "MoveScene"
    }(TN || (TN = {}));
    let hN = (() => {
      var NN;
      let nN, eN, uN, KN, HN, FN, fN, rN, dN, LN = jN,
        BN = [];
      return NN = class extends LN {
        constructor() {
          super(...arguments), this.camera = (0, tN.m)(this, BN), this._moveRelative = VN.q.Zero(), this._rotateRelative = VN.q.Zero(), this._moveScene = VN.q.Zero(), this._wheelXAction = TN.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = TN.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(NN) {
          null === NN && this._wheelXAction !== TN.MoveRelative || (this._wheelXAction = TN.MoveRelative, this._wheelXActionCoordinate = NN)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== TN.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(NN) {
          null === NN && this._wheelYAction !== TN.MoveRelative || (this._wheelYAction = TN.MoveRelative, this._wheelYActionCoordinate = NN)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== TN.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(NN) {
          null === NN && this._wheelZAction !== TN.MoveRelative || (this._wheelZAction = TN.MoveRelative, this._wheelZActionCoordinate = NN)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== TN.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(NN) {
          null === NN && this._wheelXAction !== TN.RotateRelative || (this._wheelXAction = TN.RotateRelative, this._wheelXActionCoordinate = NN)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== TN.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(NN) {
          null === NN && this._wheelYAction !== TN.RotateRelative || (this._wheelYAction = TN.RotateRelative, this._wheelYActionCoordinate = NN)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== TN.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(NN) {
          null === NN && this._wheelZAction !== TN.RotateRelative || (this._wheelZAction = TN.RotateRelative, this._wheelZActionCoordinate = NN)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== TN.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(NN) {
          null === NN && this._wheelXAction !== TN.MoveScene || (this._wheelXAction = TN.MoveScene, this._wheelXActionCoordinate = NN)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== TN.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(NN) {
          null === NN && this._wheelYAction !== TN.MoveScene || (this._wheelYAction = TN.MoveScene, this._wheelYActionCoordinate = NN)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== TN.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(NN) {
          null === NN && this._wheelZAction !== TN.MoveScene || (this._wheelZAction = TN.MoveScene, this._wheelZActionCoordinate = NN)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== TN.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.QeN(0), this._rotateRelative.QeN(0), this._moveScene.QeN(0), this._updateCamera(), this.camera.UW().useRightHandedSystem && (this._moveRelative.z *= -1);
          const NN = VN.d.Zero();
          this.camera.getViewMatrix().invertToRef(NN);
          const nN = VN.q.Zero();
          VN.q.TransformNormalToRef(this._moveRelative, NN, nN), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(nN), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(NN, nN, eN) {
          if (0 === NN) return;
          if (null === nN || null === eN) return;
          let tN = null;
          switch (nN) {
            case TN.MoveRelative:
              tN = this._moveRelative;
              break;
            case TN.RotateRelative:
              tN = this._rotateRelative;
              break;
            case TN.MoveScene:
              tN = this._moveScene
          }
          switch (eN) {
            case 0:
              tN.set(NN, 0, 0);
              break;
            case 1:
              tN.set(0, NN, 0);
              break;
            case 2:
              tN.set(0, 0, NN)
          }
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(LN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], uN = [(0, ON.A)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.A)()], dN = [(0, ON.A)()], (0, tN.i)(NN, null, nN, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelXMoveRelative" in NN,
            set: (NN, nN) => {
              NN.wheelXMoveRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, eN, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelYMoveRelative" in NN,
            set: (NN, nN) => {
              NN.wheelYMoveRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, uN, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelZMoveRelative" in NN,
            set: (NN, nN) => {
              NN.wheelZMoveRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, KN, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelXRotateRelative" in NN,
            set: (NN, nN) => {
              NN.wheelXRotateRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, HN, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelYRotateRelative" in NN,
            set: (NN, nN) => {
              NN.wheelYRotateRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, FN, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelZRotateRelative" in NN,
            set: (NN, nN) => {
              NN.wheelZRotateRelative = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, fN, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelXMoveScene" in NN,
            set: (NN, nN) => {
              NN.wheelXMoveScene = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, rN, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelYMoveScene" in NN,
            set: (NN, nN) => {
              NN.wheelYMoveScene = nN
            }
          },
          metadata: VN
        }, null, BN), (0, tN.i)(NN, null, dN, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: NN => "wheelZMoveScene" in NN,
            set: (NN, nN) => {
              NN.wheelZMoveScene = nN
            }
          },
          metadata: VN
        }, null, BN), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN
    })();
    KN.c.FreeCameraMouseWheelInput = hN;
    let RN = (() => {
      var NN;
      let nN, eN, uN = [],
        KN = [],
        HN = [],
        fN = [];
      return NN = class {
        constructor() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = NN, this.touchAngularSensibility = (0, tN.m)(this, uN, 2e5), this.touchMoveSensibility = ((0, tN.m)(this, KN), (0, tN.m)(this, HN, 250)), this.singleFingerRotate = ((0, tN.m)(this, fN), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = FN.l.IsSafari()
        }
        attachControl(NN) {
          NN = FN.l.BackCompatCameraNoPreventDefault(arguments);
          let nN = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = eN => {
              const tN = eN.event,
                ON = "mouse" === tN.pointerType || this._isSafari && "undefined" === typeof tN.pointerType;
              if (this.allowMouse || !ON)
                if (eN.type === dN.c.POINTERDOWN) {
                  if (NN || tN.preventDefault(), this._pointerPressed.push(tN.pointerId), 1 !== this._pointerPressed.length) return;
                  nN = {
                    x: tN.clientX,
                    y: tN.clientY
                  }
                } else if (eN.type === dN.c.POINTERUP) {
                NN || tN.preventDefault();
                const eN = this._pointerPressed.indexOf(tN.pointerId);
                if (-1 === eN) return;
                if (this._pointerPressed.splice(eN, 1), 0 != eN) return;
                nN = null, this._offsetX = null, this._offsetY = null
              } else if (eN.type === dN.c.POINTERMOVE) {
                if (NN || tN.preventDefault(), !nN) return;
                if (0 != this._pointerPressed.indexOf(tN.pointerId)) return;
                this._offsetX = tN.clientX - nN.x, this._offsetY = -(tN.clientY - nN.y)
              }
            }), this._observer = this.camera.UW()._inputManager._addCameraPointerObserver(this._pointerInput, dN.c.POINTERDOWN | dN.c.POINTERUP | dN.c.POINTERMOVE), this._onLostFocus) {
            const NN = this.camera.zB().getInputElement();
            NN && NN.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.UW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const NN = this.camera.zB().getInputElement();
              NN && NN.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const NN = this.camera,
            nN = NN.movement.input,
            eN = nN.getEntry("touch", "rotate"),
            tN = nN.getEntry("touch", "translate"),
            ON = NN._calculateHandednessMultiplier(),
            uN = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (eN) {
            const nN = eN.sensitivity ?? 1 / this.touchAngularSensibility;
            NN.cameraRotation.y = this._offsetX * ON * nN, uN && (NN.cameraRotation.x = -this._offsetY * ON * nN)
          }
          if (!uN && tN) {
            const nN = NN._computeLocalCameraSpeed(),
              eN = tN.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              ON = VN.m.AB[0];
            ON.RtN(0, 0, nN * this._offsetY * eN), VN.d.RotationYawPitchRollToRef(NN.rotation.y, NN.rotation.x, 0, NN._cameraRotationMatrix), VN.q.TransformCoordinatesToRef(ON, NN._cameraRotationMatrix, ON), NN.cameraDirection.addInPlace(ON)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: NN => "touchAngularSensibility" in NN,
            get: NN => NN.touchAngularSensibility,
            set: (NN, nN) => {
              NN.touchAngularSensibility = nN
            }
          },
          metadata: VN
        }, uN, KN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: NN => "touchMoveSensibility" in NN,
            get: NN => NN.touchMoveSensibility,
            set: (NN, nN) => {
              NN.touchMoveSensibility = nN
            }
          },
          metadata: VN
        }, HN, fN), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN
    })();
    KN.c.FreeCameraTouchInput = RN;
    var XN, YN, gN, JN = eN(44658);
    class iN extends KN.f {
      constructor(NN) {
        super(NN), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new fN), this
      }
      addMouse() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new LN(NN), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new hN, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new RN), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(XN = iN.prototype).addDeviceOrientation ?? (XN.addDeviceOrientation = (0, JN.i)("FreeCameraInputsManager", "addDeviceOrientation")), (YN = iN.prototype).addVirtualJoystick ?? (YN.addVirtualJoystick = (0, JN.i)("FreeCameraInputsManager", "addVirtualJoystick")), (gN = iN.prototype).addGamepad ?? (gN.addGamepad = (0, JN.i)("FreeCameraInputsManager", "addGamepad"));
    var wN = eN(44672),
      ZN = eN(41304);
    let bN = (() => {
        var NN;
        let nN, eN, KN, HN, fN = uN.f,
          rN = [],
          dN = [],
          LN = [],
          BN = [],
          jN = [],
          TN = [],
          hN = [],
          RN = [];
        return NN = class extends fN {
          get angularSensibility() {
            const NN = this.inputs.attached.mouse;
            return NN ? NN.angularSensibility : 0
          }
          set angularSensibility(NN) {
            const nN = this.inputs.attached.mouse;
            nN && (nN.angularSensibility = NN)
          }
          get keysUp() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysUp : []
          }
          set keysUp(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysUp = NN)
          }
          get keysUpward() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysUpward : []
          }
          set keysUpward(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysUpward = NN)
          }
          get keysDown() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysDown : []
          }
          set keysDown(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysDown = NN)
          }
          get keysDownward() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysDownward : []
          }
          set keysDownward(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysDownward = NN)
          }
          get keysLeft() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysLeft : []
          }
          set keysLeft(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysLeft = NN)
          }
          get keysRight() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRight : []
          }
          set keysRight(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRight = NN)
          }
          get keysRotateLeft() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRotateLeft : []
          }
          set keysRotateLeft(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRotateLeft = NN)
          }
          get keysRotateRight() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRotateRight : []
          }
          set keysRotateRight(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRotateRight = NN)
          }
          get keysRotateUp() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRotateUp : []
          }
          set keysRotateUp(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRotateUp = NN)
          }
          get keysRotateDown() {
            const NN = this.inputs.attached.keyboard;
            return NN ? NN.keysRotateDown : []
          }
          set keysRotateDown(NN) {
            const nN = this.inputs.attached.keyboard;
            nN && (nN.keysRotateDown = NN)
          }
          constructor(NN, nN, eN) {
            var ON;
            super(NN, nN, eN, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), ON = this, this.ellipsoid = (0, tN.m)(this, rN, new VN.q(.5, 1, .5)), this.ellipsoidOffset = ((0, tN.m)(this, dN), (0, tN.m)(this, LN, new VN.q(0, 0, 0))), this.checkCollisions = ((0, tN.m)(this, BN), (0, tN.m)(this, jN, !1)), this.applyGravity = ((0, tN.m)(this, TN), (0, tN.m)(this, hN, !1)), this.inputs = (0, tN.m)(this, RN), this._needMoveForGravity = !1, this._oldPosition = VN.q.Zero(), this._diffPosition = VN.q.Zero(), this._newPosition = VN.q.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(NN, nN) {
              let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ON._newPosition.bS(nN), ON._newPosition.subtractToRef(ON._oldPosition, ON._diffPosition), ON._diffPosition.length() > wN.d.CollisionsEpsilon && (ON.position.addToRef(ON._diffPosition, ON._deferredPositionUpdate), ON._deferOnly ? ON._deferredUpdated = !0 : ON.position.bS(ON._deferredPositionUpdate), ON.Wd && eN && ON.Wd(eN))
            }, this.inputs = new iN(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(NN, nN) {
            nN = FN.l.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(nN)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new VN.q(0, 0, 0), this.cameraRotation = new VN.p(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(NN) {
            this._collisionMask = isNaN(NN) ? -1 : NN
          }
          _collideWithWorld(NN) {
            let nN;
            nN = this.parent ? VN.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, nN.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const eN = this.UW().collisionCoordinator;
            this._collider || (this._collider = eN.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let tN = NN;
            this.applyGravity && (tN = NN.add(this.UW().gravity)), eN.getNewPosition(this._oldPosition, tN, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = VN.q.Zero(), this._transformedDirection = VN.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(NN) {
            this._needMoveForGravity = NN
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.UW().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(fN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.w)()], eN = [(0, ON.w)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: NN => "ellipsoid" in NN,
              get: NN => NN.ellipsoid,
              set: (NN, nN) => {
                NN.ellipsoid = nN
              }
            },
            metadata: VN
          }, rN, dN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: NN => "ellipsoidOffset" in NN,
              get: NN => NN.ellipsoidOffset,
              set: (NN, nN) => {
                NN.ellipsoidOffset = nN
              }
            },
            metadata: VN
          }, LN, BN), (0, tN.i)(null, null, KN, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: NN => "checkCollisions" in NN,
              get: NN => NN.checkCollisions,
              set: (NN, nN) => {
                NN.checkCollisions = nN
              }
            },
            metadata: VN
          }, jN, TN), (0, tN.i)(null, null, HN, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: NN => "applyGravity" in NN,
              get: NN => NN.applyGravity,
              set: (NN, nN) => {
                NN.applyGravity = nN
              }
            },
            metadata: VN
          }, hN, RN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      GN = !1;
    GN || (GN = !0, (0, ZN.e)("BABYLON.FreeCamera", bN))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);