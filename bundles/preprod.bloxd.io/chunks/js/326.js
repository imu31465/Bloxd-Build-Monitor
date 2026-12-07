export const id = 326;
export const ids = [326];
export const modules = {
  44397: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Jb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(44404),
      rb = Qb(44437),
      fb = Qb(44384),
      mb = Qb(44290);
    let Ab = (() => {
      var bb;
      let Lb, Qb, Sb, rb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = [],
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        gb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [];
      return bb = class {
        constructor() {
          this.keysUp = (0, Yb.l)(this, ib, [38]), this.keysUpward = ((0, Yb.l)(this, ab), (0, Yb.l)(this, lb, [33])), this.keysDown = ((0, Yb.l)(this, Nb), (0, Yb.l)(this, sb, [40])), this.keysDownward = ((0, Yb.l)(this, xb), (0, Yb.l)(this, zb, [34])), this.keysLeft = ((0, Yb.l)(this, Pb), (0, Yb.l)(this, gb, [37])), this.keysRight = ((0, Yb.l)(this, Jb), (0, Yb.l)(this, eb, [39])), this.rotationSpeed = ((0, Yb.l)(this, Kb), (0, Yb.l)(this, pb, .5)), this.keysRotateLeft = ((0, Yb.l)(this, Mb), (0, Yb.l)(this, ob, [])), this.keysRotateRight = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, [])), this.keysRotateUp = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, [])), this.keysRotateDown = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, [])), this._keys = ((0, Yb.l)(this, tb), new Array)
        }
        attachControl(bb) {
          bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.N_(), this._engine = this._scene.MG(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lb => {
            const Qb = Lb.event;
            if (!Qb.metaKey)
              if (Lb.type === fb.b.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Qb.keyCode) || -1 !== this.keysRotateLeft.indexOf(Qb.keyCode) || -1 !== this.keysRotateRight.indexOf(Qb.keyCode) || -1 !== this.keysRotateUp.indexOf(Qb.keyCode) || -1 !== this.keysRotateDown.indexOf(Qb.keyCode)) {
                  -1 === this._keys.indexOf(Qb.keyCode) && this._keys.push(Qb.keyCode), bb || Qb.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Qb.keyCode) || -1 !== this.keysRotateLeft.indexOf(Qb.keyCode) || -1 !== this.keysRotateRight.indexOf(Qb.keyCode) || -1 !== this.keysRotateUp.indexOf(Qb.keyCode) || -1 !== this.keysRotateDown.indexOf(Qb.keyCode)) {
              const Lb = this._keys.indexOf(Qb.keyCode);
              Lb >= 0 && this._keys.splice(Lb, 1), bb || Qb.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const bb = this.camera,
              Lb = bb.movement.input,
              Qb = Lb.getEntry("keyboard", "translate"),
              Yb = Lb.getEntry("keyboard", "rotate"),
              Vb = Yb?.sensitivity ?? 1,
              Sb = bb._localDirection.vYb(0, 0, 0);
            for (let Hb = 0; Hb < this._keys.length; Hb++) {
              const Lb = this._keys[Hb]; - 1 !== this.keysLeft.indexOf(Lb) ? Sb.x -= 1 : -1 !== this.keysUp.indexOf(Lb) ? Sb.z += 1 : -1 !== this.keysRight.indexOf(Lb) ? Sb.x += 1 : -1 !== this.keysDown.indexOf(Lb) ? Sb.z -= 1 : -1 !== this.keysUpward.indexOf(Lb) ? Sb.y += 1 : -1 !== this.keysDownward.indexOf(Lb) ? Sb.y -= 1 : -1 !== this.keysRotateLeft.indexOf(Lb) ? Yb && (bb.cameraRotation.y -= this._getLocalRotation() * Vb) : -1 !== this.keysRotateRight.indexOf(Lb) ? Yb && (bb.cameraRotation.y += this._getLocalRotation() * Vb) : -1 !== this.keysRotateUp.indexOf(Lb) ? Yb && (bb.cameraRotation.x -= this._getLocalRotation() * Vb) : -1 !== this.keysRotateDown.indexOf(Lb) && Yb && (bb.cameraRotation.x += this._getLocalRotation() * Vb)
            }
            if (Qb && (0 !== Sb.x || 0 !== Sb.y || 0 !== Sb.z)) {
              const Lb = bb._computeLocalCameraSpeed() * (Qb.sensitivity ?? 1);
              Sb.normalize().scaleInPlace(Lb), bb.N_().useRightHandedSystem && (Sb.z *= -1), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), Hb.l.TransformNormalToRef(Sb, bb._cameraTransformMatrix, bb._transformedDirection), bb.cameraDirection.addInPlace(bb._transformedDirection)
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
          const bb = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * bb
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysUp" in bb,
            get: bb => bb.keysUp,
            set: (bb, Lb) => {
              bb.keysUp = Lb
            }
          },
          metadata: Hb
        }, ib, ab), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysUpward" in bb,
            get: bb => bb.keysUpward,
            set: (bb, Lb) => {
              bb.keysUpward = Lb
            }
          },
          metadata: Hb
        }, lb, Nb), (0, Yb.i)(null, null, Sb, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysDown" in bb,
            get: bb => bb.keysDown,
            set: (bb, Lb) => {
              bb.keysDown = Lb
            }
          },
          metadata: Hb
        }, sb, xb), (0, Yb.i)(null, null, rb, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysDownward" in bb,
            get: bb => bb.keysDownward,
            set: (bb, Lb) => {
              bb.keysDownward = Lb
            }
          },
          metadata: Hb
        }, zb, Pb), (0, Yb.i)(null, null, Ab, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysLeft" in bb,
            get: bb => bb.keysLeft,
            set: (bb, Lb) => {
              bb.keysLeft = Lb
            }
          },
          metadata: Hb
        }, gb, Jb), (0, Yb.i)(null, null, Fb, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRight" in bb,
            get: bb => bb.keysRight,
            set: (bb, Lb) => {
              bb.keysRight = Lb
            }
          },
          metadata: Hb
        }, eb, Kb), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: bb => "rotationSpeed" in bb,
            get: bb => bb.rotationSpeed,
            set: (bb, Lb) => {
              bb.rotationSpeed = Lb
            }
          },
          metadata: Hb
        }, pb, Mb), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRotateLeft" in bb,
            get: bb => bb.keysRotateLeft,
            set: (bb, Lb) => {
              bb.keysRotateLeft = Lb
            }
          },
          metadata: Hb
        }, ob, jb), (0, Yb.i)(null, null, Gb, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRotateRight" in bb,
            get: bb => bb.keysRotateRight,
            set: (bb, Lb) => {
              bb.keysRotateRight = Lb
            }
          },
          metadata: Hb
        }, Ib, Eb), (0, Yb.i)(null, null, Tb, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRotateUp" in bb,
            get: bb => bb.keysRotateUp,
            set: (bb, Lb) => {
              bb.keysRotateUp = Lb
            }
          },
          metadata: Hb
        }, Ob, Bb), (0, Yb.i)(null, null, kb, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: bb => "keysRotateDown" in bb,
            get: bb => bb.keysRotateDown,
            set: (bb, Lb) => {
              bb.keysRotateDown = Lb
            }
          },
          metadata: Hb
        }, hb, tb), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb
    })();
    rb.b.FreeCameraKeyboardMoveInput = Ab;
    var Fb = Qb(40655),
      wb = Qb(44382);
    let Xb = (() => {
      var bb;
      let Lb, Qb, Hb = [],
        Sb = [],
        rb = [],
        fb = [];
      return bb = class {
        _applyPointerRotation(bb, Lb) {
          this._pointerConditions.button = this._currentActiveButton;
          const Qb = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!Qb || "rotate" !== Qb.interaction) return;
          const Yb = Qb.zLb ?? Qb.sensitivity ?? 1 / this.angularSensibility,
            Vb = Qb.PLb ?? Qb.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += bb * Yb, this.camera.cameraRotation.x += Lb * Vb
        }
        constructor() {
          let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = bb, this.buttons = (0, Yb.l)(this, Hb, [0, 1, 2]), this.angularSensibility = ((0, Yb.l)(this, Sb), (0, Yb.l)(this, rb, 2e3)), this._pointerInput = (0, Yb.l)(this, fb), this._previousPosition = null, this.onPointerMovedObservable = new Fb.c, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(bb) {
          bb = mb.g.BackCompatCameraNoPreventDefault(arguments);
          const Lb = this.camera.MG(),
            Qb = Lb.getInputElement();
          this._pointerInput || (this._pointerInput = Yb => {
            const Vb = Yb.event,
              Hb = "touch" === Vb.pointerType;
            if (!this.touchEnabled && Hb) return;
            if (Yb.type !== wb.c.POINTERMOVE && -1 === this.buttons.indexOf(Vb.button)) return;
            const Sb = Vb.target;
            if (Yb.type === wb.c.POINTERDOWN) {
              if (Hb && -1 !== this._activePointerId || !Hb && -1 !== this._currentActiveButton) return;
              this._activePointerId = Vb.pointerId;
              try {
                Sb?.setPointerCapture(Vb.pointerId)
              } catch (rb) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Vb.button), this._previousPosition = {
                x: Vb.clientX,
                y: Vb.clientY
              }, bb || (Vb.preventDefault(), Qb && Qb.focus()), Lb.isPointerLock && this._onMouseMove && this._onMouseMove(Yb.event)
            } else if (Yb.type === wb.c.POINTERUP) {
              if (Hb && this._activePointerId !== Vb.pointerId || !Hb && this._currentActiveButton !== Vb.button) return;
              try {
                Sb?.releasePointerCapture(Vb.pointerId)
              } catch (rb) {}
              this._currentActiveButton = -1, this._previousPosition = null, bb || Vb.preventDefault(), this._activePointerId = -1
            } else if (Yb.type === wb.c.POINTERMOVE && (this._activePointerId === Vb.pointerId || !Hb))
              if (Lb.isPointerLock && this._onMouseMove) this._onMouseMove(Yb.event);
              else if (this._previousPosition) {
              const Lb = this.camera._calculateHandednessMultiplier(),
                Qb = (Vb.clientX - this._previousPosition.x) * Lb,
                Yb = (Vb.clientY - this._previousPosition.y) * Lb;
              this._allowCameraRotation && this._applyPointerRotation(Qb, Yb), this.onPointerMovedObservable.notifyObservers({
                offsetX: Qb,
                offsetY: Yb
              }), this._previousPosition = {
                x: Vb.clientX,
                y: Vb.clientY
              }, bb || Vb.preventDefault()
            }
          }), this._onMouseMove = Qb => {
            if (!Lb.isPointerLock) return;
            const Yb = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(Qb.movementX * Yb, Qb.movementY * Yb), this._previousPosition = null, bb || Qb.preventDefault()
          }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._pointerInput, wb.c.POINTERDOWN | wb.c.POINTERUP | wb.c.POINTERMOVE), Qb && (this._contextMenuBind = bb => this.onContextMenu(bb), Qb.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(bb) {
          bb.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const bb = this.camera.MG().getInputElement();
              bb && bb.removeEventListener("contextmenu", this._contextMenuBind)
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
        const mb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: bb => "buttons" in bb,
            get: bb => bb.buttons,
            set: (bb, Lb) => {
              bb.buttons = Lb
            }
          },
          metadata: mb
        }, Hb, Sb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: bb => "angularSensibility" in bb,
            get: bb => bb.angularSensibility,
            set: (bb, Lb) => {
              bb.angularSensibility = Lb
            }
          },
          metadata: mb
        }, rb, fb), mb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mb
        })
      })(), bb
    })();
    rb.b.FreeCameraMouseInput = Xb;
    var Gb = Qb(44391);
    let Tb = (() => {
      var bb;
      let Lb, Qb, Hb, Sb = [],
        rb = [],
        fb = [],
        Ab = [],
        Xb = [],
        Tb = [];
      return bb = class {
        constructor() {
          this.wheelPrecisionX = (0, Yb.l)(this, Sb, 3), this.wheelPrecisionY = ((0, Yb.l)(this, rb), (0, Yb.l)(this, fb, 3)), this.wheelPrecisionZ = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Xb, 3)), this.onChangedObservable = ((0, Yb.l)(this, Tb), new Fb.c), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(bb) {
          bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lb => {
            if (Lb.type !== wb.c.POINTERWHEEL) return;
            const Qb = Lb.event,
              Yb = Qb.deltaMode === Gb.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * Yb * Qb.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Yb * Qb.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Yb * Qb.deltaZ / this._normalize, Qb.preventDefault && (bb || Qb.preventDefault())
          }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._wheel, wb.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const mb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelPrecisionX" in bb,
            get: bb => bb.wheelPrecisionX,
            set: (bb, Lb) => {
              bb.wheelPrecisionX = Lb
            }
          },
          metadata: mb
        }, Sb, rb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelPrecisionY" in bb,
            get: bb => bb.wheelPrecisionY,
            set: (bb, Lb) => {
              bb.wheelPrecisionY = Lb
            }
          },
          metadata: mb
        }, fb, Ab), (0, Yb.i)(null, null, Hb, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelPrecisionZ" in bb,
            get: bb => bb.wheelPrecisionZ,
            set: (bb, Lb) => {
              bb.wheelPrecisionZ = Lb
            }
          },
          metadata: mb
        }, Xb, Tb), mb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mb
        })
      })(), bb
    })();
    var kb;
    ! function(bb) {
      bb[bb.MoveRelative = 0] = "MoveRelative", bb[bb.RotateRelative = 1] = "RotateRelative", bb[bb.MoveScene = 2] = "MoveScene"
    }(kb || (kb = {}));
    let ib = (() => {
      var bb;
      let Lb, Qb, Sb, rb, fb, mb, Ab, Fb, wb, Xb = Tb,
        Gb = [];
      return bb = class extends Xb {
        constructor() {
          super(...arguments), this.camera = (0, Yb.l)(this, Gb), this._moveRelative = Hb.l.Zero(), this._rotateRelative = Hb.l.Zero(), this._moveScene = Hb.l.Zero(), this._wheelXAction = kb.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = kb.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(bb) {
          null === bb && this._wheelXAction !== kb.MoveRelative || (this._wheelXAction = kb.MoveRelative, this._wheelXActionCoordinate = bb)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== kb.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(bb) {
          null === bb && this._wheelYAction !== kb.MoveRelative || (this._wheelYAction = kb.MoveRelative, this._wheelYActionCoordinate = bb)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== kb.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(bb) {
          null === bb && this._wheelZAction !== kb.MoveRelative || (this._wheelZAction = kb.MoveRelative, this._wheelZActionCoordinate = bb)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== kb.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(bb) {
          null === bb && this._wheelXAction !== kb.RotateRelative || (this._wheelXAction = kb.RotateRelative, this._wheelXActionCoordinate = bb)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== kb.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(bb) {
          null === bb && this._wheelYAction !== kb.RotateRelative || (this._wheelYAction = kb.RotateRelative, this._wheelYActionCoordinate = bb)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== kb.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(bb) {
          null === bb && this._wheelZAction !== kb.RotateRelative || (this._wheelZAction = kb.RotateRelative, this._wheelZActionCoordinate = bb)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== kb.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(bb) {
          null === bb && this._wheelXAction !== kb.MoveScene || (this._wheelXAction = kb.MoveScene, this._wheelXActionCoordinate = bb)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== kb.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(bb) {
          null === bb && this._wheelYAction !== kb.MoveScene || (this._wheelYAction = kb.MoveScene, this._wheelYActionCoordinate = bb)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== kb.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(bb) {
          null === bb && this._wheelZAction !== kb.MoveScene || (this._wheelZAction = kb.MoveScene, this._wheelZActionCoordinate = bb)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== kb.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.sYb(0), this._rotateRelative.sYb(0), this._moveScene.sYb(0), this._updateCamera(), this.camera.N_().useRightHandedSystem && (this._moveRelative.z *= -1);
          const bb = Hb.c.Zero();
          this.camera.getViewMatrix().invertToRef(bb);
          const Lb = Hb.l.Zero();
          Hb.l.TransformNormalToRef(this._moveRelative, bb, Lb), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Lb), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(bb, Lb, Qb) {
          if (0 === bb) return;
          if (null === Lb || null === Qb) return;
          let Yb = null;
          switch (Lb) {
            case kb.MoveRelative:
              Yb = this._moveRelative;
              break;
            case kb.RotateRelative:
              Yb = this._rotateRelative;
              break;
            case kb.MoveScene:
              Yb = this._moveScene
          }
          switch (Qb) {
            case 0:
              Yb.set(bb, 0, 0);
              break;
            case 1:
              Yb.set(0, bb, 0);
              break;
            case 2:
              Yb.set(0, 0, bb)
          }
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelXMoveRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelXMoveRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, Qb, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelYMoveRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelYMoveRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, Sb, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelZMoveRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelZMoveRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, rb, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelXRotateRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelXRotateRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, fb, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelYRotateRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelYRotateRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, mb, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelZRotateRelative" in bb,
            set: (bb, Lb) => {
              bb.wheelZRotateRelative = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, Ab, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelXMoveScene" in bb,
            set: (bb, Lb) => {
              bb.wheelXMoveScene = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, Fb, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelYMoveScene" in bb,
            set: (bb, Lb) => {
              bb.wheelYMoveScene = Lb
            }
          },
          metadata: Hb
        }, null, Gb), (0, Yb.i)(bb, null, wb, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: bb => "wheelZMoveScene" in bb,
            set: (bb, Lb) => {
              bb.wheelZMoveScene = Lb
            }
          },
          metadata: Hb
        }, null, Gb), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb
    })();
    rb.b.FreeCameraMouseWheelInput = ib;
    let ab = (() => {
      var bb;
      let Lb, Qb, Sb = [],
        rb = [],
        fb = [],
        Ab = [];
      return bb = class {
        constructor() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = bb, this.touchAngularSensibility = (0, Yb.l)(this, Sb, 2e5), this.touchMoveSensibility = ((0, Yb.l)(this, rb), (0, Yb.l)(this, fb, 250)), this.singleFingerRotate = ((0, Yb.l)(this, Ab), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = mb.g.IsSafari()
        }
        attachControl(bb) {
          bb = mb.g.BackCompatCameraNoPreventDefault(arguments);
          let Lb = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = Qb => {
              const Yb = Qb.event,
                Vb = "mouse" === Yb.pointerType || this._isSafari && "undefined" === typeof Yb.pointerType;
              if (this.allowMouse || !Vb)
                if (Qb.type === wb.c.POINTERDOWN) {
                  if (bb || Yb.preventDefault(), this._pointerPressed.push(Yb.pointerId), 1 !== this._pointerPressed.length) return;
                  Lb = {
                    x: Yb.clientX,
                    y: Yb.clientY
                  }
                } else if (Qb.type === wb.c.POINTERUP) {
                bb || Yb.preventDefault();
                const Qb = this._pointerPressed.indexOf(Yb.pointerId);
                if (-1 === Qb) return;
                if (this._pointerPressed.splice(Qb, 1), 0 != Qb) return;
                Lb = null, this._offsetX = null, this._offsetY = null
              } else if (Qb.type === wb.c.POINTERMOVE) {
                if (bb || Yb.preventDefault(), !Lb) return;
                if (0 != this._pointerPressed.indexOf(Yb.pointerId)) return;
                this._offsetX = Yb.clientX - Lb.x, this._offsetY = -(Yb.clientY - Lb.y)
              }
            }), this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._pointerInput, wb.c.POINTERDOWN | wb.c.POINTERUP | wb.c.POINTERMOVE), this._onLostFocus) {
            const bb = this.camera.MG().getInputElement();
            bb && bb.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const bb = this.camera.MG().getInputElement();
              bb && bb.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const bb = this.camera,
            Lb = bb.movement.input,
            Qb = Lb.getEntry("touch", "rotate"),
            Yb = Lb.getEntry("touch", "translate"),
            Vb = bb._calculateHandednessMultiplier(),
            Sb = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (Qb) {
            const Lb = Qb.sensitivity ?? 1 / this.touchAngularSensibility;
            bb.cameraRotation.y = this._offsetX * Vb * Lb, Sb && (bb.cameraRotation.x = -this._offsetY * Vb * Lb)
          }
          if (!Sb && Yb) {
            const Lb = bb._computeLocalCameraSpeed(),
              Qb = Yb.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              Vb = Hb.h.jG[0];
            Vb.vYb(0, 0, Lb * this._offsetY * Qb), Hb.c.RotationYawPitchRollToRef(bb.rotation.y, bb.rotation.x, 0, bb._cameraRotationMatrix), Hb.l.TransformCoordinatesToRef(Vb, bb._cameraRotationMatrix, Vb), bb.cameraDirection.addInPlace(Vb)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: bb => "touchAngularSensibility" in bb,
            get: bb => bb.touchAngularSensibility,
            set: (bb, Lb) => {
              bb.touchAngularSensibility = Lb
            }
          },
          metadata: Hb
        }, Sb, rb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: bb => "touchMoveSensibility" in bb,
            get: bb => bb.touchMoveSensibility,
            set: (bb, Lb) => {
              bb.touchMoveSensibility = Lb
            }
          },
          metadata: Hb
        }, fb, Ab), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb
    })();
    rb.b.FreeCameraTouchInput = ab;
    var lb, Nb, sb, xb = Qb(44066);
    class zb extends rb.e {
      constructor(bb) {
        super(bb), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new Ab), this
      }
      addMouse() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new Xb(bb), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new ib, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new ab), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(lb = zb.prototype).addDeviceOrientation ?? (lb.addDeviceOrientation = (0, xb.e)("FreeCameraInputsManager", "addDeviceOrientation")), (Nb = zb.prototype).addVirtualJoystick ?? (Nb.addVirtualJoystick = (0, xb.e)("FreeCameraInputsManager", "addVirtualJoystick")), (sb = zb.prototype).addGamepad ?? (sb.addGamepad = (0, xb.e)("FreeCameraInputsManager", "addGamepad"));
    var Pb = Qb(44085),
      gb = Qb(40674);
    let Jb = (() => {
        var bb;
        let Lb, Qb, rb, fb, Ab = Sb.d,
          Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [],
          ib = [],
          ab = [];
        return bb = class extends Ab {
          get angularSensibility() {
            const bb = this.inputs.attached.mouse;
            return bb ? bb.angularSensibility : 0
          }
          set angularSensibility(bb) {
            const Lb = this.inputs.attached.mouse;
            Lb && (Lb.angularSensibility = bb)
          }
          get keysUp() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysUp : []
          }
          set keysUp(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysUp = bb)
          }
          get keysUpward() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysUpward : []
          }
          set keysUpward(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysUpward = bb)
          }
          get keysDown() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysDown : []
          }
          set keysDown(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysDown = bb)
          }
          get keysDownward() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysDownward : []
          }
          set keysDownward(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysDownward = bb)
          }
          get keysLeft() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysLeft : []
          }
          set keysLeft(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysLeft = bb)
          }
          get keysRight() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRight : []
          }
          set keysRight(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRight = bb)
          }
          get keysRotateLeft() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRotateLeft : []
          }
          set keysRotateLeft(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRotateLeft = bb)
          }
          get keysRotateRight() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRotateRight : []
          }
          set keysRotateRight(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRotateRight = bb)
          }
          get keysRotateUp() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRotateUp : []
          }
          set keysRotateUp(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRotateUp = bb)
          }
          get keysRotateDown() {
            const bb = this.inputs.attached.keyboard;
            return bb ? bb.keysRotateDown : []
          }
          set keysRotateDown(bb) {
            const Lb = this.inputs.attached.keyboard;
            Lb && (Lb.keysRotateDown = bb)
          }
          constructor(bb, Lb, Qb) {
            var Vb;
            super(bb, Lb, Qb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Vb = this, this.ellipsoid = (0, Yb.l)(this, Fb, new Hb.l(.5, 1, .5)), this.ellipsoidOffset = ((0, Yb.l)(this, wb), (0, Yb.l)(this, Xb, new Hb.l(0, 0, 0))), this.checkCollisions = ((0, Yb.l)(this, Gb), (0, Yb.l)(this, Tb, !1)), this.applyGravity = ((0, Yb.l)(this, kb), (0, Yb.l)(this, ib, !1)), this.inputs = (0, Yb.l)(this, ab), this._needMoveForGravity = !1, this._oldPosition = Hb.l.Zero(), this._diffPosition = Hb.l.Zero(), this._newPosition = Hb.l.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(bb, Lb) {
              let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Vb._newPosition.qD(Lb), Vb._newPosition.subtractToRef(Vb._oldPosition, Vb._diffPosition), Vb._diffPosition.length() > Pb.e.CollisionsEpsilon && (Vb.position.addToRef(Vb._diffPosition, Vb._deferredPositionUpdate), Vb._deferOnly ? Vb._deferredUpdated = !0 : Vb.position.qD(Vb._deferredPositionUpdate), Vb.Mw && Qb && Vb.Mw(Qb))
            }, this.inputs = new zb(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(bb, Lb) {
            Lb = mb.g.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Lb)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Hb.l(0, 0, 0), this.cameraRotation = new Hb.i(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(bb) {
            this._collisionMask = isNaN(bb) ? -1 : bb
          }
          _collideWithWorld(bb) {
            let Lb;
            Lb = this.parent ? Hb.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Lb.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const Qb = this.N_().collisionCoordinator;
            this._collider || (this._collider = Qb.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let Yb = bb;
            this.applyGravity && (Yb = bb.add(this.N_().gravity)), Qb.getNewPosition(this._oldPosition, Yb, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Hb.l.Zero(), this._transformedDirection = Hb.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(bb) {
            this._needMoveForGravity = bb
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.N_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ab[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.A)()], Qb = [(0, Vb.A)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: bb => "ellipsoid" in bb,
              get: bb => bb.ellipsoid,
              set: (bb, Lb) => {
                bb.ellipsoid = Lb
              }
            },
            metadata: Hb
          }, Fb, wb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: bb => "ellipsoidOffset" in bb,
              get: bb => bb.ellipsoidOffset,
              set: (bb, Lb) => {
                bb.ellipsoidOffset = Lb
              }
            },
            metadata: Hb
          }, Xb, Gb), (0, Yb.i)(null, null, rb, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: bb => "checkCollisions" in bb,
              get: bb => bb.checkCollisions,
              set: (bb, Lb) => {
                bb.checkCollisions = Lb
              }
            },
            metadata: Hb
          }, Tb, kb), (0, Yb.i)(null, null, fb, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: bb => "applyGravity" in bb,
              get: bb => bb.applyGravity,
              set: (bb, Lb) => {
                bb.applyGravity = Lb
              }
            },
            metadata: Hb
          }, ib, ab), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      eb = !1;
    eb || (eb = !0, (0, gb.e)("BABYLON.FreeCamera", Jb))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);