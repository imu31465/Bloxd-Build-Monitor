export const id = 332;
export const ids = [332];
export const modules = {
  44716: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => zs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(44724),
      Ks = Gs(44759),
      bs = Gs(44695),
      os = Gs(44603);
    let Zs = (() => {
      var ss;
      let ws, Gs, Es, Ks, Zs, Us, Ps, xs, qs, ks, Qs, Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Fs = [],
        zs = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [];
      return ss = class {
        constructor() {
          this.keysUp = (0, us.g)(this, Ms, [38]), this.keysUpward = ((0, us.g)(this, ls), (0, us.g)(this, Cs, [33])), this.keysDown = ((0, us.g)(this, ms), (0, us.g)(this, gs, [40])), this.keysDownward = ((0, us.g)(this, rs), (0, us.g)(this, Ds, [34])), this.keysLeft = ((0, us.g)(this, ys), (0, us.g)(this, Fs, [37])), this.keysRight = ((0, us.g)(this, zs), (0, us.g)(this, Os, [39])), this.rotationSpeed = ((0, us.g)(this, Is), (0, us.g)(this, es, .5)), this.keysRotateLeft = ((0, us.g)(this, Bs), (0, us.g)(this, Hs, [])), this.keysRotateRight = ((0, us.g)(this, Ts), (0, us.g)(this, hs, [])), this.keysRotateUp = ((0, us.g)(this, Ss), (0, us.g)(this, ts, [])), this.keysRotateDown = ((0, us.g)(this, Rs), (0, us.g)(this, Ws, [])), this._keys = ((0, us.g)(this, Vs), new Array)
        }
        attachControl(ss) {
          ss = os.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.RY(), this._engine = this._scene.NP(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ws => {
            const Gs = ws.event;
            if (!Gs.metaKey)
              if (ws.type === bs.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysUpward.indexOf(Gs.keyCode) || -1 !== this.keysDownward.indexOf(Gs.keyCode) || -1 !== this.keysRotateLeft.indexOf(Gs.keyCode) || -1 !== this.keysRotateRight.indexOf(Gs.keyCode) || -1 !== this.keysRotateUp.indexOf(Gs.keyCode) || -1 !== this.keysRotateDown.indexOf(Gs.keyCode)) {
                  -1 === this._keys.indexOf(Gs.keyCode) && this._keys.push(Gs.keyCode), ss || Gs.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysUpward.indexOf(Gs.keyCode) || -1 !== this.keysDownward.indexOf(Gs.keyCode) || -1 !== this.keysRotateLeft.indexOf(Gs.keyCode) || -1 !== this.keysRotateRight.indexOf(Gs.keyCode) || -1 !== this.keysRotateUp.indexOf(Gs.keyCode) || -1 !== this.keysRotateDown.indexOf(Gs.keyCode)) {
              const ws = this._keys.indexOf(Gs.keyCode);
              ws >= 0 && this._keys.splice(ws, 1), ss || Gs.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              ws = ss.movement.input,
              Gs = ws.getEntry("keyboard", "translate"),
              us = ws.getEntry("keyboard", "rotate"),
              ns = us?.sensitivity ?? 1,
              Es = ss._localDirection.Hus(0, 0, 0);
            for (let cs = 0; cs < this._keys.length; cs++) {
              const ws = this._keys[cs]; - 1 !== this.keysLeft.indexOf(ws) ? Es.x -= 1 : -1 !== this.keysUp.indexOf(ws) ? Es.z += 1 : -1 !== this.keysRight.indexOf(ws) ? Es.x += 1 : -1 !== this.keysDown.indexOf(ws) ? Es.z -= 1 : -1 !== this.keysUpward.indexOf(ws) ? Es.y += 1 : -1 !== this.keysDownward.indexOf(ws) ? Es.y -= 1 : -1 !== this.keysRotateLeft.indexOf(ws) ? us && (ss.cameraRotation.y -= this._getLocalRotation() * ns) : -1 !== this.keysRotateRight.indexOf(ws) ? us && (ss.cameraRotation.y += this._getLocalRotation() * ns) : -1 !== this.keysRotateUp.indexOf(ws) ? us && (ss.cameraRotation.x -= this._getLocalRotation() * ns) : -1 !== this.keysRotateDown.indexOf(ws) && us && (ss.cameraRotation.x += this._getLocalRotation() * ns)
            }
            if (Gs && (0 !== Es.x || 0 !== Es.y || 0 !== Es.z)) {
              const ws = ss._computeLocalCameraSpeed() * (Gs.sensitivity ?? 1);
              Es.normalize().scaleInPlace(ws), ss.RY().useRightHandedSystem && (Es.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), cs.o.TransformNormalToRef(Es, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transformedDirection)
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
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], Es = [(0, ns.P)()], Ks = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], Qs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, ws) => {
              ss.keysUp = ws
            }
          },
          metadata: cs
        }, Ms, ls), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUpward" in ss,
            get: ss => ss.keysUpward,
            set: (ss, ws) => {
              ss.keysUpward = ws
            }
          },
          metadata: cs
        }, Cs, ms), (0, us.f)(null, null, Es, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, ws) => {
              ss.keysDown = ws
            }
          },
          metadata: cs
        }, gs, rs), (0, us.f)(null, null, Ks, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDownward" in ss,
            get: ss => ss.keysDownward,
            set: (ss, ws) => {
              ss.keysDownward = ws
            }
          },
          metadata: cs
        }, Ds, ys), (0, us.f)(null, null, Zs, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, ws) => {
              ss.keysLeft = ws
            }
          },
          metadata: cs
        }, Fs, zs), (0, us.f)(null, null, Us, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, ws) => {
              ss.keysRight = ws
            }
          },
          metadata: cs
        }, Os, Is), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "rotationSpeed" in ss,
            get: ss => ss.rotationSpeed,
            set: (ss, ws) => {
              ss.rotationSpeed = ws
            }
          },
          metadata: cs
        }, es, Bs), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateLeft" in ss,
            get: ss => ss.keysRotateLeft,
            set: (ss, ws) => {
              ss.keysRotateLeft = ws
            }
          },
          metadata: cs
        }, Hs, Ts), (0, us.f)(null, null, qs, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateRight" in ss,
            get: ss => ss.keysRotateRight,
            set: (ss, ws) => {
              ss.keysRotateRight = ws
            }
          },
          metadata: cs
        }, hs, Ss), (0, us.f)(null, null, ks, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateUp" in ss,
            get: ss => ss.keysRotateUp,
            set: (ss, ws) => {
              ss.keysRotateUp = ws
            }
          },
          metadata: cs
        }, ts, Rs), (0, us.f)(null, null, Qs, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateDown" in ss,
            get: ss => ss.keysRotateDown,
            set: (ss, ws) => {
              ss.keysRotateDown = ws
            }
          },
          metadata: cs
        }, Ws, Vs), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss
    })();
    Ks.d.FreeCameraKeyboardMoveInput = Zs;
    var Us = Gs(41119),
      Ps = Gs(44687);
    let xs = (() => {
      var ss;
      let ws, Gs, cs = [],
        Es = [],
        Ks = [],
        bs = [];
      return ss = class {
        _applyPointerRotation(ss, ws) {
          this._pointerConditions.button = this._currentActiveButton;
          const Gs = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Gs || "rotate" !== Gs.interaction) return;
          const us = Gs.Nss ?? Gs.sensitivity ?? 1 / this.angularSensibility,
            ns = Gs.Xss ?? Gs.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ss * us, this.camera.cameraRotation.x += ws * ns
        }
        constructor() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ss, this.buttons = (0, us.g)(this, cs, [0, 1, 2]), this.angularSensibility = ((0, us.g)(this, Es), (0, us.g)(this, Ks, 2e3)), this._pointerInput = (0, us.g)(this, bs), this._previousPosition = null, this.onPointerMovedObservable = new Us.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ss) {
          ss = os.h.BackCompatCameraNoPreventDefault(arguments);
          const ws = this.camera.NP(),
            Gs = ws.getInputElement();
          this._pointerInput || (this._pointerInput = us => {
            const ns = us.event,
              cs = "touch" === ns.pointerType;
            if (!this.touchEnabled && cs) return;
            if (us.type !== Ps.c.POINTERMOVE && -1 === this.buttons.indexOf(ns.button)) return;
            const Es = ns.target;
            if (us.type === Ps.c.POINTERDOWN) {
              if (cs && -1 !== this._activePointerId || !cs && -1 !== this._currentActiveButton) return;
              this._activePointerId = ns.pointerId;
              try {
                Es?.setPointerCapture(ns.pointerId)
              } catch (Ks) {} - 1 === this._currentActiveButton && (this._currentActiveButton = ns.button), this._previousPosition = {
                x: ns.clientX,
                y: ns.clientY
              }, ss || (ns.preventDefault(), Gs && Gs.focus()), ws.isPointerLock && this._onMouseMove && this._onMouseMove(us.event)
            } else if (us.type === Ps.c.POINTERUP) {
              if (cs && this._activePointerId !== ns.pointerId || !cs && this._currentActiveButton !== ns.button) return;
              try {
                Es?.releasePointerCapture(ns.pointerId)
              } catch (Ks) {}
              this._currentActiveButton = -1, this._previousPosition = null, ss || ns.preventDefault(), this._activePointerId = -1
            } else if (us.type === Ps.c.POINTERMOVE && (this._activePointerId === ns.pointerId || !cs))
              if (ws.isPointerLock && this._onMouseMove) this._onMouseMove(us.event);
              else if (this._previousPosition) {
              const ws = this.camera._calculateHandednessMultiplier(),
                Gs = (ns.clientX - this._previousPosition.x) * ws,
                us = (ns.clientY - this._previousPosition.y) * ws;
              this._allowCameraRotation && this._applyPointerRotation(Gs, us), this.onPointerMovedObservable.notifyObservers({
                offsetX: Gs,
                offsetY: us
              }), this._previousPosition = {
                x: ns.clientX,
                y: ns.clientY
              }, ss || ns.preventDefault()
            }
          }), this._onMouseMove = Gs => {
            if (!ws.isPointerLock) return;
            const us = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Gs.movementX * us, Gs.movementY * us), this._previousPosition = null, ss || Gs.preventDefault()
          }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._pointerInput, Ps.c.POINTERDOWN | Ps.c.POINTERUP | Ps.c.POINTERMOVE), Gs && (this._contextMenuBind = ss => this.onContextMenu(ss), Gs.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ss) {
          ss.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ss = this.camera.NP().getInputElement();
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
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ss => "buttons" in ss,
            get: ss => ss.buttons,
            set: (ss, ws) => {
              ss.buttons = ws
            }
          },
          metadata: os
        }, cs, Es), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSensibility" in ss,
            get: ss => ss.angularSensibility,
            set: (ss, ws) => {
              ss.angularSensibility = ws
            }
          },
          metadata: os
        }, Ks, bs), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss
    })();
    Ks.d.FreeCameraMouseInput = xs;
    var qs = Gs(44701);
    let ks = (() => {
      var ss;
      let ws, Gs, cs, Es = [],
        Ks = [],
        bs = [],
        Zs = [],
        xs = [],
        ks = [];
      return ss = class {
        constructor() {
          this.wheelPrecisionX = (0, us.g)(this, Es, 3), this.wheelPrecisionY = ((0, us.g)(this, Ks), (0, us.g)(this, bs, 3)), this.wheelPrecisionZ = ((0, us.g)(this, Zs), (0, us.g)(this, xs, 3)), this.onChangedObservable = ((0, us.g)(this, ks), new Us.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ss) {
          ss = os.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = ws => {
            if (ws.type !== Ps.c.POINTERWHEEL) return;
            const Gs = ws.event,
              us = Gs.deltaMode === qs.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * us * Gs.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * us * Gs.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * us * Gs.deltaZ / this._normalize, Gs.preventDefault && (ss || Gs.preventDefault())
          }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._wheel, Ps.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionX" in ss,
            get: ss => ss.wheelPrecisionX,
            set: (ss, ws) => {
              ss.wheelPrecisionX = ws
            }
          },
          metadata: os
        }, Es, Ks), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionY" in ss,
            get: ss => ss.wheelPrecisionY,
            set: (ss, ws) => {
              ss.wheelPrecisionY = ws
            }
          },
          metadata: os
        }, bs, Zs), (0, us.f)(null, null, cs, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionZ" in ss,
            get: ss => ss.wheelPrecisionZ,
            set: (ss, ws) => {
              ss.wheelPrecisionZ = ws
            }
          },
          metadata: os
        }, xs, ks), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss
    })();
    var Qs;
    ! function(ss) {
      ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
    }(Qs || (Qs = {}));
    let Ms = (() => {
      var ss;
      let ws, Gs, Es, Ks, bs, os, Zs, Us, Ps, xs = ks,
        qs = [];
      return ss = class extends xs {
        constructor() {
          super(...arguments), this.camera = (0, us.g)(this, qs), this._moveRelative = cs.o.Zero(), this._rotateRelative = cs.o.Zero(), this._moveScene = cs.o.Zero(), this._wheelXAction = Qs.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Qs.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ss) {
          null === ss && this._wheelXAction !== Qs.MoveRelative || (this._wheelXAction = Qs.MoveRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Qs.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ss) {
          null === ss && this._wheelYAction !== Qs.MoveRelative || (this._wheelYAction = Qs.MoveRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Qs.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ss) {
          null === ss && this._wheelZAction !== Qs.MoveRelative || (this._wheelZAction = Qs.MoveRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Qs.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ss) {
          null === ss && this._wheelXAction !== Qs.RotateRelative || (this._wheelXAction = Qs.RotateRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Qs.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ss) {
          null === ss && this._wheelYAction !== Qs.RotateRelative || (this._wheelYAction = Qs.RotateRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Qs.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ss) {
          null === ss && this._wheelZAction !== Qs.RotateRelative || (this._wheelZAction = Qs.RotateRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Qs.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ss) {
          null === ss && this._wheelXAction !== Qs.MoveScene || (this._wheelXAction = Qs.MoveScene, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Qs.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ss) {
          null === ss && this._wheelYAction !== Qs.MoveScene || (this._wheelYAction = Qs.MoveScene, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Qs.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ss) {
          null === ss && this._wheelZAction !== Qs.MoveScene || (this._wheelZAction = Qs.MoveScene, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Qs.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.wus(0), this._rotateRelative.wus(0), this._moveScene.wus(0), this._updateCamera(), this.camera.RY().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ss = cs.d.Zero();
          this.camera.getViewMatrix().invertToRef(ss);
          const ws = cs.o.Zero();
          cs.o.TransformNormalToRef(this._moveRelative, ss, ws), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(ws), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ss, ws, Gs) {
          if (0 === ss) return;
          if (null === ws || null === Gs) return;
          let us = null;
          switch (ws) {
            case Qs.MoveRelative:
              us = this._moveRelative;
              break;
            case Qs.RotateRelative:
              us = this._rotateRelative;
              break;
            case Qs.MoveScene:
              us = this._moveScene
          }
          switch (Gs) {
            case 0:
              us.set(ss, 0, 0);
              break;
            case 1:
              us.set(0, ss, 0);
              break;
            case 2:
              us.set(0, 0, ss)
          }
        }
      }, (() => {
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(xs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], Es = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], (0, us.f)(ss, null, ws, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveRelative" in ss,
            set: (ss, ws) => {
              ss.wheelXMoveRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Gs, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveRelative" in ss,
            set: (ss, ws) => {
              ss.wheelYMoveRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Es, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveRelative" in ss,
            set: (ss, ws) => {
              ss.wheelZMoveRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Ks, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXRotateRelative" in ss,
            set: (ss, ws) => {
              ss.wheelXRotateRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, bs, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYRotateRelative" in ss,
            set: (ss, ws) => {
              ss.wheelYRotateRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, os, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZRotateRelative" in ss,
            set: (ss, ws) => {
              ss.wheelZRotateRelative = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Zs, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveScene" in ss,
            set: (ss, ws) => {
              ss.wheelXMoveScene = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Us, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveScene" in ss,
            set: (ss, ws) => {
              ss.wheelYMoveScene = ws
            }
          },
          metadata: cs
        }, null, qs), (0, us.f)(ss, null, Ps, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveScene" in ss,
            set: (ss, ws) => {
              ss.wheelZMoveScene = ws
            }
          },
          metadata: cs
        }, null, qs), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss
    })();
    Ks.d.FreeCameraMouseWheelInput = Ms;
    let ls = (() => {
      var ss;
      let ws, Gs, Es = [],
        Ks = [],
        bs = [],
        Zs = [];
      return ss = class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ss, this.touchAngularSensibility = (0, us.g)(this, Es, 2e5), this.touchMoveSensibility = ((0, us.g)(this, Ks), (0, us.g)(this, bs, 250)), this.singleFingerRotate = ((0, us.g)(this, Zs), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = os.h.IsSafari()
        }
        attachControl(ss) {
          ss = os.h.BackCompatCameraNoPreventDefault(arguments);
          let ws = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Gs => {
              const us = Gs.event,
                ns = "mouse" === us.pointerType || this._isSafari && "undefined" === typeof us.pointerType;
              if (this.allowMouse || !ns)
                if (Gs.type === Ps.c.POINTERDOWN) {
                  if (ss || us.preventDefault(), this._pointerPressed.push(us.pointerId), 1 !== this._pointerPressed.length) return;
                  ws = {
                    x: us.clientX,
                    y: us.clientY
                  }
                } else if (Gs.type === Ps.c.POINTERUP) {
                ss || us.preventDefault();
                const Gs = this._pointerPressed.indexOf(us.pointerId);
                if (-1 === Gs) return;
                if (this._pointerPressed.splice(Gs, 1), 0 != Gs) return;
                ws = null, this._offsetX = null, this._offsetY = null
              } else if (Gs.type === Ps.c.POINTERMOVE) {
                if (ss || us.preventDefault(), !ws) return;
                if (0 != this._pointerPressed.indexOf(us.pointerId)) return;
                this._offsetX = us.clientX - ws.x, this._offsetY = -(us.clientY - ws.y)
              }
            }), this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._pointerInput, Ps.c.POINTERDOWN | Ps.c.POINTERUP | Ps.c.POINTERMOVE), this._onLostFocus) {
            const ss = this.camera.NP().getInputElement();
            ss && ss.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ss = this.camera.NP().getInputElement();
              ss && ss.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ss = this.camera,
            ws = ss.movement.input,
            Gs = ws.getEntry("touch", "rotate"),
            us = ws.getEntry("touch", "translate"),
            ns = ss._calculateHandednessMultiplier(),
            Es = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Gs) {
            const ws = Gs.sensitivity ?? 1 / this.touchAngularSensibility;
            ss.cameraRotation.y = this._offsetX * ns * ws, Es && (ss.cameraRotation.x = -this._offsetY * ns * ws)
          }
          if (!Es && us) {
            const ws = ss._computeLocalCameraSpeed(),
              Gs = us.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              ns = cs.l.AP[0];
            ns.Hus(0, 0, ws * this._offsetY * Gs), cs.d.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, 0, ss._cameraRotationMatrix), cs.o.TransformCoordinatesToRef(ns, ss._cameraRotationMatrix, ns), ss.cameraDirection.addInPlace(ns)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchAngularSensibility" in ss,
            get: ss => ss.touchAngularSensibility,
            set: (ss, ws) => {
              ss.touchAngularSensibility = ws
            }
          },
          metadata: cs
        }, Es, Ks), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchMoveSensibility" in ss,
            get: ss => ss.touchMoveSensibility,
            set: (ss, ws) => {
              ss.touchMoveSensibility = ws
            }
          },
          metadata: cs
        }, bs, Zs), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss
    })();
    Ks.d.FreeCameraTouchInput = ls;
    var Cs, ms, gs, rs = Gs(44391);
    class Ds extends Ks.g {
      constructor(ss) {
        super(ss), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Zs), this
      }
      addMouse() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new xs(ss), this.add(this._mouseInput)), this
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
        return this.add(new ls), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Cs = Ds.prototype).addDeviceOrientation ?? (Cs.addDeviceOrientation = (0, rs.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ms = Ds.prototype).addVirtualJoystick ?? (ms.addVirtualJoystick = (0, rs.j)("FreeCameraInputsManager", "addVirtualJoystick")), (gs = Ds.prototype).addGamepad ?? (gs.addGamepad = (0, rs.j)("FreeCameraInputsManager", "addGamepad"));
    var ys = Gs(44402),
      Fs = Gs(41135);
    let zs = (() => {
        var ss;
        let ws, Gs, Ks, bs, Zs = Es.g,
          Us = [],
          Ps = [],
          xs = [],
          qs = [],
          ks = [],
          Qs = [],
          Ms = [],
          ls = [];
        return ss = class extends Zs {
          get angularSensibility() {
            const ss = this.inputs.attached.mouse;
            return ss ? ss.angularSensibility : 0
          }
          set angularSensibility(ss) {
            const ws = this.inputs.attached.mouse;
            ws && (ws.angularSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysUp = ss)
          }
          get keysUpward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUpward : []
          }
          set keysUpward(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysUpward = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysDown = ss)
          }
          get keysDownward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDownward : []
          }
          set keysDownward(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysDownward = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRight = ss)
          }
          get keysRotateLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateLeft : []
          }
          set keysRotateLeft(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRotateLeft = ss)
          }
          get keysRotateRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateRight : []
          }
          set keysRotateRight(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRotateRight = ss)
          }
          get keysRotateUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateUp : []
          }
          set keysRotateUp(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRotateUp = ss)
          }
          get keysRotateDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateDown : []
          }
          set keysRotateDown(ss) {
            const ws = this.inputs.attached.keyboard;
            ws && (ws.keysRotateDown = ss)
          }
          constructor(ss, ws, Gs) {
            var ns;
            super(ss, ws, Gs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), ns = this, this.ellipsoid = (0, us.g)(this, Us, new cs.o(.5, 1, .5)), this.ellipsoidOffset = ((0, us.g)(this, Ps), (0, us.g)(this, xs, new cs.o(0, 0, 0))), this.checkCollisions = ((0, us.g)(this, qs), (0, us.g)(this, ks, !1)), this.applyGravity = ((0, us.g)(this, Qs), (0, us.g)(this, Ms, !1)), this.inputs = (0, us.g)(this, ls), this._needMoveForGravity = !1, this._oldPosition = cs.o.Zero(), this._diffPosition = cs.o.Zero(), this._newPosition = cs.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ss, ws) {
              let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ns._newPosition.iW(ws), ns._newPosition.subtractToRef(ns._oldPosition, ns._diffPosition), ns._diffPosition.length() > ys.c.CollisionsEpsilon && (ns.position.addToRef(ns._diffPosition, ns._deferredPositionUpdate), ns._deferOnly ? ns._deferredUpdated = !0 : ns.position.iW(ns._deferredPositionUpdate), ns.AZ && Gs && ns.AZ(Gs))
            }, this.inputs = new Ds(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ss, ws) {
            ws = os.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(ws)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new cs.o(0, 0, 0), this.cameraRotation = new cs.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ss) {
            this._collisionMask = isNaN(ss) ? -1 : ss
          }
          _collideWithWorld(ss) {
            let ws;
            ws = this.parent ? cs.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, ws.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Gs = this.RY().collisionCoordinator;
            this._collider || (this._collider = Gs.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let us = ss;
            this.applyGravity && (us = ss.add(this.RY().gravity)), Gs.getNewPosition(this._oldPosition, us, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = cs.o.Zero(), this._transformedDirection = cs.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.RY().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.L)()], Gs = [(0, ns.L)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoid" in ss,
              get: ss => ss.ellipsoid,
              set: (ss, ws) => {
                ss.ellipsoid = ws
              }
            },
            metadata: cs
          }, Us, Ps), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoidOffset" in ss,
              get: ss => ss.ellipsoidOffset,
              set: (ss, ws) => {
                ss.ellipsoidOffset = ws
              }
            },
            metadata: cs
          }, xs, qs), (0, us.f)(null, null, Ks, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ss => "checkCollisions" in ss,
              get: ss => ss.checkCollisions,
              set: (ss, ws) => {
                ss.checkCollisions = ws
              }
            },
            metadata: cs
          }, ks, Qs), (0, us.f)(null, null, bs, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyGravity" in ss,
              get: ss => ss.applyGravity,
              set: (ss, ws) => {
                ss.applyGravity = ws
              }
            },
            metadata: cs
          }, Ms, ls), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      Os = !1;
    Os || (Os = !0, (0, Fs.c)("BABYLON.FreeCamera", zs))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);