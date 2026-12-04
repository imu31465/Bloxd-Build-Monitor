export const id = 319;
export const ids = [319];
export const modules = {
  43739: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ss
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(43745),
      gs = qs(43766),
      vs = qs(43723),
      Fs = qs(43637);
    let zs = (() => {
      var ss;
      let Ms, qs, bs, gs, zs, Xs, ds, os, Bs, Os, is, Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        cs = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [];
      return ss = class {
        constructor() {
          this.keysUp = (0, Ps.m)(this, Ds, [38]), this.keysUpward = ((0, Ps.m)(this, ts), (0, Ps.m)(this, Gs, [33])), this.keysDown = ((0, Ps.m)(this, Zs), (0, Ps.m)(this, Us, [40])), this.keysDownward = ((0, Ps.m)(this, Qs), (0, Ps.m)(this, Ws, [34])), this.keysLeft = ((0, Ps.m)(this, Es), (0, Ps.m)(this, cs, [37])), this.keysRight = ((0, Ps.m)(this, Ss), (0, Ps.m)(this, ps, [39])), this.rotationSpeed = ((0, Ps.m)(this, Hs), (0, Ps.m)(this, Ks, .5)), this.keysRotateLeft = ((0, Ps.m)(this, ns), (0, Ps.m)(this, Is, [])), this.keysRotateRight = ((0, Ps.m)(this, ks), (0, Ps.m)(this, xs, [])), this.keysRotateUp = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, [])), this.keysRotateDown = ((0, Ps.m)(this, ls), (0, Ps.m)(this, As, [])), this._keys = ((0, Ps.m)(this, fs), new Array)
        }
        attachControl(ss) {
          ss = Fs.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.kN(), this._engine = this._scene.hB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Ms => {
            const qs = Ms.event;
            if (!qs.metaKey)
              if (Ms.type === vs.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(qs.keyCode) || -1 !== this.keysDown.indexOf(qs.keyCode) || -1 !== this.keysLeft.indexOf(qs.keyCode) || -1 !== this.keysRight.indexOf(qs.keyCode) || -1 !== this.keysUpward.indexOf(qs.keyCode) || -1 !== this.keysDownward.indexOf(qs.keyCode) || -1 !== this.keysRotateLeft.indexOf(qs.keyCode) || -1 !== this.keysRotateRight.indexOf(qs.keyCode) || -1 !== this.keysRotateUp.indexOf(qs.keyCode) || -1 !== this.keysRotateDown.indexOf(qs.keyCode)) {
                  -1 === this._keys.indexOf(qs.keyCode) && this._keys.push(qs.keyCode), ss || qs.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(qs.keyCode) || -1 !== this.keysDown.indexOf(qs.keyCode) || -1 !== this.keysLeft.indexOf(qs.keyCode) || -1 !== this.keysRight.indexOf(qs.keyCode) || -1 !== this.keysUpward.indexOf(qs.keyCode) || -1 !== this.keysDownward.indexOf(qs.keyCode) || -1 !== this.keysRotateLeft.indexOf(qs.keyCode) || -1 !== this.keysRotateRight.indexOf(qs.keyCode) || -1 !== this.keysRotateUp.indexOf(qs.keyCode) || -1 !== this.keysRotateDown.indexOf(qs.keyCode)) {
              const Ms = this._keys.indexOf(qs.keyCode);
              Ms >= 0 && this._keys.splice(Ms, 1), ss || qs.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              Ms = ss.movement.input,
              qs = Ms.getEntry("keyboard", "translate"),
              Ps = Ms.getEntry("keyboard", "rotate"),
              as = Ps?.sensitivity ?? 1,
              bs = ss._localDirection.BPs(0, 0, 0);
            for (let Ys = 0; Ys < this._keys.length; Ys++) {
              const Ms = this._keys[Ys]; - 1 !== this.keysLeft.indexOf(Ms) ? bs.x -= 1 : -1 !== this.keysUp.indexOf(Ms) ? bs.z += 1 : -1 !== this.keysRight.indexOf(Ms) ? bs.x += 1 : -1 !== this.keysDown.indexOf(Ms) ? bs.z -= 1 : -1 !== this.keysUpward.indexOf(Ms) ? bs.y += 1 : -1 !== this.keysDownward.indexOf(Ms) ? bs.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Ms) ? Ps && (ss.cameraRotation.y -= this._getLocalRotation() * as) : -1 !== this.keysRotateRight.indexOf(Ms) ? Ps && (ss.cameraRotation.y += this._getLocalRotation() * as) : -1 !== this.keysRotateUp.indexOf(Ms) ? Ps && (ss.cameraRotation.x -= this._getLocalRotation() * as) : -1 !== this.keysRotateDown.indexOf(Ms) && Ps && (ss.cameraRotation.x += this._getLocalRotation() * as)
            }
            if (qs && (0 !== bs.x || 0 !== bs.y || 0 !== bs.z)) {
              const Ms = ss._computeLocalCameraSpeed() * (qs.sensitivity ?? 1);
              bs.normalize().scaleInPlace(Ms), ss.kN().useRightHandedSystem && (bs.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), Ys.l.TransformNormalToRef(bs, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transformedDirection)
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
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], bs = [(0, as.M)()], gs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.M)()], ds = [(0, as.M)()], os = [(0, as.M)()], Bs = [(0, as.M)()], Os = [(0, as.M)()], is = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, Ms) => {
              ss.keysUp = Ms
            }
          },
          metadata: Ys
        }, Ds, ts), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUpward" in ss,
            get: ss => ss.keysUpward,
            set: (ss, Ms) => {
              ss.keysUpward = Ms
            }
          },
          metadata: Ys
        }, Gs, Zs), (0, Ps.i)(null, null, bs, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, Ms) => {
              ss.keysDown = Ms
            }
          },
          metadata: Ys
        }, Us, Qs), (0, Ps.i)(null, null, gs, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDownward" in ss,
            get: ss => ss.keysDownward,
            set: (ss, Ms) => {
              ss.keysDownward = Ms
            }
          },
          metadata: Ys
        }, Ws, Es), (0, Ps.i)(null, null, zs, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, Ms) => {
              ss.keysLeft = Ms
            }
          },
          metadata: Ys
        }, cs, Ss), (0, Ps.i)(null, null, Xs, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, Ms) => {
              ss.keysRight = Ms
            }
          },
          metadata: Ys
        }, ps, Hs), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "rotationSpeed" in ss,
            get: ss => ss.rotationSpeed,
            set: (ss, Ms) => {
              ss.rotationSpeed = Ms
            }
          },
          metadata: Ys
        }, Ks, ns), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateLeft" in ss,
            get: ss => ss.keysRotateLeft,
            set: (ss, Ms) => {
              ss.keysRotateLeft = Ms
            }
          },
          metadata: Ys
        }, Is, ks), (0, Ps.i)(null, null, Bs, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateRight" in ss,
            get: ss => ss.keysRotateRight,
            set: (ss, Ms) => {
              ss.keysRotateRight = Ms
            }
          },
          metadata: Ys
        }, xs, Ls), (0, Ps.i)(null, null, Os, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateUp" in ss,
            get: ss => ss.keysRotateUp,
            set: (ss, Ms) => {
              ss.keysRotateUp = Ms
            }
          },
          metadata: Ys
        }, Ts, ls), (0, Ps.i)(null, null, is, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateDown" in ss,
            get: ss => ss.keysRotateDown,
            set: (ss, Ms) => {
              ss.keysRotateDown = Ms
            }
          },
          metadata: Ys
        }, As, fs), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss
    })();
    gs.b.FreeCameraKeyboardMoveInput = zs;
    var Xs = qs(40093),
      ds = qs(43720);
    let os = (() => {
      var ss;
      let Ms, qs, Ys = [],
        bs = [],
        gs = [],
        vs = [];
      return ss = class {
        _applyPointerRotation(ss, Ms) {
          this._pointerConditions.button = this._currentActiveButton;
          const qs = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!qs || "rotate" !== qs.interaction) return;
          const Ps = qs.Ess ?? qs.sensitivity ?? 1 / this.angularSensibility,
            as = qs.Sss ?? qs.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ss * Ps, this.camera.cameraRotation.x += Ms * as
        }
        constructor() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ss, this.buttons = (0, Ps.m)(this, Ys, [0, 1, 2]), this.angularSensibility = ((0, Ps.m)(this, bs), (0, Ps.m)(this, gs, 2e3)), this._pointerInput = (0, Ps.m)(this, vs), this._previousPosition = null, this.onPointerMovedObservable = new Xs.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ss) {
          ss = Fs.j.BackCompatCameraNoPreventDefault(arguments);
          const Ms = this.camera.hB(),
            qs = Ms.getInputElement();
          this._pointerInput || (this._pointerInput = Ps => {
            const as = Ps.event,
              Ys = "touch" === as.pointerType;
            if (!this.touchEnabled && Ys) return;
            if (Ps.type !== ds.e.POINTERMOVE && -1 === this.buttons.indexOf(as.button)) return;
            const bs = as.target;
            if (Ps.type === ds.e.POINTERDOWN) {
              if (Ys && -1 !== this._activePointerId || !Ys && -1 !== this._currentActiveButton) return;
              this._activePointerId = as.pointerId;
              try {
                bs?.setPointerCapture(as.pointerId)
              } catch (gs) {} - 1 === this._currentActiveButton && (this._currentActiveButton = as.button), this._previousPosition = {
                x: as.clientX,
                y: as.clientY
              }, ss || (as.preventDefault(), qs && qs.focus()), Ms.isPointerLock && this._onMouseMove && this._onMouseMove(Ps.event)
            } else if (Ps.type === ds.e.POINTERUP) {
              if (Ys && this._activePointerId !== as.pointerId || !Ys && this._currentActiveButton !== as.button) return;
              try {
                bs?.releasePointerCapture(as.pointerId)
              } catch (gs) {}
              this._currentActiveButton = -1, this._previousPosition = null, ss || as.preventDefault(), this._activePointerId = -1
            } else if (Ps.type === ds.e.POINTERMOVE && (this._activePointerId === as.pointerId || !Ys))
              if (Ms.isPointerLock && this._onMouseMove) this._onMouseMove(Ps.event);
              else if (this._previousPosition) {
              const Ms = this.camera._calculateHandednessMultiplier(),
                qs = (as.clientX - this._previousPosition.x) * Ms,
                Ps = (as.clientY - this._previousPosition.y) * Ms;
              this._allowCameraRotation && this._applyPointerRotation(qs, Ps), this.onPointerMovedObservable.notifyObservers({
                offsetX: qs,
                offsetY: Ps
              }), this._previousPosition = {
                x: as.clientX,
                y: as.clientY
              }, ss || as.preventDefault()
            }
          }), this._onMouseMove = qs => {
            if (!Ms.isPointerLock) return;
            const Ps = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(qs.movementX * Ps, qs.movementY * Ps), this._previousPosition = null, ss || qs.preventDefault()
          }, this._observer = this.camera.kN()._inputManager._addCameraPointerObserver(this._pointerInput, ds.e.POINTERDOWN | ds.e.POINTERUP | ds.e.POINTERMOVE), qs && (this._contextMenuBind = ss => this.onContextMenu(ss), qs.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ss) {
          ss.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.kN()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ss = this.camera.hB().getInputElement();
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
        const Fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ss => "buttons" in ss,
            get: ss => ss.buttons,
            set: (ss, Ms) => {
              ss.buttons = Ms
            }
          },
          metadata: Fs
        }, Ys, bs), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSensibility" in ss,
            get: ss => ss.angularSensibility,
            set: (ss, Ms) => {
              ss.angularSensibility = Ms
            }
          },
          metadata: Fs
        }, gs, vs), Fs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Fs
        })
      })(), ss
    })();
    gs.b.FreeCameraMouseInput = os;
    var Bs = qs(43726);
    let Os = (() => {
      var ss;
      let Ms, qs, Ys, bs = [],
        gs = [],
        vs = [],
        zs = [],
        os = [],
        Os = [];
      return ss = class {
        constructor() {
          this.wheelPrecisionX = (0, Ps.m)(this, bs, 3), this.wheelPrecisionY = ((0, Ps.m)(this, gs), (0, Ps.m)(this, vs, 3)), this.wheelPrecisionZ = ((0, Ps.m)(this, zs), (0, Ps.m)(this, os, 3)), this.onChangedObservable = ((0, Ps.m)(this, Os), new Xs.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ss) {
          ss = Fs.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = Ms => {
            if (Ms.type !== ds.e.POINTERWHEEL) return;
            const qs = Ms.event,
              Ps = qs.deltaMode === Bs.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Ps * qs.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Ps * qs.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Ps * qs.deltaZ / this._normalize, qs.preventDefault && (ss || qs.preventDefault())
          }, this._observer = this.camera.kN()._inputManager._addCameraPointerObserver(this._wheel, ds.e.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.kN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionX" in ss,
            get: ss => ss.wheelPrecisionX,
            set: (ss, Ms) => {
              ss.wheelPrecisionX = Ms
            }
          },
          metadata: Fs
        }, bs, gs), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionY" in ss,
            get: ss => ss.wheelPrecisionY,
            set: (ss, Ms) => {
              ss.wheelPrecisionY = Ms
            }
          },
          metadata: Fs
        }, vs, zs), (0, Ps.i)(null, null, Ys, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionZ" in ss,
            get: ss => ss.wheelPrecisionZ,
            set: (ss, Ms) => {
              ss.wheelPrecisionZ = Ms
            }
          },
          metadata: Fs
        }, os, Os), Fs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Fs
        })
      })(), ss
    })();
    var is;
    ! function(ss) {
      ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
    }(is || (is = {}));
    let Ds = (() => {
      var ss;
      let Ms, qs, bs, gs, vs, Fs, zs, Xs, ds, os = Os,
        Bs = [];
      return ss = class extends os {
        constructor() {
          super(...arguments), this.camera = (0, Ps.m)(this, Bs), this._moveRelative = Ys.l.Zero(), this._rotateRelative = Ys.l.Zero(), this._moveScene = Ys.l.Zero(), this._wheelXAction = is.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = is.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ss) {
          null === ss && this._wheelXAction !== is.MoveRelative || (this._wheelXAction = is.MoveRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== is.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ss) {
          null === ss && this._wheelYAction !== is.MoveRelative || (this._wheelYAction = is.MoveRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== is.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ss) {
          null === ss && this._wheelZAction !== is.MoveRelative || (this._wheelZAction = is.MoveRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== is.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ss) {
          null === ss && this._wheelXAction !== is.RotateRelative || (this._wheelXAction = is.RotateRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== is.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ss) {
          null === ss && this._wheelYAction !== is.RotateRelative || (this._wheelYAction = is.RotateRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== is.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ss) {
          null === ss && this._wheelZAction !== is.RotateRelative || (this._wheelZAction = is.RotateRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== is.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ss) {
          null === ss && this._wheelXAction !== is.MoveScene || (this._wheelXAction = is.MoveScene, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== is.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ss) {
          null === ss && this._wheelYAction !== is.MoveScene || (this._wheelYAction = is.MoveScene, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== is.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ss) {
          null === ss && this._wheelZAction !== is.MoveScene || (this._wheelZAction = is.MoveScene, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== is.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.lqs(0), this._rotateRelative.lqs(0), this._moveScene.lqs(0), this._updateCamera(), this.camera.kN().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ss = Ys.c.Zero();
          this.camera.getViewMatrix().invertToRef(ss);
          const Ms = Ys.l.Zero();
          Ys.l.TransformNormalToRef(this._moveRelative, ss, Ms), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Ms), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ss, Ms, qs) {
          if (0 === ss) return;
          if (null === Ms || null === qs) return;
          let Ps = null;
          switch (Ms) {
            case is.MoveRelative:
              Ps = this._moveRelative;
              break;
            case is.RotateRelative:
              Ps = this._rotateRelative;
              break;
            case is.MoveScene:
              Ps = this._moveScene
          }
          switch (qs) {
            case 0:
              Ps.set(ss, 0, 0);
              break;
            case 1:
              Ps.set(0, ss, 0);
              break;
            case 2:
              Ps.set(0, 0, ss)
          }
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(os[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], bs = [(0, as.M)()], gs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.M)()], ds = [(0, as.M)()], (0, Ps.i)(ss, null, Ms, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelXMoveRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, qs, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelYMoveRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, bs, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelZMoveRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, gs, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXRotateRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelXRotateRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, vs, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYRotateRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelYRotateRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, Fs, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZRotateRelative" in ss,
            set: (ss, Ms) => {
              ss.wheelZRotateRelative = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, zs, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveScene" in ss,
            set: (ss, Ms) => {
              ss.wheelXMoveScene = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, Xs, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveScene" in ss,
            set: (ss, Ms) => {
              ss.wheelYMoveScene = Ms
            }
          },
          metadata: Ys
        }, null, Bs), (0, Ps.i)(ss, null, ds, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveScene" in ss,
            set: (ss, Ms) => {
              ss.wheelZMoveScene = Ms
            }
          },
          metadata: Ys
        }, null, Bs), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss
    })();
    gs.b.FreeCameraMouseWheelInput = Ds;
    let ts = (() => {
      var ss;
      let Ms, qs, bs = [],
        gs = [],
        vs = [],
        zs = [];
      return ss = class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ss, this.touchAngularSensibility = (0, Ps.m)(this, bs, 2e5), this.touchMoveSensibility = ((0, Ps.m)(this, gs), (0, Ps.m)(this, vs, 250)), this.singleFingerRotate = ((0, Ps.m)(this, zs), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Fs.j.IsSafari()
        }
        attachControl(ss) {
          ss = Fs.j.BackCompatCameraNoPreventDefault(arguments);
          let Ms = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = qs => {
              const Ps = qs.event,
                as = "mouse" === Ps.pointerType || this._isSafari && "undefined" === typeof Ps.pointerType;
              if (this.allowMouse || !as)
                if (qs.type === ds.e.POINTERDOWN) {
                  if (ss || Ps.preventDefault(), this._pointerPressed.push(Ps.pointerId), 1 !== this._pointerPressed.length) return;
                  Ms = {
                    x: Ps.clientX,
                    y: Ps.clientY
                  }
                } else if (qs.type === ds.e.POINTERUP) {
                ss || Ps.preventDefault();
                const qs = this._pointerPressed.indexOf(Ps.pointerId);
                if (-1 === qs) return;
                if (this._pointerPressed.splice(qs, 1), 0 != qs) return;
                Ms = null, this._offsetX = null, this._offsetY = null
              } else if (qs.type === ds.e.POINTERMOVE) {
                if (ss || Ps.preventDefault(), !Ms) return;
                if (0 != this._pointerPressed.indexOf(Ps.pointerId)) return;
                this._offsetX = Ps.clientX - Ms.x, this._offsetY = -(Ps.clientY - Ms.y)
              }
            }), this._observer = this.camera.kN()._inputManager._addCameraPointerObserver(this._pointerInput, ds.e.POINTERDOWN | ds.e.POINTERUP | ds.e.POINTERMOVE), this._onLostFocus) {
            const ss = this.camera.hB().getInputElement();
            ss && ss.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.kN()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ss = this.camera.hB().getInputElement();
              ss && ss.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ss = this.camera,
            Ms = ss.movement.input,
            qs = Ms.getEntry("touch", "rotate"),
            Ps = Ms.getEntry("touch", "translate"),
            as = ss._calculateHandednessMultiplier(),
            bs = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (qs) {
            const Ms = qs.sensitivity ?? 1 / this.touchAngularSensibility;
            ss.cameraRotation.y = this._offsetX * as * Ms, bs && (ss.cameraRotation.x = -this._offsetY * as * Ms)
          }
          if (!bs && Ps) {
            const Ms = ss._computeLocalCameraSpeed(),
              qs = Ps.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              as = Ys.i.uB[0];
            as.BPs(0, 0, Ms * this._offsetY * qs), Ys.c.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, 0, ss._cameraRotationMatrix), Ys.l.TransformCoordinatesToRef(as, ss._cameraRotationMatrix, as), ss.cameraDirection.addInPlace(as)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchAngularSensibility" in ss,
            get: ss => ss.touchAngularSensibility,
            set: (ss, Ms) => {
              ss.touchAngularSensibility = Ms
            }
          },
          metadata: Ys
        }, bs, gs), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchMoveSensibility" in ss,
            get: ss => ss.touchMoveSensibility,
            set: (ss, Ms) => {
              ss.touchMoveSensibility = Ms
            }
          },
          metadata: Ys
        }, vs, zs), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss
    })();
    gs.b.FreeCameraTouchInput = ts;
    var Gs, Zs, Us, Qs = qs(43408);
    class Ws extends gs.f {
      constructor(ss) {
        super(ss), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new zs), this
      }
      addMouse() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new os(ss), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Ds, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new ts), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Gs = Ws.prototype).addDeviceOrientation ?? (Gs.addDeviceOrientation = (0, Qs.k)("FreeCameraInputsManager", "addDeviceOrientation")), (Zs = Ws.prototype).addVirtualJoystick ?? (Zs.addVirtualJoystick = (0, Qs.k)("FreeCameraInputsManager", "addVirtualJoystick")), (Us = Ws.prototype).addGamepad ?? (Us.addGamepad = (0, Qs.k)("FreeCameraInputsManager", "addGamepad"));
    var Es = qs(43425),
      cs = qs(40115);
    let Ss = (() => {
        var ss;
        let Ms, qs, gs, vs, zs = bs.e,
          Xs = [],
          ds = [],
          os = [],
          Bs = [],
          Os = [],
          is = [],
          Ds = [],
          ts = [];
        return ss = class extends zs {
          get angularSensibility() {
            const ss = this.inputs.attached.mouse;
            return ss ? ss.angularSensibility : 0
          }
          set angularSensibility(ss) {
            const Ms = this.inputs.attached.mouse;
            Ms && (Ms.angularSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysUp = ss)
          }
          get keysUpward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUpward : []
          }
          set keysUpward(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysUpward = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysDown = ss)
          }
          get keysDownward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDownward : []
          }
          set keysDownward(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysDownward = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRight = ss)
          }
          get keysRotateLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateLeft : []
          }
          set keysRotateLeft(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRotateLeft = ss)
          }
          get keysRotateRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateRight : []
          }
          set keysRotateRight(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRotateRight = ss)
          }
          get keysRotateUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateUp : []
          }
          set keysRotateUp(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRotateUp = ss)
          }
          get keysRotateDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateDown : []
          }
          set keysRotateDown(ss) {
            const Ms = this.inputs.attached.keyboard;
            Ms && (Ms.keysRotateDown = ss)
          }
          constructor(ss, Ms, qs) {
            var as;
            super(ss, Ms, qs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), as = this, this.ellipsoid = (0, Ps.m)(this, Xs, new Ys.l(.5, 1, .5)), this.ellipsoidOffset = ((0, Ps.m)(this, ds), (0, Ps.m)(this, os, new Ys.l(0, 0, 0))), this.checkCollisions = ((0, Ps.m)(this, Bs), (0, Ps.m)(this, Os, !1)), this.applyGravity = ((0, Ps.m)(this, is), (0, Ps.m)(this, Ds, !1)), this.inputs = (0, Ps.m)(this, ts), this._needMoveForGravity = !1, this._oldPosition = Ys.l.Zero(), this._diffPosition = Ys.l.Zero(), this._newPosition = Ys.l.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ss, Ms) {
              let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              as._newPosition.uL(Ms), as._newPosition.subtractToRef(as._oldPosition, as._diffPosition), as._diffPosition.length() > Es.d.CollisionsEpsilon && (as.position.addToRef(as._diffPosition, as._deferredPositionUpdate), as._deferOnly ? as._deferredUpdated = !0 : as.position.uL(as._deferredPositionUpdate), as.Kd && qs && as.Kd(qs))
            }, this.inputs = new Ws(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ss, Ms) {
            Ms = Fs.j.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Ms)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Ys.l(0, 0, 0), this.cameraRotation = new Ys.k(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ss) {
            this._collisionMask = isNaN(ss) ? -1 : ss
          }
          _collideWithWorld(ss) {
            let Ms;
            Ms = this.parent ? Ys.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Ms.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const qs = this.kN().collisionCoordinator;
            this._collider || (this._collider = qs.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Ps = ss;
            this.applyGravity && (Ps = ss.add(this.kN().gravity)), qs.getNewPosition(this._oldPosition, Ps, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Ys.l.Zero(), this._transformedDirection = Ys.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.kN().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.L)()], qs = [(0, as.L)()], gs = [(0, as.M)()], vs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoid" in ss,
              get: ss => ss.ellipsoid,
              set: (ss, Ms) => {
                ss.ellipsoid = Ms
              }
            },
            metadata: Ys
          }, Xs, ds), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoidOffset" in ss,
              get: ss => ss.ellipsoidOffset,
              set: (ss, Ms) => {
                ss.ellipsoidOffset = Ms
              }
            },
            metadata: Ys
          }, os, Bs), (0, Ps.i)(null, null, gs, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ss => "checkCollisions" in ss,
              get: ss => ss.checkCollisions,
              set: (ss, Ms) => {
                ss.checkCollisions = Ms
              }
            },
            metadata: Ys
          }, Os, is), (0, Ps.i)(null, null, vs, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyGravity" in ss,
              get: ss => ss.applyGravity,
              set: (ss, Ms) => {
                ss.applyGravity = Ms
              }
            },
            metadata: Ys
          }, Ds, ts), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      ps = !1;
    ps || (ps = !0, (0, cs.e)("BABYLON.FreeCamera", Ss))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);