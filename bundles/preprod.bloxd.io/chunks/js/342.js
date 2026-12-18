export const id = 342;
export const ids = [342];
export const modules = {
  43358: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ze
    });
    var Me = Ne(43148),
      qe = Ne(43155),
      ye = Ne(43110),
      Ye = Ne(43362),
      te = Ne(43404),
      le = Ne(43327),
      se = Ne(43243);
    let Qe = (() => {
      var ee;
      let Pe, Ne, Ye, te, Qe, xe, Re, Le, me, he, ue, He = [],
        Xe = [],
        de = [],
        Ve = [],
        Fe = [],
        Se = [],
        Ze = [],
        je = [],
        Ke = [],
        ze = [],
        We = [],
        ke = [],
        De = [],
        Je = [],
        ve = [],
        pe = [],
        Ae = [],
        ne = [],
        Ue = [],
        we = [],
        Ee = [],
        Te = [];
      return ee = class {
        constructor() {
          this.keysUp = (0, Me.l)(this, He, [38]), this.keysUpward = ((0, Me.l)(this, Xe), (0, Me.l)(this, de, [33])), this.keysDown = ((0, Me.l)(this, Ve), (0, Me.l)(this, Fe, [40])), this.keysDownward = ((0, Me.l)(this, Se), (0, Me.l)(this, Ze, [34])), this.keysLeft = ((0, Me.l)(this, je), (0, Me.l)(this, Ke, [37])), this.keysRight = ((0, Me.l)(this, ze), (0, Me.l)(this, We, [39])), this.rotationSpeed = ((0, Me.l)(this, ke), (0, Me.l)(this, De, .5)), this.keysRotateLeft = ((0, Me.l)(this, Je), (0, Me.l)(this, ve, [])), this.keysRotateRight = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, [])), this.keysRotateUp = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, [])), this.keysRotateDown = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, [])), this._keys = ((0, Me.l)(this, Te), new Array)
        }
        attachControl(ee) {
          ee = se.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.W4(), this._engine = this._scene.IH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Pe => {
            const Ne = Pe.event;
            if (!Ne.metaKey)
              if (Pe.type === le.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Ne.keyCode) || -1 !== this.keysDown.indexOf(Ne.keyCode) || -1 !== this.keysLeft.indexOf(Ne.keyCode) || -1 !== this.keysRight.indexOf(Ne.keyCode) || -1 !== this.keysUpward.indexOf(Ne.keyCode) || -1 !== this.keysDownward.indexOf(Ne.keyCode) || -1 !== this.keysRotateLeft.indexOf(Ne.keyCode) || -1 !== this.keysRotateRight.indexOf(Ne.keyCode) || -1 !== this.keysRotateUp.indexOf(Ne.keyCode) || -1 !== this.keysRotateDown.indexOf(Ne.keyCode)) {
                  -1 === this._keys.indexOf(Ne.keyCode) && this._keys.push(Ne.keyCode), ee || Ne.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Ne.keyCode) || -1 !== this.keysDown.indexOf(Ne.keyCode) || -1 !== this.keysLeft.indexOf(Ne.keyCode) || -1 !== this.keysRight.indexOf(Ne.keyCode) || -1 !== this.keysUpward.indexOf(Ne.keyCode) || -1 !== this.keysDownward.indexOf(Ne.keyCode) || -1 !== this.keysRotateLeft.indexOf(Ne.keyCode) || -1 !== this.keysRotateRight.indexOf(Ne.keyCode) || -1 !== this.keysRotateUp.indexOf(Ne.keyCode) || -1 !== this.keysRotateDown.indexOf(Ne.keyCode)) {
              const Pe = this._keys.indexOf(Ne.keyCode);
              Pe >= 0 && this._keys.splice(Pe, 1), ee || Ne.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Pe = ee.movement.input,
              Ne = Pe.getEntry("keyboard", "translate"),
              Me = Pe.getEntry("keyboard", "rotate"),
              qe = Me?.sensitivity ?? 1,
              Ye = ee._localDirection.gNe(0, 0, 0);
            for (let ye = 0; ye < this._keys.length; ye++) {
              const Pe = this._keys[ye]; - 1 !== this.keysLeft.indexOf(Pe) ? Ye.x -= 1 : -1 !== this.keysUp.indexOf(Pe) ? Ye.z += 1 : -1 !== this.keysRight.indexOf(Pe) ? Ye.x += 1 : -1 !== this.keysDown.indexOf(Pe) ? Ye.z -= 1 : -1 !== this.keysUpward.indexOf(Pe) ? Ye.y += 1 : -1 !== this.keysDownward.indexOf(Pe) ? Ye.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Pe) ? Me && (ee.cameraRotation.y -= this._getLocalRotation() * qe) : -1 !== this.keysRotateRight.indexOf(Pe) ? Me && (ee.cameraRotation.y += this._getLocalRotation() * qe) : -1 !== this.keysRotateUp.indexOf(Pe) ? Me && (ee.cameraRotation.x -= this._getLocalRotation() * qe) : -1 !== this.keysRotateDown.indexOf(Pe) && Me && (ee.cameraRotation.x += this._getLocalRotation() * qe)
            }
            if (Ne && (0 !== Ye.x || 0 !== Ye.y || 0 !== Ye.z)) {
              const Pe = ee._computeLocalCameraSpeed() * (Ne.sensitivity ?? 1);
              Ye.normalize().scaleInPlace(Pe), ee.W4().useRightHandedSystem && (Ye.z *= -1), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), ye.q.TransformNormalToRef(Ye, ee._cameraTransformMatrix, ee._transformedDirection), ee.cameraDirection.addInPlace(ee._transformedDirection)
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
        const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], Ye = [(0, qe.K)()], te = [(0, qe.K)()], Qe = [(0, qe.K)()], xe = [(0, qe.K)()], Re = [(0, qe.K)()], Le = [(0, qe.K)()], me = [(0, qe.K)()], he = [(0, qe.K)()], ue = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Pe) => {
              ee.keysUp = Pe
            }
          },
          metadata: ye
        }, He, Xe), (0, Me.j)(null, null, Ne, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUpward" in ee,
            get: ee => ee.keysUpward,
            set: (ee, Pe) => {
              ee.keysUpward = Pe
            }
          },
          metadata: ye
        }, de, Ve), (0, Me.j)(null, null, Ye, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Pe) => {
              ee.keysDown = Pe
            }
          },
          metadata: ye
        }, Fe, Se), (0, Me.j)(null, null, te, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDownward" in ee,
            get: ee => ee.keysDownward,
            set: (ee, Pe) => {
              ee.keysDownward = Pe
            }
          },
          metadata: ye
        }, Ze, je), (0, Me.j)(null, null, Qe, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Pe) => {
              ee.keysLeft = Pe
            }
          },
          metadata: ye
        }, Ke, ze), (0, Me.j)(null, null, xe, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Pe) => {
              ee.keysRight = Pe
            }
          },
          metadata: ye
        }, We, ke), (0, Me.j)(null, null, Re, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "rotationSpeed" in ee,
            get: ee => ee.rotationSpeed,
            set: (ee, Pe) => {
              ee.rotationSpeed = Pe
            }
          },
          metadata: ye
        }, De, Je), (0, Me.j)(null, null, Le, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateLeft" in ee,
            get: ee => ee.keysRotateLeft,
            set: (ee, Pe) => {
              ee.keysRotateLeft = Pe
            }
          },
          metadata: ye
        }, ve, pe), (0, Me.j)(null, null, me, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateRight" in ee,
            get: ee => ee.keysRotateRight,
            set: (ee, Pe) => {
              ee.keysRotateRight = Pe
            }
          },
          metadata: ye
        }, Ae, ne), (0, Me.j)(null, null, he, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateUp" in ee,
            get: ee => ee.keysRotateUp,
            set: (ee, Pe) => {
              ee.keysRotateUp = Pe
            }
          },
          metadata: ye
        }, Ue, we), (0, Me.j)(null, null, ue, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRotateDown" in ee,
            get: ee => ee.keysRotateDown,
            set: (ee, Pe) => {
              ee.keysRotateDown = Pe
            }
          },
          metadata: ye
        }, Ee, Te), ye && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ye
        })
      })(), ee
    })();
    te.e.FreeCameraKeyboardMoveInput = Qe;
    var xe = Ne(42938),
      Re = Ne(43318);
    let Le = (() => {
      var ee;
      let Pe, Ne, ye = [],
        Ye = [],
        te = [],
        le = [];
      return ee = class {
        _applyPointerRotation(ee, Pe) {
          this._pointerConditions.button = this._currentActiveButton;
          const Ne = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Ne || "rotate" !== Ne.interaction) return;
          const Me = Ne.lT ?? Ne.sensitivity ?? 1 / this.angularSensibility,
            qe = Ne.jT ?? Ne.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ee * Me, this.camera.cameraRotation.x += Pe * qe
        }
        constructor() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ee, this.buttons = (0, Me.l)(this, ye, [0, 1, 2]), this.angularSensibility = ((0, Me.l)(this, Ye), (0, Me.l)(this, te, 2e3)), this._pointerInput = (0, Me.l)(this, le), this._previousPosition = null, this.onPointerMovedObservable = new xe.b, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ee) {
          ee = se.f.BackCompatCameraNoPreventDefault(arguments);
          const Pe = this.camera.IH(),
            Ne = Pe.getInputElement();
          this._pointerInput || (this._pointerInput = Me => {
            const qe = Me.event,
              ye = "touch" === qe.pointerType;
            if (!this.touchEnabled && ye) return;
            if (Me.type !== Re.c.POINTERMOVE && -1 === this.buttons.indexOf(qe.button)) return;
            const Ye = qe.target;
            if (Me.type === Re.c.POINTERDOWN) {
              if (ye && -1 !== this._activePointerId || !ye && -1 !== this._currentActiveButton) return;
              this._activePointerId = qe.pointerId;
              try {
                Ye?.setPointerCapture(qe.pointerId)
              } catch (te) {} - 1 === this._currentActiveButton && (this._currentActiveButton = qe.button), this._previousPosition = {
                x: qe.clientX,
                y: qe.clientY
              }, ee || (qe.preventDefault(), Ne && Ne.focus()), Pe.isPointerLock && this._onMouseMove && this._onMouseMove(Me.event)
            } else if (Me.type === Re.c.POINTERUP) {
              if (ye && this._activePointerId !== qe.pointerId || !ye && this._currentActiveButton !== qe.button) return;
              try {
                Ye?.releasePointerCapture(qe.pointerId)
              } catch (te) {}
              this._currentActiveButton = -1, this._previousPosition = null, ee || qe.preventDefault(), this._activePointerId = -1
            } else if (Me.type === Re.c.POINTERMOVE && (this._activePointerId === qe.pointerId || !ye))
              if (Pe.isPointerLock && this._onMouseMove) this._onMouseMove(Me.event);
              else if (this._previousPosition) {
              const Pe = this.camera._calculateHandednessMultiplier(),
                Ne = (qe.clientX - this._previousPosition.x) * Pe,
                Me = (qe.clientY - this._previousPosition.y) * Pe;
              this._allowCameraRotation && this._applyPointerRotation(Ne, Me), this.onPointerMovedObservable.notifyObservers({
                offsetX: Ne,
                offsetY: Me
              }), this._previousPosition = {
                x: qe.clientX,
                y: qe.clientY
              }, ee || qe.preventDefault()
            }
          }), this._onMouseMove = Ne => {
            if (!Pe.isPointerLock) return;
            const Me = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Ne.movementX * Me, Ne.movementY * Me), this._previousPosition = null, ee || Ne.preventDefault()
          }, this._observer = this.camera.W4()._inputManager._addCameraPointerObserver(this._pointerInput, Re.c.POINTERDOWN | Re.c.POINTERUP | Re.c.POINTERMOVE), Ne && (this._contextMenuBind = ee => this.onContextMenu(ee), Ne.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ee) {
          ee.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.W4()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ee = this.camera.IH().getInputElement();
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
        const se = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ee => "buttons" in ee,
            get: ee => ee.buttons,
            set: (ee, Pe) => {
              ee.buttons = Pe
            }
          },
          metadata: se
        }, ye, Ye), (0, Me.j)(null, null, Ne, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSensibility" in ee,
            get: ee => ee.angularSensibility,
            set: (ee, Pe) => {
              ee.angularSensibility = Pe
            }
          },
          metadata: se
        }, te, le), se && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: se
        })
      })(), ee
    })();
    te.e.FreeCameraMouseInput = Le;
    var me = Ne(43332);
    let he = (() => {
      var ee;
      let Pe, Ne, ye, Ye = [],
        te = [],
        le = [],
        Qe = [],
        Le = [],
        he = [];
      return ee = class {
        constructor() {
          this.wheelPrecisionX = (0, Me.l)(this, Ye, 3), this.wheelPrecisionY = ((0, Me.l)(this, te), (0, Me.l)(this, le, 3)), this.wheelPrecisionZ = ((0, Me.l)(this, Qe), (0, Me.l)(this, Le, 3)), this.onChangedObservable = ((0, Me.l)(this, he), new xe.b), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ee) {
          ee = se.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Pe => {
            if (Pe.type !== Re.c.POINTERWHEEL) return;
            const Ne = Pe.event,
              Me = Ne.deltaMode === me.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Me * Ne.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Me * Ne.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Me * Ne.deltaZ / this._normalize, Ne.preventDefault && (ee || Ne.preventDefault())
          }, this._observer = this.camera.W4()._inputManager._addCameraPointerObserver(this._wheel, Re.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.W4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const se = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], ye = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionX" in ee,
            get: ee => ee.wheelPrecisionX,
            set: (ee, Pe) => {
              ee.wheelPrecisionX = Pe
            }
          },
          metadata: se
        }, Ye, te), (0, Me.j)(null, null, Ne, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionY" in ee,
            get: ee => ee.wheelPrecisionY,
            set: (ee, Pe) => {
              ee.wheelPrecisionY = Pe
            }
          },
          metadata: se
        }, le, Qe), (0, Me.j)(null, null, ye, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecisionZ" in ee,
            get: ee => ee.wheelPrecisionZ,
            set: (ee, Pe) => {
              ee.wheelPrecisionZ = Pe
            }
          },
          metadata: se
        }, Le, he), se && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: se
        })
      })(), ee
    })();
    var ue;
    ! function(ee) {
      ee[ee.MoveRelative = 0] = "MoveRelative", ee[ee.RotateRelative = 1] = "RotateRelative", ee[ee.MoveScene = 2] = "MoveScene"
    }(ue || (ue = {}));
    let He = (() => {
      var ee;
      let Pe, Ne, Ye, te, le, se, Qe, xe, Re, Le = he,
        me = [];
      return ee = class extends Le {
        constructor() {
          super(...arguments), this.camera = (0, Me.l)(this, me), this._moveRelative = ye.q.Zero(), this._rotateRelative = ye.q.Zero(), this._moveScene = ye.q.Zero(), this._wheelXAction = ue.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ue.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ee) {
          null === ee && this._wheelXAction !== ue.MoveRelative || (this._wheelXAction = ue.MoveRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== ue.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ee) {
          null === ee && this._wheelYAction !== ue.MoveRelative || (this._wheelYAction = ue.MoveRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== ue.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ee) {
          null === ee && this._wheelZAction !== ue.MoveRelative || (this._wheelZAction = ue.MoveRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== ue.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ee) {
          null === ee && this._wheelXAction !== ue.RotateRelative || (this._wheelXAction = ue.RotateRelative, this._wheelXActionCoordinate = ee)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== ue.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ee) {
          null === ee && this._wheelYAction !== ue.RotateRelative || (this._wheelYAction = ue.RotateRelative, this._wheelYActionCoordinate = ee)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== ue.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ee) {
          null === ee && this._wheelZAction !== ue.RotateRelative || (this._wheelZAction = ue.RotateRelative, this._wheelZActionCoordinate = ee)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== ue.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ee) {
          null === ee && this._wheelXAction !== ue.MoveScene || (this._wheelXAction = ue.MoveScene, this._wheelXActionCoordinate = ee)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== ue.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ee) {
          null === ee && this._wheelYAction !== ue.MoveScene || (this._wheelYAction = ue.MoveScene, this._wheelYActionCoordinate = ee)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== ue.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ee) {
          null === ee && this._wheelZAction !== ue.MoveScene || (this._wheelZAction = ue.MoveScene, this._wheelZActionCoordinate = ee)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== ue.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.pC(0), this._rotateRelative.pC(0), this._moveScene.pC(0), this._updateCamera(), this.camera.W4().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ee = ye.c.Zero();
          this.camera.getViewMatrix().invertToRef(ee);
          const Pe = ye.q.Zero();
          ye.q.TransformNormalToRef(this._moveRelative, ee, Pe), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Pe), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ee, Pe, Ne) {
          if (0 === ee) return;
          if (null === Pe || null === Ne) return;
          let Me = null;
          switch (Pe) {
            case ue.MoveRelative:
              Me = this._moveRelative;
              break;
            case ue.RotateRelative:
              Me = this._rotateRelative;
              break;
            case ue.MoveScene:
              Me = this._moveScene
          }
          switch (Ne) {
            case 0:
              Me.set(ee, 0, 0);
              break;
            case 1:
              Me.set(0, ee, 0);
              break;
            case 2:
              Me.set(0, 0, ee)
          }
        }
      }, (() => {
        const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(Le[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], Ye = [(0, qe.K)()], te = [(0, qe.K)()], le = [(0, qe.K)()], se = [(0, qe.K)()], Qe = [(0, qe.K)()], xe = [(0, qe.K)()], Re = [(0, qe.K)()], (0, Me.j)(ee, null, Pe, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelXMoveRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, Ne, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelYMoveRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, Ye, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelZMoveRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, te, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXRotateRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelXRotateRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, le, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYRotateRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelYRotateRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, se, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZRotateRelative" in ee,
            set: (ee, Pe) => {
              ee.wheelZRotateRelative = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, Qe, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelXMoveScene" in ee,
            set: (ee, Pe) => {
              ee.wheelXMoveScene = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, xe, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelYMoveScene" in ee,
            set: (ee, Pe) => {
              ee.wheelYMoveScene = Pe
            }
          },
          metadata: ye
        }, null, me), (0, Me.j)(ee, null, Re, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelZMoveScene" in ee,
            set: (ee, Pe) => {
              ee.wheelZMoveScene = Pe
            }
          },
          metadata: ye
        }, null, me), ye && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ye
        })
      })(), ee
    })();
    te.e.FreeCameraMouseWheelInput = He;
    let Xe = (() => {
      var ee;
      let Pe, Ne, Ye = [],
        te = [],
        le = [],
        Qe = [];
      return ee = class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ee, this.touchAngularSensibility = (0, Me.l)(this, Ye, 2e5), this.touchMoveSensibility = ((0, Me.l)(this, te), (0, Me.l)(this, le, 250)), this.singleFingerRotate = ((0, Me.l)(this, Qe), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = se.f.IsSafari()
        }
        attachControl(ee) {
          ee = se.f.BackCompatCameraNoPreventDefault(arguments);
          let Pe = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Ne => {
              const Me = Ne.event,
                qe = "mouse" === Me.pointerType || this._isSafari && "undefined" === typeof Me.pointerType;
              if (this.allowMouse || !qe)
                if (Ne.type === Re.c.POINTERDOWN) {
                  if (ee || Me.preventDefault(), this._pointerPressed.push(Me.pointerId), 1 !== this._pointerPressed.length) return;
                  Pe = {
                    x: Me.clientX,
                    y: Me.clientY
                  }
                } else if (Ne.type === Re.c.POINTERUP) {
                ee || Me.preventDefault();
                const Ne = this._pointerPressed.indexOf(Me.pointerId);
                if (-1 === Ne) return;
                if (this._pointerPressed.splice(Ne, 1), 0 != Ne) return;
                Pe = null, this._offsetX = null, this._offsetY = null
              } else if (Ne.type === Re.c.POINTERMOVE) {
                if (ee || Me.preventDefault(), !Pe) return;
                if (0 != this._pointerPressed.indexOf(Me.pointerId)) return;
                this._offsetX = Me.clientX - Pe.x, this._offsetY = -(Me.clientY - Pe.y)
              }
            }), this._observer = this.camera.W4()._inputManager._addCameraPointerObserver(this._pointerInput, Re.c.POINTERDOWN | Re.c.POINTERUP | Re.c.POINTERMOVE), this._onLostFocus) {
            const ee = this.camera.IH().getInputElement();
            ee && ee.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.W4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ee = this.camera.IH().getInputElement();
              ee && ee.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ee = this.camera,
            Pe = ee.movement.input,
            Ne = Pe.getEntry("touch", "rotate"),
            Me = Pe.getEntry("touch", "translate"),
            qe = ee._calculateHandednessMultiplier(),
            Ye = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Ne) {
            const Pe = Ne.sensitivity ?? 1 / this.touchAngularSensibility;
            ee.cameraRotation.y = this._offsetX * qe * Pe, Ye && (ee.cameraRotation.x = -this._offsetY * qe * Pe)
          }
          if (!Ye && Me) {
            const Pe = ee._computeLocalCameraSpeed(),
              Ne = Me.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              qe = ye.k.Cz[0];
            qe.gNe(0, 0, Pe * this._offsetY * Ne), ye.c.RotationYawPitchRollToRef(ee.rotation.y, ee.rotation.x, 0, ee._cameraRotationMatrix), ye.q.TransformCoordinatesToRef(qe, ee._cameraRotationMatrix, qe), ee.cameraDirection.addInPlace(qe)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchAngularSensibility" in ee,
            get: ee => ee.touchAngularSensibility,
            set: (ee, Pe) => {
              ee.touchAngularSensibility = Pe
            }
          },
          metadata: ye
        }, Ye, te), (0, Me.j)(null, null, Ne, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "touchMoveSensibility" in ee,
            get: ee => ee.touchMoveSensibility,
            set: (ee, Pe) => {
              ee.touchMoveSensibility = Pe
            }
          },
          metadata: ye
        }, le, Qe), ye && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ye
        })
      })(), ee
    })();
    te.e.FreeCameraTouchInput = Xe;
    var de, Ve, Fe, Se = Ne(43e3);
    class Ze extends te.h {
      constructor(ee) {
        super(ee), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Qe), this
      }
      addMouse() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Le(ee), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new He, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Xe), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(de = Ze.prototype).addDeviceOrientation ?? (de.addDeviceOrientation = (0, Se.k)("FreeCameraInputsManager", "addDeviceOrientation")), (Ve = Ze.prototype).addVirtualJoystick ?? (Ve.addVirtualJoystick = (0, Se.k)("FreeCameraInputsManager", "addVirtualJoystick")), (Fe = Ze.prototype).addGamepad ?? (Fe.addGamepad = (0, Se.k)("FreeCameraInputsManager", "addGamepad"));
    var je = Ne(43016),
      Ke = Ne(43137);
    let ze = (() => {
        var ee;
        let Pe, Ne, te, le, Qe = Ye.e,
          xe = [],
          Re = [],
          Le = [],
          me = [],
          he = [],
          ue = [],
          He = [],
          Xe = [];
        return ee = class extends Qe {
          get angularSensibility() {
            const ee = this.inputs.attached.mouse;
            return ee ? ee.angularSensibility : 0
          }
          set angularSensibility(ee) {
            const Pe = this.inputs.attached.mouse;
            Pe && (Pe.angularSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysUp = ee)
          }
          get keysUpward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUpward : []
          }
          set keysUpward(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysUpward = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysDown = ee)
          }
          get keysDownward() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDownward : []
          }
          set keysDownward(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysDownward = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRight = ee)
          }
          get keysRotateLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateLeft : []
          }
          set keysRotateLeft(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRotateLeft = ee)
          }
          get keysRotateRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateRight : []
          }
          set keysRotateRight(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRotateRight = ee)
          }
          get keysRotateUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateUp : []
          }
          set keysRotateUp(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRotateUp = ee)
          }
          get keysRotateDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRotateDown : []
          }
          set keysRotateDown(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRotateDown = ee)
          }
          constructor(ee, Pe, Ne) {
            var qe;
            super(ee, Pe, Ne, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), qe = this, this.ellipsoid = (0, Me.l)(this, xe, new ye.q(.5, 1, .5)), this.ellipsoidOffset = ((0, Me.l)(this, Re), (0, Me.l)(this, Le, new ye.q(0, 0, 0))), this.checkCollisions = ((0, Me.l)(this, me), (0, Me.l)(this, he, !1)), this.applyGravity = ((0, Me.l)(this, ue), (0, Me.l)(this, He, !1)), this.inputs = (0, Me.l)(this, Xe), this._needMoveForGravity = !1, this._oldPosition = ye.q.Zero(), this._diffPosition = ye.q.Zero(), this._newPosition = ye.q.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ee, Pe) {
              let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              qe._newPosition.hC(Pe), qe._newPosition.subtractToRef(qe._oldPosition, qe._diffPosition), qe._diffPosition.length() > je.d.CollisionsEpsilon && (qe.position.addToRef(qe._diffPosition, qe._deferredPositionUpdate), qe._deferOnly ? qe._deferredUpdated = !0 : qe.position.hC(qe._deferredPositionUpdate), qe.Dm && Ne && qe.Dm(Ne))
            }, this.inputs = new Ze(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ee, Pe) {
            Pe = se.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Pe)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new ye.q(0, 0, 0), this.cameraRotation = new ye.o(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ee) {
            this._collisionMask = isNaN(ee) ? -1 : ee
          }
          _collideWithWorld(ee) {
            let Pe;
            Pe = this.parent ? ye.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Pe.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Ne = this.W4().collisionCoordinator;
            this._collider || (this._collider = Ne.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Me = ee;
            this.applyGravity && (Me = ee.add(this.W4().gravity)), Ne.getNewPosition(this._oldPosition, Me, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = ye.q.Zero(), this._transformedDirection = ye.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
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
            this.checkCollisions && this.W4().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qe[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, qe.G)()], Ne = [(0, qe.G)()], te = [(0, qe.K)()], le = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoid" in ee,
              get: ee => ee.ellipsoid,
              set: (ee, Pe) => {
                ee.ellipsoid = Pe
              }
            },
            metadata: ye
          }, xe, Re), (0, Me.j)(null, null, Ne, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "ellipsoidOffset" in ee,
              get: ee => ee.ellipsoidOffset,
              set: (ee, Pe) => {
                ee.ellipsoidOffset = Pe
              }
            },
            metadata: ye
          }, Le, me), (0, Me.j)(null, null, te, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ee => "checkCollisions" in ee,
              get: ee => ee.checkCollisions,
              set: (ee, Pe) => {
                ee.checkCollisions = Pe
              }
            },
            metadata: ye
          }, he, ue), (0, Me.j)(null, null, le, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyGravity" in ee,
              get: ee => ee.applyGravity,
              set: (ee, Pe) => {
                ee.applyGravity = Pe
              }
            },
            metadata: ye
          }, He, Xe), ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ye
          })
        })(), ee
      })(),
      We = !1;
    We || (We = !0, (0, Ke.g)("BABYLON.FreeCamera", ze))
  },
  43570: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Fe,
      i: () => je
    });
    var Me = Ne(43184),
      qe = Ne(43286),
      ye = Ne(43531),
      Ye = Ne(43574),
      te = Ne(43433),
      le = Ne(43177),
      se = Ne(43234),
      Qe = Ne(43110),
      xe = Ne(43493),
      Re = Ne(43487),
      Le = Ne(43473),
      me = Ne(43465),
      he = Ne(43502);
    const ue = {
      effect: null,
      subMesh: null
    };
    class He extends Re.e {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ee, Pe, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new Qe.c, this._cachedWorldViewProjectionMatrix = new Qe.c, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = Ne, this._options = {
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
          ...Me
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(ee) {
        this._shaderPath = ee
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
      _checkUniform(ee) {
        -1 === this._options.uniforms.indexOf(ee) && this._options.uniforms.push(ee)
      }
      setTexture(ee, Pe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._textures[ee] = Pe, this
      }
      setInternalTexture(ee, Pe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._internalTextures[ee] = Pe, this
      }
      removeTexture(ee) {
        delete this._textures[ee]
      }
      setTextureArray(ee, Pe) {
        return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._checkUniform(ee), this._textureArrays[ee] = Pe, this
      }
      setExternalTexture(ee, Pe) {
        return -1 === this._options.externalTextures.indexOf(ee) && this._options.externalTextures.push(ee), this._externalTextures[ee] = Pe, this
      }
      setFloat(ee, Pe) {
        return this._checkUniform(ee), this._floats[ee] = Pe, this
      }
      setInt(ee, Pe) {
        return this._checkUniform(ee), this._ints[ee] = Pe, this
      }
      setUInt(ee, Pe) {
        return this._checkUniform(ee), this._uints[ee] = Pe, this
      }
      setFloats(ee, Pe) {
        return this._checkUniform(ee), this._floatsArrays[ee] = Pe, this
      }
      setColor3(ee, Pe) {
        return this._checkUniform(ee), this._colors3[ee] = Pe, this
      }
      setColor3Array(ee, Pe) {
        return this._checkUniform(ee), this._colors3Arrays[ee] = Pe.reduce(((ee, Pe) => (ee.push(Pe.r, Pe.g, Pe.b), ee)), []), this
      }
      setColor4(ee, Pe) {
        return this._checkUniform(ee), this._colors4[ee] = Pe, this
      }
      setColor4Array(ee, Pe) {
        return this._checkUniform(ee), this._colors4Arrays[ee] = Pe.reduce(((ee, Pe) => (ee.push(Pe.r, Pe.g, Pe.b, Pe.a), ee)), []), this
      }
      setVector2(ee, Pe) {
        return this._checkUniform(ee), this._vectors2[ee] = Pe, this
      }
      setVector3(ee, Pe) {
        return this._checkUniform(ee), this._vectors3[ee] = Pe, this
      }
      setVector4(ee, Pe) {
        return this._checkUniform(ee), this._vectors4[ee] = Pe, this
      }
      setQuaternion(ee, Pe) {
        return this._checkUniform(ee), this._quaternions[ee] = Pe, this
      }
      setQuaternionArray(ee, Pe) {
        return this._checkUniform(ee), this._quaternionsArrays[ee] = Pe.reduce(((ee, Pe) => (Pe.toArray(ee, ee.length), ee)), []), this
      }
      setMatrix(ee, Pe) {
        return this._checkUniform(ee), this._matrices[ee] = Pe, this
      }
      setMatrices(ee, Pe) {
        this._checkUniform(ee);
        const Ne = new Float32Array(16 * Pe.length);
        for (let Me = 0; Me < Pe.length; Me++) {
          Pe[Me].copyToArray(Ne, 16 * Me)
        }
        return this._matrixArrays[ee] = Ne, this
      }
      setMatrix3x3(ee, Pe) {
        return this._checkUniform(ee), this._matrices3x3[ee] = Pe, this
      }
      setMatrix2x2(ee, Pe) {
        return this._checkUniform(ee), this._matrices2x2[ee] = Pe, this
      }
      setArray2(ee, Pe) {
        return this._checkUniform(ee), this._vectors2Arrays[ee] = Pe, this
      }
      setArray3(ee, Pe) {
        return this._checkUniform(ee), this._vectors3Arrays[ee] = Pe, this
      }
      setArray4(ee, Pe) {
        return this._checkUniform(ee), this._vectors4Arrays[ee] = Pe, this
      }
      setUniformBuffer(ee, Pe) {
        return -1 === this._options.uniformBuffers.indexOf(ee) && this._options.uniformBuffers.push(ee), this._uniformBuffers[ee] = Pe, this
      }
      setTextureSampler(ee, Pe) {
        return -1 === this._options.samplerObjects.indexOf(ee) && this._options.samplerObjects.push(ee), this._textureSamplers[ee] = Pe, this
      }
      setStorageBuffer(ee, Pe) {
        return -1 === this._options.storageBuffers.indexOf(ee) && this._options.storageBuffers.push(ee), this._storageBuffers[ee] = Pe, this
      }
      setDefine(ee, Pe) {
        const Ne = ee.trimEnd() + " ",
          Me = this.options.defines.findIndex((Pe => Pe === ee || Pe.startsWith(Ne)));
        return Me >= 0 && this.options.defines.splice(Me, 1), ("boolean" !== typeof Pe || Pe) && this.options.defines.push(Ne + Pe), this
      }
      isReadyForSubMesh(ee, Pe, Ne) {
        return this.isReady(ee, Ne, Pe)
      }
      isReady(ee, Pe, Ne) {
        const Me = Ne && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ee = Me ? Ne._drawWrapper : this._drawWrapper;
          if (ee.effect && ee._wasPreviouslyReady && ee._wasPreviouslyUsingInstances === Pe) return !0
        }
        const ye = this.W4(),
          Ye = ye.IH(),
          te = [],
          le = [];
        let Qe = null,
          Re = this._shaderPath,
          He = this._options.uniforms,
          Xe = this._options.uniformBuffers,
          de = this._options.samplers;
        Ye.getCaps().multiview && ye.activeCamera && ye.activeCamera.outputRenderTarget && ye.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, te.push("#define MULTIVIEW"), -1 !== He.indexOf("viewProjection") && -1 === He.indexOf("viewProjectionR") && He.push("viewProjectionR"));
        for (let qe = 0; qe < this._options.defines.length; qe++) {
          const ee = 0 === this._options.defines[qe].indexOf("#define") ? this._options.defines[qe] : `#define ${this._options.defines[qe]}`;
          te.push(ee)
        }
        for (let qe = 0; qe < this._options.attributes.length; qe++) le.push(this._options.attributes[qe]);
        if (ee && ee.isVerticesDataPresent(qe.o.ColorKind) && (-1 === le.indexOf(qe.o.ColorKind) && le.push(qe.o.ColorKind), te.push("#define VERTEXCOLOR")), Pe && (te.push("#define INSTANCES"), (0, me.rb)(le, this._materialHelperNeedsPreviousMatrices), ee?.hasThinInstances && (te.push("#define THIN_INSTANCES"), ee && ee.isVerticesDataPresent(qe.o.ColorInstanceKind) && (le.push(qe.o.ColorInstanceKind), te.push("#define INSTANCESCOLOR")))), ee && ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
          le.push(qe.o.MatricesIndicesKind), le.push(qe.o.MatricesWeightsKind), ee.numBoneInfluencers > 4 && (le.push(qe.o.MatricesIndicesExtraKind), le.push(qe.o.MatricesWeightsExtraKind));
          const Pe = ee.skeleton;
          te.push("#define NUM_BONE_INFLUENCERS " + ee.numBoneInfluencers), Qe = new xe.d, Qe.addCPUSkinningFallback(0, ee), Pe.isUsingTextureForMatrices ? (te.push("#define BONETEXTURE"), -1 === He.indexOf("boneTextureInfo") && He.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (te.push("#define BonesPerMesh " + (Pe.bones.length + 1)), -1 === He.indexOf("mBones") && He.push("mBones"))
        } else te.push("#define NUM_BONE_INFLUENCERS 0");
        let Ve = 0;
        const Fe = ee ? ee.morphTargetManager : null;
        if (Fe) {
          const Pe = -1 !== te.indexOf("#define UV1"),
            Ne = -1 !== te.indexOf("#define UV2"),
            Me = -1 !== te.indexOf("#define TANGENT"),
            qe = -1 !== te.indexOf("#define NORMAL"),
            ye = -1 !== te.indexOf("#define VERTEXCOLOR");
          Ve = (0, me.N)(Fe, te, le, ee, !0, qe, Me, Pe, Ne, ye), Fe.isUsingTextureForTargets && (-1 === He.indexOf("morphTargetTextureIndices") && He.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), Ve > 0 && (He = He.slice(), He.push("morphTargetInfluences"), He.push("morphTargetCount"), He.push("morphTargetTextureInfo"), He.push("morphTargetTextureIndices"))
        } else te.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ee) {
          const Ne = ee.bakedVertexAnimationManager;
          Ne && Ne.isEnabled && (te.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === He.indexOf("bakedVertexAnimationSettings") && He.push("bakedVertexAnimationSettings"), -1 === He.indexOf("bakedVertexAnimationTextureSizeInverted") && He.push("bakedVertexAnimationTextureSizeInverted"), -1 === He.indexOf("bakedVertexAnimationTime") && He.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), Pe && le.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const qe in this._textures)
          if (!this._textures[qe].isReady()) return !1;
        for (const qe in this._internalTextures)
          if (!this._internalTextures[qe].isReady) return !1;
        ee && this.needAlphaTestingForMesh(ee) && te.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, Le.c)(He), (0, Le.l)(this, ye, te)), ye.fogEnabled && ee?.applyFog && ye.fogMode !== se.d.FOGMODE_NONE && (te.push("#define FOG"), -1 === He.indexOf("view") && He.push("view"), -1 === He.indexOf("vFogInfos") && He.push("vFogInfos"), -1 === He.indexOf("vFogColor") && He.push("vFogColor")), this._useLogarithmicDepth && (te.push("#define LOGARITHMICDEPTH"), -1 === He.indexOf("logarithmicDepthConstant") && He.push("logarithmicDepthConstant"));
        const Se = Ne ? Ne.getRenderingMesh() : ee;
        if (Se && this.useVertexPulling) {
          const ee = Se.geometry;
          ee && (this._vertexPullingMetadata = (0, he.f)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Pe) => {
            He.push(`vp_${Pe}_info`)
          }))), te.push("#define USE_VERTEX_PULLING");
          const Pe = Se.geometry?.getIndexBuffer();
          Pe && !Se.isUnIndexed && (te.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Pe.is32Bits && te.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (He = He.slice(), Xe = Xe.slice(), de = de.slice(), Re = this.customShaderNameResolve(this.name, He, Xe, de, te, le));
        const Ze = Me ? Ne._getDrawWrapper(void 0, !0) : this._drawWrapper,
          je = Ze?.effect ?? null,
          Ke = Ze?.defines ?? null,
          ze = te.join("\n");
        let We = je;
        return Ke !== ze && (We = Ye.createEffect(Re, {
          attributes: le,
          uniformsNames: He,
          uniformBuffersNames: Xe,
          samplers: de,
          defines: ze,
          fallbacks: Qe,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: Ve
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, Ye), Me ? Ne.setEffect(We, ze, this._materialContext) : Ze && Ze.setEffect(We, ze), this._onEffectCreatedObservable && (ue.effect = We, ue.subMesh = Ne ?? ee?.FW[0] ?? null, this._onEffectCreatedObservable.notifyObservers(ue))), Ze._wasPreviouslyUsingInstances = !!Pe, !!We?.isReady() && (je !== We && ye.resetCachedMaterial(), Ze._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ee, Pe) {
        const Ne = Pe ?? this.getEffect();
        if (!Ne) return;
        const Me = this._options.uniforms; - 1 !== Me.indexOf("world") && Ne.setMatrix("world", ee);
        const qe = this.W4(); - 1 !== Me.indexOf("worldView") && (ee.multiplyToRef(qe.getViewMatrix(), this._cachedWorldViewMatrix), Ne.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Me.indexOf("worldViewProjection") && (ee.multiplyToRef(qe.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), Ne.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== Me.indexOf("view") && Ne.setMatrix("view", qe.getViewMatrix())
      }
      bindForSubMesh(ee, Pe, Ne) {
        this.bind(ee, Pe, Ne._drawWrapperOverride?.effect, Ne)
      }
      bind(ee, Pe, Ne, Me) {
        const qe = Me && this._storeEffectOnSubMeshes,
          ye = Ne ?? (qe ? Me.effect : this.getEffect());
        if (!ye) return;
        const Ye = this.W4();
        this._activeEffect = ye, this.bindOnlyWorldMatrix(ee, Ne);
        const te = this._options.uniformBuffers;
        let le = !1;
        if (ye && te && te.length > 0 && Ye.IH().supportsUniformBuffers)
          for (let Qe = 0; Qe < te.length; ++Qe) {
            switch (te[Qe]) {
              case "Mesh":
                Pe && (Pe.getMeshUniformBuffer().bindToEffect(ye, "Mesh"), Pe.transferToEffect(ee));
                break;
              case "Scene":
                (0, me.t)(ye, Ye.getSceneUniformBuffer()), Ye.finalizeSceneUbo(), le = !0
            }
          }
        const se = Pe && qe ? this._mustRebind(Ye, ye, Me, Pe.visibility) : Ye.getCachedMaterial() !== this;
        if (ye && se) {
          let ee;
          for (ee in le || -1 === this._options.uniforms.indexOf("view") || ye.setMatrix("view", Ye.getViewMatrix()), le || -1 === this._options.uniforms.indexOf("projection") || ye.setMatrix("projection", Ye.getProjectionMatrix()), le || -1 === this._options.uniforms.indexOf("viewProjection") || (ye.setMatrix("viewProjection", Ye.getTransformMatrix()), this._multiview && ye.setMatrix("viewProjectionR", Ye._transformMatrixR)), Ye.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && ye.setVector3("cameraPosition", Ye.activeCamera.globalPosition), (0, me.e)(Pe, ye), (0, Le.f)(ye, this, Ye), this._vertexPullingMetadata && (0, he.c)(ye, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, me.m)(qe ? Me.materialDefines : ye.defines, ye, Ye), Pe && (0, me.i)(Ye, Pe, ye), this._textures) ye.setTexture(ee, this._textures[ee]);
          for (ee in this._internalTextures) ye._bindTexture(ee, this._internalTextures[ee]);
          for (ee in this._textureArrays) ye.setTextureArray(ee, this._textureArrays[ee]);
          for (ee in this._ints) ye.setInt(ee, this._ints[ee]);
          for (ee in this._uints) ye.setUInt(ee, this._uints[ee]);
          for (ee in this._floats) ye.setFloat(ee, this._floats[ee]);
          for (ee in this._floatsArrays) ye.setArray(ee, this._floatsArrays[ee]);
          for (ee in this._colors3) ye.setColor3(ee, this._colors3[ee]);
          for (ee in this._colors3Arrays) ye.setArray3(ee, this._colors3Arrays[ee]);
          for (ee in this._colors4) {
            const Pe = this._colors4[ee];
            ye.setFloat4(ee, Pe.r, Pe.g, Pe.b, Pe.a)
          }
          for (ee in this._colors4Arrays) ye.setArray4(ee, this._colors4Arrays[ee]);
          for (ee in this._vectors2) ye.setVector2(ee, this._vectors2[ee]);
          for (ee in this._vectors3) ye.setVector3(ee, this._vectors3[ee]);
          for (ee in this._vectors4) ye.setVector4(ee, this._vectors4[ee]);
          for (ee in this._quaternions) ye.setQuaternion(ee, this._quaternions[ee]);
          for (ee in this._matrices) ye.setMatrix(ee, this._matrices[ee]);
          for (ee in this._matrixArrays) ye.setMatrices(ee, this._matrixArrays[ee]);
          for (ee in this._matrices3x3) ye.setMatrix3x3(ee, this._matrices3x3[ee]);
          for (ee in this._matrices2x2) ye.setMatrix2x2(ee, this._matrices2x2[ee]);
          for (ee in this._vectors2Arrays) ye.setArray2(ee, this._vectors2Arrays[ee]);
          for (ee in this._vectors3Arrays) ye.setArray3(ee, this._vectors3Arrays[ee]);
          for (ee in this._vectors4Arrays) ye.setArray4(ee, this._vectors4Arrays[ee]);
          for (ee in this._quaternionsArrays) ye.setArray4(ee, this._quaternionsArrays[ee]);
          for (ee in this._uniformBuffers) {
            const Pe = this._uniformBuffers[ee].getBuffer();
            Pe && ye.bindUniformBuffer(Pe, ee)
          }
          const Ne = Ye.IH(),
            te = Ne.setExternalTexture;
          if (te)
            for (ee in this._externalTextures) te.call(Ne, ee, this._externalTextures[ee]);
          const se = Ne.setTextureSampler;
          if (se)
            for (ee in this._textureSamplers) se.call(Ne, ee, this._textureSamplers[ee]);
          const Qe = Ne.setStorageBuffer;
          if (Qe)
            for (ee in this._storageBuffers) Qe.call(Ne, ee, this._storageBuffers[ee])
        }
        if (ye && Pe && (se || !this.isFrozen)) {
          (0, me.q)(Pe, ye), Pe.morphTargetManager && Pe.morphTargetManager.isUsingTextureForTargets && Pe.morphTargetManager._bind(ye);
          const ee = Pe.bakedVertexAnimationManager;
          if (ee && ee.isEnabled) {
            const ee = qe ? Me._drawWrapper : this._drawWrapper;
            Pe.bakedVertexAnimationManager?.bind(ye, !!ee._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(Pe, ye, Me)
      }
      getActiveTextures() {
        const ee = super.getActiveTextures();
        for (const Pe in this._textures) ee.push(this._textures[Pe]);
        for (const Pe in this._textureArrays) {
          const Ne = this._textureArrays[Pe];
          for (let Pe = 0; Pe < Ne.length; Pe++) ee.push(Ne[Pe])
        }
        return ee
      }
      hasTexture(ee) {
        if (super.hasTexture(ee)) return !0;
        for (const Ne in this._textures)
          if (this._textures[Ne] === ee) return !0;
        const Pe = ee.getInternalTexture();
        for (const Ne in this._internalTextures)
          if (this._internalTextures[Ne] === Pe) return !0;
        for (const Ne in this._textureArrays) {
          const Pe = this._textureArrays[Ne];
          for (let Ne = 0; Ne < Pe.length; Ne++)
            if (Pe[Ne] === ee) return !0
        }
        return !1
      }
      clone(ee) {
        const Pe = le.e.Clone((() => new He(ee, this.W4(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        Pe.name = ee, Pe.id = ee, "object" === typeof Pe._shaderPath && (Pe._shaderPath = {
          ...Pe._shaderPath
        }), this._options = {
          ...this._options
        };
        const Ne = Object.keys(this._options);
        for (const Me of Ne) {
          const ee = this._options[Me];
          Array.isArray(ee) && (this._options[Me] = ee.slice(0))
        }
        this.stencil.copyTo(Pe.stencil);
        for (const Me in this._textures) Pe.setTexture(Me, this._textures[Me]);
        for (const Me in this._internalTextures) Pe.setInternalTexture(Me, this._internalTextures[Me]);
        for (const Me in this._textureArrays) Pe.setTextureArray(Me, this._textureArrays[Me]);
        for (const Me in this._externalTextures) Pe.setExternalTexture(Me, this._externalTextures[Me]);
        for (const Me in this._ints) Pe.setInt(Me, this._ints[Me]);
        for (const Me in this._uints) Pe.setUInt(Me, this._uints[Me]);
        for (const Me in this._floats) Pe.setFloat(Me, this._floats[Me]);
        for (const Me in this._floatsArrays) Pe.setFloats(Me, this._floatsArrays[Me]);
        for (const Me in this._colors3) Pe.setColor3(Me, this._colors3[Me]);
        for (const Me in this._colors3Arrays) Pe._colors3Arrays[Me] = this._colors3Arrays[Me];
        for (const Me in this._colors4) Pe.setColor4(Me, this._colors4[Me]);
        for (const Me in this._colors4Arrays) Pe._colors4Arrays[Me] = this._colors4Arrays[Me];
        for (const Me in this._vectors2) Pe.setVector2(Me, this._vectors2[Me]);
        for (const Me in this._vectors3) Pe.setVector3(Me, this._vectors3[Me]);
        for (const Me in this._vectors4) Pe.setVector4(Me, this._vectors4[Me]);
        for (const Me in this._quaternions) Pe.setQuaternion(Me, this._quaternions[Me]);
        for (const Me in this._quaternionsArrays) Pe._quaternionsArrays[Me] = this._quaternionsArrays[Me];
        for (const Me in this._matrices) Pe.setMatrix(Me, this._matrices[Me]);
        for (const Me in this._matrixArrays) Pe._matrixArrays[Me] = this._matrixArrays[Me].slice();
        for (const Me in this._matrices3x3) Pe.setMatrix3x3(Me, this._matrices3x3[Me]);
        for (const Me in this._matrices2x2) Pe.setMatrix2x2(Me, this._matrices2x2[Me]);
        for (const Me in this._vectors2Arrays) Pe.setArray2(Me, this._vectors2Arrays[Me]);
        for (const Me in this._vectors3Arrays) Pe.setArray3(Me, this._vectors3Arrays[Me]);
        for (const Me in this._vectors4Arrays) Pe.setArray4(Me, this._vectors4Arrays[Me]);
        for (const Me in this._uniformBuffers) Pe.setUniformBuffer(Me, this._uniformBuffers[Me]);
        for (const Me in this._textureSamplers) Pe.setTextureSampler(Me, this._textureSamplers[Me]);
        for (const Me in this._storageBuffers) Pe.setStorageBuffer(Me, this._storageBuffers[Me]);
        return Pe
      }
      dispose(ee, Pe, Ne) {
        if (Pe) {
          let ee;
          for (ee in this._textures) this._textures[ee].dispose();
          for (ee in this._internalTextures) this._internalTextures[ee].dispose();
          for (ee in this._textureArrays) {
            const Pe = this._textureArrays[ee];
            for (let ee = 0; ee < Pe.length; ee++) Pe[ee].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ee, Pe, Ne)
      }
      serialize() {
        const ee = le.e.Serialize(this);
        let Pe;
        for (Pe in ee.customType = "BABYLON.ShaderMaterial", ee.uniqueId = this.uniqueId, ee.options = this._options, ee.shaderPath = this._shaderPath, ee.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ee.stencil = this.stencil.serialize(), ee.textures = {}, this._textures) ee.textures[Pe] = this._textures[Pe].serialize();
        for (Pe in ee.textureArrays = {}, this._textureArrays) {
          ee.textureArrays[Pe] = [];
          const Ne = this._textureArrays[Pe];
          for (let Me = 0; Me < Ne.length; Me++) ee.textureArrays[Pe].push(Ne[Me].serialize())
        }
        for (Pe in ee.ints = {}, this._ints) ee.ints[Pe] = this._ints[Pe];
        for (Pe in ee.uints = {}, this._uints) ee.uints[Pe] = this._uints[Pe];
        for (Pe in ee.floats = {}, this._floats) ee.floats[Pe] = this._floats[Pe];
        for (Pe in ee.floatsArrays = {}, this._floatsArrays) ee.floatsArrays[Pe] = this._floatsArrays[Pe];
        for (Pe in ee.colors3 = {}, this._colors3) {
          const Ne = this._colors3[Pe];
          ee.colors3[Pe] = [Ne.r, Ne.g, Ne.b]
        }
        for (Pe in ee.colors3Arrays = {}, this._colors3Arrays) ee.colors3Arrays[Pe] = this._colors3Arrays[Pe];
        for (Pe in ee.colors4 = {}, this._colors4) {
          const Ne = this._colors4[Pe];
          ee.colors4[Pe] = [Ne.r, Ne.g, Ne.b, Ne.a]
        }
        for (Pe in ee.colors4Arrays = {}, this._colors4Arrays) ee.colors4Arrays[Pe] = this._colors4Arrays[Pe];
        for (Pe in ee.vectors2 = {}, this._vectors2) {
          const Ne = this._vectors2[Pe];
          ee.vectors2[Pe] = [Ne.x, Ne.y]
        }
        for (Pe in ee.vectors3 = {}, this._vectors3) {
          const Ne = this._vectors3[Pe];
          ee.vectors3[Pe] = [Ne.x, Ne.y, Ne.z]
        }
        for (Pe in ee.vectors4 = {}, this._vectors4) {
          const Ne = this._vectors4[Pe];
          ee.vectors4[Pe] = [Ne.x, Ne.y, Ne.z, Ne.w]
        }
        for (Pe in ee.quaternions = {}, this._quaternions) ee.quaternions[Pe] = this._quaternions[Pe].wNe();
        for (Pe in ee.matrices = {}, this._matrices) ee.matrices[Pe] = this._matrices[Pe].wNe();
        for (Pe in ee.matrixArray = {}, this._matrixArrays) ee.matrixArray[Pe] = this._matrixArrays[Pe];
        for (Pe in ee.matrices3x3 = {}, this._matrices3x3) ee.matrices3x3[Pe] = this._matrices3x3[Pe];
        for (Pe in ee.matrices2x2 = {}, this._matrices2x2) ee.matrices2x2[Pe] = this._matrices2x2[Pe];
        for (Pe in ee.vectors2Arrays = {}, this._vectors2Arrays) ee.vectors2Arrays[Pe] = this._vectors2Arrays[Pe];
        for (Pe in ee.vectors3Arrays = {}, this._vectors3Arrays) ee.vectors3Arrays[Pe] = this._vectors3Arrays[Pe];
        for (Pe in ee.vectors4Arrays = {}, this._vectors4Arrays) ee.vectors4Arrays[Pe] = this._vectors4Arrays[Pe];
        for (Pe in ee.quaternionsArrays = {}, this._quaternionsArrays) ee.quaternionsArrays[Pe] = this._quaternionsArrays[Pe];
        return ee
      }
    }
    He.SnippetUrl = "https://snippet.babylonjs.com";
    var Xe, de, Ve = Ne(43e3);
    class Fe extends ye.d {
      _isShaderMaterial(ee) {
        return !!ee && "ShaderMaterial" === ee.getClassName()
      }
      constructor(ee) {
        let Pe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ye = arguments.length > 5 ? arguments[5] : void 0,
          Ye = arguments.length > 6 ? arguments[6] : void 0,
          te = arguments.length > 7 ? arguments[7] : void 0;
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Pe, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = ye, this.useVertexAlpha = Ye, this.color = new Me.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Pe && (this.color = Pe.color.clone(), this.alpha = Pe.alpha, this.useVertexColor = Pe.useVertexColor, this.useVertexAlpha = Pe.useVertexAlpha), this.intersectionThreshold = .1;
        const le = {
          attributes: [qe.o.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? le.defines.push("#define VERTEXALPHA") : le.needAlphaBlending = !1, this.useVertexColor ? (le.defines.push("#define VERTEXCOLOR"), le.attributes.push(qe.o.ColorKind)) : (le.uniforms.push("color"), this._color4 = new Me.f), te) this.material = te;
        else {
          this.W4().IH().isWebGPU && !Fe.ForceGLSL && (this._shaderLanguage = 1), le.shaderLanguage = this._shaderLanguage, le.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Ne.e(404).then((() => Ne(55983))), Ne.e(407).then((() => Ne(55988)))]) : await Promise.all([Ne.e(394).then((() => Ne(55997))), Ne.e(397).then((() => Ne(56005)))])
          };
          const ee = new He("colorShader", this.W4(), "color", le, !1);
          ee.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ee)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ee) {
        const Pe = this.material;
        if (Pe === ee) return;
        const Ne = Pe && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ee), Ne && Pe?.dispose()
      }
      _setInternalMaterial(ee) {
        this._setMaterial(ee), this.material && (this.material.fillMode = te.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ee) {}
      _bind(ee, Pe) {
        if (!this._geometry) return this;
        const Ne = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Pe, Ne) : this._geometry._bind(Pe, Ne, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ee,
            g: Pe,
            b: Ne
          } = this.color;
          this._color4.set(ee, Pe, Ne, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ee, Pe, Ne) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Me = this.W4().IH();
        return this._unIndexed ? Me.drawArraysType(te.d.LineListDrawMode, ee.verticesStart, ee.verticesCount, Ne) : Me.drawElementsType(te.d.LineListDrawMode, ee.indexStart, ee.indexCount, Ne), this
      }
      dispose(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Pe) && this.material?.dispose(!1, !1, !0), super.dispose(ee)
      }
      clone(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        if (Pe && void 0 === Pe._addToSceneRootNodes) {
          const Ne = Pe;
          return Ne.source = this, new Fe(ee, this.W4(), Ne.parent, Ne.source, Ne.doNotCloneChildren)
        }
        return new Fe(ee, this.W4(), Pe, this, Ne)
      }
      createInstance(ee) {
        const Pe = new Se(ee, this);
        if (this.Rqe) {
          Pe.Rqe = {};
          for (const ee in this.Rqe) Pe.Rqe[ee] = this.Rqe[ee]
        }
        return Pe
      }
      serialize(ee) {
        super.serialize(ee), ee.color = this.color.wNe(), ee.alpha = this.alpha
      }
      static Parse(ee, Pe) {
        const Ne = new Fe(ee.name, Pe);
        return Ne.color = Me.d.FromArray(ee.color), Ne.alpha = ee.alpha, Ne
      }
    }
    Fe.ForceGLSL = !1;
    class Se extends Ye.d {
      constructor(ee, Pe) {
        super(ee, Pe), this.intersectionThreshold = Pe.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Ze = !1;

    function je() {
      Ze || (Ze = !0, ye.d._LinesMeshParser = (ee, Pe) => Fe.Parse(ee, Pe))
    }(Xe = Fe.prototype).enableEdgesRendering ?? (Xe.enableEdgesRendering = (0, Ve.k)("LinesMesh", "enableEdgesRendering")), (de = Se.prototype).enableEdgesRendering ?? (de.enableEdgesRendering = (0, Ve.k)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);