export const id = 300;
export const ids = [300];
export const modules = {
  42585: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Zs
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(42587),
      ls = fs(42624),
      Fs = fs(42573),
      vs = fs(42490);
    let Us = (() => {
      var ss;
      let Qs, fs, Ks, ls, Us, Hs, as, Bs, Os, As, Ms, ys = [],
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        hs = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [];
      return ss = class {
        constructor() {
          this.keysUp = (0, Ts.l)(this, ys, [38]), this.keysUpward = ((0, Ts.l)(this, es), (0, Ts.l)(this, ns, [33])), this.keysDown = ((0, Ts.l)(this, Ns), (0, Ts.l)(this, cs, [40])), this.keysDownward = ((0, Ts.l)(this, Gs), (0, Ts.l)(this, Cs, [34])), this.keysLeft = ((0, Ts.l)(this, ks), (0, Ts.l)(this, hs, [37])), this.keysRight = ((0, Ts.l)(this, Zs), (0, Ts.l)(this, Ls, [39])), this.rotationSpeed = ((0, Ts.l)(this, ds), (0, Ts.l)(this, ts, .5)), this.keysRotateLeft = ((0, Ts.l)(this, rs), (0, Ts.l)(this, us, [])), this.keysRotateRight = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, [])), this.keysRotateUp = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, [])), this.keysRotateDown = ((0, Ts.l)(this, ms), (0, Ts.l)(this, is, [])), this._keys = ((0, Ts.l)(this, Vs), new Array)
        }
        attachControl(ss) {
          ss = vs.k.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Rm(), this._engine = this._scene.tO(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qs => {
            const fs = Qs.event;
            if (!fs.metaKey)
              if (Qs.type === Fs.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(fs.keyCode) || -1 !== this.keysDown.indexOf(fs.keyCode) || -1 !== this.keysLeft.indexOf(fs.keyCode) || -1 !== this.keysRight.indexOf(fs.keyCode) || -1 !== this.keysUpward.indexOf(fs.keyCode) || -1 !== this.keysDownward.indexOf(fs.keyCode) || -1 !== this.keysRotateLeft.indexOf(fs.keyCode) || -1 !== this.keysRotateRight.indexOf(fs.keyCode) || -1 !== this.keysRotateUp.indexOf(fs.keyCode) || -1 !== this.keysRotateDown.indexOf(fs.keyCode)) {
                  -1 === this._keys.indexOf(fs.keyCode) && this._keys.push(fs.keyCode), ss || fs.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(fs.keyCode) || -1 !== this.keysDown.indexOf(fs.keyCode) || -1 !== this.keysLeft.indexOf(fs.keyCode) || -1 !== this.keysRight.indexOf(fs.keyCode) || -1 !== this.keysUpward.indexOf(fs.keyCode) || -1 !== this.keysDownward.indexOf(fs.keyCode) || -1 !== this.keysRotateLeft.indexOf(fs.keyCode) || -1 !== this.keysRotateRight.indexOf(fs.keyCode) || -1 !== this.keysRotateUp.indexOf(fs.keyCode) || -1 !== this.keysRotateDown.indexOf(fs.keyCode)) {
              const Qs = this._keys.indexOf(fs.keyCode);
              Qs >= 0 && this._keys.splice(Qs, 1), ss || fs.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Qs = ss.movement.input,
              fs = Qs.getEntry("keyboard", "translate"),
              Ts = Qs.getEntry("keyboard", "rotate"),
              ws = Ts?.sensitivity ?? 1,
              Ks = ss._localDirection.WQs(0, 0, 0);
            for (let Ds = 0; Ds < this._keys.length; Ds++) {
              const Qs = this._keys[Ds]; - 1 !== this.keysLeft.indexOf(Qs) ? Ks.x -= 1 : -1 !== this.keysUp.indexOf(Qs) ? Ks.z += 1 : -1 !== this.keysRight.indexOf(Qs) ? Ks.x += 1 : -1 !== this.keysDown.indexOf(Qs) ? Ks.z -= 1 : -1 !== this.keysUpward.indexOf(Qs) ? Ks.y += 1 : -1 !== this.keysDownward.indexOf(Qs) ? Ks.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Qs) ? Ts && (ss.cameraRotation.y -= this._getLocalRotation() * ws) : -1 !== this.keysRotateRight.indexOf(Qs) ? Ts && (ss.cameraRotation.y += this._getLocalRotation() * ws) : -1 !== this.keysRotateUp.indexOf(Qs) ? Ts && (ss.cameraRotation.x -= this._getLocalRotation() * ws) : -1 !== this.keysRotateDown.indexOf(Qs) && Ts && (ss.cameraRotation.x += this._getLocalRotation() * ws)
            }
            if (fs && (0 !== Ks.x || 0 !== Ks.y || 0 !== Ks.z)) {
              const Qs = ss._computeLocalCameraSpeed() * (fs.sensitivity ?? 1);
              Ks.normalize().scaleInPlace(Qs), ss.Rm().useRightHandedSystem && (Ks.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), Ds.m.TransformNormalToRef(Ks, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transformedDirection)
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
          const ss = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ss
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ks = [(0, ws.J)()], ls = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.J)()], as = [(0, ws.J)()], Bs = [(0, ws.J)()], Os = [(0, ws.J)()], As = [(0, ws.J)()], Ms = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Qs) => {
              ss.keysUp = Qs
            }
          },
          metadata: Ds
        }, ys, es), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUpward" in ss,
            get: ss => ss.keysUpward,
            set: (ss, Qs) => {
              ss.keysUpward = Qs
            }
          },
          metadata: Ds
        }, ns, Ns), (0, Ts.i)(null, null, Ks, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Qs) => {
              ss.keysDown = Qs
            }
          },
          metadata: Ds
        }, cs, Gs), (0, Ts.i)(null, null, ls, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDownward" in ss,
            get: ss => ss.keysDownward,
            set: (ss, Qs) => {
              ss.keysDownward = Qs
            }
          },
          metadata: Ds
        }, Cs, ks), (0, Ts.i)(null, null, Us, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Qs) => {
              ss.keysLeft = Qs
            }
          },
          metadata: Ds
        }, hs, Zs), (0, Ts.i)(null, null, Hs, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Qs) => {
              ss.keysRight = Qs
            }
          },
          metadata: Ds
        }, Ls, ds), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "rotationSpeed" in ss,
            get: ss => ss.rotationSpeed,
            set: (ss, Qs) => {
              ss.rotationSpeed = Qs
            }
          },
          metadata: Ds
        }, ts, rs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateLeft" in ss,
            get: ss => ss.keysRotateLeft,
            set: (ss, Qs) => {
              ss.keysRotateLeft = Qs
            }
          },
          metadata: Ds
        }, us, Is), (0, Ts.i)(null, null, Os, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateRight" in ss,
            get: ss => ss.keysRotateRight,
            set: (ss, Qs) => {
              ss.keysRotateRight = Qs
            }
          },
          metadata: Ds
        }, ps, xs), (0, Ts.i)(null, null, As, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateUp" in ss,
            get: ss => ss.keysRotateUp,
            set: (ss, Qs) => {
              ss.keysRotateUp = Qs
            }
          },
          metadata: Ds
        }, qs, ms), (0, Ts.i)(null, null, Ms, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateDown" in ss,
            get: ss => ss.keysRotateDown,
            set: (ss, Qs) => {
              ss.keysRotateDown = Qs
            }
          },
          metadata: Ds
        }, is, Vs), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss
    })();
    ls.b.FreeCameraKeyboardMoveInput = Us;
    var Hs = fs(39081),
      as = fs(42568);
    let Bs = (() => {
      var ss;
      let Qs, fs, Ds = [],
        Ks = [],
        ls = [],
        Fs = [];
      return ss = class {
        _applyPointerRotation(ss, Qs) {
          this._pointerConditions.button = this._currentActiveButton;
          const fs = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!fs || "rotate" !== fs.interaction) return;
          const Ts = fs.L_ ?? fs.sensitivity ?? 1 / this.angularSensibility,
            ws = fs.J_ ?? fs.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ss * Ts, this.camera.cameraRotation.x += Qs * ws
        }
        constructor() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ss, this.buttons = (0, Ts.l)(this, Ds, [0, 1, 2]), this.angularSensibility = ((0, Ts.l)(this, Ks), (0, Ts.l)(this, ls, 2e3)), this._pointerInput = (0, Ts.l)(this, Fs), this._previousPosition = null, this.onPointerMovedObservable = new Hs.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ss) {
          ss = vs.k.BackCompatCameraNoPreventDefault(arguments);
          const Qs = this.camera.tO(),
            fs = Qs.getInputElement();
          this._pointerInput || (this._pointerInput = Ts => {
            const ws = Ts.event,
              Ds = "touch" === ws.pointerType;
            if (!this.touchEnabled && Ds) return;
            if (Ts.type !== as.b.POINTERMOVE && -1 === this.buttons.indexOf(ws.button)) return;
            const Ks = ws.target;
            if (Ts.type === as.b.POINTERDOWN) {
              if (Ds && -1 !== this._activePointerId || !Ds && -1 !== this._currentActiveButton) return;
              this._activePointerId = ws.pointerId;
              try {
                Ks?.setPointerCapture(ws.pointerId)
              } catch (ls) {} - 1 === this._currentActiveButton && (this._currentActiveButton = ws.button), this._previousPosition = {
                x: ws.clientX,
                y: ws.clientY
              }, ss || (ws.preventDefault(), fs && fs.focus()), Qs.isPointerLock && this._onMouseMove && this._onMouseMove(Ts.event)
            } else if (Ts.type === as.b.POINTERUP) {
              if (Ds && this._activePointerId !== ws.pointerId || !Ds && this._currentActiveButton !== ws.button) return;
              try {
                Ks?.releasePointerCapture(ws.pointerId)
              } catch (ls) {}
              this._currentActiveButton = -1, this._previousPosition = null, ss || ws.preventDefault(), this._activePointerId = -1
            } else if (Ts.type === as.b.POINTERMOVE && (this._activePointerId === ws.pointerId || !Ds))
              if (Qs.isPointerLock && this._onMouseMove) this._onMouseMove(Ts.event);
              else if (this._previousPosition) {
              const Qs = this.camera._calculateHandednessMultiplier(),
                fs = (ws.clientX - this._previousPosition.x) * Qs,
                Ts = (ws.clientY - this._previousPosition.y) * Qs;
              this._allowCameraRotation && this._applyPointerRotation(fs, Ts), this.onPointerMovedObservable.notifyObservers({
                offsetX: fs,
                offsetY: Ts
              }), this._previousPosition = {
                x: ws.clientX,
                y: ws.clientY
              }, ss || ws.preventDefault()
            }
          }), this._onMouseMove = fs => {
            if (!Qs.isPointerLock) return;
            const Ts = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(fs.movementX * Ts, fs.movementY * Ts), this._previousPosition = null, ss || fs.preventDefault()
          }, this._observer = this.camera.Rm()._inputManager._addCameraPointerObserver(this._pointerInput, as.b.POINTERDOWN | as.b.POINTERUP | as.b.POINTERMOVE), fs && (this._contextMenuBind = ss => this.onContextMenu(ss), fs.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ss) {
          ss.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.Rm()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ss = this.camera.tO().getInputElement();
              ss && ss.removeEventListener("contextmenu", this._contextMenuBind)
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
        const vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ss => "buttons" in ss,
            get: ss => ss.buttons,
            set: (ss, Qs) => {
              ss.buttons = Qs
            }
          },
          metadata: vs
        }, Ds, Ks), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSensibility" in ss,
            get: ss => ss.angularSensibility,
            set: (ss, Qs) => {
              ss.angularSensibility = Qs
            }
          },
          metadata: vs
        }, ls, Fs), vs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vs
        })
      })(), ss
    })();
    ls.b.FreeCameraMouseInput = Bs;
    var Os = fs(42575);
    let As = (() => {
      var ss;
      let Qs, fs, Ds, Ks = [],
        ls = [],
        Fs = [],
        Us = [],
        Bs = [],
        As = [];
      return ss = class {
        constructor() {
          this.wheelPrecisionX = (0, Ts.l)(this, Ks, 3), this.wheelPrecisionY = ((0, Ts.l)(this, ls), (0, Ts.l)(this, Fs, 3)), this.wheelPrecisionZ = ((0, Ts.l)(this, Us), (0, Ts.l)(this, Bs, 3)), this.onChangedObservable = ((0, Ts.l)(this, As), new Hs.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ss) {
          ss = vs.k.BackCompatCameraNoPreventDefault(arguments), this._wheel = Qs => {
            if (Qs.type !== as.b.POINTERWHEEL) return;
            const fs = Qs.event,
              Ts = fs.deltaMode === Os.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Ts * fs.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Ts * fs.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Ts * fs.deltaZ / this._normalize, fs.preventDefault && (ss || fs.preventDefault())
          }, this._observer = this.camera.Rm()._inputManager._addCameraPointerObserver(this._wheel, as.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.Rm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionX" in ss,
            get: ss => ss.wheelPrecisionX,
            set: (ss, Qs) => {
              ss.wheelPrecisionX = Qs
            }
          },
          metadata: vs
        }, Ks, ls), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionY" in ss,
            get: ss => ss.wheelPrecisionY,
            set: (ss, Qs) => {
              ss.wheelPrecisionY = Qs
            }
          },
          metadata: vs
        }, Fs, Us), (0, Ts.i)(null, null, Ds, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionZ" in ss,
            get: ss => ss.wheelPrecisionZ,
            set: (ss, Qs) => {
              ss.wheelPrecisionZ = Qs
            }
          },
          metadata: vs
        }, Bs, As), vs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vs
        })
      })(), ss
    })();
    var Ms;
    ! function(ss) {
      ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
    }(Ms || (Ms = {}));
    let ys = (() => {
      var ss;
      let Qs, fs, Ks, ls, Fs, vs, Us, Hs, as, Bs = As,
        Os = [];
      return ss = class extends Bs {
        constructor() {
          super(...arguments), this.camera = (0, Ts.l)(this, Os), this._moveRelative = Ds.m.Zero(), this._rotateRelative = Ds.m.Zero(), this._moveScene = Ds.m.Zero(), this._wheelXAction = Ms.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ms.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ss) {
          null === ss && this._wheelXAction !== Ms.MoveRelative || (this._wheelXAction = Ms.MoveRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Ms.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ss) {
          null === ss && this._wheelYAction !== Ms.MoveRelative || (this._wheelYAction = Ms.MoveRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Ms.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ss) {
          null === ss && this._wheelZAction !== Ms.MoveRelative || (this._wheelZAction = Ms.MoveRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Ms.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ss) {
          null === ss && this._wheelXAction !== Ms.RotateRelative || (this._wheelXAction = Ms.RotateRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Ms.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ss) {
          null === ss && this._wheelYAction !== Ms.RotateRelative || (this._wheelYAction = Ms.RotateRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Ms.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ss) {
          null === ss && this._wheelZAction !== Ms.RotateRelative || (this._wheelZAction = Ms.RotateRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Ms.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ss) {
          null === ss && this._wheelXAction !== Ms.MoveScene || (this._wheelXAction = Ms.MoveScene, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Ms.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ss) {
          null === ss && this._wheelYAction !== Ms.MoveScene || (this._wheelYAction = Ms.MoveScene, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Ms.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ss) {
          null === ss && this._wheelZAction !== Ms.MoveScene || (this._wheelZAction = Ms.MoveScene, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Ms.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.yQs(0), this._rotateRelative.yQs(0), this._moveScene.yQs(0), this._updateCamera(), this.camera.Rm().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ss = Ds.c.Zero();
          this.camera.getViewMatrix().invertToRef(ss);
          const Qs = Ds.m.Zero();
          Ds.m.TransformNormalToRef(this._moveRelative, ss, Qs), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Qs), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ss, Qs, fs) {
          if (0 === ss) return;
          if (null === Qs || null === fs) return;
          let Ts = null;
          switch (Qs) {
            case Ms.MoveRelative:
              Ts = this._moveRelative;
              break;
            case Ms.RotateRelative:
              Ts = this._rotateRelative;
              break;
            case Ms.MoveScene:
              Ts = this._moveScene
          }
          switch (fs) {
            case 0:
              Ts.set(ss, 0, 0);
              break;
            case 1:
              Ts.set(0, ss, 0);
              break;
            case 2:
              Ts.set(0, 0, ss)
          }
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bs[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ks = [(0, ws.J)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.J)()], as = [(0, ws.J)()], (0, Ts.i)(ss, null, Qs, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelXMoveRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, fs, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelYMoveRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, Ks, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelZMoveRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, ls, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXRotateRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelXRotateRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, Fs, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYRotateRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelYRotateRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, vs, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZRotateRelative" in ss,
            set: (ss, Qs) => {
              ss.wheelZRotateRelative = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, Us, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveScene" in ss,
            set: (ss, Qs) => {
              ss.wheelXMoveScene = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, Hs, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveScene" in ss,
            set: (ss, Qs) => {
              ss.wheelYMoveScene = Qs
            }
          },
          metadata: Ds
        }, null, Os), (0, Ts.i)(ss, null, as, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveScene" in ss,
            set: (ss, Qs) => {
              ss.wheelZMoveScene = Qs
            }
          },
          metadata: Ds
        }, null, Os), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss
    })();
    ls.b.FreeCameraMouseWheelInput = ys;
    let es = (() => {
      var ss;
      let Qs, fs, Ks = [],
        ls = [],
        Fs = [],
        Us = [];
      return ss = class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ss, this.touchAngularSensibility = (0, Ts.l)(this, Ks, 2e5), this.touchMoveSensibility = ((0, Ts.l)(this, ls), (0, Ts.l)(this, Fs, 250)), this.singleFingerRotate = ((0, Ts.l)(this, Us), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = vs.k.IsSafari()
        }
        attachControl(ss) {
          ss = vs.k.BackCompatCameraNoPreventDefault(arguments);
          let Qs = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = fs => {
              const Ts = fs.event,
                ws = "mouse" === Ts.pointerType || this._isSafari && "undefined" === typeof Ts.pointerType;
              if (this.allowMouse || !ws)
                if (fs.type === as.b.POINTERDOWN) {
                  if (ss || Ts.preventDefault(), this._pointerPressed.push(Ts.pointerId), 1 !== this._pointerPressed.length) return;
                  Qs = {
                    x: Ts.clientX,
                    y: Ts.clientY
                  }
                } else if (fs.type === as.b.POINTERUP) {
                ss || Ts.preventDefault();
                const fs = this._pointerPressed.indexOf(Ts.pointerId);
                if (-1 === fs) return;
                if (this._pointerPressed.splice(fs, 1), 0 != fs) return;
                Qs = null, this._offsetX = null, this._offsetY = null
              } else if (fs.type === as.b.POINTERMOVE) {
                if (ss || Ts.preventDefault(), !Qs) return;
                if (0 != this._pointerPressed.indexOf(Ts.pointerId)) return;
                this._offsetX = Ts.clientX - Qs.x, this._offsetY = -(Ts.clientY - Qs.y)
              }
            }), this._observer = this.camera.Rm()._inputManager._addCameraPointerObserver(this._pointerInput, as.b.POINTERDOWN | as.b.POINTERUP | as.b.POINTERMOVE), this._onLostFocus) {
            const ss = this.camera.tO().getInputElement();
            ss && ss.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.Rm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ss = this.camera.tO().getInputElement();
              ss && ss.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ss = this.camera,
            Qs = ss.movement.input,
            fs = Qs.getEntry("touch", "rotate"),
            Ts = Qs.getEntry("touch", "translate"),
            ws = ss._calculateHandednessMultiplier(),
            Ks = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (fs) {
            const Qs = fs.sensitivity ?? 1 / this.touchAngularSensibility;
            ss.cameraRotation.y = this._offsetX * ws * Qs, Ks && (ss.cameraRotation.x = -this._offsetY * ws * Qs)
          }
          if (!Ks && Ts) {
            const Qs = ss._computeLocalCameraSpeed(),
              fs = Ts.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              ws = Ds.i.rO[0];
            ws.WQs(0, 0, Qs * this._offsetY * fs), Ds.c.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, 0, ss._cameraRotationMatrix), Ds.m.TransformCoordinatesToRef(ws, ss._cameraRotationMatrix, ws), ss.cameraDirection.addInPlace(ws)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchAngularSensibility" in ss,
            get: ss => ss.touchAngularSensibility,
            set: (ss, Qs) => {
              ss.touchAngularSensibility = Qs
            }
          },
          metadata: Ds
        }, Ks, ls), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchMoveSensibility" in ss,
            get: ss => ss.touchMoveSensibility,
            set: (ss, Qs) => {
              ss.touchMoveSensibility = Qs
            }
          },
          metadata: Ds
        }, Fs, Us), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss
    })();
    ls.b.FreeCameraTouchInput = es;
    var ns, Ns, cs, Gs = fs(42282);
    class Cs extends ls.f {
      constructor(ss) {
        super(ss), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Us), this
      }
      addMouse() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Bs(ss), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new ys, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new es), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(ns = Cs.prototype).addDeviceOrientation ?? (ns.addDeviceOrientation = (0, Gs.h)("FreeCameraInputsManager", "addDeviceOrientation")), (Ns = Cs.prototype).addVirtualJoystick ?? (Ns.addVirtualJoystick = (0, Gs.h)("FreeCameraInputsManager", "addVirtualJoystick")), (cs = Cs.prototype).addGamepad ?? (cs.addGamepad = (0, Gs.h)("FreeCameraInputsManager", "addGamepad"));
    var ks = fs(42294),
      hs = fs(39095);
    let Zs = (() => {
        var ss;
        let Qs, fs, ls, Fs, Us = Ks.f,
          Hs = [],
          as = [],
          Bs = [],
          Os = [],
          As = [],
          Ms = [],
          ys = [],
          es = [];
        return ss = class extends Us {
          get angularSensibility() {
            const ss = this.inputs.attached.mouse;
            return ss ? ss.angularSensibility : 0
          }
          set angularSensibility(ss) {
            const Qs = this.inputs.attached.mouse;
            Qs && (Qs.angularSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysUp = ss)
          }
          get keysUpward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUpward : []
          }
          set keysUpward(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysUpward = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysDown = ss)
          }
          get keysDownward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDownward : []
          }
          set keysDownward(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysDownward = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRight = ss)
          }
          get keysRotateLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateLeft : []
          }
          set keysRotateLeft(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRotateLeft = ss)
          }
          get keysRotateRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateRight : []
          }
          set keysRotateRight(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRotateRight = ss)
          }
          get keysRotateUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateUp : []
          }
          set keysRotateUp(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRotateUp = ss)
          }
          get keysRotateDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateDown : []
          }
          set keysRotateDown(ss) {
            const Qs = this.inputs.attached.keyboard;
            Qs && (Qs.keysRotateDown = ss)
          }
          constructor(ss, Qs, fs) {
            var ws;
            super(ss, Qs, fs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), ws = this, this.ellipsoid = (0, Ts.l)(this, Hs, new Ds.m(.5, 1, .5)), this.ellipsoidOffset = ((0, Ts.l)(this, as), (0, Ts.l)(this, Bs, new Ds.m(0, 0, 0))), this.checkCollisions = ((0, Ts.l)(this, Os), (0, Ts.l)(this, As, !1)), this.applyGravity = ((0, Ts.l)(this, Ms), (0, Ts.l)(this, ys, !1)), this.inputs = (0, Ts.l)(this, es), this._needMoveForGravity = !1, this._oldPosition = Ds.m.Zero(), this._diffPosition = Ds.m.Zero(), this._newPosition = Ds.m.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ss, Qs) {
              let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ws._newPosition.RJ(Qs), ws._newPosition.subtractToRef(ws._oldPosition, ws._diffPosition), ws._diffPosition.length() > ks.c.CollisionsEpsilon && (ws.position.addToRef(ws._diffPosition, ws._deferredPositionUpdate), ws._deferOnly ? ws._deferredUpdated = !0 : ws.position.RJ(ws._deferredPositionUpdate), ws.da && fs && ws.da(fs))
            }, this.inputs = new Cs(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ss, Qs) {
            Qs = vs.k.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Qs)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Ds.m(0, 0, 0), this.cameraRotation = new Ds.k(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ss) {
            this._collisionMask = isNaN(ss) ? -1 : ss
          }
          _collideWithWorld(ss) {
            let Qs;
            Qs = this.parent ? Ds.m.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Qs.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const fs = this.Rm().collisionCoordinator;
            this._collider || (this._collider = fs.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Ts = ss;
            this.applyGravity && (Ts = ss.add(this.Rm().gravity)), fs.getNewPosition(this._oldPosition, Ts, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Ds.m.Zero(), this._transformedDirection = Ds.m.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(ss) {
            this._needMoveForGravity = ss
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.Rm().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.F)()], fs = [(0, ws.F)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoid" in ss,
              get: ss => ss.ellipsoid,
              set: (ss, Qs) => {
                ss.ellipsoid = Qs
              }
            },
            metadata: Ds
          }, Hs, as), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoidOffset" in ss,
              get: ss => ss.ellipsoidOffset,
              set: (ss, Qs) => {
                ss.ellipsoidOffset = Qs
              }
            },
            metadata: Ds
          }, Bs, Os), (0, Ts.i)(null, null, ls, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ss => "checkCollisions" in ss,
              get: ss => ss.checkCollisions,
              set: (ss, Qs) => {
                ss.checkCollisions = Qs
              }
            },
            metadata: Ds
          }, As, Ms), (0, Ts.i)(null, null, Fs, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyGravity" in ss,
              get: ss => ss.applyGravity,
              set: (ss, Qs) => {
                ss.applyGravity = Qs
              }
            },
            metadata: Ds
          }, ys, es), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Ls = !1;
    Ls || (Ls = !0, (0, hs.h)("BABYLON.FreeCamera", Zs))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);