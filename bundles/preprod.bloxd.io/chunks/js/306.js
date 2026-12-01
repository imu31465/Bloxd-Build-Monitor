export const id = 306;
export const ids = [306];
export const modules = {
  43001: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => QF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(43010),
      tF = pF(43030),
      KF = pF(42978),
      zF = pF(42910);
    let CF = (() => {
      var FF;
      let jF, pF, WF, tF, CF, qF, gF, iF, lF, sF, ZF, yF = [],
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        XF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [];
      return FF = class {
        constructor() {
          this.keysUp = (0, HF.k)(this, yF, [38]), this.keysUpward = ((0, HF.k)(this, JF), (0, HF.k)(this, RF, [33])), this.keysDown = ((0, HF.k)(this, DF), (0, HF.k)(this, hF, [40])), this.keysDownward = ((0, HF.k)(this, bF), (0, HF.k)(this, OF, [34])), this.keysLeft = ((0, HF.k)(this, YF), (0, HF.k)(this, XF, [37])), this.keysRight = ((0, HF.k)(this, QF), (0, HF.k)(this, mF, [39])), this.rotationSpeed = ((0, HF.k)(this, IF), (0, HF.k)(this, MF, .5)), this.keysRotateLeft = ((0, HF.k)(this, TF), (0, HF.k)(this, LF, [])), this.keysRotateRight = ((0, HF.k)(this, xF), (0, HF.k)(this, fF, [])), this.keysRotateUp = ((0, HF.k)(this, aF), (0, HF.k)(this, VF, [])), this.keysRotateDown = ((0, HF.k)(this, EF), (0, HF.k)(this, dF, [])), this._keys = ((0, HF.k)(this, nF), new Array)
        }
        attachControl(FF) {
          FF = zF.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.TE(), this._engine = this._scene.Gl(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jF => {
            const pF = jF.event;
            if (!pF.metaKey)
              if (jF.type === KF.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(pF.keyCode) || -1 !== this.keysDown.indexOf(pF.keyCode) || -1 !== this.keysLeft.indexOf(pF.keyCode) || -1 !== this.keysRight.indexOf(pF.keyCode) || -1 !== this.keysUpward.indexOf(pF.keyCode) || -1 !== this.keysDownward.indexOf(pF.keyCode) || -1 !== this.keysRotateLeft.indexOf(pF.keyCode) || -1 !== this.keysRotateRight.indexOf(pF.keyCode) || -1 !== this.keysRotateUp.indexOf(pF.keyCode) || -1 !== this.keysRotateDown.indexOf(pF.keyCode)) {
                  -1 === this._keys.indexOf(pF.keyCode) && this._keys.push(pF.keyCode), FF || pF.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(pF.keyCode) || -1 !== this.keysDown.indexOf(pF.keyCode) || -1 !== this.keysLeft.indexOf(pF.keyCode) || -1 !== this.keysRight.indexOf(pF.keyCode) || -1 !== this.keysUpward.indexOf(pF.keyCode) || -1 !== this.keysDownward.indexOf(pF.keyCode) || -1 !== this.keysRotateLeft.indexOf(pF.keyCode) || -1 !== this.keysRotateRight.indexOf(pF.keyCode) || -1 !== this.keysRotateUp.indexOf(pF.keyCode) || -1 !== this.keysRotateDown.indexOf(pF.keyCode)) {
              const jF = this._keys.indexOf(pF.keyCode);
              jF >= 0 && this._keys.splice(jF, 1), FF || pF.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const FF = this.camera,
              jF = FF.movement.input,
              pF = jF.getEntry("keyboard", "translate"),
              HF = jF.getEntry("keyboard", "rotate"),
              oF = HF?.sensitivity ?? 1,
              WF = FF._localDirection.FpF(0, 0, 0);
            for (let vF = 0; vF < this._keys.length; vF++) {
              const jF = this._keys[vF]; - 1 !== this.keysLeft.indexOf(jF) ? WF.x -= 1 : -1 !== this.keysUp.indexOf(jF) ? WF.z += 1 : -1 !== this.keysRight.indexOf(jF) ? WF.x += 1 : -1 !== this.keysDown.indexOf(jF) ? WF.z -= 1 : -1 !== this.keysUpward.indexOf(jF) ? WF.y += 1 : -1 !== this.keysDownward.indexOf(jF) ? WF.y -= 1 : -1 !== this.keysRotateLeft.indexOf(jF) ? HF && (FF.cameraRotation.y -= this._getLocalRotation() * oF) : -1 !== this.keysRotateRight.indexOf(jF) ? HF && (FF.cameraRotation.y += this._getLocalRotation() * oF) : -1 !== this.keysRotateUp.indexOf(jF) ? HF && (FF.cameraRotation.x -= this._getLocalRotation() * oF) : -1 !== this.keysRotateDown.indexOf(jF) && HF && (FF.cameraRotation.x += this._getLocalRotation() * oF)
            }
            if (pF && (0 !== WF.x || 0 !== WF.y || 0 !== WF.z)) {
              const jF = FF._computeLocalCameraSpeed() * (pF.sensitivity ?? 1);
              WF.normalize().scaleInPlace(jF), FF.TE().useRightHandedSystem && (WF.z *= -1), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), vF.q.TransformNormalToRef(WF, FF._cameraTransformMatrix, FF._transformedDirection), FF.cameraDirection.addInPlace(FF._transformedDirection)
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
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], iF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], ZF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUp" in FF,
            get: FF => FF.keysUp,
            set: (FF, jF) => {
              FF.keysUp = jF
            }
          },
          metadata: vF
        }, yF, JF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysUpward" in FF,
            get: FF => FF.keysUpward,
            set: (FF, jF) => {
              FF.keysUpward = jF
            }
          },
          metadata: vF
        }, RF, DF), (0, HF.i)(null, null, WF, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDown" in FF,
            get: FF => FF.keysDown,
            set: (FF, jF) => {
              FF.keysDown = jF
            }
          },
          metadata: vF
        }, hF, bF), (0, HF.i)(null, null, tF, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysDownward" in FF,
            get: FF => FF.keysDownward,
            set: (FF, jF) => {
              FF.keysDownward = jF
            }
          },
          metadata: vF
        }, OF, YF), (0, HF.i)(null, null, CF, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysLeft" in FF,
            get: FF => FF.keysLeft,
            set: (FF, jF) => {
              FF.keysLeft = jF
            }
          },
          metadata: vF
        }, XF, QF), (0, HF.i)(null, null, qF, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRight" in FF,
            get: FF => FF.keysRight,
            set: (FF, jF) => {
              FF.keysRight = jF
            }
          },
          metadata: vF
        }, mF, IF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: FF => "rotationSpeed" in FF,
            get: FF => FF.rotationSpeed,
            set: (FF, jF) => {
              FF.rotationSpeed = jF
            }
          },
          metadata: vF
        }, MF, TF), (0, HF.i)(null, null, iF, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateLeft" in FF,
            get: FF => FF.keysRotateLeft,
            set: (FF, jF) => {
              FF.keysRotateLeft = jF
            }
          },
          metadata: vF
        }, LF, xF), (0, HF.i)(null, null, lF, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateRight" in FF,
            get: FF => FF.keysRotateRight,
            set: (FF, jF) => {
              FF.keysRotateRight = jF
            }
          },
          metadata: vF
        }, fF, aF), (0, HF.i)(null, null, sF, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateUp" in FF,
            get: FF => FF.keysRotateUp,
            set: (FF, jF) => {
              FF.keysRotateUp = jF
            }
          },
          metadata: vF
        }, VF, EF), (0, HF.i)(null, null, ZF, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: FF => "keysRotateDown" in FF,
            get: FF => FF.keysRotateDown,
            set: (FF, jF) => {
              FF.keysRotateDown = jF
            }
          },
          metadata: vF
        }, dF, nF), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF
    })();
    tF.c.FreeCameraKeyboardMoveInput = CF;
    var qF = pF(39429),
      gF = pF(42975);
    let iF = (() => {
      var FF;
      let jF, pF, vF = [],
        WF = [],
        tF = [],
        KF = [];
      return FF = class {
        _applyPointerRotation(FF, jF) {
          this._pointerConditions.button = this._currentActiveButton;
          const pF = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!pF || "rotate" !== pF.interaction) return;
          const HF = pF.q_ ?? pF.sensitivity ?? 1 / this.angularSensibility,
            oF = pF.i_ ?? pF.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += FF * HF, this.camera.cameraRotation.x += jF * oF
        }
        constructor() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = FF, this.buttons = (0, HF.k)(this, vF, [0, 1, 2]), this.angularSensibility = ((0, HF.k)(this, WF), (0, HF.k)(this, tF, 2e3)), this._pointerInput = (0, HF.k)(this, KF), this._previousPosition = null, this.onPointerMovedObservable = new qF.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(FF) {
          FF = zF.l.BackCompatCameraNoPreventDefault(arguments);
          const jF = this.camera.Gl(),
            pF = jF.getInputElement();
          this._pointerInput || (this._pointerInput = HF => {
            const oF = HF.event,
              vF = "touch" === oF.pointerType;
            if (!this.touchEnabled && vF) return;
            if (HF.type !== gF.c.POINTERMOVE && -1 === this.buttons.indexOf(oF.button)) return;
            const WF = oF.target;
            if (HF.type === gF.c.POINTERDOWN) {
              if (vF && -1 !== this._activePointerId || !vF && -1 !== this._currentActiveButton) return;
              this._activePointerId = oF.pointerId;
              try {
                WF?.setPointerCapture(oF.pointerId)
              } catch (tF) {} - 1 === this._currentActiveButton && (this._currentActiveButton = oF.button), this._previousPosition = {
                x: oF.clientX,
                y: oF.clientY
              }, FF || (oF.preventDefault(), pF && pF.focus()), jF.isPointerLock && this._onMouseMove && this._onMouseMove(HF.event)
            } else if (HF.type === gF.c.POINTERUP) {
              if (vF && this._activePointerId !== oF.pointerId || !vF && this._currentActiveButton !== oF.button) return;
              try {
                WF?.releasePointerCapture(oF.pointerId)
              } catch (tF) {}
              this._currentActiveButton = -1, this._previousPosition = null, FF || oF.preventDefault(), this._activePointerId = -1
            } else if (HF.type === gF.c.POINTERMOVE && (this._activePointerId === oF.pointerId || !vF))
              if (jF.isPointerLock && this._onMouseMove) this._onMouseMove(HF.event);
              else if (this._previousPosition) {
              const jF = this.camera._calculateHandednessMultiplier(),
                pF = (oF.clientX - this._previousPosition.x) * jF,
                HF = (oF.clientY - this._previousPosition.y) * jF;
              this._allowCameraRotation && this._applyPointerRotation(pF, HF), this.onPointerMovedObservable.notifyObservers({
                offsetX: pF,
                offsetY: HF
              }), this._previousPosition = {
                x: oF.clientX,
                y: oF.clientY
              }, FF || oF.preventDefault()
            }
          }), this._onMouseMove = pF => {
            if (!jF.isPointerLock) return;
            const HF = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(pF.movementX * HF, pF.movementY * HF), this._previousPosition = null, FF || pF.preventDefault()
          }, this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._pointerInput, gF.c.POINTERDOWN | gF.c.POINTERUP | gF.c.POINTERMOVE), pF && (this._contextMenuBind = FF => this.onContextMenu(FF), pF.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(FF) {
          FF.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const FF = this.camera.Gl().getInputElement();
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
        const zF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: FF => "buttons" in FF,
            get: FF => FF.buttons,
            set: (FF, jF) => {
              FF.buttons = jF
            }
          },
          metadata: zF
        }, vF, WF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "angularSensibility" in FF,
            get: FF => FF.angularSensibility,
            set: (FF, jF) => {
              FF.angularSensibility = jF
            }
          },
          metadata: zF
        }, tF, KF), zF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zF
        })
      })(), FF
    })();
    tF.c.FreeCameraMouseInput = iF;
    var lF = pF(42983);
    let sF = (() => {
      var FF;
      let jF, pF, vF, WF = [],
        tF = [],
        KF = [],
        CF = [],
        iF = [],
        sF = [];
      return FF = class {
        constructor() {
          this.wheelPrecisionX = (0, HF.k)(this, WF, 3), this.wheelPrecisionY = ((0, HF.k)(this, tF), (0, HF.k)(this, KF, 3)), this.wheelPrecisionZ = ((0, HF.k)(this, CF), (0, HF.k)(this, iF, 3)), this.onChangedObservable = ((0, HF.k)(this, sF), new qF.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(FF) {
          FF = zF.l.BackCompatCameraNoPreventDefault(arguments), this._wheel = jF => {
            if (jF.type !== gF.c.POINTERWHEEL) return;
            const pF = jF.event,
              HF = pF.deltaMode === lF.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * HF * pF.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * HF * pF.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * HF * pF.deltaZ / this._normalize, pF.preventDefault && (FF || pF.preventDefault())
          }, this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._wheel, gF.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const zF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionX" in FF,
            get: FF => FF.wheelPrecisionX,
            set: (FF, jF) => {
              FF.wheelPrecisionX = jF
            }
          },
          metadata: zF
        }, WF, tF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionY" in FF,
            get: FF => FF.wheelPrecisionY,
            set: (FF, jF) => {
              FF.wheelPrecisionY = jF
            }
          },
          metadata: zF
        }, KF, CF), (0, HF.i)(null, null, vF, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelPrecisionZ" in FF,
            get: FF => FF.wheelPrecisionZ,
            set: (FF, jF) => {
              FF.wheelPrecisionZ = jF
            }
          },
          metadata: zF
        }, iF, sF), zF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zF
        })
      })(), FF
    })();
    var ZF;
    ! function(FF) {
      FF[FF.MoveRelative = 0] = "MoveRelative", FF[FF.RotateRelative = 1] = "RotateRelative", FF[FF.MoveScene = 2] = "MoveScene"
    }(ZF || (ZF = {}));
    let yF = (() => {
      var FF;
      let jF, pF, WF, tF, KF, zF, CF, qF, gF, iF = sF,
        lF = [];
      return FF = class extends iF {
        constructor() {
          super(...arguments), this.camera = (0, HF.k)(this, lF), this._moveRelative = vF.q.Zero(), this._rotateRelative = vF.q.Zero(), this._moveScene = vF.q.Zero(), this._wheelXAction = ZF.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ZF.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(FF) {
          null === FF && this._wheelXAction !== ZF.MoveRelative || (this._wheelXAction = ZF.MoveRelative, this._wheelXActionCoordinate = FF)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== ZF.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(FF) {
          null === FF && this._wheelYAction !== ZF.MoveRelative || (this._wheelYAction = ZF.MoveRelative, this._wheelYActionCoordinate = FF)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== ZF.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(FF) {
          null === FF && this._wheelZAction !== ZF.MoveRelative || (this._wheelZAction = ZF.MoveRelative, this._wheelZActionCoordinate = FF)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== ZF.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(FF) {
          null === FF && this._wheelXAction !== ZF.RotateRelative || (this._wheelXAction = ZF.RotateRelative, this._wheelXActionCoordinate = FF)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== ZF.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(FF) {
          null === FF && this._wheelYAction !== ZF.RotateRelative || (this._wheelYAction = ZF.RotateRelative, this._wheelYActionCoordinate = FF)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== ZF.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(FF) {
          null === FF && this._wheelZAction !== ZF.RotateRelative || (this._wheelZAction = ZF.RotateRelative, this._wheelZActionCoordinate = FF)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== ZF.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(FF) {
          null === FF && this._wheelXAction !== ZF.MoveScene || (this._wheelXAction = ZF.MoveScene, this._wheelXActionCoordinate = FF)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== ZF.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(FF) {
          null === FF && this._wheelYAction !== ZF.MoveScene || (this._wheelYAction = ZF.MoveScene, this._wheelYActionCoordinate = FF)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== ZF.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(FF) {
          null === FF && this._wheelZAction !== ZF.MoveScene || (this._wheelZAction = ZF.MoveScene, this._wheelZActionCoordinate = FF)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== ZF.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.OjF(0), this._rotateRelative.OjF(0), this._moveScene.OjF(0), this._updateCamera(), this.camera.TE().useRightHandedSystem && (this._moveRelative.z *= -1);
          const FF = vF.e.Zero();
          this.camera.getViewMatrix().invertToRef(FF);
          const jF = vF.q.Zero();
          vF.q.TransformNormalToRef(this._moveRelative, FF, jF), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(jF), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(FF, jF, pF) {
          if (0 === FF) return;
          if (null === jF || null === pF) return;
          let HF = null;
          switch (jF) {
            case ZF.MoveRelative:
              HF = this._moveRelative;
              break;
            case ZF.RotateRelative:
              HF = this._rotateRelative;
              break;
            case ZF.MoveScene:
              HF = this._moveScene
          }
          switch (pF) {
            case 0:
              HF.set(FF, 0, 0);
              break;
            case 1:
              HF.set(0, FF, 0);
              break;
            case 2:
              HF.set(0, 0, FF)
          }
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(iF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXMoveRelative" in FF,
            set: (FF, jF) => {
              FF.wheelXMoveRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, pF, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYMoveRelative" in FF,
            set: (FF, jF) => {
              FF.wheelYMoveRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, WF, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZMoveRelative" in FF,
            set: (FF, jF) => {
              FF.wheelZMoveRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, tF, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXRotateRelative" in FF,
            set: (FF, jF) => {
              FF.wheelXRotateRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, KF, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYRotateRelative" in FF,
            set: (FF, jF) => {
              FF.wheelYRotateRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, zF, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZRotateRelative" in FF,
            set: (FF, jF) => {
              FF.wheelZRotateRelative = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, CF, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelXMoveScene" in FF,
            set: (FF, jF) => {
              FF.wheelXMoveScene = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, qF, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelYMoveScene" in FF,
            set: (FF, jF) => {
              FF.wheelYMoveScene = jF
            }
          },
          metadata: vF
        }, null, lF), (0, HF.i)(FF, null, gF, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: FF => "wheelZMoveScene" in FF,
            set: (FF, jF) => {
              FF.wheelZMoveScene = jF
            }
          },
          metadata: vF
        }, null, lF), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF
    })();
    tF.c.FreeCameraMouseWheelInput = yF;
    let JF = (() => {
      var FF;
      let jF, pF, WF = [],
        tF = [],
        KF = [],
        CF = [];
      return FF = class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = FF, this.touchAngularSensibility = (0, HF.k)(this, WF, 2e5), this.touchMoveSensibility = ((0, HF.k)(this, tF), (0, HF.k)(this, KF, 250)), this.singleFingerRotate = ((0, HF.k)(this, CF), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = zF.l.IsSafari()
        }
        attachControl(FF) {
          FF = zF.l.BackCompatCameraNoPreventDefault(arguments);
          let jF = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = pF => {
              const HF = pF.event,
                oF = "mouse" === HF.pointerType || this._isSafari && "undefined" === typeof HF.pointerType;
              if (this.allowMouse || !oF)
                if (pF.type === gF.c.POINTERDOWN) {
                  if (FF || HF.preventDefault(), this._pointerPressed.push(HF.pointerId), 1 !== this._pointerPressed.length) return;
                  jF = {
                    x: HF.clientX,
                    y: HF.clientY
                  }
                } else if (pF.type === gF.c.POINTERUP) {
                FF || HF.preventDefault();
                const pF = this._pointerPressed.indexOf(HF.pointerId);
                if (-1 === pF) return;
                if (this._pointerPressed.splice(pF, 1), 0 != pF) return;
                jF = null, this._offsetX = null, this._offsetY = null
              } else if (pF.type === gF.c.POINTERMOVE) {
                if (FF || HF.preventDefault(), !jF) return;
                if (0 != this._pointerPressed.indexOf(HF.pointerId)) return;
                this._offsetX = HF.clientX - jF.x, this._offsetY = -(HF.clientY - jF.y)
              }
            }), this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._pointerInput, gF.c.POINTERDOWN | gF.c.POINTERUP | gF.c.POINTERMOVE), this._onLostFocus) {
            const FF = this.camera.Gl().getInputElement();
            FF && FF.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const FF = this.camera.Gl().getInputElement();
              FF && FF.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const FF = this.camera,
            jF = FF.movement.input,
            pF = jF.getEntry("touch", "rotate"),
            HF = jF.getEntry("touch", "translate"),
            oF = FF._calculateHandednessMultiplier(),
            WF = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (pF) {
            const jF = pF.sensitivity ?? 1 / this.touchAngularSensibility;
            FF.cameraRotation.y = this._offsetX * oF * jF, WF && (FF.cameraRotation.x = -this._offsetY * oF * jF)
          }
          if (!WF && HF) {
            const jF = FF._computeLocalCameraSpeed(),
              pF = HF.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              oF = vF.m.wl[0];
            oF.FpF(0, 0, jF * this._offsetY * pF), vF.e.RotationYawPitchRollToRef(FF.rotation.y, FF.rotation.x, 0, FF._cameraRotationMatrix), vF.q.TransformCoordinatesToRef(oF, FF._cameraRotationMatrix, oF), FF.cameraDirection.addInPlace(oF)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "touchAngularSensibility" in FF,
            get: FF => FF.touchAngularSensibility,
            set: (FF, jF) => {
              FF.touchAngularSensibility = jF
            }
          },
          metadata: vF
        }, WF, tF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: FF => "touchMoveSensibility" in FF,
            get: FF => FF.touchMoveSensibility,
            set: (FF, jF) => {
              FF.touchMoveSensibility = jF
            }
          },
          metadata: vF
        }, KF, CF), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF
    })();
    tF.c.FreeCameraTouchInput = JF;
    var RF, DF, hF, bF = pF(42697);
    class OF extends tF.g {
      constructor(FF) {
        super(FF), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new CF), this
      }
      addMouse() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new iF(FF), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new yF, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new JF), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(RF = OF.prototype).addDeviceOrientation ?? (RF.addDeviceOrientation = (0, bF.k)("FreeCameraInputsManager", "addDeviceOrientation")), (DF = OF.prototype).addVirtualJoystick ?? (DF.addVirtualJoystick = (0, bF.k)("FreeCameraInputsManager", "addVirtualJoystick")), (hF = OF.prototype).addGamepad ?? (hF.addGamepad = (0, bF.k)("FreeCameraInputsManager", "addGamepad"));
    var YF = pF(42709),
      XF = pF(39443);
    let QF = (() => {
        var FF;
        let jF, pF, tF, KF, CF = WF.h,
          qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [],
          yF = [],
          JF = [];
        return FF = class extends CF {
          get angularSensibility() {
            const FF = this.inputs.attached.mouse;
            return FF ? FF.angularSensibility : 0
          }
          set angularSensibility(FF) {
            const jF = this.inputs.attached.mouse;
            jF && (jF.angularSensibility = FF)
          }
          get keysUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUp : []
          }
          set keysUp(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysUp = FF)
          }
          get keysUpward() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysUpward : []
          }
          set keysUpward(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysUpward = FF)
          }
          get keysDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDown : []
          }
          set keysDown(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysDown = FF)
          }
          get keysDownward() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysDownward : []
          }
          set keysDownward(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysDownward = FF)
          }
          get keysLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysLeft : []
          }
          set keysLeft(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysLeft = FF)
          }
          get keysRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRight : []
          }
          set keysRight(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRight = FF)
          }
          get keysRotateLeft() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateLeft : []
          }
          set keysRotateLeft(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRotateLeft = FF)
          }
          get keysRotateRight() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateRight : []
          }
          set keysRotateRight(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRotateRight = FF)
          }
          get keysRotateUp() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateUp : []
          }
          set keysRotateUp(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRotateUp = FF)
          }
          get keysRotateDown() {
            const FF = this.inputs.attached.keyboard;
            return FF ? FF.keysRotateDown : []
          }
          set keysRotateDown(FF) {
            const jF = this.inputs.attached.keyboard;
            jF && (jF.keysRotateDown = FF)
          }
          constructor(FF, jF, pF) {
            var oF;
            super(FF, jF, pF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), oF = this, this.ellipsoid = (0, HF.k)(this, qF, new vF.q(.5, 1, .5)), this.ellipsoidOffset = ((0, HF.k)(this, gF), (0, HF.k)(this, iF, new vF.q(0, 0, 0))), this.checkCollisions = ((0, HF.k)(this, lF), (0, HF.k)(this, sF, !1)), this.applyGravity = ((0, HF.k)(this, ZF), (0, HF.k)(this, yF, !1)), this.inputs = (0, HF.k)(this, JF), this._needMoveForGravity = !1, this._oldPosition = vF.q.Zero(), this._diffPosition = vF.q.Zero(), this._newPosition = vF.q.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(FF, jF) {
              let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              oF._newPosition.wT(jF), oF._newPosition.subtractToRef(oF._oldPosition, oF._diffPosition), oF._diffPosition.length() > YF.b.CollisionsEpsilon && (oF.position.addToRef(oF._diffPosition, oF._deferredPositionUpdate), oF._deferOnly ? oF._deferredUpdated = !0 : oF.position.wT(oF._deferredPositionUpdate), oF.Eg && pF && oF.Eg(pF))
            }, this.inputs = new OF(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(FF, jF) {
            jF = zF.l.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(jF)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new vF.q(0, 0, 0), this.cameraRotation = new vF.o(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(FF) {
            this._collisionMask = isNaN(FF) ? -1 : FF
          }
          _collideWithWorld(FF) {
            let jF;
            jF = this.parent ? vF.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, jF.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const pF = this.TE().collisionCoordinator;
            this._collider || (this._collider = pF.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let HF = FF;
            this.applyGravity && (HF = FF.add(this.TE().gravity)), pF.getNewPosition(this._oldPosition, HF, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = vF.q.Zero(), this._transformedDirection = vF.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.TE().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(CF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.F)()], pF = [(0, oF.F)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: FF => "ellipsoid" in FF,
              get: FF => FF.ellipsoid,
              set: (FF, jF) => {
                FF.ellipsoid = jF
              }
            },
            metadata: vF
          }, qF, gF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: FF => "ellipsoidOffset" in FF,
              get: FF => FF.ellipsoidOffset,
              set: (FF, jF) => {
                FF.ellipsoidOffset = jF
              }
            },
            metadata: vF
          }, iF, lF), (0, HF.i)(null, null, tF, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: FF => "checkCollisions" in FF,
              get: FF => FF.checkCollisions,
              set: (FF, jF) => {
                FF.checkCollisions = jF
              }
            },
            metadata: vF
          }, sF, ZF), (0, HF.i)(null, null, KF, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyGravity" in FF,
              get: FF => FF.applyGravity,
              set: (FF, jF) => {
                FF.applyGravity = jF
              }
            },
            metadata: vF
          }, yF, JF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      mF = !1;
    mF || (mF = !0, (0, XF.d)("BABYLON.FreeCamera", QF))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);