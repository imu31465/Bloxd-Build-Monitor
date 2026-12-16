export const id = 341;
export const ids = [341];
export const modules = {
  43328: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => qw
    });
    var Fw = Uw(43112),
      Dw = Uw(43117),
      uw = Uw(43082),
      jw = Uw(43331),
      pw = Uw(43379),
      ow = Uw(43293),
      Lw = Uw(43206);
    let Kw = (() => {
      var ww;
      let Pw, Uw, jw, pw, Kw, tw, ew, Qw, hw, Ew, Zw, gw = [],
        Ww = [],
        nw = [],
        sw = [],
        aw = [],
        Aw = [],
        lw = [],
        dw = [],
        Hw = [],
        qw = [],
        Mw = [],
        mw = [],
        fw = [],
        Bw = [],
        zw = [],
        Yw = [],
        Sw = [],
        iw = [],
        kw = [],
        xw = [],
        Gw = [],
        vw = [];
      return ww = class {
        constructor() {
          this.keysUp = (0, Fw.h)(this, gw, [38]), this.keysUpward = ((0, Fw.h)(this, Ww), (0, Fw.h)(this, nw, [33])), this.keysDown = ((0, Fw.h)(this, sw), (0, Fw.h)(this, aw, [40])), this.keysDownward = ((0, Fw.h)(this, Aw), (0, Fw.h)(this, lw, [34])), this.keysLeft = ((0, Fw.h)(this, dw), (0, Fw.h)(this, Hw, [37])), this.keysRight = ((0, Fw.h)(this, qw), (0, Fw.h)(this, Mw, [39])), this.rotationSpeed = ((0, Fw.h)(this, mw), (0, Fw.h)(this, fw, .5)), this.keysRotateLeft = ((0, Fw.h)(this, Bw), (0, Fw.h)(this, zw, [])), this.keysRotateRight = ((0, Fw.h)(this, Yw), (0, Fw.h)(this, Sw, [])), this.keysRotateUp = ((0, Fw.h)(this, iw), (0, Fw.h)(this, kw, [])), this.keysRotateDown = ((0, Fw.h)(this, xw), (0, Fw.h)(this, Gw, [])), this._keys = ((0, Fw.h)(this, vw), new Array)
        }
        attachControl(ww) {
          ww = Lw.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.K4(), this._engine = this._scene.jW(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Pw => {
            const Uw = Pw.event;
            if (!Uw.metaKey)
              if (Pw.type === ow.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysUpward.indexOf(Uw.keyCode) || -1 !== this.keysDownward.indexOf(Uw.keyCode) || -1 !== this.keysRotateLeft.indexOf(Uw.keyCode) || -1 !== this.keysRotateRight.indexOf(Uw.keyCode) || -1 !== this.keysRotateUp.indexOf(Uw.keyCode) || -1 !== this.keysRotateDown.indexOf(Uw.keyCode)) {
                  -1 === this._keys.indexOf(Uw.keyCode) && this._keys.push(Uw.keyCode), ww || Uw.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysUpward.indexOf(Uw.keyCode) || -1 !== this.keysDownward.indexOf(Uw.keyCode) || -1 !== this.keysRotateLeft.indexOf(Uw.keyCode) || -1 !== this.keysRotateRight.indexOf(Uw.keyCode) || -1 !== this.keysRotateUp.indexOf(Uw.keyCode) || -1 !== this.keysRotateDown.indexOf(Uw.keyCode)) {
              const Pw = this._keys.indexOf(Uw.keyCode);
              Pw >= 0 && this._keys.splice(Pw, 1), ww || Uw.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ww = this.camera,
              Pw = ww.movement.input,
              Uw = Pw.getEntry("keyboard", "translate"),
              Fw = Pw.getEntry("keyboard", "rotate"),
              Dw = Fw?.sensitivity ?? 1,
              jw = ww._localDirection.dUw(0, 0, 0);
            for (let uw = 0; uw < this._keys.length; uw++) {
              const Pw = this._keys[uw]; - 1 !== this.keysLeft.indexOf(Pw) ? jw.x -= 1 : -1 !== this.keysUp.indexOf(Pw) ? jw.z += 1 : -1 !== this.keysRight.indexOf(Pw) ? jw.x += 1 : -1 !== this.keysDown.indexOf(Pw) ? jw.z -= 1 : -1 !== this.keysUpward.indexOf(Pw) ? jw.y += 1 : -1 !== this.keysDownward.indexOf(Pw) ? jw.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Pw) ? Fw && (ww.cameraRotation.y -= this._getLocalRotation() * Dw) : -1 !== this.keysRotateRight.indexOf(Pw) ? Fw && (ww.cameraRotation.y += this._getLocalRotation() * Dw) : -1 !== this.keysRotateUp.indexOf(Pw) ? Fw && (ww.cameraRotation.x -= this._getLocalRotation() * Dw) : -1 !== this.keysRotateDown.indexOf(Pw) && Fw && (ww.cameraRotation.x += this._getLocalRotation() * Dw)
            }
            if (Uw && (0 !== jw.x || 0 !== jw.y || 0 !== jw.z)) {
              const Pw = ww._computeLocalCameraSpeed() * (Uw.sensitivity ?? 1);
              jw.normalize().scaleInPlace(Pw), ww.K4().useRightHandedSystem && (jw.z *= -1), ww.getViewMatrix().invertToRef(ww._cameraTransformMatrix), uw.o.TransformNormalToRef(jw, ww._cameraTransformMatrix, ww._transformedDirection), ww.cameraDirection.addInPlace(ww._transformedDirection)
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
          const ww = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ww
        }
      }, (() => {
        const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], jw = [(0, Dw.D)()], pw = [(0, Dw.D)()], Kw = [(0, Dw.D)()], tw = [(0, Dw.D)()], ew = [(0, Dw.D)()], Qw = [(0, Dw.D)()], hw = [(0, Dw.D)()], Ew = [(0, Dw.D)()], Zw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysUp" in ww,
            get: ww => ww.keysUp,
            set: (ww, Pw) => {
              ww.keysUp = Pw
            }
          },
          metadata: uw
        }, gw, Ww), (0, Fw.g)(null, null, Uw, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysUpward" in ww,
            get: ww => ww.keysUpward,
            set: (ww, Pw) => {
              ww.keysUpward = Pw
            }
          },
          metadata: uw
        }, nw, sw), (0, Fw.g)(null, null, jw, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysDown" in ww,
            get: ww => ww.keysDown,
            set: (ww, Pw) => {
              ww.keysDown = Pw
            }
          },
          metadata: uw
        }, aw, Aw), (0, Fw.g)(null, null, pw, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysDownward" in ww,
            get: ww => ww.keysDownward,
            set: (ww, Pw) => {
              ww.keysDownward = Pw
            }
          },
          metadata: uw
        }, lw, dw), (0, Fw.g)(null, null, Kw, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysLeft" in ww,
            get: ww => ww.keysLeft,
            set: (ww, Pw) => {
              ww.keysLeft = Pw
            }
          },
          metadata: uw
        }, Hw, qw), (0, Fw.g)(null, null, tw, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRight" in ww,
            get: ww => ww.keysRight,
            set: (ww, Pw) => {
              ww.keysRight = Pw
            }
          },
          metadata: uw
        }, Mw, mw), (0, Fw.g)(null, null, ew, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ww => "rotationSpeed" in ww,
            get: ww => ww.rotationSpeed,
            set: (ww, Pw) => {
              ww.rotationSpeed = Pw
            }
          },
          metadata: uw
        }, fw, Bw), (0, Fw.g)(null, null, Qw, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRotateLeft" in ww,
            get: ww => ww.keysRotateLeft,
            set: (ww, Pw) => {
              ww.keysRotateLeft = Pw
            }
          },
          metadata: uw
        }, zw, Yw), (0, Fw.g)(null, null, hw, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRotateRight" in ww,
            get: ww => ww.keysRotateRight,
            set: (ww, Pw) => {
              ww.keysRotateRight = Pw
            }
          },
          metadata: uw
        }, Sw, iw), (0, Fw.g)(null, null, Ew, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRotateUp" in ww,
            get: ww => ww.keysRotateUp,
            set: (ww, Pw) => {
              ww.keysRotateUp = Pw
            }
          },
          metadata: uw
        }, kw, xw), (0, Fw.g)(null, null, Zw, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRotateDown" in ww,
            get: ww => ww.keysRotateDown,
            set: (ww, Pw) => {
              ww.keysRotateDown = Pw
            }
          },
          metadata: uw
        }, Gw, vw), uw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uw
        })
      })(), ww
    })();
    pw.c.FreeCameraKeyboardMoveInput = Kw;
    var tw = Uw(42913),
      ew = Uw(43288);
    let Qw = (() => {
      var ww;
      let Pw, Uw, uw = [],
        jw = [],
        pw = [],
        ow = [];
      return ww = class {
        _applyPointerRotation(ww, Pw) {
          this._pointerConditions.button = this._currentActiveButton;
          const Uw = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Uw || "rotate" !== Uw.interaction) return;
          const Fw = Uw.pT ?? Uw.sensitivity ?? 1 / this.angularSensibility,
            Dw = Uw.eT ?? Uw.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ww * Fw, this.camera.cameraRotation.x += Pw * Dw
        }
        constructor() {
          let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ww, this.buttons = (0, Fw.h)(this, uw, [0, 1, 2]), this.angularSensibility = ((0, Fw.h)(this, jw), (0, Fw.h)(this, pw, 2e3)), this._pointerInput = (0, Fw.h)(this, ow), this._previousPosition = null, this.onPointerMovedObservable = new tw.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ww) {
          ww = Lw.f.BackCompatCameraNoPreventDefault(arguments);
          const Pw = this.camera.jW(),
            Uw = Pw.getInputElement();
          this._pointerInput || (this._pointerInput = Fw => {
            const Dw = Fw.event,
              uw = "touch" === Dw.pointerType;
            if (!this.touchEnabled && uw) return;
            if (Fw.type !== ew.d.POINTERMOVE && -1 === this.buttons.indexOf(Dw.button)) return;
            const jw = Dw.target;
            if (Fw.type === ew.d.POINTERDOWN) {
              if (uw && -1 !== this._activePointerId || !uw && -1 !== this._currentActiveButton) return;
              this._activePointerId = Dw.pointerId;
              try {
                jw?.setPointerCapture(Dw.pointerId)
              } catch (pw) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Dw.button), this._previousPosition = {
                x: Dw.clientX,
                y: Dw.clientY
              }, ww || (Dw.preventDefault(), Uw && Uw.focus()), Pw.isPointerLock && this._onMouseMove && this._onMouseMove(Fw.event)
            } else if (Fw.type === ew.d.POINTERUP) {
              if (uw && this._activePointerId !== Dw.pointerId || !uw && this._currentActiveButton !== Dw.button) return;
              try {
                jw?.releasePointerCapture(Dw.pointerId)
              } catch (pw) {}
              this._currentActiveButton = -1, this._previousPosition = null, ww || Dw.preventDefault(), this._activePointerId = -1
            } else if (Fw.type === ew.d.POINTERMOVE && (this._activePointerId === Dw.pointerId || !uw))
              if (Pw.isPointerLock && this._onMouseMove) this._onMouseMove(Fw.event);
              else if (this._previousPosition) {
              const Pw = this.camera._calculateHandednessMultiplier(),
                Uw = (Dw.clientX - this._previousPosition.x) * Pw,
                Fw = (Dw.clientY - this._previousPosition.y) * Pw;
              this._allowCameraRotation && this._applyPointerRotation(Uw, Fw), this.onPointerMovedObservable.notifyObservers({
                offsetX: Uw,
                offsetY: Fw
              }), this._previousPosition = {
                x: Dw.clientX,
                y: Dw.clientY
              }, ww || Dw.preventDefault()
            }
          }), this._onMouseMove = Uw => {
            if (!Pw.isPointerLock) return;
            const Fw = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Uw.movementX * Fw, Uw.movementY * Fw), this._previousPosition = null, ww || Uw.preventDefault()
          }, this._observer = this.camera.K4()._inputManager._addCameraPointerObserver(this._pointerInput, ew.d.POINTERDOWN | ew.d.POINTERUP | ew.d.POINTERMOVE), Uw && (this._contextMenuBind = ww => this.onContextMenu(ww), Uw.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ww) {
          ww.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.K4()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ww = this.camera.jW().getInputElement();
              ww && ww.removeEventListener("contextmenu", this._contextMenuBind)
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
        const Lw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ww => "buttons" in ww,
            get: ww => ww.buttons,
            set: (ww, Pw) => {
              ww.buttons = Pw
            }
          },
          metadata: Lw
        }, uw, jw), (0, Fw.g)(null, null, Uw, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ww => "angularSensibility" in ww,
            get: ww => ww.angularSensibility,
            set: (ww, Pw) => {
              ww.angularSensibility = Pw
            }
          },
          metadata: Lw
        }, pw, ow), Lw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lw
        })
      })(), ww
    })();
    pw.c.FreeCameraMouseInput = Qw;
    var hw = Uw(43297);
    let Ew = (() => {
      var ww;
      let Pw, Uw, uw, jw = [],
        pw = [],
        ow = [],
        Kw = [],
        Qw = [],
        Ew = [];
      return ww = class {
        constructor() {
          this.wheelPrecisionX = (0, Fw.h)(this, jw, 3), this.wheelPrecisionY = ((0, Fw.h)(this, pw), (0, Fw.h)(this, ow, 3)), this.wheelPrecisionZ = ((0, Fw.h)(this, Kw), (0, Fw.h)(this, Qw, 3)), this.onChangedObservable = ((0, Fw.h)(this, Ew), new tw.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ww) {
          ww = Lw.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Pw => {
            if (Pw.type !== ew.d.POINTERWHEEL) return;
            const Uw = Pw.event,
              Fw = Uw.deltaMode === hw.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Fw * Uw.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Fw * Uw.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Fw * Uw.deltaZ / this._normalize, Uw.preventDefault && (ww || Uw.preventDefault())
          }, this._observer = this.camera.K4()._inputManager._addCameraPointerObserver(this._wheel, ew.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.K4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Lw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], uw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelPrecisionX" in ww,
            get: ww => ww.wheelPrecisionX,
            set: (ww, Pw) => {
              ww.wheelPrecisionX = Pw
            }
          },
          metadata: Lw
        }, jw, pw), (0, Fw.g)(null, null, Uw, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelPrecisionY" in ww,
            get: ww => ww.wheelPrecisionY,
            set: (ww, Pw) => {
              ww.wheelPrecisionY = Pw
            }
          },
          metadata: Lw
        }, ow, Kw), (0, Fw.g)(null, null, uw, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelPrecisionZ" in ww,
            get: ww => ww.wheelPrecisionZ,
            set: (ww, Pw) => {
              ww.wheelPrecisionZ = Pw
            }
          },
          metadata: Lw
        }, Qw, Ew), Lw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lw
        })
      })(), ww
    })();
    var Zw;
    ! function(ww) {
      ww[ww.MoveRelative = 0] = "MoveRelative", ww[ww.RotateRelative = 1] = "RotateRelative", ww[ww.MoveScene = 2] = "MoveScene"
    }(Zw || (Zw = {}));
    let gw = (() => {
      var ww;
      let Pw, Uw, jw, pw, ow, Lw, Kw, tw, ew, Qw = Ew,
        hw = [];
      return ww = class extends Qw {
        constructor() {
          super(...arguments), this.camera = (0, Fw.h)(this, hw), this._moveRelative = uw.o.Zero(), this._rotateRelative = uw.o.Zero(), this._moveScene = uw.o.Zero(), this._wheelXAction = Zw.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Zw.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ww) {
          null === ww && this._wheelXAction !== Zw.MoveRelative || (this._wheelXAction = Zw.MoveRelative, this._wheelXActionCoordinate = ww)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Zw.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ww) {
          null === ww && this._wheelYAction !== Zw.MoveRelative || (this._wheelYAction = Zw.MoveRelative, this._wheelYActionCoordinate = ww)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Zw.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ww) {
          null === ww && this._wheelZAction !== Zw.MoveRelative || (this._wheelZAction = Zw.MoveRelative, this._wheelZActionCoordinate = ww)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Zw.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ww) {
          null === ww && this._wheelXAction !== Zw.RotateRelative || (this._wheelXAction = Zw.RotateRelative, this._wheelXActionCoordinate = ww)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Zw.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ww) {
          null === ww && this._wheelYAction !== Zw.RotateRelative || (this._wheelYAction = Zw.RotateRelative, this._wheelYActionCoordinate = ww)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Zw.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ww) {
          null === ww && this._wheelZAction !== Zw.RotateRelative || (this._wheelZAction = Zw.RotateRelative, this._wheelZActionCoordinate = ww)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Zw.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ww) {
          null === ww && this._wheelXAction !== Zw.MoveScene || (this._wheelXAction = Zw.MoveScene, this._wheelXActionCoordinate = ww)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Zw.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ww) {
          null === ww && this._wheelYAction !== Zw.MoveScene || (this._wheelYAction = Zw.MoveScene, this._wheelYActionCoordinate = ww)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Zw.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ww) {
          null === ww && this._wheelZAction !== Zw.MoveScene || (this._wheelZAction = Zw.MoveScene, this._wheelZActionCoordinate = ww)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Zw.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.BX(0), this._rotateRelative.BX(0), this._moveScene.BX(0), this._updateCamera(), this.camera.K4().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ww = uw.d.Zero();
          this.camera.getViewMatrix().invertToRef(ww);
          const Pw = uw.o.Zero();
          uw.o.TransformNormalToRef(this._moveRelative, ww, Pw), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Pw), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ww, Pw, Uw) {
          if (0 === ww) return;
          if (null === Pw || null === Uw) return;
          let Fw = null;
          switch (Pw) {
            case Zw.MoveRelative:
              Fw = this._moveRelative;
              break;
            case Zw.RotateRelative:
              Fw = this._rotateRelative;
              break;
            case Zw.MoveScene:
              Fw = this._moveScene
          }
          switch (Uw) {
            case 0:
              Fw.set(ww, 0, 0);
              break;
            case 1:
              Fw.set(0, ww, 0);
              break;
            case 2:
              Fw.set(0, 0, ww)
          }
        }
      }, (() => {
        const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qw[Symbol.metadata] ?? null) : void 0;
        Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], jw = [(0, Dw.D)()], pw = [(0, Dw.D)()], ow = [(0, Dw.D)()], Lw = [(0, Dw.D)()], Kw = [(0, Dw.D)()], tw = [(0, Dw.D)()], ew = [(0, Dw.D)()], (0, Fw.g)(ww, null, Pw, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelXMoveRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelXMoveRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, Uw, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelYMoveRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelYMoveRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, jw, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelZMoveRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelZMoveRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, pw, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelXRotateRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelXRotateRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, ow, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelYRotateRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelYRotateRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, Lw, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelZRotateRelative" in ww,
            set: (ww, Pw) => {
              ww.wheelZRotateRelative = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, Kw, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelXMoveScene" in ww,
            set: (ww, Pw) => {
              ww.wheelXMoveScene = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, tw, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelYMoveScene" in ww,
            set: (ww, Pw) => {
              ww.wheelYMoveScene = Pw
            }
          },
          metadata: uw
        }, null, hw), (0, Fw.g)(ww, null, ew, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelZMoveScene" in ww,
            set: (ww, Pw) => {
              ww.wheelZMoveScene = Pw
            }
          },
          metadata: uw
        }, null, hw), uw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uw
        })
      })(), ww
    })();
    pw.c.FreeCameraMouseWheelInput = gw;
    let Ww = (() => {
      var ww;
      let Pw, Uw, jw = [],
        pw = [],
        ow = [],
        Kw = [];
      return ww = class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ww, this.touchAngularSensibility = (0, Fw.h)(this, jw, 2e5), this.touchMoveSensibility = ((0, Fw.h)(this, pw), (0, Fw.h)(this, ow, 250)), this.singleFingerRotate = ((0, Fw.h)(this, Kw), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Lw.f.IsSafari()
        }
        attachControl(ww) {
          ww = Lw.f.BackCompatCameraNoPreventDefault(arguments);
          let Pw = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Uw => {
              const Fw = Uw.event,
                Dw = "mouse" === Fw.pointerType || this._isSafari && "undefined" === typeof Fw.pointerType;
              if (this.allowMouse || !Dw)
                if (Uw.type === ew.d.POINTERDOWN) {
                  if (ww || Fw.preventDefault(), this._pointerPressed.push(Fw.pointerId), 1 !== this._pointerPressed.length) return;
                  Pw = {
                    x: Fw.clientX,
                    y: Fw.clientY
                  }
                } else if (Uw.type === ew.d.POINTERUP) {
                ww || Fw.preventDefault();
                const Uw = this._pointerPressed.indexOf(Fw.pointerId);
                if (-1 === Uw) return;
                if (this._pointerPressed.splice(Uw, 1), 0 != Uw) return;
                Pw = null, this._offsetX = null, this._offsetY = null
              } else if (Uw.type === ew.d.POINTERMOVE) {
                if (ww || Fw.preventDefault(), !Pw) return;
                if (0 != this._pointerPressed.indexOf(Fw.pointerId)) return;
                this._offsetX = Fw.clientX - Pw.x, this._offsetY = -(Fw.clientY - Pw.y)
              }
            }), this._observer = this.camera.K4()._inputManager._addCameraPointerObserver(this._pointerInput, ew.d.POINTERDOWN | ew.d.POINTERUP | ew.d.POINTERMOVE), this._onLostFocus) {
            const ww = this.camera.jW().getInputElement();
            ww && ww.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.K4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ww = this.camera.jW().getInputElement();
              ww && ww.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ww = this.camera,
            Pw = ww.movement.input,
            Uw = Pw.getEntry("touch", "rotate"),
            Fw = Pw.getEntry("touch", "translate"),
            Dw = ww._calculateHandednessMultiplier(),
            jw = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Uw) {
            const Pw = Uw.sensitivity ?? 1 / this.touchAngularSensibility;
            ww.cameraRotation.y = this._offsetX * Dw * Pw, jw && (ww.cameraRotation.x = -this._offsetY * Dw * Pw)
          }
          if (!jw && Fw) {
            const Pw = ww._computeLocalCameraSpeed(),
              Uw = Fw.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Dw = uw.m.FY[0];
            Dw.dUw(0, 0, Pw * this._offsetY * Uw), uw.d.RotationYawPitchRollToRef(ww.rotation.y, ww.rotation.x, 0, ww._cameraRotationMatrix), uw.o.TransformCoordinatesToRef(Dw, ww._cameraRotationMatrix, Dw), ww.cameraDirection.addInPlace(Dw)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ww => "touchAngularSensibility" in ww,
            get: ww => ww.touchAngularSensibility,
            set: (ww, Pw) => {
              ww.touchAngularSensibility = Pw
            }
          },
          metadata: uw
        }, jw, pw), (0, Fw.g)(null, null, Uw, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ww => "touchMoveSensibility" in ww,
            get: ww => ww.touchMoveSensibility,
            set: (ww, Pw) => {
              ww.touchMoveSensibility = Pw
            }
          },
          metadata: uw
        }, ow, Kw), uw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uw
        })
      })(), ww
    })();
    pw.c.FreeCameraTouchInput = Ww;
    var nw, sw, aw, Aw = Uw(42965);
    class lw extends pw.g {
      constructor(ww) {
        super(ww), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Kw), this
      }
      addMouse() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Qw(ww), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new gw, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Ww), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(nw = lw.prototype).addDeviceOrientation ?? (nw.addDeviceOrientation = (0, Aw.g)("FreeCameraInputsManager", "addDeviceOrientation")), (sw = lw.prototype).addVirtualJoystick ?? (sw.addVirtualJoystick = (0, Aw.g)("FreeCameraInputsManager", "addVirtualJoystick")), (aw = lw.prototype).addGamepad ?? (aw.addGamepad = (0, Aw.g)("FreeCameraInputsManager", "addGamepad"));
    var dw = Uw(42981),
      Hw = Uw(43099);
    let qw = (() => {
        var ww;
        let Pw, Uw, pw, ow, Kw = jw.b,
          tw = [],
          ew = [],
          Qw = [],
          hw = [],
          Ew = [],
          Zw = [],
          gw = [],
          Ww = [];
        return ww = class extends Kw {
          get angularSensibility() {
            const ww = this.inputs.attached.mouse;
            return ww ? ww.angularSensibility : 0
          }
          set angularSensibility(ww) {
            const Pw = this.inputs.attached.mouse;
            Pw && (Pw.angularSensibility = ww)
          }
          get keysUp() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysUp : []
          }
          set keysUp(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysUp = ww)
          }
          get keysUpward() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysUpward : []
          }
          set keysUpward(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysUpward = ww)
          }
          get keysDown() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysDown : []
          }
          set keysDown(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysDown = ww)
          }
          get keysDownward() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysDownward : []
          }
          set keysDownward(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysDownward = ww)
          }
          get keysLeft() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysLeft : []
          }
          set keysLeft(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysLeft = ww)
          }
          get keysRight() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRight : []
          }
          set keysRight(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRight = ww)
          }
          get keysRotateLeft() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRotateLeft : []
          }
          set keysRotateLeft(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRotateLeft = ww)
          }
          get keysRotateRight() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRotateRight : []
          }
          set keysRotateRight(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRotateRight = ww)
          }
          get keysRotateUp() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRotateUp : []
          }
          set keysRotateUp(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRotateUp = ww)
          }
          get keysRotateDown() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRotateDown : []
          }
          set keysRotateDown(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRotateDown = ww)
          }
          constructor(ww, Pw, Uw) {
            var Dw;
            super(ww, Pw, Uw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Dw = this, this.ellipsoid = (0, Fw.h)(this, tw, new uw.o(.5, 1, .5)), this.ellipsoidOffset = ((0, Fw.h)(this, ew), (0, Fw.h)(this, Qw, new uw.o(0, 0, 0))), this.checkCollisions = ((0, Fw.h)(this, hw), (0, Fw.h)(this, Ew, !1)), this.applyGravity = ((0, Fw.h)(this, Zw), (0, Fw.h)(this, gw, !1)), this.inputs = (0, Fw.h)(this, Ww), this._needMoveForGravity = !1, this._oldPosition = uw.o.Zero(), this._diffPosition = uw.o.Zero(), this._newPosition = uw.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ww, Pw) {
              let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Dw._newPosition.cV(Pw), Dw._newPosition.subtractToRef(Dw._oldPosition, Dw._diffPosition), Dw._diffPosition.length() > dw.c.CollisionsEpsilon && (Dw.position.addToRef(Dw._diffPosition, Dw._deferredPositionUpdate), Dw._deferOnly ? Dw._deferredUpdated = !0 : Dw.position.cV(Dw._deferredPositionUpdate), Dw.Ah && Uw && Dw.Ah(Uw))
            }, this.inputs = new lw(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ww, Pw) {
            Pw = Lw.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Pw)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new uw.o(0, 0, 0), this.cameraRotation = new uw.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ww) {
            this._collisionMask = isNaN(ww) ? -1 : ww
          }
          _collideWithWorld(ww) {
            let Pw;
            Pw = this.parent ? uw.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Pw.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Uw = this.K4().collisionCoordinator;
            this._collider || (this._collider = Uw.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Fw = ww;
            this.applyGravity && (Fw = ww.add(this.K4().gravity)), Uw.getNewPosition(this._oldPosition, Fw, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = uw.o.Zero(), this._transformedDirection = uw.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(ww) {
            this._needMoveForGravity = ww
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.K4().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, Dw.A)()], Uw = [(0, Dw.A)()], pw = [(0, Dw.D)()], ow = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ww => "ellipsoid" in ww,
              get: ww => ww.ellipsoid,
              set: (ww, Pw) => {
                ww.ellipsoid = Pw
              }
            },
            metadata: uw
          }, tw, ew), (0, Fw.g)(null, null, Uw, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "ellipsoidOffset" in ww,
              get: ww => ww.ellipsoidOffset,
              set: (ww, Pw) => {
                ww.ellipsoidOffset = Pw
              }
            },
            metadata: uw
          }, Qw, hw), (0, Fw.g)(null, null, pw, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ww => "checkCollisions" in ww,
              get: ww => ww.checkCollisions,
              set: (ww, Pw) => {
                ww.checkCollisions = Pw
              }
            },
            metadata: uw
          }, Ew, Zw), (0, Fw.g)(null, null, ow, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ww => "applyGravity" in ww,
              get: ww => ww.applyGravity,
              set: (ww, Pw) => {
                ww.applyGravity = Pw
              }
            },
            metadata: uw
          }, gw, Ww), uw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uw
          })
        })(), ww
      })(),
      Mw = !1;
    Mw || (Mw = !0, (0, Hw.e)("BABYLON.FreeCamera", qw))
  },
  43568: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => aw,
      e: () => dw
    });
    var Fw = Uw(43146),
      Dw = Uw(43259),
      uw = Uw(43517),
      jw = Uw(43575),
      pw = Uw(43405),
      ow = Uw(43140),
      Lw = Uw(43197),
      Kw = Uw(43082),
      tw = Uw(43467),
      ew = Uw(43462),
      Qw = Uw(43447),
      hw = Uw(43442),
      Ew = Uw(43480);
    const Zw = {
      effect: null,
      subMesh: null
    };
    class gw extends ew.e {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ww, Pw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Kw.d, this._cachedWorldViewProjectionMatrix = new Kw.d, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Uw, this._options = {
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
          ...Fw
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(ww) {
        this._shaderPath = ww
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
      _checkUniform(ww) {
        -1 === this._options.uniforms.indexOf(ww) && this._options.uniforms.push(ww)
      }
      setTexture(ww, Pw) {
        return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._textures[ww] = Pw, this
      }
      setInternalTexture(ww, Pw) {
        return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._internalTextures[ww] = Pw, this
      }
      removeTexture(ww) {
        delete this._textures[ww]
      }
      setTextureArray(ww, Pw) {
        return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._checkUniform(ww), this._textureArrays[ww] = Pw, this
      }
      setExternalTexture(ww, Pw) {
        return -1 === this._options.externalTextures.indexOf(ww) && this._options.externalTextures.push(ww), this._externalTextures[ww] = Pw, this
      }
      setFloat(ww, Pw) {
        return this._checkUniform(ww), this._floats[ww] = Pw, this
      }
      setInt(ww, Pw) {
        return this._checkUniform(ww), this._ints[ww] = Pw, this
      }
      setUInt(ww, Pw) {
        return this._checkUniform(ww), this._uints[ww] = Pw, this
      }
      setFloats(ww, Pw) {
        return this._checkUniform(ww), this._floatsArrays[ww] = Pw, this
      }
      setColor3(ww, Pw) {
        return this._checkUniform(ww), this._colors3[ww] = Pw, this
      }
      setColor3Array(ww, Pw) {
        return this._checkUniform(ww), this._colors3Arrays[ww] = Pw.reduce(((ww, Pw) => (ww.push(Pw.r, Pw.g, Pw.b), ww)), []), this
      }
      setColor4(ww, Pw) {
        return this._checkUniform(ww), this._colors4[ww] = Pw, this
      }
      setColor4Array(ww, Pw) {
        return this._checkUniform(ww), this._colors4Arrays[ww] = Pw.reduce(((ww, Pw) => (ww.push(Pw.r, Pw.g, Pw.b, Pw.a), ww)), []), this
      }
      setVector2(ww, Pw) {
        return this._checkUniform(ww), this._vectors2[ww] = Pw, this
      }
      setVector3(ww, Pw) {
        return this._checkUniform(ww), this._vectors3[ww] = Pw, this
      }
      setVector4(ww, Pw) {
        return this._checkUniform(ww), this._vectors4[ww] = Pw, this
      }
      setQuaternion(ww, Pw) {
        return this._checkUniform(ww), this._quaternions[ww] = Pw, this
      }
      setQuaternionArray(ww, Pw) {
        return this._checkUniform(ww), this._quaternionsArrays[ww] = Pw.reduce(((ww, Pw) => (Pw.toArray(ww, ww.length), ww)), []), this
      }
      setMatrix(ww, Pw) {
        return this._checkUniform(ww), this._matrices[ww] = Pw, this
      }
      setMatrices(ww, Pw) {
        this._checkUniform(ww);
        const Uw = new Float32Array(16 * Pw.length);
        for (let Fw = 0; Fw < Pw.length; Fw++) {
          Pw[Fw].copyToArray(Uw, 16 * Fw)
        }
        return this._matrixArrays[ww] = Uw, this
      }
      setMatrix3x3(ww, Pw) {
        return this._checkUniform(ww), this._matrices3x3[ww] = Pw, this
      }
      setMatrix2x2(ww, Pw) {
        return this._checkUniform(ww), this._matrices2x2[ww] = Pw, this
      }
      setArray2(ww, Pw) {
        return this._checkUniform(ww), this._vectors2Arrays[ww] = Pw, this
      }
      setArray3(ww, Pw) {
        return this._checkUniform(ww), this._vectors3Arrays[ww] = Pw, this
      }
      setArray4(ww, Pw) {
        return this._checkUniform(ww), this._vectors4Arrays[ww] = Pw, this
      }
      setUniformBuffer(ww, Pw) {
        return -1 === this._options.uniformBuffers.indexOf(ww) && this._options.uniformBuffers.push(ww), this._uniformBuffers[ww] = Pw, this
      }
      setTextureSampler(ww, Pw) {
        return -1 === this._options.samplerObjects.indexOf(ww) && this._options.samplerObjects.push(ww), this._textureSamplers[ww] = Pw, this
      }
      setStorageBuffer(ww, Pw) {
        return -1 === this._options.storageBuffers.indexOf(ww) && this._options.storageBuffers.push(ww), this._storageBuffers[ww] = Pw, this
      }
      setDefine(ww, Pw) {
        const Uw = ww.trimEnd() + " ",
          Fw = this.options.defines.findIndex((Pw => Pw === ww || Pw.startsWith(Uw)));
        return Fw >= 0 && this.options.defines.splice(Fw, 1), ("boolean" !== typeof Pw || Pw) && this.options.defines.push(Uw + Pw), this
      }
      isReadyForSubMesh(ww, Pw, Uw) {
        return this.isReady(ww, Uw, Pw)
      }
      isReady(ww, Pw, Uw) {
        const Fw = Uw && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ww = Fw ? Uw._drawWrapper : this._drawWrapper;
          if (ww.effect && ww._wasPreviouslyReady && ww._wasPreviouslyUsingInstances === Pw) return !0
        }
        const uw = this.K4(),
          jw = uw.jW(),
          pw = [],
          ow = [];
        let Kw = null,
          ew = this._shaderPath,
          gw = this._options.uniforms,
          Ww = this._options.uniformBuffers,
          nw = this._options.samplers;
        jw.getCaps().multiview && uw.activeCamera && uw.activeCamera.outputRenderTarget && uw.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, pw.push("#define MULTIVIEW"), -1 !== gw.indexOf("viewProjection") && -1 === gw.indexOf("viewProjectionR") && gw.push("viewProjectionR"));
        for (let Dw = 0; Dw < this._options.defines.length; Dw++) {
          const ww = 0 === this._options.defines[Dw].indexOf("#define") ? this._options.defines[Dw] : `#define ${this._options.defines[Dw]}`;
          pw.push(ww)
        }
        for (let Dw = 0; Dw < this._options.attributes.length; Dw++) ow.push(this._options.attributes[Dw]);
        if (ww && ww.isVerticesDataPresent(Dw.l.ColorKind) && (-1 === ow.indexOf(Dw.l.ColorKind) && ow.push(Dw.l.ColorKind), pw.push("#define VERTEXCOLOR")), Pw && (pw.push("#define INSTANCES"), (0, hw.qb)(ow, this._materialHelperNeedsPreviousMatrices), ww?.hasThinInstances && (pw.push("#define THIN_INSTANCES"), ww && ww.isVerticesDataPresent(Dw.l.ColorInstanceKind) && (ow.push(Dw.l.ColorInstanceKind), pw.push("#define INSTANCESCOLOR")))), ww && ww.useBones && ww.computeBonesUsingShaders && ww.skeleton) {
          ow.push(Dw.l.MatricesIndicesKind), ow.push(Dw.l.MatricesWeightsKind), ww.numBoneInfluencers > 4 && (ow.push(Dw.l.MatricesIndicesExtraKind), ow.push(Dw.l.MatricesWeightsExtraKind));
          const Pw = ww.skeleton;
          pw.push("#define NUM_BONE_INFLUENCERS " + ww.numBoneInfluencers), Kw = new tw.b, Kw.addCPUSkinningFallback(0, ww), Pw.isUsingTextureForMatrices ? (pw.push("#define BONETEXTURE"), -1 === gw.indexOf("boneTextureInfo") && gw.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (pw.push("#define BonesPerMesh " + (Pw.bones.length + 1)), -1 === gw.indexOf("mBones") && gw.push("mBones"))
        } else pw.push("#define NUM_BONE_INFLUENCERS 0");
        let sw = 0;
        const aw = ww ? ww.morphTargetManager : null;
        if (aw) {
          const Pw = -1 !== pw.indexOf("#define UV1"),
            Uw = -1 !== pw.indexOf("#define UV2"),
            Fw = -1 !== pw.indexOf("#define TANGENT"),
            Dw = -1 !== pw.indexOf("#define NORMAL"),
            uw = -1 !== pw.indexOf("#define VERTEXCOLOR");
          sw = (0, hw.P)(aw, pw, ow, ww, !0, Dw, Fw, Pw, Uw, uw), aw.isUsingTextureForTargets && (-1 === gw.indexOf("morphTargetTextureIndices") && gw.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), sw > 0 && (gw = gw.slice(), gw.push("morphTargetInfluences"), gw.push("morphTargetCount"), gw.push("morphTargetTextureInfo"), gw.push("morphTargetTextureIndices"))
        } else pw.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ww) {
          const Uw = ww.bakedVertexAnimationManager;
          Uw && Uw.isEnabled && (pw.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === gw.indexOf("bakedVertexAnimationSettings") && gw.push("bakedVertexAnimationSettings"), -1 === gw.indexOf("bakedVertexAnimationTextureSizeInverted") && gw.push("bakedVertexAnimationTextureSizeInverted"), -1 === gw.indexOf("bakedVertexAnimationTime") && gw.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Pw && ow.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const Dw in this._textures)
          if (!this._textures[Dw].isReady()) return !1;
        for (const Dw in this._internalTextures)
          if (!this._internalTextures[Dw].isReady) return !1;
        ww && this.needAlphaTestingForMesh(ww) && pw.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Qw.e)(gw), (0, Qw.m)(this, uw, pw)), uw.fogEnabled && ww?.applyFog && uw.fogMode !== Lw.f.FOGMODE_NONE && (pw.push("#define FOG"), -1 === gw.indexOf("view") && gw.push("view"), -1 === gw.indexOf("vFogInfos") && gw.push("vFogInfos"), -1 === gw.indexOf("vFogColor") && gw.push("vFogColor")), this._useLogarithmicDepth && (pw.push("#define LOGARITHMICDEPTH"), -1 === gw.indexOf("logarithmicDepthConstant") && gw.push("logarithmicDepthConstant"));
        const Aw = Uw ? Uw.getRenderingMesh() : ww;
        if (Aw && this.useVertexPulling) {
          const ww = Aw.geometry;
          ww && (this._vertexPullingMetadata = (0, Ew.i)(ww), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ww, Pw) => {
            gw.push(`vp_${Pw}_info`)
          }))), pw.push("#define USE_VERTEX_PULLING");
          const Pw = Aw.geometry?.getIndexBuffer();
          Pw && !Aw.isUnIndexed && (pw.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Pw.is32Bits && pw.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (gw = gw.slice(), Ww = Ww.slice(), nw = nw.slice(), ew = this.customShaderNameResolve(this.name, gw, Ww, nw, pw, ow));
        const lw = Fw ? Uw._getDrawWrapper(void 0, !0) : this._drawWrapper,
          dw = lw?.effect ?? null,
          Hw = lw?.defines ?? null,
          qw = pw.join("\n");
        let Mw = dw;
        return Hw !== qw && (Mw = jw.createEffect(ew, {
          attributes: ow,
          uniformsNames: gw,
          uniformBuffersNames: Ww,
          samplers: nw,
          defines: qw,
          fallbacks: Kw,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: sw
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, jw), Fw ? Uw.setEffect(Mw, qw, this._materialContext) : lw && lw.setEffect(Mw, qw), this._onEffectCreatedObservable && (Zw.effect = Mw, Zw.subMesh = Uw ?? ww?.ZY[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Zw))), lw._wasPreviouslyUsingInstances = !!Pw, !!Mw?.isReady() && (dw !== Mw && uw.resetCachedMaterial(), lw._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ww, Pw) {
        const Uw = Pw ?? this.getEffect();
        if (!Uw) return;
        const Fw = this._options.uniforms; - 1 !== Fw.indexOf("world") && Uw.setMatrix("world", ww);
        const Dw = this.K4(); - 1 !== Fw.indexOf("worldView") && (ww.multiplyToRef(Dw.getViewMatrix(), this._cachedWorldViewMatrix), Uw.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Fw.indexOf("worldViewProjection") && (ww.multiplyToRef(Dw.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Uw.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Fw.indexOf("view") && Uw.setMatrix("view", Dw.getViewMatrix())
      }
      bindForSubMesh(ww, Pw, Uw) {
        this.bind(ww, Pw, Uw._drawWrapperOverride?.effect, Uw)
      }
      bind(ww, Pw, Uw, Fw) {
        const Dw = Fw && this._storeEffectOnSubMeshes,
          uw = Uw ?? (Dw ? Fw.effect : this.getEffect());
        if (!uw) return;
        const jw = this.K4();
        this._activeEffect = uw, this.bindOnlyWorldMatrix(ww, Uw);
        const pw = this._options.uniformBuffers;
        let ow = !1;
        if (uw && pw && pw.length > 0 && jw.jW().supportsUniformBuffers)
          for (let Kw = 0; Kw < pw.length; ++Kw) {
            switch (pw[Kw]) {
              case "Mesh":
                Pw && (Pw.getMeshUniformBuffer().bindToEffect(uw, "Mesh"), Pw.transferToEffect(ww));
                break;
              case "Scene":
                (0, hw.x)(uw, jw.getSceneUniformBuffer()), jw.finalizeSceneUbo(), ow = !0
            }
          }
        const Lw = Pw && Dw ? this._mustRebind(jw, uw, Fw, Pw.visibility) : jw.getCachedMaterial() !== this;
        if (uw && Lw) {
          let ww;
          for (ww in ow || -1 === this._options.uniforms.indexOf("view") || uw.setMatrix("view", jw.getViewMatrix()), ow || -1 === this._options.uniforms.indexOf("projection") || uw.setMatrix("projection", jw.getProjectionMatrix()), ow || -1 === this._options.uniforms.indexOf("viewProjection") || (uw.setMatrix("viewProjection", jw.getTransformMatrix()), this._multiview && uw.setMatrix("viewProjectionR", jw._transformMatrixR)), jw.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && uw.setVector3("cameraPosition", jw.activeCamera.globalPosition), (0, hw.e)(Pw, uw), (0, Qw.i)(uw, this, jw), this._vertexPullingMetadata && (0, Ew.e)(uw, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, hw.p)(Dw ? Fw.materialDefines : uw.defines, uw, jw), Pw && (0, hw.g)(jw, Pw, uw), this._textures) uw.setTexture(ww, this._textures[ww]);
          for (ww in this._internalTextures) uw._bindTexture(ww, this._internalTextures[ww]);
          for (ww in this._textureArrays) uw.setTextureArray(ww, this._textureArrays[ww]);
          for (ww in this._ints) uw.setInt(ww, this._ints[ww]);
          for (ww in this._uints) uw.setUInt(ww, this._uints[ww]);
          for (ww in this._floats) uw.setFloat(ww, this._floats[ww]);
          for (ww in this._floatsArrays) uw.setArray(ww, this._floatsArrays[ww]);
          for (ww in this._colors3) uw.setColor3(ww, this._colors3[ww]);
          for (ww in this._colors3Arrays) uw.setArray3(ww, this._colors3Arrays[ww]);
          for (ww in this._colors4) {
            const Pw = this._colors4[ww];
            uw.setFloat4(ww, Pw.r, Pw.g, Pw.b, Pw.a)
          }
          for (ww in this._colors4Arrays) uw.setArray4(ww, this._colors4Arrays[ww]);
          for (ww in this._vectors2) uw.setVector2(ww, this._vectors2[ww]);
          for (ww in this._vectors3) uw.setVector3(ww, this._vectors3[ww]);
          for (ww in this._vectors4) uw.setVector4(ww, this._vectors4[ww]);
          for (ww in this._quaternions) uw.setQuaternion(ww, this._quaternions[ww]);
          for (ww in this._matrices) uw.setMatrix(ww, this._matrices[ww]);
          for (ww in this._matrixArrays) uw.setMatrices(ww, this._matrixArrays[ww]);
          for (ww in this._matrices3x3) uw.setMatrix3x3(ww, this._matrices3x3[ww]);
          for (ww in this._matrices2x2) uw.setMatrix2x2(ww, this._matrices2x2[ww]);
          for (ww in this._vectors2Arrays) uw.setArray2(ww, this._vectors2Arrays[ww]);
          for (ww in this._vectors3Arrays) uw.setArray3(ww, this._vectors3Arrays[ww]);
          for (ww in this._vectors4Arrays) uw.setArray4(ww, this._vectors4Arrays[ww]);
          for (ww in this._quaternionsArrays) uw.setArray4(ww, this._quaternionsArrays[ww]);
          for (ww in this._uniformBuffers) {
            const Pw = this._uniformBuffers[ww].getBuffer();
            Pw && uw.bindUniformBuffer(Pw, ww)
          }
          const Uw = jw.jW(),
            pw = Uw.setExternalTexture;
          if (pw)
            for (ww in this._externalTextures) pw.call(Uw, ww, this._externalTextures[ww]);
          const Lw = Uw.setTextureSampler;
          if (Lw)
            for (ww in this._textureSamplers) Lw.call(Uw, ww, this._textureSamplers[ww]);
          const Kw = Uw.setStorageBuffer;
          if (Kw)
            for (ww in this._storageBuffers) Kw.call(Uw, ww, this._storageBuffers[ww])
        }
        if (uw && Pw && (Lw || !this.isFrozen)) {
          (0, hw.t)(Pw, uw), Pw.morphTargetManager && Pw.morphTargetManager.isUsingTextureForTargets && Pw.morphTargetManager._bind(uw);
          const ww = Pw.bakedVertexAnimationManager;
          if (ww && ww.isEnabled) {
            const ww = Dw ? Fw._drawWrapper : this._drawWrapper;
            Pw.bakedVertexAnimationManager?.bind(uw, !!ww._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Pw, uw, Fw)
      }
      getActiveTextures() {
        const ww = super.getActiveTextures();
        for (const Pw in this._textures) ww.push(this._textures[Pw]);
        for (const Pw in this._textureArrays) {
          const Uw = this._textureArrays[Pw];
          for (let Pw = 0; Pw < Uw.length; Pw++) ww.push(Uw[Pw])
        }
        return ww
      }
      hasTexture(ww) {
        if (super.hasTexture(ww)) return !0;
        for (const Uw in this._textures)
          if (this._textures[Uw] === ww) return !0;
        const Pw = ww.getInternalTexture();
        for (const Uw in this._internalTextures)
          if (this._internalTextures[Uw] === Pw) return !0;
        for (const Uw in this._textureArrays) {
          const Pw = this._textureArrays[Uw];
          for (let Uw = 0; Uw < Pw.length; Uw++)
            if (Pw[Uw] === ww) return !0
        }
        return !1
      }
      clone(ww) {
        const Pw = ow.c.Clone((() => new gw(ww, this.K4(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Pw.name = ww, Pw.id = ww, "object" === typeof Pw._shaderPath && (Pw._shaderPath = {
          ...Pw._shaderPath
        }), this._options = {
          ...this._options
        };
        const Uw = Object.keys(this._options);
        for (const Fw of Uw) {
          const ww = this._options[Fw];
          Array.isArray(ww) && (this._options[Fw] = ww.slice(0))
        }
        this.stencil.copyTo(Pw.stencil);
        for (const Fw in this._textures) Pw.setTexture(Fw, this._textures[Fw]);
        for (const Fw in this._internalTextures) Pw.setInternalTexture(Fw, this._internalTextures[Fw]);
        for (const Fw in this._textureArrays) Pw.setTextureArray(Fw, this._textureArrays[Fw]);
        for (const Fw in this._externalTextures) Pw.setExternalTexture(Fw, this._externalTextures[Fw]);
        for (const Fw in this._ints) Pw.setInt(Fw, this._ints[Fw]);
        for (const Fw in this._uints) Pw.setUInt(Fw, this._uints[Fw]);
        for (const Fw in this._floats) Pw.setFloat(Fw, this._floats[Fw]);
        for (const Fw in this._floatsArrays) Pw.setFloats(Fw, this._floatsArrays[Fw]);
        for (const Fw in this._colors3) Pw.setColor3(Fw, this._colors3[Fw]);
        for (const Fw in this._colors3Arrays) Pw._colors3Arrays[Fw] = this._colors3Arrays[Fw];
        for (const Fw in this._colors4) Pw.setColor4(Fw, this._colors4[Fw]);
        for (const Fw in this._colors4Arrays) Pw._colors4Arrays[Fw] = this._colors4Arrays[Fw];
        for (const Fw in this._vectors2) Pw.setVector2(Fw, this._vectors2[Fw]);
        for (const Fw in this._vectors3) Pw.setVector3(Fw, this._vectors3[Fw]);
        for (const Fw in this._vectors4) Pw.setVector4(Fw, this._vectors4[Fw]);
        for (const Fw in this._quaternions) Pw.setQuaternion(Fw, this._quaternions[Fw]);
        for (const Fw in this._quaternionsArrays) Pw._quaternionsArrays[Fw] = this._quaternionsArrays[Fw];
        for (const Fw in this._matrices) Pw.setMatrix(Fw, this._matrices[Fw]);
        for (const Fw in this._matrixArrays) Pw._matrixArrays[Fw] = this._matrixArrays[Fw].slice();
        for (const Fw in this._matrices3x3) Pw.setMatrix3x3(Fw, this._matrices3x3[Fw]);
        for (const Fw in this._matrices2x2) Pw.setMatrix2x2(Fw, this._matrices2x2[Fw]);
        for (const Fw in this._vectors2Arrays) Pw.setArray2(Fw, this._vectors2Arrays[Fw]);
        for (const Fw in this._vectors3Arrays) Pw.setArray3(Fw, this._vectors3Arrays[Fw]);
        for (const Fw in this._vectors4Arrays) Pw.setArray4(Fw, this._vectors4Arrays[Fw]);
        for (const Fw in this._uniformBuffers) Pw.setUniformBuffer(Fw, this._uniformBuffers[Fw]);
        for (const Fw in this._textureSamplers) Pw.setTextureSampler(Fw, this._textureSamplers[Fw]);
        for (const Fw in this._storageBuffers) Pw.setStorageBuffer(Fw, this._storageBuffers[Fw]);
        return Pw
      }
      dispose(ww, Pw, Uw) {
        if (Pw) {
          let ww;
          for (ww in this._textures) this._textures[ww].dispose();
          for (ww in this._internalTextures) this._internalTextures[ww].dispose();
          for (ww in this._textureArrays) {
            const Pw = this._textureArrays[ww];
            for (let ww = 0; ww < Pw.length; ww++) Pw[ww].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ww, Pw, Uw)
      }
      serialize() {
        const ww = ow.c.Serialize(this);
        let Pw;
        for (Pw in ww.customType = "BABYLON.ShaderMaterial", ww.uniqueId = this.uniqueId, ww.options = this._options, ww.shaderPath = this._shaderPath, ww.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ww.stencil = this.stencil.serialize(), ww.textures = {}, this._textures) ww.textures[Pw] = this._textures[Pw].serialize();
        for (Pw in ww.textureArrays = {}, this._textureArrays) {
          ww.textureArrays[Pw] = [];
          const Uw = this._textureArrays[Pw];
          for (let Fw = 0; Fw < Uw.length; Fw++) ww.textureArrays[Pw].push(Uw[Fw].serialize())
        }
        for (Pw in ww.ints = {}, this._ints) ww.ints[Pw] = this._ints[Pw];
        for (Pw in ww.uints = {}, this._uints) ww.uints[Pw] = this._uints[Pw];
        for (Pw in ww.floats = {}, this._floats) ww.floats[Pw] = this._floats[Pw];
        for (Pw in ww.floatsArrays = {}, this._floatsArrays) ww.floatsArrays[Pw] = this._floatsArrays[Pw];
        for (Pw in ww.colors3 = {}, this._colors3) {
          const Uw = this._colors3[Pw];
          ww.colors3[Pw] = [Uw.r, Uw.g, Uw.b]
        }
        for (Pw in ww.colors3Arrays = {}, this._colors3Arrays) ww.colors3Arrays[Pw] = this._colors3Arrays[Pw];
        for (Pw in ww.colors4 = {}, this._colors4) {
          const Uw = this._colors4[Pw];
          ww.colors4[Pw] = [Uw.r, Uw.g, Uw.b, Uw.a]
        }
        for (Pw in ww.colors4Arrays = {}, this._colors4Arrays) ww.colors4Arrays[Pw] = this._colors4Arrays[Pw];
        for (Pw in ww.vectors2 = {}, this._vectors2) {
          const Uw = this._vectors2[Pw];
          ww.vectors2[Pw] = [Uw.x, Uw.y]
        }
        for (Pw in ww.vectors3 = {}, this._vectors3) {
          const Uw = this._vectors3[Pw];
          ww.vectors3[Pw] = [Uw.x, Uw.y, Uw.z]
        }
        for (Pw in ww.vectors4 = {}, this._vectors4) {
          const Uw = this._vectors4[Pw];
          ww.vectors4[Pw] = [Uw.x, Uw.y, Uw.z, Uw.w]
        }
        for (Pw in ww.quaternions = {}, this._quaternions) ww.quaternions[Pw] = this._quaternions[Pw].sUw();
        for (Pw in ww.matrices = {}, this._matrices) ww.matrices[Pw] = this._matrices[Pw].sUw();
        for (Pw in ww.matrixArray = {}, this._matrixArrays) ww.matrixArray[Pw] = this._matrixArrays[Pw];
        for (Pw in ww.matrices3x3 = {}, this._matrices3x3) ww.matrices3x3[Pw] = this._matrices3x3[Pw];
        for (Pw in ww.matrices2x2 = {}, this._matrices2x2) ww.matrices2x2[Pw] = this._matrices2x2[Pw];
        for (Pw in ww.vectors2Arrays = {}, this._vectors2Arrays) ww.vectors2Arrays[Pw] = this._vectors2Arrays[Pw];
        for (Pw in ww.vectors3Arrays = {}, this._vectors3Arrays) ww.vectors3Arrays[Pw] = this._vectors3Arrays[Pw];
        for (Pw in ww.vectors4Arrays = {}, this._vectors4Arrays) ww.vectors4Arrays[Pw] = this._vectors4Arrays[Pw];
        for (Pw in ww.quaternionsArrays = {}, this._quaternionsArrays) ww.quaternionsArrays[Pw] = this._quaternionsArrays[Pw];
        return ww
      }
    }
    gw.SnippetUrl = "https://snippet.babylonjs.com";
    var Ww, nw, sw = Uw(42965);
    class aw extends uw.c {
      _isShaderMaterial(ww) {
        return !!ww && "ShaderMaterial" === ww.getClassName()
      }
      constructor(ww) {
        let Pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          uw = arguments.length > 5 ? arguments[5] : void 0,
          jw = arguments.length > 6 ? arguments[6] : void 0,
          pw = arguments.length > 7 ? arguments[7] : void 0;
        super(ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Pw, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = uw, this.useVertexAlpha = jw, this.color = new Fw.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Pw && (this.color = Pw.color.clone(), this.alpha = Pw.alpha, this.useVertexColor = Pw.useVertexColor, this.useVertexAlpha = Pw.useVertexAlpha), this.intersectionThreshold = .1;
        const ow = {
          attributes: [Dw.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? ow.defines.push("#define VERTEXALPHA") : ow.needAlphaBlending = !1, this.useVertexColor ? (ow.defines.push("#define VERTEXCOLOR"), ow.attributes.push(Dw.l.ColorKind)) : (ow.uniforms.push("color"), this._color4 = new Fw.h), pw) this.material = pw;
        else {
          this.K4().jW().isWebGPU && !aw.ForceGLSL && (this._shaderLanguage = 1), ow.shaderLanguage = this._shaderLanguage, ow.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Uw.e(404).then((() => Uw(56351))), Uw.e(407).then((() => Uw(56356)))]) : await Promise.all([Uw.e(394).then((() => Uw(56365))), Uw.e(397).then((() => Uw(56371)))])
          };
          const ww = new gw("colorShader", this.K4(), "color", ow, !1);
          ww.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ww)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ww) {
        const Pw = this.material;
        if (Pw === ww) return;
        const Uw = Pw && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ww), Uw && Pw?.dispose()
      }
      _setInternalMaterial(ww) {
        this._setMaterial(ww), this.material && (this.material.fillMode = pw.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ww) {}
      _bind(ww, Pw) {
        if (!this._geometry) return this;
        const Uw = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Pw, Uw) : this._geometry._bind(Pw, Uw, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ww,
            g: Pw,
            b: Uw
          } = this.color;
          this._color4.set(ww, Pw, Uw, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ww, Pw, Uw) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Fw = this.K4().jW();
        return this._unIndexed ? Fw.drawArraysType(pw.e.LineListDrawMode, ww.verticesStart, ww.verticesCount, Uw) : Fw.drawElementsType(pw.e.LineListDrawMode, ww.indexStart, ww.indexCount, Uw), this
      }
      dispose(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Pw) && this.material?.dispose(!1, !1, !0), super.dispose(ww)
      }
      clone(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        if (Pw && void 0 === Pw._addToSceneRootNodes) {
          const Uw = Pw;
          return Uw.source = this, new aw(ww, this.K4(), Uw.parent, Uw.source, Uw.doNotCloneChildren)
        }
        return new aw(ww, this.K4(), Pw, this, Uw)
      }
      createInstance(ww) {
        const Pw = new Aw(ww, this);
        if (this.IFw) {
          Pw.IFw = {};
          for (const ww in this.IFw) Pw.IFw[ww] = this.IFw[ww]
        }
        return Pw
      }
      serialize(ww) {
        super.serialize(ww), ww.color = this.color.sUw(), ww.alpha = this.alpha
      }
      static Parse(ww, Pw) {
        const Uw = new aw(ww.name, Pw);
        return Uw.color = Fw.e.FromArray(ww.color), Uw.alpha = ww.alpha, Uw
      }
    }
    aw.ForceGLSL = !1;
    class Aw extends jw.d {
      constructor(ww, Pw) {
        super(ww, Pw), this.intersectionThreshold = Pw.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let lw = !1;

    function dw() {
      lw || (lw = !0, uw.c._LinesMeshParser = (ww, Pw) => aw.Parse(ww, Pw))
    }(Ww = aw.prototype).enableEdgesRendering ?? (Ww.enableEdgesRendering = (0, sw.g)("LinesMesh", "enableEdgesRendering")), (nw = Aw.prototype).enableEdgesRendering ?? (nw.enableEdgesRendering = (0, sw.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);