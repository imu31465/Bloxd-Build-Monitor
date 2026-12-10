export const id = 300;
export const ids = [300];
export const modules = {
  41552: (ff, tf, If) => {
    If.d(tf, {
      b: () => Bf
    });
    var bf = If(41363),
      ef = If(41365),
      Lf = If(41332),
      nf = If(41559),
      Ef = If(41603),
      af = If(41519),
      df = If(41438);
    let sf = (() => {
      var ff;
      let tf, If, nf, Ef, sf, Df, zf, uf, Xf, of, Cf, wf = [],
        Uf = [],
        Jf = [],
        rf = [],
        Tf = [],
        Of = [],
        kf = [],
        Kf = [],
        lf = [],
        Bf = [],
        Qf = [],
        Yf = [],
        Af = [],
        Sf = [],
        Vf = [],
        jf = [],
        Rf = [],
        Pf = [],
        yf = [],
        mf = [],
        hf = [],
        vf = [];
      return ff = class {
        constructor() {
          this.keysUp = (0, bf.l)(this, wf, [38]), this.keysUpward = ((0, bf.l)(this, Uf), (0, bf.l)(this, Jf, [33])), this.keysDown = ((0, bf.l)(this, rf), (0, bf.l)(this, Tf, [40])), this.keysDownward = ((0, bf.l)(this, Of), (0, bf.l)(this, kf, [34])), this.keysLeft = ((0, bf.l)(this, Kf), (0, bf.l)(this, lf, [37])), this.keysRight = ((0, bf.l)(this, Bf), (0, bf.l)(this, Qf, [39])), this.rotationSpeed = ((0, bf.l)(this, Yf), (0, bf.l)(this, Af, .5)), this.keysRotateLeft = ((0, bf.l)(this, Sf), (0, bf.l)(this, Vf, [])), this.keysRotateRight = ((0, bf.l)(this, jf), (0, bf.l)(this, Rf, [])), this.keysRotateUp = ((0, bf.l)(this, Pf), (0, bf.l)(this, yf, [])), this.keysRotateDown = ((0, bf.l)(this, mf), (0, bf.l)(this, hf, [])), this._keys = ((0, bf.l)(this, vf), new Array)
        }
        attachControl(ff) {
          ff = df.d.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pW(), this._engine = this._scene.mC(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((tf => {
            const If = tf.event;
            if (!If.metaKey)
              if (tf.type === af.c.KEYDOWN) {
                if (-1 !== this.keysUp.indexOf(If.keyCode) || -1 !== this.keysDown.indexOf(If.keyCode) || -1 !== this.keysLeft.indexOf(If.keyCode) || -1 !== this.keysRight.indexOf(If.keyCode) || -1 !== this.keysUpward.indexOf(If.keyCode) || -1 !== this.keysDownward.indexOf(If.keyCode) || -1 !== this.keysRotateLeft.indexOf(If.keyCode) || -1 !== this.keysRotateRight.indexOf(If.keyCode) || -1 !== this.keysRotateUp.indexOf(If.keyCode) || -1 !== this.keysRotateDown.indexOf(If.keyCode)) {
                  -1 === this._keys.indexOf(If.keyCode) && this._keys.push(If.keyCode), ff || If.preventDefault()
                }
              } else if (-1 !== this.keysUp.indexOf(If.keyCode) || -1 !== this.keysDown.indexOf(If.keyCode) || -1 !== this.keysLeft.indexOf(If.keyCode) || -1 !== this.keysRight.indexOf(If.keyCode) || -1 !== this.keysUpward.indexOf(If.keyCode) || -1 !== this.keysDownward.indexOf(If.keyCode) || -1 !== this.keysRotateLeft.indexOf(If.keyCode) || -1 !== this.keysRotateRight.indexOf(If.keyCode) || -1 !== this.keysRotateUp.indexOf(If.keyCode) || -1 !== this.keysRotateDown.indexOf(If.keyCode)) {
              const tf = this._keys.indexOf(If.keyCode);
              tf >= 0 && this._keys.splice(tf, 1), ff || If.preventDefault()
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ff = this.camera,
              tf = ff.movement.input,
              If = tf.getEntry("keyboard", "translate"),
              bf = tf.getEntry("keyboard", "rotate"),
              ef = bf?.sensitivity ?? 1,
              nf = ff._localDirection.Ptf(0, 0, 0);
            for (let Lf = 0; Lf < this._keys.length; Lf++) {
              const tf = this._keys[Lf]; - 1 !== this.keysLeft.indexOf(tf) ? nf.x -= 1 : -1 !== this.keysUp.indexOf(tf) ? nf.z += 1 : -1 !== this.keysRight.indexOf(tf) ? nf.x += 1 : -1 !== this.keysDown.indexOf(tf) ? nf.z -= 1 : -1 !== this.keysUpward.indexOf(tf) ? nf.y += 1 : -1 !== this.keysDownward.indexOf(tf) ? nf.y -= 1 : -1 !== this.keysRotateLeft.indexOf(tf) ? bf && (ff.cameraRotation.y -= this._getLocalRotation() * ef) : -1 !== this.keysRotateRight.indexOf(tf) ? bf && (ff.cameraRotation.y += this._getLocalRotation() * ef) : -1 !== this.keysRotateUp.indexOf(tf) ? bf && (ff.cameraRotation.x -= this._getLocalRotation() * ef) : -1 !== this.keysRotateDown.indexOf(tf) && bf && (ff.cameraRotation.x += this._getLocalRotation() * ef)
            }
            if (If && (0 !== nf.x || 0 !== nf.y || 0 !== nf.z)) {
              const tf = ff._computeLocalCameraSpeed() * (If.sensitivity ?? 1);
              nf.normalize().scaleInPlace(tf), ff.pW().useRightHandedSystem && (nf.z *= -1), ff.getViewMatrix().invertToRef(ff._cameraTransformMatrix), Lf.o.TransformNormalToRef(nf, ff._cameraTransformMatrix, ff._transformedDirection), ff.cameraDirection.addInPlace(ff._transformedDirection)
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
          const ff = this.camera._calculateHandednessMultiplier();
          return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ff
        }
      }, (() => {
        const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, ef.J)()], If = [(0, ef.J)()], nf = [(0, ef.J)()], Ef = [(0, ef.J)()], sf = [(0, ef.J)()], Df = [(0, ef.J)()], zf = [(0, ef.J)()], uf = [(0, ef.J)()], Xf = [(0, ef.J)()], of = [(0, ef.J)()], Cf = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysUp" in ff,
            get: ff => ff.keysUp,
            set: (ff, tf) => {
              ff.keysUp = tf
            }
          },
          metadata: Lf
        }, wf, Uf), (0, bf.j)(null, null, If, {
          kind: "field",
          name: "keysUpward",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysUpward" in ff,
            get: ff => ff.keysUpward,
            set: (ff, tf) => {
              ff.keysUpward = tf
            }
          },
          metadata: Lf
        }, Jf, rf), (0, bf.j)(null, null, nf, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysDown" in ff,
            get: ff => ff.keysDown,
            set: (ff, tf) => {
              ff.keysDown = tf
            }
          },
          metadata: Lf
        }, Tf, Of), (0, bf.j)(null, null, Ef, {
          kind: "field",
          name: "keysDownward",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysDownward" in ff,
            get: ff => ff.keysDownward,
            set: (ff, tf) => {
              ff.keysDownward = tf
            }
          },
          metadata: Lf
        }, kf, Kf), (0, bf.j)(null, null, sf, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysLeft" in ff,
            get: ff => ff.keysLeft,
            set: (ff, tf) => {
              ff.keysLeft = tf
            }
          },
          metadata: Lf
        }, lf, Bf), (0, bf.j)(null, null, Df, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRight" in ff,
            get: ff => ff.keysRight,
            set: (ff, tf) => {
              ff.keysRight = tf
            }
          },
          metadata: Lf
        }, Qf, Yf), (0, bf.j)(null, null, zf, {
          kind: "field",
          name: "rotationSpeed",
          static: !1,
          private: !1,
          access: {
            has: ff => "rotationSpeed" in ff,
            get: ff => ff.rotationSpeed,
            set: (ff, tf) => {
              ff.rotationSpeed = tf
            }
          },
          metadata: Lf
        }, Af, Sf), (0, bf.j)(null, null, uf, {
          kind: "field",
          name: "keysRotateLeft",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRotateLeft" in ff,
            get: ff => ff.keysRotateLeft,
            set: (ff, tf) => {
              ff.keysRotateLeft = tf
            }
          },
          metadata: Lf
        }, Vf, jf), (0, bf.j)(null, null, Xf, {
          kind: "field",
          name: "keysRotateRight",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRotateRight" in ff,
            get: ff => ff.keysRotateRight,
            set: (ff, tf) => {
              ff.keysRotateRight = tf
            }
          },
          metadata: Lf
        }, Rf, Pf), (0, bf.j)(null, null, of, {
          kind: "field",
          name: "keysRotateUp",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRotateUp" in ff,
            get: ff => ff.keysRotateUp,
            set: (ff, tf) => {
              ff.keysRotateUp = tf
            }
          },
          metadata: Lf
        }, yf, mf), (0, bf.j)(null, null, Cf, {
          kind: "field",
          name: "keysRotateDown",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRotateDown" in ff,
            get: ff => ff.keysRotateDown,
            set: (ff, tf) => {
              ff.keysRotateDown = tf
            }
          },
          metadata: Lf
        }, hf, vf), Lf && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lf
        })
      })(), ff
    })();
    Ef.b.FreeCameraKeyboardMoveInput = sf;
    var Df = If(41167),
      zf = If(41514);
    let uf = (() => {
      var ff;
      let tf, If, Lf = [],
        nf = [],
        Ef = [],
        af = [];
      return ff = class {
        _applyPointerRotation(ff, tf) {
          this._pointerConditions.button = this._currentActiveButton;
          const If = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
          if (!If || "rotate" !== If.interaction) return;
          const bf = If.lN ?? If.sensitivity ?? 1 / this.angularSensibility,
            ef = If.yN ?? If.sensitivity ?? 1 / this.angularSensibility;
          this.camera.cameraRotation.y += ff * bf, this.camera.cameraRotation.x += tf * ef
        }
        constructor() {
          let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          this.touchEnabled = ff, this.buttons = (0, bf.l)(this, Lf, [0, 1, 2]), this.angularSensibility = ((0, bf.l)(this, nf), (0, bf.l)(this, Ef, 2e3)), this._pointerInput = (0, bf.l)(this, af), this._previousPosition = null, this.onPointerMovedObservable = new Df.e, this._allowCameraRotation = !0, this._currentActiveButton = -1, this._activePointerId = -1, this._pointerConditions = {}
        }
        attachControl(ff) {
          ff = df.d.BackCompatCameraNoPreventDefault(arguments);
          const tf = this.camera.mC(),
            If = tf.getInputElement();
          this._pointerInput || (this._pointerInput = bf => {
            const ef = bf.event,
              Lf = "touch" === ef.pointerType;
            if (!this.touchEnabled && Lf) return;
            if (bf.type !== zf.c.POINTERMOVE && -1 === this.buttons.indexOf(ef.button)) return;
            const nf = ef.target;
            if (bf.type === zf.c.POINTERDOWN) {
              if (Lf && -1 !== this._activePointerId || !Lf && -1 !== this._currentActiveButton) return;
              this._activePointerId = ef.pointerId;
              try {
                nf?.setPointerCapture(ef.pointerId)
              } catch (Ef) {} - 1 === this._currentActiveButton && (this._currentActiveButton = ef.button), this._previousPosition = {
                x: ef.clientX,
                y: ef.clientY
              }, ff || (ef.preventDefault(), If && If.focus()), tf.isPointerLock && this._onMouseMove && this._onMouseMove(bf.event)
            } else if (bf.type === zf.c.POINTERUP) {
              if (Lf && this._activePointerId !== ef.pointerId || !Lf && this._currentActiveButton !== ef.button) return;
              try {
                nf?.releasePointerCapture(ef.pointerId)
              } catch (Ef) {}
              this._currentActiveButton = -1, this._previousPosition = null, ff || ef.preventDefault(), this._activePointerId = -1
            } else if (bf.type === zf.c.POINTERMOVE && (this._activePointerId === ef.pointerId || !Lf))
              if (tf.isPointerLock && this._onMouseMove) this._onMouseMove(bf.event);
              else if (this._previousPosition) {
              const tf = this.camera._calculateHandednessMultiplier(),
                If = (ef.clientX - this._previousPosition.x) * tf,
                bf = (ef.clientY - this._previousPosition.y) * tf;
              this._allowCameraRotation && this._applyPointerRotation(If, bf), this.onPointerMovedObservable.notifyObservers({
                offsetX: If,
                offsetY: bf
              }), this._previousPosition = {
                x: ef.clientX,
                y: ef.clientY
              }, ff || ef.preventDefault()
            }
          }), this._onMouseMove = If => {
            if (!tf.isPointerLock) return;
            const bf = this.camera._calculateHandednessMultiplier();
            this._applyPointerRotation(If.movementX * bf, If.movementY * bf), this._previousPosition = null, ff || If.preventDefault()
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, zf.c.POINTERDOWN | zf.c.POINTERUP | zf.c.POINTERMOVE), If && (this._contextMenuBind = ff => this.onContextMenu(ff), If.addEventListener("contextmenu", this._contextMenuBind, !1))
        }
        onContextMenu(ff) {
          ff.preventDefault()
        }
        detachControl() {
          if (this._observer) {
            if (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
              const ff = this.camera.mC().getInputElement();
              ff && ff.removeEventListener("contextmenu", this._contextMenuBind)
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
        const df = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, ef.J)()], If = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
          kind: "field",
          name: "buttons",
          static: !1,
          private: !1,
          access: {
            has: ff => "buttons" in ff,
            get: ff => ff.buttons,
            set: (ff, tf) => {
              ff.buttons = tf
            }
          },
          metadata: df
        }, Lf, nf), (0, bf.j)(null, null, If, {
          kind: "field",
          name: "angularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ff => "angularSensibility" in ff,
            get: ff => ff.angularSensibility,
            set: (ff, tf) => {
              ff.angularSensibility = tf
            }
          },
          metadata: df
        }, Ef, af), df && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: df
        })
      })(), ff
    })();
    Ef.b.FreeCameraMouseInput = uf;
    var Xf = If(41526);
    let of = (() => {
      var ff;
      let tf, If, Lf, nf = [],
        Ef = [],
        af = [],
        sf = [],
        uf = [],
        of = [];
      return ff = class {
        constructor() {
          this.wheelPrecisionX = (0, bf.l)(this, nf, 3), this.wheelPrecisionY = ((0, bf.l)(this, Ef), (0, bf.l)(this, af, 3)), this.wheelPrecisionZ = ((0, bf.l)(this, sf), (0, bf.l)(this, uf, 3)), this.onChangedObservable = ((0, bf.l)(this, of), new Df.e), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0, this._ffMultiplier = 12, this._normalize = 120
        }
        attachControl(ff) {
          ff = df.d.BackCompatCameraNoPreventDefault(arguments), this._wheel = tf => {
            if (tf.type !== zf.c.POINTERWHEEL) return;
            const If = tf.event,
              bf = If.deltaMode === Xf.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
            this._wheelDeltaX += this.wheelPrecisionX * bf * If.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * bf * If.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * bf * If.deltaZ / this._normalize, If.preventDefault && (ff || If.preventDefault())
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._wheel, zf.c.POINTERWHEEL)
        }
        detachControl() {
          this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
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
        const df = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, ef.J)()], If = [(0, ef.J)()], Lf = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
          kind: "field",
          name: "wheelPrecisionX",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelPrecisionX" in ff,
            get: ff => ff.wheelPrecisionX,
            set: (ff, tf) => {
              ff.wheelPrecisionX = tf
            }
          },
          metadata: df
        }, nf, Ef), (0, bf.j)(null, null, If, {
          kind: "field",
          name: "wheelPrecisionY",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelPrecisionY" in ff,
            get: ff => ff.wheelPrecisionY,
            set: (ff, tf) => {
              ff.wheelPrecisionY = tf
            }
          },
          metadata: df
        }, af, sf), (0, bf.j)(null, null, Lf, {
          kind: "field",
          name: "wheelPrecisionZ",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelPrecisionZ" in ff,
            get: ff => ff.wheelPrecisionZ,
            set: (ff, tf) => {
              ff.wheelPrecisionZ = tf
            }
          },
          metadata: df
        }, uf, of), df && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: df
        })
      })(), ff
    })();
    var Cf;
    ! function(ff) {
      ff[ff.MoveRelative = 0] = "MoveRelative", ff[ff.RotateRelative = 1] = "RotateRelative", ff[ff.MoveScene = 2] = "MoveScene"
    }(Cf || (Cf = {}));
    let wf = (() => {
      var ff;
      let tf, If, nf, Ef, af, df, sf, Df, zf, uf = of,
        Xf = [];
      return ff = class extends uf {
        constructor() {
          super(...arguments), this.camera = (0, bf.l)(this, Xf), this._moveRelative = Lf.o.Zero(), this._rotateRelative = Lf.o.Zero(), this._moveScene = Lf.o.Zero(), this._wheelXAction = Cf.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Cf.MoveRelative, this._wheelYActionCoordinate = 2, this._wheelZAction = null, this._wheelZActionCoordinate = null
        }
        getClassName() {
          return "FreeCameraMouseWheelInput"
        }
        set wheelXMoveRelative(ff) {
          null === ff && this._wheelXAction !== Cf.MoveRelative || (this._wheelXAction = Cf.MoveRelative, this._wheelXActionCoordinate = ff)
        }
        get wheelXMoveRelative() {
          return this._wheelXAction !== Cf.MoveRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveRelative(ff) {
          null === ff && this._wheelYAction !== Cf.MoveRelative || (this._wheelYAction = Cf.MoveRelative, this._wheelYActionCoordinate = ff)
        }
        get wheelYMoveRelative() {
          return this._wheelYAction !== Cf.MoveRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveRelative(ff) {
          null === ff && this._wheelZAction !== Cf.MoveRelative || (this._wheelZAction = Cf.MoveRelative, this._wheelZActionCoordinate = ff)
        }
        get wheelZMoveRelative() {
          return this._wheelZAction !== Cf.MoveRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXRotateRelative(ff) {
          null === ff && this._wheelXAction !== Cf.RotateRelative || (this._wheelXAction = Cf.RotateRelative, this._wheelXActionCoordinate = ff)
        }
        get wheelXRotateRelative() {
          return this._wheelXAction !== Cf.RotateRelative ? null : this._wheelXActionCoordinate
        }
        set wheelYRotateRelative(ff) {
          null === ff && this._wheelYAction !== Cf.RotateRelative || (this._wheelYAction = Cf.RotateRelative, this._wheelYActionCoordinate = ff)
        }
        get wheelYRotateRelative() {
          return this._wheelYAction !== Cf.RotateRelative ? null : this._wheelYActionCoordinate
        }
        set wheelZRotateRelative(ff) {
          null === ff && this._wheelZAction !== Cf.RotateRelative || (this._wheelZAction = Cf.RotateRelative, this._wheelZActionCoordinate = ff)
        }
        get wheelZRotateRelative() {
          return this._wheelZAction !== Cf.RotateRelative ? null : this._wheelZActionCoordinate
        }
        set wheelXMoveScene(ff) {
          null === ff && this._wheelXAction !== Cf.MoveScene || (this._wheelXAction = Cf.MoveScene, this._wheelXActionCoordinate = ff)
        }
        get wheelXMoveScene() {
          return this._wheelXAction !== Cf.MoveScene ? null : this._wheelXActionCoordinate
        }
        set wheelYMoveScene(ff) {
          null === ff && this._wheelYAction !== Cf.MoveScene || (this._wheelYAction = Cf.MoveScene, this._wheelYActionCoordinate = ff)
        }
        get wheelYMoveScene() {
          return this._wheelYAction !== Cf.MoveScene ? null : this._wheelYActionCoordinate
        }
        set wheelZMoveScene(ff) {
          null === ff && this._wheelZAction !== Cf.MoveScene || (this._wheelZAction = Cf.MoveScene, this._wheelZActionCoordinate = ff)
        }
        get wheelZMoveScene() {
          return this._wheelZAction !== Cf.MoveScene ? null : this._wheelZActionCoordinate
        }
        checkInputs() {
          if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
          this._moveRelative.YM(0), this._rotateRelative.YM(0), this._moveScene.YM(0), this._updateCamera(), this.camera.pW().useRightHandedSystem && (this._moveRelative.z *= -1);
          const ff = Lf.e.Zero();
          this.camera.getViewMatrix().invertToRef(ff);
          const tf = Lf.o.Zero();
          Lf.o.TransformNormalToRef(this._moveRelative, ff, tf), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(tf), this.camera.cameraDirection.addInPlace(this._moveScene), super.checkInputs()
        }
        _updateCamera() {
          this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._wheelZActionCoordinate)
        }
        _updateCameraProperty(ff, tf, If) {
          if (0 === ff) return;
          if (null === tf || null === If) return;
          let bf = null;
          switch (tf) {
            case Cf.MoveRelative:
              bf = this._moveRelative;
              break;
            case Cf.RotateRelative:
              bf = this._rotateRelative;
              break;
            case Cf.MoveScene:
              bf = this._moveScene
          }
          switch (If) {
            case 0:
              bf.set(ff, 0, 0);
              break;
            case 1:
              bf.set(0, ff, 0);
              break;
            case 2:
              bf.set(0, 0, ff)
          }
        }
      }, (() => {
        const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(uf[Symbol.metadata] ?? null) : void 0;
        tf = [(0, ef.J)()], If = [(0, ef.J)()], nf = [(0, ef.J)()], Ef = [(0, ef.J)()], af = [(0, ef.J)()], df = [(0, ef.J)()], sf = [(0, ef.J)()], Df = [(0, ef.J)()], zf = [(0, ef.J)()], (0, bf.j)(ff, null, tf, {
          kind: "setter",
          name: "wheelXMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelXMoveRelative" in ff,
            set: (ff, tf) => {
              ff.wheelXMoveRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, If, {
          kind: "setter",
          name: "wheelYMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelYMoveRelative" in ff,
            set: (ff, tf) => {
              ff.wheelYMoveRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, nf, {
          kind: "setter",
          name: "wheelZMoveRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelZMoveRelative" in ff,
            set: (ff, tf) => {
              ff.wheelZMoveRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, Ef, {
          kind: "setter",
          name: "wheelXRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelXRotateRelative" in ff,
            set: (ff, tf) => {
              ff.wheelXRotateRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, af, {
          kind: "setter",
          name: "wheelYRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelYRotateRelative" in ff,
            set: (ff, tf) => {
              ff.wheelYRotateRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, df, {
          kind: "setter",
          name: "wheelZRotateRelative",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelZRotateRelative" in ff,
            set: (ff, tf) => {
              ff.wheelZRotateRelative = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, sf, {
          kind: "setter",
          name: "wheelXMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelXMoveScene" in ff,
            set: (ff, tf) => {
              ff.wheelXMoveScene = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, Df, {
          kind: "setter",
          name: "wheelYMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelYMoveScene" in ff,
            set: (ff, tf) => {
              ff.wheelYMoveScene = tf
            }
          },
          metadata: Lf
        }, null, Xf), (0, bf.j)(ff, null, zf, {
          kind: "setter",
          name: "wheelZMoveScene",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelZMoveScene" in ff,
            set: (ff, tf) => {
              ff.wheelZMoveScene = tf
            }
          },
          metadata: Lf
        }, null, Xf), Lf && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lf
        })
      })(), ff
    })();
    Ef.b.FreeCameraMouseWheelInput = wf;
    let Uf = (() => {
      var ff;
      let tf, If, nf = [],
        Ef = [],
        af = [],
        sf = [];
      return ff = class {
        constructor() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          this.allowMouse = ff, this.touchAngularSensibility = (0, bf.l)(this, nf, 2e5), this.touchMoveSensibility = ((0, bf.l)(this, Ef), (0, bf.l)(this, af, 250)), this.singleFingerRotate = ((0, bf.l)(this, sf), !1), this._offsetX = null, this._offsetY = null, this._pointerPressed = new Array, this._isSafari = df.d.IsSafari()
        }
        attachControl(ff) {
          ff = df.d.BackCompatCameraNoPreventDefault(arguments);
          let tf = null;
          if (void 0 === this._pointerInput && (this._onLostFocus = () => {
              this._offsetX = null, this._offsetY = null
            }, this._pointerInput = If => {
              const bf = If.event,
                ef = "mouse" === bf.pointerType || this._isSafari && "undefined" === typeof bf.pointerType;
              if (this.allowMouse || !ef)
                if (If.type === zf.c.POINTERDOWN) {
                  if (ff || bf.preventDefault(), this._pointerPressed.push(bf.pointerId), 1 !== this._pointerPressed.length) return;
                  tf = {
                    x: bf.clientX,
                    y: bf.clientY
                  }
                } else if (If.type === zf.c.POINTERUP) {
                ff || bf.preventDefault();
                const If = this._pointerPressed.indexOf(bf.pointerId);
                if (-1 === If) return;
                if (this._pointerPressed.splice(If, 1), 0 != If) return;
                tf = null, this._offsetX = null, this._offsetY = null
              } else if (If.type === zf.c.POINTERMOVE) {
                if (ff || bf.preventDefault(), !tf) return;
                if (0 != this._pointerPressed.indexOf(bf.pointerId)) return;
                this._offsetX = bf.clientX - tf.x, this._offsetY = -(bf.clientY - tf.y)
              }
            }), this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, zf.c.POINTERDOWN | zf.c.POINTERUP | zf.c.POINTERMOVE), this._onLostFocus) {
            const ff = this.camera.mC().getInputElement();
            ff && ff.addEventListener("blur", this._onLostFocus)
          }
        }
        detachControl() {
          if (this._pointerInput) {
            if (this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
              const ff = this.camera.mC().getInputElement();
              ff && ff.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
            }
            this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
          }
        }
        checkInputs() {
          if (null === this._offsetX || null === this._offsetY) return;
          if (0 === this._offsetX && 0 === this._offsetY) return;
          const ff = this.camera,
            tf = ff.movement.input,
            If = tf.getEntry("touch", "rotate"),
            bf = tf.getEntry("touch", "translate"),
            ef = ff._calculateHandednessMultiplier(),
            nf = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
          if (If) {
            const tf = If.sensitivity ?? 1 / this.touchAngularSensibility;
            ff.cameraRotation.y = this._offsetX * ef * tf, nf && (ff.cameraRotation.x = -this._offsetY * ef * tf)
          }
          if (!nf && bf) {
            const tf = ff._computeLocalCameraSpeed(),
              If = bf.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
              ef = Lf.l.Wk[0];
            ef.Ptf(0, 0, tf * this._offsetY * If), Lf.e.RotationYawPitchRollToRef(ff.rotation.y, ff.rotation.x, 0, ff._cameraRotationMatrix), Lf.o.TransformCoordinatesToRef(ef, ff._cameraRotationMatrix, ef), ff.cameraDirection.addInPlace(ef)
          }
        }
        getClassName() {
          return "FreeCameraTouchInput"
        }
        getSimpleName() {
          return "touch"
        }
      }, (() => {
        const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, ef.J)()], If = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
          kind: "field",
          name: "touchAngularSensibility",
          static: !1,
          private: !1,
          access: {
            has: ff => "touchAngularSensibility" in ff,
            get: ff => ff.touchAngularSensibility,
            set: (ff, tf) => {
              ff.touchAngularSensibility = tf
            }
          },
          metadata: Lf
        }, nf, Ef), (0, bf.j)(null, null, If, {
          kind: "field",
          name: "touchMoveSensibility",
          static: !1,
          private: !1,
          access: {
            has: ff => "touchMoveSensibility" in ff,
            get: ff => ff.touchMoveSensibility,
            set: (ff, tf) => {
              ff.touchMoveSensibility = tf
            }
          },
          metadata: Lf
        }, af, sf), Lf && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lf
        })
      })(), ff
    })();
    Ef.b.FreeCameraTouchInput = Uf;
    var Jf, rf, Tf, Of = If(41225);
    class kf extends Ef.d {
      constructor(ff) {
        super(ff), this._mouseInput = null, this._mouseWheelInput = null
      }
      addKeyboard() {
        return this.add(new sf), this
      }
      addMouse() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._mouseInput || (this._mouseInput = new uf(ff), this.add(this._mouseInput)), this
      }
      removeMouse() {
        return this._mouseInput && this.remove(this._mouseInput), this
      }
      addMouseWheel() {
        return this._mouseWheelInput || (this._mouseWheelInput = new wf, this.add(this._mouseWheelInput)), this
      }
      removeMouseWheel() {
        return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
      }
      addTouch() {
        return this.add(new Uf), this
      }
      clear() {
        super.clear(), this._mouseInput = null
      }
    }(Jf = kf.prototype).addDeviceOrientation ?? (Jf.addDeviceOrientation = (0, Of.f)("FreeCameraInputsManager", "addDeviceOrientation")), (rf = kf.prototype).addVirtualJoystick ?? (rf.addVirtualJoystick = (0, Of.f)("FreeCameraInputsManager", "addVirtualJoystick")), (Tf = kf.prototype).addGamepad ?? (Tf.addGamepad = (0, Of.f)("FreeCameraInputsManager", "addGamepad"));
    var Kf = If(41242),
      lf = If(41357);
    let Bf = (() => {
        var ff;
        let tf, If, Ef, af, sf = nf.c,
          Df = [],
          zf = [],
          uf = [],
          Xf = [],
          of = [],
          Cf = [],
          wf = [],
          Uf = [];
        return ff = class extends sf {
          get angularSensibility() {
            const ff = this.inputs.attached.mouse;
            return ff ? ff.angularSensibility : 0
          }
          set angularSensibility(ff) {
            const tf = this.inputs.attached.mouse;
            tf && (tf.angularSensibility = ff)
          }
          get keysUp() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysUp : []
          }
          set keysUp(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysUp = ff)
          }
          get keysUpward() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysUpward : []
          }
          set keysUpward(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysUpward = ff)
          }
          get keysDown() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysDown : []
          }
          set keysDown(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysDown = ff)
          }
          get keysDownward() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysDownward : []
          }
          set keysDownward(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysDownward = ff)
          }
          get keysLeft() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysLeft : []
          }
          set keysLeft(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysLeft = ff)
          }
          get keysRight() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRight : []
          }
          set keysRight(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRight = ff)
          }
          get keysRotateLeft() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRotateLeft : []
          }
          set keysRotateLeft(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRotateLeft = ff)
          }
          get keysRotateRight() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRotateRight : []
          }
          set keysRotateRight(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRotateRight = ff)
          }
          get keysRotateUp() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRotateUp : []
          }
          set keysRotateUp(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRotateUp = ff)
          }
          get keysRotateDown() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRotateDown : []
          }
          set keysRotateDown(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRotateDown = ff)
          }
          constructor(ff, tf, If) {
            var ef;
            super(ff, tf, If, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), ef = this, this.ellipsoid = (0, bf.l)(this, Df, new Lf.o(.5, 1, .5)), this.ellipsoidOffset = ((0, bf.l)(this, zf), (0, bf.l)(this, uf, new Lf.o(0, 0, 0))), this.checkCollisions = ((0, bf.l)(this, Xf), (0, bf.l)(this, of, !1)), this.applyGravity = ((0, bf.l)(this, Cf), (0, bf.l)(this, wf, !1)), this.inputs = (0, bf.l)(this, Uf), this._needMoveForGravity = !1, this._oldPosition = Lf.o.Zero(), this._diffPosition = Lf.o.Zero(), this._newPosition = Lf.o.Zero(), this._collisionMask = -1, this._onCollisionPositionChange = function(ff, tf) {
              let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              ef._newPosition.Bx(tf), ef._newPosition.subtractToRef(ef._oldPosition, ef._diffPosition), ef._diffPosition.length() > Kf.e.CollisionsEpsilon && (ef.position.addToRef(ef._diffPosition, ef._deferredPositionUpdate), ef._deferOnly ? ef._deferredUpdated = !0 : ef.position.Bx(ef._deferredPositionUpdate), ef.Bu && If && ef.Bu(If))
            }, this.inputs = new kf(this), this.inputs.addKeyboard().addMouse()
          }
          attachControl(ff, tf) {
            tf = df.d.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(tf)
          }
          detachControl() {
            this.inputs.detachElement(), this.cameraDirection = new Lf.o(0, 0, 0), this.cameraRotation = new Lf.m(0, 0)
          }
          get collisionMask() {
            return this._collisionMask
          }
          set collisionMask(ff) {
            this._collisionMask = isNaN(ff) ? -1 : ff
          }
          _collideWithWorld(ff) {
            let tf;
            tf = this.parent ? Lf.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, tf.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
            const If = this.pW().collisionCoordinator;
            this._collider || (this._collider = If.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
            let bf = ff;
            this.applyGravity && (bf = ff.add(this.pW().gravity)), If.getNewPosition(this._oldPosition, bf, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
          }
          _checkInputs() {
            this._localDirection || (this._localDirection = Lf.o.Zero(), this._transformedDirection = Lf.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
          }
          set needMoveForGravity(ff) {
            this._needMoveForGravity = ff
          }
          get needMoveForGravity() {
            return this._needMoveForGravity
          }
          _decideIfNeedsToMove() {
            return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            this.checkCollisions && this.pW().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "FreeCamera"
          }
        }, (() => {
          const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(sf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, ef.I)()], If = [(0, ef.I)()], Ef = [(0, ef.J)()], af = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
            kind: "field",
            name: "ellipsoid",
            static: !1,
            private: !1,
            access: {
              has: ff => "ellipsoid" in ff,
              get: ff => ff.ellipsoid,
              set: (ff, tf) => {
                ff.ellipsoid = tf
              }
            },
            metadata: Lf
          }, Df, zf), (0, bf.j)(null, null, If, {
            kind: "field",
            name: "ellipsoidOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "ellipsoidOffset" in ff,
              get: ff => ff.ellipsoidOffset,
              set: (ff, tf) => {
                ff.ellipsoidOffset = tf
              }
            },
            metadata: Lf
          }, uf, Xf), (0, bf.j)(null, null, Ef, {
            kind: "field",
            name: "checkCollisions",
            static: !1,
            private: !1,
            access: {
              has: ff => "checkCollisions" in ff,
              get: ff => ff.checkCollisions,
              set: (ff, tf) => {
                ff.checkCollisions = tf
              }
            },
            metadata: Lf
          }, of, Cf), (0, bf.j)(null, null, af, {
            kind: "field",
            name: "applyGravity",
            static: !1,
            private: !1,
            access: {
              has: ff => "applyGravity" in ff,
              get: ff => ff.applyGravity,
              set: (ff, tf) => {
                ff.applyGravity = tf
              }
            },
            metadata: Lf
          }, wf, Uf), Lf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lf
          })
        })(), ff
      })(),
      Qf = !1;
    Qf || (Qf = !0, (0, lf.d)("BABYLON.FreeCamera", Bf))
  },
  41777: (ff, tf, If) => {
    If.d(tf, {
      e: () => Tf,
      h: () => Kf
    });
    var bf = If(41393),
      ef = If(41479),
      Lf = If(41739),
      nf = If(41783),
      Ef = If(41630),
      af = If(41379),
      df = If(41434),
      sf = If(41332),
      Df = If(41697),
      zf = If(41692),
      uf = If(41679),
      Xf = If(41672),
      of = If(41711);
    const Cf = {
      effect: null,
      subMesh: null
    };
    class wf extends zf.b {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        super(ff, tf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors3Arrays = {}, this._colors4 = {}, this._colors4Arrays = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._quaternions = {}, this._quaternionsArrays = {}, this._matrices = {}, this._matrixArrays = {}, this._matrices3x3 = {}, this._matrices2x2 = {}, this._vectors2Arrays = {}, this._vectors3Arrays = {}, this._vectors4Arrays = {}, this._uniformBuffers = {}, this._textureSamplers = {}, this._storageBuffers = {}, this._cachedWorldViewMatrix = new sf.e, this._cachedWorldViewProjectionMatrix = new sf.e, this._multiview = !1, this._vertexPullingMetadata = null, this._materialHelperNeedsPreviousMatrices = !1, this._shaderPath = If, this._options = {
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
          ...bf
        }
      }
      get shaderPath() {
        return this._shaderPath
      }
      set shaderPath(ff) {
        this._shaderPath = ff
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
      _checkUniform(ff) {
        -1 === this._options.uniforms.indexOf(ff) && this._options.uniforms.push(ff)
      }
      setTexture(ff, tf) {
        return -1 === this._options.samplers.indexOf(ff) && this._options.samplers.push(ff), this._textures[ff] = tf, this
      }
      setInternalTexture(ff, tf) {
        return -1 === this._options.samplers.indexOf(ff) && this._options.samplers.push(ff), this._internalTextures[ff] = tf, this
      }
      removeTexture(ff) {
        delete this._textures[ff]
      }
      setTextureArray(ff, tf) {
        return -1 === this._options.samplers.indexOf(ff) && this._options.samplers.push(ff), this._checkUniform(ff), this._textureArrays[ff] = tf, this
      }
      setExternalTexture(ff, tf) {
        return -1 === this._options.externalTextures.indexOf(ff) && this._options.externalTextures.push(ff), this._externalTextures[ff] = tf, this
      }
      setFloat(ff, tf) {
        return this._checkUniform(ff), this._floats[ff] = tf, this
      }
      setInt(ff, tf) {
        return this._checkUniform(ff), this._ints[ff] = tf, this
      }
      setUInt(ff, tf) {
        return this._checkUniform(ff), this._uints[ff] = tf, this
      }
      setFloats(ff, tf) {
        return this._checkUniform(ff), this._floatsArrays[ff] = tf, this
      }
      setColor3(ff, tf) {
        return this._checkUniform(ff), this._colors3[ff] = tf, this
      }
      setColor3Array(ff, tf) {
        return this._checkUniform(ff), this._colors3Arrays[ff] = tf.reduce(((ff, tf) => (ff.push(tf.r, tf.g, tf.b), ff)), []), this
      }
      setColor4(ff, tf) {
        return this._checkUniform(ff), this._colors4[ff] = tf, this
      }
      setColor4Array(ff, tf) {
        return this._checkUniform(ff), this._colors4Arrays[ff] = tf.reduce(((ff, tf) => (ff.push(tf.r, tf.g, tf.b, tf.a), ff)), []), this
      }
      setVector2(ff, tf) {
        return this._checkUniform(ff), this._vectors2[ff] = tf, this
      }
      setVector3(ff, tf) {
        return this._checkUniform(ff), this._vectors3[ff] = tf, this
      }
      setVector4(ff, tf) {
        return this._checkUniform(ff), this._vectors4[ff] = tf, this
      }
      setQuaternion(ff, tf) {
        return this._checkUniform(ff), this._quaternions[ff] = tf, this
      }
      setQuaternionArray(ff, tf) {
        return this._checkUniform(ff), this._quaternionsArrays[ff] = tf.reduce(((ff, tf) => (tf.toArray(ff, ff.length), ff)), []), this
      }
      setMatrix(ff, tf) {
        return this._checkUniform(ff), this._matrices[ff] = tf, this
      }
      setMatrices(ff, tf) {
        this._checkUniform(ff);
        const If = new Float32Array(16 * tf.length);
        for (let bf = 0; bf < tf.length; bf++) {
          tf[bf].copyToArray(If, 16 * bf)
        }
        return this._matrixArrays[ff] = If, this
      }
      setMatrix3x3(ff, tf) {
        return this._checkUniform(ff), this._matrices3x3[ff] = tf, this
      }
      setMatrix2x2(ff, tf) {
        return this._checkUniform(ff), this._matrices2x2[ff] = tf, this
      }
      setArray2(ff, tf) {
        return this._checkUniform(ff), this._vectors2Arrays[ff] = tf, this
      }
      setArray3(ff, tf) {
        return this._checkUniform(ff), this._vectors3Arrays[ff] = tf, this
      }
      setArray4(ff, tf) {
        return this._checkUniform(ff), this._vectors4Arrays[ff] = tf, this
      }
      setUniformBuffer(ff, tf) {
        return -1 === this._options.uniformBuffers.indexOf(ff) && this._options.uniformBuffers.push(ff), this._uniformBuffers[ff] = tf, this
      }
      setTextureSampler(ff, tf) {
        return -1 === this._options.samplerObjects.indexOf(ff) && this._options.samplerObjects.push(ff), this._textureSamplers[ff] = tf, this
      }
      setStorageBuffer(ff, tf) {
        return -1 === this._options.storageBuffers.indexOf(ff) && this._options.storageBuffers.push(ff), this._storageBuffers[ff] = tf, this
      }
      setDefine(ff, tf) {
        const If = ff.trimEnd() + " ",
          bf = this.options.defines.findIndex((tf => tf === ff || tf.startsWith(If)));
        return bf >= 0 && this.options.defines.splice(bf, 1), ("boolean" !== typeof tf || tf) && this.options.defines.push(If + tf), this
      }
      isReadyForSubMesh(ff, tf, If) {
        return this.isReady(ff, If, tf)
      }
      isReady(ff, tf, If) {
        const bf = If && this._storeEffectOnSubMeshes;
        if (this.isFrozen) {
          const ff = bf ? If._drawWrapper : this._drawWrapper;
          if (ff.effect && ff._wasPreviouslyReady && ff._wasPreviouslyUsingInstances === tf) return !0
        }
        const Lf = this.pW(),
          nf = Lf.mC(),
          Ef = [],
          af = [];
        let sf = null,
          zf = this._shaderPath,
          wf = this._options.uniforms,
          Uf = this._options.uniformBuffers,
          Jf = this._options.samplers;
        nf.getCaps().multiview && Lf.activeCamera && Lf.activeCamera.outputRenderTarget && Lf.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Ef.push("#define MULTIVIEW"), -1 !== wf.indexOf("viewProjection") && -1 === wf.indexOf("viewProjectionR") && wf.push("viewProjectionR"));
        for (let ef = 0; ef < this._options.defines.length; ef++) {
          const ff = 0 === this._options.defines[ef].indexOf("#define") ? this._options.defines[ef] : `#define ${this._options.defines[ef]}`;
          Ef.push(ff)
        }
        for (let ef = 0; ef < this._options.attributes.length; ef++) af.push(this._options.attributes[ef]);
        if (ff && ff.isVerticesDataPresent(ef.l.ColorKind) && (-1 === af.indexOf(ef.l.ColorKind) && af.push(ef.l.ColorKind), Ef.push("#define VERTEXCOLOR")), tf && (Ef.push("#define INSTANCES"), (0, Xf.lb)(af, this._materialHelperNeedsPreviousMatrices), ff?.hasThinInstances && (Ef.push("#define THIN_INSTANCES"), ff && ff.isVerticesDataPresent(ef.l.ColorInstanceKind) && (af.push(ef.l.ColorInstanceKind), Ef.push("#define INSTANCESCOLOR")))), ff && ff.useBones && ff.computeBonesUsingShaders && ff.skeleton) {
          af.push(ef.l.MatricesIndicesKind), af.push(ef.l.MatricesWeightsKind), ff.numBoneInfluencers > 4 && (af.push(ef.l.MatricesIndicesExtraKind), af.push(ef.l.MatricesWeightsExtraKind));
          const tf = ff.skeleton;
          Ef.push("#define NUM_BONE_INFLUENCERS " + ff.numBoneInfluencers), sf = new Df.d, sf.addCPUSkinningFallback(0, ff), tf.isUsingTextureForMatrices ? (Ef.push("#define BONETEXTURE"), -1 === wf.indexOf("boneTextureInfo") && wf.push("boneTextureInfo"), -1 === this._options.samplers.indexOf("boneSampler") && this._options.samplers.push("boneSampler")) : (Ef.push("#define BonesPerMesh " + (tf.bones.length + 1)), -1 === wf.indexOf("mBones") && wf.push("mBones"))
        } else Ef.push("#define NUM_BONE_INFLUENCERS 0");
        let rf = 0;
        const Tf = ff ? ff.morphTargetManager : null;
        if (Tf) {
          const tf = -1 !== Ef.indexOf("#define UV1"),
            If = -1 !== Ef.indexOf("#define UV2"),
            bf = -1 !== Ef.indexOf("#define TANGENT"),
            ef = -1 !== Ef.indexOf("#define NORMAL"),
            Lf = -1 !== Ef.indexOf("#define VERTEXCOLOR");
          rf = (0, Xf.L)(Tf, Ef, af, ff, !0, ef, bf, tf, If, Lf), Tf.isUsingTextureForTargets && (-1 === wf.indexOf("morphTargetTextureIndices") && wf.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTargets")), rf > 0 && (wf = wf.slice(), wf.push("morphTargetInfluences"), wf.push("morphTargetCount"), wf.push("morphTargetTextureInfo"), wf.push("morphTargetTextureIndices"))
        } else Ef.push("#define NUM_MORPH_INFLUENCERS 0");
        if (ff) {
          const If = ff.bakedVertexAnimationManager;
          If && If.isEnabled && (Ef.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === wf.indexOf("bakedVertexAnimationSettings") && wf.push("bakedVertexAnimationSettings"), -1 === wf.indexOf("bakedVertexAnimationTextureSizeInverted") && wf.push("bakedVertexAnimationTextureSizeInverted"), -1 === wf.indexOf("bakedVertexAnimationTime") && wf.push("bakedVertexAnimationTime"), -1 === this._options.samplers.indexOf("bakedVertexAnimationTexture") && this._options.samplers.push("bakedVertexAnimationTexture"), tf && af.push("bakedVertexAnimationSettingsInstanced"))
        }
        for (const ef in this._textures)
          if (!this._textures[ef].isReady()) return !1;
        for (const ef in this._internalTextures)
          if (!this._internalTextures[ef].isReady) return !1;
        ff && this.needAlphaTestingForMesh(ff) && Ef.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, uf.c)(wf), (0, uf.l)(this, Lf, Ef)), Lf.fogEnabled && ff?.applyFog && Lf.fogMode !== df.e.FOGMODE_NONE && (Ef.push("#define FOG"), -1 === wf.indexOf("view") && wf.push("view"), -1 === wf.indexOf("vFogInfos") && wf.push("vFogInfos"), -1 === wf.indexOf("vFogColor") && wf.push("vFogColor")), this._useLogarithmicDepth && (Ef.push("#define LOGARITHMICDEPTH"), -1 === wf.indexOf("logarithmicDepthConstant") && wf.push("logarithmicDepthConstant"));
        const Of = If ? If.getRenderingMesh() : ff;
        if (Of && this.useVertexPulling) {
          const ff = Of.geometry;
          ff && (this._vertexPullingMetadata = (0, of.g)(ff), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ff, tf) => {
            wf.push(`vp_${tf}_info`)
          }))), Ef.push("#define USE_VERTEX_PULLING");
          const tf = Of.geometry?.getIndexBuffer();
          tf && !Of.isUnIndexed && (Ef.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), tf.is32Bits && Ef.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
        }
        this.customShaderNameResolve && (wf = wf.slice(), Uf = Uf.slice(), Jf = Jf.slice(), zf = this.customShaderNameResolve(this.name, wf, Uf, Jf, Ef, af));
        const kf = bf ? If._getDrawWrapper(void 0, !0) : this._drawWrapper,
          Kf = kf?.effect ?? null,
          lf = kf?.defines ?? null,
          Bf = Ef.join("\n");
        let Qf = Kf;
        return lf !== Bf && (Qf = nf.createEffect(zf, {
          attributes: af,
          uniformsNames: wf,
          uniformBuffersNames: Uf,
          samplers: Jf,
          defines: Bf,
          fallbacks: sf,
          onCompiled: this.onCompiled,
          onError: this.onError,
          indexParameters: {
            maxSimultaneousMorphTargets: rf
          },
          shaderLanguage: this._options.shaderLanguage,
          extraInitializationsAsync: this._options.extraInitializationsAsync
        }, nf), bf ? If.setEffect(Qf, Bf, this._materialContext) : kf && kf.setEffect(Qf, Bf), this._onEffectCreatedObservable && (Cf.effect = Qf, Cf.subMesh = If ?? ff?.sK[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Cf))), kf._wasPreviouslyUsingInstances = !!tf, !!Qf?.isReady() && (Kf !== Qf && Lf.resetCachedMaterial(), kf._wasPreviouslyReady = !0, !0)
      }
      bindOnlyWorldMatrix(ff, tf) {
        const If = tf ?? this.getEffect();
        if (!If) return;
        const bf = this._options.uniforms; - 1 !== bf.indexOf("world") && If.setMatrix("world", ff);
        const ef = this.pW(); - 1 !== bf.indexOf("worldView") && (ff.multiplyToRef(ef.getViewMatrix(), this._cachedWorldViewMatrix), If.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== bf.indexOf("worldViewProjection") && (ff.multiplyToRef(ef.getTransformMatrix(), this._cachedWorldViewProjectionMatrix), If.setMatrix("worldViewProjection", this._cachedWorldViewProjectionMatrix)), -1 !== bf.indexOf("view") && If.setMatrix("view", ef.getViewMatrix())
      }
      bindForSubMesh(ff, tf, If) {
        this.bind(ff, tf, If._drawWrapperOverride?.effect, If)
      }
      bind(ff, tf, If, bf) {
        const ef = bf && this._storeEffectOnSubMeshes,
          Lf = If ?? (ef ? bf.effect : this.getEffect());
        if (!Lf) return;
        const nf = this.pW();
        this._activeEffect = Lf, this.bindOnlyWorldMatrix(ff, If);
        const Ef = this._options.uniformBuffers;
        let af = !1;
        if (Lf && Ef && Ef.length > 0 && nf.mC().supportsUniformBuffers)
          for (let sf = 0; sf < Ef.length; ++sf) {
            switch (Ef[sf]) {
              case "Mesh":
                tf && (tf.getMeshUniformBuffer().bindToEffect(Lf, "Mesh"), tf.transferToEffect(ff));
                break;
              case "Scene":
                (0, Xf.w)(Lf, nf.getSceneUniformBuffer()), nf.finalizeSceneUbo(), af = !0
            }
          }
        const df = tf && ef ? this._mustRebind(nf, Lf, bf, tf.visibility) : nf.getCachedMaterial() !== this;
        if (Lf && df) {
          let ff;
          for (ff in af || -1 === this._options.uniforms.indexOf("view") || Lf.setMatrix("view", nf.getViewMatrix()), af || -1 === this._options.uniforms.indexOf("projection") || Lf.setMatrix("projection", nf.getProjectionMatrix()), af || -1 === this._options.uniforms.indexOf("viewProjection") || (Lf.setMatrix("viewProjection", nf.getTransformMatrix()), this._multiview && Lf.setMatrix("viewProjectionR", nf._transformMatrixR)), nf.activeCamera && -1 !== this._options.uniforms.indexOf("cameraPosition") && Lf.setVector3("cameraPosition", nf.activeCamera.globalPosition), (0, Xf.f)(tf, Lf), (0, uf.f)(Lf, this, nf), this._vertexPullingMetadata && (0, of.d)(Lf, this._vertexPullingMetadata), this._useLogarithmicDepth && (0, Xf.q)(ef ? bf.materialDefines : Lf.defines, Lf, nf), tf && (0, Xf.g)(nf, tf, Lf), this._textures) Lf.setTexture(ff, this._textures[ff]);
          for (ff in this._internalTextures) Lf._bindTexture(ff, this._internalTextures[ff]);
          for (ff in this._textureArrays) Lf.setTextureArray(ff, this._textureArrays[ff]);
          for (ff in this._ints) Lf.setInt(ff, this._ints[ff]);
          for (ff in this._uints) Lf.setUInt(ff, this._uints[ff]);
          for (ff in this._floats) Lf.setFloat(ff, this._floats[ff]);
          for (ff in this._floatsArrays) Lf.setArray(ff, this._floatsArrays[ff]);
          for (ff in this._colors3) Lf.setColor3(ff, this._colors3[ff]);
          for (ff in this._colors3Arrays) Lf.setArray3(ff, this._colors3Arrays[ff]);
          for (ff in this._colors4) {
            const tf = this._colors4[ff];
            Lf.setFloat4(ff, tf.r, tf.g, tf.b, tf.a)
          }
          for (ff in this._colors4Arrays) Lf.setArray4(ff, this._colors4Arrays[ff]);
          for (ff in this._vectors2) Lf.setVector2(ff, this._vectors2[ff]);
          for (ff in this._vectors3) Lf.setVector3(ff, this._vectors3[ff]);
          for (ff in this._vectors4) Lf.setVector4(ff, this._vectors4[ff]);
          for (ff in this._quaternions) Lf.setQuaternion(ff, this._quaternions[ff]);
          for (ff in this._matrices) Lf.setMatrix(ff, this._matrices[ff]);
          for (ff in this._matrixArrays) Lf.setMatrices(ff, this._matrixArrays[ff]);
          for (ff in this._matrices3x3) Lf.setMatrix3x3(ff, this._matrices3x3[ff]);
          for (ff in this._matrices2x2) Lf.setMatrix2x2(ff, this._matrices2x2[ff]);
          for (ff in this._vectors2Arrays) Lf.setArray2(ff, this._vectors2Arrays[ff]);
          for (ff in this._vectors3Arrays) Lf.setArray3(ff, this._vectors3Arrays[ff]);
          for (ff in this._vectors4Arrays) Lf.setArray4(ff, this._vectors4Arrays[ff]);
          for (ff in this._quaternionsArrays) Lf.setArray4(ff, this._quaternionsArrays[ff]);
          for (ff in this._uniformBuffers) {
            const tf = this._uniformBuffers[ff].getBuffer();
            tf && Lf.bindUniformBuffer(tf, ff)
          }
          const If = nf.mC(),
            Ef = If.setExternalTexture;
          if (Ef)
            for (ff in this._externalTextures) Ef.call(If, ff, this._externalTextures[ff]);
          const df = If.setTextureSampler;
          if (df)
            for (ff in this._textureSamplers) df.call(If, ff, this._textureSamplers[ff]);
          const sf = If.setStorageBuffer;
          if (sf)
            for (ff in this._storageBuffers) sf.call(If, ff, this._storageBuffers[ff])
        }
        if (Lf && tf && (df || !this.isFrozen)) {
          (0, Xf.u)(tf, Lf), tf.morphTargetManager && tf.morphTargetManager.isUsingTextureForTargets && tf.morphTargetManager._bind(Lf);
          const ff = tf.bakedVertexAnimationManager;
          if (ff && ff.isEnabled) {
            const ff = ef ? bf._drawWrapper : this._drawWrapper;
            tf.bakedVertexAnimationManager?.bind(Lf, !!ff._wasPreviouslyUsingInstances)
          }
        }
        this._afterBind(tf, Lf, bf)
      }
      getActiveTextures() {
        const ff = super.getActiveTextures();
        for (const tf in this._textures) ff.push(this._textures[tf]);
        for (const tf in this._textureArrays) {
          const If = this._textureArrays[tf];
          for (let tf = 0; tf < If.length; tf++) ff.push(If[tf])
        }
        return ff
      }
      hasTexture(ff) {
        if (super.hasTexture(ff)) return !0;
        for (const If in this._textures)
          if (this._textures[If] === ff) return !0;
        const tf = ff.getInternalTexture();
        for (const If in this._internalTextures)
          if (this._internalTextures[If] === tf) return !0;
        for (const If in this._textureArrays) {
          const tf = this._textureArrays[If];
          for (let If = 0; If < tf.length; If++)
            if (tf[If] === ff) return !0
        }
        return !1
      }
      clone(ff) {
        const tf = af.e.Clone((() => new wf(ff, this.pW(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
        tf.name = ff, tf.id = ff, "object" === typeof tf._shaderPath && (tf._shaderPath = {
          ...tf._shaderPath
        }), this._options = {
          ...this._options
        };
        const If = Object.keys(this._options);
        for (const bf of If) {
          const ff = this._options[bf];
          Array.isArray(ff) && (this._options[bf] = ff.slice(0))
        }
        this.stencil.copyTo(tf.stencil);
        for (const bf in this._textures) tf.setTexture(bf, this._textures[bf]);
        for (const bf in this._internalTextures) tf.setInternalTexture(bf, this._internalTextures[bf]);
        for (const bf in this._textureArrays) tf.setTextureArray(bf, this._textureArrays[bf]);
        for (const bf in this._externalTextures) tf.setExternalTexture(bf, this._externalTextures[bf]);
        for (const bf in this._ints) tf.setInt(bf, this._ints[bf]);
        for (const bf in this._uints) tf.setUInt(bf, this._uints[bf]);
        for (const bf in this._floats) tf.setFloat(bf, this._floats[bf]);
        for (const bf in this._floatsArrays) tf.setFloats(bf, this._floatsArrays[bf]);
        for (const bf in this._colors3) tf.setColor3(bf, this._colors3[bf]);
        for (const bf in this._colors3Arrays) tf._colors3Arrays[bf] = this._colors3Arrays[bf];
        for (const bf in this._colors4) tf.setColor4(bf, this._colors4[bf]);
        for (const bf in this._colors4Arrays) tf._colors4Arrays[bf] = this._colors4Arrays[bf];
        for (const bf in this._vectors2) tf.setVector2(bf, this._vectors2[bf]);
        for (const bf in this._vectors3) tf.setVector3(bf, this._vectors3[bf]);
        for (const bf in this._vectors4) tf.setVector4(bf, this._vectors4[bf]);
        for (const bf in this._quaternions) tf.setQuaternion(bf, this._quaternions[bf]);
        for (const bf in this._quaternionsArrays) tf._quaternionsArrays[bf] = this._quaternionsArrays[bf];
        for (const bf in this._matrices) tf.setMatrix(bf, this._matrices[bf]);
        for (const bf in this._matrixArrays) tf._matrixArrays[bf] = this._matrixArrays[bf].slice();
        for (const bf in this._matrices3x3) tf.setMatrix3x3(bf, this._matrices3x3[bf]);
        for (const bf in this._matrices2x2) tf.setMatrix2x2(bf, this._matrices2x2[bf]);
        for (const bf in this._vectors2Arrays) tf.setArray2(bf, this._vectors2Arrays[bf]);
        for (const bf in this._vectors3Arrays) tf.setArray3(bf, this._vectors3Arrays[bf]);
        for (const bf in this._vectors4Arrays) tf.setArray4(bf, this._vectors4Arrays[bf]);
        for (const bf in this._uniformBuffers) tf.setUniformBuffer(bf, this._uniformBuffers[bf]);
        for (const bf in this._textureSamplers) tf.setTextureSampler(bf, this._textureSamplers[bf]);
        for (const bf in this._storageBuffers) tf.setStorageBuffer(bf, this._storageBuffers[bf]);
        return tf
      }
      dispose(ff, tf, If) {
        if (tf) {
          let ff;
          for (ff in this._textures) this._textures[ff].dispose();
          for (ff in this._internalTextures) this._internalTextures[ff].dispose();
          for (ff in this._textureArrays) {
            const tf = this._textureArrays[ff];
            for (let ff = 0; ff < tf.length; ff++) tf[ff].dispose()
          }
        }
        this._textures = {}, this._internalTextures = {}, super.dispose(ff, tf, If)
      }
      serialize() {
        const ff = af.e.Serialize(this);
        let tf;
        for (tf in ff.customType = "BABYLON.ShaderMaterial", ff.uniqueId = this.uniqueId, ff.options = this._options, ff.shaderPath = this._shaderPath, ff.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ff.stencil = this.stencil.serialize(), ff.textures = {}, this._textures) ff.textures[tf] = this._textures[tf].serialize();
        for (tf in ff.textureArrays = {}, this._textureArrays) {
          ff.textureArrays[tf] = [];
          const If = this._textureArrays[tf];
          for (let bf = 0; bf < If.length; bf++) ff.textureArrays[tf].push(If[bf].serialize())
        }
        for (tf in ff.ints = {}, this._ints) ff.ints[tf] = this._ints[tf];
        for (tf in ff.uints = {}, this._uints) ff.uints[tf] = this._uints[tf];
        for (tf in ff.floats = {}, this._floats) ff.floats[tf] = this._floats[tf];
        for (tf in ff.floatsArrays = {}, this._floatsArrays) ff.floatsArrays[tf] = this._floatsArrays[tf];
        for (tf in ff.colors3 = {}, this._colors3) {
          const If = this._colors3[tf];
          ff.colors3[tf] = [If.r, If.g, If.b]
        }
        for (tf in ff.colors3Arrays = {}, this._colors3Arrays) ff.colors3Arrays[tf] = this._colors3Arrays[tf];
        for (tf in ff.colors4 = {}, this._colors4) {
          const If = this._colors4[tf];
          ff.colors4[tf] = [If.r, If.g, If.b, If.a]
        }
        for (tf in ff.colors4Arrays = {}, this._colors4Arrays) ff.colors4Arrays[tf] = this._colors4Arrays[tf];
        for (tf in ff.vectors2 = {}, this._vectors2) {
          const If = this._vectors2[tf];
          ff.vectors2[tf] = [If.x, If.y]
        }
        for (tf in ff.vectors3 = {}, this._vectors3) {
          const If = this._vectors3[tf];
          ff.vectors3[tf] = [If.x, If.y, If.z]
        }
        for (tf in ff.vectors4 = {}, this._vectors4) {
          const If = this._vectors4[tf];
          ff.vectors4[tf] = [If.x, If.y, If.z, If.w]
        }
        for (tf in ff.quaternions = {}, this._quaternions) ff.quaternions[tf] = this._quaternions[tf].Stf();
        for (tf in ff.matrices = {}, this._matrices) ff.matrices[tf] = this._matrices[tf].Stf();
        for (tf in ff.matrixArray = {}, this._matrixArrays) ff.matrixArray[tf] = this._matrixArrays[tf];
        for (tf in ff.matrices3x3 = {}, this._matrices3x3) ff.matrices3x3[tf] = this._matrices3x3[tf];
        for (tf in ff.matrices2x2 = {}, this._matrices2x2) ff.matrices2x2[tf] = this._matrices2x2[tf];
        for (tf in ff.vectors2Arrays = {}, this._vectors2Arrays) ff.vectors2Arrays[tf] = this._vectors2Arrays[tf];
        for (tf in ff.vectors3Arrays = {}, this._vectors3Arrays) ff.vectors3Arrays[tf] = this._vectors3Arrays[tf];
        for (tf in ff.vectors4Arrays = {}, this._vectors4Arrays) ff.vectors4Arrays[tf] = this._vectors4Arrays[tf];
        for (tf in ff.quaternionsArrays = {}, this._quaternionsArrays) ff.quaternionsArrays[tf] = this._quaternionsArrays[tf];
        return ff
      }
    }
    wf.SnippetUrl = "https://snippet.babylonjs.com";
    var Uf, Jf, rf = If(41225);
    class Tf extends Lf.d {
      _isShaderMaterial(ff) {
        return !!ff && "ShaderMaterial" === ff.getClassName()
      }
      constructor(ff) {
        let tf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Lf = arguments.length > 5 ? arguments[5] : void 0,
          nf = arguments.length > 6 ? arguments[6] : void 0,
          Ef = arguments.length > 7 ? arguments[7] : void 0;
        super(ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, tf, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lf, this.useVertexAlpha = nf, this.color = new bf.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, tf && (this.color = tf.color.clone(), this.alpha = tf.alpha, this.useVertexColor = tf.useVertexColor, this.useVertexAlpha = tf.useVertexAlpha), this.intersectionThreshold = .1;
        const af = {
          attributes: [ef.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? af.defines.push("#define VERTEXALPHA") : af.needAlphaBlending = !1, this.useVertexColor ? (af.defines.push("#define VERTEXCOLOR"), af.attributes.push(ef.l.ColorKind)) : (af.uniforms.push("color"), this._color4 = new bf.f), Ef) this.material = Ef;
        else {
          this.pW().mC().isWebGPU && !Tf.ForceGLSL && (this._shaderLanguage = 1), af.shaderLanguage = this._shaderLanguage, af.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([If.e(357).then((() => If(54179))), If.e(360).then((() => If(54186)))]) : await Promise.all([If.e(347).then((() => If(54195))), If.e(350).then((() => If(54198)))])
          };
          const ff = new wf("colorShader", this.pW(), "color", af, !1);
          ff.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ff)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ff) {
        const tf = this.material;
        if (tf === ff) return;
        const If = tf && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ff), If && tf?.dispose()
      }
      _setInternalMaterial(ff) {
        this._setMaterial(ff), this.material && (this.material.fillMode = Ef.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ff) {}
      _bind(ff, tf) {
        if (!this._geometry) return this;
        const If = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(tf, If) : this._geometry._bind(tf, If, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ff,
            g: tf,
            b: If
          } = this.color;
          this._color4.set(ff, tf, If, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ff, tf, If) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const bf = this.pW().mC();
        return this._unIndexed ? bf.drawArraysType(Ef.b.LineListDrawMode, ff.verticesStart, ff.verticesCount, If) : bf.drawElementsType(Ef.b.LineListDrawMode, ff.indexStart, ff.indexCount, If), this
      }
      dispose(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || tf) && this.material?.dispose(!1, !1, !0), super.dispose(ff)
      }
      clone(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 ? arguments[2] : void 0;
        if (tf && void 0 === tf._addToSceneRootNodes) {
          const If = tf;
          return If.source = this, new Tf(ff, this.pW(), If.parent, If.source, If.doNotCloneChildren)
        }
        return new Tf(ff, this.pW(), tf, this, If)
      }
      createInstance(ff) {
        const tf = new Of(ff, this);
        if (this.zbf) {
          tf.zbf = {};
          for (const ff in this.zbf) tf.zbf[ff] = this.zbf[ff]
        }
        return tf
      }
      serialize(ff) {
        super.serialize(ff), ff.color = this.color.Stf(), ff.alpha = this.alpha
      }
      static Parse(ff, tf) {
        const If = new Tf(ff.name, tf);
        return If.color = bf.e.FromArray(ff.color), If.alpha = ff.alpha, If
      }
    }
    Tf.ForceGLSL = !1;
    class Of extends nf.b {
      constructor(ff, tf) {
        super(ff, tf), this.intersectionThreshold = tf.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let kf = !1;

    function Kf() {
      kf || (kf = !0, Lf.d._LinesMeshParser = (ff, tf) => Tf.Parse(ff, tf))
    }(Uf = Tf.prototype).enableEdgesRendering ?? (Uf.enableEdgesRendering = (0, rf.f)("LinesMesh", "enableEdgesRendering")), (Jf = Of.prototype).enableEdgesRendering ?? (Jf.enableEdgesRendering = (0, rf.f)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);