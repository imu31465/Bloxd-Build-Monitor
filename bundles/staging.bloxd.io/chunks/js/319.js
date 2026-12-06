export const id = 319;
export const ids = [319];
export const modules = {
  43773: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Vs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(43779),
      Os = ts(43799),
      zs = ts(43752),
      hs = ts(43686);
    let ps = (() => {
      var ss;
      let Cs, ts, Ps, Os, ps, xs, Ds, qs, fs, Hs, Ts, Ms = [],
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        ls = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [];
      return ss = class {
        constructor() {
          this.keysUp = (0, ks.k)(this, Ms, [38]), this.keysUpward = ((0, ks.k)(this, ws), (0, ks.k)(this, Xs, [33])), this.keysDown = ((0, ks.k)(this, As), (0, ks.k)(this, Ss, [40])), this.keysDownward = ((0, ks.k)(this, us), (0, ks.k)(this, ns, [34])), this.keysLeft = ((0, ks.k)(this, vs), (0, ks.k)(this, ls, [37])), this.keysRight = ((0, ks.k)(this, Vs), (0, ks.k)(this, Gs, [39])), this.rotationSpeed = ((0, ks.k)(this, as), (0, ks.k)(this, Fs, .5)), this.keysRotateLeft = ((0, ks.k)(this, Bs), (0, ks.k)(this, bs, [])), this.keysRotateRight = ((0, ks.k)(this, cs), (0, ks.k)(this, Ks, [])), this.keysRotateUp = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, [])), this.keysRotateDown = ((0, ks.k)(this, gs), (0, ks.k)(this, Us, [])), this._keys = ((0, ks.k)(this, ys), new Array)
        }
        attachControl(ss) {
          ss = hs.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.JY(), this._engine = this._scene.zH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Cs => {
            const ts = Cs.event;
            if (!ts.metaKey)
              if (Cs.type === zs.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysUpward.indexOf(ts.keyCode) || -1 !== this.keysDownward.indexOf(ts.keyCode) || -1 !== this.keysRotateLeft.indexOf(ts.keyCode) || -1 !== this.keysRotateRight.indexOf(ts.keyCode) || -1 !== this.keysRotateUp.indexOf(ts.keyCode) || -1 !== this.keysRotateDown.indexOf(ts.keyCode)) {
                  -1 === this._keys.indexOf(ts.keyCode) && this._keys.push(ts.keyCode), ss || ts.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysUpward.indexOf(ts.keyCode) || -1 !== this.keysDownward.indexOf(ts.keyCode) || -1 !== this.keysRotateLeft.indexOf(ts.keyCode) || -1 !== this.keysRotateRight.indexOf(ts.keyCode) || -1 !== this.keysRotateUp.indexOf(ts.keyCode) || -1 !== this.keysRotateDown.indexOf(ts.keyCode)) {
              const Cs = this._keys.indexOf(ts.keyCode);
              Cs >= 0 && this._keys.splice(Cs, 1), ss || ts.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Cs = ss.movement.input,
              ts = Cs.getEntry("keyboard", "translate"),
              ks = Cs.getEntry("keyboard", "rotate"),
              os = ks?.sensitivity ?? 1,
              Ps = ss._localDirection.Bks(0, 0, 0);
            for (let Es = 0; Es < this._keys.length; Es++) {
              const Cs = this._keys[Es]; - 1 !== this.keysLeft.indexOf(Cs) ? Ps.x -= 1 : -1 !== this.keysUp.indexOf(Cs) ? Ps.z += 1 : -1 !== this.keysRight.indexOf(Cs) ? Ps.x += 1 : -1 !== this.keysDown.indexOf(Cs) ? Ps.z -= 1 : -1 !== this.keysUpward.indexOf(Cs) ? Ps.y += 1 : -1 !== this.keysDownward.indexOf(Cs) ? Ps.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Cs) ? ks && (ss.cameraRotation.y -= this._getLocalRotation() * os) : -1 !== this.keysRotateRight.indexOf(Cs) ? ks && (ss.cameraRotation.y += this._getLocalRotation() * os) : -1 !== this.keysRotateUp.indexOf(Cs) ? ks && (ss.cameraRotation.x -= this._getLocalRotation() * os) : -1 !== this.keysRotateDown.indexOf(Cs) && ks && (ss.cameraRotation.x += this._getLocalRotation() * os)
            }
            if (ts && (0 !== Ps.x || 0 !== Ps.y || 0 !== Ps.z)) {
              const Cs = ss._computeLocalCameraSpeed() * (ts.sensitivity ?? 1);
              Ps.normalize().scaleInPlace(Cs), ss.JY().useRightHandedSystem && (Ps.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), Es.r.TransformNormalToRef(Ps, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transformedDirection)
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
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], Ts = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Cs) => {
              ss.keysUp = Cs
            }
          },
          metadata: Es
        }, Ms, ws), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUpward" in ss,
            get: ss => ss.keysUpward,
            set: (ss, Cs) => {
              ss.keysUpward = Cs
            }
          },
          metadata: Es
        }, Xs, As), (0, ks.h)(null, null, Ps, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Cs) => {
              ss.keysDown = Cs
            }
          },
          metadata: Es
        }, Ss, us), (0, ks.h)(null, null, Os, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDownward" in ss,
            get: ss => ss.keysDownward,
            set: (ss, Cs) => {
              ss.keysDownward = Cs
            }
          },
          metadata: Es
        }, ns, vs), (0, ks.h)(null, null, ps, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Cs) => {
              ss.keysLeft = Cs
            }
          },
          metadata: Es
        }, ls, Vs), (0, ks.h)(null, null, xs, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Cs) => {
              ss.keysRight = Cs
            }
          },
          metadata: Es
        }, Gs, as), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "rotationSpeed" in ss,
            get: ss => ss.rotationSpeed,
            set: (ss, Cs) => {
              ss.rotationSpeed = Cs
            }
          },
          metadata: Es
        }, Fs, Bs), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateLeft" in ss,
            get: ss => ss.keysRotateLeft,
            set: (ss, Cs) => {
              ss.keysRotateLeft = Cs
            }
          },
          metadata: Es
        }, bs, cs), (0, ks.h)(null, null, fs, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateRight" in ss,
            get: ss => ss.keysRotateRight,
            set: (ss, Cs) => {
              ss.keysRotateRight = Cs
            }
          },
          metadata: Es
        }, Ks, Rs), (0, ks.h)(null, null, Hs, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateUp" in ss,
            get: ss => ss.keysRotateUp,
            set: (ss, Cs) => {
              ss.keysRotateUp = Cs
            }
          },
          metadata: Es
        }, Ls, gs), (0, ks.h)(null, null, Ts, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateDown" in ss,
            get: ss => ss.keysRotateDown,
            set: (ss, Cs) => {
              ss.keysRotateDown = Cs
            }
          },
          metadata: Es
        }, Us, ys), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    Os.e.FreeCameraKeyboardMoveInput = ps;
    var xs = ts(40199),
      Ds = ts(43744);
    let qs = (() => {
      var ss;
      let Cs, ts, Es = [],
        Ps = [],
        Os = [],
        zs = [];
      return ss = class {
        _applyPointerRotation(ss, Cs) {
          this._pointerConditions.button = this._currentActiveButton;
          const ts = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!ts || "rotate" !== ts.interaction) return;
          const ks = ts.Lss ?? ts.sensitivity ?? 1 / this.angularSensibility,
            os = ts.gss ?? ts.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ss * ks, this.camera.cameraRotation.x += Cs * os
        }
        constructor() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ss, this.buttons = (0, ks.k)(this, Es, [0, 1, 2]), this.angularSensibility = ((0, ks.k)(this, Ps), (0, ks.k)(this, Os, 2e3)), this._pointerInput = (0, ks.k)(this, zs), this._previousPosition = null, this.onPointerMovedObservable = new xs.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ss) {
          ss = hs.h.BackCompatCameraNoPreventDefault(arguments);
          const Cs = this.camera.zH(),
            ts = Cs.getInputElement();
          this._pointerInput || (this._pointerInput = ks => {
            const os = ks.event,
              Es = "touch" === os.pointerType;
            if (!this.touchEnabled && Es) return;
            if (ks.type !== Ds.c.POINTERMOVE && -1 === this.buttons.indexOf(os.button)) return;
            const Ps = os.target;
            if (ks.type === Ds.c.POINTERDOWN) {
              if (Es && -1 !== this._activePointerId || !Es && -1 !== this._currentActiveButton) return;
              this._activePointerId = os.pointerId;
              try {
                Ps?.setPointerCapture(os.pointerId)
              } catch (Os) {} - 1 === this._currentActiveButton && (this._currentActiveButton = os.button), this._previousPosition = {
                x: os.clientX,
                y: os.clientY
              }, ss || (os.preventDefault(), ts && ts.focus()), Cs.isPointerLock && this._onMouseMove && this._onMouseMove(ks.event)
            } else if (ks.type === Ds.c.POINTERUP) {
              if (Es && this._activePointerId !== os.pointerId || !Es && this._currentActiveButton !== os.button) return;
              try {
                Ps?.releasePointerCapture(os.pointerId)
              } catch (Os) {}
              this._currentActiveButton = -1, this._previousPosition = null, ss || os.preventDefault(), this._activePointerId = -1
            } else if (ks.type === Ds.c.POINTERMOVE && (this._activePointerId === os.pointerId || !Es))
              if (Cs.isPointerLock && this._onMouseMove) this._onMouseMove(ks.event);
              else if (this._previousPosition) {
              const Cs = this.camera._calculateHandednessMultiplier(),
                ts = (os.clientX - this._previousPosition.x) * Cs,
                ks = (os.clientY - this._previousPosition.y) * Cs;
              this._allowCameraRotation && this._applyPointerRotation(ts, ks), this.onPointerMovedObservable.notifyObservers({
                offsetX: ts,
                offsetY: ks
              }), this._previousPosition = {
                x: os.clientX,
                y: os.clientY
              }, ss || os.preventDefault()
            }
          }), this._onMouseMove = ts => {
            if (!Cs.isPointerLock) return;
            const ks = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(ts.movementX * ks, ts.movementY * ks), this._previousPosition = null, ss || ts.preventDefault()
          }, this._observer = this.camera.JY()._inputManager._addCameraPointerObserver(this._pointerInput, Ds.c.POINTERDOWN | Ds.c.POINTERUP | Ds.c.POINTERMOVE), ts && (this._contextMenuBind = ss => this.onContextMenu(ss), ts.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ss) {
          ss.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.JY()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ss = this.camera.zH().getInputElement();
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
        const hs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ss => "buttons" in ss,
            get: ss => ss.buttons,
            set: (ss, Cs) => {
              ss.buttons = Cs
            }
          },
          metadata: hs
        }, Es, Ps), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSensibility" in ss,
            get: ss => ss.angularSensibility,
            set: (ss, Cs) => {
              ss.angularSensibility = Cs
            }
          },
          metadata: hs
        }, Os, zs), hs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hs
        })
      })(), ss
    })();
    Os.e.FreeCameraMouseInput = qs;
    var fs = ts(43756);
    let Hs = (() => {
      var ss;
      let Cs, ts, Es, Ps = [],
        Os = [],
        zs = [],
        ps = [],
        qs = [],
        Hs = [];
      return ss = class {
        constructor() {
          this.wheelPrecisionX = (0, ks.k)(this, Ps, 3), this.wheelPrecisionY = ((0, ks.k)(this, Os), (0, ks.k)(this, zs, 3)), this.wheelPrecisionZ = ((0, ks.k)(this, ps), (0, ks.k)(this, qs, 3)), this.onChangedObservable = ((0, ks.k)(this, Hs), new xs.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ss) {
          ss = hs.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = Cs => {
            if (Cs.type !== Ds.c.POINTERWHEEL) return;
            const ts = Cs.event,
              ks = ts.deltaMode === fs.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * ks * ts.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * ks * ts.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * ks * ts.deltaZ / this._normalize, ts.preventDefault && (ss || ts.preventDefault())
          }, this._observer = this.camera.JY()._inputManager._addCameraPointerObserver(this._wheel, Ds.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.JY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const hs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionX" in ss,
            get: ss => ss.wheelPrecisionX,
            set: (ss, Cs) => {
              ss.wheelPrecisionX = Cs
            }
          },
          metadata: hs
        }, Ps, Os), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionY" in ss,
            get: ss => ss.wheelPrecisionY,
            set: (ss, Cs) => {
              ss.wheelPrecisionY = Cs
            }
          },
          metadata: hs
        }, zs, ps), (0, ks.h)(null, null, Es, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionZ" in ss,
            get: ss => ss.wheelPrecisionZ,
            set: (ss, Cs) => {
              ss.wheelPrecisionZ = Cs
            }
          },
          metadata: hs
        }, qs, Hs), hs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hs
        })
      })(), ss
    })();
    var Ts;
    ! function(ss) {
      ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
    }(Ts || (Ts = {}));
    let Ms = (() => {
      var ss;
      let Cs, ts, Ps, Os, zs, hs, ps, xs, Ds, qs = Hs,
        fs = [];
      return ss = class extends qs {
        constructor() {
          super(...arguments), this.camera = (0, ks.k)(this, fs), this._moveRelative = Es.r.Zero(), this._rotateRelative = Es.r.Zero(), this._moveScene = Es.r.Zero(), this._wheelXAction = Ts.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ts.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ss) {
          null === ss && this._wheelXAction !== Ts.MoveRelative || (this._wheelXAction = Ts.MoveRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Ts.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ss) {
          null === ss && this._wheelYAction !== Ts.MoveRelative || (this._wheelYAction = Ts.MoveRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Ts.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ss) {
          null === ss && this._wheelZAction !== Ts.MoveRelative || (this._wheelZAction = Ts.MoveRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Ts.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ss) {
          null === ss && this._wheelXAction !== Ts.RotateRelative || (this._wheelXAction = Ts.RotateRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Ts.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ss) {
          null === ss && this._wheelYAction !== Ts.RotateRelative || (this._wheelYAction = Ts.RotateRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Ts.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ss) {
          null === ss && this._wheelZAction !== Ts.RotateRelative || (this._wheelZAction = Ts.RotateRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Ts.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ss) {
          null === ss && this._wheelXAction !== Ts.MoveScene || (this._wheelXAction = Ts.MoveScene, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Ts.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ss) {
          null === ss && this._wheelYAction !== Ts.MoveScene || (this._wheelYAction = Ts.MoveScene, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Ts.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ss) {
          null === ss && this._wheelZAction !== Ts.MoveScene || (this._wheelZAction = Ts.MoveScene, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Ts.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.tks(0), this._rotateRelative.tks(0), this._moveScene.tks(0), this._updateCamera(), this.camera.JY().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ss = Es.b.Zero();
          this.camera.getViewMatrix().invertToRef(ss);
          const Cs = Es.r.Zero();
          Es.r.TransformNormalToRef(this._moveRelative, ss, Cs), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Cs), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ss, Cs, ts) {
          if (0 === ss) return;
          if (null === Cs || null === ts) return;
          let ks = null;
          switch (Cs) {
            case Ts.MoveRelative:
              ks = this._moveRelative;
              break;
            case Ts.RotateRelative:
              ks = this._rotateRelative;
              break;
            case Ts.MoveScene:
              ks = this._moveScene
          }
          switch (ts) {
            case 0:
              ks.set(ss, 0, 0);
              break;
            case 1:
              ks.set(0, ss, 0);
              break;
            case 2:
              ks.set(0, 0, ss)
          }
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], (0, ks.h)(ss, null, Cs, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelXMoveRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, ts, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelYMoveRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, Ps, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelZMoveRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, Os, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXRotateRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelXRotateRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, zs, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYRotateRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelYRotateRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, hs, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZRotateRelative" in ss,
            set: (ss, Cs) => {
              ss.wheelZRotateRelative = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, ps, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveScene" in ss,
            set: (ss, Cs) => {
              ss.wheelXMoveScene = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, xs, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveScene" in ss,
            set: (ss, Cs) => {
              ss.wheelYMoveScene = Cs
            }
          },
          metadata: Es
        }, null, fs), (0, ks.h)(ss, null, Ds, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveScene" in ss,
            set: (ss, Cs) => {
              ss.wheelZMoveScene = Cs
            }
          },
          metadata: Es
        }, null, fs), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    Os.e.FreeCameraMouseWheelInput = Ms;
    let ws = (() => {
      var ss;
      let Cs, ts, Ps = [],
        Os = [],
        zs = [],
        ps = [];
      return ss = class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ss, this.touchAngularSensibility = (0, ks.k)(this, Ps, 2e5), this.touchMoveSensibility = ((0, ks.k)(this, Os), (0, ks.k)(this, zs, 250)), this.singleFingerRotate = ((0, ks.k)(this, ps), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = hs.h.IsSafari()
        }
        attachControl(ss) {
          ss = hs.h.BackCompatCameraNoPreventDefault(arguments);
          let Cs = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = ts => {
              const ks = ts.event,
                os = "mouse" === ks.pointerType || this._isSafari && "undefined" === typeof ks.pointerType;
              if (this.allowMouse || !os)
                if (ts.type === Ds.c.POINTERDOWN) {
                  if (ss || ks.preventDefault(), this._pointerPressed.push(ks.pointerId), 1 !== this._pointerPressed.length) return;
                  Cs = {
                    x: ks.clientX,
                    y: ks.clientY
                  }
                } else if (ts.type === Ds.c.POINTERUP) {
                ss || ks.preventDefault();
                const ts = this._pointerPressed.indexOf(ks.pointerId);
                if (-1 === ts) return;
                if (this._pointerPressed.splice(ts, 1), 0 != ts) return;
                Cs = null, this._offsetX = null, this._offsetY = null
              } else if (ts.type === Ds.c.POINTERMOVE) {
                if (ss || ks.preventDefault(), !Cs) return;
                if (0 != this._pointerPressed.indexOf(ks.pointerId)) return;
                this._offsetX = ks.clientX - Cs.x, this._offsetY = -(ks.clientY - Cs.y)
              }
            }), this._observer = this.camera.JY()._inputManager._addCameraPointerObserver(this._pointerInput, Ds.c.POINTERDOWN | Ds.c.POINTERUP | Ds.c.POINTERMOVE), this._onLostFocus) {
            const ss = this.camera.zH().getInputElement();
            ss && ss.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.JY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ss = this.camera.zH().getInputElement();
              ss && ss.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ss = this.camera,
            Cs = ss.movement.input,
            ts = Cs.getEntry("touch", "rotate"),
            ks = Cs.getEntry("touch", "translate"),
            os = ss._calculateHandednessMultiplier(),
            Ps = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (ts) {
            const Cs = ts.sensitivity ?? 1 / this.touchAngularSensibility;
            ss.cameraRotation.y = this._offsetX * os * Cs, Ps && (ss.cameraRotation.x = -this._offsetY * os * Cs)
          }
          if (!Ps && ks) {
            const Cs = ss._computeLocalCameraSpeed(),
              ts = ks.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              os = Es.j.pH[0];
            os.Bks(0, 0, Cs * this._offsetY * ts), Es.b.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, 0, ss._cameraRotationMatrix), Es.r.TransformCoordinatesToRef(os, ss._cameraRotationMatrix, os), ss.cameraDirection.addInPlace(os)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchAngularSensibility" in ss,
            get: ss => ss.touchAngularSensibility,
            set: (ss, Cs) => {
              ss.touchAngularSensibility = Cs
            }
          },
          metadata: Es
        }, Ps, Os), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchMoveSensibility" in ss,
            get: ss => ss.touchMoveSensibility,
            set: (ss, Cs) => {
              ss.touchMoveSensibility = Cs
            }
          },
          metadata: Es
        }, zs, ps), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    Os.e.FreeCameraTouchInput = ws;
    var Xs, As, Ss, us = ts(43468);
    class ns extends Os.f {
      constructor(ss) {
        super(ss), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new ps), this
      }
      addMouse() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new qs(ss), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Ms, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new ws), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Xs = ns.prototype).addDeviceOrientation ?? (Xs.addDeviceOrientation = (0, us.i)("FreeCameraInputsManager", "addDeviceOrientation")), (As = ns.prototype).addVirtualJoystick ?? (As.addVirtualJoystick = (0, us.i)("FreeCameraInputsManager", "addVirtualJoystick")), (Ss = ns.prototype).addGamepad ?? (Ss.addGamepad = (0, us.i)("FreeCameraInputsManager", "addGamepad"));
    var vs = ts(43484),
      ls = ts(40220);
    let Vs = (() => {
        var ss;
        let Cs, ts, Os, zs, ps = Ps.h,
          xs = [],
          Ds = [],
          qs = [],
          fs = [],
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [];
        return ss = class extends ps {
          get angularSensibility() {
            const ss = this.inputs.attached.mouse;
            return ss ? ss.angularSensibility : 0
          }
          set angularSensibility(ss) {
            const Cs = this.inputs.attached.mouse;
            Cs && (Cs.angularSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysUp = ss)
          }
          get keysUpward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUpward : []
          }
          set keysUpward(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysUpward = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysDown = ss)
          }
          get keysDownward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDownward : []
          }
          set keysDownward(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysDownward = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRight = ss)
          }
          get keysRotateLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateLeft : []
          }
          set keysRotateLeft(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRotateLeft = ss)
          }
          get keysRotateRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateRight : []
          }
          set keysRotateRight(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRotateRight = ss)
          }
          get keysRotateUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateUp : []
          }
          set keysRotateUp(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRotateUp = ss)
          }
          get keysRotateDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateDown : []
          }
          set keysRotateDown(ss) {
            const Cs = this.inputs.attached.keyboard;
            Cs && (Cs.keysRotateDown = ss)
          }
          constructor(ss, Cs, ts) {
            var os;
            super(ss, Cs, ts, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), os = this, this.ellipsoid = (0, ks.k)(this, xs, new Es.r(.5, 1, .5)), this.ellipsoidOffset = ((0, ks.k)(this, Ds), (0, ks.k)(this, qs, new Es.r(0, 0, 0))), this.checkCollisions = ((0, ks.k)(this, fs), (0, ks.k)(this, Hs, !1)), this.applyGravity = ((0, ks.k)(this, Ts), (0, ks.k)(this, Ms, !1)), this.inputs = (0, ks.k)(this, ws), this._needMoveForGravity = !1, this._oldPosition = Es.r.Zero(), this._diffPosition = Es.r.Zero(), this._newPosition = Es.r.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ss, Cs) {
              let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              os._newPosition.UW(Cs), os._newPosition.subtractToRef(os._oldPosition, os._diffPosition), os._diffPosition.length() > vs.d.CollisionsEpsilon && (os.position.addToRef(os._diffPosition, os._deferredPositionUpdate), os._deferOnly ? os._deferredUpdated = !0 : os.position.UW(os._deferredPositionUpdate), os.oq && ts && os.oq(ts))
            }, this.inputs = new ns(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ss, Cs) {
            Cs = hs.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Cs)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Es.r(0, 0, 0), this.cameraRotation = new Es.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ss) {
            this._collisionMask = isNaN(ss) ? -1 : ss
          }
          _collideWithWorld(ss) {
            let Cs;
            Cs = this.parent ? Es.r.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Cs.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const ts = this.JY().collisionCoordinator;
            this._collider || (this._collider = ts.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let ks = ss;
            this.applyGravity && (ks = ss.add(this.JY().gravity)), ts.getNewPosition(this._oldPosition, ks, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Es.r.Zero(), this._transformedDirection = Es.r.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.JY().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(ps[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.A)()], ts = [(0, os.A)()], Os = [(0, os.C)()], zs = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoid" in ss,
              get: ss => ss.ellipsoid,
              set: (ss, Cs) => {
                ss.ellipsoid = Cs
              }
            },
            metadata: Es
          }, xs, Ds), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoidOffset" in ss,
              get: ss => ss.ellipsoidOffset,
              set: (ss, Cs) => {
                ss.ellipsoidOffset = Cs
              }
            },
            metadata: Es
          }, qs, fs), (0, ks.h)(null, null, Os, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ss => "checkCollisions" in ss,
              get: ss => ss.checkCollisions,
              set: (ss, Cs) => {
                ss.checkCollisions = Cs
              }
            },
            metadata: Es
          }, Hs, Ts), (0, ks.h)(null, null, zs, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyGravity" in ss,
              get: ss => ss.applyGravity,
              set: (ss, Cs) => {
                ss.applyGravity = Cs
              }
            },
            metadata: Es
          }, Ms, ws), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      Gs = !1;
    Gs || (Gs = !0, (0, ls.g)("BABYLON.FreeCamera", Vs))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);