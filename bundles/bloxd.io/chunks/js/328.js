export const id = 328;
export const ids = [328];
export const modules = {
  44628: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ge
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(44632),
      ne = je(44665),
      Ye = je(44603),
      re = je(44522);
    let oe = (() => {
      var ee;
      let Qe, je, Re, ne, oe, Ke, ie, Ae, we, fe, Ne, Pe = [],
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        Fe = [],
        ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [];
      return ee = class {
        constructor() {
          this.keysUp = (0, le.k)(this, Pe, [38]), this.keysUpward = ((0, le.k)(this, me), (0, le.k)(this, pe, [33])), this.keysDown = ((0, le.k)(this, ce), (0, le.k)(this, ve, [40])), this.keysDownward = ((0, le.k)(this, Se), (0, le.k)(this, he, [34])), this.keysLeft = ((0, le.k)(this, Ge), (0, le.k)(this, Fe, [37])), this.keysRight = ((0, le.k)(this, ge), (0, le.k)(this, te, [39])), this.rotationSpeed = ((0, le.k)(this, Be), (0, le.k)(this, ze, .5)), this.keysRotateLeft = ((0, le.k)(this, Le), (0, le.k)(this, Te, [])), this.keysRotateRight = ((0, le.k)(this, Ue), (0, le.k)(this, qe, [])), this.keysRotateUp = ((0, le.k)(this, Je), (0, le.k)(this, We, [])), this.keysRotateDown = ((0, le.k)(this, Ce), (0, le.k)(this, ye, [])), this._keys = ((0, le.k)(this, Ie), new Array)
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.yE(), this._engine = this._scene.Dw(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qe => {
            const je = Qe.event;
            if (!je.metaKey)
              if (Qe.type === Ye.e.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysUpward.indexOf(je.keyCode) || -1 !== this.keysDownward.indexOf(je.keyCode) || -1 !== this.keysRotateLeft.indexOf(je.keyCode) || -1 !== this.keysRotateRight.indexOf(je.keyCode) || -1 !== this.keysRotateUp.indexOf(je.keyCode) || -1 !== this.keysRotateDown.indexOf(je.keyCode)) {
                  -1 === this._keys.indexOf(je.keyCode) && this._keys.push(je.keyCode), ee || je.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysUpward.indexOf(je.keyCode) || -1 !== this.keysDownward.indexOf(je.keyCode) || -1 !== this.keysRotateLeft.indexOf(je.keyCode) || -1 !== this.keysRotateRight.indexOf(je.keyCode) || -1 !== this.keysRotateUp.indexOf(je.keyCode) || -1 !== this.keysRotateDown.indexOf(je.keyCode)) {
              const Qe = this._keys.indexOf(je.keyCode);
              Qe >= 0 && this._keys.splice(Qe, 1), ee || je.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Qe = ee.movement.input,
              je = Qe.getEntry("keyboard", "translate"),
              le = Qe.getEntry("keyboard", "rotate"),
              Me = le?.sensitivity ?? 1,
              Re = ee._localDirection.fle(0, 0, 0);
            for (let ae = 0; ae < this._keys.length; ae++) {
              const Qe = this._keys[ae]; - 1 !== this.keysLeft.indexOf(Qe) ? Re.x -= 1 : -1 !== this.keysUp.indexOf(Qe) ? Re.z += 1 : -1 !== this.keysRight.indexOf(Qe) ? Re.x += 1 : -1 !== this.keysDown.indexOf(Qe) ? Re.z -= 1 : -1 !== this.keysUpward.indexOf(Qe) ? Re.y += 1 : -1 !== this.keysDownward.indexOf(Qe) ? Re.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Qe) ? le && (ee.cameraRotation.y -= this._getLocalRotation() * Me) : -1 !== this.keysRotateRight.indexOf(Qe) ? le && (ee.cameraRotation.y += this._getLocalRotation() * Me) : -1 !== this.keysRotateUp.indexOf(Qe) ? le && (ee.cameraRotation.x -= this._getLocalRotation() * Me) : -1 !== this.keysRotateDown.indexOf(Qe) && le && (ee.cameraRotation.x += this._getLocalRotation() * Me)
            }
            if (je && (0 !== Re.x || 0 !== Re.y || 0 !== Re.z)) {
              const Qe = ee._computeLocalCameraSpeed() * (je.sensitivity ?? 1);
              Re.normalize().scaleInPlace(Qe), ee.yE().useRightHandedSystem && (Re.z *= -1), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), ae.q.TransformNormalToRef(Re, ee._cameraTransformMatrix, ee._transformedDirection), ee.cameraDirection.addInPlace(ee._transformedDirection)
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
          const ee = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ee
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], Ne = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Qe) => {
              ee.keysUp = Qe
            }
          },
          metadata: ae
        }, Pe, me), (0, le.h)(null, null, je, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUpward" in ee,
            get: ee => ee.keysUpward,
            set: (ee, Qe) => {
              ee.keysUpward = Qe
            }
          },
          metadata: ae
        }, pe, ce), (0, le.h)(null, null, Re, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Qe) => {
              ee.keysDown = Qe
            }
          },
          metadata: ae
        }, ve, Se), (0, le.h)(null, null, ne, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDownward" in ee,
            get: ee => ee.keysDownward,
            set: (ee, Qe) => {
              ee.keysDownward = Qe
            }
          },
          metadata: ae
        }, he, Ge), (0, le.h)(null, null, oe, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Qe) => {
              ee.keysLeft = Qe
            }
          },
          metadata: ae
        }, Fe, ge), (0, le.h)(null, null, Ke, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Qe) => {
              ee.keysRight = Qe
            }
          },
          metadata: ae
        }, te, Be), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "rotationSpeed" in ee,
            get: ee => ee.rotationSpeed,
            set: (ee, Qe) => {
              ee.rotationSpeed = Qe
            }
          },
          metadata: ae
        }, ze, Le), (0, le.h)(null, null, Ae, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateLeft" in ee,
            get: ee => ee.keysRotateLeft,
            set: (ee, Qe) => {
              ee.keysRotateLeft = Qe
            }
          },
          metadata: ae
        }, Te, Ue), (0, le.h)(null, null, we, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateRight" in ee,
            get: ee => ee.keysRotateRight,
            set: (ee, Qe) => {
              ee.keysRotateRight = Qe
            }
          },
          metadata: ae
        }, qe, Je), (0, le.h)(null, null, fe, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateUp" in ee,
            get: ee => ee.keysRotateUp,
            set: (ee, Qe) => {
              ee.keysRotateUp = Qe
            }
          },
          metadata: ae
        }, We, Ce), (0, le.h)(null, null, Ne, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateDown" in ee,
            get: ee => ee.keysRotateDown,
            set: (ee, Qe) => {
              ee.keysRotateDown = Qe
            }
          },
          metadata: ae
        }, ye, Ie), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee
    })();
    ne.b.FreeCameraKeyboardMoveInput = oe;
    var Ke = je(40942),
      ie = je(44594);
    let Ae = (() => {
      var ee;
      let Qe, je, ae = [],
        Re = [],
        ne = [],
        Ye = [];
      return ee = class {
        _applyPointerRotation(ee, Qe) {
          this._pointerConditions.button = this._currentActiveButton;
          const je = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!je || "rotate" !== je.interaction) return;
          const le = je.Uee ?? je.sensitivity ?? 1 / this.angularSensibility,
            Me = je.qee ?? je.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ee * le, this.camera.cameraRotation.x += Qe * Me
        }
        constructor() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ee, this.buttons = (0, le.k)(this, ae, [0, 1, 2]), this.angularSensibility = ((0, le.k)(this, Re), (0, le.k)(this, ne, 2e3)), this._pointerInput = (0, le.k)(this, Ye), this._previousPosition = null, this.onPointerMovedObservable = new Ke.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments);
          const Qe = this.camera.Dw(),
            je = Qe.getInputElement();
          this._pointerInput || (this._pointerInput = le => {
            const Me = le.event,
              ae = "touch" === Me.pointerType;
            if (!this.touchEnabled && ae) return;
            if (le.type !== ie.c.POINTERMOVE && -1 === this.buttons.indexOf(Me.button)) return;
            const Re = Me.target;
            if (le.type === ie.c.POINTERDOWN) {
              if (ae && -1 !== this._activePointerId || !ae && -1 !== this._currentActiveButton) return;
              this._activePointerId = Me.pointerId;
              try {
                Re?.setPointerCapture(Me.pointerId)
              } catch (ne) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Me.button), this._previousPosition = {
                x: Me.clientX,
                y: Me.clientY
              }, ee || (Me.preventDefault(), je && je.focus()), Qe.isPointerLock && this._onMouseMove && this._onMouseMove(le.event)
            } else if (le.type === ie.c.POINTERUP) {
              if (ae && this._activePointerId !== Me.pointerId || !ae && this._currentActiveButton !== Me.button) return;
              try {
                Re?.releasePointerCapture(Me.pointerId)
              } catch (ne) {}
              this._currentActiveButton = -1, this._previousPosition = null, ee || Me.preventDefault(), this._activePointerId = -1
            } else if (le.type === ie.c.POINTERMOVE && (this._activePointerId === Me.pointerId || !ae))
              if (Qe.isPointerLock && this._onMouseMove) this._onMouseMove(le.event);
              else if (this._previousPosition) {
              const Qe = this.camera._calculateHandednessMultiplier(),
                je = (Me.clientX - this._previousPosition.x) * Qe,
                le = (Me.clientY - this._previousPosition.y) * Qe;
              this._allowCameraRotation && this._applyPointerRotation(je, le), this.onPointerMovedObservable.notifyObservers({
                offsetX: je,
                offsetY: le
              }), this._previousPosition = {
                x: Me.clientX,
                y: Me.clientY
              }, ee || Me.preventDefault()
            }
          }), this._onMouseMove = je => {
            if (!Qe.isPointerLock) return;
            const le = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(je.movementX * le, je.movementY * le), this._previousPosition = null, ee || je.preventDefault()
          }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._pointerInput, ie.c.POINTERDOWN | ie.c.POINTERUP | ie.c.POINTERMOVE), je && (this._contextMenuBind = ee => this.onContextMenu(ee), je.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ee) {
          ee.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ee = this.camera.Dw().getInputElement();
              ee && ee.removeEventListener("contextmenu", this._contextMenuBind)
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
        const re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ee => "buttons" in ee,
            get: ee => ee.buttons,
            set: (ee, Qe) => {
              ee.buttons = Qe
            }
          },
          metadata: re
        }, ae, Re), (0, le.h)(null, null, je, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSensibility" in ee,
            get: ee => ee.angularSensibility,
            set: (ee, Qe) => {
              ee.angularSensibility = Qe
            }
          },
          metadata: re
        }, ne, Ye), re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: re
        })
      })(), ee
    })();
    ne.b.FreeCameraMouseInput = Ae;
    var we = je(44610);
    let fe = (() => {
      var ee;
      let Qe, je, ae, Re = [],
        ne = [],
        Ye = [],
        oe = [],
        Ae = [],
        fe = [];
      return ee = class {
        constructor() {
          this.wheelPrecisionX = (0, le.k)(this, Re, 3), this.wheelPrecisionY = ((0, le.k)(this, ne), (0, le.k)(this, Ye, 3)), this.wheelPrecisionZ = ((0, le.k)(this, oe), (0, le.k)(this, Ae, 3)), this.onChangedObservable = ((0, le.k)(this, fe), new Ke.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Qe => {
            if (Qe.type !== ie.c.POINTERWHEEL) return;
            const je = Qe.event,
              le = je.deltaMode === we.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * le * je.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * le * je.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * le * je.deltaZ / this._normalize, je.preventDefault && (ee || je.preventDefault())
          }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._wheel, ie.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionX" in ee,
            get: ee => ee.wheelPrecisionX,
            set: (ee, Qe) => {
              ee.wheelPrecisionX = Qe
            }
          },
          metadata: re
        }, Re, ne), (0, le.h)(null, null, je, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionY" in ee,
            get: ee => ee.wheelPrecisionY,
            set: (ee, Qe) => {
              ee.wheelPrecisionY = Qe
            }
          },
          metadata: re
        }, Ye, oe), (0, le.h)(null, null, ae, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionZ" in ee,
            get: ee => ee.wheelPrecisionZ,
            set: (ee, Qe) => {
              ee.wheelPrecisionZ = Qe
            }
          },
          metadata: re
        }, Ae, fe), re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: re
        })
      })(), ee
    })();
    var Ne;
    ! function(ee) {
      ee[ee.MoveRelative = 0] = "MoveRelative", ee[ee.RotateRelative = 1] = "RotateRelative", ee[ee.MoveScene = 2] = "MoveScene"
    }(Ne || (Ne = {}));
    let Pe = (() => {
      var ee;
      let Qe, je, Re, ne, Ye, re, oe, Ke, ie, Ae = fe,
        we = [];
      return ee = class extends Ae {
        constructor() {
          super(...arguments), this.camera = (0, le.k)(this, we), this._moveRelative = ae.q.Zero(), this._rotateRelative = ae.q.Zero(), this._moveScene = ae.q.Zero(), this._wheelXAction = Ne.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ne.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ee) {
          null === ee && this._wheelXAction !== Ne.MoveRelative || (this._wheelXAction = Ne.MoveRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Ne.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ee) {
          null === ee && this._wheelYAction !== Ne.MoveRelative || (this._wheelYAction = Ne.MoveRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Ne.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ee) {
          null === ee && this._wheelZAction !== Ne.MoveRelative || (this._wheelZAction = Ne.MoveRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Ne.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ee) {
          null === ee && this._wheelXAction !== Ne.RotateRelative || (this._wheelXAction = Ne.RotateRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Ne.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ee) {
          null === ee && this._wheelYAction !== Ne.RotateRelative || (this._wheelYAction = Ne.RotateRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Ne.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ee) {
          null === ee && this._wheelZAction !== Ne.RotateRelative || (this._wheelZAction = Ne.RotateRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Ne.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ee) {
          null === ee && this._wheelXAction !== Ne.MoveScene || (this._wheelXAction = Ne.MoveScene, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Ne.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ee) {
          null === ee && this._wheelYAction !== Ne.MoveScene || (this._wheelYAction = Ne.MoveScene, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Ne.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ee) {
          null === ee && this._wheelZAction !== Ne.MoveScene || (this._wheelZAction = Ne.MoveScene, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Ne.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.yje(0), this._rotateRelative.yje(0), this._moveScene.yje(0), this._updateCamera(), this.camera.yE().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ee = ae.b.Zero();
          this.camera.getViewMatrix().invertToRef(ee);
          const Qe = ae.q.Zero();
          ae.q.TransformNormalToRef(this._moveRelative, ee, Qe), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Qe), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ee, Qe, je) {
          if (0 === ee) return;
          if (null === Qe || null === je) return;
          let le = null;
          switch (Qe) {
            case Ne.MoveRelative:
              le = this._moveRelative;
              break;
            case Ne.RotateRelative:
              le = this._rotateRelative;
              break;
            case Ne.MoveScene:
              le = this._moveScene
          }
          switch (je) {
            case 0:
              le.set(ee, 0, 0);
              break;
            case 1:
              le.set(0, ee, 0);
              break;
            case 2:
              le.set(0, 0, ee)
          }
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ae[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], (0, le.h)(ee, null, Qe, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelXMoveRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, je, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelYMoveRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, Re, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelZMoveRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, ne, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXRotateRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelXRotateRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, Ye, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYRotateRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelYRotateRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, re, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZRotateRelative" in ee,
            set: (ee, Qe) => {
              ee.wheelZRotateRelative = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, oe, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveScene" in ee,
            set: (ee, Qe) => {
              ee.wheelXMoveScene = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, Ke, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveScene" in ee,
            set: (ee, Qe) => {
              ee.wheelYMoveScene = Qe
            }
          },
          metadata: ae
        }, null, we), (0, le.h)(ee, null, ie, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveScene" in ee,
            set: (ee, Qe) => {
              ee.wheelZMoveScene = Qe
            }
          },
          metadata: ae
        }, null, we), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee
    })();
    ne.b.FreeCameraMouseWheelInput = Pe;
    let me = (() => {
      var ee;
      let Qe, je, Re = [],
        ne = [],
        Ye = [],
        oe = [];
      return ee = class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ee, this.touchAngularSensibility = (0, le.k)(this, Re, 2e5), this.touchMoveSensibility = ((0, le.k)(this, ne), (0, le.k)(this, Ye, 250)), this.singleFingerRotate = ((0, le.k)(this, oe), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = re.f.IsSafari()
        }
        attachControl(ee) {
          ee = re.f.BackCompatCameraNoPreventDefault(arguments);
          let Qe = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = je => {
              const le = je.event,
                Me = "mouse" === le.pointerType || this._isSafari && "undefined" === typeof le.pointerType;
              if (this.allowMouse || !Me)
                if (je.type === ie.c.POINTERDOWN) {
                  if (ee || le.preventDefault(), this._pointerPressed.push(le.pointerId), 1 !== this._pointerPressed.length) return;
                  Qe = {
                    x: le.clientX,
                    y: le.clientY
                  }
                } else if (je.type === ie.c.POINTERUP) {
                ee || le.preventDefault();
                const je = this._pointerPressed.indexOf(le.pointerId);
                if (-1 === je) return;
                if (this._pointerPressed.splice(je, 1), 0 != je) return;
                Qe = null, this._offsetX = null, this._offsetY = null
              } else if (je.type === ie.c.POINTERMOVE) {
                if (ee || le.preventDefault(), !Qe) return;
                if (0 != this._pointerPressed.indexOf(le.pointerId)) return;
                this._offsetX = le.clientX - Qe.x, this._offsetY = -(le.clientY - Qe.y)
              }
            }), this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._pointerInput, ie.c.POINTERDOWN | ie.c.POINTERUP | ie.c.POINTERMOVE), this._onLostFocus) {
            const ee = this.camera.Dw().getInputElement();
            ee && ee.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ee = this.camera.Dw().getInputElement();
              ee && ee.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ee = this.camera,
            Qe = ee.movement.input,
            je = Qe.getEntry("touch", "rotate"),
            le = Qe.getEntry("touch", "translate"),
            Me = ee._calculateHandednessMultiplier(),
            Re = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (je) {
            const Qe = je.sensitivity ?? 1 / this.touchAngularSensibility;
            ee.cameraRotation.y = this._offsetX * Me * Qe, Re && (ee.cameraRotation.x = -this._offsetY * Me * Qe)
          }
          if (!Re && le) {
            const Qe = ee._computeLocalCameraSpeed(),
              je = le.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Me = ae.m.Qf[0];
            Me.fle(0, 0, Qe * this._offsetY * je), ae.b.RotationYawPitchRollToRef(ee.rotation.y, ee.rotation.x, 0, ee._cameraRotationMatrix), ae.q.TransformCoordinatesToRef(Me, ee._cameraRotationMatrix, Me), ee.cameraDirection.addInPlace(Me)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchAngularSensibility" in ee,
            get: ee => ee.touchAngularSensibility,
            set: (ee, Qe) => {
              ee.touchAngularSensibility = Qe
            }
          },
          metadata: ae
        }, Re, ne), (0, le.h)(null, null, je, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchMoveSensibility" in ee,
            get: ee => ee.touchMoveSensibility,
            set: (ee, Qe) => {
              ee.touchMoveSensibility = Qe
            }
          },
          metadata: ae
        }, Ye, oe), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee
    })();
    ne.b.FreeCameraTouchInput = me;
    var pe, ce, ve, Se = je(44307);
    class he extends ne.e {
      constructor(ee) {
        super(ee), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new oe), this
      }
      addMouse() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Ae(ee), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Pe, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new me), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(pe = he.prototype).addDeviceOrientation ?? (pe.addDeviceOrientation = (0, Se.k)("FreeCameraInputsManager", "addDeviceOrientation")), (ce = he.prototype).addVirtualJoystick ?? (ce.addVirtualJoystick = (0, Se.k)("FreeCameraInputsManager", "addVirtualJoystick")), (ve = he.prototype).addGamepad ?? (ve.addGamepad = (0, Se.k)("FreeCameraInputsManager", "addGamepad"));
    var Ge = je(44325),
      Fe = je(40959);
    let ge = (() => {
        var ee;
        let Qe, je, ne, Ye, oe = Re.h,
          Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [],
          Pe = [],
          me = [];
        return ee = class extends oe {
          get angularSensibility() {
            const ee = this.inputs.attached.mouse;
            return ee ? ee.angularSensibility : 0
          }
          set angularSensibility(ee) {
            const Qe = this.inputs.attached.mouse;
            Qe && (Qe.angularSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysUp = ee)
          }
          get keysUpward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUpward : []
          }
          set keysUpward(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysUpward = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysDown = ee)
          }
          get keysDownward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDownward : []
          }
          set keysDownward(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysDownward = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRight = ee)
          }
          get keysRotateLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateLeft : []
          }
          set keysRotateLeft(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRotateLeft = ee)
          }
          get keysRotateRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateRight : []
          }
          set keysRotateRight(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRotateRight = ee)
          }
          get keysRotateUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateUp : []
          }
          set keysRotateUp(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRotateUp = ee)
          }
          get keysRotateDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateDown : []
          }
          set keysRotateDown(ee) {
            const Qe = this.inputs.attached.keyboard;
            Qe && (Qe.keysRotateDown = ee)
          }
          constructor(ee, Qe, je) {
            var Me;
            super(ee, Qe, je, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Me = this, this.ellipsoid = (0, le.k)(this, Ke, new ae.q(.5, 1, .5)), this.ellipsoidOffset = ((0, le.k)(this, ie), (0, le.k)(this, Ae, new ae.q(0, 0, 0))), this.checkCollisions = ((0, le.k)(this, we), (0, le.k)(this, fe, !1)), this.applyGravity = ((0, le.k)(this, Ne), (0, le.k)(this, Pe, !1)), this.inputs = (0, le.k)(this, me), this._needMoveForGravity = !1, this._oldPosition = ae.q.Zero(), this._diffPosition = ae.q.Zero(), this._newPosition = ae.q.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ee, Qe) {
              let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Me._newPosition.fC(Qe), Me._newPosition.subtractToRef(Me._oldPosition, Me._diffPosition), Me._diffPosition.length() > Ge.c.CollisionsEpsilon && (Me.position.addToRef(Me._diffPosition, Me._deferredPositionUpdate), Me._deferOnly ? Me._deferredUpdated = !0 : Me.position.fC(Me._deferredPositionUpdate), Me.Di && je && Me.Di(je))
            }, this.inputs = new he(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ee, Qe) {
            Qe = re.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Qe)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new ae.q(0, 0, 0), this.cameraRotation = new ae.o(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ee) {
            this._collisionMask = isNaN(ee) ? -1 : ee
          }
          _collideWithWorld(ee) {
            let Qe;
            Qe = this.parent ? ae.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Qe.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const je = this.yE().collisionCoordinator;
            this._collider || (this._collider = je.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let le = ee;
            this.applyGravity && (le = ee.add(this.yE().gravity)), je.getNewPosition(this._oldPosition, le, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = ae.q.Zero(), this._transformedDirection = ae.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(ee) {
            this._needMoveForGravity = ee
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.yE().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(oe[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.G)()], je = [(0, Me.G)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoid" in ee,
              get: ee => ee.ellipsoid,
              set: (ee, Qe) => {
                ee.ellipsoid = Qe
              }
            },
            metadata: ae
          }, Ke, ie), (0, le.h)(null, null, je, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoidOffset" in ee,
              get: ee => ee.ellipsoidOffset,
              set: (ee, Qe) => {
                ee.ellipsoidOffset = Qe
              }
            },
            metadata: ae
          }, Ae, we), (0, le.h)(null, null, ne, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ee => "checkCollisions" in ee,
              get: ee => ee.checkCollisions,
              set: (ee, Qe) => {
                ee.checkCollisions = Qe
              }
            },
            metadata: ae
          }, fe, Ne), (0, le.h)(null, null, Ye, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyGravity" in ee,
              get: ee => ee.applyGravity,
              set: (ee, Qe) => {
                ee.applyGravity = Qe
              }
            },
            metadata: ae
          }, Pe, me), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      te = !1;
    te || (te = !0, (0, Fe.e)("BABYLON.FreeCamera", ge))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);