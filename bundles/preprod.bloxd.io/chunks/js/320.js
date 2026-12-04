export const id = 320;
export const ids = [320];
export const modules = {
  43921: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ws
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(43923),
      Xs = xs(43957),
      rs = xs(43904),
      Es = xs(43823);
    let qs = (() => {
      var ss;
      let ds, xs, Ys, Xs, qs, Ns, Ks, ws, Ls, Vs, Fs, is = [],
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        bs = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [];
      return ss = class {
        constructor() {
          this.keysUp = (0, fs.l)(this, is, [38]), this.keysUpward = ((0, fs.l)(this, Os), (0, fs.l)(this, ps, [33])), this.keysDown = ((0, fs.l)(this, us), (0, fs.l)(this, gs, [40])), this.keysDownward = ((0, fs.l)(this, es), (0, fs.l)(this, Rs, [34])), this.keysLeft = ((0, fs.l)(this, Ss), (0, fs.l)(this, bs, [37])), this.keysRight = ((0, fs.l)(this, Ws), (0, fs.l)(this, cs, [39])), this.rotationSpeed = ((0, fs.l)(this, Hs), (0, fs.l)(this, vs, .5)), this.keysRotateLeft = ((0, fs.l)(this, Us), (0, fs.l)(this, Ts, [])), this.keysRotateRight = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, [])), this.keysRotateUp = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, [])), this.keysRotateDown = ((0, fs.l)(this, zs), (0, fs.l)(this, as, [])), this._keys = ((0, fs.l)(this, ls), new Array)
        }
        attachControl(ss) {
          ss = Es.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.x_(), this._engine = this._scene.IK(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ds => {
            const xs = ds.event;
            if (!xs.metaKey)
              if (ds.type === rs.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(xs.keyCode) || -1 !== this.keysDown.indexOf(xs.keyCode) || -1 !== this.keysLeft.indexOf(xs.keyCode) || -1 !== this.keysRight.indexOf(xs.keyCode) || -1 !== this.keysUpward.indexOf(xs.keyCode) || -1 !== this.keysDownward.indexOf(xs.keyCode) || -1 !== this.keysRotateLeft.indexOf(xs.keyCode) || -1 !== this.keysRotateRight.indexOf(xs.keyCode) || -1 !== this.keysRotateUp.indexOf(xs.keyCode) || -1 !== this.keysRotateDown.indexOf(xs.keyCode)) {
                  -1 === this._keys.indexOf(xs.keyCode) && this._keys.push(xs.keyCode), ss || xs.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(xs.keyCode) || -1 !== this.keysDown.indexOf(xs.keyCode) || -1 !== this.keysLeft.indexOf(xs.keyCode) || -1 !== this.keysRight.indexOf(xs.keyCode) || -1 !== this.keysUpward.indexOf(xs.keyCode) || -1 !== this.keysDownward.indexOf(xs.keyCode) || -1 !== this.keysRotateLeft.indexOf(xs.keyCode) || -1 !== this.keysRotateRight.indexOf(xs.keyCode) || -1 !== this.keysRotateUp.indexOf(xs.keyCode) || -1 !== this.keysRotateDown.indexOf(xs.keyCode)) {
              const ds = this._keys.indexOf(xs.keyCode);
              ds >= 0 && this._keys.splice(ds, 1), ss || xs.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ss = this.camera,
              ds = ss.movement.input,
              xs = ds.getEntry("keyboard", "translate"),
              fs = ds.getEntry("keyboard", "rotate"),
              Bs = fs?.sensitivity ?? 1,
              Ys = ss._localDirection.Bfs(0, 0, 0);
            for (let Gs = 0; Gs < this._keys.length; Gs++) {
              const ds = this._keys[Gs]; - 1 !== this.keysLeft.indexOf(ds) ? Ys.x -= 1 : -1 !== this.keysUp.indexOf(ds) ? Ys.z += 1 : -1 !== this.keysRight.indexOf(ds) ? Ys.x += 1 : -1 !== this.keysDown.indexOf(ds) ? Ys.z -= 1 : -1 !== this.keysUpward.indexOf(ds) ? Ys.y += 1 : -1 !== this.keysDownward.indexOf(ds) ? Ys.y -= 1 : -1 !== this.keysRotateLeft.indexOf(ds) ? fs && (ss.cameraRotation.y -= this._getLocalRotation() * Bs) : -1 !== this.keysRotateRight.indexOf(ds) ? fs && (ss.cameraRotation.y += this._getLocalRotation() * Bs) : -1 !== this.keysRotateUp.indexOf(ds) ? fs && (ss.cameraRotation.x -= this._getLocalRotation() * Bs) : -1 !== this.keysRotateDown.indexOf(ds) && fs && (ss.cameraRotation.x += this._getLocalRotation() * Bs)
            }
            if (xs && (0 !== Ys.x || 0 !== Ys.y || 0 !== Ys.z)) {
              const ds = ss._computeLocalCameraSpeed() * (xs.sensitivity ?? 1);
              Ys.normalize().scaleInPlace(ds), ss.x_().useRightHandedSystem && (Ys.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), Gs.o.TransformNormalToRef(Ys, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transformedDirection)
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
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], Xs = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], Vs = [(0, Bs.I)()], Fs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUp" in ss,
            get: ss => ss.keysUp,
            set: (ss, ds) => {
              ss.keysUp = ds
            }
          },
          metadata: Gs
        }, is, Os), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysUpward" in ss,
            get: ss => ss.keysUpward,
            set: (ss, ds) => {
              ss.keysUpward = ds
            }
          },
          metadata: Gs
        }, ps, us), (0, fs.h)(null, null, Ys, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDown" in ss,
            get: ss => ss.keysDown,
            set: (ss, ds) => {
              ss.keysDown = ds
            }
          },
          metadata: Gs
        }, gs, es), (0, fs.h)(null, null, Xs, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysDownward" in ss,
            get: ss => ss.keysDownward,
            set: (ss, ds) => {
              ss.keysDownward = ds
            }
          },
          metadata: Gs
        }, Rs, Ss), (0, fs.h)(null, null, qs, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysLeft" in ss,
            get: ss => ss.keysLeft,
            set: (ss, ds) => {
              ss.keysLeft = ds
            }
          },
          metadata: Gs
        }, bs, Ws), (0, fs.h)(null, null, Ns, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRight" in ss,
            get: ss => ss.keysRight,
            set: (ss, ds) => {
              ss.keysRight = ds
            }
          },
          metadata: Gs
        }, cs, Hs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ss => "rotationSpeed" in ss,
            get: ss => ss.rotationSpeed,
            set: (ss, ds) => {
              ss.rotationSpeed = ds
            }
          },
          metadata: Gs
        }, vs, Us), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateLeft" in ss,
            get: ss => ss.keysRotateLeft,
            set: (ss, ds) => {
              ss.keysRotateLeft = ds
            }
          },
          metadata: Gs
        }, Ts, ys), (0, fs.h)(null, null, Ls, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateRight" in ss,
            get: ss => ss.keysRotateRight,
            set: (ss, ds) => {
              ss.keysRotateRight = ds
            }
          },
          metadata: Gs
        }, Zs, Cs), (0, fs.h)(null, null, Vs, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateUp" in ss,
            get: ss => ss.keysRotateUp,
            set: (ss, ds) => {
              ss.keysRotateUp = ds
            }
          },
          metadata: Gs
        }, As, zs), (0, fs.h)(null, null, Fs, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ss => "keysRotateDown" in ss,
            get: ss => ss.keysRotateDown,
            set: (ss, ds) => {
              ss.keysRotateDown = ds
            }
          },
          metadata: Gs
        }, as, ls), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss
    })();
    Xs.d.FreeCameraKeyboardMoveInput = qs;
    var Ns = xs(40298),
      Ks = xs(43901);
    let ws = (() => {
      var ss;
      let ds, xs, Gs = [],
        Ys = [],
        Xs = [],
        rs = [];
      return ss = class {
        _applyPointerRotation(ss, ds) {
          this._pointerConditions.button = this._currentActiveButton;
          const xs = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!xs || "rotate" !== xs.interaction) return;
          const fs = xs.Vjs ?? xs.sensitivity ?? 1 / this.angularSensibility,
            Bs = xs.Fjs ?? xs.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ss * fs, this.camera.cameraRotation.x += ds * Bs
        }
        constructor() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ss, this.buttons = (0, fs.l)(this, Gs, [0, 1, 2]), this.angularSensibility = ((0, fs.l)(this, Ys), (0, fs.l)(this, Xs, 2e3)), this._pointerInput = (0, fs.l)(this, rs), this._previousPosition = null, this.onPointerMovedObservable = new Ns.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ss) {
          ss = Es.f.BackCompatCameraNoPreventDefault(arguments);
          const ds = this.camera.IK(),
            xs = ds.getInputElement();
          this._pointerInput || (this._pointerInput = fs => {
            const Bs = fs.event,
              Gs = "touch" === Bs.pointerType;
            if (!this.touchEnabled && Gs) return;
            if (fs.type !== Ks.c.POINTERMOVE && -1 === this.buttons.indexOf(Bs.button)) return;
            const Ys = Bs.target;
            if (fs.type === Ks.c.POINTERDOWN) {
              if (Gs && -1 !== this._activePointerId || !Gs && -1 !== this._currentActiveButton) return;
              this._activePointerId = Bs.pointerId;
              try {
                Ys?.setPointerCapture(Bs.pointerId)
              } catch (Xs) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Bs.button), this._previousPosition = {
                x: Bs.clientX,
                y: Bs.clientY
              }, ss || (Bs.preventDefault(), xs && xs.focus()), ds.isPointerLock && this._onMouseMove && this._onMouseMove(fs.event)
            } else if (fs.type === Ks.c.POINTERUP) {
              if (Gs && this._activePointerId !== Bs.pointerId || !Gs && this._currentActiveButton !== Bs.button) return;
              try {
                Ys?.releasePointerCapture(Bs.pointerId)
              } catch (Xs) {}
              this._currentActiveButton = -1, this._previousPosition = null, ss || Bs.preventDefault(), this._activePointerId = -1
            } else if (fs.type === Ks.c.POINTERMOVE && (this._activePointerId === Bs.pointerId || !Gs))
              if (ds.isPointerLock && this._onMouseMove) this._onMouseMove(fs.event);
              else if (this._previousPosition) {
              const ds = this.camera._calculateHandednessMultiplier(),
                xs = (Bs.clientX - this._previousPosition.x) * ds,
                fs = (Bs.clientY - this._previousPosition.y) * ds;
              this._allowCameraRotation && this._applyPointerRotation(xs, fs), this.onPointerMovedObservable.notifyObservers({
                offsetX: xs,
                offsetY: fs
              }), this._previousPosition = {
                x: Bs.clientX,
                y: Bs.clientY
              }, ss || Bs.preventDefault()
            }
          }), this._onMouseMove = xs => {
            if (!ds.isPointerLock) return;
            const fs = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(xs.movementX * fs, xs.movementY * fs), this._previousPosition = null, ss || xs.preventDefault()
          }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._pointerInput, Ks.c.POINTERDOWN | Ks.c.POINTERUP | Ks.c.POINTERMOVE), xs && (this._contextMenuBind = ss => this.onContextMenu(ss), xs.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ss) {
          ss.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ss = this.camera.IK().getInputElement();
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
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ss => "buttons" in ss,
            get: ss => ss.buttons,
            set: (ss, ds) => {
              ss.buttons = ds
            }
          },
          metadata: Es
        }, Gs, Ys), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "angularSensibility" in ss,
            get: ss => ss.angularSensibility,
            set: (ss, ds) => {
              ss.angularSensibility = ds
            }
          },
          metadata: Es
        }, Xs, rs), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    Xs.d.FreeCameraMouseInput = ws;
    var Ls = xs(43908);
    let Vs = (() => {
      var ss;
      let ds, xs, Gs, Ys = [],
        Xs = [],
        rs = [],
        qs = [],
        ws = [],
        Vs = [];
      return ss = class {
        constructor() {
          this.wheelPrecisionX = (0, fs.l)(this, Ys, 3), this.wheelPrecisionY = ((0, fs.l)(this, Xs), (0, fs.l)(this, rs, 3)), this.wheelPrecisionZ = ((0, fs.l)(this, qs), (0, fs.l)(this, ws, 3)), this.onChangedObservable = ((0, fs.l)(this, Vs), new Ns.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ss) {
          ss = Es.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = ds => {
            if (ds.type !== Ks.c.POINTERWHEEL) return;
            const xs = ds.event,
              fs = xs.deltaMode === Ls.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * fs * xs.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * fs * xs.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * fs * xs.deltaZ / this._normalize, xs.preventDefault && (ss || xs.preventDefault())
          }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._wheel, Ks.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionX" in ss,
            get: ss => ss.wheelPrecisionX,
            set: (ss, ds) => {
              ss.wheelPrecisionX = ds
            }
          },
          metadata: Es
        }, Ys, Xs), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionY" in ss,
            get: ss => ss.wheelPrecisionY,
            set: (ss, ds) => {
              ss.wheelPrecisionY = ds
            }
          },
          metadata: Es
        }, rs, qs), (0, fs.h)(null, null, Gs, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelPrecisionZ" in ss,
            get: ss => ss.wheelPrecisionZ,
            set: (ss, ds) => {
              ss.wheelPrecisionZ = ds
            }
          },
          metadata: Es
        }, ws, Vs), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss
    })();
    var Fs;
    ! function(ss) {
      ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
    }(Fs || (Fs = {}));
    let is = (() => {
      var ss;
      let ds, xs, Ys, Xs, rs, Es, qs, Ns, Ks, ws = Vs,
        Ls = [];
      return ss = class extends ws {
        constructor() {
          super(...arguments), this.camera = (0, fs.l)(this, Ls), this._moveRelative = Gs.o.Zero(), this._rotateRelative = Gs.o.Zero(), this._moveScene = Gs.o.Zero(), this._wheelXAction = Fs.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Fs.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ss) {
          null === ss && this._wheelXAction !== Fs.MoveRelative || (this._wheelXAction = Fs.MoveRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Fs.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ss) {
          null === ss && this._wheelYAction !== Fs.MoveRelative || (this._wheelYAction = Fs.MoveRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Fs.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ss) {
          null === ss && this._wheelZAction !== Fs.MoveRelative || (this._wheelZAction = Fs.MoveRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Fs.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ss) {
          null === ss && this._wheelXAction !== Fs.RotateRelative || (this._wheelXAction = Fs.RotateRelative, this._wheelXActionCoordinate = ss)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Fs.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ss) {
          null === ss && this._wheelYAction !== Fs.RotateRelative || (this._wheelYAction = Fs.RotateRelative, this._wheelYActionCoordinate = ss)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Fs.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ss) {
          null === ss && this._wheelZAction !== Fs.RotateRelative || (this._wheelZAction = Fs.RotateRelative, this._wheelZActionCoordinate = ss)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Fs.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ss) {
          null === ss && this._wheelXAction !== Fs.MoveScene || (this._wheelXAction = Fs.MoveScene, this._wheelXActionCoordinate = ss)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Fs.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ss) {
          null === ss && this._wheelYAction !== Fs.MoveScene || (this._wheelYAction = Fs.MoveScene, this._wheelYActionCoordinate = ss)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Fs.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ss) {
          null === ss && this._wheelZAction !== Fs.MoveScene || (this._wheelZAction = Fs.MoveScene, this._wheelZActionCoordinate = ss)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Fs.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.vxs(0), this._rotateRelative.vxs(0), this._moveScene.vxs(0), this._updateCamera(), this.camera.x_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ss = Gs.d.Zero();
          this.camera.getViewMatrix().invertToRef(ss);
          const ds = Gs.o.Zero();
          Gs.o.TransformNormalToRef(this._moveRelative, ss, ds), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(ds), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ss, ds, xs) {
          if (0 === ss) return;
          if (null === ds || null === xs) return;
          let fs = null;
          switch (ds) {
            case Fs.MoveRelative:
              fs = this._moveRelative;
              break;
            case Fs.RotateRelative:
              fs = this._rotateRelative;
              break;
            case Fs.MoveScene:
              fs = this._moveScene
          }
          switch (xs) {
            case 0:
              fs.set(ss, 0, 0);
              break;
            case 1:
              fs.set(0, ss, 0);
              break;
            case 2:
              fs.set(0, 0, ss)
          }
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ws[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], (0, fs.h)(ss, null, ds, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveRelative" in ss,
            set: (ss, ds) => {
              ss.wheelXMoveRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, xs, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveRelative" in ss,
            set: (ss, ds) => {
              ss.wheelYMoveRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, Ys, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveRelative" in ss,
            set: (ss, ds) => {
              ss.wheelZMoveRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, Xs, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXRotateRelative" in ss,
            set: (ss, ds) => {
              ss.wheelXRotateRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, rs, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYRotateRelative" in ss,
            set: (ss, ds) => {
              ss.wheelYRotateRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, Es, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZRotateRelative" in ss,
            set: (ss, ds) => {
              ss.wheelZRotateRelative = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, qs, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelXMoveScene" in ss,
            set: (ss, ds) => {
              ss.wheelXMoveScene = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, Ns, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelYMoveScene" in ss,
            set: (ss, ds) => {
              ss.wheelYMoveScene = ds
            }
          },
          metadata: Gs
        }, null, Ls), (0, fs.h)(ss, null, Ks, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ss => "wheelZMoveScene" in ss,
            set: (ss, ds) => {
              ss.wheelZMoveScene = ds
            }
          },
          metadata: Gs
        }, null, Ls), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss
    })();
    Xs.d.FreeCameraMouseWheelInput = is;
    let Os = (() => {
      var ss;
      let ds, xs, Ys = [],
        Xs = [],
        rs = [],
        qs = [];
      return ss = class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ss, this.touchAngularSensibility = (0, fs.l)(this, Ys, 2e5), this.touchMoveSensibility = ((0, fs.l)(this, Xs), (0, fs.l)(this, rs, 250)), this.singleFingerRotate = ((0, fs.l)(this, qs), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Es.f.IsSafari()
        }
        attachControl(ss) {
          ss = Es.f.BackCompatCameraNoPreventDefault(arguments);
          let ds = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = xs => {
              const fs = xs.event,
                Bs = "mouse" === fs.pointerType || this._isSafari && "undefined" === typeof fs.pointerType;
              if (this.allowMouse || !Bs)
                if (xs.type === Ks.c.POINTERDOWN) {
                  if (ss || fs.preventDefault(), this._pointerPressed.push(fs.pointerId), 1 !== this._pointerPressed.length) return;
                  ds = {
                    x: fs.clientX,
                    y: fs.clientY
                  }
                } else if (xs.type === Ks.c.POINTERUP) {
                ss || fs.preventDefault();
                const xs = this._pointerPressed.indexOf(fs.pointerId);
                if (-1 === xs) return;
                if (this._pointerPressed.splice(xs, 1), 0 != xs) return;
                ds = null, this._offsetX = null, this._offsetY = null
              } else if (xs.type === Ks.c.POINTERMOVE) {
                if (ss || fs.preventDefault(), !ds) return;
                if (0 != this._pointerPressed.indexOf(fs.pointerId)) return;
                this._offsetX = fs.clientX - ds.x, this._offsetY = -(fs.clientY - ds.y)
              }
            }), this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._pointerInput, Ks.c.POINTERDOWN | Ks.c.POINTERUP | Ks.c.POINTERMOVE), this._onLostFocus) {
            const ss = this.camera.IK().getInputElement();
            ss && ss.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ss = this.camera.IK().getInputElement();
              ss && ss.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ss = this.camera,
            ds = ss.movement.input,
            xs = ds.getEntry("touch", "rotate"),
            fs = ds.getEntry("touch", "translate"),
            Bs = ss._calculateHandednessMultiplier(),
            Ys = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (xs) {
            const ds = xs.sensitivity ?? 1 / this.touchAngularSensibility;
            ss.cameraRotation.y = this._offsetX * Bs * ds, Ys && (ss.cameraRotation.x = -this._offsetY * Bs * ds)
          }
          if (!Ys && fs) {
            const ds = ss._computeLocalCameraSpeed(),
              xs = fs.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Bs = Gs.k.kK[0];
            Bs.Bfs(0, 0, ds * this._offsetY * xs), Gs.d.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, 0, ss._cameraRotationMatrix), Gs.o.TransformCoordinatesToRef(Bs, ss._cameraRotationMatrix, Bs), ss.cameraDirection.addInPlace(Bs)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchAngularSensibility" in ss,
            get: ss => ss.touchAngularSensibility,
            set: (ss, ds) => {
              ss.touchAngularSensibility = ds
            }
          },
          metadata: Gs
        }, Ys, Xs), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ss => "touchMoveSensibility" in ss,
            get: ss => ss.touchMoveSensibility,
            set: (ss, ds) => {
              ss.touchMoveSensibility = ds
            }
          },
          metadata: Gs
        }, rs, qs), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss
    })();
    Xs.d.FreeCameraTouchInput = Os;
    var ps, us, gs, es = xs(43610);
    class Rs extends Xs.h {
      constructor(ss) {
        super(ss), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new qs), this
      }
      addMouse() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new ws(ss), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new is, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Os), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(ps = Rs.prototype).addDeviceOrientation ?? (ps.addDeviceOrientation = (0, es.g)("FreeCameraInputsManager", "addDeviceOrientation")), (us = Rs.prototype).addVirtualJoystick ?? (us.addVirtualJoystick = (0, es.g)("FreeCameraInputsManager", "addVirtualJoystick")), (gs = Rs.prototype).addGamepad ?? (gs.addGamepad = (0, es.g)("FreeCameraInputsManager", "addGamepad"));
    var Ss = xs(43623),
      bs = xs(40317);
    let Ws = (() => {
        var ss;
        let ds, xs, Xs, rs, qs = Ys.h,
          Ns = [],
          Ks = [],
          ws = [],
          Ls = [],
          Vs = [],
          Fs = [],
          is = [],
          Os = [];
        return ss = class extends qs {
          get angularSensibility() {
            const ss = this.inputs.attached.mouse;
            return ss ? ss.angularSensibility : 0
          }
          set angularSensibility(ss) {
            const ds = this.inputs.attached.mouse;
            ds && (ds.angularSensibility = ss)
          }
          get keysUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUp : []
          }
          set keysUp(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysUp = ss)
          }
          get keysUpward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysUpward : []
          }
          set keysUpward(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysUpward = ss)
          }
          get keysDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDown : []
          }
          set keysDown(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysDown = ss)
          }
          get keysDownward() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysDownward : []
          }
          set keysDownward(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysDownward = ss)
          }
          get keysLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysLeft : []
          }
          set keysLeft(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysLeft = ss)
          }
          get keysRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRight : []
          }
          set keysRight(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRight = ss)
          }
          get keysRotateLeft() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateLeft : []
          }
          set keysRotateLeft(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRotateLeft = ss)
          }
          get keysRotateRight() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateRight : []
          }
          set keysRotateRight(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRotateRight = ss)
          }
          get keysRotateUp() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateUp : []
          }
          set keysRotateUp(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRotateUp = ss)
          }
          get keysRotateDown() {
            const ss = this.inputs.attached.keyboard;
            return ss ? ss.keysRotateDown : []
          }
          set keysRotateDown(ss) {
            const ds = this.inputs.attached.keyboard;
            ds && (ds.keysRotateDown = ss)
          }
          constructor(ss, ds, xs) {
            var Bs;
            super(ss, ds, xs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Bs = this, this.ellipsoid = (0, fs.l)(this, Ns, new Gs.o(.5, 1, .5)), this.ellipsoidOffset = ((0, fs.l)(this, Ks), (0, fs.l)(this, ws, new Gs.o(0, 0, 0))), this.checkCollisions = ((0, fs.l)(this, Ls), (0, fs.l)(this, Vs, !1)), this.applyGravity = ((0, fs.l)(this, Fs), (0, fs.l)(this, is, !1)), this.inputs = (0, fs.l)(this, Os), this._needMoveForGravity = !1, this._oldPosition = Gs.o.Zero(), this._diffPosition = Gs.o.Zero(), this._newPosition = Gs.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ss, ds) {
              let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Bs._newPosition.Xk(ds), Bs._newPosition.subtractToRef(Bs._oldPosition, Bs._diffPosition), Bs._diffPosition.length() > Ss.e.CollisionsEpsilon && (Bs.position.addToRef(Bs._diffPosition, Bs._deferredPositionUpdate), Bs._deferOnly ? Bs._deferredUpdated = !0 : Bs.position.Xk(Bs._deferredPositionUpdate), Bs.kq && xs && Bs.kq(xs))
            }, this.inputs = new Rs(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ss, ds) {
            ds = Es.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(ds)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Gs.o(0, 0, 0), this.cameraRotation = new Gs.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ss) {
            this._collisionMask = isNaN(ss) ? -1 : ss
          }
          _collideWithWorld(ss) {
            let ds;
            ds = this.parent ? Gs.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, ds.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const xs = this.x_().collisionCoordinator;
            this._collider || (this._collider = xs.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let fs = ss;
            this.applyGravity && (fs = ss.add(this.x_().gravity)), xs.getNewPosition(this._oldPosition, fs, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Gs.o.Zero(), this._transformedDirection = Gs.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.x_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.H)()], xs = [(0, Bs.H)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoid" in ss,
              get: ss => ss.ellipsoid,
              set: (ss, ds) => {
                ss.ellipsoid = ds
              }
            },
            metadata: Gs
          }, Ns, Ks), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ss => "ellipsoidOffset" in ss,
              get: ss => ss.ellipsoidOffset,
              set: (ss, ds) => {
                ss.ellipsoidOffset = ds
              }
            },
            metadata: Gs
          }, ws, Ls), (0, fs.h)(null, null, Xs, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ss => "checkCollisions" in ss,
              get: ss => ss.checkCollisions,
              set: (ss, ds) => {
                ss.checkCollisions = ds
              }
            },
            metadata: Gs
          }, Vs, Fs), (0, fs.h)(null, null, rs, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ss => "applyGravity" in ss,
              get: ss => ss.applyGravity,
              set: (ss, ds) => {
                ss.applyGravity = ds
              }
            },
            metadata: Gs
          }, is, Os), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      cs = !1;
    cs || (cs = !0, (0, bs.e)("BABYLON.FreeCamera", Ws))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);