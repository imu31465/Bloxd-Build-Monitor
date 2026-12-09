export const id = 332;
export const ids = [332];
export const modules = {
  45033: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ct
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(45036),
      Ut = ht(45069),
      Gt = ht(45017),
      et = ht(44928);
    let kt = (() => {
      var tt;
      let pt, ht, bt, Ut, kt, mt, Tt, Ot, rt, ft, Kt, it = [],
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        Mt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [];
      return tt = class {
        constructor() {
          this.keysUp = (0, Lt.l)(this, it, [38]), this.keysUpward = ((0, Lt.l)(this, qt), (0, Lt.l)(this, ot, [33])), this.keysDown = ((0, Lt.l)(this, It), (0, Lt.l)(this, Qt, [40])), this.keysDownward = ((0, Lt.l)(this, Yt), (0, Lt.l)(this, Bt, [34])), this.keysLeft = ((0, Lt.l)(this, Dt), (0, Lt.l)(this, Mt, [37])), this.keysRight = ((0, Lt.l)(this, Ct), (0, Lt.l)(this, jt, [39])), this.rotationSpeed = ((0, Lt.l)(this, lt), (0, Lt.l)(this, Xt, .5)), this.keysRotateLeft = ((0, Lt.l)(this, st), (0, Lt.l)(this, dt, [])), this.keysRotateRight = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, [])), this.keysRotateUp = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, [])), this.keysRotateDown = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, [])), this._keys = ((0, Lt.l)(this, vt), new Array)
        }
        attachControl(tt) {
          tt = et.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.bJ(), this._engine = this._scene.Vr(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((pt => {
            const ht = pt.event;
            if (!ht.metaKey)
              if (pt.type === Gt.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysUpward.indexOf(ht.keyCode) || -1 !== this.keysDownward.indexOf(ht.keyCode) || -1 !== this.keysRotateLeft.indexOf(ht.keyCode) || -1 !== this.keysRotateRight.indexOf(ht.keyCode) || -1 !== this.keysRotateUp.indexOf(ht.keyCode) || -1 !== this.keysRotateDown.indexOf(ht.keyCode)) {
                  -1 === this._keys.indexOf(ht.keyCode) && this._keys.push(ht.keyCode), tt || ht.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysUpward.indexOf(ht.keyCode) || -1 !== this.keysDownward.indexOf(ht.keyCode) || -1 !== this.keysRotateLeft.indexOf(ht.keyCode) || -1 !== this.keysRotateRight.indexOf(ht.keyCode) || -1 !== this.keysRotateUp.indexOf(ht.keyCode) || -1 !== this.keysRotateDown.indexOf(ht.keyCode)) {
              const pt = this._keys.indexOf(ht.keyCode);
              pt >= 0 && this._keys.splice(pt, 1), tt || ht.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const tt = this.camera,
              pt = tt.movement.input,
              ht = pt.getEntry("keyboard", "translate"),
              Lt = pt.getEntry("keyboard", "rotate"),
              Rt = Lt?.sensitivity ?? 1,
              bt = tt._localDirection.MLt(0, 0, 0);
            for (let At = 0; At < this._keys.length; At++) {
              const pt = this._keys[At]; - 1 !== this.keysLeft.indexOf(pt) ? bt.x -= 1 : -1 !== this.keysUp.indexOf(pt) ? bt.z += 1 : -1 !== this.keysRight.indexOf(pt) ? bt.x += 1 : -1 !== this.keysDown.indexOf(pt) ? bt.z -= 1 : -1 !== this.keysUpward.indexOf(pt) ? bt.y += 1 : -1 !== this.keysDownward.indexOf(pt) ? bt.y -= 1 : -1 !== this.keysRotateLeft.indexOf(pt) ? Lt && (tt.cameraRotation.y -= this._getLocalRotation() * Rt) : -1 !== this.keysRotateRight.indexOf(pt) ? Lt && (tt.cameraRotation.y += this._getLocalRotation() * Rt) : -1 !== this.keysRotateUp.indexOf(pt) ? Lt && (tt.cameraRotation.x -= this._getLocalRotation() * Rt) : -1 !== this.keysRotateDown.indexOf(pt) && Lt && (tt.cameraRotation.x += this._getLocalRotation() * Rt)
            }
            if (ht && (0 !== bt.x || 0 !== bt.y || 0 !== bt.z)) {
              const pt = tt._computeLocalCameraSpeed() * (ht.sensitivity ?? 1);
              bt.normalize().scaleInPlace(pt), tt.bJ().useRightHandedSystem && (bt.z *= -1), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), At.s.TransformNormalToRef(bt, tt._cameraTransformMatrix, tt._transformedDirection), tt.cameraDirection.addInPlace(tt._transformedDirection)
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
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUp" in tt,
            get: tt => tt.keysUp,
            set: (tt, pt) => {
              tt.keysUp = pt
            }
          },
          metadata: At
        }, it, qt), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysUpward" in tt,
            get: tt => tt.keysUpward,
            set: (tt, pt) => {
              tt.keysUpward = pt
            }
          },
          metadata: At
        }, ot, It), (0, Lt.h)(null, null, bt, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDown" in tt,
            get: tt => tt.keysDown,
            set: (tt, pt) => {
              tt.keysDown = pt
            }
          },
          metadata: At
        }, Qt, Yt), (0, Lt.h)(null, null, Ut, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysDownward" in tt,
            get: tt => tt.keysDownward,
            set: (tt, pt) => {
              tt.keysDownward = pt
            }
          },
          metadata: At
        }, Bt, Dt), (0, Lt.h)(null, null, kt, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysLeft" in tt,
            get: tt => tt.keysLeft,
            set: (tt, pt) => {
              tt.keysLeft = pt
            }
          },
          metadata: At
        }, Mt, Ct), (0, Lt.h)(null, null, mt, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRight" in tt,
            get: tt => tt.keysRight,
            set: (tt, pt) => {
              tt.keysRight = pt
            }
          },
          metadata: At
        }, jt, lt), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: tt => "rotationSpeed" in tt,
            get: tt => tt.rotationSpeed,
            set: (tt, pt) => {
              tt.rotationSpeed = pt
            }
          },
          metadata: At
        }, Xt, st), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateLeft" in tt,
            get: tt => tt.keysRotateLeft,
            set: (tt, pt) => {
              tt.keysRotateLeft = pt
            }
          },
          metadata: At
        }, dt, Wt), (0, Lt.h)(null, null, rt, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateRight" in tt,
            get: tt => tt.keysRotateRight,
            set: (tt, pt) => {
              tt.keysRotateRight = pt
            }
          },
          metadata: At
        }, ut, Pt), (0, Lt.h)(null, null, ft, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateUp" in tt,
            get: tt => tt.keysRotateUp,
            set: (tt, pt) => {
              tt.keysRotateUp = pt
            }
          },
          metadata: At
        }, gt, Ft), (0, Lt.h)(null, null, Kt, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: tt => "keysRotateDown" in tt,
            get: tt => tt.keysRotateDown,
            set: (tt, pt) => {
              tt.keysRotateDown = pt
            }
          },
          metadata: At
        }, nt, vt), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt
    })();
    Ut.e.FreeCameraKeyboardMoveInput = kt;
    var mt = ht(41258),
      Tt = ht(45013);
    let Ot = (() => {
      var tt;
      let pt, ht, At = [],
        bt = [],
        Ut = [],
        Gt = [];
      return tt = class {
        _applyPointerRotation(tt, pt) {
          this._pointerConditions.button = this._currentActiveButton;
          const ht = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!ht || "rotate" !== ht.interaction) return;
          const Lt = ht.wtt ?? ht.sensitivity ?? 1 / this.angularSensibility,
            Rt = ht.xtt ?? ht.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += tt * Lt, this.camera.cameraRotation.x += pt * Rt
        }
        constructor() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = tt, this.buttons = (0, Lt.l)(this, At, [0, 1, 2]), this.angularSensibility = ((0, Lt.l)(this, bt), (0, Lt.l)(this, Ut, 2e3)), this._pointerInput = (0, Lt.l)(this, Gt), this._previousPosition = null, this.onPointerMovedObservable = new mt.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(tt) {
          tt = et.j.BackCompatCameraNoPreventDefault(arguments);
          const pt = this.camera.Vr(),
            ht = pt.getInputElement();
          this._pointerInput || (this._pointerInput = Lt => {
            const Rt = Lt.event,
              At = "touch" === Rt.pointerType;
            if (!this.touchEnabled && At) return;
            if (Lt.type !== Tt.b.POINTERMOVE && -1 === this.buttons.indexOf(Rt.button)) return;
            const bt = Rt.target;
            if (Lt.type === Tt.b.POINTERDOWN) {
              if (At && -1 !== this._activePointerId || !At && -1 !== this._currentActiveButton) return;
              this._activePointerId = Rt.pointerId;
              try {
                bt?.setPointerCapture(Rt.pointerId)
              } catch (Ut) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Rt.button), this._previousPosition = {
                x: Rt.clientX,
                y: Rt.clientY
              }, tt || (Rt.preventDefault(), ht && ht.focus()), pt.isPointerLock && this._onMouseMove && this._onMouseMove(Lt.event)
            } else if (Lt.type === Tt.b.POINTERUP) {
              if (At && this._activePointerId !== Rt.pointerId || !At && this._currentActiveButton !== Rt.button) return;
              try {
                bt?.releasePointerCapture(Rt.pointerId)
              } catch (Ut) {}
              this._currentActiveButton = -1, this._previousPosition = null, tt || Rt.preventDefault(), this._activePointerId = -1
            } else if (Lt.type === Tt.b.POINTERMOVE && (this._activePointerId === Rt.pointerId || !At))
              if (pt.isPointerLock && this._onMouseMove) this._onMouseMove(Lt.event);
              else if (this._previousPosition) {
              const pt = this.camera._calculateHandednessMultiplier(),
                ht = (Rt.clientX - this._previousPosition.x) * pt,
                Lt = (Rt.clientY - this._previousPosition.y) * pt;
              this._allowCameraRotation && this._applyPointerRotation(ht, Lt), this.onPointerMovedObservable.notifyObservers({
                offsetX: ht,
                offsetY: Lt
              }), this._previousPosition = {
                x: Rt.clientX,
                y: Rt.clientY
              }, tt || Rt.preventDefault()
            }
          }), this._onMouseMove = ht => {
            if (!pt.isPointerLock) return;
            const Lt = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(ht.movementX * Lt, ht.movementY * Lt), this._previousPosition = null, tt || ht.preventDefault()
          }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._pointerInput, Tt.b.POINTERDOWN | Tt.b.POINTERUP | Tt.b.POINTERMOVE), ht && (this._contextMenuBind = tt => this.onContextMenu(tt), ht.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(tt) {
          tt.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const tt = this.camera.Vr().getInputElement();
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
        const et = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: tt => "buttons" in tt,
            get: tt => tt.buttons,
            set: (tt, pt) => {
              tt.buttons = pt
            }
          },
          metadata: et
        }, At, bt), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "angularSensibility" in tt,
            get: tt => tt.angularSensibility,
            set: (tt, pt) => {
              tt.angularSensibility = pt
            }
          },
          metadata: et
        }, Ut, Gt), et && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: et
        })
      })(), tt
    })();
    Ut.e.FreeCameraMouseInput = Ot;
    var rt = ht(45023);
    let ft = (() => {
      var tt;
      let pt, ht, At, bt = [],
        Ut = [],
        Gt = [],
        kt = [],
        Ot = [],
        ft = [];
      return tt = class {
        constructor() {
          this.wheelPrecisionX = (0, Lt.l)(this, bt, 3), this.wheelPrecisionY = ((0, Lt.l)(this, Ut), (0, Lt.l)(this, Gt, 3)), this.wheelPrecisionZ = ((0, Lt.l)(this, kt), (0, Lt.l)(this, Ot, 3)), this.onChangedObservable = ((0, Lt.l)(this, ft), new mt.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(tt) {
          tt = et.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = pt => {
            if (pt.type !== Tt.b.POINTERWHEEL) return;
            const ht = pt.event,
              Lt = ht.deltaMode === rt.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Lt * ht.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Lt * ht.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Lt * ht.deltaZ / this._normalize, ht.preventDefault && (tt || ht.preventDefault())
          }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._wheel, Tt.b.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const et = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionX" in tt,
            get: tt => tt.wheelPrecisionX,
            set: (tt, pt) => {
              tt.wheelPrecisionX = pt
            }
          },
          metadata: et
        }, bt, Ut), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionY" in tt,
            get: tt => tt.wheelPrecisionY,
            set: (tt, pt) => {
              tt.wheelPrecisionY = pt
            }
          },
          metadata: et
        }, Gt, kt), (0, Lt.h)(null, null, At, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelPrecisionZ" in tt,
            get: tt => tt.wheelPrecisionZ,
            set: (tt, pt) => {
              tt.wheelPrecisionZ = pt
            }
          },
          metadata: et
        }, Ot, ft), et && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: et
        })
      })(), tt
    })();
    var Kt;
    ! function(tt) {
      tt[tt.MoveRelative = 0] = "MoveRelative", tt[tt.RotateRelative = 1] = "RotateRelative", tt[tt.MoveScene = 2] = "MoveScene"
    }(Kt || (Kt = {}));
    let it = (() => {
      var tt;
      let pt, ht, bt, Ut, Gt, et, kt, mt, Tt, Ot = ft,
        rt = [];
      return tt = class extends Ot {
        constructor() {
          super(...arguments), this.camera = (0, Lt.l)(this, rt), this._moveRelative = At.s.Zero(), this._rotateRelative = At.s.Zero(), this._moveScene = At.s.Zero(), this._wheelXAction = Kt.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Kt.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(tt) {
          null === tt && this._wheelXAction !== Kt.MoveRelative || (this._wheelXAction = Kt.MoveRelative, this._wheelXActionCoordinate = tt)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Kt.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(tt) {
          null === tt && this._wheelYAction !== Kt.MoveRelative || (this._wheelYAction = Kt.MoveRelative, this._wheelYActionCoordinate = tt)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Kt.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(tt) {
          null === tt && this._wheelZAction !== Kt.MoveRelative || (this._wheelZAction = Kt.MoveRelative, this._wheelZActionCoordinate = tt)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Kt.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(tt) {
          null === tt && this._wheelXAction !== Kt.RotateRelative || (this._wheelXAction = Kt.RotateRelative, this._wheelXActionCoordinate = tt)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Kt.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(tt) {
          null === tt && this._wheelYAction !== Kt.RotateRelative || (this._wheelYAction = Kt.RotateRelative, this._wheelYActionCoordinate = tt)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Kt.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(tt) {
          null === tt && this._wheelZAction !== Kt.RotateRelative || (this._wheelZAction = Kt.RotateRelative, this._wheelZActionCoordinate = tt)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Kt.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(tt) {
          null === tt && this._wheelXAction !== Kt.MoveScene || (this._wheelXAction = Kt.MoveScene, this._wheelXActionCoordinate = tt)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Kt.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(tt) {
          null === tt && this._wheelYAction !== Kt.MoveScene || (this._wheelYAction = Kt.MoveScene, this._wheelYActionCoordinate = tt)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Kt.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(tt) {
          null === tt && this._wheelZAction !== Kt.MoveScene || (this._wheelZAction = Kt.MoveScene, this._wheelZActionCoordinate = tt)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Kt.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.Eht(0), this._rotateRelative.Eht(0), this._moveScene.Eht(0), this._updateCamera(), this.camera.bJ().useRightHandedSystem && (this._moveRelative.z *= -1);
          const tt = At.c.Zero();
          this.camera.getViewMatrix().invertToRef(tt);
          const pt = At.s.Zero();
          At.s.TransformNormalToRef(this._moveRelative, tt, pt), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(pt), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(tt, pt, ht) {
          if (0 === tt) return;
          if (null === pt || null === ht) return;
          let Lt = null;
          switch (pt) {
            case Kt.MoveRelative:
              Lt = this._moveRelative;
              break;
            case Kt.RotateRelative:
              Lt = this._rotateRelative;
              break;
            case Kt.MoveScene:
              Lt = this._moveScene
          }
          switch (ht) {
            case 0:
              Lt.set(tt, 0, 0);
              break;
            case 1:
              Lt.set(0, tt, 0);
              break;
            case 2:
              Lt.set(0, 0, tt)
          }
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ot[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], (0, Lt.h)(tt, null, pt, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXMoveRelative" in tt,
            set: (tt, pt) => {
              tt.wheelXMoveRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, ht, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYMoveRelative" in tt,
            set: (tt, pt) => {
              tt.wheelYMoveRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, bt, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZMoveRelative" in tt,
            set: (tt, pt) => {
              tt.wheelZMoveRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, Ut, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXRotateRelative" in tt,
            set: (tt, pt) => {
              tt.wheelXRotateRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, Gt, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYRotateRelative" in tt,
            set: (tt, pt) => {
              tt.wheelYRotateRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, et, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZRotateRelative" in tt,
            set: (tt, pt) => {
              tt.wheelZRotateRelative = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, kt, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelXMoveScene" in tt,
            set: (tt, pt) => {
              tt.wheelXMoveScene = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, mt, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelYMoveScene" in tt,
            set: (tt, pt) => {
              tt.wheelYMoveScene = pt
            }
          },
          metadata: At
        }, null, rt), (0, Lt.h)(tt, null, Tt, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: tt => "wheelZMoveScene" in tt,
            set: (tt, pt) => {
              tt.wheelZMoveScene = pt
            }
          },
          metadata: At
        }, null, rt), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt
    })();
    Ut.e.FreeCameraMouseWheelInput = it;
    let qt = (() => {
      var tt;
      let pt, ht, bt = [],
        Ut = [],
        Gt = [],
        kt = [];
      return tt = class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = tt, this.touchAngularSensibility = (0, Lt.l)(this, bt, 2e5), this.touchMoveSensibility = ((0, Lt.l)(this, Ut), (0, Lt.l)(this, Gt, 250)), this.singleFingerRotate = ((0, Lt.l)(this, kt), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = et.j.IsSafari()
        }
        attachControl(tt) {
          tt = et.j.BackCompatCameraNoPreventDefault(arguments);
          let pt = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = ht => {
              const Lt = ht.event,
                Rt = "mouse" === Lt.pointerType || this._isSafari && "undefined" === typeof Lt.pointerType;
              if (this.allowMouse || !Rt)
                if (ht.type === Tt.b.POINTERDOWN) {
                  if (tt || Lt.preventDefault(), this._pointerPressed.push(Lt.pointerId), 1 !== this._pointerPressed.length) return;
                  pt = {
                    x: Lt.clientX,
                    y: Lt.clientY
                  }
                } else if (ht.type === Tt.b.POINTERUP) {
                tt || Lt.preventDefault();
                const ht = this._pointerPressed.indexOf(Lt.pointerId);
                if (-1 === ht) return;
                if (this._pointerPressed.splice(ht, 1), 0 != ht) return;
                pt = null, this._offsetX = null, this._offsetY = null
              } else if (ht.type === Tt.b.POINTERMOVE) {
                if (tt || Lt.preventDefault(), !pt) return;
                if (0 != this._pointerPressed.indexOf(Lt.pointerId)) return;
                this._offsetX = Lt.clientX - pt.x, this._offsetY = -(Lt.clientY - pt.y)
              }
            }), this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._pointerInput, Tt.b.POINTERDOWN | Tt.b.POINTERUP | Tt.b.POINTERMOVE), this._onLostFocus) {
            const tt = this.camera.Vr().getInputElement();
            tt && tt.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const tt = this.camera.Vr().getInputElement();
              tt && tt.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const tt = this.camera,
            pt = tt.movement.input,
            ht = pt.getEntry("touch", "rotate"),
            Lt = pt.getEntry("touch", "translate"),
            Rt = tt._calculateHandednessMultiplier(),
            bt = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (ht) {
            const pt = ht.sensitivity ?? 1 / this.touchAngularSensibility;
            tt.cameraRotation.y = this._offsetX * Rt * pt, bt && (tt.cameraRotation.x = -this._offsetY * Rt * pt)
          }
          if (!bt && Lt) {
            const pt = tt._computeLocalCameraSpeed(),
              ht = Lt.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Rt = At.n.ar[0];
            Rt.MLt(0, 0, pt * this._offsetY * ht), At.c.RotationYawPitchRollToRef(tt.rotation.y, tt.rotation.x, 0, tt._cameraRotationMatrix), At.s.TransformCoordinatesToRef(Rt, tt._cameraRotationMatrix, Rt), tt.cameraDirection.addInPlace(Rt)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "touchAngularSensibility" in tt,
            get: tt => tt.touchAngularSensibility,
            set: (tt, pt) => {
              tt.touchAngularSensibility = pt
            }
          },
          metadata: At
        }, bt, Ut), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: tt => "touchMoveSensibility" in tt,
            get: tt => tt.touchMoveSensibility,
            set: (tt, pt) => {
              tt.touchMoveSensibility = pt
            }
          },
          metadata: At
        }, Gt, kt), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt
    })();
    Ut.e.FreeCameraTouchInput = qt;
    var ot, It, Qt, Yt = ht(44716);
    class Bt extends Ut.g {
      constructor(tt) {
        super(tt), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new kt), this
      }
      addMouse() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Ot(tt), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new it, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new qt), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(ot = Bt.prototype).addDeviceOrientation ?? (ot.addDeviceOrientation = (0, Yt.j)("FreeCameraInputsManager", "addDeviceOrientation")), (It = Bt.prototype).addVirtualJoystick ?? (It.addVirtualJoystick = (0, Yt.j)("FreeCameraInputsManager", "addVirtualJoystick")), (Qt = Bt.prototype).addGamepad ?? (Qt.addGamepad = (0, Yt.j)("FreeCameraInputsManager", "addGamepad"));
    var Dt = ht(44738),
      Mt = ht(41278);
    let Ct = (() => {
        var tt;
        let pt, ht, Ut, Gt, kt = bt.i,
          mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [],
          it = [],
          qt = [];
        return tt = class extends kt {
          get angularSensibility() {
            const tt = this.inputs.attached.mouse;
            return tt ? tt.angularSensibility : 0
          }
          set angularSensibility(tt) {
            const pt = this.inputs.attached.mouse;
            pt && (pt.angularSensibility = tt)
          }
          get keysUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUp : []
          }
          set keysUp(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysUp = tt)
          }
          get keysUpward() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysUpward : []
          }
          set keysUpward(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysUpward = tt)
          }
          get keysDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDown : []
          }
          set keysDown(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysDown = tt)
          }
          get keysDownward() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysDownward : []
          }
          set keysDownward(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysDownward = tt)
          }
          get keysLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysLeft : []
          }
          set keysLeft(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysLeft = tt)
          }
          get keysRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRight : []
          }
          set keysRight(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRight = tt)
          }
          get keysRotateLeft() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateLeft : []
          }
          set keysRotateLeft(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRotateLeft = tt)
          }
          get keysRotateRight() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateRight : []
          }
          set keysRotateRight(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRotateRight = tt)
          }
          get keysRotateUp() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateUp : []
          }
          set keysRotateUp(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRotateUp = tt)
          }
          get keysRotateDown() {
            const tt = this.inputs.attached.keyboard;
            return tt ? tt.keysRotateDown : []
          }
          set keysRotateDown(tt) {
            const pt = this.inputs.attached.keyboard;
            pt && (pt.keysRotateDown = tt)
          }
          constructor(tt, pt, ht) {
            var Rt;
            super(tt, pt, ht, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Rt = this, this.ellipsoid = (0, Lt.l)(this, mt, new At.s(.5, 1, .5)), this.ellipsoidOffset = ((0, Lt.l)(this, Tt), (0, Lt.l)(this, Ot, new At.s(0, 0, 0))), this.checkCollisions = ((0, Lt.l)(this, rt), (0, Lt.l)(this, ft, !1)), this.applyGravity = ((0, Lt.l)(this, Kt), (0, Lt.l)(this, it, !1)), this.inputs = (0, Lt.l)(this, qt), this._needMoveForGravity = !1, this._oldPosition = At.s.Zero(), this._diffPosition = At.s.Zero(), this._newPosition = At.s.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(tt, pt) {
              let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Rt._newPosition.Jw(pt), Rt._newPosition.subtractToRef(Rt._oldPosition, Rt._diffPosition), Rt._diffPosition.length() > Dt.b.CollisionsEpsilon && (Rt.position.addToRef(Rt._diffPosition, Rt._deferredPositionUpdate), Rt._deferOnly ? Rt._deferredUpdated = !0 : Rt.position.Jw(Rt._deferredPositionUpdate), Rt.NT && ht && Rt.NT(ht))
            }, this.inputs = new Bt(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(tt, pt) {
            pt = et.j.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(pt)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new At.s(0, 0, 0), this.cameraRotation = new At.p(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(tt) {
            this._collisionMask = isNaN(tt) ? -1 : tt
          }
          _collideWithWorld(tt) {
            let pt;
            pt = this.parent ? At.s.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, pt.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const ht = this.bJ().collisionCoordinator;
            this._collider || (this._collider = ht.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Lt = tt;
            this.applyGravity && (Lt = tt.add(this.bJ().gravity)), ht.getNewPosition(this._oldPosition, Lt, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = At.s.Zero(), this._transformedDirection = At.s.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.bJ().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(kt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.H)()], ht = [(0, Rt.H)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: tt => "ellipsoid" in tt,
              get: tt => tt.ellipsoid,
              set: (tt, pt) => {
                tt.ellipsoid = pt
              }
            },
            metadata: At
          }, mt, Tt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: tt => "ellipsoidOffset" in tt,
              get: tt => tt.ellipsoidOffset,
              set: (tt, pt) => {
                tt.ellipsoidOffset = pt
              }
            },
            metadata: At
          }, Ot, rt), (0, Lt.h)(null, null, Ut, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: tt => "checkCollisions" in tt,
              get: tt => tt.checkCollisions,
              set: (tt, pt) => {
                tt.checkCollisions = pt
              }
            },
            metadata: At
          }, ft, Kt), (0, Lt.h)(null, null, Gt, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyGravity" in tt,
              get: tt => tt.applyGravity,
              set: (tt, pt) => {
                tt.applyGravity = pt
              }
            },
            metadata: At
          }, it, qt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      jt = !1;
    jt || (jt = !0, (0, Mt.e)("BABYLON.FreeCamera", Ct))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);