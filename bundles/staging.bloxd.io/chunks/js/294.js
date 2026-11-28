export const id = 294;
export const ids = [294];
export const modules = {
  42017: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ot
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(42022),
      Dt = bt(42054),
      Qt = bt(41992),
      Ct = bt(41912);
    let Jt = (() => {
      var tt;
      let jt, bt, Wt, Dt, Jt, Vt, pt, It, Tt, nt, ot, rt = [],
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        vt = [],
        Ot = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [];
      return tt = class {
        constructor() {
          this.keysUp = (0, dt.l)(this, rt, [38]), this.keysUpward = ((0, dt.l)(this, it), (0, dt.l)(this, Rt, [33])), this.keysDown = ((0, dt.l)(this, zt), (0, dt.l)(this, lt, [40])), this.keysDownward = ((0, dt.l)(this, Bt), (0, dt.l)(this, Yt, [34])), this.keysLeft = ((0, dt.l)(this, Nt), (0, dt.l)(this, vt, [37])), this.keysRight = ((0, dt.l)(this, Ot), (0, dt.l)(this, St, [39])), this.rotationSpeed = ((0, dt.l)(this, Mt), (0, dt.l)(this, Ht, .5)), this.keysRotateLeft = ((0, dt.l)(this, ct), (0, dt.l)(this, st, [])), this.keysRotateRight = ((0, dt.l)(this, mt), (0, dt.l)(this, et, [])), this.keysRotateUp = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, [])), this.keysRotateDown = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, [])), this._keys = ((0, dt.l)(this, Zt), new Array)
        }
        attachControl(tt) {
          tt = Ct.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Hx(), this._engine = this._scene.HI(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jt => {
            const bt = jt.event;
            if (!bt.metaKey)
              if (jt.type === Qt.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(bt.keyCode) || -1 !== this.keysDown.indexOf(bt.keyCode) || -1 !== this.keysLeft.indexOf(bt.keyCode) || -1 !== this.keysRight.indexOf(bt.keyCode) || -1 !== this.keysUpward.indexOf(bt.keyCode) || -1 !== this.keysDownward.indexOf(bt.keyCode) || -1 !== this.keysRotateLeft.indexOf(bt.keyCode) || -1 !== this.keysRotateRight.indexOf(bt.keyCode) || -1 !== this.keysRotateUp.indexOf(bt.keyCode) || -1 !== this.keysRotateDown.indexOf(bt.keyCode)) {
                  -1 === this._keys.indexOf(bt.keyCode) && this._keys.push(bt.keyCode), tt || bt.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(bt.keyCode) || -1 !== this.keysDown.indexOf(bt.keyCode) || -1 !== this.keysLeft.indexOf(bt.keyCode) || -1 !== this.keysRight.indexOf(bt.keyCode) || -1 !== this.keysUpward.indexOf(bt.keyCode) || -1 !== this.keysDownward.indexOf(bt.keyCode) || -1 !== this.keysRotateLeft.indexOf(bt.keyCode) || -1 !== this.keysRotateRight.indexOf(bt.keyCode) || -1 !== this.keysRotateUp.indexOf(bt.keyCode) || -1 !== this.keysRotateDown.indexOf(bt.keyCode)) {
              const jt = this._keys.indexOf(bt.keyCode);
              jt >= 0 && this._keys.splice(jt, 1), tt || bt.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const tt = this.camera,
              jt = tt.movement.input,
              bt = jt.getEntry("keyboard", "translate"),
              dt = jt.getEntry("keyboard", "rotate"),
              qt = dt?.sensitivity ?? 1,
              Wt = tt._localDirection.ljt(0, 0, 0);
            for (let Kt = 0; Kt < this._keys.length; Kt++) {
              const jt = this._keys[Kt]; - 1 !== this.keysLeft.indexOf(jt) ? Wt.x -= 1 : -1 !== this.keysUp.indexOf(jt) ? Wt.z += 1 : -1 !== this.keysRight.indexOf(jt) ? Wt.x += 1 : -1 !== this.keysDown.indexOf(jt) ? Wt.z -= 1 : -1 !== this.keysUpward.indexOf(jt) ? Wt.y += 1 : -1 !== this.keysDownward.indexOf(jt) ? Wt.y -= 1 : -1 !== this.keysRotateLeft.indexOf(jt) ? dt && (tt.cameraRotation.y -= this._getLocalRotation() * qt) : -1 !== this.keysRotateRight.indexOf(jt) ? dt && (tt.cameraRotation.y += this._getLocalRotation() * qt) : -1 !== this.keysRotateUp.indexOf(jt) ? dt && (tt.cameraRotation.x -= this._getLocalRotation() * qt) : -1 !== this.keysRotateDown.indexOf(jt) && dt && (tt.cameraRotation.x += this._getLocalRotation() * qt)
            }
            if (bt && (0 !== Wt.x || 0 !== Wt.y || 0 !== Wt.z)) {
              const jt = tt._computeLocalCameraSpeed() * (bt.sensitivity ?? 1);
              Wt.normalize().scaleInPlace(jt), tt.Hx().useRightHandedSystem && (Wt.z *= -1), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), Kt.o.TransformNormalToRef(Wt, tt._cameraTransformMatrix, tt._transformedDirection), tt.cameraDirection.addInPlace(tt._transformedDirection)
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
          const tt = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * tt
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], ot = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUp" in tt,
            get: tt => tt.keysUp,
            set: (tt, jt) => {
              tt.keysUp = jt
            }
          },
          metadata: Kt
        }, rt, it), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUpward" in tt,
            get: tt => tt.keysUpward,
            set: (tt, jt) => {
              tt.keysUpward = jt
            }
          },
          metadata: Kt
        }, Rt, zt), (0, dt.i)(null, null, Wt, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDown" in tt,
            get: tt => tt.keysDown,
            set: (tt, jt) => {
              tt.keysDown = jt
            }
          },
          metadata: Kt
        }, lt, Bt), (0, dt.i)(null, null, Dt, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDownward" in tt,
            get: tt => tt.keysDownward,
            set: (tt, jt) => {
              tt.keysDownward = jt
            }
          },
          metadata: Kt
        }, Yt, Nt), (0, dt.i)(null, null, Jt, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysLeft" in tt,
            get: tt => tt.keysLeft,
            set: (tt, jt) => {
              tt.keysLeft = jt
            }
          },
          metadata: Kt
        }, vt, Ot), (0, dt.i)(null, null, Vt, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRight" in tt,
            get: tt => tt.keysRight,
            set: (tt, jt) => {
              tt.keysRight = jt
            }
          },
          metadata: Kt
        }, St, Mt), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: tt => "rotationSpeed" in tt,
            get: tt => tt.rotationSpeed,
            set: (tt, jt) => {
              tt.rotationSpeed = jt
            }
          },
          metadata: Kt
        }, Ht, ct), (0, dt.i)(null, null, It, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateLeft" in tt,
            get: tt => tt.keysRotateLeft,
            set: (tt, jt) => {
              tt.keysRotateLeft = jt
            }
          },
          metadata: Kt
        }, st, mt), (0, dt.i)(null, null, Tt, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateRight" in tt,
            get: tt => tt.keysRotateRight,
            set: (tt, jt) => {
              tt.keysRotateRight = jt
            }
          },
          metadata: Kt
        }, et, Ut), (0, dt.i)(null, null, nt, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateUp" in tt,
            get: tt => tt.keysRotateUp,
            set: (tt, jt) => {
              tt.keysRotateUp = jt
            }
          },
          metadata: Kt
        }, Gt, xt), (0, dt.i)(null, null, ot, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateDown" in tt,
            get: tt => tt.keysRotateDown,
            set: (tt, jt) => {
              tt.keysRotateDown = jt
            }
          },
          metadata: Kt
        }, ht, Zt), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt
    })();
    Dt.e.FreeCameraKeyboardMoveInput = Jt;
    var Vt = bt(38578),
      pt = bt(41990);
    let It = (() => {
      var tt;
      let jt, bt, Kt = [],
        Wt = [],
        Dt = [],
        Qt = [];
      return tt = class {
        _applyPointerRotation(tt, jt) {
          this._pointerConditions.button = this._currentActiveButton;
          const bt = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!bt || "rotate" !== bt.interaction) return;
          const dt = bt.K3 ?? bt.sensitivity ?? 1 / this.angularSensibility,
            qt = bt.I3 ?? bt.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += tt * dt, this.camera.cameraRotation.x += jt * qt
        }
        constructor() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = tt, this.buttons = (0, dt.l)(this, Kt, [0, 1, 2]), this.angularSensibility = ((0, dt.l)(this, Wt), (0, dt.l)(this, Dt, 2e3)), this._pointerInput = (0, dt.l)(this, Qt), this._previousPosition = null, this.onPointerMovedObservable = new Vt.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(tt) {
          tt = Ct.e.BackCompatCameraNoPreventDefault(arguments);
          const jt = this.camera.HI(),
            bt = jt.getInputElement();
          this._pointerInput || (this._pointerInput = dt => {
            const qt = dt.event,
              Kt = "touch" === qt.pointerType;
            if (!this.touchEnabled && Kt) return;
            if (dt.type !== pt.d.POINTERMOVE && -1 === this.buttons.indexOf(qt.button)) return;
            const Wt = qt.target;
            if (dt.type === pt.d.POINTERDOWN) {
              if (Kt && -1 !== this._activePointerId || !Kt && -1 !== this._currentActiveButton) return;
              this._activePointerId = qt.pointerId;
              try {
                Wt?.setPointerCapture(qt.pointerId)
              } catch (Dt) {} - 1 === this._currentActiveButton && (this._currentActiveButton = qt.button), this._previousPosition = {
                x: qt.clientX,
                y: qt.clientY
              }, tt || (qt.preventDefault(), bt && bt.focus()), jt.isPointerLock && this._onMouseMove && this._onMouseMove(dt.event)
            } else if (dt.type === pt.d.POINTERUP) {
              if (Kt && this._activePointerId !== qt.pointerId || !Kt && this._currentActiveButton !== qt.button) return;
              try {
                Wt?.releasePointerCapture(qt.pointerId)
              } catch (Dt) {}
              this._currentActiveButton = -1, this._previousPosition = null, tt || qt.preventDefault(), this._activePointerId = -1
            } else if (dt.type === pt.d.POINTERMOVE && (this._activePointerId === qt.pointerId || !Kt))
              if (jt.isPointerLock && this._onMouseMove) this._onMouseMove(dt.event);
              else if (this._previousPosition) {
              const jt = this.camera._calculateHandednessMultiplier(),
                bt = (qt.clientX - this._previousPosition.x) * jt,
                dt = (qt.clientY - this._previousPosition.y) * jt;
              this._allowCameraRotation && this._applyPointerRotation(bt, dt), this.onPointerMovedObservable.notifyObservers({
                offsetX: bt,
                offsetY: dt
              }), this._previousPosition = {
                x: qt.clientX,
                y: qt.clientY
              }, tt || qt.preventDefault()
            }
          }), this._onMouseMove = bt => {
            if (!jt.isPointerLock) return;
            const dt = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(bt.movementX * dt, bt.movementY * dt), this._previousPosition = null, tt || bt.preventDefault()
          }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._pointerInput, pt.d.POINTERDOWN | pt.d.POINTERUP | pt.d.POINTERMOVE), bt && (this._contextMenuBind = tt => this.onContextMenu(tt), bt.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(tt) {
          tt.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const tt = this.camera.HI().getInputElement();
              tt && tt.removeEventListener("contextmenu", this._contextMenuBind)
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
        const Ct = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: tt => "buttons" in tt,
            get: tt => tt.buttons,
            set: (tt, jt) => {
              tt.buttons = jt
            }
          },
          metadata: Ct
        }, Kt, Wt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "angularSensibility" in tt,
            get: tt => tt.angularSensibility,
            set: (tt, jt) => {
              tt.angularSensibility = jt
            }
          },
          metadata: Ct
        }, Dt, Qt), Ct && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ct
        })
      })(), tt
    })();
    Dt.e.FreeCameraMouseInput = It;
    var Tt = bt(41999);
    let nt = (() => {
      var tt;
      let jt, bt, Kt, Wt = [],
        Dt = [],
        Qt = [],
        Jt = [],
        It = [],
        nt = [];
      return tt = class {
        constructor() {
          this.wheelPrecisionX = (0, dt.l)(this, Wt, 3), this.wheelPrecisionY = ((0, dt.l)(this, Dt), (0, dt.l)(this, Qt, 3)), this.wheelPrecisionZ = ((0, dt.l)(this, Jt), (0, dt.l)(this, It, 3)), this.onChangedObservable = ((0, dt.l)(this, nt), new Vt.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(tt) {
          tt = Ct.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = jt => {
            if (jt.type !== pt.d.POINTERWHEEL) return;
            const bt = jt.event,
              dt = bt.deltaMode === Tt.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * dt * bt.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * dt * bt.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * dt * bt.deltaZ / this._normalize, bt.preventDefault && (tt || bt.preventDefault())
          }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._wheel, pt.d.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const Ct = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionX" in tt,
            get: tt => tt.wheelPrecisionX,
            set: (tt, jt) => {
              tt.wheelPrecisionX = jt
            }
          },
          metadata: Ct
        }, Wt, Dt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionY" in tt,
            get: tt => tt.wheelPrecisionY,
            set: (tt, jt) => {
              tt.wheelPrecisionY = jt
            }
          },
          metadata: Ct
        }, Qt, Jt), (0, dt.i)(null, null, Kt, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionZ" in tt,
            get: tt => tt.wheelPrecisionZ,
            set: (tt, jt) => {
              tt.wheelPrecisionZ = jt
            }
          },
          metadata: Ct
        }, It, nt), Ct && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ct
        })
      })(), tt
    })();
    var ot;
    ! function(tt) {
      tt[tt.MoveRelative = 0] = "MoveRelative", tt[tt.RotateRelative = 1] = "RotateRelative", tt[tt.MoveScene = 2] = "MoveScene"
    }(ot || (ot = {}));
    let rt = (() => {
      var tt;
      let jt, bt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It = nt,
        Tt = [];
      return tt = class extends It {
        constructor() {
          super(...arguments), this.camera = (0, dt.l)(this, Tt), this._moveRelative = Kt.o.Zero(), this._rotateRelative = Kt.o.Zero(), this._moveScene = Kt.o.Zero(), this._wheelXAction = ot.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ot.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(tt) {
          null === tt && this._wheelXAction !== ot.MoveRelative || (this._wheelXAction = ot.MoveRelative, this._wheelXActionCoordinate = tt)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== ot.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(tt) {
          null === tt && this._wheelYAction !== ot.MoveRelative || (this._wheelYAction = ot.MoveRelative, this._wheelYActionCoordinate = tt)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== ot.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(tt) {
          null === tt && this._wheelZAction !== ot.MoveRelative || (this._wheelZAction = ot.MoveRelative, this._wheelZActionCoordinate = tt)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== ot.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(tt) {
          null === tt && this._wheelXAction !== ot.RotateRelative || (this._wheelXAction = ot.RotateRelative, this._wheelXActionCoordinate = tt)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== ot.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(tt) {
          null === tt && this._wheelYAction !== ot.RotateRelative || (this._wheelYAction = ot.RotateRelative, this._wheelYActionCoordinate = tt)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== ot.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(tt) {
          null === tt && this._wheelZAction !== ot.RotateRelative || (this._wheelZAction = ot.RotateRelative, this._wheelZActionCoordinate = tt)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== ot.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(tt) {
          null === tt && this._wheelXAction !== ot.MoveScene || (this._wheelXAction = ot.MoveScene, this._wheelXActionCoordinate = tt)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== ot.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(tt) {
          null === tt && this._wheelYAction !== ot.MoveScene || (this._wheelYAction = ot.MoveScene, this._wheelYActionCoordinate = tt)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== ot.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(tt) {
          null === tt && this._wheelZAction !== ot.MoveScene || (this._wheelZAction = ot.MoveScene, this._wheelZActionCoordinate = tt)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== ot.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.Ett(0), this._rotateRelative.Ett(0), this._moveScene.Ett(0), this._updateCamera(), this.camera.Hx().useRightHandedSystem && (this._moveRelative.z *= -1);
          const tt = Kt.c.Zero();
          this.camera.getViewMatrix().invertToRef(tt);
          const jt = Kt.o.Zero();
          Kt.o.TransformNormalToRef(this._moveRelative, tt, jt), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(jt), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(tt, jt, bt) {
          if (0 === tt) return;
          if (null === jt || null === bt) return;
          let dt = null;
          switch (jt) {
            case ot.MoveRelative:
              dt = this._moveRelative;
              break;
            case ot.RotateRelative:
              dt = this._rotateRelative;
              break;
            case ot.MoveScene:
              dt = this._moveScene
          }
          switch (bt) {
            case 0:
              dt.set(tt, 0, 0);
              break;
            case 1:
              dt.set(0, tt, 0);
              break;
            case 2:
              dt.set(0, 0, tt)
          }
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(It[Symbol.metadata] ?? null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], (0, dt.i)(tt, null, jt, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXMoveRelative" in tt,
            set: (tt, jt) => {
              tt.wheelXMoveRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, bt, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYMoveRelative" in tt,
            set: (tt, jt) => {
              tt.wheelYMoveRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Wt, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZMoveRelative" in tt,
            set: (tt, jt) => {
              tt.wheelZMoveRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Dt, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXRotateRelative" in tt,
            set: (tt, jt) => {
              tt.wheelXRotateRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Qt, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYRotateRelative" in tt,
            set: (tt, jt) => {
              tt.wheelYRotateRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Ct, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZRotateRelative" in tt,
            set: (tt, jt) => {
              tt.wheelZRotateRelative = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Jt, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXMoveScene" in tt,
            set: (tt, jt) => {
              tt.wheelXMoveScene = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, Vt, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYMoveScene" in tt,
            set: (tt, jt) => {
              tt.wheelYMoveScene = jt
            }
          },
          metadata: Kt
        }, null, Tt), (0, dt.i)(tt, null, pt, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZMoveScene" in tt,
            set: (tt, jt) => {
              tt.wheelZMoveScene = jt
            }
          },
          metadata: Kt
        }, null, Tt), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt
    })();
    Dt.e.FreeCameraMouseWheelInput = rt;
    let it = (() => {
      var tt;
      let jt, bt, Wt = [],
        Dt = [],
        Qt = [],
        Jt = [];
      return tt = class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = tt, this.touchAngularSensibility = (0, dt.l)(this, Wt, 2e5), this.touchMoveSensibility = ((0, dt.l)(this, Dt), (0, dt.l)(this, Qt, 250)), this.singleFingerRotate = ((0, dt.l)(this, Jt), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = Ct.e.IsSafari()
        }
        attachControl(tt) {
          tt = Ct.e.BackCompatCameraNoPreventDefault(arguments);
          let jt = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = bt => {
              const dt = bt.event,
                qt = "mouse" === dt.pointerType || this._isSafari && "undefined" === typeof dt.pointerType;
              if (this.allowMouse || !qt)
                if (bt.type === pt.d.POINTERDOWN) {
                  if (tt || dt.preventDefault(), this._pointerPressed.push(dt.pointerId), 1 !== this._pointerPressed.length) return;
                  jt = {
                    x: dt.clientX,
                    y: dt.clientY
                  }
                } else if (bt.type === pt.d.POINTERUP) {
                tt || dt.preventDefault();
                const bt = this._pointerPressed.indexOf(dt.pointerId);
                if (-1 === bt) return;
                if (this._pointerPressed.splice(bt, 1), 0 != bt) return;
                jt = null, this._offsetX = null, this._offsetY = null
              } else if (bt.type === pt.d.POINTERMOVE) {
                if (tt || dt.preventDefault(), !jt) return;
                if (0 != this._pointerPressed.indexOf(dt.pointerId)) return;
                this._offsetX = dt.clientX - jt.x, this._offsetY = -(dt.clientY - jt.y)
              }
            }), this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._pointerInput, pt.d.POINTERDOWN | pt.d.POINTERUP | pt.d.POINTERMOVE), this._onLostFocus) {
            const tt = this.camera.HI().getInputElement();
            tt && tt.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const tt = this.camera.HI().getInputElement();
              tt && tt.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const tt = this.camera,
            jt = tt.movement.input,
            bt = jt.getEntry("touch", "rotate"),
            dt = jt.getEntry("touch", "translate"),
            qt = tt._calculateHandednessMultiplier(),
            Wt = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (bt) {
            const jt = bt.sensitivity ?? 1 / this.touchAngularSensibility;
            tt.cameraRotation.y = this._offsetX * qt * jt, Wt && (tt.cameraRotation.x = -this._offsetY * qt * jt)
          }
          if (!Wt && dt) {
            const jt = tt._computeLocalCameraSpeed(),
              bt = dt.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              qt = Kt.j.sI[0];
            qt.ljt(0, 0, jt * this._offsetY * bt), Kt.c.RotationYawPitchRollToRef(tt.rotation.y, tt.rotation.x, 0, tt._cameraRotationMatrix), Kt.o.TransformCoordinatesToRef(qt, tt._cameraRotationMatrix, qt), tt.cameraDirection.addInPlace(qt)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "touchAngularSensibility" in tt,
            get: tt => tt.touchAngularSensibility,
            set: (tt, jt) => {
              tt.touchAngularSensibility = jt
            }
          },
          metadata: Kt
        }, Wt, Dt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "touchMoveSensibility" in tt,
            get: tt => tt.touchMoveSensibility,
            set: (tt, jt) => {
              tt.touchMoveSensibility = jt
            }
          },
          metadata: Kt
        }, Qt, Jt), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt
    })();
    Dt.e.FreeCameraTouchInput = it;
    var Rt, zt, lt, Bt = bt(41707);
    class Yt extends Dt.i {
      constructor(tt) {
        super(tt), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Jt), this
      }
      addMouse() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new It(tt), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new rt, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new it), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Rt = Yt.prototype).addDeviceOrientation ?? (Rt.addDeviceOrientation = (0, Bt.j)("FreeCameraInputsManager", "addDeviceOrientation")), (zt = Yt.prototype).addVirtualJoystick ?? (zt.addVirtualJoystick = (0, Bt.j)("FreeCameraInputsManager", "addVirtualJoystick")), (lt = Yt.prototype).addGamepad ?? (lt.addGamepad = (0, Bt.j)("FreeCameraInputsManager", "addGamepad"));
    var Nt = bt(41720),
      vt = bt(38591);
    let Ot = (() => {
        var tt;
        let jt, bt, Dt, Qt, Jt = Wt.i,
          Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [],
          rt = [],
          it = [];
        return tt = class extends Jt {
          get angularSensibility() {
            const tt = this.inputs.attached.mouse;
            return tt ? tt.angularSensibility : 0
          }
          set angularSensibility(tt) {
            const jt = this.inputs.attached.mouse;
            jt && (jt.angularSensibility = tt)
          }
          get keysUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUp : []
          }
          set keysUp(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysUp = tt)
          }
          get keysUpward() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUpward : []
          }
          set keysUpward(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysUpward = tt)
          }
          get keysDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDown : []
          }
          set keysDown(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysDown = tt)
          }
          get keysDownward() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDownward : []
          }
          set keysDownward(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysDownward = tt)
          }
          get keysLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysLeft : []
          }
          set keysLeft(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysLeft = tt)
          }
          get keysRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRight : []
          }
          set keysRight(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRight = tt)
          }
          get keysRotateLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateLeft : []
          }
          set keysRotateLeft(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRotateLeft = tt)
          }
          get keysRotateRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateRight : []
          }
          set keysRotateRight(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRotateRight = tt)
          }
          get keysRotateUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateUp : []
          }
          set keysRotateUp(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRotateUp = tt)
          }
          get keysRotateDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateDown : []
          }
          set keysRotateDown(tt) {
            const jt = this.inputs.attached.keyboard;
            jt && (jt.keysRotateDown = tt)
          }
          constructor(tt, jt, bt) {
            var qt;
            super(tt, jt, bt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), qt = this, this.ellipsoid = (0, dt.l)(this, Vt, new Kt.o(.5, 1, .5)), this.ellipsoidOffset = ((0, dt.l)(this, pt), (0, dt.l)(this, It, new Kt.o(0, 0, 0))), this.checkCollisions = ((0, dt.l)(this, Tt), (0, dt.l)(this, nt, !1)), this.applyGravity = ((0, dt.l)(this, ot), (0, dt.l)(this, rt, !1)), this.inputs = (0, dt.l)(this, it), this._needMoveForGravity = !1, this._oldPosition = Kt.o.Zero(), this._diffPosition = Kt.o.Zero(), this._newPosition = Kt.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(tt, jt) {
              let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              qt._newPosition.Tm(jt), qt._newPosition.subtractToRef(qt._oldPosition, qt._diffPosition), qt._diffPosition.length() > Nt.e.CollisionsEpsilon && (qt.position.addToRef(qt._diffPosition, qt._deferredPositionUpdate), qt._deferOnly ? qt._deferredUpdated = !0 : qt.position.Tm(qt._deferredPositionUpdate), qt.SV && bt && qt.SV(bt))
            }, this.inputs = new Yt(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(tt, jt) {
            jt = Ct.e.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(jt)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Kt.o(0, 0, 0), this.cameraRotation = new Kt.n(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(tt) {
            this._collisionMask = isNaN(tt) ? -1 : tt
          }
          _collideWithWorld(tt) {
            let jt;
            jt = this.parent ? Kt.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, jt.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const bt = this.Hx().collisionCoordinator;
            this._collider || (this._collider = bt.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let dt = tt;
            this.applyGravity && (dt = tt.add(this.Hx().gravity)), bt.getNewPosition(this._oldPosition, dt, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Kt.o.Zero(), this._transformedDirection = Kt.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(tt) {
            this._needMoveForGravity = tt
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.Hx().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Jt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.I)()], bt = [(0, qt.I)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: tt => "ellipsoid" in tt,
              get: tt => tt.ellipsoid,
              set: (tt, jt) => {
                tt.ellipsoid = jt
              }
            },
            metadata: Kt
          }, Vt, pt), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "ellipsoidOffset" in tt,
              get: tt => tt.ellipsoidOffset,
              set: (tt, jt) => {
                tt.ellipsoidOffset = jt
              }
            },
            metadata: Kt
          }, It, Tt), (0, dt.i)(null, null, Dt, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: tt => "checkCollisions" in tt,
              get: tt => tt.checkCollisions,
              set: (tt, jt) => {
                tt.checkCollisions = jt
              }
            },
            metadata: Kt
          }, nt, ot), (0, dt.i)(null, null, Qt, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyGravity" in tt,
              get: tt => tt.applyGravity,
              set: (tt, jt) => {
                tt.applyGravity = jt
              }
            },
            metadata: Kt
          }, rt, it), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      St = !1;
    St || (St = !0, (0, vt.g)("BABYLON.FreeCamera", Ot))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);