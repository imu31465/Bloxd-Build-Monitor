export const id = 342;
export const ids = [342];
export const modules = {
  43796: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => NU
    });
    var nU = eU(43581),
      FU = eU(43589),
      OU = eU(43547),
      pU = eU(43799),
      KU = eU(43836),
      TU = eU(43769),
      wU = eU(43673);
    let qU = (() => {
      var UU;
      let jU, eU, pU, KU, qU, uU, AU, lU, JU, WU, aU, zU = [],
        fU = [],
        tU = [],
        HU = [],
        DU = [],
        RU = [],
        LU = [],
        SU = [],
        cU = [],
        NU = [],
        XU = [],
        oU = [],
        EU = [],
        BU = [],
        ZU = [],
        rU = [],
        YU = [],
        IU = [],
        GU = [],
        hU = [],
        VU = [],
        yU = [];
      return UU = class {
        constructor() {
          this.keysUp = (0, nU.l)(this, zU, [38]), this.keysUpward = ((0, nU.l)(this, fU), (0, nU.l)(this, tU, [33])), this.keysDown = ((0, nU.l)(this, HU), (0, nU.l)(this, DU, [40])), this.keysDownward = ((0, nU.l)(this, RU), (0, nU.l)(this, LU, [34])), this.keysLeft = ((0, nU.l)(this, SU), (0, nU.l)(this, cU, [37])), this.keysRight = ((0, nU.l)(this, NU), (0, nU.l)(this, XU, [39])), this.rotationSpeed = ((0, nU.l)(this, oU), (0, nU.l)(this, EU, .5)), this.keysRotateLeft = ((0, nU.l)(this, BU), (0, nU.l)(this, ZU, [])), this.keysRotateRight = ((0, nU.l)(this, rU), (0, nU.l)(this, YU, [])), this.keysRotateUp = ((0, nU.l)(this, IU), (0, nU.l)(this, GU, [])), this.keysRotateDown = ((0, nU.l)(this, hU), (0, nU.l)(this, VU, [])), this._keys = ((0, nU.l)(this, yU), new Array)
        }
        attachControl(UU) {
          UU = wU.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.j_(), this._engine = this._scene.ZH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jU => {
            const eU = jU.event;
            if (!eU.metaKey)
              if (jU.type === TU.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(eU.keyCode) || -1 !== this.keysDown.indexOf(eU.keyCode) || -1 !== this.keysLeft.indexOf(eU.keyCode) || -1 !== this.keysRight.indexOf(eU.keyCode) || -1 !== this.keysUpward.indexOf(eU.keyCode) || -1 !== this.keysDownward.indexOf(eU.keyCode) || -1 !== this.keysRotateLeft.indexOf(eU.keyCode) || -1 !== this.keysRotateRight.indexOf(eU.keyCode) || -1 !== this.keysRotateUp.indexOf(eU.keyCode) || -1 !== this.keysRotateDown.indexOf(eU.keyCode)) {
                  -1 === this._keys.indexOf(eU.keyCode) && this._keys.push(eU.keyCode), UU || eU.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(eU.keyCode) || -1 !== this.keysDown.indexOf(eU.keyCode) || -1 !== this.keysLeft.indexOf(eU.keyCode) || -1 !== this.keysRight.indexOf(eU.keyCode) || -1 !== this.keysUpward.indexOf(eU.keyCode) || -1 !== this.keysDownward.indexOf(eU.keyCode) || -1 !== this.keysRotateLeft.indexOf(eU.keyCode) || -1 !== this.keysRotateRight.indexOf(eU.keyCode) || -1 !== this.keysRotateUp.indexOf(eU.keyCode) || -1 !== this.keysRotateDown.indexOf(eU.keyCode)) {
              const jU = this._keys.indexOf(eU.keyCode);
              jU >= 0 && this._keys.splice(jU, 1), UU || eU.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const UU = this.camera,
              jU = UU.movement.input,
              eU = jU.getEntry("keyboard", "translate"),
              nU = jU.getEntry("keyboard", "rotate"),
              FU = nU?.sensitivity ?? 1,
              pU = UU._localDirection.ceU(0, 0, 0);
            for (let OU = 0; OU < this._keys.length; OU++) {
              const jU = this._keys[OU]; - 1 !== this.keysLeft.indexOf(jU) ? pU.x -= 1 : -1 !== this.keysUp.indexOf(jU) ? pU.z += 1 : -1 !== this.keysRight.indexOf(jU) ? pU.x += 1 : -1 !== this.keysDown.indexOf(jU) ? pU.z -= 1 : -1 !== this.keysUpward.indexOf(jU) ? pU.y += 1 : -1 !== this.keysDownward.indexOf(jU) ? pU.y -= 1 : -1 !== this.keysRotateLeft.indexOf(jU) ? nU && (UU.cameraRotation.y -= this._getLocalRotation() * FU) : -1 !== this.keysRotateRight.indexOf(jU) ? nU && (UU.cameraRotation.y += this._getLocalRotation() * FU) : -1 !== this.keysRotateUp.indexOf(jU) ? nU && (UU.cameraRotation.x -= this._getLocalRotation() * FU) : -1 !== this.keysRotateDown.indexOf(jU) && nU && (UU.cameraRotation.x += this._getLocalRotation() * FU)
            }
            if (eU && (0 !== pU.x || 0 !== pU.y || 0 !== pU.z)) {
              const jU = UU._computeLocalCameraSpeed() * (eU.sensitivity ?? 1);
              pU.normalize().scaleInPlace(jU), UU.j_().useRightHandedSystem && (pU.z *= -1), UU.getViewMatrix().invertToRef(UU._cameraTransformMatrix), OU.s.TransformNormalToRef(pU, UU._cameraTransformMatrix, UU._transformedDirection), UU.cameraDirection.addInPlace(UU._transformedDirection)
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
        const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, FU.L)()], eU = [(0, FU.L)()], pU = [(0, FU.L)()], KU = [(0, FU.L)()], qU = [(0, FU.L)()], uU = [(0, FU.L)()], AU = [(0, FU.L)()], lU = [(0, FU.L)()], JU = [(0, FU.L)()], WU = [(0, FU.L)()], aU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUp" in UU,
            get: UU => UU.keysUp,
            set: (UU, jU) => {
              UU.keysUp = jU
            }
          },
          metadata: OU
        }, zU, fU), (0, nU.i)(null, null, eU, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUpward" in UU,
            get: UU => UU.keysUpward,
            set: (UU, jU) => {
              UU.keysUpward = jU
            }
          },
          metadata: OU
        }, tU, HU), (0, nU.i)(null, null, pU, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDown" in UU,
            get: UU => UU.keysDown,
            set: (UU, jU) => {
              UU.keysDown = jU
            }
          },
          metadata: OU
        }, DU, RU), (0, nU.i)(null, null, KU, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDownward" in UU,
            get: UU => UU.keysDownward,
            set: (UU, jU) => {
              UU.keysDownward = jU
            }
          },
          metadata: OU
        }, LU, SU), (0, nU.i)(null, null, qU, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysLeft" in UU,
            get: UU => UU.keysLeft,
            set: (UU, jU) => {
              UU.keysLeft = jU
            }
          },
          metadata: OU
        }, cU, NU), (0, nU.i)(null, null, uU, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRight" in UU,
            get: UU => UU.keysRight,
            set: (UU, jU) => {
              UU.keysRight = jU
            }
          },
          metadata: OU
        }, XU, oU), (0, nU.i)(null, null, AU, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: UU => "rotationSpeed" in UU,
            get: UU => UU.rotationSpeed,
            set: (UU, jU) => {
              UU.rotationSpeed = jU
            }
          },
          metadata: OU
        }, EU, BU), (0, nU.i)(null, null, lU, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateLeft" in UU,
            get: UU => UU.keysRotateLeft,
            set: (UU, jU) => {
              UU.keysRotateLeft = jU
            }
          },
          metadata: OU
        }, ZU, rU), (0, nU.i)(null, null, JU, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateRight" in UU,
            get: UU => UU.keysRotateRight,
            set: (UU, jU) => {
              UU.keysRotateRight = jU
            }
          },
          metadata: OU
        }, YU, IU), (0, nU.i)(null, null, WU, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateUp" in UU,
            get: UU => UU.keysRotateUp,
            set: (UU, jU) => {
              UU.keysRotateUp = jU
            }
          },
          metadata: OU
        }, GU, hU), (0, nU.i)(null, null, aU, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRotateDown" in UU,
            get: UU => UU.keysRotateDown,
            set: (UU, jU) => {
              UU.keysRotateDown = jU
            }
          },
          metadata: OU
        }, VU, yU), OU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OU
        })
      })(), UU
    })();
    KU.b.FreeCameraKeyboardMoveInput = qU;
    var uU = eU(43381),
      AU = eU(43766);
    let lU = (() => {
      var UU;
      let jU, eU, OU = [],
        pU = [],
        KU = [],
        TU = [];
      return UU = class {
        _applyPointerRotation(UU, jU) {
          this._pointerConditions.button = this._currentActiveButton;
          const eU = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!eU || "rotate" !== eU.interaction) return;
          const nU = eU.FQ ?? eU.sensitivity ?? 1 / this.angularSensibility,
            FU = eU.nC ?? eU.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += UU * nU, this.camera.cameraRotation.x += jU * FU
        }
        constructor() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = UU, this.buttons = (0, nU.l)(this, OU, [0, 1, 2]), this.angularSensibility = ((0, nU.l)(this, pU), (0, nU.l)(this, KU, 2e3)), this._pointerInput = (0, nU.l)(this, TU), this._previousPosition = null, this.onPointerMovedObservable = new uU.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(UU) {
          UU = wU.f.BackCompatCameraNoPreventDefault(arguments);
          const jU = this.camera.ZH(),
            eU = jU.getInputElement();
          this._pointerInput || (this._pointerInput = nU => {
            const FU = nU.event,
              OU = "touch" === FU.pointerType;
            if (!this.touchEnabled && OU) return;
            if (nU.type !== AU.c.POINTERMOVE && -1 === this.buttons.indexOf(FU.button)) return;
            const pU = FU.target;
            if (nU.type === AU.c.POINTERDOWN) {
              if (OU && -1 !== this._activePointerId || !OU && -1 !== this._currentActiveButton) return;
              this._activePointerId = FU.pointerId;
              try {
                pU?.setPointerCapture(FU.pointerId)
              } catch (KU) {} - 1 === this._currentActiveButton && (this._currentActiveButton = FU.button), this._previousPosition = {
                x: FU.clientX,
                y: FU.clientY
              }, UU || (FU.preventDefault(), eU && eU.focus()), jU.isPointerLock && this._onMouseMove && this._onMouseMove(nU.event)
            } else if (nU.type === AU.c.POINTERUP) {
              if (OU && this._activePointerId !== FU.pointerId || !OU && this._currentActiveButton !== FU.button) return;
              try {
                pU?.releasePointerCapture(FU.pointerId)
              } catch (KU) {}
              this._currentActiveButton = -1, this._previousPosition = null, UU || FU.preventDefault(), this._activePointerId = -1
            } else if (nU.type === AU.c.POINTERMOVE && (this._activePointerId === FU.pointerId || !OU))
              if (jU.isPointerLock && this._onMouseMove) this._onMouseMove(nU.event);
              else if (this._previousPosition) {
              const jU = this.camera._calculateHandednessMultiplier(),
                eU = (FU.clientX - this._previousPosition.x) * jU,
                nU = (FU.clientY - this._previousPosition.y) * jU;
              this._allowCameraRotation && this._applyPointerRotation(eU, nU), this.onPointerMovedObservable.notifyObservers({
                offsetX: eU,
                offsetY: nU
              }), this._previousPosition = {
                x: FU.clientX,
                y: FU.clientY
              }, UU || FU.preventDefault()
            }
          }), this._onMouseMove = eU => {
            if (!jU.isPointerLock) return;
            const nU = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(eU.movementX * nU, eU.movementY * nU), this._previousPosition = null, UU || eU.preventDefault()
          }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._pointerInput, AU.c.POINTERDOWN | AU.c.POINTERUP | AU.c.POINTERMOVE), eU && (this._contextMenuBind = UU => this.onContextMenu(UU), eU.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(UU) {
          UU.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const UU = this.camera.ZH().getInputElement();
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
        const wU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, FU.L)()], eU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: UU => "buttons" in UU,
            get: UU => UU.buttons,
            set: (UU, jU) => {
              UU.buttons = jU
            }
          },
          metadata: wU
        }, OU, pU), (0, nU.i)(null, null, eU, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "angularSensibility" in UU,
            get: UU => UU.angularSensibility,
            set: (UU, jU) => {
              UU.angularSensibility = jU
            }
          },
          metadata: wU
        }, KU, TU), wU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wU
        })
      })(), UU
    })();
    KU.b.FreeCameraMouseInput = lU;
    var JU = eU(43775);
    let WU = (() => {
      var UU;
      let jU, eU, OU, pU = [],
        KU = [],
        TU = [],
        qU = [],
        lU = [],
        WU = [];
      return UU = class {
        constructor() {
          this.wheelPrecisionX = (0, nU.l)(this, pU, 3), this.wheelPrecisionY = ((0, nU.l)(this, KU), (0, nU.l)(this, TU, 3)), this.wheelPrecisionZ = ((0, nU.l)(this, qU), (0, nU.l)(this, lU, 3)), this.onChangedObservable = ((0, nU.l)(this, WU), new uU.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(UU) {
          UU = wU.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = jU => {
            if (jU.type !== AU.c.POINTERWHEEL) return;
            const eU = jU.event,
              nU = eU.deltaMode === JU.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * nU * eU.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * nU * eU.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * nU * eU.deltaZ / this._normalize, eU.preventDefault && (UU || eU.preventDefault())
          }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._wheel, AU.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const wU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, FU.L)()], eU = [(0, FU.L)()], OU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionX" in UU,
            get: UU => UU.wheelPrecisionX,
            set: (UU, jU) => {
              UU.wheelPrecisionX = jU
            }
          },
          metadata: wU
        }, pU, KU), (0, nU.i)(null, null, eU, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionY" in UU,
            get: UU => UU.wheelPrecisionY,
            set: (UU, jU) => {
              UU.wheelPrecisionY = jU
            }
          },
          metadata: wU
        }, TU, qU), (0, nU.i)(null, null, OU, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecisionZ" in UU,
            get: UU => UU.wheelPrecisionZ,
            set: (UU, jU) => {
              UU.wheelPrecisionZ = jU
            }
          },
          metadata: wU
        }, lU, WU), wU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wU
        })
      })(), UU
    })();
    var aU;
    ! function(UU) {
      UU[UU.MoveRelative = 0] = "MoveRelative", UU[UU.RotateRelative = 1] = "RotateRelative", UU[UU.MoveScene = 2] = "MoveScene"
    }(aU || (aU = {}));
    let zU = (() => {
      var UU;
      let jU, eU, pU, KU, TU, wU, qU, uU, AU, lU = WU,
        JU = [];
      return UU = class extends lU {
        constructor() {
          super(...arguments), this.camera = (0, nU.l)(this, JU), this._moveRelative = OU.s.Zero(), this._rotateRelative = OU.s.Zero(), this._moveScene = OU.s.Zero(), this._wheelXAction = aU.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = aU.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(UU) {
          null === UU && this._wheelXAction !== aU.MoveRelative || (this._wheelXAction = aU.MoveRelative, this._wheelXActionCoordinate = UU)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== aU.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(UU) {
          null === UU && this._wheelYAction !== aU.MoveRelative || (this._wheelYAction = aU.MoveRelative, this._wheelYActionCoordinate = UU)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== aU.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(UU) {
          null === UU && this._wheelZAction !== aU.MoveRelative || (this._wheelZAction = aU.MoveRelative, this._wheelZActionCoordinate = UU)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== aU.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(UU) {
          null === UU && this._wheelXAction !== aU.RotateRelative || (this._wheelXAction = aU.RotateRelative, this._wheelXActionCoordinate = UU)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== aU.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(UU) {
          null === UU && this._wheelYAction !== aU.RotateRelative || (this._wheelYAction = aU.RotateRelative, this._wheelYActionCoordinate = UU)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== aU.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(UU) {
          null === UU && this._wheelZAction !== aU.RotateRelative || (this._wheelZAction = aU.RotateRelative, this._wheelZActionCoordinate = UU)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== aU.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(UU) {
          null === UU && this._wheelXAction !== aU.MoveScene || (this._wheelXAction = aU.MoveScene, this._wheelXActionCoordinate = UU)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== aU.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(UU) {
          null === UU && this._wheelYAction !== aU.MoveScene || (this._wheelYAction = aU.MoveScene, this._wheelYActionCoordinate = UU)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== aU.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(UU) {
          null === UU && this._wheelZAction !== aU.MoveScene || (this._wheelZAction = aU.MoveScene, this._wheelZActionCoordinate = UU)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== aU.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.RP(0), this._rotateRelative.RP(0), this._moveScene.RP(0), this._updateCamera(), this.camera.j_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const UU = OU.e.Zero();
          this.camera.getViewMatrix().invertToRef(UU);
          const jU = OU.s.Zero();
          OU.s.TransformNormalToRef(this._moveRelative, UU, jU), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(jU), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(UU, jU, eU) {
          if (0 === UU) return;
          if (null === jU || null === eU) return;
          let nU = null;
          switch (jU) {
            case aU.MoveRelative:
              nU = this._moveRelative;
              break;
            case aU.RotateRelative:
              nU = this._rotateRelative;
              break;
            case aU.MoveScene:
              nU = this._moveScene
          }
          switch (eU) {
            case 0:
              nU.set(UU, 0, 0);
              break;
            case 1:
              nU.set(0, UU, 0);
              break;
            case 2:
              nU.set(0, 0, UU)
          }
        }
      }, (() => {
        const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(lU[Symbol.metadata] ?? null) : void 0;
        jU = [(0, FU.L)()], eU = [(0, FU.L)()], pU = [(0, FU.L)()], KU = [(0, FU.L)()], TU = [(0, FU.L)()], wU = [(0, FU.L)()], qU = [(0, FU.L)()], uU = [(0, FU.L)()], AU = [(0, FU.L)()], (0, nU.i)(UU, null, jU, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXMoveRelative" in UU,
            set: (UU, jU) => {
              UU.wheelXMoveRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, eU, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYMoveRelative" in UU,
            set: (UU, jU) => {
              UU.wheelYMoveRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, pU, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZMoveRelative" in UU,
            set: (UU, jU) => {
              UU.wheelZMoveRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, KU, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXRotateRelative" in UU,
            set: (UU, jU) => {
              UU.wheelXRotateRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, TU, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYRotateRelative" in UU,
            set: (UU, jU) => {
              UU.wheelYRotateRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, wU, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZRotateRelative" in UU,
            set: (UU, jU) => {
              UU.wheelZRotateRelative = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, qU, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelXMoveScene" in UU,
            set: (UU, jU) => {
              UU.wheelXMoveScene = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, uU, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelYMoveScene" in UU,
            set: (UU, jU) => {
              UU.wheelYMoveScene = jU
            }
          },
          metadata: OU
        }, null, JU), (0, nU.i)(UU, null, AU, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelZMoveScene" in UU,
            set: (UU, jU) => {
              UU.wheelZMoveScene = jU
            }
          },
          metadata: OU
        }, null, JU), OU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OU
        })
      })(), UU
    })();
    KU.b.FreeCameraMouseWheelInput = zU;
    let fU = (() => {
      var UU;
      let jU, eU, pU = [],
        KU = [],
        TU = [],
        qU = [];
      return UU = class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = UU, this.touchAngularSensibility = (0, nU.l)(this, pU, 2e5), this.touchMoveSensibility = ((0, nU.l)(this, KU), (0, nU.l)(this, TU, 250)), this.singleFingerRotate = ((0, nU.l)(this, qU), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = wU.f.IsSafari()
        }
        attachControl(UU) {
          UU = wU.f.BackCompatCameraNoPreventDefault(arguments);
          let jU = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = eU => {
              const nU = eU.event,
                FU = "mouse" === nU.pointerType || this._isSafari && "undefined" === typeof nU.pointerType;
              if (this.allowMouse || !FU)
                if (eU.type === AU.c.POINTERDOWN) {
                  if (UU || nU.preventDefault(), this._pointerPressed.push(nU.pointerId), 1 !== this._pointerPressed.length) return;
                  jU = {
                    x: nU.clientX,
                    y: nU.clientY
                  }
                } else if (eU.type === AU.c.POINTERUP) {
                UU || nU.preventDefault();
                const eU = this._pointerPressed.indexOf(nU.pointerId);
                if (-1 === eU) return;
                if (this._pointerPressed.splice(eU, 1), 0 != eU) return;
                jU = null, this._offsetX = null, this._offsetY = null
              } else if (eU.type === AU.c.POINTERMOVE) {
                if (UU || nU.preventDefault(), !jU) return;
                if (0 != this._pointerPressed.indexOf(nU.pointerId)) return;
                this._offsetX = nU.clientX - jU.x, this._offsetY = -(nU.clientY - jU.y)
              }
            }), this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._pointerInput, AU.c.POINTERDOWN | AU.c.POINTERUP | AU.c.POINTERMOVE), this._onLostFocus) {
            const UU = this.camera.ZH().getInputElement();
            UU && UU.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const UU = this.camera.ZH().getInputElement();
              UU && UU.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const UU = this.camera,
            jU = UU.movement.input,
            eU = jU.getEntry("touch", "rotate"),
            nU = jU.getEntry("touch", "translate"),
            FU = UU._calculateHandednessMultiplier(),
            pU = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (eU) {
            const jU = eU.sensitivity ?? 1 / this.touchAngularSensibility;
            UU.cameraRotation.y = this._offsetX * FU * jU, pU && (UU.cameraRotation.x = -this._offsetY * FU * jU)
          }
          if (!pU && nU) {
            const jU = UU._computeLocalCameraSpeed(),
              eU = nU.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              FU = OU.n.mN[0];
            FU.ceU(0, 0, jU * this._offsetY * eU), OU.e.RotationYawPitchRollToRef(UU.rotation.y, UU.rotation.x, 0, UU._cameraRotationMatrix), OU.s.TransformCoordinatesToRef(FU, UU._cameraRotationMatrix, FU), UU.cameraDirection.addInPlace(FU)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, FU.L)()], eU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "touchAngularSensibility" in UU,
            get: UU => UU.touchAngularSensibility,
            set: (UU, jU) => {
              UU.touchAngularSensibility = jU
            }
          },
          metadata: OU
        }, pU, KU), (0, nU.i)(null, null, eU, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "touchMoveSensibility" in UU,
            get: UU => UU.touchMoveSensibility,
            set: (UU, jU) => {
              UU.touchMoveSensibility = jU
            }
          },
          metadata: OU
        }, TU, qU), OU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OU
        })
      })(), UU
    })();
    KU.b.FreeCameraTouchInput = fU;
    var tU, HU, DU, RU = eU(43429);
    class LU extends KU.c {
      constructor(UU) {
        super(UU), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new qU), this
      }
      addMouse() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new lU(UU), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new zU, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new fU), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(tU = LU.prototype).addDeviceOrientation ?? (tU.addDeviceOrientation = (0, RU.j)("FreeCameraInputsManager", "addDeviceOrientation")), (HU = LU.prototype).addVirtualJoystick ?? (HU.addVirtualJoystick = (0, RU.j)("FreeCameraInputsManager", "addVirtualJoystick")), (DU = LU.prototype).addGamepad ?? (DU.addGamepad = (0, RU.j)("FreeCameraInputsManager", "addGamepad"));
    var SU = eU(43443),
      cU = eU(43576);
    let NU = (() => {
        var UU;
        let jU, eU, KU, TU, qU = pU.b,
          uU = [],
          AU = [],
          lU = [],
          JU = [],
          WU = [],
          aU = [],
          zU = [],
          fU = [];
        return UU = class extends qU {
          get angularSensibility() {
            const UU = this.inputs.attached.mouse;
            return UU ? UU.angularSensibility : 0
          }
          set angularSensibility(UU) {
            const jU = this.inputs.attached.mouse;
            jU && (jU.angularSensibility = UU)
          }
          get keysUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUp : []
          }
          set keysUp(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysUp = UU)
          }
          get keysUpward() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUpward : []
          }
          set keysUpward(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysUpward = UU)
          }
          get keysDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDown : []
          }
          set keysDown(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysDown = UU)
          }
          get keysDownward() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDownward : []
          }
          set keysDownward(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysDownward = UU)
          }
          get keysLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysLeft : []
          }
          set keysLeft(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysLeft = UU)
          }
          get keysRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRight : []
          }
          set keysRight(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRight = UU)
          }
          get keysRotateLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateLeft : []
          }
          set keysRotateLeft(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRotateLeft = UU)
          }
          get keysRotateRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateRight : []
          }
          set keysRotateRight(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRotateRight = UU)
          }
          get keysRotateUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateUp : []
          }
          set keysRotateUp(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRotateUp = UU)
          }
          get keysRotateDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRotateDown : []
          }
          set keysRotateDown(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRotateDown = UU)
          }
          constructor(UU, jU, eU) {
            var FU;
            super(UU, jU, eU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), FU = this, this.ellipsoid = (0, nU.l)(this, uU, new OU.s(.5, 1, .5)), this.ellipsoidOffset = ((0, nU.l)(this, AU), (0, nU.l)(this, lU, new OU.s(0, 0, 0))), this.checkCollisions = ((0, nU.l)(this, JU), (0, nU.l)(this, WU, !1)), this.applyGravity = ((0, nU.l)(this, aU), (0, nU.l)(this, zU, !1)), this.inputs = (0, nU.l)(this, fU), this._needMoveForGravity = !1, this._oldPosition = OU.s.Zero(), this._diffPosition = OU.s.Zero(), this._newPosition = OU.s.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(UU, jU) {
              let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              FU._newPosition.Ix(jU), FU._newPosition.subtractToRef(FU._oldPosition, FU._diffPosition), FU._diffPosition.length() > SU.b.CollisionsEpsilon && (FU.position.addToRef(FU._diffPosition, FU._deferredPositionUpdate), FU._deferOnly ? FU._deferredUpdated = !0 : FU.position.Ix(FU._deferredPositionUpdate), FU.WJ && eU && FU.WJ(eU))
            }, this.inputs = new LU(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(UU, jU) {
            jU = wU.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(jU)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new OU.s(0, 0, 0), this.cameraRotation = new OU.p(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(UU) {
            this._collisionMask = isNaN(UU) ? -1 : UU
          }
          _collideWithWorld(UU) {
            let jU;
            jU = this.parent ? OU.s.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, jU.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const eU = this.j_().collisionCoordinator;
            this._collider || (this._collider = eU.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let nU = UU;
            this.applyGravity && (nU = UU.add(this.j_().gravity)), eU.getNewPosition(this._oldPosition, nU, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = OU.s.Zero(), this._transformedDirection = OU.s.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.j_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(qU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, FU.I)()], eU = [(0, FU.I)()], KU = [(0, FU.L)()], TU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: UU => "ellipsoid" in UU,
              get: UU => UU.ellipsoid,
              set: (UU, jU) => {
                UU.ellipsoid = jU
              }
            },
            metadata: OU
          }, uU, AU), (0, nU.i)(null, null, eU, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "ellipsoidOffset" in UU,
              get: UU => UU.ellipsoidOffset,
              set: (UU, jU) => {
                UU.ellipsoidOffset = jU
              }
            },
            metadata: OU
          }, lU, JU), (0, nU.i)(null, null, KU, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: UU => "checkCollisions" in UU,
              get: UU => UU.checkCollisions,
              set: (UU, jU) => {
                UU.checkCollisions = jU
              }
            },
            metadata: OU
          }, WU, aU), (0, nU.i)(null, null, TU, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: UU => "applyGravity" in UU,
              get: UU => UU.applyGravity,
              set: (UU, jU) => {
                UU.applyGravity = jU
              }
            },
            metadata: OU
          }, zU, fU), OU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: OU
          })
        })(), UU
      })(),
      XU = !1;
    XU || (XU = !0, (0, cU.d)("BABYLON.FreeCamera", NU))
  },
  44027: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => DU,
      c: () => SU
    });
    var nU = eU(43614),
      FU = eU(43723),
      OU = eU(43974),
      pU = eU(44031),
      KU = eU(43867),
      TU = eU(43602),
      wU = eU(43666),
      qU = eU(43547),
      uU = eU(43932),
      AU = eU(43923),
      lU = eU(43910),
      JU = eU(43907),
      WU = eU(43944);
    const aU = {
      effect: null,
      subMesh: null
    };
    class zU extends AU.e {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(UU, jU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new qU.e, this._cachedWorldViewProjectionMatrix = new qU.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = eU, this._options = {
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
          ...nU
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(UU) {
        this._shaderPath = UU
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
      _checkUniform(UU) {
        -1 === this._options.uniforms.indexOf(UU) && this._options.uniforms.push(UU)
      }
      setTexture(UU, jU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._textures[UU] = jU, this
      }
      setInternalTexture(UU, jU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._internalTextures[UU] = jU, this
      }
      removeTexture(UU) {
        delete this._textures[UU]
      }
      setTextureArray(UU, jU) {
        return -1 === this._options.samplers.indexOf(UU) && this._options.samplers.push(UU), this._checkUniform(UU), this._textureArrays[UU] = jU, this
      }
      setExternalTexture(UU, jU) {
        return -1 === this._options.externalTextures.indexOf(UU) && this._options.externalTextures.push(UU), this._externalTextures[UU] = jU, this
      }
      setFloat(UU, jU) {
        return this._checkUniform(UU), this._floats[UU] = jU, this
      }
      setInt(UU, jU) {
        return this._checkUniform(UU), this._ints[UU] = jU, this
      }
      setUInt(UU, jU) {
        return this._checkUniform(UU), this._uints[UU] = jU, this
      }
      setFloats(UU, jU) {
        return this._checkUniform(UU), this._floatsArrays[UU] = jU, this
      }
      setColor3(UU, jU) {
        return this._checkUniform(UU), this._colors3[UU] = jU, this
      }
      setColor3Array(UU, jU) {
        return this._checkUniform(UU), this._colors3Arrays[UU] = jU.reduce(((UU, jU) => (UU.push(jU.r, jU.g, jU.b), UU)), []), this
      }
      setColor4(UU, jU) {
        return this._checkUniform(UU), this._colors4[UU] = jU, this
      }
      setColor4Array(UU, jU) {
        return this._checkUniform(UU), this._colors4Arrays[UU] = jU.reduce(((UU, jU) => (UU.push(jU.r, jU.g, jU.b, jU.a), UU)), []), this
      }
      setVector2(UU, jU) {
        return this._checkUniform(UU), this._vectors2[UU] = jU, this
      }
      setVector3(UU, jU) {
        return this._checkUniform(UU), this._vectors3[UU] = jU, this
      }
      setVector4(UU, jU) {
        return this._checkUniform(UU), this._vectors4[UU] = jU, this
      }
      setQuaternion(UU, jU) {
        return this._checkUniform(UU), this._quaternions[UU] = jU, this
      }
      setQuaternionArray(UU, jU) {
        return this._checkUniform(UU), this._quaternionsArrays[UU] = jU.reduce(((UU, jU) => (jU.toArray(UU, UU.length), UU)), []), this
      }
      setMatrix(UU, jU) {
        return this._checkUniform(UU), this._matrices[UU] = jU, this
      }
      setMatrices(UU, jU) {
        this._checkUniform(UU);
        const eU = new Float32Array(16 * jU.length);
        for (let nU = 0; nU < jU.length; nU++) {
          jU[nU].copyToArray(eU, 16 * nU)
        }
        return this._matrixArrays[UU] = eU, this
      }
      setMatrix3x3(UU, jU) {
        return this._checkUniform(UU), this._matrices3x3[UU] = jU, this
      }
      setMatrix2x2(UU, jU) {
        return this._checkUniform(UU), this._matrices2x2[UU] = jU, this
      }
      setArray2(UU, jU) {
        return this._checkUniform(UU), this._vectors2Arrays[UU] = jU, this
      }
      setArray3(UU, jU) {
        return this._checkUniform(UU), this._vectors3Arrays[UU] = jU, this
      }
      setArray4(UU, jU) {
        return this._checkUniform(UU), this._vectors4Arrays[UU] = jU, this
      }
      setUniformBuffer(UU, jU) {
        return -1 === this._options.uniformBuffers.indexOf(UU) && this._options.uniformBuffers.push(UU), this._uniformBuffers[UU] = jU, this
      }
      setTextureSampler(UU, jU) {
        return -1 === this._options.samplerObjects.indexOf(UU) && this._options.samplerObjects.push(UU), this._textureSamplers[UU] = jU, this
      }
      setStorageBuffer(UU, jU) {
        return -1 === this._options.storageBuffers.indexOf(UU) && this._options.storageBuffers.push(UU), this._storageBuffers[UU] = jU, this
      }
      setDefine(UU, jU) {
        const eU = UU.trimEnd() + " ",
          nU = this.options.defines.findIndex((jU => jU === UU || jU.startsWith(eU)));
        return nU >= 0 && this.options.defines.splice(nU, 1), ("boolean" !== typeof jU || jU) && this.options.defines.push(eU + jU), this
      }
      isReadyForSubMesh(UU, jU, eU) {
        return this.isReady(UU, eU, jU)
      }
      isReady(UU, jU, eU) {
        const nU = eU && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const UU = nU ? eU._drawWrapper : this._drawWrapper;
          if (UU.effect && UU._wasPreviouslyReady && UU._wasPreviouslyUsingInstances === jU) return !0
        }
        const OU = this.j_(),
          pU = OU.ZH(),
          KU = [],
          TU = [];
        let qU = null,
          AU = this._shaderPath,
          zU = this._options.uniforms,
          fU = this._options.uniformBuffers,
          tU = this._options.samplers;
        pU.getCaps().multiview && OU.activeCamera && OU.activeCamera.outputRenderTarget && OU.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, KU.push("#define MULTIVIEW"), -1 !== zU.indexOf("viewProjection") && -1 === zU.indexOf("viewProjectionR") && zU.push("viewProjectionR"));
        for (let FU = 0; FU < this._options.defines.length; FU++) {
          const UU = 0 === this._options.defines[FU].indexOf("#define") ? this._options.defines[FU] : `#define ${this._options.defines[FU]}`;
          KU.push(UU)
        }
        for (let FU = 0; FU < this._options.attributes.length; FU++) TU.push(this._options.attributes[FU]);
        if (UU && UU.isVerticesDataPresent(FU.l.ColorKind) && (-1 === TU.indexOf(FU.l.ColorKind) && TU.push(FU.l.ColorKind), KU.push("#define VERTEXCOLOR")), jU && (KU.push("#define INSTANCES"), (0, JU.sb)(TU, this._materialHelperNeedsPreviousMatrices), UU?.hasThinInstances && (KU.push("#define THIN_INSTANCES"), UU && UU.isVerticesDataPresent(FU.l.ColorInstanceKind) && (TU.push(FU.l.ColorInstanceKind), KU.push("#define INSTANCESCOLOR")))), UU && UU.useBones && UU.computeBonesUsingShaders && UU.skeleton) {
          TU.push(FU.l.MatricesIndicesKind), TU.push(FU.l.MatricesWeightsKind), UU.numBoneInfluencers > 4 && (TU.push(FU.l.MatricesIndicesExtraKind), TU.push(FU.l.MatricesWeightsExtraKind));
          const jU = UU.skeleton;
          KU.push("#define NUM_BONE_INFLUENCERS " + UU.numBoneInfluencers), qU = new uU.d, qU.addCPUSkinningFallback(0, UU), jU.isUsingTextureForMatrices ? (KU.push("#define BONETEXTURE"), -1 === zU.indexOf("boneTextureInfo") && zU.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (KU.push("#define BonesPerMesh " + (jU.bones.length + 1)), -1 === zU.indexOf("mBones") && zU.push("mBones"))
        } else KU.push("#define NUM_BONE_INFLUENCERS 0");
        let HU = 0;
        const DU = UU ? UU.morphTargetManager : null;
        if (DU) {
          const jU = -1 !== KU.indexOf("#define UV1"),
            eU = -1 !== KU.indexOf("#define UV2"),
            nU = -1 !== KU.indexOf("#define TANGENT"),
            FU = -1 !== KU.indexOf("#define NORMAL"),
            OU = -1 !== KU.indexOf("#define VERTEXCOLOR");
          HU = (0, JU.N)(DU, KU, TU, UU, !0, FU, nU, jU, eU, OU), DU.isUsingTextureForTargets && (-1 === zU.indexOf("morphTargetTextureIndices") && zU.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), HU > 0 && (zU = zU.slice(), zU.push("morphTargetInfluences"), zU.push("morphTargetCount"), zU.push("morphTargetTextureInfo"), zU.push("morphTargetTextureIndices"))
        } else KU.push("#define NUM_MORPH_INFLUENCERS 0");
        if (UU) {
          const eU = UU.bakedVertexAnimationManager;
          eU && eU.isEnabled && (KU.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === zU.indexOf("bakedVertexAnimationSettings") && zU.push("bakedVertexAnimationSettings"), -1 === zU.indexOf("bakedVertexAnimationTextureSizeInverted") && zU.push("bakedVertexAnimationTextureSizeInverted"), -1 === zU.indexOf("bakedVertexAnimationTime") && zU.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), jU && TU.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const FU in this._textures)
          if (!this._textures[FU].isReady()) return !1;
        for (const FU in this._internalTextures)
          if (!this._internalTextures[FU].isReady) return !1;
        UU && this.needAlphaTestingForMesh(UU) && KU.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, lU.e)(zU), (0, lU.n)(this, OU, KU)), OU.fogEnabled && UU?.applyFog && OU.fogMode !== wU.f.FOGMODE_NONE && (KU.push("#define FOG"), -1 === zU.indexOf("view") && zU.push("view"), -1 === zU.indexOf("vFogInfos") && zU.push("vFogInfos"), -1 === zU.indexOf("vFogColor") && zU.push("vFogColor")), this._useLogarithmicDepth && (KU.push("#define LOGARITHMICDEPTH"), -1 === zU.indexOf("logarithmicDepthConstant") && zU.push("logarithmicDepthConstant"));
        const RU = eU ? eU.getRenderingMesh() : UU;
        if (RU && this.useVertexPulling) {
          const UU = RU.geometry;
          UU && (this._vertexPullingMetadata = (0, WU.f)(UU), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((UU, jU) => {
            zU.push(`vp_${jU}_info`)
          }))), KU.push("#define USE_VERTEX_PULLING");
          const jU = RU.geometry?.getIndexBuffer();
          jU && !RU.isUnIndexed && (KU.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), jU.is32Bits && KU.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (zU = zU.slice(), fU = fU.slice(), tU = tU.slice(), AU = this.customShaderNameResolve(this.name, zU, fU, tU, KU, TU));
        const LU = nU ? eU._getDrawWrapper(void 0, !0) : this._drawWrapper,
          SU = LU?.effect ?? null,
          cU = LU?.defines ?? null,
          NU = KU.join("\n");
        let XU = SU;
        return cU !== NU && (XU = pU.createEffect(AU, {
          attributes: TU,
          uniformsNames: zU,
          uniformBuffersNames: fU,
          samplers: tU,
          defines: NU,
          fallbacks: qU,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: HU
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, pU), nU ? eU.setEffect(XU, NU, this._materialContext) : LU && LU.setEffect(XU, NU), this._onEffectCreatedObservable && (aU.effect = XU, aU.subMesh = eU ?? UU?.FX[0] ?? null, this._onEffectCreatedObservable.notifyObservers(aU))), LU._wasPreviouslyUsingInstances = !!jU, !!XU?.isReady() && (SU !== XU && OU.resetCachedMaterial(), LU._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(UU, jU) {
        const eU = jU ?? this.getEffect();
        if (!eU) return;
        const nU = this._options.uniforms; - 1 !== nU.indexOf("world") && eU.setMatrix("world", UU);
        const FU = this.j_(); - 1 !== nU.indexOf("worldView") && (UU.multiplyToRef(FU.getViewMatrix(), this._cachedWorldViewMatrix), eU.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== nU.indexOf("worldViewProjection") && (UU.multiplyToRef(FU.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), eU.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== nU.indexOf("view") && eU.setMatrix("view", FU.getViewMatrix())
      }
      bindForSubMesh(UU, jU, eU) {
        this.bind(UU, jU, eU._drawWrapperOverride?.effect, eU)
      }
      bind(UU, jU, eU, nU) {
        const FU = nU && this._storeEffectOnSubMeshes,
          OU = eU ?? (FU ? nU.effect : this.getEffect());
        if (!OU) return;
        const pU = this.j_();
        this._activeEffect = OU, this.bindOnlyWorldMatrix(UU, eU);
        const KU = this._options.uniformBuffers;
        let TU = !1;
        if (OU && KU && KU.length > 0 && pU.ZH().supportsUniformBuffers)
          for (let qU = 0; qU < KU.length; ++qU) {
            switch (KU[qU]) {
              case "Mesh":
                jU && (jU.getMeshUniformBuffer().bindToEffect(OU, "Mesh"), jU.transferToEffect(UU));
                break;
              case "Scene":
                (0, JU.s)(OU, pU.getSceneUniformBuffer()), pU.finalizeSceneUbo(), TU = !0
            }
          }
        const wU = jU && FU ? this._mustRebind(pU, OU, nU, jU.visibility) : pU.getCachedMaterial() !== this;
        if (OU && wU) {
          let UU;
          for (UU in TU || -1 === this._options.uniforms.indexOf("view") || OU.setMatrix("view", pU.getViewMatrix()), TU || -1 === this._options.uniforms.indexOf("projection") || OU.setMatrix("projection", pU.getProjectionMatrix()), TU || -1 === this._options.uniforms.indexOf("viewProjection") || (OU.setMatrix("viewProjection", pU.getTransformMatrix()), this._multiview && OU.setMatrix("viewProjectionR", pU._transformMatrixR)), pU.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && OU.setVector3("cameraPosition", pU.activeCamera.globalPosition), (0, JU.d)(jU, OU), (0, lU.g)(OU, this, pU), this._vertexPullingMetadata && (0, WU.b)(OU, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, JU.m)(FU ? nU.materialDefines : OU.defines, OU, pU), jU && (0, JU.f)(pU, jU, OU), this._textures) OU.setTexture(UU, this._textures[UU]);
          for (UU in this._internalTextures) OU._bindTexture(UU, this._internalTextures[UU]);
          for (UU in this._textureArrays) OU.setTextureArray(UU, this._textureArrays[UU]);
          for (UU in this._ints) OU.setInt(UU, this._ints[UU]);
          for (UU in this._uints) OU.setUInt(UU, this._uints[UU]);
          for (UU in this._floats) OU.setFloat(UU, this._floats[UU]);
          for (UU in this._floatsArrays) OU.setArray(UU, this._floatsArrays[UU]);
          for (UU in this._colors3) OU.setColor3(UU, this._colors3[UU]);
          for (UU in this._colors3Arrays) OU.setArray3(UU, this._colors3Arrays[UU]);
          for (UU in this._colors4) {
            const jU = this._colors4[UU];
            OU.setFloat4(UU, jU.r, jU.g, jU.b, jU.a)
          }
          for (UU in this._colors4Arrays) OU.setArray4(UU, this._colors4Arrays[UU]);
          for (UU in this._vectors2) OU.setVector2(UU, this._vectors2[UU]);
          for (UU in this._vectors3) OU.setVector3(UU, this._vectors3[UU]);
          for (UU in this._vectors4) OU.setVector4(UU, this._vectors4[UU]);
          for (UU in this._quaternions) OU.setQuaternion(UU, this._quaternions[UU]);
          for (UU in this._matrices) OU.setMatrix(UU, this._matrices[UU]);
          for (UU in this._matrixArrays) OU.setMatrices(UU, this._matrixArrays[UU]);
          for (UU in this._matrices3x3) OU.setMatrix3x3(UU, this._matrices3x3[UU]);
          for (UU in this._matrices2x2) OU.setMatrix2x2(UU, this._matrices2x2[UU]);
          for (UU in this._vectors2Arrays) OU.setArray2(UU, this._vectors2Arrays[UU]);
          for (UU in this._vectors3Arrays) OU.setArray3(UU, this._vectors3Arrays[UU]);
          for (UU in this._vectors4Arrays) OU.setArray4(UU, this._vectors4Arrays[UU]);
          for (UU in this._quaternionsArrays) OU.setArray4(UU, this._quaternionsArrays[UU]);
          for (UU in this._uniformBuffers) {
            const jU = this._uniformBuffers[UU].getBuffer();
            jU && OU.bindUniformBuffer(jU, UU)
          }
          const eU = pU.ZH(),
            KU = eU.setExternalTexture;
          if (KU)
            for (UU in this._externalTextures) KU.call(eU, UU, this._externalTextures[UU]);
          const wU = eU.setTextureSampler;
          if (wU)
            for (UU in this._textureSamplers) wU.call(eU, UU, this._textureSamplers[UU]);
          const qU = eU.setStorageBuffer;
          if (qU)
            for (UU in this._storageBuffers) qU.call(eU, UU, this._storageBuffers[UU])
        }
        if (OU && jU && (wU || !this.isFrozen)) {
          (0, JU.p)(jU, OU), jU.morphTargetManager && jU.morphTargetManager.isUsingTextureForTargets && jU.morphTargetManager._bind(OU);
          const UU = jU.bakedVertexAnimationManager;
          if (UU && UU.isEnabled) {
            const UU = FU ? nU._drawWrapper : this._drawWrapper;
            jU.bakedVertexAnimationManager?.bind(OU, !!UU._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(jU, OU, nU)
      }
      getActiveTextures() {
        const UU = super.getActiveTextures();
        for (const jU in this._textures) UU.push(this._textures[jU]);
        for (const jU in this._textureArrays) {
          const eU = this._textureArrays[jU];
          for (let jU = 0; jU < eU.length; jU++) UU.push(eU[jU])
        }
        return UU
      }
      hasTexture(UU) {
        if (super.hasTexture(UU)) return !0;
        for (const eU in this._textures)
          if (this._textures[eU] === UU) return !0;
        const jU = UU.getInternalTexture();
        for (const eU in this._internalTextures)
          if (this._internalTextures[eU] === jU) return !0;
        for (const eU in this._textureArrays) {
          const jU = this._textureArrays[eU];
          for (let eU = 0; eU < jU.length; eU++)
            if (jU[eU] === UU) return !0
        }
        return !1
      }
      clone(UU) {
        const jU = TU.b.Clone((() => new zU(UU, this.j_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        jU.name = UU, jU.id = UU, "object" === typeof jU._shaderPath && (jU._shaderPath = {
          ...jU._shaderPath
        }), this._options = {
          ...this._options
        };
        const eU = Object.keys(this._options);
        for (const nU of eU) {
          const UU = this._options[nU];
          Array.isArray(UU) && (this._options[nU] = UU.slice(0))
        }
        this.stencil.copyTo(jU.stencil);
        for (const nU in this._textures) jU.setTexture(nU, this._textures[nU]);
        for (const nU in this._internalTextures) jU.setInternalTexture(nU, this._internalTextures[nU]);
        for (const nU in this._textureArrays) jU.setTextureArray(nU, this._textureArrays[nU]);
        for (const nU in this._externalTextures) jU.setExternalTexture(nU, this._externalTextures[nU]);
        for (const nU in this._ints) jU.setInt(nU, this._ints[nU]);
        for (const nU in this._uints) jU.setUInt(nU, this._uints[nU]);
        for (const nU in this._floats) jU.setFloat(nU, this._floats[nU]);
        for (const nU in this._floatsArrays) jU.setFloats(nU, this._floatsArrays[nU]);
        for (const nU in this._colors3) jU.setColor3(nU, this._colors3[nU]);
        for (const nU in this._colors3Arrays) jU._colors3Arrays[nU] = this._colors3Arrays[nU];
        for (const nU in this._colors4) jU.setColor4(nU, this._colors4[nU]);
        for (const nU in this._colors4Arrays) jU._colors4Arrays[nU] = this._colors4Arrays[nU];
        for (const nU in this._vectors2) jU.setVector2(nU, this._vectors2[nU]);
        for (const nU in this._vectors3) jU.setVector3(nU, this._vectors3[nU]);
        for (const nU in this._vectors4) jU.setVector4(nU, this._vectors4[nU]);
        for (const nU in this._quaternions) jU.setQuaternion(nU, this._quaternions[nU]);
        for (const nU in this._quaternionsArrays) jU._quaternionsArrays[nU] = this._quaternionsArrays[nU];
        for (const nU in this._matrices) jU.setMatrix(nU, this._matrices[nU]);
        for (const nU in this._matrixArrays) jU._matrixArrays[nU] = this._matrixArrays[nU].slice();
        for (const nU in this._matrices3x3) jU.setMatrix3x3(nU, this._matrices3x3[nU]);
        for (const nU in this._matrices2x2) jU.setMatrix2x2(nU, this._matrices2x2[nU]);
        for (const nU in this._vectors2Arrays) jU.setArray2(nU, this._vectors2Arrays[nU]);
        for (const nU in this._vectors3Arrays) jU.setArray3(nU, this._vectors3Arrays[nU]);
        for (const nU in this._vectors4Arrays) jU.setArray4(nU, this._vectors4Arrays[nU]);
        for (const nU in this._uniformBuffers) jU.setUniformBuffer(nU, this._uniformBuffers[nU]);
        for (const nU in this._textureSamplers) jU.setTextureSampler(nU, this._textureSamplers[nU]);
        for (const nU in this._storageBuffers) jU.setStorageBuffer(nU, this._storageBuffers[nU]);
        return jU
      }
      dispose(UU, jU, eU) {
        if (jU) {
          let UU;
          for (UU in this._textures) this._textures[UU].dispose();
          for (UU in this._internalTextures) this._internalTextures[UU].dispose();
          for (UU in this._textureArrays) {
            const jU = this._textureArrays[UU];
            for (let UU = 0; UU < jU.length; UU++) jU[UU].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(UU, jU, eU)
      }
      serialize() {
        const UU = TU.b.Serialize(this);
        let jU;
        for (jU in UU.customType = "BABYLON.ShaderMaterial", UU.uniqueId = this.uniqueId, UU.options = this._options, UU.shaderPath = this._shaderPath, UU.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, UU.stencil = this.stencil.serialize(), UU.textures = {}, this._textures) UU.textures[jU] = this._textures[jU].serialize();
        for (jU in UU.textureArrays = {}, this._textureArrays) {
          UU.textureArrays[jU] = [];
          const eU = this._textureArrays[jU];
          for (let nU = 0; nU < eU.length; nU++) UU.textureArrays[jU].push(eU[nU].serialize())
        }
        for (jU in UU.ints = {}, this._ints) UU.ints[jU] = this._ints[jU];
        for (jU in UU.uints = {}, this._uints) UU.uints[jU] = this._uints[jU];
        for (jU in UU.floats = {}, this._floats) UU.floats[jU] = this._floats[jU];
        for (jU in UU.floatsArrays = {}, this._floatsArrays) UU.floatsArrays[jU] = this._floatsArrays[jU];
        for (jU in UU.colors3 = {}, this._colors3) {
          const eU = this._colors3[jU];
          UU.colors3[jU] = [eU.r, eU.g, eU.b]
        }
        for (jU in UU.colors3Arrays = {}, this._colors3Arrays) UU.colors3Arrays[jU] = this._colors3Arrays[jU];
        for (jU in UU.colors4 = {}, this._colors4) {
          const eU = this._colors4[jU];
          UU.colors4[jU] = [eU.r, eU.g, eU.b, eU.a]
        }
        for (jU in UU.colors4Arrays = {}, this._colors4Arrays) UU.colors4Arrays[jU] = this._colors4Arrays[jU];
        for (jU in UU.vectors2 = {}, this._vectors2) {
          const eU = this._vectors2[jU];
          UU.vectors2[jU] = [eU.x, eU.y]
        }
        for (jU in UU.vectors3 = {}, this._vectors3) {
          const eU = this._vectors3[jU];
          UU.vectors3[jU] = [eU.x, eU.y, eU.z]
        }
        for (jU in UU.vectors4 = {}, this._vectors4) {
          const eU = this._vectors4[jU];
          UU.vectors4[jU] = [eU.x, eU.y, eU.z, eU.w]
        }
        for (jU in UU.quaternions = {}, this._quaternions) UU.quaternions[jU] = this._quaternions[jU].DeU();
        for (jU in UU.matrices = {}, this._matrices) UU.matrices[jU] = this._matrices[jU].DeU();
        for (jU in UU.matrixArray = {}, this._matrixArrays) UU.matrixArray[jU] = this._matrixArrays[jU];
        for (jU in UU.matrices3x3 = {}, this._matrices3x3) UU.matrices3x3[jU] = this._matrices3x3[jU];
        for (jU in UU.matrices2x2 = {}, this._matrices2x2) UU.matrices2x2[jU] = this._matrices2x2[jU];
        for (jU in UU.vectors2Arrays = {}, this._vectors2Arrays) UU.vectors2Arrays[jU] = this._vectors2Arrays[jU];
        for (jU in UU.vectors3Arrays = {}, this._vectors3Arrays) UU.vectors3Arrays[jU] = this._vectors3Arrays[jU];
        for (jU in UU.vectors4Arrays = {}, this._vectors4Arrays) UU.vectors4Arrays[jU] = this._vectors4Arrays[jU];
        for (jU in UU.quaternionsArrays = {}, this._quaternionsArrays) UU.quaternionsArrays[jU] = this._quaternionsArrays[jU];
        return UU
      }
    }
    zU.SnippetUrl = "https://snippet.babylonjs.com";
    var fU, tU, HU = eU(43429);
    class DU extends OU.c {
      _isShaderMaterial(UU) {
        return !!UU && "ShaderMaterial" === UU.getClassName()
      }
      constructor(UU) {
        let jU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          OU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          KU = arguments.length > 7 ? arguments[7] : void 0;
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = OU, this.useVertexAlpha = pU, this.color = new nU.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, jU && (this.color = jU.color.clone(), this.alpha = jU.alpha, this.useVertexColor = jU.useVertexColor, this.useVertexAlpha = jU.useVertexAlpha), this.intersectionThreshold = .1;
        const TU = {
          attributes: [FU.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? TU.defines.push("#define VERTEXALPHA") : TU.needAlphaBlending = !1, this.useVertexColor ? (TU.defines.push("#define VERTEXCOLOR"), TU.attributes.push(FU.l.ColorKind)) : (TU.uniforms.push("color"), this._color4 = new nU.g), KU) this.material = KU;
        else {
          this.j_().ZH().isWebGPU && !DU.ForceGLSL && (this._shaderLanguage = 1), TU.shaderLanguage = this._shaderLanguage, TU.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([eU.e(401).then((() => eU(56665))), eU.e(404).then((() => eU(56672)))]) : await Promise.all([eU.e(391).then((() => eU(56681))), eU.e(394).then((() => eU(56690)))])
          };
          const UU = new zU("colorShader", this.j_(), "color", TU, !1);
          UU.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(UU)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(UU) {
        const jU = this.material;
        if (jU === UU) return;
        const eU = jU && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(UU), eU && jU?.dispose()
      }
      _setInternalMaterial(UU) {
        this._setMaterial(UU), this.material && (this.material.fillMode = KU.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(UU) {}
      _bind(UU, jU) {
        if (!this._geometry) return this;
        const eU = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jU, eU) : this._geometry._bind(jU, eU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: UU,
            g: jU,
            b: eU
          } = this.color;
          this._color4.set(UU, jU, eU, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(UU, jU, eU) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const nU = this.j_().ZH();
        return this._unIndexed ? nU.drawArraysType(KU.e.LineListDrawMode, UU.verticesStart, UU.verticesCount, eU) : nU.drawElementsType(KU.e.LineListDrawMode, UU.indexStart, UU.indexCount, eU), this
      }
      dispose(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jU) && this.material?.dispose(!1, !1, !0), super.dispose(UU)
      }
      clone(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        if (jU && void 0 === jU._addToSceneRootNodes) {
          const eU = jU;
          return eU.source = this, new DU(UU, this.j_(), eU.parent, eU.source, eU.doNotCloneChildren)
        }
        return new DU(UU, this.j_(), jU, this, eU)
      }
      createInstance(UU) {
        const jU = new RU(UU, this);
        if (this.PnU) {
          jU.PnU = {};
          for (const UU in this.PnU) jU.PnU[UU] = this.PnU[UU]
        }
        return jU
      }
      serialize(UU) {
        super.serialize(UU), UU.color = this.color.DeU(), UU.alpha = this.alpha
      }
      static Parse(UU, jU) {
        const eU = new DU(UU.name, jU);
        return eU.color = nU.c.FromArray(UU.color), eU.alpha = UU.alpha, eU
      }
    }
    DU.ForceGLSL = !1;
    class RU extends pU.b {
      constructor(UU, jU) {
        super(UU, jU), this.intersectionThreshold = jU.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let LU = !1;

    function SU() {
      LU || (LU = !0, OU.c._LinesMeshParser = (UU, jU) => DU.Parse(UU, jU))
    }(fU = DU.prototype).enableEdgesRendering ?? (fU.enableEdgesRendering = (0, HU.j)("LinesMesh", "enableEdgesRendering")), (tU = RU.prototype).enableEdgesRendering ?? (tU.enableEdgesRendering = (0, HU.j)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);