export const id = 306;
export const ids = [306];
export const modules = {
  43203: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ne
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(43212),
      Qe = Pe(43251),
      Fe = Pe(43179),
      ge = Pe(43104);
    let Ue = (() => {
      var ee;
      let Me, Pe, Ne, Qe, Ue, Ke, ke, ie, de, me, Oe, Re = [],
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        ve = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [];
      return ee = class {
        constructor() {
          this.keysUp = (0, Be.m)(this, Re, [38]), this.keysUpward = ((0, Be.m)(this, ue), (0, Be.m)(this, Ze, [33])), this.keysDown = ((0, Be.m)(this, Se), (0, Be.m)(this, re, [40])), this.keysDownward = ((0, Be.m)(this, Ie), (0, Be.m)(this, De, [34])), this.keysLeft = ((0, Be.m)(this, be), (0, Be.m)(this, ve, [37])), this.keysRight = ((0, Be.m)(this, ne), (0, Be.m)(this, Ae, [39])), this.rotationSpeed = ((0, Be.m)(this, ae), (0, Be.m)(this, oe, .5)), this.keysRotateLeft = ((0, Be.m)(this, we), (0, Be.m)(this, Je, [])), this.keysRotateRight = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, [])), this.keysRotateUp = ((0, Be.m)(this, Ge), (0, Be.m)(this, Ve, [])), this.keysRotateDown = ((0, Be.m)(this, ye), (0, Be.m)(this, Le, [])), this._keys = ((0, Be.m)(this, Ce), new Array)
        }
        attachControl(ee) {
          ee = ge.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.oW(), this._engine = this._scene.xd(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Me => {
            const Pe = Me.event;
            if (!Pe.metaKey)
              if (Me.type === Fe.d.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysUpward.indexOf(Pe.keyCode) || -1 !== this.keysDownward.indexOf(Pe.keyCode) || -1 !== this.keysRotateLeft.indexOf(Pe.keyCode) || -1 !== this.keysRotateRight.indexOf(Pe.keyCode) || -1 !== this.keysRotateUp.indexOf(Pe.keyCode) || -1 !== this.keysRotateDown.indexOf(Pe.keyCode)) {
                  -1 === this._keys.indexOf(Pe.keyCode) && this._keys.push(Pe.keyCode), ee || Pe.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysUpward.indexOf(Pe.keyCode) || -1 !== this.keysDownward.indexOf(Pe.keyCode) || -1 !== this.keysRotateLeft.indexOf(Pe.keyCode) || -1 !== this.keysRotateRight.indexOf(Pe.keyCode) || -1 !== this.keysRotateUp.indexOf(Pe.keyCode) || -1 !== this.keysRotateDown.indexOf(Pe.keyCode)) {
              const Me = this._keys.indexOf(Pe.keyCode);
              Me >= 0 && this._keys.splice(Me, 1), ee || Pe.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Me = ee.movement.input,
              Pe = Me.getEntry("keyboard", "translate"),
              Be = Me.getEntry("keyboard", "rotate"),
              fe = Be?.sensitivity ?? 1,
              Ne = ee._localDirection.FPe(0, 0, 0);
            for (let Ee = 0; Ee < this._keys.length; Ee++) {
              const Me = this._keys[Ee]; - 1 !== this.keysLeft.indexOf(Me) ? Ne.x -= 1 : -1 !== this.keysUp.indexOf(Me) ? Ne.z += 1 : -1 !== this.keysRight.indexOf(Me) ? Ne.x += 1 : -1 !== this.keysDown.indexOf(Me) ? Ne.z -= 1 : -1 !== this.keysUpward.indexOf(Me) ? Ne.y += 1 : -1 !== this.keysDownward.indexOf(Me) ? Ne.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Me) ? Be && (ee.cameraRotation.y -= this._getLocalRotation() * fe) : -1 !== this.keysRotateRight.indexOf(Me) ? Be && (ee.cameraRotation.y += this._getLocalRotation() * fe) : -1 !== this.keysRotateUp.indexOf(Me) ? Be && (ee.cameraRotation.x -= this._getLocalRotation() * fe) : -1 !== this.keysRotateDown.indexOf(Me) && Be && (ee.cameraRotation.x += this._getLocalRotation() * fe)
            }
            if (Pe && (0 !== Ne.x || 0 !== Ne.y || 0 !== Ne.z)) {
              const Me = ee._computeLocalCameraSpeed() * (Pe.sensitivity ?? 1);
              Ne.normalize().scaleInPlace(Me), ee.oW().useRightHandedSystem && (Ne.z *= -1), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), Ee.v.TransformNormalToRef(Ne, ee._cameraTransformMatrix, ee._transformedDirection), ee.cameraDirection.addInPlace(ee._transformedDirection)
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
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ne = [(0, fe.L)()], Qe = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.L)()], ke = [(0, fe.L)()], ie = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], Oe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Me) => {
              ee.keysUp = Me
            }
          },
          metadata: Ee
        }, Re, ue), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUpward" in ee,
            get: ee => ee.keysUpward,
            set: (ee, Me) => {
              ee.keysUpward = Me
            }
          },
          metadata: Ee
        }, Ze, Se), (0, Be.j)(null, null, Ne, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Me) => {
              ee.keysDown = Me
            }
          },
          metadata: Ee
        }, re, Ie), (0, Be.j)(null, null, Qe, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDownward" in ee,
            get: ee => ee.keysDownward,
            set: (ee, Me) => {
              ee.keysDownward = Me
            }
          },
          metadata: Ee
        }, De, be), (0, Be.j)(null, null, Ue, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Me) => {
              ee.keysLeft = Me
            }
          },
          metadata: Ee
        }, ve, ne), (0, Be.j)(null, null, Ke, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Me) => {
              ee.keysRight = Me
            }
          },
          metadata: Ee
        }, Ae, ae), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "rotationSpeed" in ee,
            get: ee => ee.rotationSpeed,
            set: (ee, Me) => {
              ee.rotationSpeed = Me
            }
          },
          metadata: Ee
        }, oe, we), (0, Be.j)(null, null, ie, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateLeft" in ee,
            get: ee => ee.keysRotateLeft,
            set: (ee, Me) => {
              ee.keysRotateLeft = Me
            }
          },
          metadata: Ee
        }, Je, Xe), (0, Be.j)(null, null, de, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateRight" in ee,
            get: ee => ee.keysRotateRight,
            set: (ee, Me) => {
              ee.keysRotateRight = Me
            }
          },
          metadata: Ee
        }, le, Ge), (0, Be.j)(null, null, me, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateUp" in ee,
            get: ee => ee.keysRotateUp,
            set: (ee, Me) => {
              ee.keysRotateUp = Me
            }
          },
          metadata: Ee
        }, Ve, ye), (0, Be.j)(null, null, Oe, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateDown" in ee,
            get: ee => ee.keysRotateDown,
            set: (ee, Me) => {
              ee.keysRotateDown = Me
            }
          },
          metadata: Ee
        }, Le, Ce), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee
    })();
    Qe.c.FreeCameraKeyboardMoveInput = Ue;
    var Ke = Pe(39579),
      ke = Pe(43177);
    let ie = (() => {
      var ee;
      let Me, Pe, Ee = [],
        Ne = [],
        Qe = [],
        Fe = [];
      return ee = class {
        _applyPointerRotation(ee, Me) {
          this._pointerConditions.button = this._currentActiveButton;
          const Pe = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Pe || "rotate" !== Pe.interaction) return;
          const Be = Pe.Y_ ?? Pe.sensitivity ?? 1 / this.angularSensibility,
            fe = Pe.T_ ?? Pe.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ee * Be, this.camera.cameraRotation.x += Me * fe
        }
        constructor() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ee, this.buttons = (0, Be.m)(this, Ee, [0, 1, 2]), this.angularSensibility = ((0, Be.m)(this, Ne), (0, Be.m)(this, Qe, 2e3)), this._pointerInput = (0, Be.m)(this, Fe), this._previousPosition = null, this.onPointerMovedObservable = new Ke.d, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ee) {
          ee = ge.f.BackCompatCameraNoPreventDefault(arguments);
          const Me = this.camera.xd(),
            Pe = Me.getInputElement();
          this._pointerInput || (this._pointerInput = Be => {
            const fe = Be.event,
              Ee = "touch" === fe.pointerType;
            if (!this.touchEnabled && Ee) return;
            if (Be.type !== ke.c.POINTERMOVE && -1 === this.buttons.indexOf(fe.button)) return;
            const Ne = fe.target;
            if (Be.type === ke.c.POINTERDOWN) {
              if (Ee && -1 !== this._activePointerId || !Ee && -1 !== this._currentActiveButton) return;
              this._activePointerId = fe.pointerId;
              try {
                Ne?.setPointerCapture(fe.pointerId)
              } catch (Qe) {} - 1 === this._currentActiveButton && (this._currentActiveButton = fe.button), this._previousPosition = {
                x: fe.clientX,
                y: fe.clientY
              }, ee || (fe.preventDefault(), Pe && Pe.focus()), Me.isPointerLock && this._onMouseMove && this._onMouseMove(Be.event)
            } else if (Be.type === ke.c.POINTERUP) {
              if (Ee && this._activePointerId !== fe.pointerId || !Ee && this._currentActiveButton !== fe.button) return;
              try {
                Ne?.releasePointerCapture(fe.pointerId)
              } catch (Qe) {}
              this._currentActiveButton = -1, this._previousPosition = null, ee || fe.preventDefault(), this._activePointerId = -1
            } else if (Be.type === ke.c.POINTERMOVE && (this._activePointerId === fe.pointerId || !Ee))
              if (Me.isPointerLock && this._onMouseMove) this._onMouseMove(Be.event);
              else if (this._previousPosition) {
              const Me = this.camera._calculateHandednessMultiplier(),
                Pe = (fe.clientX - this._previousPosition.x) * Me,
                Be = (fe.clientY - this._previousPosition.y) * Me;
              this._allowCameraRotation && this._applyPointerRotation(Pe, Be), this.onPointerMovedObservable.notifyObservers({
                offsetX: Pe,
                offsetY: Be
              }), this._previousPosition = {
                x: fe.clientX,
                y: fe.clientY
              }, ee || fe.preventDefault()
            }
          }), this._onMouseMove = Pe => {
            if (!Me.isPointerLock) return;
            const Be = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Pe.movementX * Be, Pe.movementY * Be), this._previousPosition = null, ee || Pe.preventDefault()
          }, this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._pointerInput, ke.c.POINTERDOWN | ke.c.POINTERUP | ke.c.POINTERMOVE), Pe && (this._contextMenuBind = ee => this.onContextMenu(ee), Pe.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ee) {
          ee.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.oW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ee = this.camera.xd().getInputElement();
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
        const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ee => "buttons" in ee,
            get: ee => ee.buttons,
            set: (ee, Me) => {
              ee.buttons = Me
            }
          },
          metadata: ge
        }, Ee, Ne), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSensibility" in ee,
            get: ee => ee.angularSensibility,
            set: (ee, Me) => {
              ee.angularSensibility = Me
            }
          },
          metadata: ge
        }, Qe, Fe), ge && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ge
        })
      })(), ee
    })();
    Qe.c.FreeCameraMouseInput = ie;
    var de = Pe(43185);
    let me = (() => {
      var ee;
      let Me, Pe, Ee, Ne = [],
        Qe = [],
        Fe = [],
        Ue = [],
        ie = [],
        me = [];
      return ee = class {
        constructor() {
          this.wheelPrecisionX = (0, Be.m)(this, Ne, 3), this.wheelPrecisionY = ((0, Be.m)(this, Qe), (0, Be.m)(this, Fe, 3)), this.wheelPrecisionZ = ((0, Be.m)(this, Ue), (0, Be.m)(this, ie, 3)), this.onChangedObservable = ((0, Be.m)(this, me), new Ke.d), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ee) {
          ee = ge.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Me => {
            if (Me.type !== ke.c.POINTERWHEEL) return;
            const Pe = Me.event,
              Be = Pe.deltaMode === de.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Be * Pe.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Be * Pe.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Be * Pe.deltaZ / this._normalize, Pe.preventDefault && (ee || Pe.preventDefault())
          }, this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._wheel, ke.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.oW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionX" in ee,
            get: ee => ee.wheelPrecisionX,
            set: (ee, Me) => {
              ee.wheelPrecisionX = Me
            }
          },
          metadata: ge
        }, Ne, Qe), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionY" in ee,
            get: ee => ee.wheelPrecisionY,
            set: (ee, Me) => {
              ee.wheelPrecisionY = Me
            }
          },
          metadata: ge
        }, Fe, Ue), (0, Be.j)(null, null, Ee, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionZ" in ee,
            get: ee => ee.wheelPrecisionZ,
            set: (ee, Me) => {
              ee.wheelPrecisionZ = Me
            }
          },
          metadata: ge
        }, ie, me), ge && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ge
        })
      })(), ee
    })();
    var Oe;
    ! function(ee) {
      ee[ee.MoveRelative = 0] = "MoveRelative", ee[ee.RotateRelative = 1] = "RotateRelative", ee[ee.MoveScene = 2] = "MoveScene"
    }(Oe || (Oe = {}));
    let Re = (() => {
      var ee;
      let Me, Pe, Ne, Qe, Fe, ge, Ue, Ke, ke, ie = me,
        de = [];
      return ee = class extends ie {
        constructor() {
          super(...arguments), this.camera = (0, Be.m)(this, de), this._moveRelative = Ee.v.Zero(), this._rotateRelative = Ee.v.Zero(), this._moveScene = Ee.v.Zero(), this._wheelXAction = Oe.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Oe.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ee) {
          null === ee && this._wheelXAction !== Oe.MoveRelative || (this._wheelXAction = Oe.MoveRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Oe.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ee) {
          null === ee && this._wheelYAction !== Oe.MoveRelative || (this._wheelYAction = Oe.MoveRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Oe.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ee) {
          null === ee && this._wheelZAction !== Oe.MoveRelative || (this._wheelZAction = Oe.MoveRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Oe.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ee) {
          null === ee && this._wheelXAction !== Oe.RotateRelative || (this._wheelXAction = Oe.RotateRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Oe.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ee) {
          null === ee && this._wheelYAction !== Oe.RotateRelative || (this._wheelYAction = Oe.RotateRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Oe.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ee) {
          null === ee && this._wheelZAction !== Oe.RotateRelative || (this._wheelZAction = Oe.RotateRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Oe.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ee) {
          null === ee && this._wheelXAction !== Oe.MoveScene || (this._wheelXAction = Oe.MoveScene, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Oe.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ee) {
          null === ee && this._wheelYAction !== Oe.MoveScene || (this._wheelYAction = Oe.MoveScene, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Oe.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ee) {
          null === ee && this._wheelZAction !== Oe.MoveScene || (this._wheelZAction = Oe.MoveScene, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Oe.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.XMe(0), this._rotateRelative.XMe(0), this._moveScene.XMe(0), this._updateCamera(), this.camera.oW().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ee = Ee.e.Zero();
          this.camera.getViewMatrix().invertToRef(ee);
          const Me = Ee.v.Zero();
          Ee.v.TransformNormalToRef(this._moveRelative, ee, Me), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Me), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ee, Me, Pe) {
          if (0 === ee) return;
          if (null === Me || null === Pe) return;
          let Be = null;
          switch (Me) {
            case Oe.MoveRelative:
              Be = this._moveRelative;
              break;
            case Oe.RotateRelative:
              Be = this._rotateRelative;
              break;
            case Oe.MoveScene:
              Be = this._moveScene
          }
          switch (Pe) {
            case 0:
              Be.set(ee, 0, 0);
              break;
            case 1:
              Be.set(0, ee, 0);
              break;
            case 2:
              Be.set(0, 0, ee)
          }
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(ie[Symbol.metadata] ?? null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ne = [(0, fe.L)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.L)()], ke = [(0, fe.L)()], (0, Be.j)(ee, null, Me, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveRelative" in ee,
            set: (ee, Me) => {
              ee.wheelXMoveRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Pe, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveRelative" in ee,
            set: (ee, Me) => {
              ee.wheelYMoveRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Ne, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveRelative" in ee,
            set: (ee, Me) => {
              ee.wheelZMoveRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Qe, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXRotateRelative" in ee,
            set: (ee, Me) => {
              ee.wheelXRotateRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Fe, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYRotateRelative" in ee,
            set: (ee, Me) => {
              ee.wheelYRotateRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, ge, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZRotateRelative" in ee,
            set: (ee, Me) => {
              ee.wheelZRotateRelative = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Ue, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveScene" in ee,
            set: (ee, Me) => {
              ee.wheelXMoveScene = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, Ke, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveScene" in ee,
            set: (ee, Me) => {
              ee.wheelYMoveScene = Me
            }
          },
          metadata: Ee
        }, null, de), (0, Be.j)(ee, null, ke, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveScene" in ee,
            set: (ee, Me) => {
              ee.wheelZMoveScene = Me
            }
          },
          metadata: Ee
        }, null, de), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee
    })();
    Qe.c.FreeCameraMouseWheelInput = Re;
    let ue = (() => {
      var ee;
      let Me, Pe, Ne = [],
        Qe = [],
        Fe = [],
        Ue = [];
      return ee = class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ee, this.touchAngularSensibility = (0, Be.m)(this, Ne, 2e5), this.touchMoveSensibility = ((0, Be.m)(this, Qe), (0, Be.m)(this, Fe, 250)), this.singleFingerRotate = ((0, Be.m)(this, Ue), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = ge.f.IsSafari()
        }
        attachControl(ee) {
          ee = ge.f.BackCompatCameraNoPreventDefault(arguments);
          let Me = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Pe => {
              const Be = Pe.event,
                fe = "mouse" === Be.pointerType || this._isSafari && "undefined" === typeof Be.pointerType;
              if (this.allowMouse || !fe)
                if (Pe.type === ke.c.POINTERDOWN) {
                  if (ee || Be.preventDefault(), this._pointerPressed.push(Be.pointerId), 1 !== this._pointerPressed.length) return;
                  Me = {
                    x: Be.clientX,
                    y: Be.clientY
                  }
                } else if (Pe.type === ke.c.POINTERUP) {
                ee || Be.preventDefault();
                const Pe = this._pointerPressed.indexOf(Be.pointerId);
                if (-1 === Pe) return;
                if (this._pointerPressed.splice(Pe, 1), 0 != Pe) return;
                Me = null, this._offsetX = null, this._offsetY = null
              } else if (Pe.type === ke.c.POINTERMOVE) {
                if (ee || Be.preventDefault(), !Me) return;
                if (0 != this._pointerPressed.indexOf(Be.pointerId)) return;
                this._offsetX = Be.clientX - Me.x, this._offsetY = -(Be.clientY - Me.y)
              }
            }), this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._pointerInput, ke.c.POINTERDOWN | ke.c.POINTERUP | ke.c.POINTERMOVE), this._onLostFocus) {
            const ee = this.camera.xd().getInputElement();
            ee && ee.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.oW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ee = this.camera.xd().getInputElement();
              ee && ee.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ee = this.camera,
            Me = ee.movement.input,
            Pe = Me.getEntry("touch", "rotate"),
            Be = Me.getEntry("touch", "translate"),
            fe = ee._calculateHandednessMultiplier(),
            Ne = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Pe) {
            const Me = Pe.sensitivity ?? 1 / this.touchAngularSensibility;
            ee.cameraRotation.y = this._offsetX * fe * Me, Ne && (ee.cameraRotation.x = -this._offsetY * fe * Me)
          }
          if (!Ne && Be) {
            const Me = ee._computeLocalCameraSpeed(),
              Pe = Be.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              fe = Ee.o.qd[0];
            fe.FPe(0, 0, Me * this._offsetY * Pe), Ee.e.RotationYawPitchRollToRef(ee.rotation.y, ee.rotation.x, 0, ee._cameraRotationMatrix), Ee.v.TransformCoordinatesToRef(fe, ee._cameraRotationMatrix, fe), ee.cameraDirection.addInPlace(fe)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchAngularSensibility" in ee,
            get: ee => ee.touchAngularSensibility,
            set: (ee, Me) => {
              ee.touchAngularSensibility = Me
            }
          },
          metadata: Ee
        }, Ne, Qe), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchMoveSensibility" in ee,
            get: ee => ee.touchMoveSensibility,
            set: (ee, Me) => {
              ee.touchMoveSensibility = Me
            }
          },
          metadata: Ee
        }, Fe, Ue), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee
    })();
    Qe.c.FreeCameraTouchInput = ue;
    var Ze, Se, re, Ie = Pe(42895);
    class De extends Qe.e {
      constructor(ee) {
        super(ee), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Ue), this
      }
      addMouse() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new ie(ee), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new Re, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new ue), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Ze = De.prototype).addDeviceOrientation ?? (Ze.addDeviceOrientation = (0, Ie.g)("FreeCameraInputsManager", "addDeviceOrientation")), (Se = De.prototype).addVirtualJoystick ?? (Se.addVirtualJoystick = (0, Ie.g)("FreeCameraInputsManager", "addVirtualJoystick")), (re = De.prototype).addGamepad ?? (re.addGamepad = (0, Ie.g)("FreeCameraInputsManager", "addGamepad"));
    var be = Pe(42912),
      ve = Pe(39593);
    let ne = (() => {
        var ee;
        let Me, Pe, Qe, Fe, Ue = Ne.c,
          Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [],
          Re = [],
          ue = [];
        return ee = class extends Ue {
          get angularSensibility() {
            const ee = this.inputs.attached.mouse;
            return ee ? ee.angularSensibility : 0
          }
          set angularSensibility(ee) {
            const Me = this.inputs.attached.mouse;
            Me && (Me.angularSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysUp = ee)
          }
          get keysUpward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUpward : []
          }
          set keysUpward(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysUpward = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysDown = ee)
          }
          get keysDownward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDownward : []
          }
          set keysDownward(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysDownward = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRight = ee)
          }
          get keysRotateLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateLeft : []
          }
          set keysRotateLeft(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRotateLeft = ee)
          }
          get keysRotateRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateRight : []
          }
          set keysRotateRight(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRotateRight = ee)
          }
          get keysRotateUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateUp : []
          }
          set keysRotateUp(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRotateUp = ee)
          }
          get keysRotateDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateDown : []
          }
          set keysRotateDown(ee) {
            const Me = this.inputs.attached.keyboard;
            Me && (Me.keysRotateDown = ee)
          }
          constructor(ee, Me, Pe) {
            var fe;
            super(ee, Me, Pe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), fe = this, this.ellipsoid = (0, Be.m)(this, Ke, new Ee.v(.5, 1, .5)), this.ellipsoidOffset = ((0, Be.m)(this, ke), (0, Be.m)(this, ie, new Ee.v(0, 0, 0))), this.checkCollisions = ((0, Be.m)(this, de), (0, Be.m)(this, me, !1)), this.applyGravity = ((0, Be.m)(this, Oe), (0, Be.m)(this, Re, !1)), this.inputs = (0, Be.m)(this, ue), this._needMoveForGravity = !1, this._oldPosition = Ee.v.Zero(), this._diffPosition = Ee.v.Zero(), this._newPosition = Ee.v.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ee, Me) {
              let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              fe._newPosition.tV(Me), fe._newPosition.subtractToRef(fe._oldPosition, fe._diffPosition), fe._diffPosition.length() > be.b.CollisionsEpsilon && (fe.position.addToRef(fe._diffPosition, fe._deferredPositionUpdate), fe._deferOnly ? fe._deferredUpdated = !0 : fe.position.tV(fe._deferredPositionUpdate), fe.Ak && Pe && fe.Ak(Pe))
            }, this.inputs = new De(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ee, Me) {
            Me = ge.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Me)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Ee.v(0, 0, 0), this.cameraRotation = new Ee.s(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ee) {
            this._collisionMask = isNaN(ee) ? -1 : ee
          }
          _collideWithWorld(ee) {
            let Me;
            Me = this.parent ? Ee.v.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Me.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Pe = this.oW().collisionCoordinator;
            this._collider || (this._collider = Pe.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Be = ee;
            this.applyGravity && (Be = ee.add(this.oW().gravity)), Pe.getNewPosition(this._oldPosition, Be, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Ee.v.Zero(), this._transformedDirection = Ee.v.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.oW().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ue[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.H)()], Pe = [(0, fe.H)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoid" in ee,
              get: ee => ee.ellipsoid,
              set: (ee, Me) => {
                ee.ellipsoid = Me
              }
            },
            metadata: Ee
          }, Ke, ke), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoidOffset" in ee,
              get: ee => ee.ellipsoidOffset,
              set: (ee, Me) => {
                ee.ellipsoidOffset = Me
              }
            },
            metadata: Ee
          }, ie, de), (0, Be.j)(null, null, Qe, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ee => "checkCollisions" in ee,
              get: ee => ee.checkCollisions,
              set: (ee, Me) => {
                ee.checkCollisions = Me
              }
            },
            metadata: Ee
          }, me, Oe), (0, Be.j)(null, null, Fe, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyGravity" in ee,
              get: ee => ee.applyGravity,
              set: (ee, Me) => {
                ee.applyGravity = Me
              }
            },
            metadata: Ee
          }, Re, ue), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ae = !1;
    Ae || (Ae = !0, (0, ve.h)("BABYLON.FreeCamera", ne))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);