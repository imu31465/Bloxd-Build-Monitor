export const id = 293;
export const ids = [293];
export const modules = {
  42986: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Nx,
      h: () => Tx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42867),
      cx = Ox(39463),
      Jx = Ox(39428),
      tx = Ox(42989),
      Sx = Ox(41066),
      Dx = Ox(39478),
      ox = Ox(42595),
      ix = Ox(40448),
      Xx = Ox(40111),
      Ix = Ox(42681),
      jx = Ox(42758);
    let Nx = (() => {
      var xx;
      let Hx, Ox, Dx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx = tx.c,
        mx = [],
        sx = [],
        nx = [],
        lx = [],
        ex = [],
        px = [],
        Ex = [],
        Rx = [],
        Ux = [],
        qx = [],
        Lx = [],
        Vx = [],
        wx = [],
        Bx = [],
        Zx = [],
        gx = [],
        Cx = [],
        kx = [],
        yx = [],
        vx = [],
        xH = [],
        HH = [],
        OH = [],
        rH = [],
        KH = [];
      return xx = class extends Qx {
        get position() {
          return this._position
        }
        set position(xx) {
          this._position = xx
        }
        set upVector(xx) {
          this._upVector = xx
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let Hx, Ox;
          if (this.mode === xx.PERSPECTIVE_CAMERA) this.fovMode === xx.FOVMODE_VERTICAL_FIXED ? (Ox = 2 * this.minZ * Math.tan(this.fov / 2), Hx = this.rj().getAspectRatio(this) * Ox) : (Hx = 2 * this.minZ * Math.tan(this.fov / 2), Ox = Hx / this.rj().getAspectRatio(this));
          else {
            const xx = this.rj().getRenderWidth() / 2,
              rx = this.rj().getRenderHeight() / 2;
            Hx = (this.orthoRight ?? xx) - (this.orthoLeft ?? -xx), Ox = (this.orthoTop ?? rx) - (this.orthoBottom ?? -rx)
          }
          return Hx * Ox
        }
        set orthoLeft(xx) {
          this._orthoLeft = xx;
          for (const Hx of this._rigCameras) Hx.orthoLeft = xx
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(xx) {
          this._orthoRight = xx;
          for (const Hx of this._rigCameras) Hx.orthoRight = xx
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(xx) {
          this._orthoBottom = xx;
          for (const Hx of this._rigCameras) Hx.orthoBottom = xx
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(xx) {
          this._orthoTop = xx;
          for (const Hx of this._rigCameras) Hx.orthoTop = xx
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Hx / (2 * xx))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(xx) {
          this._baseInertia = xx
        }
        set mode(xx) {
          this._mode = xx;
          for (const Hx of this._rigCameras) Hx.mode = xx
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Hx, Ox, Kx) {
          let tx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Ix.e)(), super(Hx, Kx, !1), this.inputs = (0, rx.k)(this, mx), this._position = (0, rx.k)(this, sx, Jx.n.Zero()), this._upVector = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, Jx.n.Up())), this.oblique = ((0, rx.k)(this, ex), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, rx.k)(this, px, .8), this.projectionPlaneTilt = ((0, rx.k)(this, Ex), (0, rx.k)(this, Rx, 0)), this.minZ = ((0, rx.k)(this, Ux), (0, rx.k)(this, qx, 1)), this.maxZ = ((0, rx.k)(this, Lx), (0, rx.k)(this, Vx, 1e4)), this._baseInertia = ((0, rx.k)(this, wx), .9), this._mode = xx.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new ix.d(0, 0, 1, 1), this.layerMask = (0, rx.k)(this, Bx, 268435455), this.fovMode = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, xx.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, rx.k)(this, Cx), (0, rx.k)(this, kx, xx.RIG_MODE_NONE)), this.interaxialDistance = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, void 0)), this.isStereoscopicSideBySide = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, void 0)), this.ignoreCameraMaxZ = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, !1)), this.customRenderTargets = ((0, rx.k)(this, KH), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new cx.c, this.onProjectionMatrixChangedObservable = new cx.c, this.onAfterCheckInputsObservable = new cx.c, this.onRestoreStateObservable = new cx.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Jx.b, this._postProcesses = new Array, this._activeMeshes = new hx.i(256), this._globalPosition = Jx.n.Zero(), this._computedViewMatrix = Jx.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Jx.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Jx.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.qL().defaultCameraLayerMask, this.qL().addCamera(this), tx && !this.qL().activeCamera && (this.qL().activeCamera = this), this.position = Ox, this.renderPassId = this.qL().rj().createRenderPassId(`Camera ${Hx}`)
        }
        storeState() {
          return this._stateStored = !0, this._storedFov = this.fov, this
        }
        hasStateStored() {
          return !!this._stateStored
        }
        _restoreStateValues() {
          return !!this._stateStored && (this.fov = this._storedFov, !0)
        }
        restoreState() {
          return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
        }
        getClassName() {
          return "AA"
        }
        toString(xx) {
          let Hx = "Name: " + this.name;
          if (Hx += ", type: " + this.getClassName(), this.animations)
            for (let Ox = 0; Ox < this.animations.length; Ox++) Hx += ", animation[0]: " + this.animations[Ox].toString(xx);
          return Hx
        }
        applyVerticalCorrection() {
          const xx = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -xx.x : xx.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(xx) {
          return -1 !== this._activeMeshes.indexOf(xx)
        }
        isReady() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (xx)
            for (const Hx of this._postProcesses)
              if (Hx && !Hx.isReady()) return !1;
          return super.isReady(xx)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Jx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Jx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(xx) {
          xx || super._updateCache(), this._cache.position.xR(this.position), this._cache.upVector.xR(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Hx = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let Ox = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Hx;
          if (!Ox) return !1;
          const rx = this.rj();
          return this.mode === xx.PERSPECTIVE_CAMERA ? Ox = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === rx.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Ox = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === rx.getRenderWidth() && this._cache.renderHeight === rx.getRenderHeight(), this.oblique && (Ox = Ox && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), Ox
        }
        attachControl(xx, Hx) {}
        detachControl(xx) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== xx.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
        }
        _checkInputs() {
          this.onAfterCheckInputsObservable.notifyObservers(this)
        }
        get rigCameras() {
          return this._rigCameras
        }
        get rigPostProcess() {
          return this._rigPostProcess
        }
        _getFirstPostProcess() {
          for (let xx = 0; xx < this._postProcesses.length; xx++)
            if (null !== this._postProcesses[xx]) return this._postProcesses[xx];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const xx = this._getFirstPostProcess();
          xx && xx.markTextureDirty();
          for (let Hx = 0, Ox = this._rigCameras.length; Hx < Ox; Hx++) {
            const xx = this._rigCameras[Hx],
              Ox = xx._rigPostProcess;
            if (Ox) {
              "pass" === Ox.getEffectName() && (xx.isIntermediate = 0 === this._postProcesses.length), xx._postProcesses = this._postProcesses.slice(0).concat(Ox), Ox.markTextureDirty()
            } else xx._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !xx.isReusable() && this._postProcesses.indexOf(xx) > -1 ? (Sx.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Hx || Hx < 0 ? this._postProcesses.push(xx) : null === this._postProcesses[Hx] ? this._postProcesses[Hx] = xx : this._postProcesses.splice(Hx, 0, xx), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.prx(), this._postProcesses.indexOf(xx))
        }
        detachPostProcess(xx) {
          const Hx = this._postProcesses.indexOf(xx); - 1 !== Hx && (this._postProcesses[Hx] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.prx(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Jx.b.Identity()
        }
        getViewMatrix(xx) {
          return !xx && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.qL().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(xx) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== xx && (this._projectionMatrix = xx)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Hx) {
          if (this._doNotComputeProjectionMatrix || !Hx && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const Ox = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Ox, this._refreshFrustumPlanes = !0;
          const rx = this.rj(),
            Kx = this.qL(),
            hx = rx.hhx;
          if (this.mode === xx.PERSPECTIVE_CAMERA) {
            let Hx;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = rx.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Hx = Kx.useRightHandedSystem ? Jx.b.PerspectiveFovRHToRef : Jx.b.PerspectiveFovLHToRef, Hx(this.fov, rx.getAspectRatio(this), hx ? Ox : this.minZ, hx ? this.minZ : Ox, this._projectionMatrix, this.fovMode === xx.FOVMODE_VERTICAL_FIXED, rx.isNDCHalfZRange, this.projectionPlaneTilt, hx)
          } else {
            const xx = rx.getRenderWidth() / 2,
              Hx = rx.getRenderHeight() / 2;
            Kx.useRightHandedSystem ? this.oblique ? Jx.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -Hx, this.orthoTop ?? Hx, hx ? Ox : this.minZ, hx ? this.minZ : Ox, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, rx.isNDCHalfZRange) : Jx.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -Hx, this.orthoTop ?? Hx, hx ? Ox : this.minZ, hx ? this.minZ : Ox, this._projectionMatrix, rx.isNDCHalfZRange) : this.oblique ? Jx.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -Hx, this.orthoTop ?? Hx, hx ? Ox : this.minZ, hx ? this.minZ : Ox, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, rx.isNDCHalfZRange) : Jx.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -Hx, this.orthoTop ?? Hx, hx ? Ox : this.minZ, hx ? this.minZ : Ox, this._projectionMatrix, rx.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = rx.getRenderWidth(), this._cache.renderHeight = rx.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(xx) {
          return (this.radius || (this.target ? Jx.n.Distance(this.position, this.target) : this.position.length())) + xx
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Xx.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Xx.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Hx && this.rigCameras.length > 0) {
            let Hx = !1;
            for (const Ox of this.rigCameras) Ox._updateFrustumPlanes(), Hx = Hx || xx.isInFrustum(Ox._frustumPlanes);
            return Hx
          }
          return xx.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(xx) {
          return this._updateFrustumPlanes(), xx.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, ox.k)("Ray")
        }
        getForwardRayToRef(xx) {
          throw (0, ox.k)("Ray")
        }
        dispose(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.qL().stopAnimation(this), this.qL().removeCamera(this); this._rigCameras.length > 0;) {
            const xx = this._rigCameras.pop();
            xx && xx.dispose()
          }
          if (this._parentContainer) {
            const xx = this._parentContainer.cameras.indexOf(this);
            xx > -1 && this._parentContainer.cameras.splice(xx, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== xx.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let xx = this._postProcesses.length;
            for (; --xx >= 0;) {
              const Hx = this._postProcesses[xx];
              Hx && Hx.dispose(this)
            }
          }
          let rx = this.customRenderTargets.length;
          for (; --rx >= 0;) this.customRenderTargets[rx].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.qL().rj().releaseRenderPassId(this.renderPassId), super.dispose(Hx, Ox)
        }
        get isLeftCamera() {
          return this._isLeftCamera
        }
        get isRightCamera() {
          return this._isRightCamera
        }
        get leftCamera() {
          return this._rigCameras.length < 1 ? null : this._rigCameras[0]
        }
        get rightCamera() {
          return this._rigCameras.length < 2 ? null : this._rigCameras[1]
        }
        getLeftTarget() {
          return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
        }
        getRightTarget() {
          return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
        }
        setCameraRigMode(Hx, Ox) {
          if (this.cameraRigMode !== Hx) {
            for (; this._rigCameras.length > 0;) {
              const xx = this._rigCameras.pop();
              xx && xx.dispose()
            }
            if (this.cameraRigMode = Hx, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Ox.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== xx.RIG_MODE_NONE) {
              const xx = this.createRigCamera(this.name + "_L", 0);
              xx && (xx._isLeftCamera = !0);
              const Hx = this.createRigCamera(this.name + "_R", 1);
              Hx && (Hx._isRightCamera = !0), xx && Hx && (this._rigCameras.push(xx), this._rigCameras.push(Hx))
            }
            this._setRigMode(Ox), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(xx) {}
        _getVRProjectionMatrix() {
          return Jx.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.rj().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(xx, Hx) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[xx] = Hx, "interaxialDistance" === xx && (this._cameraRigParams.stereoHalfAngle = Hx / .0637 * (Math.PI / 180))
        }
        createRigCamera(xx, Hx) {
          return null
        }
        _updateRigCameras() {
          for (let xx = 0; xx < this._rigCameras.length; xx++) this._rigCameras[xx].minZ = this.minZ, this._rigCameras[xx].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[xx].fov = this.fov, this._rigCameras[xx].upVector.xR(this.upVector);
          this.cameraRigMode === xx.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const xx = jx.c.Serialize(this);
          return xx.uniqueId = this.uniqueId, xx.type = this.getClassName(), this.parent && this.parent._serializeAsParent(xx), this.inputs && this.inputs.serialize(xx), jx.c.AppendSerializedAnimations(this, xx), xx.bN = this.serializeAnimationRanges(), xx.isEnabled = this.isEnabled(), xx
        }
        clone(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const rx = jx.c.Clone(xx.GetConstructorFromName(this.getClassName(), Hx, this.qL(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return rx.name = Hx, rx.parent = Ox, this.onClonedObservable.notifyObservers(rx), rx
        }
        Z5(xx) {
          const Hx = Jx.n.Zero();
          return this.getDirectionToRef(xx, Hx), Hx
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(xx, Hx) {
          Jx.n.TransformNormalToRef(xx, this.getWorldMatrix(), Hx)
        }
        static GetConstructorFromName(Hx, Ox, rx) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            hx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const cx = tx.c.Construct(Hx, Ox, rx, {
            interaxial_distance: Kx,
            isStereoscopicSideBySide: hx
          });
          return cx || (() => xx._CreateDefaultParsedCamera(Ox, rx))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let xx = this.qL().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (xx *= -1), xx
        }
      }, (() => {
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, Kx.J)("position")], Ox = [(0, Kx.J)("upVector")], Dx = [(0, Kx.L)()], Nx = [(0, Kx.L)()], Ax = [(0, Kx.L)()], fx = [(0, Kx.L)()], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.L)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.L)()], ux = [(0, Kx.L)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], Mx = [(0, Kx.L)()], (0, rx.h)(xx, null, Dx, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoLeft" in xx,
            get: xx => xx.orthoLeft
          },
          metadata: hx
        }, null, mx), (0, rx.h)(xx, null, Nx, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoRight" in xx,
            get: xx => xx.orthoRight
          },
          metadata: hx
        }, null, mx), (0, rx.h)(xx, null, Ax, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoBottom" in xx,
            get: xx => xx.orthoBottom
          },
          metadata: hx
        }, null, mx), (0, rx.h)(xx, null, fx, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoTop" in xx,
            get: xx => xx.orthoTop
          },
          metadata: hx
        }, null, mx), (0, rx.h)(xx, null, Wx, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: xx => "inertia" in xx,
            get: xx => xx.inertia
          },
          metadata: hx
        }, null, mx), (0, rx.h)(xx, null, Yx, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: xx => "mode" in xx,
            get: xx => xx.mode
          },
          metadata: hx
        }, null, mx), (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: xx => "_position" in xx,
            get: xx => xx._position,
            set: (xx, Hx) => {
              xx._position = Hx
            }
          },
          metadata: hx
        }, sx, nx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: xx => "_upVector" in xx,
            get: xx => xx._upVector,
            set: (xx, Hx) => {
              xx._upVector = Hx
            }
          },
          metadata: hx
        }, lx, ex), (0, rx.h)(null, null, Tx, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: xx => "fov" in xx,
            get: xx => xx.fov,
            set: (xx, Hx) => {
              xx.fov = Hx
            }
          },
          metadata: hx
        }, px, Ex), (0, rx.h)(null, null, ax, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: xx => "projectionPlaneTilt" in xx,
            get: xx => xx.projectionPlaneTilt,
            set: (xx, Hx) => {
              xx.projectionPlaneTilt = Hx
            }
          },
          metadata: hx
        }, Rx, Ux), (0, rx.h)(null, null, Px, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "minZ" in xx,
            get: xx => xx.minZ,
            set: (xx, Hx) => {
              xx.minZ = Hx
            }
          },
          metadata: hx
        }, qx, Lx), (0, rx.h)(null, null, zx, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "maxZ" in xx,
            get: xx => xx.maxZ,
            set: (xx, Hx) => {
              xx.maxZ = Hx
            }
          },
          metadata: hx
        }, Vx, wx), (0, rx.h)(null, null, Fx, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "layerMask" in xx,
            get: xx => xx.layerMask,
            set: (xx, Hx) => {
              xx.layerMask = Hx
            }
          },
          metadata: hx
        }, Bx, Zx), (0, rx.h)(null, null, ux, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "fovMode" in xx,
            get: xx => xx.fovMode,
            set: (xx, Hx) => {
              xx.fovMode = Hx
            }
          },
          metadata: hx
        }, gx, Cx), (0, rx.h)(null, null, dx, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "cameraRigMode" in xx,
            get: xx => xx.cameraRigMode,
            set: (xx, Hx) => {
              xx.cameraRigMode = Hx
            }
          },
          metadata: hx
        }, kx, yx), (0, rx.h)(null, null, Gx, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "interaxialDistance" in xx,
            get: xx => xx.interaxialDistance,
            set: (xx, Hx) => {
              xx.interaxialDistance = Hx
            }
          },
          metadata: hx
        }, vx, xH), (0, rx.h)(null, null, bx, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: xx => "isStereoscopicSideBySide" in xx,
            get: xx => xx.isStereoscopicSideBySide,
            set: (xx, Hx) => {
              xx.isStereoscopicSideBySide = Hx
            }
          },
          metadata: hx
        }, HH, OH), (0, rx.h)(null, null, Mx, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "ignoreCameraMaxZ" in xx,
            get: xx => xx.ignoreCameraMaxZ,
            set: (xx, Hx) => {
              xx.ignoreCameraMaxZ = Hx
            }
          },
          metadata: hx
        }, rH, KH), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx._CreateDefaultParsedCamera = (xx, Hx) => {
        throw (0, ox.k)("UniversalCamera")
      }, xx.PERSPECTIVE_CAMERA = 0, xx.ORTHOGRAPHIC_CAMERA = 1, xx.FOVMODE_VERTICAL_FIXED = 0, xx.FOVMODE_HORIZONTAL_FIXED = 1, xx.RIG_MODE_NONE = 0, xx.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, xx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, xx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, xx.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, xx.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, xx.RIG_MODE_VR = 20, xx.RIG_MODE_CUSTOM = 22, xx.ForceAttachControlToAlwaysPreventDefault = !1, xx
    })();

    function Ax(xx, Hx) {
      const Ox = xx.type,
        rx = Nx.GetConstructorFromName(Ox, xx.name, Hx, xx.interaxial_distance, xx.isStereoscopicSideBySide),
        Kx = jx.c.Parse(rx, xx, Hx);
      if (void 0 !== xx.parentId && (Kx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Kx._waitingParentInstanceIndex = xx.parentInstanceIndex), Kx.inputs && (Kx.inputs.parse(xx), Kx._setupInputs()), xx.upVector && (Kx.upVector = Jx.n.FromArray(xx.upVector)), Kx.setPosition && (Kx.position.BHx(0, 0, 0), Kx.setPosition(Jx.n.FromArray(xx.position))), xx.target && Kx.setTarget && Kx.setTarget(Jx.n.FromArray(xx.target)), xx.cameraRigMode) {
        const Hx = xx.interaxial_distance ? {
          interaxialDistance: xx.interaxial_distance
        } : {};
        Kx.setCameraRigMode(xx.cameraRigMode, Hx)
      }
      if (xx.animations) {
        for (let Hx = 0; Hx < xx.animations.length; Hx++) {
          const Ox = xx.animations[Hx],
            rx = (0, Dx.d)("BABYLON.Animation");
          rx && Kx.animations.push(rx.Parse(Ox))
        }
        tx.c.ParseAnimationRanges(Kx, xx, Hx)
      }
      return xx.autoAnimate && Hx.beginAnimation(Kx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), void 0 !== xx.isEnabled && Kx.aY(xx.isEnabled), Kx
    }
    let fx = !1;

    function Tx() {
      fx || (fx = !0, Nx.Parse = Ax)
    }
  },
  42994: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox) {
        this._cameraPosition = Hx, this._behavior = Ox, this.activeInput = !1, this.speed = 1, this.M_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new rx.n, this.rotationAccumulatedPixels = new rx.n, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = rx.n.Zero(), this.rotationDeltaCurrentFrame = rx.n.Zero(), this._zoomVelocity = 0, this._panVelocity = new rx.n, this.referenceFrameRate = 60, this._rotationVelocity = new rx.n, this._prevFrameTimeMs = 0, this._scene = xx
      }
      computeCurrentFrameDeltas() {
        const xx = this._scene.rj().getDeltaTime(),
          Hx = this._getEffectiveDeltaMs(xx);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.NHx(0), this.rotationDeltaCurrentFrame.NHx(0), this.zoomDeltaCurrentFrame = 0, void(xx > 0 && (this._prevFrameTimeMs = xx));
        this.panDeltaCurrentFrame.NHx(0), this.rotationDeltaCurrentFrame.NHx(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.BHx(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Hx, this.panDeltaCurrentFrame), this._rotationVelocity.BHx(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.BHx(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Hx, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Hx, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.M_ * this._zoomSpeedMultiplier) * Hx, xx > 0 && (this._prevFrameTimeMs = xx), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.NHx(0), this.rotationAccumulatedPixels.NHx(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.NHx(0), this.rotationAccumulatedPixels.NHx(0)
      }
      resetPanVelocity() {
        this._panVelocity.NHx(0), this.panAccumulatedPixels.NHx(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(xx) {
        const Hx = this._scene.rj().getDeltaTime(),
          Ox = this._getEffectiveDeltaMs(Hx),
          rx = 1e3 / this.referenceFrameRate;
        return Math.pow(xx, Ox / rx)
      }
      getFrameIndependentInputScale(xx) {
        const Hx = 1 - xx;
        if (Hx <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(xx)) / Hx
      }
      _getEffectiveDeltaMs(xx) {
        return xx > 0 ? xx : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(xx, Hx, Ox) {
        let rx = xx;
        const Kx = this._scene.rj().getDeltaTime(),
          hx = this._getEffectiveDeltaMs(Kx);
        if (0 === hx) return rx;
        const cx = this.getFrameIndependentDecay(Ox);
        if (rx *= cx, 0 !== Hx || this.activeInput) {
          const xx = 1 - Ox;
          rx += Hx / hx * (xx > 0 ? (1 - cx) / xx : 1)
        } else Math.abs(rx) < 1e-6 && (rx = 0);
        return rx
      }
    }
  },
  42999: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      constructor(xx, Hx) {
        this.inputMap = [], this.handlers = xx, this._createDefaultEntries = Hx, this.resetInputMap()
      }
      resolveInteraction(xx, Hx) {
        for (const Ox of this.inputMap)
          if (Ox.source === xx && this._entryMatches(Ox, Hx)) return Ox;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(xx, Hx, Ox) {
        const rx = this.inputMap;
        for (let Kx = 0; Kx < rx.length; Kx++) {
          const hx = rx[Kx];
          if (hx.source === xx && hx.interaction === Hx && this._entryConditionsMatch(hx, Ox)) return hx
        }
      }
      getEntries(xx, Hx, Ox) {
        const rx = [],
          Kx = this.inputMap;
        for (let hx = 0; hx < Kx.length; hx++) {
          const cx = Kx[hx];
          cx.source === xx && cx.interaction === Hx && this._entryConditionsMatch(cx, Ox) && rx.push(cx)
        }
        return rx
      }
      addEntry(xx) {
        const Hx = this._entrySpecificity(xx);
        let Ox = this.inputMap.length;
        for (let rx = 0; rx < this.inputMap.length; rx++)
          if (this._entrySpecificity(this.inputMap[rx]) < Hx) {
            Ox = rx;
            break
          } this.inputMap.splice(Ox, 0, xx)
      }
      setInteraction(xx, Hx, Ox) {
        const rx = this.resolveInteraction(xx, Hx);
        return rx && this._entryCoversAllConditionsOf(rx, Hx) ? (rx.interaction = Ox, !0) : (this.addEntry({
          source: xx,
          ...Hx ?? {},
          interaction: Ox
        }), !0)
      }
      _entryCoversAllConditionsOf(xx, Hx) {
        if (!Hx) return !0;
        const Ox = xx;
        for (const rx of Object.keys(Hx)) {
          const xx = Hx[rx];
          if (void 0 !== xx)
            if ("modifiers" === rx) {
              const Hx = Ox.modifiers ?? {};
              for (const Ox of Object.keys(xx))
                if (void 0 !== xx[Ox] && void 0 === Hx[Ox]) return !1
            } else if (void 0 === Ox[rx]) return !1
        }
        return !0
      }
      setInteractions(xx, Hx, Ox) {
        let rx = 0;
        const Kx = this.inputMap;
        for (let hx = 0; hx < Kx.length; hx++) {
          const cx = Kx[hx];
          cx.source === xx && this._entryMatches(cx, Hx) && (cx.interaction = Ox, rx++)
        }
        return rx
      }
      _entryMatches(xx, Hx) {
        switch (xx.source) {
          case "pointer":
            return (void 0 === xx.button || xx.button === Hx?.button) && this._matchModifiers(xx.modifiers, Hx?.modifiers);
          case "wheel":
            return this._matchModifiers(xx.modifiers, Hx?.modifiers);
          case "touch":
            return void 0 === xx.touchCount || xx.touchCount === Hx?.touchCount;
          case "keyboard":
            return (void 0 === xx.key || (Array.isArray(xx.key) ? -1 !== xx.key.indexOf(Hx?.key ?? -1) : xx.key === Hx?.key)) && this._matchModifiers(xx.modifiers, Hx?.modifiers)
        }
      }
      _entryConditionsMatch(xx, Hx) {
        if (!Hx) return !0;
        switch (xx.source) {
          case "pointer":
            return (!("button" in Hx) || xx.button === Hx.button) && (!("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers));
          case "wheel":
            return !("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers);
          case "touch":
            return !("touchCount" in Hx) || xx.touchCount === Hx.touchCount;
          case "keyboard":
            if ("key" in Hx) {
              if (void 0 === xx.key) return void 0 === Hx.key;
              if (void 0 === Hx.key || (Array.isArray(xx.key) ? -1 === xx.key.indexOf(Hx.key) : xx.key !== Hx.key)) return !1
            }
            return !("modifiers" in Hx) || this._entryModifiersMatch(xx.modifiers, Hx.modifiers)
        }
      }
      _entrySpecificity(xx) {
        let Hx = 0;
        return "button" in xx && void 0 !== xx.button && Hx++, "key" in xx && void 0 !== xx.key && Hx++, "touchCount" in xx && void 0 !== xx.touchCount && Hx++, "modifiers" in xx && xx.modifiers && Hx++, Hx
      }
      _matchModifiers(xx, Hx) {
        return !xx || (void 0 === xx.ctrl || xx.ctrl === (Hx?.ctrl ?? !1)) && ((void 0 === xx.shift || xx.shift === (Hx?.shift ?? !1)) && (void 0 === xx.alt || xx.alt === (Hx?.alt ?? !1)))
      }
      _entryModifiersMatch(xx, Hx) {
        if (!Hx) return !xx;
        return void 0 !== Hx.ctrl || void 0 !== Hx.shift || void 0 !== Hx.alt ? (void 0 === Hx.ctrl || xx?.ctrl === Hx.ctrl) && ((void 0 === Hx.shift || xx?.shift === Hx.shift) && (void 0 === Hx.alt || xx?.alt === Hx.alt)) : !xx || void 0 === xx.ctrl && void 0 === xx.shift && void 0 === xx.alt
      }
    }
  },
  42981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Ax,
      d: () => jx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42986),
      cx = Ox(39428),
      Jx = Ox(39437),
      tx = Ox(42992),
      Sx = Ox(42989),
      Dx = Ox(42994),
      ox = Ox(42999);
    class ix extends Dx.b {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox), this.input = new ox.e({
          translate: (xx, Hx, Ox) => {
            this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += Hx, this.panAccumulatedPixels.z += Ox
          },
          rotate: (xx, Hx) => {
            this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Hx
          }
        }, (() => this._createDefaultInputMap()))
      }
      _createDefaultInputMap() {
        return [{
          source: "pointer",
          interaction: "rotate"
        }, {
          source: "keyboard",
          interaction: "translate"
        }, {
          source: "keyboard",
          interaction: "rotate"
        }, {
          source: "touch",
          interaction: "rotate"
        }, {
          source: "touch",
          interaction: "translate"
        }]
      }
    }
    const Xx = cx.b.Zero(),
      Ix = cx.f.Identity();
    let jx = (() => {
        var xx;
        let Hx, Ox, Sx, Dx, ox = hx.d,
          jx = [],
          Nx = [],
          Ax = [],
          fx = [],
          Tx = [],
          ax = [],
          Px = [],
          zx = [];
        return xx = class extends ox {
          get inertia() {
            return this._targetInertia
          }
          set inertia(xx) {
            this._targetInertia = xx, this.movement && (this.movement.panInertia = xx, this.movement.rotationInertia = xx)
          }
          constructor(xx, Hx, Ox) {
            super(xx, Hx, Ox, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new cx.n(0, 0, 0), this.cameraRotation = new cx.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, rx.k)(this, jx, !1), this.rotation = ((0, rx.k)(this, Nx), (0, rx.k)(this, Ax, void 0)), this.rotationQuaternion = (0, rx.k)(this, fx), this.speed = (0, rx.k)(this, Tx, 2), this.noRotationConstraint = ((0, rx.k)(this, ax), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Jx.c, this._rotationEpsilon = Jx.c, this.lockedTarget = (0, rx.k)(this, Px, null), this._currentTarget = ((0, rx.k)(this, zx), cx.n.Zero()), this._initialFocalDistance = 1, this._viewMatrix = cx.b.Zero(), this._cameraTransformMatrix = cx.b.Zero(), this._cameraRotationMatrix = cx.b.Zero(), this._transformedReferencePoint = cx.n.Zero(), this._deferredPositionUpdate = new cx.n, this._deferredRotationQuaternionUpdate = new cx.f, this._deferredRotationUpdate = new cx.n, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = cx.n.Forward(this.qL().useRightHandedSystem), this.rotation = new cx.n(0, this.qL().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new ix(this.qL(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(xx) {
            this.getWorldMatrix();
            const Hx = cx.j.hj[0],
              Ox = cx.j.hj[1];
            return Ox.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Ox, Hx), Hx.scaleInPlace(xx), this.globalPosition.add(Hx)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const xx = this.lockedTarget;
              xx.computeWorldMatrix().getTranslationToRef(xx.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.BHx(0, 0, 0), this.cameraRotation.BHx(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new cx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new cx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new cx.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(xx) {
            xx || super._updateCache();
            const Hx = this._getLockedTargetPosition();
            Hx ? this._cache.lockedTarget ? this._cache.lockedTarget.xR(Hx) : this._cache.lockedTarget = Hx.clone() : this._cache.lockedTarget = null, this._cache.rotation.xR(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.xR(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const xx = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(xx) : !xx) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const xx = this.rj();
            return this.speed * Math.sqrt(xx.getDeltaTime() / (100 * xx.getFps()))
          }
          setTarget(xx) {
            this.upVector.normalize(), this._initialFocalDistance = xx.subtract(this.position).length(), this.position.z === xx.z && (this.position.z += Jx.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.qL().useRightHandedSystem ? cx.b.LookAtRHToRef(this.position, xx, cx.n.UpReadOnly, Xx) : cx.b.LookAtLHToRef(this.position, xx, cx.n.UpReadOnly, Xx), Xx.invert();
            const Hx = this.rotationQuaternion || Ix;
            cx.f.FromRotationMatrixToRef(Xx, Hx), Hx.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(xx) {
            this.setTarget(xx)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(cx.j.Matrix[0]), cx.n.TransformNormalToRef(this.cameraDirection, cx.j.Matrix[0], cx.j.hj[0]), this._deferredPositionUpdate.addInPlace(cx.j.hj[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.xR(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.xR(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const xx = this.movement,
              Hx = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            xx.panAccumulatedPixels.addInPlace(this.cameraDirection), xx.rotationAccumulatedPixels.x += this.cameraRotation.x, xx.rotationAccumulatedPixels.y += this.cameraRotation.y, xx.computeCurrentFrameDeltas(), this.cameraDirection.xR(xx.panDeltaCurrentFrame), this.cameraRotation.set(xx.rotationDeltaCurrentFrame.x, xx.rotationDeltaCurrentFrame.y);
            const Ox = this.speed * this._panningEpsilon;
            !Hx && Math.abs(this.cameraDirection.x) < Ox && Math.abs(this.cameraDirection.y) < Ox && Math.abs(this.cameraDirection.z) < Ox && (this.cameraDirection.NHx(0), xx.resetPanVelocity());
            const rx = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Kx = this._decideIfNeedsToMove(),
              hx = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.xR(this.rotation), this._deferredPositionUpdate.xR(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.xR(this.rotationQuaternion), Kx && this._updatePosition(), hx) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * rx, this._deferredRotationUpdate.y += this.cameraRotation.y * rx, !this.noRotationConstraint) {
                const xx = 1.570796;
                this._deferredRotationUpdate.x > xx && (this._deferredRotationUpdate.x = xx), this._deferredRotationUpdate.x < -xx && (this._deferredRotationUpdate.x = -xx)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.xR(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (cx.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.xR(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.NHx(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : cx.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return cx.n.TransformNormalToRef(cx.n.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), cx.n.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? tx.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (cx.f.FromEulerVectorToRef(this.rotation, Ix), tx.c.Y.rotateByQuaternionToRef(Ix, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(xx, Hx, Ox) {
            if (this.qL().useRightHandedSystem ? cx.b.LookAtRHToRef(xx, Hx, Ox, this._viewMatrix) : cx.b.LookAtLHToRef(xx, Hx, Ox, this._viewMatrix), this.parent) {
              const xx = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(xx, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Hx, Ox) {
            if (this.cameraRigMode !== hx.d.RIG_MODE_NONE) {
              const Ox = new xx(Hx, this.position.clone(), this.qL());
              return Ox.isRigCamera = !0, Ox.rigParent = this, this.cameraRigMode === hx.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new cx.f), Ox._cameraRigParams = {}, Ox.rotationQuaternion = new cx.f), Ox.mode = this.mode, Ox.orthoLeft = this.orthoLeft, Ox.orthoRight = this.orthoRight, Ox.orthoTop = this.orthoTop, Ox.orthoBottom = this.orthoBottom, Ox
            }
            return null
          }
          _updateRigCameras() {
            const xx = this._rigCameras[0],
              Hx = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case hx.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case hx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case hx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case hx.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case hx.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const Ox = this.cameraRigMode === hx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  rx = this.cameraRigMode === hx.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Ox, xx), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * rx, Hx);
                break
              }
              case hx.d.RIG_MODE_VR:
                xx.rotationQuaternion && Hx.rotationQuaternion && this.rotationQuaternion ? (xx.rotationQuaternion.xR(this.rotationQuaternion), Hx.rotationQuaternion.xR(this.rotationQuaternion)) : (xx.rotation.xR(this.rotation), Hx.rotation.xR(this.rotation)), xx.position.xR(this.position), Hx.position.xR(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Hx, Ox) {
            this.getTarget().subtractToRef(this.position, xx._TargetFocalPoint), xx._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const rx = xx._TargetFocalPoint.addInPlace(this.position);
            cx.b.TranslationToRef(-rx.x, -rx.y, -rx.z, xx._TargetTransformMatrix), xx._TargetTransformMatrix.multiplyToRef(cx.b.RotationAxis(Ox.upVector, Hx), xx._RigCamTransformMatrix), cx.b.TranslationToRef(rx.x, rx.y, rx.z, xx._TargetTransformMatrix), xx._RigCamTransformMatrix.multiplyToRef(xx._TargetTransformMatrix, xx._RigCamTransformMatrix), cx.n.TransformCoordinatesToRef(this.position, xx._RigCamTransformMatrix, Ox.position), Ox.setTarget(rx)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(ox[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.J)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.B)("lockedTargetId")], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: xx => "updateUpVectorFromRotation" in xx,
              get: xx => xx.updateUpVectorFromRotation,
              set: (xx, Hx) => {
                xx.updateUpVectorFromRotation = Hx
              }
            },
            metadata: hx
          }, jx, Nx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: xx => "rotation" in xx,
              get: xx => xx.rotation,
              set: (xx, Hx) => {
                xx.rotation = Hx
              }
            },
            metadata: hx
          }, Ax, fx), (0, rx.h)(null, null, Sx, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: xx => "speed" in xx,
              get: xx => xx.speed,
              set: (xx, Hx) => {
                xx.speed = Hx
              }
            },
            metadata: hx
          }, Tx, ax), (0, rx.h)(null, null, Dx, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: xx => "lockedTarget" in xx,
              get: xx => xx.lockedTarget,
              set: (xx, Hx) => {
                xx.lockedTarget = Hx
              }
            },
            metadata: hx
          }, Px, zx), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx._RigCamTransformMatrix = new cx.b, xx._TargetTransformMatrix = new cx.b, xx._TargetFocalPoint = new cx.n, xx
      })(),
      Nx = !1;

    function Ax() {
      Nx || (Nx = !0, Sx.c.AddNodeConstructor("TargetCamera", ((xx, Hx) => () => new jx(xx, cx.n.Zero(), Hx))))
    }
  },
  42675: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(42617);
    let Kx = !1;

    function hx() {
      Kx || (Kx = !0, rx.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, rx.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, rx.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, rx.d.prototype.getAspectRatio = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = xx.viewport;
        return this.getRenderWidth(Hx) * Ox.width / (this.getRenderHeight(Hx) * Ox.height)
      }, rx.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, rx.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42773: (xx, Hx, Ox) => {
    var rx = Ox(42617),
      Kx = Ox(42780);
    let hx = !1;
    hx || (hx = !0, (0, Kx.u)(), rx.d.prototype._loadFileAsync = async function(xx, Hx, Ox) {
      return await new Promise(((rx, Kx) => {
        this._loadFile(xx, (xx => {
          rx(xx)
        }), void 0, Hx, Ox, ((xx, Hx) => {
          Kx(Hx)
        }))
      }))
    })
  },
  42765: (xx, Hx, Ox) => {
    (0, Ox(42681).e)()
  },
  42681: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(42617);
    let Kx = !1;

    function hx() {
      Kx || (Kx = !0, rx.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, rx.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, rx.d.prototype.createRenderPassId = function(xx) {
        const Hx = ++rx.d._RenderPassIdCounter;
        return this._renderPassNames[Hx] = xx ?? "NONAME", Hx
      }, rx.d.prototype.releaseRenderPassId = function(xx) {
        this._renderPassNames[xx] = void 0;
        for (let Hx = 0; Hx < this.scenes.length; ++Hx) {
          const Ox = this.scenes[Hx];
          for (let Hx = 0; Hx < Ox.meshes.length; ++Hx) {
            const rx = Ox.meshes[Hx];
            if (rx._releaseRenderPassId(xx), rx.YG)
              for (let Hx = 0; Hx < rx.YG.length; ++Hx) {
                rx.YG[Hx]._removeDrawWrapper(xx)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(xx)
      })
    }
  },
  42827: (xx, Hx, Ox) => {
    var rx = Ox(42833),
      Kx = Ox(42617);
    let hx = !1;
    hx || (hx = !0, Kx.d.GetCompatibleTextureLoader = rx.d)
  },
  42690: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(42556);
    let Kx = !1;

    function hx() {
      Kx || (Kx = !0, rx.ThinEngine.prototype.setAlphaMode = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[Ox] === xx) {
          if (!Hx) {
            const Hx = 0 === xx;
            this.depthCullingState.depthMask !== Hx && (this.depthCullingState.depthMask = Hx)
          }
          return
        }
        const rx = 0 === xx;
        this._alphaState.setAlphaBlend(!rx, Ox), this._alphaState.setAlphaMode(xx, Ox), Hx || (this.depthCullingState.depthMask = rx), this._alphaMode[Ox] = xx
      })
    }
  },
  42701: (xx, Hx, Ox) => {
    var rx = Ox(42540),
      Kx = Ox(41066),
      hx = Ox(42556),
      cx = Ox(42710),
      Jx = Ox(42658);
    class tx extends cx.e {
      setDepthStencilTexture(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(xx, Hx), !xx) return;
        const Ox = this._engine,
          rx = this._context,
          Kx = xx._hardwareTexture;
        if (Kx && xx._autoMSAAManagement && this._MSAAFramebuffer) {
          const Hx = Ox._currentFramebuffer;
          Ox._bindUnboundFramebuffer(this._MSAAFramebuffer), rx.framebufferRenderbuffer(rx.FRAMEBUFFER, (0, Jx.c)(xx.format) ? rx.DEPTH_STENCIL_ATTACHMENT : rx.DEPTH_ATTACHMENT, rx.RENDERBUFFER, Kx.getMSAARenderBuffer()), Ox._bindUnboundFramebuffer(Hx)
        }
      }
      constructor(xx, Hx, Ox, rx, Kx) {
        super(xx, Hx, Ox, rx), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Kx
      }
      _cloneRenderTargetWrapper() {
        let xx;
        return this._colorTextureArray && this._depthStencilTextureArray ? (xx = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), xx.texture.isReady = !0) : xx = super._cloneRenderTargetWrapper(), xx
      }
      _swapRenderTargetWrapper(xx) {
        super._swapRenderTargetWrapper(xx), xx._framebuffer = this._framebuffer, xx._depthStencilBuffer = this._depthStencilBuffer, xx._MSAAFramebuffer = this._MSAAFramebuffer, xx._colorTextureArray = this._colorTextureArray, xx._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const xx = this._engine,
            Hx = xx._currentFramebuffer,
            Ox = this._context;
          xx._bindUnboundFramebuffer(this._framebuffer), Ox.framebufferRenderbuffer(Ox.FRAMEBUFFER, Ox.DEPTH_STENCIL_ATTACHMENT, Ox.RENDERBUFFER, null), Ox.framebufferRenderbuffer(Ox.FRAMEBUFFER, Ox.DEPTH_ATTACHMENT, Ox.RENDERBUFFER, null), Ox.framebufferRenderbuffer(Ox.FRAMEBUFFER, Ox.STENCIL_ATTACHMENT, Ox.RENDERBUFFER, null), xx._bindUnboundFramebuffer(Hx), Ox.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(xx, Hx, Ox, rx, Kx, hx)
      }
      shareDepth(xx) {
        super.shareDepth(xx);
        const Hx = this._context,
          Ox = this._depthStencilBuffer,
          rx = xx._MSAAFramebuffer || xx._framebuffer,
          Kx = this._engine;
        xx._depthStencilBuffer && xx._depthStencilBuffer !== Ox && Hx.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = Ox;
        const hx = xx._generateStencilBuffer ? Hx.DEPTH_STENCIL_ATTACHMENT : Hx.DEPTH_ATTACHMENT;
        Kx._bindUnboundFramebuffer(rx), Hx.framebufferRenderbuffer(Hx.FRAMEBUFFER, hx, Hx.RENDERBUFFER, Ox), Kx._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kx = xx._hardwareTexture;
        if (!Kx) return;
        const hx = this._framebuffer,
          cx = this._engine,
          Jx = cx._currentFramebuffer;
        let tx;
        if (cx._bindUnboundFramebuffer(hx), cx.mj > 1) {
          const hx = this._context;
          tx = hx["COLOR_ATTACHMENT" + Hx], xx.is2DArray || xx.is3D ? (Ox = Ox ?? this.layerIndices?.[Hx] ?? 0, hx.framebufferTextureLayer(hx.FRAMEBUFFER, tx, Kx.underlyingResource, rx, Ox)) : xx.isCube ? (Ox = Ox ?? this.faceIndices?.[Hx] ?? 0, hx.framebufferTexture2D(hx.FRAMEBUFFER, tx, hx.TEXTURE_CUBE_MAP_POSITIVE_X + Ox, Kx.underlyingResource, rx)) : hx.framebufferTexture2D(hx.FRAMEBUFFER, tx, hx.TEXTURE_2D, Kx.underlyingResource, rx)
        } else {
          const xx = this._context;
          tx = xx["COLOR_ATTACHMENT" + Hx + "_WEBGL"];
          const hx = void 0 !== Ox ? xx.TEXTURE_CUBE_MAP_POSITIVE_X + Ox : xx.TEXTURE_2D;
          xx.framebufferTexture2D(xx.FRAMEBUFFER, tx, hx, Kx.underlyingResource, rx)
        }
        if (xx._autoMSAAManagement && this._MSAAFramebuffer) {
          const xx = this._context;
          cx._bindUnboundFramebuffer(this._MSAAFramebuffer), xx.framebufferRenderbuffer(xx.FRAMEBUFFER, tx, xx.RENDERBUFFER, Kx.getMSAARenderBuffer())
        }
        cx._bindUnboundFramebuffer(Jx)
      }
      setTexture(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(xx, Hx, Ox), this._bindTextureRenderTarget(xx, Hx)
      }
      setLayerAndFaceIndices(xx, Hx) {
        if (super.setLayerAndFaceIndices(xx, Hx), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Ox = this._attachments?.length ?? this.textures.length;
        for (let rx = 0; rx < Ox; rx++) {
          const xx = this.textures[rx];
          xx && (xx.is2DArray || xx.is3D ? this._bindTextureRenderTarget(xx, rx, this.layerIndices[rx]) : xx.isCube ? this._bindTextureRenderTarget(xx, rx, this.faceIndices[rx]) : this._bindTextureRenderTarget(xx, rx))
        }
      }
      setLayerAndFaceIndex() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(xx, Hx, Ox), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const rx = this.textures[xx];
        rx.is2DArray || rx.is3D ? this._bindTextureRenderTarget(this.textures[xx], xx, this.layerIndices[xx]) : rx.isCube && this._bindTextureRenderTarget(this.textures[xx], xx, this.faceIndices[xx])
      }
      resolveMSAATextures() {
        const xx = this._engine,
          Hx = xx._currentFramebuffer;
        xx._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), xx._bindUnboundFramebuffer(Hx)
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Hx = this._context;
        xx || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Hx.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Hx.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Hx.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(xx)
      }
    }
    let Sx = !1;
    Sx || (Sx = !0, hx.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(xx, Hx, Ox) {
      const rx = new tx(xx, Hx, Ox, this, this._gl);
      return this._renderTargetWrapperCache.push(rx), rx
    }, hx.ThinEngine.prototype.createRenderTargetTexture = function(xx, Hx) {
      const Ox = this._createHardwareRenderTargetWrapper(!1, !1, xx);
      let rx, Kx, hx = !0,
        cx = !1,
        Jx = !1,
        tx = 1;
      void 0 !== Hx && "object" === typeof Hx && (hx = Hx.generateDepthBuffer ?? !0, cx = !!Hx.generateStencilBuffer, Jx = !!Hx.noColorAttachment, rx = Hx.colorAttachment, tx = Hx.samples ?? 1, Kx = Hx.label);
      const Sx = rx || (Jx ? null : this._createInternalTexture(xx, Hx, !0, 5)),
        Dx = xx.width || xx,
        ox = xx.height || xx,
        ix = this._currentFramebuffer,
        Xx = this._gl,
        Ix = Xx.createFramebuffer();
      if (this._bindUnboundFramebuffer(Ix), Ox._depthStencilBuffer = this._setupFramebufferDepthAttachments(cx, hx, Dx, ox), !Sx || Sx.is2DArray || Sx.is3D || Xx.framebufferTexture2D(Xx.FRAMEBUFFER, Xx.COLOR_ATTACHMENT0, Xx.TEXTURE_2D, Sx._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(ix), Ox.label = Kx ?? "RenderTargetWrapper", Ox._framebuffer = Ix, Ox._generateDepthBuffer = hx, Ox._generateStencilBuffer = cx, Ox.setTextures(Sx), rx) {
        if (Ox._samples = rx.samples, rx.samples > 1) {
          const xx = rx._hardwareTexture.getMSAARenderBuffer(0);
          Ox._MSAAFramebuffer = Xx.createFramebuffer(), this._bindUnboundFramebuffer(Ox._MSAAFramebuffer), Xx.framebufferRenderbuffer(Xx.FRAMEBUFFER, Xx.COLOR_ATTACHMENT0, Xx.RENDERBUFFER, xx), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(Ox, tx);
      return Ox
    }, hx.ThinEngine.prototype._createDepthStencilTexture = function(xx, Hx, Ox) {
      const hx = this._gl,
        cx = xx.layers || 0,
        tx = xx.depth || 0;
      let Sx = hx.TEXTURE_2D;
      0 !== cx ? Sx = hx.TEXTURE_2D_ARRAY : 0 !== tx && (Sx = hx.TEXTURE_3D);
      const Dx = new rx.c(this, 12);
      if (Dx.label = Hx.label, !this._caps.depthTextureExtension) return Kx.d.Error("Depth texture is not supported by your browser or hardware."), Dx;
      const ox = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Hx
      };
      if (this._bindTextureDirectly(Sx, Dx, !0), this._setupDepthStencilTexture(Dx, xx, 0 !== ox.comparisonFunction && ox.bilinearFiltering, ox.comparisonFunction, ox.samples), void 0 !== ox.depthTextureFormat) {
        if (15 !== ox.depthTextureFormat && 16 !== ox.depthTextureFormat && 17 !== ox.depthTextureFormat && 13 !== ox.depthTextureFormat && 14 !== ox.depthTextureFormat && 18 !== ox.depthTextureFormat) return Kx.d.Error(`Depth texture ${ox.depthTextureFormat} format is not supported.`), Dx;
        Dx.format = ox.depthTextureFormat
      } else Dx.format = ox.generateStencil ? 13 : 16;
      const ix = (0, Jx.c)(Dx.format),
        Xx = this._getWebGLTextureTypeFromDepthTextureFormat(Dx.format),
        Ix = ix ? hx.DEPTH_STENCIL : hx.DEPTH_COMPONENT,
        jx = this._getInternalFormatFromDepthTextureFormat(Dx.format, !0, ix);
      return Dx.is2DArray ? hx.texImage3D(Sx, 0, jx, Dx.width, Dx.height, cx, 0, Ix, Xx, null) : Dx.is3D ? hx.texImage3D(Sx, 0, jx, Dx.width, Dx.height, tx, 0, Ix, Xx, null) : hx.texImage2D(Sx, 0, jx, Dx.width, Dx.height, 0, Ix, Xx, null), this._bindTextureDirectly(Sx, null), this._internalTexturesCache.push(Dx), Ox._depthStencilBuffer && (hx.deleteRenderbuffer(Ox._depthStencilBuffer), Ox._depthStencilBuffer = null), this._bindUnboundFramebuffer(Ox._MSAAFramebuffer ?? Ox._framebuffer), Ox._generateStencilBuffer = ix, Ox._depthStencilTextureWithStencil = ix, Ox._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ox._generateStencilBuffer, Ox._generateDepthBuffer, Ox.width, Ox.height, Ox.samples, Dx.format), this._bindUnboundFramebuffer(null), Dx
    }, hx.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(xx, Hx) {
      if (this.mj < 2 || !xx) return 1;
      if (xx.samples === Hx) return Hx;
      const Ox = this._gl;
      Hx = Math.min(Hx, this.getCaps().maxMSAASamples), xx._depthStencilBuffer && (Ox.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = null), xx._MSAAFramebuffer && (Ox.deleteFramebuffer(xx._MSAAFramebuffer), xx._MSAAFramebuffer = null);
      const rx = xx.texture?._hardwareTexture;
      if (rx?.releaseMSAARenderBuffers(), xx.texture && Hx > 1 && "function" === typeof Ox.renderbufferStorageMultisample) {
        const Kx = Ox.createFramebuffer();
        if (!Kx) throw new Error("Unable to create multi sampled framebuffer");
        xx._MSAAFramebuffer = Kx, this._bindUnboundFramebuffer(xx._MSAAFramebuffer);
        const hx = this._createRenderBuffer(xx.texture.width, xx.texture.height, Hx, -1, this._getRGBABufferInternalSizedFormat(xx.texture.type, xx.texture.format, xx.texture._useSRGBBuffer), Ox.COLOR_ATTACHMENT0, !1);
        if (!hx) throw new Error("Unable to create multi sampled framebuffer");
        rx?.addMSAARenderBuffer(hx)
      }
      this._bindUnboundFramebuffer(xx._MSAAFramebuffer ?? xx._framebuffer), xx.texture && (xx.texture.samples = Hx), xx._samples = Hx;
      const Kx = xx._depthStencilTexture ? xx._depthStencilTexture.format : void 0;
      return xx._depthStencilBuffer = this._setupFramebufferDepthAttachments(xx._generateStencilBuffer, xx._generateDepthBuffer, xx.width, xx.height, Hx, Kx), this._bindUnboundFramebuffer(null), Hx
    }, hx.ThinEngine.prototype._setupDepthStencilTexture = function(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const hx = Hx.width ?? Hx,
        cx = Hx.height ?? Hx,
        Jx = Hx.layers || 0,
        tx = Hx.depth || 0;
      xx.baseWidth = hx, xx.baseHeight = cx, xx.width = hx, xx.height = cx, xx.is2DArray = Jx > 0, xx.depth = Jx || tx, xx.isReady = !0, xx.samples = Kx, xx.generateMipMaps = !1, xx.samplingMode = Ox ? 2 : 1, xx.type = 0, xx._comparisonFunction = rx;
      const Sx = this._gl,
        Dx = this._getTextureTarget(xx),
        ox = this._getSamplingParameters(xx.samplingMode, !1);
      Sx.texParameteri(Dx, Sx.TEXTURE_MAG_FILTER, ox.mag), Sx.texParameteri(Dx, Sx.TEXTURE_MIN_FILTER, ox.min), Sx.texParameteri(Dx, Sx.TEXTURE_WRAP_S, Sx.CLAMP_TO_EDGE), Sx.texParameteri(Dx, Sx.TEXTURE_WRAP_T, Sx.CLAMP_TO_EDGE), this.mj > 1 && (0 === rx ? (Sx.texParameteri(Dx, Sx.TEXTURE_COMPARE_FUNC, 515), Sx.texParameteri(Dx, Sx.TEXTURE_COMPARE_MODE, Sx.NONE)) : (Sx.texParameteri(Dx, Sx.TEXTURE_COMPARE_FUNC, rx), Sx.texParameteri(Dx, Sx.TEXTURE_COMPARE_MODE, Sx.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42528: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.c
    });
    var rx = Ox(42531);
    (0, Ox(42690).d)();
    var Kx = Ox(42556);
    let hx = !1;
    ! function() {
      if (hx) return;
      hx = !0;
      const xx = new WeakMap,
        Hx = new WeakMap,
        Ox = new WeakMap,
        rx = new WeakMap;
      Kx.ThinEngine.prototype.getAlphaToCoverage = function() {
        return xx.get(this) ?? !1
      }, Kx.ThinEngine.prototype.setAlphaToCoverage = function(Ox) {
        (xx.get(this) !== Ox || this._gl && Hx.get(this) !== this._gl) && (xx.set(this, Ox), this._gl && (Ox ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Hx.set(this, this._gl)))
      }, Object.defineProperty(Kx.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (rx.get(this) !== this._gl && (Ox.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), rx.set(this, this._gl)), Ox.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var cx = Ox(42540),
      Jx = Ox(41066),
      tx = Ox(42651);
    let Sx = !1;
    ! function() {
      function xx(xx, Hx, Ox, rx) {
        let Kx, hx = 1;
        1 === rx ? Kx = new Float32Array(Hx * Ox * 4) : 2 === rx ? (Kx = new Uint16Array(Hx * Ox * 4), hx = 15360) : Kx = 7 === rx ? new Uint32Array(Hx * Ox * 4) : new Uint8Array(Hx * Ox * 4);
        for (let cx = 0; cx < Hx; cx++)
          for (let rx = 0; rx < Ox; rx++) {
            const Ox = 3 * (rx * Hx + cx),
              Jx = 4 * (rx * Hx + cx);
            Kx[Jx + 0] = xx[Ox + 0], Kx[Jx + 1] = xx[Ox + 1], Kx[Jx + 2] = xx[Ox + 2], Kx[Jx + 3] = hx
          }
        return Kx
      }

      function Hx(xx) {
        return function(Hx, Ox, rx, Kx, hx, Jx, tx, Sx) {
          let Dx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const ix = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Xx = xx ? 10 : 11,
            Ix = new cx.c(this, Xx);
          Ix.baseWidth = Ox, Ix.baseHeight = rx, Ix.baseDepth = Kx, Ix.width = Ox, Ix.height = rx, Ix.depth = Kx, Ix.format = hx, Ix.type = ox, Ix.generateMipMaps = Jx, Ix.samplingMode = Sx, xx ? Ix.is3D = !0 : Ix.is2DArray = !0, this._doNotHandleContextLost || (Ix._bufferView = Hx), xx ? this.updateRawTexture3D(Ix, Hx, hx, tx, Dx, ox) : this.updateRawTexture2DArray(Ix, Hx, hx, tx, Dx, ox), this._bindTextureDirectly(ix, Ix, !0);
          const jx = this._getSamplingParameters(Sx, Jx);
          return this._gl.texParameteri(ix, this._gl.TEXTURE_MAG_FILTER, jx.mag), this._gl.texParameteri(ix, this._gl.TEXTURE_MIN_FILTER, jx.min), Jx && this._gl.generateMipmap(ix), this._bindTextureDirectly(ix, null), this._internalTexturesCache.push(Ix), Ix
        }
      }

      function Ox(xx) {
        return function(Hx, Ox, rx, Kx) {
          let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Jx = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            tx = this._getWebGLTextureType(cx),
            Sx = this._getInternalFormat(rx),
            Dx = this._getRGBABufferInternalSizedFormat(cx, rx);
          this._bindTextureDirectly(Jx, Hx, !0), this._unpackFlipY(void 0 === Kx || !!Kx), this._doNotHandleContextLost || (Hx._bufferView = Ox, Hx.format = rx, Hx.invertY = Kx, Hx._compression = hx), Hx.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), hx && Ox ? this._gl.compressedTexImage3D(Jx, 0, this.getCaps().s3tc[hx], Hx.width, Hx.height, Hx.depth, 0, Ox) : this._gl.texImage3D(Jx, 0, Dx, Hx.width, Hx.height, Hx.depth, 0, Sx, tx, Ox), Hx.generateMipMaps && this._gl.generateMipmap(Jx), this._bindTextureDirectly(Jx, null), Hx.isReady = !0
        }
      }
      Sx || (Sx = !0, Kx.ThinEngine.prototype.updateRawTexture = function(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!xx) return;
        const Jx = this._getRGBABufferInternalSizedFormat(hx, Ox, cx),
          tx = this._getInternalFormat(Ox),
          Sx = this._getWebGLTextureType(hx);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, xx, !0), this._unpackFlipY(void 0 === rx || !!rx), this._doNotHandleContextLost || (xx._bufferView = Hx, xx.format = Ox, xx.type = hx, xx.invertY = rx, xx._compression = Kx), xx.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Kx && Hx ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Kx], xx.width, xx.height, 0, Hx) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Jx, xx.width, xx.height, 0, tx, Sx, Hx), xx.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), xx.isReady = !0
      }, Kx.ThinEngine.prototype.createRawTexture = function(xx, Hx, Ox, rx, Kx, hx, Jx) {
        let tx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Dx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const ox = new cx.c(this, 3);
        ox.baseWidth = Hx, ox.baseHeight = Ox, ox.width = Hx, ox.height = Ox, ox.format = rx, ox.generateMipMaps = Kx, ox.samplingMode = Jx, ox.invertY = hx, ox._compression = tx, ox.type = Sx, ox._useSRGBBuffer = this._getUseSRGBBuffer(Dx, !Kx), this._doNotHandleContextLost || (ox._bufferView = xx), this.updateRawTexture(ox, xx, rx, hx, tx, Sx, ox._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, ox, !0);
        const ix = this._getSamplingParameters(Jx, Kx);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ix.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ix.min), Kx && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(ox), ox
      }, Kx.ThinEngine.prototype.createRawCubeTexture = function(xx, Hx, Ox, rx, Kx, hx, Sx) {
        let Dx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const ox = this._gl,
          ix = new cx.c(this, 8);
        ix.isCube = !0, ix.format = Ox, ix.type = rx, this._doNotHandleContextLost || (ix._bufferViewArray = xx);
        const Xx = this._getWebGLTextureType(rx);
        let Ix = this._getInternalFormat(Ox);
        Ix === ox.RGB && (Ix = ox.RGBA), Xx !== ox.FLOAT || this._caps.textureFloatLinearFiltering ? Xx !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Xx !== ox.FLOAT || this._caps.textureFloatRender ? Xx !== ox.HALF_FLOAT || this._caps.colorBufferFloat || (Kx = !1, Jx.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Kx = !1, Jx.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Kx = !1, Sx = 1, Jx.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Kx = !1, Sx = 1, Jx.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const jx = Hx,
          Nx = jx;
        ix.width = jx, ix.height = Nx, ix.invertY = hx, ix._compression = Dx;
        if (!this.needPOTTextures || (0, tx.g)(ix.width) && (0, tx.g)(ix.height) || (Kx = !1), xx) this.updateRawCubeTexture(ix, xx, Ox, rx, hx, Dx);
        else {
          const xx = this._getRGBABufferInternalSizedFormat(rx),
            Hx = 0;
          this._bindTextureDirectly(ox.TEXTURE_CUBE_MAP, ix, !0);
          for (let Ox = 0; Ox < 6; Ox++) Dx ? ox.compressedTexImage2D(ox.TEXTURE_CUBE_MAP_POSITIVE_X + Ox, Hx, this.getCaps().s3tc[Dx], ix.width, ix.height, 0, void 0) : ox.texImage2D(ox.TEXTURE_CUBE_MAP_POSITIVE_X + Ox, Hx, xx, ix.width, ix.height, 0, Ix, Xx, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ix, !0), xx && Kx && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Ax = this._getSamplingParameters(Sx, Kx);
        return ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_MAG_FILTER, Ax.mag), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_MIN_FILTER, Ax.min), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_WRAP_S, ox.CLAMP_TO_EDGE), ox.texParameteri(ox.TEXTURE_CUBE_MAP, ox.TEXTURE_WRAP_T, ox.CLAMP_TO_EDGE), this._bindTextureDirectly(ox.TEXTURE_CUBE_MAP, null), ix.generateMipMaps = Kx, ix.samplingMode = Sx, ix.isReady = !0, ix
      }, Kx.ThinEngine.prototype.updateRawCubeTexture = function(Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Hx._bufferViewArray = Ox, Hx.format = rx, Hx.type = Kx, Hx.invertY = hx, Hx._compression = cx;
        const Sx = this._gl,
          Dx = this._getWebGLTextureType(Kx);
        let ox = this._getInternalFormat(rx);
        const ix = this._getRGBABufferInternalSizedFormat(Kx);
        let Xx = !1;
        ox === Sx.RGB && (ox = Sx.RGBA, Xx = !0), this._bindTextureDirectly(Sx.TEXTURE_CUBE_MAP, Hx, !0), this._unpackFlipY(void 0 === hx || !!hx), Hx.width % 4 !== 0 && Sx.pixelStorei(Sx.UNPACK_ALIGNMENT, 1);
        for (let tx = 0; tx < 6; tx++) {
          let rx = Ox[tx];
          cx ? Sx.compressedTexImage2D(Sx.TEXTURE_CUBE_MAP_POSITIVE_X + tx, Jx, this.getCaps().s3tc[cx], Hx.width, Hx.height, 0, rx) : (Xx && (rx = xx(rx, Hx.width, Hx.height, Kx)), Sx.texImage2D(Sx.TEXTURE_CUBE_MAP_POSITIVE_X + tx, Jx, ix, Hx.width, Hx.height, 0, ox, Dx, rx))
        }(!this.needPOTTextures || (0, tx.g)(Hx.width) && (0, tx.g)(Hx.height)) && Hx.generateMipMaps && 0 === Jx && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Hx.isReady = !0
      }, Kx.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        let Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Dx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ox = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          ix = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Xx = this._gl,
          Ix = this.createRawCubeTexture(null, rx, Kx, hx, !cx, ix, ox, null);
        Ox?.addPendingData(Ix), Ix.url = Hx, Ix.isReady = !1, this._internalTexturesCache.push(Ix);
        const jx = (xx, Hx) => {
            Ox?.removePendingData(Ix), Dx && Dx(xx ? xx.status + " " + xx.statusText : "Failed to parse texture data", Hx)
          },
          Nx = async Hx => {
            if (!Ix._hardwareTexture) return;
            const rx = Jx(Hx);
            if (!rx) return;
            const cx = rx instanceof Promise ? await rx : rx,
              Dx = Ix.width;
            if (tx) {
              const Hx = this._getWebGLTextureType(hx);
              let Ox = this._getInternalFormat(Kx);
              const rx = this._getRGBABufferInternalSizedFormat(hx);
              let Jx = !1;
              Ox === Xx.RGB && (Ox = Xx.RGBA, Jx = !0), this._bindTextureDirectly(Xx.TEXTURE_CUBE_MAP, Ix, !0), this._unpackFlipY(!1);
              const Sx = tx(cx);
              for (let Kx = 0; Kx < Sx.length; Kx++) {
                const cx = Dx >> Kx;
                for (let tx = 0; tx < 6; tx++) {
                  let Dx = Sx[Kx][tx];
                  Jx && (Dx = xx(Dx, cx, cx, hx)), Xx.texImage2D(tx, Kx, rx, cx, cx, 0, Ox, Hx, Dx)
                }
              }
              this._bindTextureDirectly(Xx.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Ix, cx, Kx, hx, ix);
            Ix.isReady = !0, Ox?.removePendingData(Ix), Ix.onLoadedObservable.notifyObservers(Ix), Ix.onLoadedObservable.clear(), Sx && Sx()
          };
        return this._loadFile(Hx, (xx => {
          Nx(xx).catch((xx => {
            jx(void 0, xx)
          }))
        }), void 0, Ox?.offlineProvider, !0, jx), Ix
      }, Kx.ThinEngine.prototype.createRawTexture2DArray = Hx(!1), Kx.ThinEngine.prototype.createRawTexture3D = Hx(!0), Kx.ThinEngine.prototype.updateRawTexture2DArray = Ox(!1), Kx.ThinEngine.prototype.updateRawTexture3D = Ox(!0))
    }();
    var Dx = Ox(42590);
    let ox = !1;
    ox || (ox = !0, Kx.ThinEngine.prototype._readTexturePixelsSync = function(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const ox = this._gl;
      if (!ox) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const xx = ox.createFramebuffer();
        if (!xx) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = xx
      }
      ox.bindFramebuffer(ox.FRAMEBUFFER, this._dummyFramebuffer), rx > -1 && (xx.is2DArray || xx.is3D) ? ox.framebufferTextureLayer(ox.FRAMEBUFFER, ox.COLOR_ATTACHMENT0, xx._hardwareTexture?.underlyingResource, Kx, rx) : rx > -1 ? ox.framebufferTexture2D(ox.FRAMEBUFFER, ox.COLOR_ATTACHMENT0, ox.TEXTURE_CUBE_MAP_POSITIVE_X + rx, xx._hardwareTexture?.underlyingResource, Kx) : ox.framebufferTexture2D(ox.FRAMEBUFFER, ox.COLOR_ATTACHMENT0, ox.TEXTURE_2D, xx._hardwareTexture?.underlyingResource, Kx);
      let ix = void 0 !== xx.type ? this._getWebGLTextureType(xx.type) : ox.UNSIGNED_BYTE;
      return Jx ? hx || (hx = (0, Dx.r)(xx.type, 4 * Hx * Ox)) : ix === ox.UNSIGNED_BYTE ? (hx || (hx = new Uint8Array(4 * Hx * Ox)), ix = ox.UNSIGNED_BYTE) : (hx || (hx = new Float32Array(4 * Hx * Ox)), ix = ox.FLOAT), cx && this.flushFramebuffer(), ox.readPixels(tx, Sx, Hx, Ox, ox.RGBA, ix, hx), ox.bindFramebuffer(ox.FRAMEBUFFER, this._currentFramebuffer), hx
    }, Kx.ThinEngine.prototype._readTexturePixels = function(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx))
    }), (0, Ox(42696).e)();
    let ix = !1;
    ix || (ix = !0, Kx.ThinEngine.prototype._createDepthStencilCubeTexture = function(xx, Hx) {
      const Ox = new cx.c(this, 12);
      if (Ox.isCube = !0, 1 === this.mj) return Jx.d.Error("Depth cube texture is not supported by WebGL 1."), Ox;
      const rx = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Hx
        },
        Kx = this._gl;
      this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, Ox, !0), this._setupDepthStencilTexture(Ox, xx, rx.bilinearFiltering, rx.comparisonFunction);
      for (let hx = 0; hx < 6; hx++) rx.generateStencil ? Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + hx, 0, Kx.DEPTH24_STENCIL8, xx, xx, 0, Kx.DEPTH_STENCIL, Kx.UNSIGNED_INT_24_8, null) : Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + hx, 0, Kx.DEPTH_COMPONENT24, xx, xx, 0, Kx.DEPTH_COMPONENT, Kx.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(Ox), Ox
    }, Kx.ThinEngine.prototype._setCubeMapTextureParams = function(xx, Hx, Ox) {
      const rx = this._gl;
      rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_MAG_FILTER, rx.LINEAR), rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_MIN_FILTER, Hx ? rx.LINEAR_MIPMAP_LINEAR : rx.LINEAR), rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_WRAP_S, rx.CLAMP_TO_EDGE), rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_WRAP_T, rx.CLAMP_TO_EDGE), xx.samplingMode = Hx ? 3 : 2, Hx && this.getCaps().textureMaxLevel && void 0 !== Ox && Ox > 0 && (rx.texParameteri(rx.TEXTURE_CUBE_MAP, rx.TEXTURE_MAX_LEVEL, Ox), xx._maxLodLevel = Ox), this._bindTextureDirectly(rx.TEXTURE_CUBE_MAP, null)
    }, Kx.ThinEngine.prototype.createCubeTexture = function(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        cx = arguments.length > 6 ? arguments[6] : void 0,
        Sx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Dx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        ix = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        Xx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Ix = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        jx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Nx = this._gl;
      return this.createCubeTextureBase(xx, Hx, Ox, !!rx, Kx, hx, cx, Sx, Dx, ox, ix, Xx, (xx => this._bindTextureDirectly(Nx.TEXTURE_CUBE_MAP, xx, !0)), ((xx, Hx) => {
        const Ox = this.needPOTTextures ? (0, tx.e)(Hx[0].width, this._caps.maxCubemapTextureSize) : Hx[0].width,
          hx = Ox,
          Sx = [Nx.TEXTURE_CUBE_MAP_POSITIVE_X, Nx.TEXTURE_CUBE_MAP_POSITIVE_Y, Nx.TEXTURE_CUBE_MAP_POSITIVE_Z, Nx.TEXTURE_CUBE_MAP_NEGATIVE_X, Nx.TEXTURE_CUBE_MAP_NEGATIVE_Y, Nx.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Nx.TEXTURE_CUBE_MAP, xx, !0), this._unpackFlipY(!1);
        const Dx = cx ? this._getInternalFormat(cx, xx._useSRGBBuffer) : xx._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Nx.RGBA;
        let ox = cx ? this._getInternalFormat(cx) : Nx.RGBA;
        xx._useSRGBBuffer && 1 === this.mj && (ox = Dx);
        for (let rx = 0; rx < Sx.length; rx++)
          if (Hx[rx].width !== Ox || Hx[rx].height !== hx) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Jx.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = Ox, this._workingCanvas.height = hx, this._workingContext.drawImage(Hx[rx], 0, 0, Hx[rx].width, Hx[rx].height, 0, 0, Ox, hx), Nx.texImage2D(Sx[rx], 0, Dx, ox, Nx.UNSIGNED_BYTE, this._workingCanvas)
          } else Nx.texImage2D(Sx[rx], 0, Dx, ox, Nx.UNSIGNED_BYTE, Hx[rx]);
        rx || Nx.generateMipmap(Nx.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(xx, !rx), xx.width = Ox, xx.height = hx, xx.isReady = !0, cx && (xx.format = cx), xx.onLoadedObservable.notifyObservers(xx), xx.onLoadedObservable.clear(), Kx && Kx()
      }), !!Ix, jx)
    }, Kx.ThinEngine.prototype.generateMipMapsForCubemap = function(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx.generateMipMaps) {
        const Ox = this._gl;
        this._bindTextureDirectly(Ox.TEXTURE_CUBE_MAP, xx, !0), Ox.generateMipmap(Ox.TEXTURE_CUBE_MAP), Hx && this._bindTextureDirectly(Ox.TEXTURE_CUBE_MAP, null)
      }
    });
    Ox(42701);
    let Xx = !1;
    Xx || (Xx = !0, Kx.ThinEngine.prototype.setDepthStencilTexture = function(xx, Hx, Ox, rx) {
      void 0 !== xx && (Hx && (this._boundUniforms[xx] = Hx), Ox && Ox.depthStencilTexture ? this._setTexture(xx, Ox, !1, !0, rx) : this._setTexture(xx, null, void 0, void 0, rx))
    });
    let Ix = !1;
    Ix || (Ix = !0, Kx.ThinEngine.prototype.createRenderTargetCubeTexture = function(xx, Hx) {
      const Ox = this._createHardwareRenderTargetWrapper(!1, !0, xx),
        rx = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Hx
        };
      rx.generateStencilBuffer = rx.generateDepthBuffer && rx.generateStencilBuffer, (1 !== rx.type || this._caps.textureFloatLinearFiltering) && (2 !== rx.type || this._caps.textureHalfFloatLinearFiltering) || (rx.samplingMode = 1);
      const Kx = this._gl,
        hx = new cx.c(this, 5);
      this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, hx, !0);
      const tx = this._getSamplingParameters(rx.samplingMode, rx.generateMipMaps);
      1 !== rx.type || this._caps.textureFloat || (rx.type = 0, Jx.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP, Kx.TEXTURE_MAG_FILTER, tx.mag), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP, Kx.TEXTURE_MIN_FILTER, tx.min), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP, Kx.TEXTURE_WRAP_S, Kx.CLAMP_TO_EDGE), Kx.texParameteri(Kx.TEXTURE_CUBE_MAP, Kx.TEXTURE_WRAP_T, Kx.CLAMP_TO_EDGE);
      for (let cx = 0; cx < 6; cx++) Kx.texImage2D(Kx.TEXTURE_CUBE_MAP_POSITIVE_X + cx, 0, this._getRGBABufferInternalSizedFormat(rx.type, rx.format), xx, xx, 0, this._getInternalFormat(rx.format), this._getWebGLTextureType(rx.type), null);
      const Sx = Kx.createFramebuffer();
      return this._bindUnboundFramebuffer(Sx), Ox._depthStencilBuffer = this._setupFramebufferDepthAttachments(rx.generateStencilBuffer, rx.generateDepthBuffer, xx, xx), rx.generateMipMaps && Kx.generateMipmap(Kx.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Kx.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), Ox._framebuffer = Sx, Ox._generateDepthBuffer = rx.generateDepthBuffer, Ox._generateStencilBuffer = rx.generateStencilBuffer, hx.width = xx, hx.height = xx, hx.isReady = !0, hx.isCube = !0, hx.samples = 1, hx.generateMipMaps = rx.generateMipMaps, hx.samplingMode = rx.samplingMode, hx.type = rx.type, hx.format = rx.format, this._internalTexturesCache.push(hx), Ox.setTextures(hx), Ox
    });
    var jx = Ox(42718),
      Nx = Ox(42727);
    let Ax = !1;
    Ax || (Ax = !0, Kx.ThinEngine.prototype.createPrefilteredCubeTexture = function(xx, Hx, rx, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        tx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sx = arguments.length > 6 ? arguments[6] : void 0,
        Dx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        ox = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ix = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(xx, Hx, null, !1, (async xx => {
        if (!xx) return void(hx && hx(null));
        const tx = xx.texture;
        if (ox ? xx.info.sphericalPolynomial && (tx._sphericalPolynomial = xx.info.sphericalPolynomial) : tx._sphericalPolynomial = tx._sphericalPolynomial ?? new jx.g, tx._source = 9, this.getCaps().textureLOD) return void(hx && hx(tx));
        const Sx = this._gl,
          Dx = xx.width;
        if (!Dx) return;
        const {
          DDSTools: ix
        } = await Ox.e(630).then((() => Ox(55142))), Xx = [];
        for (let Ox = 0; Ox < 3; Ox++) {
          const hx = 1 - Ox / 2,
            ox = Kx,
            Ix = Math.log2(Dx) * rx + Kx,
            jx = ox + (Ix - ox) * hx,
            Ax = Math.round(Math.min(Math.max(jx, 0), Ix)),
            fx = new cx.c(this, 2);
          if (fx.type = tx.type, fx.format = tx.format, fx.width = Math.pow(2, Math.max(Math.log2(Dx) - Ax, 0)), fx.height = fx.width, fx.isCube = !0, fx._cachedWrapU = 0, fx._cachedWrapV = 0, this._bindTextureDirectly(Sx.TEXTURE_CUBE_MAP, fx, !0), fx.samplingMode = 2, Sx.texParameteri(Sx.TEXTURE_CUBE_MAP, Sx.TEXTURE_MAG_FILTER, Sx.LINEAR), Sx.texParameteri(Sx.TEXTURE_CUBE_MAP, Sx.TEXTURE_MIN_FILTER, Sx.LINEAR), Sx.texParameteri(Sx.TEXTURE_CUBE_MAP, Sx.TEXTURE_WRAP_S, Sx.CLAMP_TO_EDGE), Sx.texParameteri(Sx.TEXTURE_CUBE_MAP, Sx.TEXTURE_WRAP_T, Sx.CLAMP_TO_EDGE), xx.isDDS) {
            const Hx = xx.info,
              Ox = xx.data;
            this._unpackFlipY(Hx.isCompressed), ix.UploadDDSLevels(this, fx, Ox, Hx, !0, 6, Ax)
          } else Jx.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(Sx.TEXTURE_CUBE_MAP, null);
          const Tx = new Nx.d(Hx);
          Tx._isCube = !0, Tx._texture = fx, fx.isReady = !0, Xx.push(Tx)
        }
        tx._lodTextureHigh = Xx[2], tx._lodTextureMid = Xx[1], tx._lodTextureLow = Xx[0], hx && hx(tx)
      }), tx, Sx, Dx, ox, rx, Kx, null, void 0, !1, ix)
    });
    var fx = Ox(42643);
    let Tx = !1;
    Tx || (Tx = !0, Kx.ThinEngine.prototype.createUniformBuffer = function(xx, Hx) {
      const Ox = this._gl.createBuffer();
      if (!Ox) throw new Error("Unable to create uniform buffer");
      const rx = new fx.b(Ox);
      return this.bindUniformBuffer(rx), xx instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, xx, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(xx), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), rx.references = 1, rx
    }, Kx.ThinEngine.prototype.createDynamicUniformBuffer = function(xx, Hx) {
      const Ox = this._gl.createBuffer();
      if (!Ox) throw new Error("Unable to create dynamic uniform buffer");
      const rx = new fx.b(Ox);
      return this.bindUniformBuffer(rx), xx instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, xx, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(xx), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), rx.references = 1, rx
    }, Kx.ThinEngine.prototype.updateUniformBuffer = function(xx, Hx, Ox, rx) {
      this.bindUniformBuffer(xx), void 0 === Ox && (Ox = 0), void 0 === rx ? Hx instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Ox, Hx) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Ox, new Float32Array(Hx)) : Hx instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Hx.subarray(Ox, Ox + rx)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Hx).subarray(Ox, Ox + rx)), this.bindUniformBuffer(null)
    }, Kx.ThinEngine.prototype.bindUniformBuffer = function(xx) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, xx ? xx.underlyingResource : null)
    }, Kx.ThinEngine.prototype.bindUniformBufferBase = function(xx, Hx, Ox) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Hx, xx ? xx.underlyingResource : null)
    }, Kx.ThinEngine.prototype.bindUniformBlock = function(xx, Hx, Ox) {
      const rx = xx.program,
        Kx = this._gl.getUniformBlockIndex(rx, Hx);
      4294967295 !== Kx && this._gl.uniformBlockBinding(rx, Kx, Ox)
    });
    var ax = Ox(42579),
      Px = Ox(42617);
    let zx = !1;
    zx || (zx = !0, Px.d.prototype.displayLoadingUI = function() {
      if (!(0, ax.g)()) return;
      const xx = this.loadingScreen;
      xx && xx.displayLoadingUI()
    }, Px.d.prototype.hideLoadingUI = function() {
      if (!(0, ax.g)()) return;
      const xx = this._loadingScreen;
      xx && xx.hideLoadingUI()
    }, Object.defineProperty(Px.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Px.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(xx) {
        this._loadingScreen = xx
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Px.d.prototype, "loadingUIText", {
      set: function(xx) {
        this.loadingScreen.loadingUIText = xx
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Px.d.prototype, "loadingUIBackgroundColor", {
      set: function(xx) {
        this.loadingScreen.loadingUIBackgroundColor = xx
      },
      enumerable: !0,
      configurable: !0
    })), (0, Ox(42675).b)();
    let Wx = !1;
    Wx || (Wx = !0, Px.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, Px.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, Px.d.prototype.setDepthFunction = function(xx) {
      this._depthCullingState.depthFunc = xx
    }, Px.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, Px.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, Px.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, Px.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, Px.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, Px.d.prototype.setDepthWrite = function(xx) {
      this._depthCullingState.depthMask = xx
    }, Px.d.prototype.setAlphaConstants = function(xx, Hx, Ox, rx) {
      this._alphaState.setAlphaBlendConstants(xx, Hx, Ox, rx)
    }, Px.d.prototype.getAlphaMode = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[xx]
    }, Px.d.prototype.getAlphaEquation = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[xx]
    });
    let Yx = !1;
    Yx || (Yx = !0, Px.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, Px.d.prototype.setStencilBuffer = function(xx) {
      this._stencilState.stencilTest = xx
    }, Px.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, Px.d.prototype.setStencilMask = function(xx) {
      this._stencilState.stencilMask = xx
    }, Px.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, Px.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, Px.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, Px.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, Px.d.prototype.setStencilFunction = function(xx) {
      this._stencilState.stencilFunc = xx
    }, Px.d.prototype.setStencilBackFunction = function(xx) {
      this._stencilState.stencilBackFunc = xx
    }, Px.d.prototype.setStencilFunctionReference = function(xx) {
      this._stencilState.stencilFuncRef = xx
    }, Px.d.prototype.setStencilFunctionMask = function(xx) {
      this._stencilState.stencilFuncMask = xx
    }, Px.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, Px.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, Px.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, Px.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, Px.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, Px.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, Px.d.prototype.setStencilOperationFail = function(xx) {
      this._stencilState.stencilOpStencilFail = xx
    }, Px.d.prototype.setStencilBackOperationFail = function(xx) {
      this._stencilState.stencilBackOpStencilFail = xx
    }, Px.d.prototype.setStencilOperationDepthFail = function(xx) {
      this._stencilState.stencilOpDepthFail = xx
    }, Px.d.prototype.setStencilBackOperationDepthFail = function(xx) {
      this._stencilState.stencilBackOpDepthFail = xx
    }, Px.d.prototype.setStencilOperationPass = function(xx) {
      this._stencilState.stencilOpStencilDepthPass = xx
    }, Px.d.prototype.setStencilBackOperationPass = function(xx) {
      this._stencilState.stencilBackOpStencilDepthPass = xx
    }, Px.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, Px.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    Ox(42765);
    let Fx = !1;
    Fx || (Fx = !0, Px.d.prototype.createDepthStencilTexture = function(xx, Hx, Ox) {
      if (Hx.isCube) {
        const Ox = xx.width || xx;
        return this._createDepthStencilCubeTexture(Ox, Hx)
      }
      return this._createDepthStencilTexture(xx, Hx, Ox)
    });
    Ox(42773), Ox(42827);
    let ux = !1;
    ux || (ux = !0, Kx.ThinEngine.prototype.enableScissor = function(xx, Hx, Ox, rx) {
      const Kx = this._gl;
      Kx.enable(Kx.SCISSOR_TEST), Kx.scissor(xx, Hx, Ox, rx)
    }, Kx.ThinEngine.prototype.disableScissor = function() {
      const xx = this._gl;
      xx.disable(xx.SCISSOR_TEST)
    })
  },
  42531: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Px
    });
    var rx = Ox(42540),
      Kx = Ox(39456),
      hx = Ox(42556),
      cx = Ox(42624);
    class Jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new tx(xx)
      }
      sampleFrame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.e.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Hx = xx - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Hx)
          }
          this._lastFrameTimeMs = xx
        }
      }
      get averageFrameTime() {
        return this._rollingFrameTime.average
      }
      get averageFrameTimeVariance() {
        return this._rollingFrameTime.variance
      }
      get instantaneousFrameTime() {
        return this._rollingFrameTime.history(0)
      }
      get averageFPS() {
        return 1e3 / this._rollingFrameTime.average
      }
      get instantaneousFPS() {
        const xx = this._rollingFrameTime.history(0);
        return 0 === xx ? 0 : 1e3 / xx
      }
      get isSaturated() {
        return this._rollingFrameTime.isSaturated()
      }
      enable() {
        this._enabled = !0
      }
      disable() {
        this._enabled = !1, this._lastFrameTimeMs = null
      }
      get isEnabled() {
        return this._enabled
      }
      reset() {
        this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
      }
    }
    class tx {
      constructor(xx) {
        this._samples = new Array(xx), this.reset()
      }
      add(xx) {
        let Hx;
        if (this.isSaturated()) {
          const xx = this._samples[this._pos];
          Hx = xx - this.average, this.average -= Hx / (this._sampleCount - 1), this._m2 -= Hx * (xx - this.average)
        } else this._sampleCount++;
        Hx = xx - this.average, this.average += Hx / this._sampleCount, this._m2 += Hx * (xx - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = xx, this._pos++, this._pos %= this._samples.length
      }
      history(xx) {
        if (xx >= this._sampleCount || xx >= this._samples.length) return 0;
        const Hx = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Hx - xx)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(xx) {
        const Hx = this._samples.length;
        return (xx % Hx + Hx) % Hx
      }
    }
    var Sx = Ox(42643),
      Dx = Ox(41066),
      ox = Ox(42654),
      ix = Ox(42617),
      Xx = Ox(42579);

    function Ix(xx) {
      const Hx = function(xx) {
        if (!(0, Xx.d)() || !document.body) return null;
        const Hx = document.createElement("span");
        Hx.textContent = "Hg", Hx.style.font = xx;
        const Ox = document.createElement("div");
        Ox.style.display = "inline-block", Ox.style.width = "1px", Ox.style.height = "0px", Ox.style.verticalAlign = "bottom";
        const rx = document.createElement("div");
        let Kx, hx;
        rx.style.whiteSpace = "nowrap", rx.appendChild(Hx), rx.appendChild(Ox), document.body.appendChild(rx);
        try {
          hx = Ox.getBoundingClientRect().top - Hx.getBoundingClientRect().top, Ox.style.verticalAlign = "baseline", Kx = Ox.getBoundingClientRect().top - Hx.getBoundingClientRect().top
        } finally {
          document.body.removeChild(rx)
        }
        const cx = {
          ascent: Kx,
          height: hx,
          descent: hx - Kx
        };
        return jx(cx) ? cx : null
      }(xx);
      if (Hx) return Hx;
      const Ox = function(xx) {
        let Hx = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Hx = new OffscreenCanvas(64, 64) : (0, Xx.d)() && "function" === typeof document.createElement && (Hx = document.createElement("canvas"), Hx.width = 64, Hx.height = 64);
          const Ox = Hx?.getContext("2d");
          if (!Ox) return null;
          Ox.font = xx;
          const rx = Ox.measureText("Hg"),
            Kx = Number(rx.actualBoundingBoxAscent ?? rx.fontBoundingBoxAscent),
            hx = Number(rx.actualBoundingBoxDescent ?? rx.fontBoundingBoxDescent),
            cx = {
              ascent: Kx,
              height: Kx + hx,
              descent: hx
            };
          return jx(cx) ? cx : null
        } catch {
          return null
        } finally {
          const xx = Hx;
          "function" === typeof xx?.dispose && xx.dispose()
        }
      }(xx);
      return Ox || function(xx) {
        const Hx = Math.max(1, function(xx) {
            const Hx = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(xx || ""));
            return Hx ? Number(Hx[1]) : 16
          }(xx)),
          Ox = .8 * Hx,
          rx = .2 * Hx;
        return {
          ascent: Ox,
          height: Ox + rx,
          descent: rx
        }
      }(xx)
    }

    function jx(xx) {
      return Number.isFinite(xx.ascent) && Number.isFinite(xx.height) && Number.isFinite(xx.descent) && xx.height > 0
    }

    function Nx(xx) {
      if (xx.requestPointerLock) {
        const Hx = xx.requestPointerLock();
        Hx instanceof Promise ? Hx.then((() => {
          xx.focus()
        })).catch((() => {})) : xx.focus()
      }
    }
    var Ax = Ox(42667),
      fx = Ox(42610),
      Tx = Ox(42675),
      ax = Ox(42681);
    class Px extends hx.ThinEngine {
      static get NpmPackage() {
        return ix.d.NpmPackage
      }
      static get Version() {
        return ix.d.Version
      }
      static get Instances() {
        return Kx.c.Instances
      }
      static get LastCreatedEngine() {
        return Kx.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Kx.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(xx) {
        return ix.d.DefaultLoadingScreenFactory(xx)
      }
      get _supportsHardwareTextureRescaling() {
        return !!Px._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Tx.b)(), (0, ax.e)(), super(xx, Hx, Ox, rx), this._performanceMonitor = new Jx, this._drawCalls = new Ax.b, xx && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(xx) {
        super._sharedInit(xx),
          function(xx, Hx, Ox) {
            xx._onCanvasFocus = () => {
              xx.onCanvasFocusObservable.notifyObservers(xx)
            }, xx._onCanvasBlur = () => {
              xx.onCanvasBlurObservable.notifyObservers(xx)
            }, xx._onCanvasContextMenu = Hx => {
              xx.disableContextMenu && Hx.preventDefault()
            }, Hx.addEventListener("focus", xx._onCanvasFocus), Hx.addEventListener("blur", xx._onCanvasBlur), Hx.addEventListener("contextmenu", xx._onCanvasContextMenu), xx._onBlur = () => {
              xx.disablePerformanceMonitorInBackground && xx.performanceMonitor.disable(), xx._windowIsBackground = !0
            }, xx._onFocus = () => {
              xx.disablePerformanceMonitorInBackground && xx.performanceMonitor.enable(), xx._windowIsBackground = !1
            }, xx._onCanvasPointerOut = Ox => {
              document.elementFromPoint(Ox.clientX, Ox.clientY) !== Hx && xx.onCanvasPointerOutObservable.notifyObservers(Ox)
            };
            const rx = xx.getHostWindow();
            rx && "function" === typeof rx.addEventListener && (rx.addEventListener("blur", xx._onBlur), rx.addEventListener("focus", xx._onFocus)), Hx.addEventListener("pointerout", xx._onCanvasPointerOut), Ox.doNotHandleTouchAction || function(xx) {
              xx && xx.setAttribute && (xx.setAttribute("touch-action", "none"), xx.style.touchAction = "none", xx.style.webkitTapHighlightColor = "transparent")
            }(Hx), !ix.d.audioEngine && Ox.audioEngine && ix.d.AudioEngineFactory && (ix.d.audioEngine = ix.d.AudioEngineFactory(xx.getRenderingCanvas(), xx.getAudioContext(), xx.getAudioDestination())), (0, Xx.d)() && (xx._onFullscreenChange = () => {
              xx.isFullscreen = !!document.fullscreenElement, xx.isFullscreen && xx._pointerLockRequested && Hx && Nx(Hx)
            }, document.addEventListener("fullscreenchange", xx._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", xx._onFullscreenChange, !1), xx._onPointerLockChange = () => {
              xx.isPointerLock = document.pointerLockElement === Hx
            }, document.addEventListener("pointerlockchange", xx._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", xx._onPointerLockChange, !1)), xx.enableOfflineSupport = void 0 !== ix.d.OfflineProviderFactory, xx._deterministicLockstep = !!Ox.deterministicLockstep, xx._lockstepMaxSteps = Ox.lockstepMaxSteps || 0, xx._timeStep = Ox.timeStep || 1 / 60
          }(this, xx, this._creationOptions)
      }
      resizeImageBitmap(xx, Hx, Ox) {
        return function(xx, Hx, Ox, rx) {
          const Kx = xx.createCanvas(Ox, rx).getContext("2d");
          if (!Kx) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Kx.drawImage(Hx, 0, 0), Kx.getImageData(0, 0, Ox, rx).data
        }(this, xx, Hx, Ox)
      }
      async _createImageBitmapFromSource(xx, Hx) {
        return await async function(xx, Hx, Ox) {
          return await new Promise(((rx, Kx) => {
            const hx = new Image;
            hx.onload = () => {
              hx.decode().then((() => {
                xx.createImageBitmap(hx, Ox).then((xx => {
                  rx(xx)
                }))
              }))
            }, hx.onerror = () => {
              Kx(`Error loading image ${hx.src}`)
            }, hx.src = Hx
          }))
        }(this, xx, Hx)
      }
      switchFullscreen(xx) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(xx)
      }
      enterFullscreen(xx) {
        this.isFullscreen || (this._pointerLockRequested = xx, this._renderingCanvas && function(xx) {
          const Hx = xx.requestFullscreen || xx.webkitRequestFullscreen;
          Hx && Hx.call(xx)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const xx = document;
          document.exitFullscreen ? document.exitFullscreen() : xx.webkitCancelFullScreen && xx.webkitCancelFullScreen()
        }()
      }
      setDitheringState(xx) {
        xx ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(xx) {
        xx ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(xx, Hx, Ox, rx) {
        const Kx = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(xx, Hx, Ox, rx), Kx
      }
      scissorClear(xx, Hx, Ox, rx, Kx) {
        this.enableScissor(xx, Hx, Ox, rx), this.clear(Kx, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(xx) {
        const Hx = this._gl.getAttachedShaders(xx);
        return Hx ? this._gl.getShaderSource(Hx[0]) : null
      }
      getFragmentShaderSource(xx) {
        const Hx = this._gl.getAttachedShaders(xx);
        return Hx ? this._gl.getShaderSource(Hx[1]) : null
      }
      set framebufferDimensionsObject(xx) {
        this._framebufferDimensionsObject = xx, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const xx of this.scenes) xx.resetCachedMaterial(), xx._rebuildGeometries();
        for (const xx of this._virtualScenes) xx.resetCachedMaterial(), xx._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(xx) {
        return Ix(xx)
      }
      enterPointerlock() {
        this._renderingCanvas && Nx(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      hG() {
        this._measureFps(), super.hG()
      }
      _deletePipelineContext(xx) {
        const Hx = xx;
        Hx && Hx.program && Hx.transformFeedback && (this.deleteTransformFeedback(Hx.transformFeedback), Hx.transformFeedback = null), super._deletePipelineContext(xx)
      }
      createShaderProgram(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Kx = Kx || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const cx = super.createShaderProgram(xx, Hx, Ox, rx, Kx, hx);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), cx
      }
      _createShaderProgram(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const hx = rx.createProgram();
        if (xx.program = hx, !hx) throw new Error("Unable to create program");
        if (rx.attachShader(hx, Hx), rx.attachShader(hx, Ox), this.mj > 1 && Kx) {
          const Hx = this.createTransformFeedback();
          this.bindTransformFeedback(Hx), this.setTranformFeedbackVaryings(hx, Kx), xx.transformFeedback = Hx
        }
        return rx.linkProgram(hx), this.mj > 1 && Kx && this.bindTransformFeedback(null), xx.context = rx, xx.vertexShader = Hx, xx.fragmentShader = Ox, xx.isParallelCompiled || this._finalizePipelineContext(xx), hx
      }
      _releaseTexture(xx) {
        super._releaseTexture(xx)
      }
      _releaseRenderTargetWrapper(xx) {
        super._releaseRenderTargetWrapper(xx);
        for (const Hx of this.scenes) {
          for (const Ox of Hx.postProcesses) Ox._outputTexture === xx && (Ox._outputTexture = null);
          for (const Ox of Hx.cameras)
            for (const Hx of Ox._postProcesses) Hx && Hx._outputTexture === xx && (Hx._outputTexture = null)
        }
      }
      _rescaleTexture(xx, Hx, Ox, rx, Kx) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const hx = this.createRenderTargetTexture({
          width: Hx.width,
          height: Hx.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && Px._RescalePostProcessFactory && (this._rescalePostProcess = Px._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const cx = () => {
              this._rescalePostProcess.onApply = function(Hx) {
                Hx._bindTexture("textureSampler", xx)
              };
              let cx = Ox;
              cx || (cx = this.scenes[this.scenes.length - 1]), cx.postProcessManager.directRender([this._rescalePostProcess], hx, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Hx, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, rx, 0, 0, Hx.width, Hx.height, 0), this.unBindFramebuffer(hx), hx.dispose(), Kx && Kx()
            },
            Jx = this._rescalePostProcess.getEffect();
          Jx ? Jx.executeWhenCompiled(cx) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((xx => {
            xx.executeWhenCompiled(cx)
          }))
        }
      }
      wrapWebGLTexture(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const cx = new ox.e(xx, this._gl),
          Jx = new rx.c(this, 15, !0);
        return Jx._hardwareTexture = cx, Jx.baseWidth = Kx, Jx.baseHeight = hx, Jx.width = Kx, Jx.height = hx, Jx.isReady = !0, Jx.useMipMaps = Hx, this.updateTextureSamplingMode(Ox, Jx), Jx
      }
      updateWrappedWebGLTexture(xx, Hx) {
        if (15 !== xx.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const rx of this._renderTargetWrapperCache)
          if (rx.textures?.includes(xx)) {
            if (rx.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (rx._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } xx._hardwareTexture = new ox.e(Hx, this._gl), xx.isReady = !0, xx._cachedCoordinatesMode = null, xx._cachedWrapU = null, xx._cachedWrapV = null, xx._cachedWrapR = null, xx._cachedAnisotropicFilteringLevel = null;
        for (const rx in this._boundTexturesCache) this._boundTexturesCache[rx] === xx && (this._boundTexturesCache[rx] = null);
        this.updateTextureSamplingMode(xx.samplingMode, xx);
        const Ox = this._gl;
        for (const rx of this._renderTargetWrapperCache) {
          if (rx.texture !== xx) continue;
          const Kx = rx,
            hx = rx.samples,
            cx = hx > 1;
          Kx._framebuffer && Ox.deleteFramebuffer(Kx._framebuffer), !cx && Kx._depthStencilBuffer && (Ox.deleteRenderbuffer(Kx._depthStencilBuffer), Kx._depthStencilBuffer = null);
          const Jx = this._currentFramebuffer,
            tx = Ox.createFramebuffer();
          this._bindUnboundFramebuffer(tx), Ox.framebufferTexture2D(Ox.FRAMEBUFFER, Ox.COLOR_ATTACHMENT0, Ox.TEXTURE_2D, Hx, 0), cx || (Kx._depthStencilBuffer = this._setupFramebufferDepthAttachments(rx._generateStencilBuffer, rx._generateDepthBuffer, rx.width, rx.height)), this._bindUnboundFramebuffer(Jx), Kx._framebuffer = tx, cx && (rx._samples = 1, this.updateRenderTargetTextureSampleCount(Kx, hx))
        }
      }
      _uploadImageToTexture(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kx = this._gl,
          hx = this._getWebGLTextureType(xx.type),
          cx = this._getInternalFormat(xx.format),
          Jx = this._getRGBABufferInternalSizedFormat(xx.type, cx),
          tx = xx.isCube ? Kx.TEXTURE_CUBE_MAP : Kx.TEXTURE_2D;
        this._bindTextureDirectly(tx, xx, !0), this._unpackFlipY(xx.invertY);
        let Sx = Kx.TEXTURE_2D;
        xx.isCube && (Sx = Kx.TEXTURE_CUBE_MAP_POSITIVE_X + Ox), Kx.texImage2D(Sx, rx, Jx, cx, hx, Hx), this._bindTextureDirectly(tx, null, !0)
      }
      updateTextureComparisonFunction(xx, Hx) {
        if (1 === this.mj) return void Dx.d.Error("WebGL 1 does not support texture comparison.");
        const Ox = this._gl;
        xx.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, xx, !0), 0 === Hx ? (Ox.texParameteri(Ox.TEXTURE_CUBE_MAP, Ox.TEXTURE_COMPARE_FUNC, 515), Ox.texParameteri(Ox.TEXTURE_CUBE_MAP, Ox.TEXTURE_COMPARE_MODE, Ox.NONE)) : (Ox.texParameteri(Ox.TEXTURE_CUBE_MAP, Ox.TEXTURE_COMPARE_FUNC, Hx), Ox.texParameteri(Ox.TEXTURE_CUBE_MAP, Ox.TEXTURE_COMPARE_MODE, Ox.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, xx, !0), 0 === Hx ? (Ox.texParameteri(Ox.TEXTURE_2D, Ox.TEXTURE_COMPARE_FUNC, 515), Ox.texParameteri(Ox.TEXTURE_2D, Ox.TEXTURE_COMPARE_MODE, Ox.NONE)) : (Ox.texParameteri(Ox.TEXTURE_2D, Ox.TEXTURE_COMPARE_FUNC, Hx), Ox.texParameteri(Ox.TEXTURE_2D, Ox.TEXTURE_COMPARE_MODE, Ox.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), xx._comparisonFunction = Hx
      }
      createInstancesBuffer(xx) {
        const Hx = this._gl.createBuffer();
        if (!Hx) throw new Error("Unable to create instance buffer");
        const Ox = new Sx.b(Hx);
        return Ox.ji = xx, this.bindArrayBuffer(Ox), this._gl.bufferData(this._gl.ARRAY_BUFFER, xx, this._gl.DYNAMIC_DRAW), Ox.references = 1, Ox
      }
      deleteInstancesBuffer(xx) {
        this._gl.deleteBuffer(xx)
      }
      async _clientWaitAsync(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const rx = this._gl;
        return await new Promise(((Kx, hx) => {
          (0, fx.e)((() => {
            const Ox = rx.clientWaitSync(xx, Hx, 0);
            if (Ox == rx.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return Ox != rx.TIMEOUT_EXPIRED
          }), Kx, hx, Ox)
        }))
      }
      _readPixelsAsync(xx, Hx, Ox, rx, Kx, hx, cx) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Jx = this._gl,
          tx = Jx.createBuffer();
        Jx.bindBuffer(Jx.PIXEL_PACK_BUFFER, tx), Jx.bufferData(Jx.PIXEL_PACK_BUFFER, cx.byteLength, Jx.STREAM_READ), Jx.readPixels(xx, Hx, Ox, rx, Kx, hx, 0), Jx.bindBuffer(Jx.PIXEL_PACK_BUFFER, null);
        const Sx = Jx.fenceSync(Jx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return Sx ? (Jx.flush(), this._clientWaitAsync(Sx, 0, 10).then((() => (Jx.deleteSync(Sx), Jx.bindBuffer(Jx.PIXEL_PACK_BUFFER, tx), Jx.getBufferSubData(Jx.PIXEL_PACK_BUFFER, 0, cx), Jx.bindBuffer(Jx.PIXEL_PACK_BUFFER, null), Jx.deleteBuffer(tx), cx)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(xx, Hx) {
            1 === Kx.c.Instances.length && ix.d.audioEngine && (ix.d.audioEngine.dispose(), ix.d.audioEngine = null);
            const Ox = xx.getHostWindow();
            Ox && "function" === typeof Ox.removeEventListener && (Ox.removeEventListener("blur", xx._onBlur), Ox.removeEventListener("focus", xx._onFocus)), Hx && (Hx.removeEventListener("focus", xx._onCanvasFocus), Hx.removeEventListener("blur", xx._onCanvasBlur), Hx.removeEventListener("pointerout", xx._onCanvasPointerOut), Hx.removeEventListener("contextmenu", xx._onCanvasContextMenu)), (0, Xx.d)() && (document.removeEventListener("fullscreenchange", xx._onFullscreenChange), document.removeEventListener("mozfullscreenchange", xx._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", xx._onFullscreenChange), document.removeEventListener("msfullscreenchange", xx._onFullscreenChange), document.removeEventListener("pointerlockchange", xx._onPointerLockChange), document.removeEventListener("mspointerlockchange", xx._onPointerLockChange), document.removeEventListener("mozpointerlockchange", xx._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", xx._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    Px.ALPHA_DISABLE = 0, Px.ALPHA_ADD = 1, Px.ALPHA_COMBINE = 2, Px.ALPHA_SUBTRACT = 3, Px.ALPHA_MULTIPLY = 4, Px.ALPHA_MAXIMIZED = 5, Px.ALPHA_ONEONE = 6, Px.ALPHA_PREMULTIPLIED = 7, Px.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Px.ALPHA_INTERPOLATE = 9, Px.ALPHA_SCREENMODE = 10, Px.DELAYLOADSTATE_NONE = 0, Px.DELAYLOADSTATE_LOADED = 1, Px.DELAYLOADSTATE_LOADING = 2, Px.DELAYLOADSTATE_NOTLOADED = 4, Px.NEVER = 512, Px.ALWAYS = 519, Px.LESS = 513, Px.EQUAL = 514, Px.LEQUAL = 515, Px.GREATER = 516, Px.GEQUAL = 518, Px.NOTEQUAL = 517, Px.KEEP = 7680, Px.REPLACE = 7681, Px.INCR = 7682, Px.DECR = 7683, Px.INVERT = 5386, Px.INCR_WRAP = 34055, Px.DECR_WRAP = 34056, Px.TEXTURE_CLAMP_ADDRESSMODE = 0, Px.TEXTURE_WRAP_ADDRESSMODE = 1, Px.TEXTURE_MIRROR_ADDRESSMODE = 2, Px.TEXTUREFORMAT_ALPHA = 0, Px.TEXTUREFORMAT_LUMINANCE = 1, Px.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Px.TEXTUREFORMAT_RGB = 4, Px.TEXTUREFORMAT_RGBA = 5, Px.TEXTUREFORMAT_RED = 6, Px.TEXTUREFORMAT_R = 6, Px.TEXTUREFORMAT_R16_UNORM = 33322, Px.TEXTUREFORMAT_RG16_UNORM = 33324, Px.TEXTUREFORMAT_RGB16_UNORM = 32852, Px.TEXTUREFORMAT_RGBA16_UNORM = 32859, Px.TEXTUREFORMAT_R16_SNORM = 36760, Px.TEXTUREFORMAT_RG16_SNORM = 36761, Px.TEXTUREFORMAT_RGB16_SNORM = 36762, Px.TEXTUREFORMAT_RGBA16_SNORM = 36763, Px.TEXTUREFORMAT_RG = 7, Px.TEXTUREFORMAT_RED_INTEGER = 8, Px.TEXTUREFORMAT_R_INTEGER = 8, Px.TEXTUREFORMAT_RG_INTEGER = 9, Px.TEXTUREFORMAT_RGB_INTEGER = 10, Px.TEXTUREFORMAT_RGBA_INTEGER = 11, Px.TEXTURETYPE_UNSIGNED_BYTE = 0, Px.TEXTURETYPE_UNSIGNED_INT = 0, Px.TEXTURETYPE_FLOAT = 1, Px.TEXTURETYPE_HALF_FLOAT = 2, Px.TEXTURETYPE_BYTE = 3, Px.TEXTURETYPE_SHORT = 4, Px.TEXTURETYPE_UNSIGNED_SHORT = 5, Px.TEXTURETYPE_INT = 6, Px.TEXTURETYPE_UNSIGNED_INTEGER = 7, Px.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Px.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Px.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Px.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Px.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Px.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Px.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Px.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Px.TEXTURE_NEAREST_SAMPLINGMODE = 1, Px.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Px.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Px.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Px.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Px.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Px.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Px.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Px.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Px.TEXTURE_NEAREST_LINEAR = 7, Px.TEXTURE_NEAREST_NEAREST = 1, Px.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Px.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Px.TEXTURE_LINEAR_LINEAR = 2, Px.TEXTURE_LINEAR_NEAREST = 12, Px.TEXTURE_EXPLICIT_MODE = 0, Px.TEXTURE_SPHERICAL_MODE = 1, Px.TEXTURE_PLANAR_MODE = 2, Px.TEXTURE_CUBIC_MODE = 3, Px.TEXTURE_PROJECTION_MODE = 4, Px.TEXTURE_SKYBOX_MODE = 5, Px.TEXTURE_INVCUBIC_MODE = 6, Px.TEXTURE_EQUIRECTANGULAR_MODE = 7, Px.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Px.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Px.SCALEMODE_FLOOR = 1, Px.SCALEMODE_NEAREST = 2, Px.SCALEMODE_CEILING = 3
  },
  42710: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(42658);
    class Kx {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(xx) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = xx, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, xx && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, rx.c)(xx.format))
      }
      get depthStencilTextureWithStencil() {
        return this._depthStencilTextureWithStencil
      }
      get isCube() {
        return this._isCube
      }
      get isMulti() {
        return this._isMulti
      }
      get is2DArray() {
        return this.layers > 0
      }
      get is3D() {
        return this.depth > 0
      }
      get size() {
        return this.width
      }
      get width() {
        return this._size.width ?? this._size
      }
      get height() {
        return this._size.height ?? this._size
      }
      get layers() {
        return this._size.layers || 0
      }
      get depth() {
        return this._size.depth || 0
      }
      get texture() {
        return this._textures?.[0] ?? null
      }
      get textures() {
        return this._textures
      }
      get faceIndices() {
        return this._faceIndices
      }
      get layerIndices() {
        return this._layerIndices
      }
      getBaseArrayLayer(xx) {
        if (!this._textures) return -1;
        const Hx = this._textures[xx],
          Ox = this._layerIndices?.[xx] ?? 0,
          rx = this._faceIndices?.[xx] ?? 0;
        return Hx.isCube ? 6 * Ox + rx : Hx.is3D ? 0 : Ox
      }
      get samples() {
        return this._samples
      }
      setSamples(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === xx && !Ox) return xx;
        const rx = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, xx, Hx) : this._engine.updateRenderTargetTextureSampleCount(this, xx);
        return this._samples = xx, rx
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(xx, Hx, Ox, rx, Kx) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = xx, this._isCube = Hx, this._size = Ox, this._engine = rx, this._depthStencilTexture = null, this.label = Kx
      }
      setTextures(xx) {
        Array.isArray(xx) ? this._textures = xx : this._textures = xx ? [xx] : null
      }
      setTexture(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Hx] !== xx && (this._textures[Hx] && Ox && this._textures[Hx].dispose(), this._textures[Hx] = xx)
      }
      setLayerAndFaceIndices(xx, Hx) {
        this._layerIndices = xx, this._faceIndices = Hx
      }
      setLayerAndFaceIndex() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Hx && Hx >= 0 && (this._layerIndices[xx] = Hx), void 0 !== Ox && Ox >= 0 && (this._faceIndices[xx] = Ox)
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Ox, this._depthStencilTextureLabel = hx, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Hx,
          comparisonFunction: xx,
          generateStencil: Ox,
          isCube: this._isCube,
          samples: rx,
          depthTextureFormat: Kx,
          label: hx
        }, this), this._depthStencilTexture
      }
      _shareDepth(xx) {
        this.shareDepth(xx)
      }
      shareDepth(xx) {
        this._depthStencilTexture && (xx._depthStencilTexture && xx._depthStencilTexture.dispose(), xx._depthStencilTexture = this._depthStencilTexture, xx._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(xx) {
        this.texture && this.texture._swapAndDie(xx), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let xx = null;
        if (this._isMulti) {
          const Hx = this.textures;
          if (Hx && Hx.length > 0) {
            let Ox = !1,
              rx = Hx.length,
              Kx = -1;
            const hx = Hx[Hx.length - 1]._source;
            14 !== hx && 12 !== hx || (Ox = !0, Kx = Hx[Hx.length - 1].format, rx--);
            const cx = [],
              Jx = [],
              tx = [],
              Sx = [],
              Dx = [],
              ox = [],
              ix = [],
              Xx = {};
            for (let xx = 0; xx < rx; ++xx) {
              const Ox = Hx[xx];
              cx.push(Ox.samplingMode), Jx.push(Ox.type), tx.push(Ox.format);
              void 0 !== Xx[Ox.uniqueId] ? (Sx.push(-1), ix.push(0)) : (Xx[Ox.uniqueId] = xx, Ox.is2DArray ? (Sx.push(35866), ix.push(Ox.depth)) : Ox.isCube ? (Sx.push(34067), ix.push(0)) : Ox.is3D ? (Sx.push(32879), ix.push(Ox.depth)) : (Sx.push(3553), ix.push(0))), this._faceIndices && Dx.push(this._faceIndices[xx] ?? 0), this._layerIndices && ox.push(this._layerIndices[xx] ?? 0)
            }
            const Ix = {
                samplingModes: cx,
                generateMipMaps: Hx[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: Ox,
                depthTextureFormat: Kx,
                types: Jx,
                formats: tx,
                wtx: rx,
                targetTypes: Sx,
                faceIndex: Dx,
                layerIndex: ox,
                layerCounts: ix,
                label: this.label
              },
              jx = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            xx = this._engine.createMultipleRenderTarget(jx, Ix);
            for (let Nx = 0; Nx < rx; ++Nx) {
              if (-1 !== Sx[Nx]) continue;
              const Ox = Xx[Hx[Nx].uniqueId];
              xx.setTexture(xx.textures[Ox], Nx)
            }
          }
        } else {
          const Hx = {};
          if (Hx.generateDepthBuffer = this._generateDepthBuffer, Hx.generateMipMaps = this.texture?.generateMipMaps ?? !1, Hx.generateStencilBuffer = this._generateStencilBuffer, Hx.samplingMode = this.texture?.samplingMode, Hx.type = this.texture?.type, Hx.format = this.texture?.format, Hx.noColorAttachment = !this._textures, Hx.label = this.label, this.isCube) xx = this._engine.createRenderTargetCubeTexture(this.width, Hx);
          else {
            const Ox = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            xx = this._engine.createRenderTargetTexture(Ox, Hx)
          }
          xx.texture && (xx.texture.isReady = !0)
        }
        return xx
      }
      _swapRenderTargetWrapper(xx) {
        if (this._textures && xx._textures)
          for (let Hx = 0; Hx < this._textures.length; ++Hx) this._textures[Hx]._swapAndDie(xx._textures[Hx], !1), xx._textures[Hx].isReady = !0;
        this._depthStencilTexture && xx._depthStencilTexture && (this._depthStencilTexture._swapAndDie(xx._depthStencilTexture), xx._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const xx = this._cloneRenderTargetWrapper();
        if (xx) {
          if (this._depthStencilTexture) {
            const Hx = this._depthStencilTexture.samplingMode,
              Ox = this._depthStencilTexture.format,
              rx = 2 === Hx || 3 === Hx || 11 === Hx;
            xx.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, rx, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Ox, this._depthStencilTextureLabel)
          }
          this.samples > 1 && xx.setSamples(this.samples), xx._swapRenderTargetWrapper(this), xx.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let xx = 0; xx < this._textures.length; ++xx) this._textures[xx].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  43173: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      static get ForceFullSceneLoadingForIncremental() {
        return rx._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(xx) {
        rx._ForceFullSceneLoadingForIncremental = xx
      }
      static get ShowLoadingScreen() {
        return rx._ShowLoadingScreen
      }
      static set ShowLoadingScreen(xx) {
        rx._ShowLoadingScreen = xx
      }
      static get loggingLevel() {
        return rx._LoggingLevel
      }
      static set loggingLevel(xx) {
        rx._LoggingLevel = xx
      }
      static get CleanBoneMatrixWeights() {
        return rx._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(xx) {
        rx._CleanBoneMatrixWeights = xx
      }
    }
    rx._ForceFullSceneLoadingForIncremental = !1, rx._ShowLoadingScreen = !0, rx._CleanBoneMatrixWeights = !1, rx._LoggingLevel = 0
  },
  42833: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(41066);
    const Kx = new Map;

    function hx(xx, Hx) {
      (function(xx) {
        return Kx.delete(xx)
      })(xx) && rx.d.Warn(`Extension with the name '${xx}' already exists`), Kx.set(xx, Hx)
    }

    function cx(xx, Hx) {
      "image/ktx" !== Hx && "image/ktx2" !== Hx || (xx = ".ktx"), Kx.has(xx) || (xx.endsWith(".ies") && hx(".ies", (async () => await Ox.e(633).then((() => Ox(55157))).then((xx => new xx._IESTextureLoader)))), xx.endsWith(".dds") && hx(".dds", (async () => await Ox.e(631).then((() => Ox(55163))).then((xx => new xx._DDSTextureLoader)))), xx.endsWith(".basis") && hx(".basis", (async () => await Ox.e(634).then((() => Ox(55166))).then((xx => new xx._BasisTextureLoader)))), xx.endsWith(".env") && hx(".env", (async () => await Promise.all([Ox.e(635), Ox.e(632)]).then((() => Ox(55172))).then((xx => new xx._ENVTextureLoader)))), xx.endsWith(".hdr") && hx(".hdr", (async () => await Ox.e(636).then((() => Ox(55226))).then((xx => new xx._HDRTextureLoader)))), (xx.endsWith(".ktx") || xx.endsWith(".ktx2")) && (hx(".ktx", (async () => await Ox.e(637).then((() => Ox(55234))).then((xx => new xx._KTXTextureLoader)))), hx(".ktx2", (async () => await Ox.e(637).then((() => Ox(55234))).then((xx => new xx._KTXTextureLoader))))), xx.endsWith(".tga") && hx(".tga", (async () => await Ox.e(638).then((() => Ox(55246))).then((xx => new xx._TGATextureLoader)))), xx.endsWith(".exr") && hx(".exr", (async () => await Ox.e(639).then((() => Ox(55248))).then((xx => new xx._ExrTextureLoader)))));
      const rx = Kx.get(xx);
      return rx ? Promise.resolve(rx(Hx)) : null
    }
  },
  43195: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => Sx
    });
    var rx = Ox(43039),
      Kx = Ox(42760),
      hx = Ox(39478);
    class cx extends rx.b {
      get qHx() {
        return this._subMaterials
      }
      set qHx(xx) {
        this._subMaterials = xx, this._hookArray(xx)
      }
      getChildren() {
        return this.qHx
      }
      constructor(xx, Hx) {
        super(xx, Hx, !0), this._waitingSubMaterialsUniqueIds = [], this.qL().addMultiMaterial(this), this.qHx = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(xx) {
        var Hx = this;
        const Ox = xx.push;
        xx.push = function() {
          for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
          const cx = Ox.apply(xx, Kx);
          return Hx._markAllSubMeshesAsTexturesDirty(), cx
        };
        const rx = xx.splice;
        xx.splice = (Hx, Ox) => {
          const Kx = rx.call(xx, Hx, Ox ?? xx.length);
          return this._markAllSubMeshesAsTexturesDirty(), Kx
        }
      }
      getSubMaterial(xx) {
        return xx < 0 || xx >= this.qHx.length ? this.qL().defaultMaterial : this.qHx[xx]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.qHx.map((xx => xx ? xx.getActiveTextures() : [])))
      }
      hasTexture(xx) {
        if (super.hasTexture(xx)) return !0;
        for (let Hx = 0; Hx < this.qHx.length; Hx++)
          if (this.qHx[Hx]?.hasTexture(xx)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(xx, Hx, Ox) {
        for (let rx = 0; rx < this.qHx.length; rx++) {
          const Kx = this.qHx[rx];
          if (Kx) {
            if (Kx._storeEffectOnSubMeshes) {
              if (!Kx.isReadyForSubMesh(xx, Hx, Ox)) return !1;
              continue
            }
            if (!Kx.isReady(xx)) return !1
          }
        }
        return !0
      }
      clone(xx, Hx) {
        const Ox = new cx(xx, this.qL());
        for (let rx = 0; rx < this.qHx.length; rx++) {
          let Kx;
          const hx = this.qHx[rx];
          Kx = Hx && hx ? hx.clone(xx + "-" + hx.name) : this.qHx[rx], Ox.qHx.push(Kx)
        }
        return Ox
      }
      serialize() {
        const xx = {};
        xx.name = this.name, xx.id = this.id, xx.uniqueId = this.uniqueId, Kx.e && (xx.tags = Kx.e.GetTags(this)), xx.materialsUniqueIds = [], xx.materials = [];
        for (let Hx = 0; Hx < this.qHx.length; Hx++) {
          const Ox = this.qHx[Hx];
          Ox ? (xx.materialsUniqueIds.push(Ox.uniqueId), xx.materials.push(Ox.id)) : (xx.materialsUniqueIds.push(null), xx.materials.push(null))
        }
        return xx
      }
      dispose(xx, Hx, Ox) {
        const rx = this.qL();
        if (!rx) return;
        if (Ox)
          for (let hx = 0; hx < this.qHx.length; hx++) {
            const Ox = this.qHx[hx];
            Ox && Ox.dispose(xx, Hx)
          }
        const Kx = rx.multiMaterials.indexOf(this);
        Kx >= 0 && rx.multiMaterials.splice(Kx, 1), super.dispose(xx, Hx)
      }
    }
    let Jx = !1;

    function tx(xx, Hx) {
      const Ox = new cx(xx.name, Hx);
      if (Ox.id = xx.id, Ox._loadedUniqueId = xx.uniqueId, Kx.e && Kx.e.AddTagsTo(Ox, xx.tags), xx.materialsUniqueIds) Ox._waitingSubMaterialsUniqueIds = xx.materialsUniqueIds;
      else
        for (const rx of xx.materials) Ox.qHx.push(Hx.getLastMaterialById(rx));
      return Ox
    }

    function Sx() {
      Jx || (Jx = !0, cx.ParseMultiMaterial = tx, (0, hx.f)("BABYLON.MultiMaterial", cx))
    }
  },
  42992: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx, Kx, hx = Ox(39428);
    ! function(xx) {
      xx[xx.LOCAL = 0] = "LOCAL", xx[xx.WORLD = 1] = "WORLD", xx[xx.BONE = 2] = "BONE"
    }(rx || (rx = {}));
    class cx {}
    cx.X = new hx.n(1, 0, 0), cx.Y = new hx.n(0, 1, 0), cx.Z = new hx.n(0, 0, 1),
      function(xx) {
        xx[xx.X = 0] = "X", xx[xx.Y = 1] = "Y", xx[xx.Z = 2] = "Z"
      }(Kx || (Kx = {}))
  },
  42718: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      g: () => Sx
    });
    var rx = Ox(39428);
    const Kx = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      hx = [() => 1, xx => xx.y, xx => xx.z, xx => xx.x, xx => xx.x * xx.y, xx => xx.y * xx.z, xx => 3 * xx.z * xx.z - 1, xx => xx.x * xx.z, xx => xx.x * xx.x - xx.y * xx.y],
      cx = (xx, Hx) => Kx[xx] * hx[xx](Hx),
      Jx = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class tx {
      constructor() {
        this.preScaled = !1, this.l00 = rx.n.Zero(), this.l1_1 = rx.n.Zero(), this.l10 = rx.n.Zero(), this.l11 = rx.n.Zero(), this.l2_2 = rx.n.Zero(), this.l2_1 = rx.n.Zero(), this.l20 = rx.n.Zero(), this.l21 = rx.n.Zero(), this.l22 = rx.n.Zero()
      }
      addLight(xx, Hx, Ox) {
        rx.j.hj[0].set(Hx.r, Hx.g, Hx.b);
        const Kx = rx.j.hj[0],
          hx = rx.j.hj[1];
        Kx.scaleToRef(Ox, hx), hx.scaleToRef(cx(0, xx), rx.j.hj[2]), this.l00.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(1, xx), rx.j.hj[2]), this.l1_1.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(2, xx), rx.j.hj[2]), this.l10.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(3, xx), rx.j.hj[2]), this.l11.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(4, xx), rx.j.hj[2]), this.l2_2.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(5, xx), rx.j.hj[2]), this.l2_1.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(6, xx), rx.j.hj[2]), this.l20.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(7, xx), rx.j.hj[2]), this.l21.addInPlace(rx.j.hj[2]), hx.scaleToRef(cx(8, xx), rx.j.hj[2]), this.l22.addInPlace(rx.j.hj[2])
      }
      scaleInPlace(xx) {
        this.l00.scaleInPlace(xx), this.l1_1.scaleInPlace(xx), this.l10.scaleInPlace(xx), this.l11.scaleInPlace(xx), this.l2_2.scaleInPlace(xx), this.l2_1.scaleInPlace(xx), this.l20.scaleInPlace(xx), this.l21.scaleInPlace(xx), this.l22.scaleInPlace(xx)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Jx[0]), this.l1_1.scaleInPlace(Jx[1]), this.l10.scaleInPlace(Jx[2]), this.l11.scaleInPlace(Jx[3]), this.l2_2.scaleInPlace(Jx[4]), this.l2_1.scaleInPlace(Jx[5]), this.l20.scaleInPlace(Jx[6]), this.l21.scaleInPlace(Jx[7]), this.l22.scaleInPlace(Jx[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Kx[0]), this.l1_1.scaleInPlace(Kx[1]), this.l10.scaleInPlace(Kx[2]), this.l11.scaleInPlace(Kx[3]), this.l2_2.scaleInPlace(Kx[4]), this.l2_1.scaleInPlace(Kx[5]), this.l20.scaleInPlace(Kx[6]), this.l21.scaleInPlace(Kx[7]), this.l22.scaleInPlace(Kx[8])
      }
      updateFromArray(xx) {
        return rx.n.FromArrayToRef(xx[0], 0, this.l00), rx.n.FromArrayToRef(xx[1], 0, this.l1_1), rx.n.FromArrayToRef(xx[2], 0, this.l10), rx.n.FromArrayToRef(xx[3], 0, this.l11), rx.n.FromArrayToRef(xx[4], 0, this.l2_2), rx.n.FromArrayToRef(xx[5], 0, this.l2_1), rx.n.FromArrayToRef(xx[6], 0, this.l20), rx.n.FromArrayToRef(xx[7], 0, this.l21), rx.n.FromArrayToRef(xx[8], 0, this.l22), this
      }
      updateFromFloatsArray(xx) {
        return rx.n.FromFloatsToRef(xx[0], xx[1], xx[2], this.l00), rx.n.FromFloatsToRef(xx[3], xx[4], xx[5], this.l1_1), rx.n.FromFloatsToRef(xx[6], xx[7], xx[8], this.l10), rx.n.FromFloatsToRef(xx[9], xx[10], xx[11], this.l11), rx.n.FromFloatsToRef(xx[12], xx[13], xx[14], this.l2_2), rx.n.FromFloatsToRef(xx[15], xx[16], xx[17], this.l2_1), rx.n.FromFloatsToRef(xx[18], xx[19], xx[20], this.l20), rx.n.FromFloatsToRef(xx[21], xx[22], xx[23], this.l21), rx.n.FromFloatsToRef(xx[24], xx[25], xx[26], this.l22), this
      }
      static FromArray(xx) {
        return (new tx).updateFromArray(xx)
      }
      static FromPolynomial(xx) {
        const Hx = new tx;
        return Hx.l00 = xx.xx.scale(.376127).add(xx.yy.scale(.376127)).add(xx.zz.scale(.376126)), Hx.l1_1 = xx.y.scale(.977204), Hx.l10 = xx.z.scale(.977204), Hx.l11 = xx.x.scale(.977204), Hx.l2_2 = xx.xy.scale(1.16538), Hx.l2_1 = xx.yz.scale(1.16538), Hx.l20 = xx.zz.scale(1.34567).subtract(xx.xx.scale(.672834)).subtract(xx.yy.scale(.672834)), Hx.l21 = xx.zx.scale(1.16538), Hx.l22 = xx.xx.scale(1.16538).subtract(xx.yy.scale(1.16538)), Hx.l1_1.scaleInPlace(-1), Hx.l11.scaleInPlace(-1), Hx.l2_1.scaleInPlace(-1), Hx.l21.scaleInPlace(-1), Hx.scaleInPlace(Math.PI), Hx
      }
    }
    class Sx {
      constructor() {
        this.x = rx.n.Zero(), this.y = rx.n.Zero(), this.z = rx.n.Zero(), this.xx = rx.n.Zero(), this.yy = rx.n.Zero(), this.zz = rx.n.Zero(), this.xy = rx.n.Zero(), this.yz = rx.n.Zero(), this.zx = rx.n.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = tx.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(xx) {
        rx.j.hj[0].BHx(xx.r, xx.g, xx.b);
        const Hx = rx.j.hj[0];
        this.xx.addInPlace(Hx), this.yy.addInPlace(Hx), this.zz.addInPlace(Hx)
      }
      scaleInPlace(xx) {
        this.x.scaleInPlace(xx), this.y.scaleInPlace(xx), this.z.scaleInPlace(xx), this.xx.scaleInPlace(xx), this.yy.scaleInPlace(xx), this.zz.scaleInPlace(xx), this.yz.scaleInPlace(xx), this.zx.scaleInPlace(xx), this.xy.scaleInPlace(xx)
      }
      updateFromHarmonics(xx) {
        return this._harmonics = xx, this.x.xR(xx.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.xR(xx.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.xR(xx.l10), this.z.scaleInPlace(1.02333), this.xx.xR(xx.l00), rx.j.hj[0].xR(xx.l20).scaleInPlace(.247708), rx.j.hj[1].xR(xx.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).htx(rx.j.hj[0]).addInPlace(rx.j.hj[1]), this.yy.xR(xx.l00), this.yy.scaleInPlace(.886277).htx(rx.j.hj[0]).htx(rx.j.hj[1]), this.zz.xR(xx.l00), rx.j.hj[0].xR(xx.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(rx.j.hj[0]), this.yz.xR(xx.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.xR(xx.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.xR(xx.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(xx) {
        return (new Sx).updateFromHarmonics(xx)
      }
      static FromArray(xx) {
        const Hx = new Sx;
        return rx.n.FromArrayToRef(xx[0], 0, Hx.x), rx.n.FromArrayToRef(xx[1], 0, Hx.y), rx.n.FromArrayToRef(xx[2], 0, Hx.z), rx.n.FromArrayToRef(xx[3], 0, Hx.xx), rx.n.FromArrayToRef(xx[4], 0, Hx.yy), rx.n.FromArrayToRef(xx[5], 0, Hx.zz), rx.n.FromArrayToRef(xx[6], 0, Hx.yz), rx.n.FromArrayToRef(xx[7], 0, Hx.zx), rx.n.FromArrayToRef(xx[8], 0, Hx.xy), Hx
      }
    }
  },
  43186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Qx,
      f: () => sx
    });
    var rx = Ox(42735),
      Kx = Ox(39463),
      hx = Ox(39428),
      cx = Ox(42912),
      Jx = Ox(43165),
      tx = Ox(43190),
      Sx = Ox(42906),
      Dx = Ox(43059),
      ox = Ox(42898);
    class ix {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new hx.n(0, 0, 0), this._diffPositionForCollisions = new hx.n(0, 0, 0), this._collisionResponse = !0
      }
    }
    var Xx, Ix, jx, Nx = Ox(42595),
      Ax = Ox(42819),
      fx = Ox(43072),
      Tx = Ox(39555),
      ax = Ox(39437),
      Px = Ox(42992),
      zx = Ox(41066),
      Wx = Ox(42738),
      Yx = Ox(42617),
      Fx = Ox(39478);

    function ux(xx, Hx) {
      return xx - Math.floor(xx / Hx) * Hx
    }

    function dx(xx, Hx, Ox) {
      xx instanceof Float32Array ? hx.b.FromArrayToRef(xx, Hx, Ox) : Ox.BHx((0, Ax.e)(xx[Hx]), (0, Ax.e)(xx[Hx + 1]), (0, Ax.e)(xx[Hx + 2]), (0, Ax.e)(xx[Hx + 3]), (0, Ax.e)(xx[Hx + 4]), (0, Ax.e)(xx[Hx + 5]), (0, Ax.e)(xx[Hx + 6]), (0, Ax.e)(xx[Hx + 7]), (0, Ax.e)(xx[Hx + 8]), (0, Ax.e)(xx[Hx + 9]), (0, Ax.e)(xx[Hx + 10]), (0, Ax.e)(xx[Hx + 11]), (0, Ax.e)(xx[Hx + 12]), (0, Ax.e)(xx[Hx + 13]), (0, Ax.e)(xx[Hx + 14]), (0, Ax.e)(xx[Hx + 15]))
    }

    function Gx(xx, Hx, Ox, rx, Kx, Jx, tx, Sx, Dx) {
      const ox = Ox.texture,
        ix = ox?.getInternalTexture(),
        Xx = ix?._bufferView;
      if (!(Xx instanceof Float32Array) && !(Xx instanceof Uint16Array)) return zx.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Ix = ox.getSize(),
        jx = function(xx, Hx) {
          const Ox = xx.y - xx.x + 1,
            rx = Hx * xx.w / Ox,
            Kx = rx < 1 ? 0 : 1,
            hx = Ox - Kx;
          let cx = ux(rx - Math.floor(rx), 1) * hx;
          return cx = ux(cx + xx.z, hx), Math.floor(cx) + xx.x + Kx
        }(rx, Ox.time);
      if (!isFinite(jx) || jx < 0 || jx >= Ix.height) return zx.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Nx = hx.j.hj[0],
        Ax = hx.j.Matrix[0],
        fx = hx.j.Matrix[1],
        Tx = jx * Ix.width * 4,
        ax = Hx === cx.k.NormalKind ? hx.n.TransformNormalFromFloatsToRef : hx.n.TransformCoordinatesFromFloatsToRef;
      for (let hx = 0, cx = 0; hx < xx.length; hx += 3, cx += 4) {
        let Hx, Ox;
        for (Ax.reset(), Hx = 0; Hx < 4 && Hx < Dx; Hx++) Ox = Jx[cx + Hx], Ox > 0 && (dx(Xx, Tx + 16 * Math.floor(Kx[cx + Hx]), fx), fx.scaleAndAddToRef(Ox, Ax));
        if (tx && Sx)
          for (Hx = 0; Hx < 4 && Hx + 4 < Dx; Hx++) Ox = Sx[cx + Hx], Ox > 0 && (dx(Xx, Tx + 16 * Math.floor(tx[cx + Hx]), fx), fx.scaleAndAddToRef(Ox, Ax));
        ax(xx[hx], xx[hx + 1], xx[hx + 2], Ax, Nx), Nx.toArray(xx, hx)
      }
      return !0
    }
    class bx {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = hx.n.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Mx {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new bx, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new ix, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Qx = (() => {
        var xx;
        let Hx, ix = tx.i,
          Xx = [];
        return xx = class extends ix {
          static get BILLBOARDMODE_NONE() {
            return tx.i.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return tx.i.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return tx.i.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return tx.i.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return tx.i.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return tx.i.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(xx) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = xx
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(xx) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = xx
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(xx) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = xx
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(xx) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = xx
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(xx) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = xx
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(xx) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== xx && (this._internalAbstractMeshDataInfo._morphTargetManager = xx, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(xx) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== xx && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = xx, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(xx) {
            return !!super._updateNonUniformScalingState(xx) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(xx) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = xx
          }
          set hX(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(xx)
          }
          set onCollisionPositionChange(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(xx)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(xx) {
            if (this._internalAbstractMeshDataInfo._visibility === xx) return;
            const Hx = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = xx, (1 === Hx && 1 !== xx || 1 !== Hx && 1 === xx) && this._markSubMeshesAsDirty((xx => {
              xx.markAsMiscDirty(), xx.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(xx) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = xx
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(xx) {
            this._internalAbstractMeshDataInfo._renderingGroupId = xx
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(xx) {
            if (!Number.isInteger(xx) || xx < 0 || xx > 255 || 0 !== xx && 0 === (63 & xx)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = xx
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(xx) {
            this._setMaterial(xx)
          }
          _setMaterial(xx) {
            this._internalAbstractMeshDataInfo._material !== xx && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = xx, xx && xx.meshMap && (xx.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.YG && (this.resetDrawCache(void 0, null == xx), this._unBindEffect()))
          }
          getMaterialForRenderPass(xx) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[xx]
          }
          setMaterialForRenderPass(xx, Hx) {
            this.resetDrawCache(xx), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const Ox = this._internalAbstractMeshDataInfo._materialForRenderPass[xx];
            Ox?.meshMap?.[this.uniqueId] && (Ox.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[xx] = Hx, Hx && Hx.meshMap && (Hx.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(xx) {
            this._internalAbstractMeshDataInfo._receiveShadows !== xx && (this._internalAbstractMeshDataInfo._receiveShadows = xx, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(xx) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== xx && (this._internalAbstractMeshDataInfo._hasVertexAlpha = xx, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(xx) {
            this._internalAbstractMeshDataInfo._useVertexColors !== xx && (this._internalAbstractMeshDataInfo._useVertexColors = xx, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(xx) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== xx && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = xx, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(xx) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== xx && (this._internalAbstractMeshDataInfo._numBoneInfluencers = xx, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(xx) {
            this._internalAbstractMeshDataInfo._applyFog !== xx && (this._internalAbstractMeshDataInfo._applyFog = xx, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(xx) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = xx
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(xx) {
            xx !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = xx, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(xx) ? -1 : xx
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = xx
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(xx) ? -1 : xx
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = xx
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(xx) {
            const Hx = this._internalAbstractMeshDataInfo._skeleton;
            Hx && Hx.needInitialSkinMatrix && Hx._unregisterMeshWithPoseMatrix(this), xx && xx.needInitialSkinMatrix && xx._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = xx, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Hx) {
            var Ox;
            let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Hx, rx, !1), Ox = this, this._internalAbstractMeshDataInfo = new Mx, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = xx.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Kx.c, this.onCollisionPositionChangeObservable = new Kx.c, this.onMaterialChangedObservable = new Kx.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.XN = xx.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Tx.e.Red(), this.outlineWidth = .02, this.overlayColor = Tx.e.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.Kj = !1, this.tj = !1, this.actionManager = null, this.ellipsoid = new hx.n(.5, 1, .5), this.ellipsoidOffset = new hx.n(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Tx.g(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                hV: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Kx.c, this._onCollisionPositionChange = function(xx, Hx) {
                let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Hx.subtractToRef(Ox._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Ox._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Ox._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Yx.d.CollisionsEpsilon && Ox.position.addInPlace(Ox._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), rx && Ox.onCollideObservable.notifyObservers(rx), Ox.onCollisionPositionChangeObservable.notifyObservers(Ox.position)
              }, rx = this.qL(), this.layerMask = rx.defaultRenderableLayerMask, rx.Khx(this), this._resyncLightSources(), this._uniformBuffer = new ox.c(this.qL().rj(), void 0, void 0, Hx, !this.qL().rj().isWebGPU), this._buildUniformLayout(), rx.performancePriority) {
              case 2:
                this.tj = !0;
              case 1:
                this.Kj = !0, this.XN = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(xx) {
            const Hx = this._uniformBuffer;
            Hx.MHx("world", xx), Hx.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Hx.update()
          }
          getMeshUniformBuffer() {
            return this._uniformBuffer
          }
          get _isGaussianSplatting() {
            return !1
          }
          getClassName() {
            return "AbstractMesh"
          }
          toString(xx) {
            let Hx = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Hx += ", # of submeshes: " + (this.YG ? this.YG.length : 0);
            const Ox = this._internalAbstractMeshDataInfo._skeleton;
            return Ox && (Hx += ", skeleton: " + Ox.name), xx && (Hx += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Hx += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hV ? "YES" : "NO")), Hx
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== tx.i.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(xx) {
            let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Hx || this.actionManager.isRecursive)) {
              if (!xx) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(xx)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(xx, !1) : null
          }
          _releaseRenderPassId(xx) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.YG) {
              for (const xx of this.YG) xx._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const xx of this.qL().lights) xx.isEnabled() && xx.canAffectMesh(this) && this._lightSources.push(xx);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(xx) {
            const Hx = xx.isEnabled() && xx.canAffectMesh(this),
              Ox = this._lightSources.indexOf(xx);
            let rx = !1;
            if (-1 === Ox) {
              if (!Hx) return;
              this._lightSources.push(xx)
            } else {
              if (Hx) return;
              rx = !0, this._lightSources.splice(Ox, 1)
            }
            this._markSubMeshesAsLightDirty(rx)
          }
          _unBindEffect() {
            for (const xx of this.YG) xx.setEffect(null)
          }
          _removeLightSource(xx, Hx) {
            const Ox = this._lightSources.indexOf(xx); - 1 !== Ox && (this._lightSources.splice(Ox, 1), this._markSubMeshesAsLightDirty(Hx))
          }
          _markSubMeshesAsDirty(xx) {
            if (this.YG)
              for (const Hx of this.YG)
                for (let Ox = 0; Ox < Hx._drawWrappers.length; ++Ox) {
                  const rx = Hx._drawWrappers[Ox];
                  rx && rx.defines && rx.defines.markAllAsDirty && xx(rx.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Hx => Hx.markAsLightDirty(xx)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((xx => xx.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((xx => xx.markAsMiscDirty()))
          }
          prx(xx) {
            return this._currentRenderId = Number.MAX_VALUE, super.prx(xx), this._isDirty = !0, this
          }
          resetDrawCache(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.YG)
              for (const Ox of this.YG) Ox.resetDrawCache(xx, Hx)
          }
          get isBlocked() {
            return !1
          }
          getLOD(xx) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          thx() {
            return null
          }
          getVerticesData(xx) {
            return null
          }
          setVerticesData(xx, Hx, Ox, rx) {
            return this
          }
          updateVerticesData(xx, Hx, Ox, rx) {
            return this
          }
          setIndices(xx, Hx) {
            return this
          }
          isVerticesDataPresent(xx) {
            return !1
          }
          Kw() {
            return this._masterMesh ? this._masterMesh.Kw() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.Kw()
          }
          setBoundingInfo(xx) {
            return this._boundingInfo = xx, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(xx, Hx, Ox) {
            return this._boundingInfo = new Dx.c(xx, Hx, Ox), this._boundingInfo
          }
          normalizeToUnitCube() {
            let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(xx, Hx, Ox)
          }
          get useBones() {
            return this.skeleton && this.qL().skeletonsEnabled && this.isVerticesDataPresent(cx.k.MatricesIndicesKind) && this.isVerticesDataPresent(cx.k.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(xx) {}
          _activate(xx, Hx) {
            return this._renderId = xx, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === tx.i.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get HV() {
            return !1
          }
          get Qtx() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(xx, Hx, Ox) {
            return this.position.addInPlace(this.calcMovePOV(xx, Hx, Ox)), this
          }
          calcMovePOV(xx, Hx, Ox) {
            const rx = new hx.b;
            (this.rotationQuaternion ? this.rotationQuaternion : hx.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(rx);
            const Kx = hx.n.Zero(),
              cx = this.definedFacingForward ? -1 : 1;
            return hx.n.TransformCoordinatesFromFloatsToRef(xx * cx, Hx, Ox * cx, rx, Kx), Kx
          }
          rotatePOV(xx, Hx, Ox) {
            return this.rotation.addInPlace(this.calcRotatePOV(xx, Hx, Ox)), this
          }
          calcRotatePOV(xx, Hx, Ox) {
            const rx = this.definedFacingForward ? 1 : -1;
            return new hx.n(xx * rx, Hx, Ox * rx)
          }
          _refreshBoundingInfo(xx, Hx) {
            if (xx) {
              const Ox = (0, fx.f)(xx, 0, this.getTotalVertices(), Hx);
              this._boundingInfo ? this._boundingInfo.reConstruct(Ox.minimum, Ox.maximum) : this._boundingInfo = new Dx.c(Ox.minimum, Ox.maximum)
            }
            if (this.YG)
              for (let Ox = 0; Ox < this.YG.length; Ox++) this.YG[Ox].refreshBoundingInfo(xx);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(xx) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(xx.minimum, xx.maximum) : this._boundingInfo = new Dx.c(xx.minimum, xx.maximum), this.YG)
              for (let Hx = 0; Hx < this.YG.length; Hx++) this.YG[Hx].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(xx, Hx, Ox, rx, Kx, Jx, tx) {
            ! function(xx, Hx, Ox, rx, Kx, Jx, tx) {
              const Sx = hx.j.hj[0],
                Dx = hx.j.Matrix[0],
                ox = hx.j.Matrix[1],
                ix = Hx === cx.k.NormalKind ? hx.n.TransformNormalFromFloatsToRef : hx.n.TransformCoordinatesFromFloatsToRef;
              for (let cx = 0, Xx = 0; cx < xx.length; cx += 3, Xx += 4) {
                let Hx, Ix;
                for (Dx.reset(), Hx = 0; Hx < 4; Hx++) Ix = Kx[Xx + Hx], Ix > 0 && (hx.b.FromFloat32ArrayToRefScaled(Ox, Math.floor(16 * rx[Xx + Hx]), Ix, ox), Dx.addToSelf(ox));
                if (Jx && tx)
                  for (Hx = 0; Hx < 4; Hx++) Ix = tx[Xx + Hx], Ix > 0 && (hx.b.FromFloat32ArrayToRefScaled(Ox, Math.floor(16 * Jx[Xx + Hx]), Ix, ox), Dx.addToSelf(ox));
                ix(xx[cx], xx[cx + 1], xx[cx + 2], Dx, Sx), Sx.toArray(xx, cx)
              }
            }(xx, Hx, Ox, rx, Kx, Jx, tx)
          }
          _getData(Hx, Ox) {
            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cx.k.PositionKind;
            const Kx = Hx.cache,
              Jx = xx => {
                if (Kx) {
                  const Hx = Kx._vertexData || (Kx._vertexData = {});
                  return Hx[xx] || this.copyVerticesData(xx, Hx), Hx[xx]
                }
                return this.getVerticesData(xx)
              };
            if (Ox || (Ox = Jx(rx)), !Ox) return null;
            Kx ? (Kx._outputData ? Kx._outputData.set(Ox) : Kx._outputData = new Float32Array(Ox), Ox = Kx._outputData) : (Hx.applyMorph && this.morphTargetManager || Hx.applySkeleton && this.skeleton || Hx.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (Ox = Ox.slice()), Hx.applyMorph && this.morphTargetManager && function(xx, Hx, Ox) {
              let rx;
              switch (Hx) {
                case cx.k.PositionKind:
                  rx = xx => xx.getPositions();
                  break;
                case cx.k.NormalKind:
                  rx = xx => xx.getNormals();
                  break;
                case cx.k.TangentKind:
                  rx = xx => xx.getTangents();
                  break;
                case cx.k.UVKind:
                  rx = xx => xx.getUVs();
                  break;
                case cx.k.UV2Kind:
                  rx = xx => xx.getUV2s();
                  break;
                case cx.k.ColorKind:
                  rx = xx => xx.getColors();
                  break;
                default:
                  return
              }
              for (let Kx = 0; Kx < xx.length; Kx++) {
                let Hx = xx[Kx];
                for (let hx = 0; hx < Ox.numTargets; hx++) {
                  const cx = Ox.getTarget(hx),
                    Jx = cx.influence;
                  if (0 !== Jx) {
                    const Ox = rx(cx);
                    Ox && (Hx += (Ox[Kx] - xx[Kx]) * Jx)
                  }
                }
                xx[Kx] = Hx
              }
            }(Ox, rx, this.morphTargetManager);
            const tx = this.bakedVertexAnimationManager;
            let Sx = !1;
            if (Hx.applyBakedVertexAnimation && tx?.isEnabled) {
              const xx = Jx(cx.k.MatricesIndicesKind),
                Kx = Jx(cx.k.MatricesWeightsKind);
              if (Kx && xx) {
                const hx = this.numBoneInfluencers > 4,
                  Dx = hx ? Jx(cx.k.MatricesIndicesExtraKind) : null,
                  ox = hx ? Jx(cx.k.MatricesWeightsExtraKind) : null;
                Sx = Gx(Ox, rx, tx, Hx.bakedVertexAnimationSettings ?? tx.animationParameters, xx, Kx, Dx, ox, this.numBoneInfluencers)
              }
            }
            if (!Sx && Hx.applySkeleton && this.skeleton) {
              const Hx = Jx(cx.k.MatricesIndicesKind),
                Kx = Jx(cx.k.MatricesWeightsKind);
              if (Kx && Hx) {
                const hx = this.numBoneInfluencers > 4,
                  tx = hx ? Jx(cx.k.MatricesIndicesExtraKind) : null,
                  Sx = hx ? Jx(cx.k.MatricesWeightsExtraKind) : null,
                  Dx = this.skeleton.getTransformMatrices(this);
                xx._ApplySkeleton(Ox, rx, Dx, Hx, Kx, tx, Sx)
              }
            }
            if (!1 !== Hx.updatePositionsArray && rx === cx.k.PositionKind) {
              const xx = this._internalAbstractMeshDataInfo._positions || [],
                Hx = xx.length;
              if (xx.length = Ox.length / 3, Hx < xx.length)
                for (let Ox = Hx; Ox < xx.length; Ox++) xx[Ox] = new hx.n;
              for (let rx = 0, Kx = 0; rx < xx.length; rx++, Kx += 3) xx[rx].BHx(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2]);
              this._internalAbstractMeshDataInfo._positions = xx
            }
            return Ox
          }
          getNormalsData() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: xx,
              applyMorph: Hx,
              updatePositionsArray: !1
            }, null, cx.k.NormalKind)
          }
          n_() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: xx,
              applyMorph: Hx,
              updatePositionsArray: !1
            }, Ox, cx.k.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Dx.c(hx.n.Zero(), hx.n.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(xx) {
            if (!this.YG) return this;
            const Hx = this.YG.length;
            for (let Ox = 0; Ox < Hx; Ox++) {
              const rx = this.YG[Ox];
              (Hx > 1 || !rx.IsGlobal) && rx.updateBoundingInfo(xx)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.tj || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(xx) {
            return this.Kw().isInFrustum(xx, this.cullingStrategy)
          }
          isCompletelyInFrustum(xx) {
            return this.Kw().isCompletelyInFrustum(xx)
          }
          Ftx(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            const rx = this.Kw(),
              Kx = xx.Kw();
            if (rx.intersects(Kx, Hx)) return !0;
            if (Ox)
              for (const hx of this.getChildMeshes())
                if (hx.Ftx(xx, Hx, !0)) return !0;
            return !1
          }
          intersectsPoint(xx) {
            return this.Kw().intersectsPoint(xx)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(xx) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = xx
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(xx) {
            let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const Ox = this.qL().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = Ox.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, Ox.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, xx, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Hx), this
          }
          _collideForSubMesh(xx, Hx, Ox) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!xx._lastColliderWorldVertices || !xx._lastColliderTransformMatrix.equals(Hx)) {
              xx._lastColliderTransformMatrix = Hx.clone(), xx._lastColliderWorldVertices = [], xx._trianglePlanes = [];
              const Ox = xx.verticesStart,
                rx = xx.verticesStart + xx.verticesCount;
              for (let Kx = Ox; Kx < rx; Kx++) xx._lastColliderWorldVertices.push(hx.n.TransformCoordinates(this._positions[Kx], Hx))
            }
            return Ox._collide(xx._trianglePlanes, xx._lastColliderWorldVertices, this.thx(), xx.indexStart, xx.indexStart + xx.indexCount, xx.verticesStart, !!xx.Sj(), this, this._shouldConvertRHS(), 7 === xx.Sj()?.fillMode), this
          }
          _processCollisionsForSubMeshes(xx, Hx) {
            const Ox = this._scene.getCollidingSubMeshCandidates(this, xx),
              rx = Ox.length;
            for (let Kx = 0; Kx < rx; Kx++) {
              const hx = Ox.data[Kx];
              rx > 1 && !hx._checkCollision(xx) || this._collideForSubMesh(hx, Hx, xx)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(xx) {
            if (!this.Kw()._checkCollision(xx)) return this;
            const Hx = hx.j.Matrix[0],
              Ox = hx.j.Matrix[1];
            return hx.b.ScalingToRef(1 / xx._radius.x, 1 / xx._radius.y, 1 / xx._radius.z, Hx), this.worldMatrixFromCache.multiplyToRef(Hx, Ox), this._processCollisionsForSubMeshes(xx, Ox), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(xx, Hx, Ox) {
            let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kx = arguments.length > 4 ? arguments[4] : void 0,
              cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Jx = new Sx.b,
              tx = this.getClassName(),
              Dx = "InstancedLinesMesh" === tx || "LinesMesh" === tx || "GreasedLineMesh" === tx ? this.intersectionThreshold : 0,
              ox = this.Kw();
            if (!this.YG) return Jx;
            if (!cx && (!xx.intersectsSphere(ox.Dtx, Dx) || !xx.intersectsBox(ox.boundingBox, Dx))) return Jx;
            if (rx) return Jx.hit = !cx, Jx.pickedMesh = cx ? null : this, Jx.distance = cx ? 0 : hx.n.Distance(xx.origin, ox.Dtx.center), Jx.subMeshId = 0, Jx;
            if (!this._generatePointsArray()) return Jx;
            let ix = null;
            const Xx = this._scene.getIntersectingSubMeshCandidates(this, xx),
              Ix = Xx.length;
            let jx = !1;
            for (let hx = 0; hx < Ix; hx++) {
              const xx = Xx.data[hx].Sj();
              if (xx && (7 == xx.fillMode || 0 == xx.fillMode || 1 == xx.fillMode || 2 == xx.fillMode || 4 == xx.fillMode)) {
                jx = !0;
                break
              }
            }
            if (!jx) return Jx.hit = !0, Jx.pickedMesh = this, Jx.distance = hx.n.Distance(xx.origin, ox.Dtx.center), Jx.subMeshId = -1, Jx;
            for (let hx = 0; hx < Ix; hx++) {
              const rx = Xx.data[hx];
              if (Ix > 1 && !cx && !rx.canIntersects(xx)) continue;
              const Kx = rx.intersects(xx, this._positions, this.thx(), Hx, Ox);
              if (Kx && (Hx || !ix || Kx.distance < ix.distance) && (ix = Kx, ix.subMeshId = rx._id, ix._internalSubMeshId = hx, Hx)) break
            }
            if (ix) {
              const Hx = Kx ?? this.getWorldMatrix(),
                Ox = hx.j.hj[0],
                rx = hx.j.hj[1];
              hx.n.TransformCoordinatesToRef(xx.origin, Hx, Ox), xx.direction.scaleToRef(ix.distance, rx);
              const cx = hx.n.TransformNormal(rx, Hx).addInPlace(Ox);
              return Jx.hit = !0, Jx.distance = hx.n.Distance(Ox, cx), Jx.pickedPoint = cx, Jx.pickedMesh = this, Jx.bu = ix.bu || 0, Jx.bv = ix.bv || 0, Jx.subMeshFaceId = ix.faceId, Jx.faceId = ix.faceId + Xx.data[ix._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Jx.subMeshId = ix.subMeshId, Jx
            }
            return Jx
          }
          clone(xx, Hx, Ox) {
            return null
          }
          releaseSubMeshes() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.YG)
              for (; this.YG.length;) this.YG[0].dispose(xx);
            else this.YG = [];
            return this
          }
          dispose(xx) {
            let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const rx = this.qL();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), rx.freeActiveMeshes(), rx.freeRenderingGroups(), rx.renderingManager.maintainStateBetweenFrames && rx.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((xx => xx !== this && xx.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Hx = 0; Hx < this._intersectionsInProgress.length; Hx++) {
              const xx = this._intersectionsInProgress[Hx],
                Ox = xx._intersectionsInProgress.indexOf(this);
              xx._intersectionsInProgress.splice(Ox, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Kx = rx.lights;
            for (const cx of Kx) {
              let xx = cx.includedOnlyMeshes.indexOf(this); - 1 !== xx && cx.includedOnlyMeshes.splice(xx, 1), xx = cx.excludedMeshes.indexOf(this), -1 !== xx && cx.excludedMeshes.splice(xx, 1);
              const Hx = cx.getShadowGenerators();
              if (Hx) {
                const Ox = Hx.values();
                for (let Hx = Ox.next(); !0 !== Hx.done; Hx = Ox.next()) {
                  const Ox = Hx.value.getShadowMap();
                  Ox && Ox.renderList && (xx = Ox.renderList.indexOf(this), -1 !== xx && Ox.renderList.splice(xx, 1))
                }
              }
            }
            this.releaseSubMeshes(rx._isDisposing);
            const hx = rx.rj();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, hx.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), hx.wipeCaches(), rx.JV(this), this._parentContainer) {
              const xx = this._parentContainer.meshes.indexOf(this);
              xx > -1 && this._parentContainer.meshes.splice(xx, 1), this._parentContainer = null
            }
            if (Ox && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !xx)
              for (Hx = 0; Hx < rx.QG.length; Hx++) rx.QG[Hx].emitter === this && (rx.QG[Hx].dispose(), Hx--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(xx, Ox)
          }
          _initFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            xx.facetNormals || (xx.facetNormals = []), xx.facetPositions || (xx.facetPositions = []), xx.facetPartitioning || (xx.facetPartitioning = new Array), xx.facetNb = this.thx().length / 3 | 0, xx.partitioningSubdivisions = xx.partitioningSubdivisions ? xx.partitioningSubdivisions : 10, xx.partitioningBBoxRatio = xx.partitioningBBoxRatio ? xx.partitioningBBoxRatio : 1.01;
            for (let Hx = 0; Hx < xx.facetNb; Hx++) xx.facetNormals[Hx] = hx.n.Zero(), xx.facetPositions[Hx] = hx.n.Zero();
            return xx.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            xx.facetDataEnabled || this._initFacetData();
            const Hx = this.getVerticesData(cx.k.PositionKind),
              Ox = this.thx(),
              rx = this.getVerticesData(cx.k.NormalKind)?.slice(),
              Kx = this.Kw();
            if (xx.facetDepthSort && !xx.facetDepthSortEnabled) {
              if (xx.facetDepthSortEnabled = !0, Ox instanceof Uint16Array) xx.depthSortedIndices = new Uint16Array(Ox);
              else if (Ox instanceof Uint32Array) xx.depthSortedIndices = new Uint32Array(Ox);
              else {
                let Hx = !1;
                for (let xx = 0; xx < Ox.length; xx++)
                  if (Ox[xx] > 65535) {
                    Hx = !0;
                    break
                  } xx.depthSortedIndices = Hx ? new Uint32Array(Ox) : new Uint16Array(Ox)
              }
              if (xx.facetDepthSortFunction = function(xx, Hx) {
                  return Hx.sqDistance - xx.sqDistance
                }, !xx.facetDepthSortFrom) {
                const Hx = this.qL().activeCamera;
                xx.facetDepthSortFrom = Hx ? Hx.position : hx.n.Zero()
              }
              xx.depthSortedFacets = [];
              for (let Hx = 0; Hx < xx.facetNb; Hx++) {
                const Ox = {
                  ind: 3 * Hx,
                  sqDistance: 0
                };
                xx.depthSortedFacets.push(Ox)
              }
              xx.invertedMatrix = hx.b.Identity(), xx.facetDepthSortOrigin = hx.n.Zero()
            }
            xx.bbSize.x = Kx.maximum.x - Kx.minimum.x > ax.c ? Kx.maximum.x - Kx.minimum.x : ax.c, xx.bbSize.y = Kx.maximum.y - Kx.minimum.y > ax.c ? Kx.maximum.y - Kx.minimum.y : ax.c, xx.bbSize.z = Kx.maximum.z - Kx.minimum.z > ax.c ? Kx.maximum.z - Kx.minimum.z : ax.c;
            let tx = xx.bbSize.x > xx.bbSize.y ? xx.bbSize.x : xx.bbSize.y;
            if (tx = tx > xx.bbSize.z ? tx : xx.bbSize.z, xx.subDiv.max = xx.partitioningSubdivisions, xx.subDiv.X = Math.floor(xx.subDiv.max * xx.bbSize.x / tx), xx.subDiv.Y = Math.floor(xx.subDiv.max * xx.bbSize.y / tx), xx.subDiv.Z = Math.floor(xx.subDiv.max * xx.bbSize.z / tx), xx.subDiv.X = xx.subDiv.X < 1 ? 1 : xx.subDiv.X, xx.subDiv.Y = xx.subDiv.Y < 1 ? 1 : xx.subDiv.Y, xx.subDiv.Z = xx.subDiv.Z < 1 ? 1 : xx.subDiv.Z, xx.facetParameters.facetNormals = this.getFacetLocalNormals(), xx.facetParameters.facetPositions = this.getFacetLocalPositions(), xx.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), xx.facetParameters.bInfo = Kx, xx.facetParameters.bbSize = xx.bbSize, xx.facetParameters.subDiv = xx.subDiv, xx.facetParameters.ratio = this.partitioningBBoxRatio, xx.facetParameters.depthSort = xx.facetDepthSort, xx.facetDepthSort && xx.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(xx.invertedMatrix), hx.n.TransformCoordinatesToRef(xx.facetDepthSortFrom, xx.invertedMatrix, xx.facetDepthSortOrigin), xx.facetParameters.distanceTo = xx.facetDepthSortOrigin), xx.facetParameters.depthSortedFacets = xx.depthSortedFacets, rx && Jx.d.ComputeNormals(Hx, Ox, rx, xx.facetParameters), xx.facetDepthSort && xx.facetDepthSortEnabled) {
              xx.depthSortedFacets.sort(xx.facetDepthSortFunction);
              const Hx = xx.depthSortedIndices.length / 3 | 0;
              for (let rx = 0; rx < Hx; rx++) {
                const Hx = xx.depthSortedFacets[rx].ind;
                xx.depthSortedIndices[3 * rx] = Ox[Hx], xx.depthSortedIndices[3 * rx + 1] = Ox[Hx + 1], xx.depthSortedIndices[3 * rx + 2] = Ox[Hx + 2]
              }
              this.updateIndices(xx.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            return xx.facetNormals || this.updateFacetData(), xx.facetNormals
          }
          getFacetLocalPositions() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            return xx.facetPositions || this.updateFacetData(), xx.facetPositions
          }
          getFacetLocalPartitioning() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            return xx.facetPartitioning || this.updateFacetData(), xx.facetPartitioning
          }
          getFacetPosition(xx) {
            const Hx = hx.n.Zero();
            return this.getFacetPositionToRef(xx, Hx), Hx
          }
          getFacetPositionToRef(xx, Hx) {
            const Ox = this.getFacetLocalPositions()[xx],
              rx = this.getWorldMatrix();
            return hx.n.TransformCoordinatesToRef(Ox, rx, Hx), this
          }
          getFacetNormal(xx) {
            const Hx = hx.n.Zero();
            return this.getFacetNormalToRef(xx, Hx), Hx
          }
          getFacetNormalToRef(xx, Hx) {
            const Ox = this.getFacetLocalNormals()[xx];
            return hx.n.TransformNormalToRef(Ox, this.getWorldMatrix(), Hx), this
          }
          getFacetsAtLocalCoordinates(xx, Hx, Ox) {
            const rx = this.Kw(),
              Kx = this._internalAbstractMeshDataInfo._facetData,
              hx = Math.floor((xx - rx.minimum.x * Kx.partitioningBBoxRatio) * Kx.subDiv.X * Kx.partitioningBBoxRatio / Kx.bbSize.x),
              cx = Math.floor((Hx - rx.minimum.y * Kx.partitioningBBoxRatio) * Kx.subDiv.Y * Kx.partitioningBBoxRatio / Kx.bbSize.y),
              Jx = Math.floor((Ox - rx.minimum.z * Kx.partitioningBBoxRatio) * Kx.subDiv.Z * Kx.partitioningBBoxRatio / Kx.bbSize.z);
            return hx < 0 || hx > Kx.subDiv.max || cx < 0 || cx > Kx.subDiv.max || Jx < 0 || Jx > Kx.subDiv.max ? null : Kx.facetPartitioning[hx + Kx.subDiv.max * cx + Kx.subDiv.max * Kx.subDiv.max * Jx]
          }
          getClosestFacetAtCoordinates(xx, Hx, Ox, rx) {
            let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Jx = this.getWorldMatrix(),
              tx = hx.j.Matrix[5];
            Jx.invertToRef(tx);
            const Sx = hx.j.hj[8];
            hx.n.TransformCoordinatesFromFloatsToRef(xx, Hx, Ox, tx, Sx);
            const Dx = this.getClosestFacetAtLocalCoordinates(Sx.x, Sx.y, Sx.z, rx, Kx, cx);
            return rx && hx.n.TransformCoordinatesFromFloatsToRef(rx.x, rx.y, rx.z, Jx, rx), Dx
          }
          getClosestFacetAtLocalCoordinates(xx, Hx, Ox, rx) {
            let Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Xx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Ix = null;
            const jx = this.getFacetLocalPositions(),
              Nx = this.getFacetLocalNormals(),
              Ax = this.getFacetsAtLocalCoordinates(xx, Hx, Ox);
            if (!Ax) return null;
            let fx, Tx, ax, Px, zx = Number.MAX_VALUE;
            for (let Wx = 0; Wx < Ax.length; Wx++) Tx = Ax[Wx], ax = Nx[Tx], Px = jx[Tx], Jx = (xx - Px.x) * ax.x + (Hx - Px.y) * ax.y + (Ox - Px.z) * ax.z, (!ix || ix && Xx && Jx >= 0 || ix && !Xx && Jx <= 0) && (Jx = ax.x * Px.x + ax.y * Px.y + ax.z * Px.z, tx = -(ax.x * xx + ax.y * Hx + ax.z * Ox - Jx) / (ax.x * ax.x + ax.y * ax.y + ax.z * ax.z), Sx = xx + ax.x * tx, Dx = Hx + ax.y * tx, ox = Ox + ax.z * tx, Kx = Sx - xx, hx = Dx - Hx, cx = ox - Ox, fx = Kx * Kx + hx * hx + cx * cx, fx < zx && (zx = fx, Ix = Tx, rx && (rx.x = Sx, rx.y = Dx, rx.z = ox)));
            return Ix
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            return xx.facetDataEnabled && (xx.facetDataEnabled = !1, xx.facetPositions = [], xx.facetNormals = [], xx.facetPartitioning = new Array, xx.facetParameters = {}, xx.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(xx, Hx) {
            return this
          }
          createNormals(xx) {
            const Hx = this.getVerticesData(cx.k.PositionKind),
              Ox = this.thx();
            let rx;
            return rx = this.isVerticesDataPresent(cx.k.NormalKind) ? this.getVerticesData(cx.k.NormalKind) : [], Jx.d.ComputeNormals(Hx, Ox, rx, {
              useRightHandedSystem: this.qL().useRightHandedSystem
            }), this.setVerticesData(cx.k.NormalKind, rx, xx), this
          }
          async optimizeIndicesAsync() {
            const xx = this.thx();
            if (!xx) return this;
            const {
              OptimizeIndices: Hx
            } = await Ox.e(675).then((() => Ox(55951)));
            return Hx(xx), this.setIndices(xx, this.getTotalVertices()), this
          }
          alignWithNormal(xx, Hx) {
            Hx || (Hx = Px.c.Y);
            const Ox = hx.j.hj[0],
              rx = hx.j.hj[1];
            return hx.n.CrossToRef(Hx, xx, rx), hx.n.CrossToRef(xx, rx, Ox), this.rotationQuaternion ? hx.f.RotationQuaternionFromAxisToRef(Ox, xx, rx, this.rotationQuaternion) : hx.n.RotationFromAxisToRef(Ox, xx, rx, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Nx.k)("EdgesRenderer")
          }
          enableEdgesRendering(xx, Hx, Ox) {
            throw (0, Nx.k)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.QG.filter((xx => xx.emitter === this))
          }
        }, (() => {
          const Ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(ix[Symbol.metadata] ?? null) : void 0;
          Hx = [Wx.i.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, rx.h)(xx, null, Hx, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: xx => "_ApplySkeleton" in xx,
              get: xx => xx._ApplySkeleton
            },
            metadata: Ox
          }, null, Xx), Ox && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ox
          })
        })(), xx.OCCLUSION_TYPE_NONE = ((0, rx.k)(xx, Xx), 0), xx.OCCLUSION_TYPE_OPTIMISTIC = 1, xx.OCCLUSION_TYPE_STRICT = 2, xx.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, xx.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, xx.CULLINGSTRATEGY_STANDARD = 0, xx.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, xx.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, xx.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, xx.DefaultIsPickable = !0, xx
      })(),
      mx = !1;

    function sx() {
      mx || (mx = !0, (0, Fx.f)("BABYLON.AbstractMesh", Qx))
    }(Xx = Qx.prototype).createOrUpdateSubmeshesOctree ?? (Xx.createOrUpdateSubmeshesOctree = (0, Nx.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Ix = Qx.prototype).getPhysicsImpostor ?? (Ix.getPhysicsImpostor = (0, Nx.j)("AbstractMesh", "getPhysicsImpostor")), (jx = Qx.prototype).setPhysicsLinkWith ?? (jx.setPhysicsLinkWith = (0, Nx.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Qx.prototype, "occlusionRetryCount") || Object.defineProperty(Qx.prototype, "occlusionRetryCount", (0, Nx.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Qx.prototype, "occlusionType") || Object.defineProperty(Qx.prototype, "occlusionType", (0, Nx.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Qx.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Qx.prototype, "occlusionQueryAlgorithmType", (0, Nx.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Qx.prototype, "isOccluded") || Object.defineProperty(Qx.prototype, "isOccluded", (0, Nx.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Qx.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Qx.prototype, "isOcclusionQueryInProgress", (0, Nx.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Qx.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Qx.prototype, "forceRenderingWhenOccluded", (0, Nx.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Qx.prototype, "occlusionForRenderPassId") || Object.defineProperty(Qx.prototype, "occlusionForRenderPassId", (0, Nx.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Qx.prototype, "decalMap") || Object.defineProperty(Qx.prototype, "decalMap", (0, Nx.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Qx.prototype, "yV") || Object.defineProperty(Qx.prototype, "yV", (0, Nx.f)("AbstractMesh", "yV")), Object.getOwnPropertyDescriptor(Qx.prototype, "physicsImpostor") || Object.defineProperty(Qx.prototype, "physicsImpostor", (0, Nx.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Qx.prototype, "showBoundingBox") || Object.defineProperty(Qx.prototype, "showBoundingBox", (0, Nx.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Qx.prototype, "edgesRenderer") || Object.defineProperty(Qx.prototype, "edgesRenderer", (0, Nx.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Qx.prototype, "renderOutline") || Object.defineProperty(Qx.prototype, "renderOutline", (0, Nx.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Qx.prototype, "renderOverlay") || Object.defineProperty(Qx.prototype, "renderOverlay", (0, Nx.f)("AbstractMesh", "renderOverlay"))
  },
  43170: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ax
    });
    var rx = Ox(39428),
      Kx = Ox(39555),
      hx = Ox(43165),
      cx = Ox(42912),
      Jx = Ox(43047),
      tx = Ox(43173),
      Sx = Ox(43059),
      Dx = Ox(42853),
      ox = Ox(41066),
      ix = Ox(42760),
      Xx = Ox(43072),
      Ix = Ox(39456),
      jx = Ox(43179),
      Nx = Ox(42811);
    class Ax {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(xx) {
        this._boundingBias ? this._boundingBias.xR(xx) : this._boundingBias = xx.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(xx) {
        const Hx = new Ax(Ax.RandomId(), xx.qL());
        return Hx.applyToMesh(xx), Hx
      }
      get meshes() {
        return this._meshes
      }
      constructor(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new rx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new rx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Hx || Ix.c.LastCreatedScene, this._scene && (this.id = xx, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.rj(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Kx, null !== cx && (this._totalVertices = cx), Ox ? this.setAllVerticesData(Ox, Kx) : null === cx && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), hx && (this.applyToMesh(hx), hx.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      qL() {
        return this._scene
      }
      rj() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let xx = 0; xx < this._meshes.length; xx++)
          if (!this._meshes[xx].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const xx = new Set;
        for (const Hx in this._vertexBuffers) xx.add(this._vertexBuffers[Hx].getWrapperBuffer());
        xx.forEach((xx => {
          xx._rebuild()
        }))
      }
      setAllVerticesData(xx, Hx) {
        xx.applyToGeometry(this, Hx), this._notifyUpdate()
      }
      setVerticesData(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0;
        Ox && Array.isArray(Hx) && (Hx = new Float32Array(Hx));
        const Kx = new cx.k(this._engine, Hx, xx, {
          updatable: Ox,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: rx,
          label: "Geometry_" + this.id + "_" + xx
        });
        this.setVerticesBuffer(Kx)
      }
      removeVerticesData(xx) {
        this._vertexBuffers[xx] && (this._vertexBuffers[xx].dispose(), delete this._vertexBuffers[xx]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Kx = xx.getKind();
        this._vertexBuffers[Kx] && Ox && this._vertexBuffers[Kx].dispose(), xx._buffer && xx._ownsBuffer && xx._buffer._increaseReferences(), this._vertexBuffers[Kx] = xx;
        const hx = this._meshes,
          Jx = hx.length;
        if (Kx === cx.k.PositionKind) {
          this._totalVertices = Hx ?? xx._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : xx.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const Ox = this._extend && this._extend.minimum || new rx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Kx = this._extend && this._extend.maximum || new rx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let xx = 0; xx < Jx; xx++) {
            const Hx = hx[xx];
            Hx.buildBoundingInfo(Ox, Kx), Hx._createGlobalSubMesh(Hx.isUnIndexed), Hx.computeWorldMatrix(!0), Hx.synchronizeInstances()
          }
        }
        this._notifyUpdate(Kx)
      }
      updateVerticesDataDirectly(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kx = this.getVertexBuffer(xx);
        Kx && (Kx.updateDirectly(Hx, Ox, rx), this._notifyUpdate(xx))
      }
      updateVerticesData(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this.getVertexBuffer(xx);
        rx && (rx.update(Hx), xx === cx.k.PositionKind && this._updateBoundingInfo(Ox, Hx), this._notifyUpdate(xx))
      }
      _updateBoundingInfo(xx, Hx) {
        if (xx && this._updateExtend(Hx), this._resetPointsArrayCache(), xx) {
          const xx = this._meshes;
          for (const Hx of xx) {
            Hx.hasBoundingInfo ? Hx.Kw().reConstruct(this._extend.minimum, this._extend.maximum) : Hx.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const xx = Hx.YG;
            for (const Hx of xx) Hx.refreshBoundingInfo()
          }
        }
      }
      _bind(xx, Hx, Ox, rx) {
        if (!xx) return;
        void 0 === Hx && (Hx = this._indexBuffer);
        const Kx = this.getVertexBuffers();
        if (!Kx) return;
        if (Hx != this._indexBuffer || !this._vertexArrayObjects && !rx) return void this._engine.bindBuffers(Kx, Hx, xx, Ox);
        const hx = rx || this._vertexArrayObjects,
          cx = this._engine;
        hx[xx.key] || (hx[xx.key] = cx.recordVertexArrayObject(Kx, Hx, xx, Ox)), cx.bindVertexArrayObject(hx[xx.key], Hx)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(xx, Hx, Ox) {
        const rx = this.getVertexBuffer(xx);
        return rx ? rx.getFloatData(this._totalVertices, Ox || Hx && 1 !== this._meshes.length) : null
      }
      copyVerticesData(xx, Hx) {
        const Ox = this.getVertexBuffer(xx);
        if (!Ox) return;
        Hx[xx] || (Hx[xx] = new Float32Array(this._totalVertices * Ox.getSize()));
        const rx = Ox.getData();
        rx && (0, Nx.h)(rx, Ox.getSize(), Ox.type, Ox.byteOffset, Ox.byteStride, Ox.normalized, this._totalVertices, Hx[xx])
      }
      isVertexBufferUpdatable(xx) {
        const Hx = this._vertexBuffers[xx];
        return !!Hx && Hx.isUpdatable()
      }
      getVertexBuffer(xx) {
        return this.isReady() ? this._vertexBuffers[xx] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(xx) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[xx] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(xx)
      }
      getVerticesDataKinds() {
        const xx = [];
        let Hx;
        if (!this._vertexBuffers && this._delayInfo)
          for (Hx in this._delayInfo) xx.push(Hx);
        else
          for (Hx in this._vertexBuffers) xx.push(Hx);
        return xx
      }
      updateIndices(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const rx = xx.length !== this._indices.length;
            if (Ox || (this._indices = xx.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, xx, Hx), rx)
              for (const xx of this._meshes) xx._createGlobalSubMesh(!0)
          } else this.setIndices(xx, null, !0)
      }
      setIndexBuffer(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = xx, this._totalVertices = Hx, this._totalIndices = Ox, xx.is32Bits = null === rx ? Hx > 65535 : rx;
        for (const Kx of this._meshes) Kx._createGlobalSubMesh(!0), Kx.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = xx, this._indexBufferIsUpdatable = Ox, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, Ox, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Hx && (this._totalVertices = Hx);
        for (const Kx of this._meshes) Kx._createGlobalSubMesh(!rx), Kx.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      thx(xx, Hx) {
        if (!this.isReady()) return null;
        const Ox = this._indices;
        return Hx || xx && 1 !== this._meshes.length ? Ox.slice() : Ox
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        xx && this._vertexArrayObjects && this._vertexArrayObjects[xx.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[xx.key]), delete this._vertexArrayObjects[xx.key])
      }
      releaseForMesh(xx, Hx) {
        const Ox = this._meshes,
          rx = Ox.indexOf(xx); - 1 !== rx && (Ox.splice(rx, 1), this._vertexArrayObjects && xx._invalidateInstanceVertexArrayObject(), xx._geometry = null, 0 === Ox.length && Hx && this.dispose())
      }
      applyToMesh(xx) {
        if (xx._geometry === this) return;
        const Hx = xx._geometry;
        Hx && Hx.releaseForMesh(xx), this._vertexArrayObjects && xx._invalidateInstanceVertexArrayObject();
        const Ox = this._meshes;
        xx._geometry = this, xx._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), Ox.push(xx), this.isReady() ? this._applyToMesh(xx) : this._boundingInfo && xx.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!xx && (xx = this.getVerticesData(cx.k.PositionKind), !xx)) return;
          this._extend = (0, Xx.f)(xx, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(xx) {
        for (const Hx in this._vertexBuffers) {
          const Ox = this._vertexBuffers[Hx];
          Ox._buffer.getBuffer() || Ox.create(), Hx === cx.k.PositionKind && (this._extend || this._updateExtend(), xx.buildBoundingInfo(this._extend.minimum, this._extend.maximum), xx._createGlobalSubMesh(xx.isUnIndexed), xx._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), xx._syncGeometryWithMorphTargetManager(), xx.synchronizeInstances()
      }
      _notifyUpdate(xx) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, xx), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Hx of this._meshes) Hx._markSubMeshesAsAttributesDirty()
      }
      load(xx, Hx) {
        2 !== this.delayLoadState && (this.isReady() ? Hx && Hx() : (this.delayLoadState = 2, this._queueLoad(xx, Hx)))
      }
      _queueLoad(xx, Hx) {
        this.delayLoadingFile && (xx.addPendingData(this), (async () => {
          try {
            const Ox = await xx._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void xx.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(Ox), this), this.delayLoadState = 1, this._delayInfo = [], xx.removePendingData(this);
            const rx = this._meshes,
              Kx = rx.length;
            for (let xx = 0; xx < Kx; xx++) this._applyToMesh(rx[xx]);
            Hx && Hx()
          } catch (Ox) {
            xx.removePendingData(this), xx.pM || ox.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Ox}`)
          }
        })())
      }
      toLeftHanded() {
        const xx = this.thx(!1);
        if (null != xx && xx.length > 0) {
          for (let Hx = 0; Hx < xx.length; Hx += 3) {
            const Ox = xx[Hx + 0];
            xx[Hx + 0] = xx[Hx + 2], xx[Hx + 2] = Ox
          }
          this.setIndices(xx)
        }
        const Hx = this.getVerticesData(cx.k.PositionKind, !1);
        if (null != Hx && Hx.length > 0) {
          for (let xx = 0; xx < Hx.length; xx += 3) Hx[xx + 2] = -Hx[xx + 2];
          this.setVerticesData(cx.k.PositionKind, Hx, !1)
        }
        const Ox = this.getVerticesData(cx.k.NormalKind, !1);
        if (null != Ox && Ox.length > 0) {
          for (let xx = 0; xx < Ox.length; xx += 3) Ox[xx + 2] = -Ox[xx + 2];
          this.setVerticesData(cx.k.NormalKind, Ox, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const xx = this.getVerticesData(cx.k.PositionKind);
        if (!xx || 0 === xx.length) return !1;
        for (let Hx = 3 * this._positionsCache.length, Ox = this._positionsCache.length; Hx < xx.length; Hx += 3, ++Ox) this._positionsCache[Ox] = rx.n.FromArray(xx, Hx);
        for (let Hx = 0, Ox = 0; Hx < xx.length; Hx += 3, ++Ox) this._positionsCache[Ox].set(xx[0 + Hx], xx[1 + Hx], xx[2 + Hx]);
        return this._positionsCache.length = xx.length / 3, this._positions = this._positionsCache, !0
      }
      pM() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const Ox in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[Ox]);
          this._vertexArrayObjects = {};
          const xx = this._meshes,
            Hx = xx.length;
          for (let Ox = 0; Ox < Hx; Ox++) xx[Ox]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const xx = this._meshes,
          Hx = xx.length;
        let Ox;
        for (Ox = 0; Ox < Hx; Ox++) this.releaseForMesh(xx[Ox]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const rx in this._vertexBuffers) this._vertexBuffers[rx].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const xx = this._parentContainer.geometries.indexOf(this);
          xx > -1 && this._parentContainer.geometries.splice(xx, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(xx) {
        const Hx = new Ax(xx, this._scene),
          Ox = this.thx(void 0, !0);
        Ox && Hx.setIndices(Ox);
        let rx, Kx = !1;
        for (rx in this._vertexBuffers) {
          const xx = this.getVertexBuffer(rx),
            Ox = xx.getData();
          if (!Ox) continue;
          const hx = xx.isUpdatable(),
            Jx = xx.getSize(),
            {
              type: tx,
              byteOffset: Sx,
              byteStride: Dx,
              normalized: ox
            } = xx;
          Kx = Kx || hx;
          let ix = this._totalVertices;
          if (xx.getIsInstanced()) {
            let xx;
            xx = Ox instanceof Array ? 4 * Ox.length : Ox.byteLength, ix = xx / Dx
          }
          const Xx = (0, Nx.w)(Ox, Jx, tx, Sx, Dx, ix, !0),
            Ix = new cx.k(this._engine, Xx, rx, {
              updatable: hx,
              useBytes: !1,
              stride: Jx,
              size: Jx,
              offset: 0,
              type: tx,
              normalized: ox,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            });
          Hx.setVerticesBuffer(Ix, ix)
        }
        for (rx in Hx._updatable = Kx, Hx.delayLoadState = this.delayLoadState, Hx.delayLoadingFile = this.delayLoadingFile, Hx._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Hx._delayInfo = Hx._delayInfo || [], Hx._delayInfo.push(rx);
        return Hx._boundingInfo = new Sx.c(this._extend.minimum, this._extend.maximum), Hx
      }
      serialize() {
        const xx = {};
        return xx.id = this.id, xx.uniqueId = this.uniqueId, xx.updatable = this._updatable, ix.e && ix.e.HasTags(this) && (xx.tags = ix.e.GetTags(this)), xx
      }
      _toNumberArray(xx) {
        return Array.isArray(xx) ? xx : Array.prototype.slice.call(xx)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const xx in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, xx) && (this._vertexBuffers[xx]._buffer._data = null)
      }
      serializeVerticeData() {
        const xx = this.serialize();
        return this.isVerticesDataPresent(cx.k.PositionKind) && (xx.positions = this._toNumberArray(this.getVerticesData(cx.k.PositionKind)), this.isVertexBufferUpdatable(cx.k.PositionKind) && (xx.positionsUpdatable = !0)), this.isVerticesDataPresent(cx.k.NormalKind) && (xx.normals = this._toNumberArray(this.getVerticesData(cx.k.NormalKind)), this.isVertexBufferUpdatable(cx.k.NormalKind) && (xx.normalsUpdatable = !0)), this.isVerticesDataPresent(cx.k.TangentKind) && (xx.tangents = this._toNumberArray(this.getVerticesData(cx.k.TangentKind)), this.isVertexBufferUpdatable(cx.k.TangentKind) && (xx.tangentsUpdatable = !0)), this.isVerticesDataPresent(cx.k.UVKind) && (xx.uvs = this._toNumberArray(this.getVerticesData(cx.k.UVKind)), this.isVertexBufferUpdatable(cx.k.UVKind) && (xx.uvsUpdatable = !0)), this.isVerticesDataPresent(cx.k.UV2Kind) && (xx.uvs2 = this._toNumberArray(this.getVerticesData(cx.k.UV2Kind)), this.isVertexBufferUpdatable(cx.k.UV2Kind) && (xx.uvs2Updatable = !0)), this.isVerticesDataPresent(cx.k.UV3Kind) && (xx.uvs3 = this._toNumberArray(this.getVerticesData(cx.k.UV3Kind)), this.isVertexBufferUpdatable(cx.k.UV3Kind) && (xx.uvs3Updatable = !0)), this.isVerticesDataPresent(cx.k.UV4Kind) && (xx.uvs4 = this._toNumberArray(this.getVerticesData(cx.k.UV4Kind)), this.isVertexBufferUpdatable(cx.k.UV4Kind) && (xx.uvs4Updatable = !0)), this.isVerticesDataPresent(cx.k.UV5Kind) && (xx.uvs5 = this._toNumberArray(this.getVerticesData(cx.k.UV5Kind)), this.isVertexBufferUpdatable(cx.k.UV5Kind) && (xx.uvs5Updatable = !0)), this.isVerticesDataPresent(cx.k.UV6Kind) && (xx.uvs6 = this._toNumberArray(this.getVerticesData(cx.k.UV6Kind)), this.isVertexBufferUpdatable(cx.k.UV6Kind) && (xx.uvs6Updatable = !0)), this.isVerticesDataPresent(cx.k.ColorKind) && (xx.colors = this._toNumberArray(this.getVerticesData(cx.k.ColorKind)), this.isVertexBufferUpdatable(cx.k.ColorKind) && (xx.colorsUpdatable = !0)), this.isVerticesDataPresent(cx.k.MatricesIndicesKind) && (xx.matricesIndices = this._toNumberArray(this.getVerticesData(cx.k.MatricesIndicesKind)), xx.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(cx.k.MatricesIndicesKind) && (xx.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(cx.k.MatricesWeightsKind) && (xx.matricesWeights = this._toNumberArray(this.getVerticesData(cx.k.MatricesWeightsKind)), this.isVertexBufferUpdatable(cx.k.MatricesWeightsKind) && (xx.matricesWeightsUpdatable = !0)), xx.indices = this._toNumberArray(this.thx()), xx
      }
      static ExtractFromMesh(xx, Hx) {
        const Ox = xx._geometry;
        return Ox ? Ox.copy(Hx) : null
      }
      static RandomId() {
        return Dx.h.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(xx, Hx) {
        for (let Ox = 0; Ox < Hx.geometries.length; Ox++)
          if (Hx.geometries[Ox]._loadedUniqueId === xx) return Hx.geometries[Ox];
        return null
      }
      static _ImportGeometry(xx, Hx) {
        const Ox = Hx.qL(),
          rx = xx.geometryUniqueId,
          hx = xx.geometryId;
        if (rx || hx) {
          const xx = rx ? this._GetGeometryByLoadedUniqueId(rx, Ox) : Ox.getGeometryById(hx);
          xx && xx.applyToMesh(Hx)
        } else if (xx instanceof ArrayBuffer) {
          const Ox = Hx._binaryInfo;
          if (Ox.positionsAttrDesc && Ox.positionsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.positionsAttrDesc.offset, Ox.positionsAttrDesc.count);
            Hx.setVerticesData(cx.k.PositionKind, rx, !1)
          }
          if (Ox.normalsAttrDesc && Ox.normalsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.normalsAttrDesc.offset, Ox.normalsAttrDesc.count);
            Hx.setVerticesData(cx.k.NormalKind, rx, !1)
          }
          if (Ox.tangetsAttrDesc && Ox.tangetsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.tangetsAttrDesc.offset, Ox.tangetsAttrDesc.count);
            Hx.setVerticesData(cx.k.TangentKind, rx, !1)
          }
          if (Ox.uvsAttrDesc && Ox.uvsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvsAttrDesc.offset, Ox.uvsAttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UVKind, rx, !1)
          }
          if (Ox.uvs2AttrDesc && Ox.uvs2AttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvs2AttrDesc.offset, Ox.uvs2AttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UV2Kind, rx, !1)
          }
          if (Ox.uvs3AttrDesc && Ox.uvs3AttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvs3AttrDesc.offset, Ox.uvs3AttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UV3Kind, rx, !1)
          }
          if (Ox.uvs4AttrDesc && Ox.uvs4AttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvs4AttrDesc.offset, Ox.uvs4AttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UV4Kind, rx, !1)
          }
          if (Ox.uvs5AttrDesc && Ox.uvs5AttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvs5AttrDesc.offset, Ox.uvs5AttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UV5Kind, rx, !1)
          }
          if (Ox.uvs6AttrDesc && Ox.uvs6AttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.uvs6AttrDesc.offset, Ox.uvs6AttrDesc.count);
            if (jx.c)
              for (let xx = 1; xx < rx.length; xx += 2) rx[xx] = 1 - rx[xx];
            Hx.setVerticesData(cx.k.UV6Kind, rx, !1)
          }
          if (Ox.colorsAttrDesc && Ox.colorsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.colorsAttrDesc.offset, Ox.colorsAttrDesc.count);
            Hx.setVerticesData(cx.k.ColorKind, rx, !1, Ox.colorsAttrDesc.stride)
          }
          if (Ox.matricesIndicesAttrDesc && Ox.matricesIndicesAttrDesc.count > 0) {
            const rx = new Int32Array(xx, Ox.matricesIndicesAttrDesc.offset, Ox.matricesIndicesAttrDesc.count),
              Kx = [];
            for (let xx = 0; xx < rx.length; xx++) {
              const Hx = rx[xx];
              Kx.push(255 & Hx), Kx.push((65280 & Hx) >> 8), Kx.push((16711680 & Hx) >> 16), Kx.push(Hx >> 24 & 255)
            }
            Hx.setVerticesData(cx.k.MatricesIndicesKind, Kx, !1)
          }
          if (Ox.matricesIndicesExtraAttrDesc && Ox.matricesIndicesExtraAttrDesc.count > 0) {
            const rx = new Int32Array(xx, Ox.matricesIndicesExtraAttrDesc.offset, Ox.matricesIndicesExtraAttrDesc.count),
              Kx = [];
            for (let xx = 0; xx < rx.length; xx++) {
              const Hx = rx[xx];
              Kx.push(255 & Hx), Kx.push((65280 & Hx) >> 8), Kx.push((16711680 & Hx) >> 16), Kx.push(Hx >> 24 & 255)
            }
            Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, Kx, !1)
          }
          if (Ox.matricesWeightsAttrDesc && Ox.matricesWeightsAttrDesc.count > 0) {
            const rx = new Float32Array(xx, Ox.matricesWeightsAttrDesc.offset, Ox.matricesWeightsAttrDesc.count);
            Hx.setVerticesData(cx.k.MatricesWeightsKind, rx, !1)
          }
          if (Ox.indicesAttrDesc && Ox.indicesAttrDesc.count > 0) {
            const rx = new Int32Array(xx, Ox.indicesAttrDesc.offset, Ox.indicesAttrDesc.count);
            Hx.setIndices(rx, null)
          }
          if (Ox.subMeshesAttrDesc && Ox.subMeshesAttrDesc.count > 0) {
            const rx = new Int32Array(xx, Ox.subMeshesAttrDesc.offset, 5 * Ox.subMeshesAttrDesc.count);
            Hx.YG = [];
            for (let xx = 0; xx < Ox.subMeshesAttrDesc.count; xx++) {
              const Ox = rx[5 * xx + 0],
                Kx = rx[5 * xx + 1],
                hx = rx[5 * xx + 2],
                cx = rx[5 * xx + 3],
                tx = rx[5 * xx + 4];
              Jx.e.AddToMesh(Ox, Kx, hx, cx, tx, Hx)
            }
          }
        } else if (xx.positions && xx.normals && xx.indices) {
          if (Hx.setVerticesData(cx.k.PositionKind, xx.positions, xx.positions._updatable || xx.positionsUpdatable), Hx.setVerticesData(cx.k.NormalKind, xx.normals, xx.normals._updatable || xx.normalsUpdatable), xx.tangents && Hx.setVerticesData(cx.k.TangentKind, xx.tangents, xx.tangents._updatable || xx.tangentsUpdatable), xx.uvs && Hx.setVerticesData(cx.k.UVKind, xx.uvs, xx.uvs._updatable || xx.uvsUpdatable), xx.uvs2 && Hx.setVerticesData(cx.k.UV2Kind, xx.uvs2, xx.uvs2._updatable || xx.uvs2Updatable), xx.uvs3 && Hx.setVerticesData(cx.k.UV3Kind, xx.uvs3, xx.uvs3._updatable || xx.uvs3Updatable), xx.uvs4 && Hx.setVerticesData(cx.k.UV4Kind, xx.uvs4, xx.uvs4._updatable || xx.uvs4Updatable), xx.uvs5 && Hx.setVerticesData(cx.k.UV5Kind, xx.uvs5, xx.uvs5._updatable || xx.uvs5Updatable), xx.uvs6 && Hx.setVerticesData(cx.k.UV6Kind, xx.uvs6, xx.uvs6._updatable || xx.uvs6Updatable), xx.colors && Hx.setVerticesData(cx.k.ColorKind, Kx.g.CheckColors4(xx.colors, xx.positions.length / 3), xx.colors._updatable), xx.matricesIndices)
            if (xx.matricesIndices._isExpanded || xx.matricesIndicesExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExpanded, Hx.setVerticesData(cx.k.MatricesIndicesKind, xx.matricesIndices, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable);
            else {
              const Ox = [];
              for (let Hx = 0; Hx < xx.matricesIndices.length; Hx++) {
                const rx = xx.matricesIndices[Hx];
                Ox.push(255 & rx), Ox.push((65280 & rx) >> 8), Ox.push((16711680 & rx) >> 16), Ox.push(rx >> 24 & 255)
              }
              Hx.setVerticesData(cx.k.MatricesIndicesKind, Ox, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable)
            } if (xx.matricesIndicesExtra)
            if (xx.matricesIndicesExtraExpanded || xx.matricesIndicesExtra._isExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExtraExpanded, Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, xx.matricesIndicesExtra, xx.matricesIndicesExtra._updatable || xx.matricesIndicesExtraUpdatable);
            else {
              const Ox = [];
              for (let Hx = 0; Hx < xx.matricesIndicesExtra.length; Hx++) {
                const rx = xx.matricesIndicesExtra[Hx];
                Ox.push(255 & rx), Ox.push((65280 & rx) >> 8), Ox.push((16711680 & rx) >> 16), Ox.push(rx >> 24 & 255)
              }
              Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, Ox, xx.matricesIndicesExtra._updatable || xx.matricesIndicesExtraUpdatable)
            } xx.matricesWeights && (Ax._CleanMatricesWeights(xx, Hx), Hx.setVerticesData(cx.k.MatricesWeightsKind, xx.matricesWeights, xx.matricesWeights._updatable)), xx.matricesWeightsExtra && Hx.setVerticesData(cx.k.MatricesWeightsExtraKind, xx.matricesWeightsExtra, xx.matricesWeights._updatable), Hx.setIndices(xx.indices, null)
        }
        if (xx.YG) {
          Hx.YG = [];
          for (let Ox = 0; Ox < xx.YG.length; Ox++) {
            const rx = xx.YG[Ox];
            Jx.e.AddToMesh(rx.materialIndex, rx.verticesStart, rx.verticesCount, rx.indexStart, rx.indexCount, Hx)
          }
        }
        Hx._shouldGenerateFlatShading && (Hx.convertToFlatShadedMesh(), Hx._shouldGenerateFlatShading = !1), Hx.computeWorldMatrix(!0), Ox.onMeshImportedObservable.notifyObservers(Hx)
      }
      static _CleanMatricesWeights(xx, Hx) {
        const Ox = .001;
        if (!tx.e.CleanBoneMatrixWeights) return;
        let rx;
        if (!(xx.skeletonId > -1)) return;
        {
          const Ox = Hx.qL().getLastSkeletonById(xx.skeletonId);
          if (!Ox) return;
          rx = Ox.bones.length
        }
        const Kx = Hx.getVerticesData(cx.k.MatricesIndicesKind),
          hx = Hx.getVerticesData(cx.k.MatricesIndicesExtraKind),
          Jx = xx.matricesWeights,
          Sx = xx.matricesWeightsExtra,
          Dx = xx.numBoneInfluencer,
          ox = Jx.length;
        for (let cx = 0; cx < ox; cx += 4) {
          let xx = 0,
            Hx = -1;
          for (let rx = 0; rx < 4; rx++) {
            const Kx = Jx[cx + rx];
            xx += Kx, Kx < Ox && Hx < 0 && (Hx = rx)
          }
          if (Sx)
            for (let rx = 0; rx < 4; rx++) {
              const Kx = Sx[cx + rx];
              xx += Kx, Kx < Ox && Hx < 0 && (Hx = rx + 4)
            }
          if ((Hx < 0 || Hx > Dx - 1) && (Hx = Dx - 1), xx > Ox) {
            const Hx = 1 / xx;
            for (let xx = 0; xx < 4; xx++) Jx[cx + xx] *= Hx;
            if (Sx)
              for (let xx = 0; xx < 4; xx++) Sx[cx + xx] *= Hx
          } else Hx >= 4 ? (Sx[cx + Hx - 4] = 1 - xx, hx[cx + Hx - 4] = rx) : (Jx[cx + Hx] = 1 - xx, Kx[cx + Hx] = rx)
        }
        Hx.setVerticesData(cx.k.MatricesIndicesKind, Kx), xx.matricesWeightsExtra && Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, hx)
      }
      static Parse(xx, Hx, Ox) {
        const Kx = new Ax(xx.id, Hx, void 0, xx.updatable);
        return Kx._loadedUniqueId = xx.uniqueId, ix.e && ix.e.AddTagsTo(Kx, xx.tags), xx.delayLoadingFile ? (Kx.delayLoadState = 4, Kx.delayLoadingFile = Ox + xx.delayLoadingFile, Kx._boundingInfo = new Sx.c(rx.n.FromArray(xx.boundingBoxMinimum), rx.n.FromArray(xx.boundingBoxMaximum)), Kx._delayInfo = [], xx.hasUVs && Kx._delayInfo.push(cx.k.UVKind), xx.hasUVs2 && Kx._delayInfo.push(cx.k.UV2Kind), xx.hasUVs3 && Kx._delayInfo.push(cx.k.UV3Kind), xx.hasUVs4 && Kx._delayInfo.push(cx.k.UV4Kind), xx.hasUVs5 && Kx._delayInfo.push(cx.k.UV5Kind), xx.hasUVs6 && Kx._delayInfo.push(cx.k.UV6Kind), xx.hasColors && Kx._delayInfo.push(cx.k.ColorKind), xx.hasMatricesIndices && Kx._delayInfo.push(cx.k.MatricesIndicesKind), xx.hasMatricesWeights && Kx._delayInfo.push(cx.k.MatricesWeightsKind), Kx._delayLoadingFunction = hx.d.ImportVertexData) : hx.d.ImportVertexData(xx, Kx), Hx.pushGeometry(Kx, !0), Kx
      }
    }
  },
  43212: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      e: () => Ix
    });
    var rx = Ox(39428),
      Kx = Ox(41066),
      hx = Ox(43186),
      cx = Ox(43156),
      Jx = Ox(41062),
      tx = Ox(43190),
      Sx = Ox(42912),
      Dx = Ox(39478);
    class ox extends hx.e {
      constructor(xx, Hx) {
        super(xx, Hx.qL()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Hx.dHx(this), this._sourceMesh = Hx, this._unIndexed = Hx._unIndexed, this.position.xR(Hx.position), this.rotation.xR(Hx.rotation), this.Co.xR(Hx.Co), Hx.rotationQuaternion && (this.rotationQuaternion = Hx.rotationQuaternion.clone()), this.animations = Hx.animations.slice();
        for (const Ox of Hx.getAnimationRanges()) null != Ox && this.createAnimationRange(Ox.name, Ox.from, Ox.to);
        if (this.infiniteDistance = Hx.infiniteDistance, this.setPivotMatrix(Hx.getPivotMatrix()), Hx.skeleton || Hx.morphTargetManager || !Hx.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const xx = Hx.Kw();
          this.buildBoundingInfo(xx.minimum, xx.maximum)
        }
        this._syncSubMeshes()
      }
      getClassName() {
        return "InstancedMesh"
      }
      get lightSources() {
        return this._sourceMesh._lightSources
      }
      _resyncLightSources() {}
      _resyncLightSource() {}
      _removeLightSource() {}
      get receiveShadows() {
        return this._sourceMesh.receiveShadows
      }
      set receiveShadows(xx) {
        this._sourceMesh?.receiveShadows !== xx && Kx.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(xx) {
        this._sourceMesh?.material !== xx && Kx.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(xx) {
        this._sourceMesh?.visibility !== xx && Kx.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(xx) {
        this._sourceMesh?.skeleton !== xx && Kx.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(xx) {
        this._sourceMesh && xx !== this._sourceMesh.renderingGroupId && Kx.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(xx) {
        this._sourceMesh && xx !== this._sourceMesh.meshBlendingTag && Kx.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get mtx() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(xx) {
        return this._sourceMesh.createInstance(xx)
      }
      isReady() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(xx, !0)
      }
      getVerticesData(xx, Hx, Ox) {
        return this._sourceMesh.getVerticesData(xx, Hx, Ox)
      }
      copyVerticesData(xx, Hx) {
        this._sourceMesh.copyVerticesData(xx, Hx)
      }
      getVertexBuffer(xx, Hx) {
        return this._sourceMesh.getVertexBuffer(xx, Hx)
      }
      setVerticesData(xx, Hx, Ox, rx) {
        return this.mtx && this.mtx.setVerticesData(xx, Hx, Ox, rx), this.mtx
      }
      updateVerticesData(xx, Hx, Ox, rx) {
        return this.mtx && this.mtx.updateVerticesData(xx, Hx, Ox, rx), this.mtx
      }
      setIndices(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.mtx && this.mtx.setIndices(xx, Hx), this.mtx
      }
      isVerticesDataPresent(xx) {
        return this._sourceMesh.isVerticesDataPresent(xx)
      }
      thx() {
        return this._sourceMesh.thx()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Kw().isLocked) return this;
        xx = "object" === typeof Hx ? Hx : {
          applySkeleton: Hx,
          applyMorph: Ox
        };
        const rx = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(xx, null, Sx.k.PositionKind), rx), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(xx, Hx) {
        if (super._activate(xx, Hx), this._sourceMesh.YG || Kx.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, xx), Hx) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== tx.i.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new rx.b);
          const xx = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, rx.j.hj[7].xR(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.xR(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.xR(rx.j.hj[7]), this._currentLOD._masterMesh = xx, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get HV() {
        return !0
      }
      getLOD(xx) {
        if (!xx) return this;
        const Hx = this.mtx.getLODLevels();
        if (Hx && 0 !== Hx.length) {
          const Hx = this.Kw();
          this._currentLOD = this.mtx.getLOD(xx, Hx.Dtx)
        } else this._currentLOD = this.mtx;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(xx) {
        return this.mtx._preActivateForIntermediateRendering(xx)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.YG)
          for (let xx = 0; xx < this._sourceMesh.YG.length; xx++) this._sourceMesh.YG[xx].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.Kw().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(xx);
        if (Jx.d.DeepCopy(this, rx, ["name", "YG", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "mtx", "HV", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Qtx", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "xSx", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Hx && (rx.parent = Hx), !Ox)
          for (let Kx = 0; Kx < this.qL().meshes.length; Kx++) {
            const xx = this.qL().meshes[Kx];
            xx.parent === this && xx.clone(xx.name, rx)
          }
        return rx.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(rx), rx
      }
      dispose(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.bHx(this), super.dispose(xx, Hx)
      }
      _serializeAsParent(xx) {
        super._serializeAsParent(xx), xx.parentId = this._sourceMesh.uniqueId, xx.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0, Hx && Hx.newSourcedMesh);
        rx && Ox && Ox(this, rx);
        for (const Kx of this.getChildTransformNodes(!0)) Kx.instantiateHierarchy(rx, Hx, Ox);
        return rx
      }
    }
    let ix = !1;

    function Xx(xx, Hx, Ox, rx, Kx) {
      for (let hx = 0; hx < Hx.length; hx++) {
        const cx = xx[Hx[hx]] ?? 0,
          Jx = Kx + Ox[hx];
        cx.toArray ? cx.toArray(rx, Jx) : cx.copyToArray ? cx.copyToArray(rx, Jx) : rx[Jx] = cx
      }
    }

    function Ix() {
      ix || (ix = !0, cx.c._instancedMeshFactory = (xx, Hx) => {
        const Ox = new ox(xx, Hx);
        if (Hx.yV) {
          Ox.yV = {};
          for (const xx in Hx.yV) Ox.yV[xx] = Hx.yV[xx]
        }
        return Ox
      }, cx.c.prototype.wV = function(xx, Hx) {
        if (!this.yV) {
          this.yV = {};
          for (const xx of this.instances) xx.yV = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.rj().getCaps().vertexArrayObject ? {} : void 0
        }), this.yV[xx] = null, this._userInstancedBuffersStorage.strides[xx] = Hx;
        const Ox = this._userInstancedBuffersStorage;
        Ox.interleavedKinds = [], Ox.interleavedOffsets = [], Ox.interleavedRowStride = 0;
        for (const rx in Ox.strides) Ox.interleavedKinds.push(rx), Ox.interleavedOffsets.push(Ox.interleavedRowStride), Ox.interleavedRowStride += Ox.strides[rx];
        Ox.interleavedData = new Float32Array(32 * Ox.interleavedRowStride);
        for (const rx in Ox.interleavedBuffers) Ox.interleavedBuffers[rx].buffer.dispose();
        Ox.interleavedBuffers = {}, Ox.vertexBuffers[xx] = null;
        for (const rx of this.instances) rx.yV[xx] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, cx.c.prototype._processInstancedBuffers = function(xx, Hx) {
        const Ox = this._userInstancedBuffersStorage,
          rx = Ox.interleavedRowStride;
        if (!rx) return;
        const Kx = xx ? xx.length : 0,
          hx = (Kx + 1) * rx;
        let cx = Ox.interleavedData;
        if (cx.length < hx) {
          let xx = cx.length;
          for (; xx < hx;) xx *= 2;
          cx = Ox.interleavedData = new Float32Array(xx)
        }
        const Jx = Ox.interleavedKinds,
          tx = Ox.interleavedOffsets;
        let Dx = 0;
        Hx && (Xx(this.yV, Jx, tx, cx, Dx), Dx += rx);
        for (let Sx = 0; Sx < Kx; Sx++) Xx(xx[Sx].yV, Jx, tx, cx, Dx), Dx += rx;
        let ox = "shared",
          ix = Ox.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (ox = this._instanceDataStorage.engine.currentRenderPassId, Ox.renderPasses || (Ox.renderPasses = {}), Ox.renderPasses[ox] || (Ox.renderPasses[ox] = {}), ix = Ox.renderPasses[ox]);
        const Ix = Ox.interleavedBuffers[ox];
        let jx = !Ix || Ix.data !== cx;
        for (let Sx = 0; !jx && Sx < Jx.length; Sx++) jx = !ix[Jx[Sx]];
        if (!jx) return void Ix.buffer.updateDirectly(cx, 0);
        Ix?.buffer.dispose();
        const Nx = new Sx.b(this.rj(), cx, !0, rx, !1, !0);
        for (let Sx = 0; Sx < Jx.length; Sx++) {
          const xx = Jx[Sx],
            Hx = Nx.createVertexBuffer(xx, tx[Sx], Ox.strides[xx]);
          Hx.hashCode += Hx.byteOffset * 2 ** 24, ix[xx] = Hx
        }
        Ox.interleavedBuffers[ox] = {
          buffer: Nx,
          data: cx
        }, this._invalidateInstanceVertexArrayObject()
      }, cx.c.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const xx in this._userInstancedBuffersStorage.vertexArrayObjects) this.rj().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[xx]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, cx.c.prototype._disposeInstanceSpecificData = function() {
        for (const Hx in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Hx].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Hx in this.yV) this._userInstancedBuffersStorage.vertexBuffers[Hx] && this._userInstancedBuffersStorage.vertexBuffers[Hx].dispose();
        const xx = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (xx) {
          for (const Hx in xx) xx[Hx].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.yV = {}
      }, (0, Dx.f)("BABYLON.InstancedMesh", ox))
    }
  },
  43156: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => kx,
      f: () => vx,
      j: () => Lx
    });
    var rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax = Ox(39463),
      fx = Ox(42853),
      Tx = Ox(42780),
      ax = Ox(41062),
      Px = Ox(42760),
      zx = Ox(43162),
      Wx = Ox(42986),
      Yx = Ox(39428),
      Fx = Ox(39555),
      ux = Ox(42989),
      dx = Ox(42912),
      Gx = Ox(43165),
      bx = Ox(43170),
      Mx = Ox(43186),
      Qx = Ox(43047),
      mx = Ox(43039),
      sx = Ox(43124),
      nx = Ox(43195),
      lx = Ox(43173),
      ex = Ox(42758),
      px = Ox(41066),
      Ex = Ox(39478),
      Rx = Ox(42595),
      Ux = Ox(42937);
    class qx {
      constructor(xx, Hx) {
        this.distanceOrScreenCoverage = xx, this.mesh = Hx
      }
    }
    class Lx {}
    class Vx {
      constructor() {
        this.batchCache = new Bx(this), this.batchCacheReplacementModeInFrozenMode = new Bx(this), this.instancesBufferSize = 2048
      }
    }
    class wx {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Bx {
      constructor(xx) {
        this.parent = xx, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Zx {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class gx {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Cx = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class kx extends Mx.e {
      static _GetDefaultSideOrientation(xx) {
        return xx || kx.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(xx) {
        this._internalMeshDataInfo._useLODScreenCoverage = xx, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(xx) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== xx && (xx && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(dx.k.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(dx.k.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = xx, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Ax.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Ax.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Ax.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Ax.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Ax.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(xx) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(xx)
      }
      get Qtx() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(xx) {
        this._internalMeshDataInfo._forcedInstanceCount = xx
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(xx) {
        this._internalMeshDataInfo._sideOrientation = xx, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === xx || !this._scene.useRightHandedSystem && 0 === xx
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(xx) {
        this.sideOrientation = xx, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(xx) {
        this._internalMeshDataInfo._overrideRenderingFillMode = xx
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(xx) {
        xx && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (xx.sideOrientation = null), this._setMaterial(xx)
      }
      get source() {
        return this._internalMeshDataInfo._source
      }
      get cloneMeshMap() {
        return this._internalMeshDataInfo.meshMap
      }
      get isUnIndexed() {
        return this._unIndexed
      }
      set isUnIndexed(xx) {
        this._unIndexed !== xx && (this._unIndexed = xx, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const xx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return xx ? xx.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const xx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return xx ? xx.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(xx) {
        this._instanceDataStorage.manualUpdate = xx
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(xx) {
        this._instanceDataStorage.previousManualUpdate = xx
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(xx) {
        this._instanceDataStorage.forceMatrixUpdates = xx
      }
      _copySource(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kx = this.qL();
        if (xx._geometry && xx._geometry.applyToMesh(this), ax.d.DeepCopy(xx, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Qtx", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "HV", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "xSx", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = xx, Kx.useClonedMeshMap && (xx._internalMeshDataInfo.meshMap || (xx._internalMeshDataInfo.meshMap = {}), xx._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = xx._originalBuilderSideOrientation, this._creationDataStorage = xx._creationDataStorage, xx._ranges) {
          const Hx = xx._ranges;
          for (const xx in Hx) Object.prototype.hasOwnProperty.call(Hx, xx) && Hx[xx] && this.createAnimationRange(xx, Hx[xx].from, Hx[xx].to)
        }
        if (xx.metadata && xx.metadata.clone ? this.metadata = xx.metadata.clone() : this.metadata = xx.metadata, this._internalMetadata = xx._internalMetadata, this.meshBlendingTag = xx.meshBlendingTag, Px.e && Px.e.HasTags(xx) && Px.e.AddTagsTo(this, Px.e.GetTags(xx, !0)), this.aY(xx.isEnabled(!1)), this.parent = xx.parent, this.setPivotMatrix(xx.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + xx.id, this.material = xx.material, !Hx) {
          const Kx = xx.getDescendants(!0);
          for (let xx = 0; xx < Kx.length; xx++) {
            const hx = Kx[xx];
            hx._isMesh ? (Cx.parent = this, Cx.doNotCloneChildren = Hx, Cx.clonePhysicsImpostor = Ox, Cx.cloneThinInstances = rx, hx.clone(this.name + "." + hx.name, Cx)) : hx.clone && hx.clone(this.name + "." + hx.name, this)
          }
        }
        if (xx.morphTargetManager && (this.morphTargetManager = xx.morphTargetManager), (0, Rx.c)(Kx.getPhysicsEngine)) {
          const Hx = Kx.getPhysicsEngine();
          if (Ox && Hx)
            if (1 === Hx.getPluginVersion()) {
              const Ox = Hx.getImpostorForPhysicsObject(xx);
              Ox && (this.physicsImpostor = Ox.clone(this))
            } else 2 === Hx.getPluginVersion() && xx.physicsBody && xx.physicsBody.clone(this)
        }
        for (let hx = 0; hx < Kx.QG.length; hx++) {
          const Hx = Kx.QG[hx];
          Hx.emitter === xx && Hx.clone(Hx.name, this)
        }
        if (this.skeleton = xx.skeleton, rx && (xx._thinInstanceDataStorage.matrixData ? (this.RHx("matrix", new Float32Array(xx._thinInstanceDataStorage.matrixData), 16, !xx._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = xx._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = xx._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = xx._thinInstanceDataStorage.matrixBufferSize, xx._userThinInstanceBuffersStorage)) {
          const Hx = xx._userThinInstanceBuffersStorage;
          for (const xx in Hx.data) this.RHx(xx, new Float32Array(Hx.data[xx]), Hx.strides[xx], !Hx.vertexBuffers?.[xx]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[xx] = Hx.sizes[xx]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(xx) {
        let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          hx = arguments.length > 4 ? arguments[4] : void 0,
          cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(xx, Ox), this._internalMeshDataInfo = new gx, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Zx, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = kx.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, Ox = this.qL(), this._instanceDataStorage = new wx, this._instanceDataStorage.engine = Ox.rj(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new Vx), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (xx, Hx, Ox) => {
          xx && Ox && (this._uniformBuffer ? this.transferToEffect(Hx) : Ox.bindOnlyWorldMatrix(Hx))
        };
        let Jx = !1;
        if (rx && void 0 === rx._addToSceneRootNodes) {
          const xx = rx;
          Hx = xx.parent ?? null, Kx = xx.source ?? null, hx = xx.doNotCloneChildren ?? !1, cx = xx.clonePhysicsImpostor ?? !0, Jx = xx.cloneThinInstances ?? !1
        } else Hx = rx;
        Kx && this._copySource(Kx, hx, cx, Jx), null !== Hx && (this.parent = Hx), this._instanceDataStorage.hardwareInstancedRendering = this.rj().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = xx => {
          xx.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Ax.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), Kx && Kx.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = 0 === this.getTotalVertices() || Hx && Hx.doNotInstantiate && (!0 === Hx.doNotInstantiate || Hx.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        rx.parent = xx || this.parent, rx.position = this.position.clone(), rx.Co = this.Co.clone(), this.rotationQuaternion ? rx.rotationQuaternion = this.rotationQuaternion.clone() : rx.rotation = this.rotation.clone(), Ox && Ox(this, rx);
        for (const Kx of this.getChildTransformNodes(!0)) "InstancedMesh" === Kx.getClassName() && "Mesh" === rx.getClassName() && Kx.mtx === this ? Kx.instantiateHierarchy(rx, {
          doNotInstantiate: Hx && Hx.doNotInstantiate || !1,
          newSourcedMesh: rx
        }, Ox) : Kx.instantiateHierarchy(rx, Hx, Ox);
        return rx
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(xx) {
        let Hx = super.toString(xx);
        if (Hx += ", n vertices: " + this.getTotalVertices(), Hx += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let Ox = 0; Ox < this.animations.length; Ox++) Hx += ", animation[0]: " + this.animations[Ox].toString(xx);
        if (xx)
          if (this._geometry) {
            const xx = this.thx(),
              Ox = this.getVerticesData(dx.k.PositionKind);
            Ox && xx && (Hx += ", flat shading: " + (Ox.length / 3 === xx.length ? "YES" : "NO"))
          } else Hx += ", flat shading: UNKNOWN";
        return Hx
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const xx of this.instances) xx._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const xx = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((Hx, Ox) => Hx.distanceOrScreenCoverage < Ox.distanceOrScreenCoverage ? xx : Hx.distanceOrScreenCoverage > Ox.distanceOrScreenCoverage ? -xx : 0))
      }
      addLODLevel(xx, Hx) {
        if (Hx && Hx._masterMesh) return px.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const Ox = new qx(xx, Hx);
        return this._internalMeshDataInfo._LODLevels.push(Ox), Hx && (Hx._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(xx) {
        const Hx = this._internalMeshDataInfo;
        for (let Ox = 0; Ox < Hx._LODLevels.length; Ox++) {
          const rx = Hx._LODLevels[Ox];
          if (rx.distanceOrScreenCoverage === xx) return rx.mesh
        }
        return null
      }
      removeLODLevel(xx) {
        const Hx = this._internalMeshDataInfo;
        for (let Ox = 0; Ox < Hx._LODLevels.length; Ox++) Hx._LODLevels[Ox].mesh === xx && (Hx._LODLevels.splice(Ox, 1), xx && (xx._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(xx, Hx) {
        const Ox = this._internalMeshDataInfo;
        if (!Ox._LODLevels || 0 === Ox._LODLevels.length) return this;
        const rx = Hx || this.Kw().Dtx,
          Kx = xx.mode === Wx.d.ORTHOGRAPHIC_CAMERA ? xx.minZ : rx.centerWorld.subtract(xx.globalPosition).length();
        let hx = Kx,
          cx = 1;
        if (Ox._useLODScreenCoverage) {
          const Hx = xx.screenArea;
          let Ox = rx.radiusWorld * xx.minZ / Kx;
          Ox = Ox * Ox * Math.PI, hx = Ox / Hx, cx = -1
        }
        if (cx * Ox._LODLevels[Ox._LODLevels.length - 1].distanceOrScreenCoverage > cx * hx) return this.onLODLevelSelection && this.onLODLevelSelection(hx, this, this), this;
        for (let Jx = 0; Jx < Ox._LODLevels.length; Jx++) {
          const xx = Ox._LODLevels[Jx];
          if (cx * xx.distanceOrScreenCoverage < cx * hx) {
            if (xx.mesh) {
              if (4 === xx.mesh.delayLoadState) return xx.mesh._checkDelayState(), this;
              if (2 === xx.mesh.delayLoadState) return this;
              xx.mesh._preActivate(), xx.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(hx, this, xx.mesh), xx.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(hx, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(xx, Hx, Ox, rx) {
        if (!this._geometry) return null;
        let Kx = rx ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[xx]?.getFloatData(this.instances.length + 1, Ox || Hx && 1 !== this._geometry.meshes.length);
        return Kx || (Kx = this._geometry.getVerticesData(xx, Hx, Ox)), Kx
      }
      copyVerticesData(xx, Hx) {
        this._geometry && this._geometry.copyVerticesData(xx, Hx)
      }
      getVertexBuffer(xx, Hx) {
        return this._geometry ? (Hx ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[xx]) ?? this._geometry.getVertexBuffer(xx) : null
      }
      isVerticesDataPresent(xx, Hx) {
        return this._geometry ? !Hx && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[xx] || this._geometry.isVerticesDataPresent(xx) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(xx)
      }
      isVertexBufferUpdatable(xx, Hx) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(xx);
        if (!Hx) {
          const Hx = this._userInstancedBuffersStorage?.vertexBuffers[xx];
          if (Hx) return Hx.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(xx)
      }
      getVerticesDataKinds(xx) {
        if (!this._geometry) {
          const xx = [];
          if (this._delayInfo)
            for (const Hx of this._delayInfo) xx.push(Hx);
          return xx
        }
        const Hx = this._geometry.getVerticesDataKinds();
        if (!xx && this._userInstancedBuffersStorage)
          for (const Ox in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Hx.indexOf(Ox) && Hx.push(Ox);
        return Hx
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      thx(xx, Hx) {
        return this._geometry ? this._geometry.thx(xx, Hx) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(xx)) return !1;
        if (!this.YG || 0 === this.YG.length) return !0;
        if (!xx) return !0;
        const Ox = this.rj(),
          rx = this.qL(),
          Kx = Hx || Ox.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const hx = this.material || rx.defaultMaterial;
        if (hx)
          if (hx._storeEffectOnSubMeshes)
            for (const Jx of this.YG) {
              const xx = Jx.Sj();
              if (xx)
                if (xx._storeEffectOnSubMeshes) {
                  if (!xx.isReadyForSubMesh(this, Jx, Kx)) return !1
                } else if (!xx.isReady(this, Kx)) return !1
            } else if (!hx.isReady(this, Kx)) return !1;
        const cx = Ox.currentRenderPassId;
        for (const Jx of this.lightSources) {
          const xx = Jx.getShadowGenerators();
          if (!xx) continue;
          const Hx = xx.values();
          for (let rx = Hx.next(); !0 !== rx.done; rx = Hx.next()) {
            const xx = rx.value;
            if (xx && (!xx.getShadowMap()?.renderList || xx.getShadowMap()?.renderList && -1 !== xx.getShadowMap()?.renderList?.indexOf(this))) {
              const Hx = xx.getShadowMap().renderPassIds ?? [Ox.currentRenderPassId];
              for (let rx = 0; rx < Hx.length; ++rx) {
                Ox.currentRenderPassId = Hx[rx];
                for (const Hx of this.YG)
                  if (!xx.isReady(Hx, Kx, Hx.Sj()?.needAlphaBlendingForMesh(this) ?? !1)) return Ox.currentRenderPassId = cx, !1
              }
              Ox.currentRenderPassId = cx
            }
          }
        }
        for (const Jx of this._internalMeshDataInfo._LODLevels)
          if (Jx.mesh && !Jx.mesh.isReady(Kx)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      Dj() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(xx) {
        this._instanceDataStorage.overridenInstanceCount = xx
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const xx = this._instanceDataStorage.engine.currentRenderPassId;
        let Hx = this._instanceDataStorage.renderPasses[xx];
        return Hx || (Hx = new Vx, this._instanceDataStorage.renderPasses[xx] = Hx), Hx
      }
      _preActivate() {
        const xx = this._internalMeshDataInfo,
          Hx = this.qL().getRenderId();
        return xx._preActivateId === Hx || (xx._preActivateId = Hx, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(xx) {
        const Hx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Hx.visibleInstances && (Hx.visibleInstances.intermediateDefaultRenderId = xx), this
      }
      _registerInstanceForRenderId(xx, Hx) {
        const Ox = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Ox.visibleInstances || (Ox.visibleInstances = {
          defaultRenderId: Hx,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), Ox.visibleInstances[Hx] || (void 0 === Ox.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete Ox.visibleInstances[Ox.previousRenderId], Ox.previousRenderId = Hx, Ox.visibleInstances[Hx] = new Array), Ox.visibleInstances[Hx].push(xx), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.tj || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Kw().isLocked) return this;
        xx = "object" === typeof Hx ? Hx : {
          applySkeleton: Hx,
          applyMorph: Ox
        };
        const rx = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(xx, null, dx.k.PositionKind), rx), this
      }
      _createGlobalSubMesh(xx) {
        const Hx = this.getTotalVertices();
        if (!Hx || !this.thx()) return null;
        if (this.YG && this.YG.length > 0) {
          const Ox = this.thx();
          if (!Ox) return null;
          const rx = Ox.length;
          let Kx = !1;
          if (xx) Kx = !0;
          else
            for (const xx of this.YG) {
              if (xx.indexStart + xx.indexCount > rx) {
                Kx = !0;
                break
              }
              if (xx.verticesStart + xx.verticesCount > Hx) {
                Kx = !0;
                break
              }
            }
          if (!Kx) return this.YG[0]
        }
        return this.releaseSubMeshes(), new Qx.e(0, 0, Hx, 0, this.getTotalIndices() || (this.isUnIndexed ? Hx : 0), this)
      }
      subdivide(xx) {
        if (xx < 1) return;
        const Hx = this.getTotalIndices();
        let Ox = Hx / xx | 0,
          rx = 0;
        for (; Ox % 3 !== 0;) Ox++;
        this.releaseSubMeshes();
        for (let Kx = 0; Kx < xx && !(rx >= Hx); Kx++) Qx.e.CreateFromIndices(0, rx, rx + Ox >= Hx ? Hx - rx : Ox, this, void 0, !1), rx += Ox;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(xx, Hx, Ox, rx);
        else {
          const rx = new Gx.d;
          rx.set(Hx, xx);
          const Kx = this.qL();
          new bx.d(bx.d.RandomId(), Kx, rx, Ox, this)
        }
        return this
      }
      removeVerticesData(xx) {
        this._geometry && this._geometry.removeVerticesData(xx)
      }
      markVerticesDataAsUpdatable(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this.getVertexBuffer(xx);
        Ox && Ox.isUpdatable() !== Hx && this.setVerticesData(xx, this.getVerticesData(xx), Hx)
      }
      setVerticesBuffer(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = bx.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(xx, Ox, Hx), this
      }
      updateVerticesData(xx, Hx, Ox, rx) {
        return this._geometry ? (rx ? (this.makeGeometryUnique(), this.updateVerticesData(xx, Hx, Ox, !1)) : this._geometry.updateVerticesData(xx, Hx, Ox), this) : this
      }
      updateMeshPositions(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this.getVerticesData(dx.k.PositionKind);
        if (!Ox) return this;
        if (xx(Ox), this.updateVerticesData(dx.k.PositionKind, Ox, !1, !1), Hx) {
          const xx = this.thx(),
            Hx = this.getVerticesData(dx.k.NormalKind);
          if (!Hx) return this;
          Gx.d.ComputeNormals(Ox, xx, Hx), this.updateVerticesData(dx.k.NormalKind, Hx, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const xx = this._geometry,
          Hx = this._geometry.copy(bx.d.RandomId());
        return xx.releaseForMesh(this, !0), Hx.applyToMesh(this), this
      }
      setIndexBuffer(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kx = this._geometry;
        Kx || (Kx = new bx.d(bx.d.RandomId(), this.qL(), void 0, void 0, this)), Kx.setIndexBuffer(xx, Hx, Ox, rx)
      }
      setIndices(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(xx, Hx, Ox, rx);
        else {
          const rx = new Gx.d;
          rx.indices = xx;
          const Kx = this.qL();
          new bx.d(bx.d.RandomId(), Kx, rx, Ox, this, Hx)
        }
        return this
      }
      updateIndices(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(xx, Hx, Ox), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(xx, Hx, Ox) {
        let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Kx = this.qL().rj();
        let hx;
        if (this._unIndexed)
          if (this._getRenderingFillMode(Ox) === mx.b.WireFrameFillMode) hx = xx._getLinesIndexBuffer(this.thx(), Kx);
          else hx = null;
        else switch (this._getRenderingFillMode(Ox)) {
          case mx.b.PointFillMode:
            hx = null;
            break;
          case mx.b.WireFrameFillMode:
            hx = xx._getLinesIndexBuffer(this.thx(), Kx);
            break;
          default:
          case mx.b.TriangleFillMode:
            hx = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Hx, hx, rx)
      }
      _bindDirect(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(xx), Ox && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const xx = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Hx in xx) this._userInstancedBuffersStorage.vertexBuffers[Hx] = xx[Hx]
          }
          this._geometry._bind(xx, Hx, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(xx, Hx);
        return this
      }
      _draw(xx, Hx, Ox) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const rx = this.qL().rj(),
          Kx = rx._currentMaterialContext,
          hx = Kx && Kx.useVertexPulling;
        return this._unIndexed && Hx !== mx.b.WireFrameFillMode || Hx == mx.b.PointFillMode ? rx.drawArraysType(Hx, xx.verticesStart, xx.verticesCount, this.forcedInstanceCount || Ox) : Hx == mx.b.WireFrameFillMode ? rx.drawElementsType(Hx, 0, xx._linesIndexCount, this.forcedInstanceCount || Ox) : hx ? rx.drawArraysType(Hx, xx.indexStart, xx.indexCount, this.forcedInstanceCount || Ox) : rx.drawElementsType(Hx, xx.indexStart, xx.indexCount, this.forcedInstanceCount || Ox), this
      }
      registerBeforeRender(xx) {
        return this.onBeforeRenderObservable.add(xx), this
      }
      unregisterBeforeRender(xx) {
        return this.onBeforeRenderObservable.removeCallback(xx), this
      }
      registerAfterRender(xx) {
        return this.onAfterRenderObservable.add(xx), this
      }
      unregisterAfterRender(xx) {
        return this.onAfterRenderObservable.removeCallback(xx), this
      }
      _getInstancesRenderList(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Hx) return Ox.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[xx] = !1, Ox.batchCacheReplacementModeInFrozenMode.renderSelf[xx] = !0, Ox.batchCacheReplacementModeInFrozenMode;
          if (Ox.previousBatch) return Ox.previousBatch
        }
        const rx = this.qL(),
          Kx = rx._isInIntermediateRendering(),
          hx = Kx ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          cx = Ox.batchCache;
        if (cx.mustReturn = !1, cx.renderSelf[xx] = Hx || !hx && this.isEnabled() && this.isVisible, cx.visibleInstances[xx] = null, Ox.visibleInstances && !Hx) {
          const Hx = Ox.visibleInstances,
            hx = rx.getRenderId(),
            Jx = Kx ? Hx.intermediateDefaultRenderId : Hx.defaultRenderId;
          cx.visibleInstances[xx] = Hx[hx], !cx.visibleInstances[xx] && Jx && (cx.visibleInstances[xx] = Hx[Jx])
        }
        return cx.hardwareInstancedRendering[xx] = !Hx && this._instanceDataStorage.hardwareInstancedRendering && null !== cx.visibleInstances[xx] && void 0 !== cx.visibleInstances[xx], Ox.previousBatch = cx, cx
      }
      _updateInstancedBuffers(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Hx.visibleInstances[xx._id],
          Jx = cx ? cx.length : 0,
          tx = Hx.parent,
          Sx = this._instanceDataStorage;
        let Dx = tx.instancesBuffer,
          ox = tx.instancesPreviousBuffer,
          ix = 0,
          Xx = 0;
        const Ix = Hx.renderSelf[xx._id],
          jx = this._scene.floatingOriginOffset,
          Nx = !Dx || Ox !== tx.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !tx.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || Sx.isFrozen && !Nx) Xx = (Ix ? 1 : 0) + Jx;
        else {
          const Hx = this.getWorldMatrix();
          if (Ix) {
            this._scene.needsPreviousWorldMatrices && (Sx.masterMeshPreviousWorldMatrix ? (Sx.masterMeshPreviousWorldMatrix.copyToArray(tx.instancesPreviousData, ix), Sx.masterMeshPreviousWorldMatrix.xR(Hx)) : (Sx.masterMeshPreviousWorldMatrix = Hx.clone(), Sx.masterMeshPreviousWorldMatrix.copyToArray(tx.instancesPreviousData, ix))), Hx.copyToArray(tx.instancesData, ix);
            const xx = Hx.Jhx();
            tx.instancesData[ix + 12] = xx[12] - jx.x, tx.instancesData[ix + 13] = xx[13] - jx.y, tx.instancesData[ix + 14] = xx[14] - jx.z, ix += 16, Xx++
          }
          if (cx) {
            if (kx.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && xx.Sj()?.needAlphaBlendingForMesh(xx.getRenderingMesh())) {
              const xx = this._scene.activeCamera.globalPosition;
              for (let Hx = 0; Hx < cx.length; Hx++) {
                const Ox = cx[Hx];
                Ox._distanceToCamera = Yx.n.Distance(Ox.Kw().Dtx.centerWorld, xx)
              }
              cx.sort(((xx, Hx) => xx._distanceToCamera > Hx._distanceToCamera ? -1 : xx._distanceToCamera < Hx._distanceToCamera ? 1 : 0))
            }
            for (let xx = 0; xx < cx.length; xx++) {
              const Hx = cx[xx],
                Ox = Hx.getWorldMatrix();
              Ox.copyToArray(tx.instancesData, ix), this._scene.needsPreviousWorldMatrices && (Hx._previousWorldMatrix ? (Hx._previousWorldMatrix.copyToArray(tx.instancesPreviousData, ix), Hx._previousWorldMatrix.xR(Ox)) : (Hx._previousWorldMatrix = Ox.clone(), Hx._previousWorldMatrix.copyToArray(tx.instancesPreviousData, ix)));
              const rx = Ox.Jhx();
              tx.instancesData[ix + 12] = rx[12] - jx.x, tx.instancesData[ix + 13] = rx[13] - jx.y, tx.instancesData[ix + 14] = rx[14] - jx.z, ix += 16, Xx++
            }
          }
        }
        if (Nx) {
          let xx;
          if (Dx && Dx.dispose(), ox && ox.dispose(), Dx = new dx.b(rx, tx.instancesData, !0, 16, !1, !0), tx.instancesBuffer = Dx, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.rj().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) xx = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Hx = this._instanceDataStorage.engine.currentRenderPassId;
            xx = this._userInstancedBuffersStorage.renderPasses[Hx], xx || (this._userInstancedBuffersStorage.renderPasses[Hx] = xx = {})
          }
          xx.world0 = Dx.createVertexBuffer("world0", 0, 4), xx.world1 = Dx.createVertexBuffer("world1", 4, 4), xx.world2 = Dx.createVertexBuffer("world2", 8, 4), xx.world3 = Dx.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (ox = new dx.b(rx, tx.instancesPreviousData, !0, 16, !1, !0), tx.instancesPreviousBuffer = ox, xx.previousWorld0 = ox.createVertexBuffer("previousWorld0", 0, 4), xx.previousWorld1 = ox.createVertexBuffer("previousWorld1", 4, 4), xx.previousWorld2 = ox.createVertexBuffer("previousWorld2", 8, 4), xx.previousWorld3 = ox.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Dx.updateDirectly(tx.instancesData, 0, Xx), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || ox.updateDirectly(tx.instancesPreviousData, 0, Xx));
        this._processInstancedBuffers(cx, Ix), hx && void 0 !== Kx && (this.qL()._activeIndices.addCount(xx.indexCount * Xx, !1), rx._currentDrawContext && (rx._currentDrawContext.useInstancing = !0), this._bind(xx, hx, Kx), this._draw(xx, Kx, Xx)), !this._scene.needsPreviousWorldMatrices || Nx || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || ox.updateDirectly(tx.instancesData, 0, Xx)
      }
      _renderWithInstances(xx, Hx, Ox, rx, Kx) {
        const hx = Ox.visibleInstances[xx._id],
          cx = hx ? hx.length : 0,
          Jx = Ox.parent,
          tx = Jx.instancesBufferSize,
          Sx = 16 * (cx + 1) * 4;
        for (; Jx.instancesBufferSize < Sx;) Jx.instancesBufferSize *= 2;
        return Jx.instancesData && tx == Jx.instancesBufferSize || (Jx.instancesData = new Float32Array(Jx.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Jx.instancesPreviousData || tx != Jx.instancesBufferSize) && (Jx.instancesPreviousData = new Float32Array(Jx.instancesBufferSize / 4)), this._updateInstancedBuffers(xx, Ox, tx, Kx, Hx, rx), Kx.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(xx, Hx, Ox, rx) {
        const Kx = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.qL()._activeIndices.addCount(xx.indexCount * Kx, !1), rx._currentDrawContext && (rx._currentDrawContext.useInstancing = !0), this._bind(xx, Ox, Hx), this._draw(xx, Hx, Kx), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Kx) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), rx.unbindInstanceAttributes()
      }
      _processInstancedBuffers(xx, Hx) {}
      _processRendering(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = this.qL(),
          Sx = tx.rj();
        if (rx = this._getRenderingFillMode(rx), hx && Hx.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Hx, rx, Ox, Sx), this;
        if (hx) this._renderWithInstances(Hx, rx, Kx, Ox, Sx);
        else {
          Sx._currentDrawContext && (Sx._currentDrawContext.useInstancing = !1);
          let Ox = 0;
          Kx.renderSelf[Hx._id] && (cx && cx(!1, xx.getWorldMatrix(), Jx), Ox++, this._draw(Hx, rx, this._instanceDataStorage.overridenInstanceCount));
          const hx = Kx.visibleInstances[Hx._id];
          if (hx) {
            const xx = hx.length;
            Ox += xx;
            for (let Ox = 0; Ox < xx; Ox++) {
              const xx = hx[Ox].getWorldMatrix();
              cx && cx(!0, xx, Jx), this._draw(Hx, rx)
            }
          }
          tx._activeIndices.addCount(Hx.indexCount * Ox, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx?.instancesBuffer && (Hx && xx.instancesBuffer.dispose(), xx.instancesBuffer = null), xx?.instancesPreviousBuffer && (Hx && xx.instancesPreviousBuffer.dispose(), xx.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Hx in this._instanceDataStorage.renderPasses) {
          const Ox = this._instanceDataStorage.renderPasses[Hx];
          this._disposeInstanceDataStorageRenderPass(Ox, xx)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, xx), this._userInstancedBuffersStorage) {
          for (const Hx in this._userInstancedBuffersStorage.vertexBuffers) {
            const Ox = this._userInstancedBuffersStorage.vertexBuffers[Hx];
            Ox && (xx && Ox.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Hx] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(xx)
      }
      _releaseRenderPassId(xx) {
        const Hx = this._instanceDataStorage.renderPasses[xx];
        if (Hx && (this._disposeInstanceDataStorageRenderPass(Hx, !0), delete this._instanceDataStorage.renderPasses[xx]), this._userInstancedBuffersStorage?.renderPasses) {
          const Hx = this._userInstancedBuffersStorage.renderPasses[xx];
          if (Hx)
            for (const xx in Hx) Hx[xx]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[xx]
        }
        const Ox = this._userInstancedBuffersStorage?.interleavedBuffers;
        Ox?.[xx] && (Ox[xx].buffer.dispose(), delete Ox[xx])
      }
      _freeze() {
        if (this.YG) {
          for (let xx = 0; xx < this.YG.length; xx++) this._getInstancesRenderList(xx);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const xx in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[xx].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const hx = this._scene.rj(),
          cx = hx.currentRenderPassId;
        if (void 0 !== xx && (hx.currentRenderPassId = xx), rx)(!Kx || Kx && rx.isInFrustum(this._scene._frustumPlanes)) && this.render(rx, !!Hx, Ox);
        else
          for (let Jx = 0; Jx < this.YG.length; Jx++) {
            const xx = this.YG[Jx];
            (!Kx || Kx && xx.isInFrustum(this._scene._frustumPlanes)) && this.render(xx, !!Hx, Ox)
          }
        return void 0 !== xx && (hx.currentRenderPassId = cx), this
      }
      directRender() {
        if (!this.YG) return this;
        for (const xx of this.YG) this.render(xx, !1);
        return this
      }
      render(xx, Hx, Ox) {
        const rx = this.qL(),
          Kx = rx.rj();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const hx = rx.activeCameras?.length ?? 0,
          cx = hx > 1 && rx.activeCamera === rx.activeCameras[0] || hx <= 1,
          Jx = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Kx.currentRenderPassId;
        if (cx && this._checkOcclusionQuery(Jx) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const tx = this._getInstancesRenderList(xx._id, !!Ox);
        if (tx.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let Sx = 0,
          Dx = null;
        this.ignoreCameraMaxZ && rx.activeCamera && !rx._isInIntermediateRendering() && (Sx = rx.activeCamera.maxZ, Dx = rx.activeCamera, rx.activeCamera.maxZ = 0, rx.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const ox = xx.getRenderingMesh(),
          ix = tx.hardwareInstancedRendering[xx._id] || ox.hasThinInstances || !!this._userInstancedBuffersStorage && !xx.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          Xx = this._instanceDataStorage,
          Ix = xx.Sj();
        if (!Ix) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this;
        if (Xx.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Ix) {
          if (Ix._storeEffectOnSubMeshes && !xx._drawWrapper?._wasPreviouslyReady || !Ix._storeEffectOnSubMeshes && !Ix._getDrawWrapper()._wasPreviouslyReady) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this
        } else {
          if (Ix._storeEffectOnSubMeshes) {
            if (!Ix.isReadyForSubMesh(this, xx, ix)) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this
          } else if (!Ix.isReady(this, ix)) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Ix
        }
        if (Hx) {
          const xx = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === xx.alphaModes.length) Kx.setAlphaMode(xx.alphaMode);
          else
            for (let Hx = 0; Hx < xx.alphaModes.length; Hx++) {
              const Ox = xx.alphaModes[Hx];
              Kx.setAlphaMode(void 0 !== Ox ? Ox : 2, !1, Hx)
            }
        }
        let jx;
        jx = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? xx._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Nx = jx?.effect ?? null;
        for (let Wx = 0, Yx = rx._beforeRenderingMeshStage; Wx < Yx.length; Wx++) {
          Yx[Wx].action(this, xx, tx, Nx)
        }
        if (!jx || !Nx) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this;
        const Ax = Ox || this;
        let fx;
        if (!Xx.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const xx = Ax._getWorldMatrixDeterminant();
          fx = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), xx < 0 && (fx = fx === mx.b.ClockWiseSideOrientation ? mx.b.CounterClockWiseSideOrientation : mx.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = fx
        }
        const Tx = this._internalMeshDataInfo._effectiveMaterial._preBind(jx, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Kx.setDepthWrite(!0);
        const ax = this._internalMeshDataInfo._effectiveMaterial,
          Px = ax.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ix || this._bind(xx, Nx, Px, !1);
        const zx = Ax.getWorldMatrix();
        ax._storeEffectOnSubMeshes ? ax.bindForSubMesh(zx, this, xx) : ax.bind(zx, this);
        try {
          sx.c._BindAttachmentsForEffect(Kx, Nx) && (!ax.backFaceCulling && ax.separateCullingPass && (Kx.setState(!0, ax.zOffset, !1, !Tx, ax.cullBackFaces, ax.stencil, ax.zOffsetUnits), this._processRendering(this, xx, Nx, Px, tx, ix, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Kx.setState(!0, ax.zOffset, !1, Tx, ax.cullBackFaces, ax.stencil, ax.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(xx)), this._processRendering(this, xx, Nx, Px, tx, ix, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          sx.c._RestoreAttachments(Kx)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Wx = 0, Yx = rx._afterRenderingMeshStage; Wx < Yx.length; Wx++) {
          Yx[Wx].action(this, xx, tx, Nx)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), 2 !== rx.performancePriority || Xx.isFrozen || this._freeze(), this
      }
      _renderRunFollower(xx, Hx) {
        const Ox = this._scene,
          rx = Ox._engine;
        if (rx.isWebGPU || xx._mesh !== this || 0 !== this.instances.length || this.render !== kx.prototype.render) return !1;
        const Kx = xx.Sj();
        if (!Kx || Kx !== Ox._cachedMaterial || void 0 === Kx._canBindRunFollower) return !1;
        const hx = xx._drawWrapper,
          cx = hx?.effect;
        if (!cx || cx !== Ox._cachedEffect || this.visibility !== Ox._cachedVisibility || hx._forceRebindOnNextCall) return !1;
        const Jx = this.hasThinInstances;
        if (!Jx && this._userInstancedBuffersStorage) return !1;
        if (!hx._wasPreviouslyReady || hx._wasPreviouslyUsingInstances !== Jx) return !1;
        const tx = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || Ox._isInIntermediateRendering() || 0 !== Ox._beforeRenderingMeshStage.length || 0 !== Ox._afterRenderingMeshStage.length || tx._onBeforeRenderObservable?.hasObservers() || tx._onBeforeBindObservable?.hasObservers() || tx._onAfterRenderObservable?.hasObservers()) return !1;
        const Sx = this.occlusionType;
        if (void 0 !== Sx && Sx !== Mx.e.OCCLUSION_TYPE_NONE || !Kx._canBindRunFollower(Ox, rx, this, xx, cx)) return !1;
        const Dx = this._internalAbstractMeshDataInfo,
          ox = Dx._isActiveIntermediate;
        ox ? Dx._isActiveIntermediate = !1 : Dx._isActive = !1;
        const ix = Ox.activeCameras?.length ?? 0;
        (ix > 1 && Ox.activeCamera === Ox.activeCameras[0] || ix <= 1) && this._checkOcclusionQuery(!1);
        const Xx = this._getInstancesRenderList(xx._id);
        if (Xx.mustReturn) return !0;
        if (!Jx && !Xx.renderSelf[xx._id]) return ox ? Dx._isActiveIntermediate = !0 : Dx._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (tx._effectiveMaterial = Kx, Hx)
          if (1 === Kx.alphaModes.length) rx.setAlphaMode(Kx.alphaMode);
          else
            for (let jx = 0; jx < Kx.alphaModes.length; jx++) {
              const xx = Kx.alphaModes[jx];
              rx.setAlphaMode(void 0 !== xx ? xx : 2, !1, jx)
            }
        if (Kx.backFaceCulling || null !== Kx.sideOrientation || Kx._twoSidedLighting) {
          const xx = this._getWorldMatrixDeterminant();
          let Hx = Kx._getEffectiveOrientation(this);
          xx < 0 && (Hx = Hx === mx.b.ClockWiseSideOrientation ? mx.b.CounterClockWiseSideOrientation : mx.b.ClockWiseSideOrientation), tx._effectiveSideOrientation = Hx
        }
        Kx._preBind(hx, tx._effectiveSideOrientation), Kx.forceDepthWrite && rx.setDepthWrite(!0);
        const Ix = Kx.fillMode;
        return Jx || this._bind(xx, cx, Ix, !1), Kx._bindRunFollower(this.getWorldMatrix(), this, xx, cx), this._processRendering(this, xx, cx, Ix, Xx, Jx, this._onBeforeDraw, Kx), Kx.unbind(), 2 === Ox.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(dx.k.MatricesWeightsKind) && (this.isVerticesDataPresent(dx.k.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const xx = this.getVerticesData(dx.k.MatricesWeightsKind),
          Hx = xx.length;
        for (let Ox = 0; Ox < Hx; Ox += 4) {
          const Hx = xx[Ox] + xx[Ox + 1] + xx[Ox + 2] + xx[Ox + 3];
          if (0 === Hx) xx[Ox] = 1;
          else {
            const rx = 1 / Hx;
            xx[Ox] *= rx, xx[Ox + 1] *= rx, xx[Ox + 2] *= rx, xx[Ox + 3] *= rx
          }
        }
        this.setVerticesData(dx.k.MatricesWeightsKind, xx)
      }
      _normalizeSkinWeightsAndExtra() {
        const xx = this.getVerticesData(dx.k.MatricesWeightsExtraKind),
          Hx = this.getVerticesData(dx.k.MatricesWeightsKind),
          Ox = Hx.length;
        for (let rx = 0; rx < Ox; rx += 4) {
          let Ox = Hx[rx] + Hx[rx + 1] + Hx[rx + 2] + Hx[rx + 3];
          if (Ox += xx[rx] + xx[rx + 1] + xx[rx + 2] + xx[rx + 3], 0 === Ox) Hx[rx] = 1;
          else {
            const Kx = 1 / Ox;
            Hx[rx] *= Kx, Hx[rx + 1] *= Kx, Hx[rx + 2] *= Kx, Hx[rx + 3] *= Kx, xx[rx] *= Kx, xx[rx + 1] *= Kx, xx[rx + 2] *= Kx, xx[rx + 3] *= Kx
          }
        }
        this.setVerticesData(dx.k.MatricesWeightsKind, Hx), this.setVerticesData(dx.k.MatricesWeightsKind, xx)
      }
      validateSkinning() {
        const xx = this.getVerticesData(dx.k.MatricesWeightsExtraKind),
          Hx = this.getVerticesData(dx.k.MatricesWeightsKind);
        if (null === Hx || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          bo: "not skinned"
        };
        const Ox = Hx.length;
        let rx = 0,
          Kx = 0,
          hx = 0,
          cx = 0;
        const Jx = null === xx ? 4 : 8,
          tx = [];
        for (let Xx = 0; Xx <= Jx; Xx++) tx[Xx] = 0;
        for (let Xx = 0; Xx < Ox; Xx += 4) {
          let Ox = Hx[Xx],
            Sx = Ox,
            Dx = 0 === Sx ? 0 : 1;
          for (let Kx = 1; Kx < Jx; Kx++) {
            const hx = Kx < 4 ? Hx[Xx + Kx] : xx[Xx + Kx - 4];
            hx > Ox && rx++, 0 !== hx && Dx++, Sx += hx, Ox = hx
          }
          if (tx[Dx]++, Dx > hx && (hx = Dx), 0 === Sx) Kx++;
          else {
            const Ox = 1 / Sx;
            let rx = 0;
            for (let Kx = 0; Kx < Jx; Kx++) rx += Kx < 4 ? Math.abs(Hx[Xx + Kx] - Hx[Xx + Kx] * Ox) : Math.abs(xx[Xx + Kx - 4] - xx[Xx + Kx - 4] * Ox);
            rx > .001 && cx++
          }
        }
        const Sx = this.skeleton.bones.length,
          Dx = this.getVerticesData(dx.k.MatricesIndicesKind),
          ox = this.getVerticesData(dx.k.MatricesIndicesExtraKind);
        let ix = 0;
        for (let Xx = 0; Xx < Ox; Xx += 4)
          for (let xx = 0; xx < Jx; xx++) {
            const Hx = xx < 4 ? Dx[Xx + xx] : ox[Xx + xx - 4];
            (Hx >= Sx || Hx < 0) && ix++
          }
        return {
          skinned: !0,
          valid: 0 === Kx && 0 === cx && 0 === ix,
          bo: "Number of Weights = " + Ox / 4 + "\nMaximum influences = " + hx + "\nMissing Weights = " + Kx + "\nNot Sorted = " + rx + "\nNot Normalized = " + cx + "\nWeightCounts = [" + tx + "]\nNumber of bones = " + Sx + "\nBad Bone Indices = " + ix
        }
      }
      _checkDelayState() {
        const xx = this.qL();
        return this._geometry ? this._geometry.load(xx) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(xx)), this
      }
      _queueLoad(xx) {
        xx.addPendingData(this);
        const Hx = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const Ox = await xx._loadDelayedFileAsync(this.delayLoadingFile, Hx, !0);
            Ox instanceof ArrayBuffer ? this._delayLoadingFunction(Ox, this) : this._delayLoadingFunction(JSON.parse(Ox), this);
            for (const xx of this.instances) xx.refreshBoundingInfo(), xx._syncSubMeshes();
            this.delayLoadState = 1, xx.removePendingData(this)
          } catch (Ox) {
            xx.removePendingData(this), xx.pM || px.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Ox}`)
          }
        })(), this
      }
      isInFrustum(xx) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(xx) && (this._checkDelayState(), !0))
      }
      setMaterialById(xx) {
        const Hx = this.qL().materials;
        let Ox;
        for (Ox = Hx.length - 1; Ox > -1; Ox--)
          if (Hx[Ox].id === xx) return this.material = Hx[Ox], this;
        const rx = this.qL().multiMaterials;
        for (Ox = rx.length - 1; Ox > -1; Ox--)
          if (rx[Ox].id === xx) return this.material = rx[Ox], this;
        return this
      }
      getAnimatables() {
        const xx = [];
        return this.material && xx.push(this.material), this.skeleton && xx.push(this.skeleton), xx
      }
      bakeTransformIntoVertices(xx) {
        if (!this.isVerticesDataPresent(dx.k.PositionKind)) return this;
        const Hx = this.YG.splice(0);
        this._resetPointsArrayCache();
        let Ox = this.getVerticesData(dx.k.PositionKind);
        const rx = Yx.n.Zero();
        let Kx;
        for (Kx = 0; Kx < Ox.length; Kx += 3) Yx.n.TransformCoordinatesFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).toArray(Ox, Kx);
        if (this.setVerticesData(dx.k.PositionKind, Ox, this.getVertexBuffer(dx.k.PositionKind).isUpdatable()), this.isVerticesDataPresent(dx.k.NormalKind)) {
          for (Ox = this.getVerticesData(dx.k.NormalKind), Kx = 0; Kx < Ox.length; Kx += 3) Yx.n.TransformNormalFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).normalize().toArray(Ox, Kx);
          this.setVerticesData(dx.k.NormalKind, Ox, this.getVertexBuffer(dx.k.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(dx.k.TangentKind)) {
          for (Ox = this.getVerticesData(dx.k.TangentKind), Kx = 0; Kx < Ox.length; Kx += 4) Yx.n.TransformNormalFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).normalize().toArray(Ox, Kx);
          this.setVerticesData(dx.k.TangentKind, Ox, this.getVertexBuffer(dx.k.TangentKind).isUpdatable())
        }
        return xx.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.YG = Hx, this
      }
      bakeCurrentTransformIntoVertices() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(xx), this
      }
      get _positions() {
        return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
      }
      _resetPointsArrayCache() {
        return this._geometry && this._geometry._resetPointsArrayCache(), this
      }
      _generatePointsArray() {
        return !!this._geometry && this._geometry._generatePointsArray()
      }
      clone() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Hx && void 0 === Hx._addToSceneRootNodes) {
          const Ox = Hx;
          return Cx.source = this, Cx.doNotCloneChildren = Ox.doNotCloneChildren, Cx.clonePhysicsImpostor = Ox.clonePhysicsImpostor, Cx.cloneThinInstances = Ox.cloneThinInstances, new kx(xx, this.qL(), Cx)
        }
        return new kx(xx, this.qL(), Hx, this, Ox, rx)
      }
      dispose(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const Ox = this._internalMeshDataInfo;
        if (Ox._onBeforeDrawObservable && Ox._onBeforeDrawObservable.clear(), Ox._onBeforeBindObservable && Ox._onBeforeBindObservable.clear(), Ox._onBeforeRenderObservable && Ox._onBeforeRenderObservable.clear(), Ox._onAfterRenderObservable && Ox._onAfterRenderObservable.clear(), Ox._onBetweenPassObservable && Ox._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (Ox.meshMap)
            for (const xx in Ox.meshMap) {
              const Hx = Ox.meshMap[xx];
              Hx && (Hx._internalMeshDataInfo._source = null, Ox.meshMap[xx] = void 0)
            }
          Ox._source && Ox._source._internalMeshDataInfo.meshMap && (Ox._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const xx = this.qL().meshes;
          for (const Hx of xx) {
            const xx = Hx;
            xx._internalMeshDataInfo && xx._internalMeshDataInfo._source && xx._internalMeshDataInfo._source === this && (xx._internalMeshDataInfo._source = null)
          }
        }
        Ox._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(xx, Hx)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(xx, Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Jx = arguments.length > 7 ? arguments[7] : void 0;
        const tx = this.qL();
        return (0, Tx.p)(xx, (xx => {
          const Jx = xx.width,
            tx = xx.height,
            Sx = this.rj().createCanvas(Jx, tx).getContext("2d");
          Sx.drawImage(xx, 0, 0);
          const Dx = Sx.getImageData(0, 0, Jx, tx).data;
          this.applyDisplacementMapFromBuffer(Dx, Jx, tx, Hx, Ox, Kx, hx, cx), rx && rx(this)
        }), Jx || (() => {}), tx.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(dx.k.PositionKind) || !this.isVerticesDataPresent(dx.k.NormalKind) || !this.isVerticesDataPresent(dx.k.UVKind)) return px.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const tx = this.getVerticesData(dx.k.PositionKind, !0, !0),
          Sx = this.getVerticesData(dx.k.NormalKind),
          Dx = this.getVerticesData(dx.k.UVKind);
        let ox = Yx.n.Zero();
        const ix = Yx.n.Zero(),
          Xx = Yx.m.Zero();
        hx = hx || Yx.m.Zero(), cx = cx || new Yx.m(1, 1);
        for (let Ix = 0; Ix < tx.length; Ix += 3) {
          Yx.n.FromArrayToRef(tx, Ix, ox), Yx.n.FromArrayToRef(Sx, Ix, ix), Yx.m.FromArrayToRef(Dx, Ix / 3 * 2, Xx);
          const Jx = 4 * ((Math.abs(Xx.x * cx.x + hx.x % 1) * (Hx - 1) % Hx | 0) + (Math.abs(Xx.y * cx.y + hx.y % 1) * (Ox - 1) % Ox | 0) * Hx),
            jx = .3 * (xx[Jx] / 255) + .59 * (xx[Jx + 1] / 255) + .11 * (xx[Jx + 2] / 255);
          ix.normalize(), ix.scaleInPlace(rx + (Kx - rx) * jx), ox = ox.add(ix), ox.toArray(tx, Ix)
        }
        return Gx.d.ComputeNormals(tx, this.thx(), Sx), Jx ? (this.setVerticesData(dx.k.PositionKind, tx), this.setVerticesData(dx.k.NormalKind, Sx), this.setVerticesData(dx.k.UVKind, Dx)) : (this.updateVerticesData(dx.k.PositionKind, tx), this.updateVerticesData(dx.k.NormalKind, Sx)), this
      }
      _getFlattenedNormals(xx, Hx) {
        const Ox = new Float32Array(3 * xx.length);
        let rx = 0;
        const Kx = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let hx = 0; hx < xx.length; hx += 3) {
          const cx = Yx.n.FromArray(Hx, 3 * xx[hx]),
            Jx = Yx.n.FromArray(Hx, 3 * xx[hx + 1]),
            tx = Yx.n.FromArray(Hx, 3 * xx[hx + 2]),
            Sx = cx.subtract(Jx),
            Dx = tx.subtract(Jx),
            ox = Yx.n.Normalize(Yx.n.Cross(Sx, Dx));
          Kx && ox.scaleInPlace(-1);
          for (let xx = 0; xx < 3; xx++) Ox[rx++] = ox.x, Ox[rx++] = ox.y, Ox[rx++] = ox.z
        }
        return Ox
      }
      _convertToUnIndexedMesh() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = this.getVerticesDataKinds().filter((xx => !this.getVertexBuffer(xx)?.getIsInstanced())),
          Ox = this.thx(!1, !0),
          rx = {},
          Kx = (xx, Hx) => {
            const rx = new Float32Array(Ox.length * Hx);
            let Kx = 0;
            for (let hx = 0; hx < Ox.length; hx++)
              for (let cx = 0; cx < Hx; cx++) rx[Kx++] = xx[Ox[hx] * Hx + cx];
            return rx
          },
          hx = this.Kw(),
          cx = this.geometry ? this.YG.slice(0) : [];
        for (const Jx of Hx) rx[Jx] = this.getVerticesData(Jx);
        for (const Jx of Hx) {
          const Hx = this.getVertexBuffer(Jx),
            hx = Hx.getSize();
          if (xx && Jx === dx.k.NormalKind) {
            const xx = this._getFlattenedNormals(Ox, rx[dx.k.PositionKind]);
            this.setVerticesData(dx.k.NormalKind, xx, Hx.isUpdatable(), hx)
          } else this.setVerticesData(Jx, Kx(rx[Jx], hx), Hx.isUpdatable(), hx)
        }
        if (this.morphTargetManager) {
          for (let Hx = 0; Hx < this.morphTargetManager.numTargets; Hx++) {
            const rx = this.morphTargetManager.getTarget(Hx),
              hx = rx.getPositions();
            rx.Btx(Kx(hx, 3));
            const cx = rx.getNormals();
            cx && rx.setNormals(xx ? this._getFlattenedNormals(Ox, hx) : Kx(cx, 3));
            const Jx = rx.getTangents();
            Jx && rx.setTangents(Kx(Jx, 3));
            const tx = rx.getUVs();
            tx && rx.setUVs(Kx(tx, 2));
            const Sx = rx.getColors();
            Sx && rx.setColors(Kx(Sx, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Jx = 0; Jx < Ox.length; Jx++) Ox[Jx] = Jx;
        this.setIndices(Ox), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Jx of cx) {
          const xx = Jx.Kw();
          Qx.e.AddToMesh(Jx.materialIndex, Jx.indexStart, Jx.indexCount, Jx.indexStart, Jx.indexCount, this).setBoundingInfo(xx)
        }
        return this.setBoundingInfo(hx), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = Gx.d.ExtractFromMesh(this);
        let Ox;
        if (xx && this.isVerticesDataPresent(dx.k.NormalKind) && Hx.normals) {
          for (Ox = 0; Ox < Hx.normals.length; Ox++) Hx.normals[Ox] *= -1;
          this.setVerticesData(dx.k.NormalKind, Hx.normals, this.isVertexBufferUpdatable(dx.k.NormalKind))
        }
        if (Hx.indices) {
          let xx;
          for (Ox = 0; Ox < Hx.indices.length; Ox += 3) xx = Hx.indices[Ox + 1], Hx.indices[Ox + 1] = Hx.indices[Ox + 2], Hx.indices[Ox + 2] = xx;
          this.setIndices(Hx.indices, null, this.isVertexBufferUpdatable(dx.k.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Hx = Gx.d.ExtractFromMesh(this),
          Ox = Hx.indices && !Array.isArray(Hx.indices) && Array.from ? Array.from(Hx.indices) : Hx.indices,
          rx = Hx.positions && !Array.isArray(Hx.positions) && Array.from ? Array.from(Hx.positions) : Hx.positions,
          Kx = Hx.uvs && !Array.isArray(Hx.uvs) && Array.from ? Array.from(Hx.uvs) : Hx.uvs,
          hx = Hx.normals && !Array.isArray(Hx.normals) && Array.from ? Array.from(Hx.normals) : Hx.normals;
        if (Ox && rx) {
          Hx.indices = Ox, Hx.positions = rx, Kx && (Hx.uvs = Kx), hx && (Hx.normals = hx);
          const cx = xx + 1,
            Jx = [];
          for (let xx = 0; xx < cx + 1; xx++) Jx[xx] = [];
          let tx, Sx;
          const Dx = new Yx.n(0, 0, 0),
            ox = new Yx.n(0, 0, 0),
            ix = new Yx.m(0, 0),
            Xx = [],
            Ix = [],
            jx = [];
          let Nx, Ax, fx, Tx = rx.length;
          Kx && (Ax = Kx.length), hx && (fx = hx.length);
          for (let xx = 0; xx < Ox.length; xx += 3) {
            Ix[0] = Ox[xx], Ix[1] = Ox[xx + 1], Ix[2] = Ox[xx + 2];
            for (let xx = 0; xx < 3; xx++)
              if (tx = Ix[xx], Sx = Ix[(xx + 1) % 3], void 0 === jx[tx] && void 0 === jx[Sx] ? (jx[tx] = [], jx[Sx] = []) : (void 0 === jx[tx] && (jx[tx] = []), void 0 === jx[Sx] && (jx[Sx] = [])), void 0 === jx[tx][Sx] && void 0 === jx[Sx][tx]) {
                jx[tx][Sx] = [], Dx.x = (rx[3 * Sx] - rx[3 * tx]) / cx, Dx.y = (rx[3 * Sx + 1] - rx[3 * tx + 1]) / cx, Dx.z = (rx[3 * Sx + 2] - rx[3 * tx + 2]) / cx, hx && (ox.x = (hx[3 * Sx] - hx[3 * tx]) / cx, ox.y = (hx[3 * Sx + 1] - hx[3 * tx + 1]) / cx, ox.z = (hx[3 * Sx + 2] - hx[3 * tx + 2]) / cx), Kx && (ix.x = (Kx[2 * Sx] - Kx[2 * tx]) / cx, ix.y = (Kx[2 * Sx + 1] - Kx[2 * tx + 1]) / cx), jx[tx][Sx].push(tx);
                for (let xx = 1; xx < cx; xx++) jx[tx][Sx].push(rx.length / 3), rx[Tx++] = rx[3 * tx] + xx * Dx.x, rx[Tx++] = rx[3 * tx + 1] + xx * Dx.y, rx[Tx++] = rx[3 * tx + 2] + xx * Dx.z, hx && (hx[fx++] = hx[3 * tx] + xx * ox.x, hx[fx++] = hx[3 * tx + 1] + xx * ox.y, hx[fx++] = hx[3 * tx + 2] + xx * ox.z), Kx && (Kx[Ax++] = Kx[2 * tx] + xx * ix.x, Kx[Ax++] = Kx[2 * tx + 1] + xx * ix.y);
                jx[tx][Sx].push(Sx), jx[Sx][tx] = [], Nx = jx[tx][Sx].length;
                for (let xx = 0; xx < Nx; xx++) jx[Sx][tx][xx] = jx[tx][Sx][Nx - 1 - xx]
              } Jx[0][0] = Ox[xx], Jx[1][0] = jx[Ox[xx]][Ox[xx + 1]][1], Jx[1][1] = jx[Ox[xx]][Ox[xx + 2]][1];
            for (let Hx = 2; Hx < cx; Hx++) {
              Jx[Hx][0] = jx[Ox[xx]][Ox[xx + 1]][Hx], Jx[Hx][Hx] = jx[Ox[xx]][Ox[xx + 2]][Hx], Dx.x = (rx[3 * Jx[Hx][Hx]] - rx[3 * Jx[Hx][0]]) / Hx, Dx.y = (rx[3 * Jx[Hx][Hx] + 1] - rx[3 * Jx[Hx][0] + 1]) / Hx, Dx.z = (rx[3 * Jx[Hx][Hx] + 2] - rx[3 * Jx[Hx][0] + 2]) / Hx, hx && (ox.x = (hx[3 * Jx[Hx][Hx]] - hx[3 * Jx[Hx][0]]) / Hx, ox.y = (hx[3 * Jx[Hx][Hx] + 1] - hx[3 * Jx[Hx][0] + 1]) / Hx, ox.z = (hx[3 * Jx[Hx][Hx] + 2] - hx[3 * Jx[Hx][0] + 2]) / Hx), Kx && (ix.x = (Kx[2 * Jx[Hx][Hx]] - Kx[2 * Jx[Hx][0]]) / Hx, ix.y = (Kx[2 * Jx[Hx][Hx] + 1] - Kx[2 * Jx[Hx][0] + 1]) / Hx);
              for (let xx = 1; xx < Hx; xx++) Jx[Hx][xx] = rx.length / 3, rx[Tx++] = rx[3 * Jx[Hx][0]] + xx * Dx.x, rx[Tx++] = rx[3 * Jx[Hx][0] + 1] + xx * Dx.y, rx[Tx++] = rx[3 * Jx[Hx][0] + 2] + xx * Dx.z, hx && (hx[fx++] = hx[3 * Jx[Hx][0]] + xx * ox.x, hx[fx++] = hx[3 * Jx[Hx][0] + 1] + xx * ox.y, hx[fx++] = hx[3 * Jx[Hx][0] + 2] + xx * ox.z), Kx && (Kx[Ax++] = Kx[2 * Jx[Hx][0]] + xx * ix.x, Kx[Ax++] = Kx[2 * Jx[Hx][0] + 1] + xx * ix.y)
            }
            Jx[cx] = jx[Ox[xx + 1]][Ox[xx + 2]], Xx.push(Jx[0][0], Jx[1][0], Jx[1][1]);
            for (let xx = 1; xx < cx; xx++) {
              let Hx;
              for (Hx = 0; Hx < xx; Hx++) Xx.push(Jx[xx][Hx], Jx[xx + 1][Hx], Jx[xx + 1][Hx + 1]), Xx.push(Jx[xx][Hx], Jx[xx + 1][Hx + 1], Jx[xx][Hx + 1]);
              Xx.push(Jx[xx][Hx], Jx[xx + 1][Hx], Jx[xx + 1][Hx + 1])
            }
          }
          Hx.indices = Xx, Hx.applyToMesh(this, this.isVertexBufferUpdatable(dx.k.PositionKind))
        } else px.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const xx = Gx.d.ExtractFromMesh(this),
          Hx = xx.uvs,
          Ox = xx.indices,
          rx = xx.positions,
          Kx = xx.colors,
          hx = xx.matricesIndices,
          cx = xx.matricesWeights,
          Jx = xx.matricesIndicesExtra,
          tx = xx.matricesWeightsExtra;
        if (void 0 === Ox || void 0 === rx || null === Ox || null === rx) px.d.Warn("VertexData contains empty entries");
        else {
          const Sx = [],
            Dx = [],
            ox = [],
            ix = [],
            Xx = [],
            Ix = [],
            jx = [],
            Nx = [];
          let Ax, fx = 0;
          const Tx = {};
          let ax, Px;
          for (let xx = 0; xx < Ox.length; xx += 3) {
            Px = [Ox[xx], Ox[xx + 1], Ox[xx + 2]], Ax = [];
            for (let xx = 0; xx < 3; xx++) {
              Ax[xx] = "";
              for (let Hx = 0; Hx < 3; Hx++) Math.abs(rx[3 * Px[xx] + Hx]) < 1e-8 && (rx[3 * Px[xx] + Hx] = 0), Ax[xx] += rx[3 * Px[xx] + Hx] + "|"
            }
            if (Ax[0] != Ax[1] && Ax[0] != Ax[2] && Ax[1] != Ax[2])
              for (let xx = 0; xx < 3; xx++) {
                if (ax = Tx[Ax[xx]], void 0 === ax) {
                  Tx[Ax[xx]] = fx, ax = fx++;
                  for (let Hx = 0; Hx < 3; Hx++) Sx.push(rx[3 * Px[xx] + Hx]);
                  if (null !== Kx && void 0 !== Kx)
                    for (let Hx = 0; Hx < 4; Hx++) ix.push(Kx[4 * Px[xx] + Hx]);
                  if (null !== Hx && void 0 !== Hx)
                    for (let Ox = 0; Ox < 2; Ox++) ox.push(Hx[2 * Px[xx] + Ox]);
                  if (null !== hx && void 0 !== hx)
                    for (let Hx = 0; Hx < 4; Hx++) Xx.push(hx[4 * Px[xx] + Hx]);
                  if (null !== cx && void 0 !== cx)
                    for (let Hx = 0; Hx < 4; Hx++) Ix.push(cx[4 * Px[xx] + Hx]);
                  if (null !== Jx && void 0 !== Jx)
                    for (let Hx = 0; Hx < 4; Hx++) jx.push(Jx[4 * Px[xx] + Hx]);
                  if (null !== tx && void 0 !== tx)
                    for (let Hx = 0; Hx < 4; Hx++) Nx.push(tx[4 * Px[xx] + Hx])
                }
                Dx.push(ax)
              }
          }
          const zx = [];
          Gx.d.ComputeNormals(Sx, Dx, zx), xx.positions = Sx, xx.indices = Dx, xx.normals = zx, null !== Hx && void 0 !== Hx && (xx.uvs = ox), null !== Kx && void 0 !== Kx && (xx.colors = ix), null !== hx && void 0 !== hx && (xx.matricesIndices = Xx), null !== cx && void 0 !== cx && (xx.matricesWeights = Ix), null !== Jx && void 0 !== Jx && (xx.matricesIndicesExtra = jx), null !== cx && void 0 !== cx && (xx.matricesWeightsExtra = Nx), xx.applyToMesh(this, this.isVertexBufferUpdatable(dx.k.PositionKind))
        }
      }
      static _instancedMeshFactory(xx, Hx) {
        throw (0, Rx.k)("InstancedMesh")
      }
      static _PhysicsImpostorParser(xx, Hx, Ox) {
        throw (0, Rx.k)("PhysicsImpostor")
      }
      createInstance(xx) {
        const Hx = kx._instancedMeshFactory(xx, this);
        return Hx.parent = this.parent, Hx
      }
      synchronizeInstances() {
        for (let xx = 0; xx < this.instances.length; xx++) {
          this.instances[xx]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(xx) {
        const Hx = this.thx(),
          Ox = this.getVerticesData(dx.k.PositionKind);
        if (!Ox || !Hx) return this;
        const rx = [];
        for (let hx = 0; hx < Ox.length; hx += 3) rx.push(Yx.n.FromArray(Ox, hx));
        const Kx = [];
        return fx.d.SyncAsyncForLoop(rx.length, 40, (xx => {
          const Hx = rx.length - 1 - xx,
            Ox = rx[Hx];
          for (let hx = 0; hx < Hx; ++hx) {
            const xx = rx[hx];
            if (Ox.equals(xx)) {
              Kx[Hx] = hx;
              break
            }
          }
        }), (() => {
          for (let xx = 0; xx < Hx.length; ++xx) Hx[xx] = Kx[Hx[xx]] || Hx[xx];
          const Ox = this.YG.slice(0);
          this.setIndices(Hx), this.YG = Ox, xx && xx(this)
        })), this
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        xx.name = this.name, xx.id = this.id, xx.uniqueId = this.uniqueId, xx.type = this.getClassName(), Px.e && Px.e.HasTags(this) && (xx.tags = Px.e.GetTags(this)), xx.position = this.position.Jhx(), this.rotationQuaternion ? xx.rotationQuaternion = this.rotationQuaternion.Jhx() : this.rotation && (xx.rotation = this.rotation.Jhx()), xx.Co = this.Co.Jhx(), this._postMultiplyPivotMatrix ? xx.pivotMatrix = this.getPivotMatrix().Jhx() : xx.localMatrix = this.getPivotMatrix().Jhx(), xx.isEnabled = this.isEnabled(!1), xx.isVisible = this.isVisible, xx.infiniteDistance = this.infiniteDistance, xx.pickable = this.XN, xx.receiveShadows = this.receiveShadows, xx.billboardMode = this.billboardMode, xx.visibility = this.visibility, xx.Kj = this.Kj, xx.checkCollisions = this.checkCollisions, xx.ellipsoid = this.ellipsoid.Jhx(), xx.ellipsoidOffset = this.ellipsoidOffset.Jhx(), xx.tj = this.tj, xx.isBlocker = this.isBlocker, xx.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (xx.hV = !0), this.parent && this.parent._serializeAsParent(xx), xx.isUnIndexed = this.isUnIndexed;
        const Hx = this._geometry;
        if (Hx && this.YG) {
          xx.geometryUniqueId = Hx.uniqueId, xx.geometryId = Hx.id, xx.YG = [];
          for (let Hx = 0; Hx < this.YG.length; Hx++) {
            const Ox = this.YG[Hx];
            xx.YG.push({
              materialIndex: Ox.materialIndex,
              verticesStart: Ox.verticesStart,
              verticesCount: Ox.verticesCount,
              indexStart: Ox.indexStart,
              indexCount: Ox.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (xx.materialUniqueId = this.material.uniqueId, xx.materialId = this.material.id) : (this.material = null, xx.materialUniqueId = this._scene.defaultMaterial.uniqueId, xx.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (xx.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (xx.skeletonId = this.skeleton.id, xx.skeletonUniqueId = this.skeleton.uniqueId, xx.numBoneInfluencers = this.numBoneInfluencers), this.qL()._getComponent(Ux.b.NAME_PHYSICSENGINE)) {
          const Hx = this.getPhysicsImpostor?.();
          Hx && (xx.physicsMass = Hx.getParam("Rc"), xx.physicsFriction = Hx.getParam("friction"), xx.physicsRestitution = Hx.getParam("Rc"), xx.physicsImpostor = Hx.type)
        }
        this.metadata && (xx.metadata = this.metadata), 0 !== this.meshBlendingTag && (xx.meshBlendingTag = this.meshBlendingTag), xx.instances = [];
        for (let Ox = 0; Ox < this.instances.length; Ox++) {
          const Hx = this.instances[Ox];
          if (Hx.doNotSerialize) continue;
          const rx = {
            name: Hx.name,
            id: Hx.id,
            isEnabled: Hx.isEnabled(!1),
            isVisible: Hx.isVisible,
            XN: Hx.XN,
            checkCollisions: Hx.checkCollisions,
            position: Hx.position.Jhx(),
            Co: Hx.Co.Jhx()
          };
          if (Hx.parent && Hx.parent._serializeAsParent(rx), Hx.rotationQuaternion ? rx.rotationQuaternion = Hx.rotationQuaternion.Jhx() : Hx.rotation && (rx.rotation = Hx.rotation.Jhx()), this.qL()._getComponent(Ux.b.NAME_PHYSICSENGINE)) {
            const xx = Hx.getPhysicsImpostor?.();
            xx && (rx.physicsMass = xx.getParam("Rc"), rx.physicsFriction = xx.getParam("friction"), rx.physicsRestitution = xx.getParam("Rc"), rx.physicsImpostor = xx.type)
          }
          Hx.metadata && (rx.metadata = Hx.metadata), Hx.actionManager && (rx.actions = Hx.actionManager.serialize(Hx.name)), xx.instances.push(rx), ex.c.AppendSerializedAnimations(Hx, rx), rx.bN = Hx.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (xx.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.Grx
          }, this._userThinInstanceBuffersStorage)) {
          const Hx = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const xx in this._userThinInstanceBuffersStorage.data) Hx.data[xx] = Array.from(this._userThinInstanceBuffersStorage.data[xx]), Hx.sizes[xx] = this._userThinInstanceBuffersStorage.sizes[xx], Hx.strides[xx] = this._userThinInstanceBuffersStorage.strides[xx];
          xx.thinInstances.userThinInstance = Hx
        }
        return ex.c.AppendSerializedAnimations(this, xx), xx.bN = this.serializeAnimationRanges(), xx.layerMask = this.layerMask, xx.alphaIndex = this.alphaIndex, xx.hasVertexAlpha = this.hasVertexAlpha, xx.overlayAlpha = this.overlayAlpha, xx.overlayColor = this.overlayColor.Jhx(), xx.renderOverlay = this.renderOverlay, xx.applyFog = this.applyFog, this.actionManager && (xx.actions = this.actionManager.serialize(this.name)), xx
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const xx = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (xx && xx.vertexCount) {
          if (xx.vertexCount !== this.getTotalVertices()) return px.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (xx.isUsingTextureForTargets) return;
          for (let Hx = 0; Hx < xx.numInfluencers; Hx++) {
            const Ox = xx.getActiveTarget(Hx),
              rx = Ox.getPositions();
            if (!rx) return void px.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(dx.k.PositionKind + Hx, rx, !1, 3);
            const Kx = Ox.getNormals();
            Kx && this.geometry.setVerticesData(dx.k.NormalKind + Hx, Kx, !1, 3);
            const hx = Ox.getTangents();
            hx && this.geometry.setVerticesData(dx.k.TangentKind + Hx, hx, !1, 3);
            const cx = Ox.getUVs();
            cx && this.geometry.setVerticesData(dx.k.UVKind + "_" + Hx, cx, !1, 2);
            const Jx = Ox.getUV2s();
            Jx && this.geometry.setVerticesData(dx.k.UV2Kind + "_" + Hx, Jx, !1, 2);
            const tx = Ox.getColors();
            tx && this.geometry.setVerticesData(dx.k.ColorKind + Hx, tx, !1, 4)
          }
        } else {
          let xx = 0;
          for (; this.geometry.isVerticesDataPresent(dx.k.PositionKind + xx);) this.geometry.removeVerticesData(dx.k.PositionKind + xx), this.geometry.isVerticesDataPresent(dx.k.NormalKind + xx) && this.geometry.removeVerticesData(dx.k.NormalKind + xx), this.geometry.isVerticesDataPresent(dx.k.TangentKind + xx) && this.geometry.removeVerticesData(dx.k.TangentKind + xx), this.geometry.isVerticesDataPresent(dx.k.UVKind + "_" + xx) && this.geometry.removeVerticesData(dx.k.UVKind + "_" + xx), this.geometry.isVerticesDataPresent(dx.k.UV2Kind + "_" + xx) && this.geometry.removeVerticesData(dx.k.UV2Kind + "_" + xx), this.geometry.isVerticesDataPresent(dx.k.ColorKind + xx) && this.geometry.removeVerticesData(dx.k.ColorKind + xx), xx++
        }
      }
      static Parse(xx, Hx, Ox) {
        let rx, Kx = !1;
        if (xx.type && "LinesMesh" === xx.type ? rx = kx._LinesMeshParser(xx, Hx) : xx.type && "GroundMesh" === xx.type ? rx = kx._GroundMeshParser(xx, Hx) : xx.type && "GoldbergMesh" === xx.type ? rx = kx._GoldbergMeshParser(xx, Hx) : xx.type && "GreasedLineMesh" === xx.type ? rx = kx._GreasedLineMeshParser(xx, Hx) : xx.type && "TrailMesh" === xx.type ? rx = kx._TrailMeshParser(xx, Hx) : xx.type && "GaussianSplattingMesh" === xx.type ? (rx = xx._isCompound ? kx._GaussianSplattingCompoundMeshParser(xx, Hx) : kx._GaussianSplattingMeshParser(xx, Hx), Kx = !0) : xx.type && "GaussianSplattingPartProxyMesh" === xx.type ? (rx = kx._GaussianSplattingPartProxyMeshParser(xx, Hx), Kx = !0) : rx = new kx(xx.name, Hx), rx.id = xx.id, rx._waitingParsedUniqueId = xx.uniqueId, Px.e && Px.e.AddTagsTo(rx, xx.tags), rx.position = Yx.n.FromArray(xx.position), void 0 !== xx.metadata && (rx.metadata = xx.metadata), void 0 !== xx.meshBlendingTag && (rx.meshBlendingTag = xx.meshBlendingTag), xx.rotationQuaternion ? rx.rotationQuaternion = Yx.f.FromArray(xx.rotationQuaternion) : xx.rotation && (rx.rotation = Yx.n.FromArray(xx.rotation)), rx.Co = Yx.n.FromArray(xx.Co), xx.localMatrix ? rx.setPreTransformMatrix(Yx.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && rx.setPivotMatrix(Yx.b.FromArray(xx.pivotMatrix)), rx.aY(xx.isEnabled), rx.isVisible = xx.isVisible, rx.infiniteDistance = xx.infiniteDistance, rx.Kj = !!xx.Kj, rx.showBoundingBox = xx.showBoundingBox, rx.showSubMeshesBoundingBox = xx.showSubMeshesBoundingBox, void 0 !== xx.applyFog && (rx.applyFog = xx.applyFog), void 0 !== xx.pickable && (rx.XN = xx.pickable), void 0 !== xx.alphaIndex && (rx.alphaIndex = xx.alphaIndex), rx.receiveShadows = xx.receiveShadows, void 0 !== xx.billboardMode && (rx.billboardMode = xx.billboardMode), void 0 !== xx.visibility && (rx.visibility = xx.visibility), rx.checkCollisions = xx.checkCollisions, rx.tj = !!xx.tj, xx.ellipsoid && (rx.ellipsoid = Yx.n.FromArray(xx.ellipsoid)), xx.ellipsoidOffset && (rx.ellipsoidOffset = Yx.n.FromArray(xx.ellipsoidOffset)), null != xx.overrideMaterialSideOrientation && (rx.sideOrientation = xx.overrideMaterialSideOrientation), void 0 !== xx.sideOrientation && (rx.sideOrientation = xx.sideOrientation), void 0 !== xx.isBlocker && (rx.isBlocker = xx.isBlocker), rx._shouldGenerateFlatShading = xx.useFlatShading, xx.hV && (rx._waitingData.hV = xx.hV), void 0 !== xx.parentId && (rx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (rx._waitingParentInstanceIndex = xx.parentInstanceIndex), void 0 !== xx.actions && (rx._waitingData.actions = xx.actions), void 0 !== xx.overlayAlpha && (rx.overlayAlpha = xx.overlayAlpha), void 0 !== xx.overlayColor && (rx.overlayColor = Fx.e.FromArray(xx.overlayColor)), void 0 !== xx.renderOverlay && (rx.renderOverlay = xx.renderOverlay), rx.isUnIndexed = !!xx.isUnIndexed, rx.hasVertexAlpha = xx.hasVertexAlpha, xx.delayLoadingFile ? (rx.delayLoadState = 4, rx.delayLoadingFile = Ox + xx.delayLoadingFile, rx.buildBoundingInfo(Yx.n.FromArray(xx.boundingBoxMinimum), Yx.n.FromArray(xx.boundingBoxMaximum)), xx._binaryInfo && (rx._binaryInfo = xx._binaryInfo), rx._delayInfo = [], xx.hasUVs && rx._delayInfo.push(dx.k.UVKind), xx.hasUVs2 && rx._delayInfo.push(dx.k.UV2Kind), xx.hasUVs3 && rx._delayInfo.push(dx.k.UV3Kind), xx.hasUVs4 && rx._delayInfo.push(dx.k.UV4Kind), xx.hasUVs5 && rx._delayInfo.push(dx.k.UV5Kind), xx.hasUVs6 && rx._delayInfo.push(dx.k.UV6Kind), xx.hasColors && rx._delayInfo.push(dx.k.ColorKind), xx.hasMatricesIndices && rx._delayInfo.push(dx.k.MatricesIndicesKind), xx.hasMatricesWeights && rx._delayInfo.push(dx.k.MatricesWeightsKind), rx._delayLoadingFunction = bx.d._ImportGeometry, lx.e.ForceFullSceneLoadingForIncremental && rx._checkDelayState()) : Kx || bx.d._ImportGeometry(xx, rx), xx.materialUniqueId ? rx._waitingMaterialId = xx.materialUniqueId : xx.materialId && (rx._waitingMaterialId = xx.materialId), xx.morphTargetManagerId > -1 && (rx._waitingMorphTargetManagerId = xx.morphTargetManagerId), void 0 !== xx.skeletonId && null !== xx.skeletonId && (rx.skeleton = Hx.getLastSkeletonById(xx.skeletonId), rx._waitingSkeletonId = xx.skeletonId, xx.numBoneInfluencers && (rx.numBoneInfluencers = xx.numBoneInfluencers)), void 0 !== xx.skeletonUniqueId && null !== xx.skeletonUniqueId && (rx._waitingSkeletonUniqueId = xx.skeletonUniqueId), xx.animations) {
          for (let Hx = 0; Hx < xx.animations.length; Hx++) {
            const Ox = xx.animations[Hx],
              Kx = (0, Ex.d)("BABYLON.Animation");
            Kx && rx.animations.push(Kx.Parse(Ox))
          }
          ux.c.ParseAnimationRanges(rx, xx, Hx)
        }
        if (xx.autoAnimate && Hx.beginAnimation(rx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), xx.layerMask && !isNaN(xx.layerMask) ? rx.layerMask = Math.abs(parseInt(xx.layerMask)) : rx.layerMask = 268435455, xx.physicsImpostor && (rx.physicsImpostor = kx._PhysicsImpostorParser(Hx, rx, xx)), xx.lodMeshIds && (rx._waitingData.lods = {
            ids: xx.lodMeshIds,
            distances: xx.lodDistances ? xx.lodDistances : null,
            coverages: xx.lodCoverages ? xx.lodCoverages : null
          }), xx.instances)
          for (let hx = 0; hx < xx.instances.length; hx++) {
            const Ox = xx.instances[hx],
              Kx = rx.createInstance(Ox.name);
            if (Ox.id && (Kx.id = Ox.id), Px.e && (Ox.tags ? Px.e.AddTagsTo(Kx, Ox.tags) : Px.e.AddTagsTo(Kx, xx.tags)), Kx.position = Yx.n.FromArray(Ox.position), void 0 !== Ox.metadata && (Kx.metadata = Ox.metadata), void 0 !== Ox.parentId && (Kx._waitingParentId = Ox.parentId), void 0 !== Ox.parentInstanceIndex && (Kx._waitingParentInstanceIndex = Ox.parentInstanceIndex), void 0 !== Ox.isEnabled && null !== Ox.isEnabled && Kx.aY(Ox.isEnabled), void 0 !== Ox.isVisible && null !== Ox.isVisible && (Kx.isVisible = Ox.isVisible), void 0 !== Ox.XN && null !== Ox.XN && (Kx.XN = Ox.XN), Ox.rotationQuaternion ? Kx.rotationQuaternion = Yx.f.FromArray(Ox.rotationQuaternion) : Ox.rotation && (Kx.rotation = Yx.n.FromArray(Ox.rotation)), Kx.Co = Yx.n.FromArray(Ox.Co), void 0 != Ox.checkCollisions && null != Ox.checkCollisions && (Kx.checkCollisions = Ox.checkCollisions), void 0 != Ox.pickable && null != Ox.pickable && (Kx.XN = Ox.pickable), void 0 != Ox.showBoundingBox && null != Ox.showBoundingBox && (Kx.showBoundingBox = Ox.showBoundingBox), void 0 != Ox.showSubMeshesBoundingBox && null != Ox.showSubMeshesBoundingBox && (Kx.showSubMeshesBoundingBox = Ox.showSubMeshesBoundingBox), void 0 != Ox.alphaIndex && null != Ox.showSubMeshesBoundingBox && (Kx.alphaIndex = Ox.alphaIndex), Ox.physicsImpostor && (Kx.physicsImpostor = kx._PhysicsImpostorParser(Hx, Kx, Ox)), void 0 !== Ox.actions && (Kx._waitingData.actions = Ox.actions), Ox.animations) {
              for (let xx = 0; xx < Ox.animations.length; xx++) {
                const Hx = Ox.animations[xx],
                  rx = (0, Ex.d)("BABYLON.Animation");
                rx && Kx.animations.push(rx.Parse(Hx))
              }
              ux.c.ParseAnimationRanges(Kx, Ox, Hx), Ox.autoAnimate && Hx.beginAnimation(Kx, Ox.autoAnimateFrom, Ox.autoAnimateTo, Ox.autoAnimateLoop, Ox.autoAnimateSpeed || 1)
            }
          }
        if (xx.thinInstances) {
          const Hx = xx.thinInstances;
          if (rx.Grx = !!Hx.enablePicking, Hx.matrixData ? (rx.RHx("matrix", new Float32Array(Hx.matrixData), 16, !1), rx._thinInstanceDataStorage.matrixBufferSize = Hx.matrixBufferSize, rx._thinInstanceDataStorage.instancesCount = Hx.instancesCount) : rx._thinInstanceDataStorage.matrixBufferSize = Hx.matrixBufferSize, xx.thinInstances.userThinInstance) {
            const Hx = xx.thinInstances.userThinInstance;
            for (const xx in Hx.data) rx.RHx(xx, new Float32Array(Hx.data[xx]), Hx.strides[xx], !1), rx._userThinInstanceBuffersStorage.sizes[xx] = Hx.sizes[xx]
          }
        }
        return rx
      }
      setPositionsForCPUSkinning() {
        const xx = this._internalMeshDataInfo;
        if (!xx._sourcePositions) {
          const Hx = this.getVerticesData(dx.k.PositionKind);
          if (!Hx) return xx._sourcePositions;
          xx._sourcePositions = new Float32Array(Hx), this.isVertexBufferUpdatable(dx.k.PositionKind) || this.setVerticesData(dx.k.PositionKind, Hx, !0)
        }
        return xx._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const xx = this._internalMeshDataInfo;
        if (!xx._sourceNormals) {
          const Hx = this.getVerticesData(dx.k.NormalKind);
          if (!Hx) return xx._sourceNormals;
          xx._sourceNormals = new Float32Array(Hx), this.isVertexBufferUpdatable(dx.k.NormalKind) || this.setVerticesData(dx.k.NormalKind, Hx, !0)
        }
        return xx._sourceNormals
      }
      applySkeleton(xx) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.qL().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.qL().getFrameId(), !this.isVerticesDataPresent(dx.k.PositionKind)) return this;
        if (!this.isVerticesDataPresent(dx.k.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(dx.k.MatricesWeightsKind)) return this;
        const Hx = this.isVerticesDataPresent(dx.k.NormalKind),
          Ox = this._internalMeshDataInfo;
        if (!Ox._sourcePositions) {
          const xx = this.YG.slice();
          this.setPositionsForCPUSkinning(), this.YG = xx
        }
        Hx && !Ox._sourceNormals && this.setNormalsForCPUSkinning();
        let rx = this.getVerticesData(dx.k.PositionKind);
        if (!rx) return this;
        rx instanceof Float32Array || (rx = new Float32Array(rx));
        let Kx = this.getVerticesData(dx.k.NormalKind);
        if (Hx) {
          if (!Kx) return this;
          Kx instanceof Float32Array || (Kx = new Float32Array(Kx))
        }
        const hx = this.getVerticesData(dx.k.MatricesIndicesKind),
          cx = this.getVerticesData(dx.k.MatricesWeightsKind);
        if (!cx || !hx) return this;
        const Jx = this.numBoneInfluencers > 4,
          tx = Jx ? this.getVerticesData(dx.k.MatricesIndicesExtraKind) : null,
          Sx = Jx ? this.getVerticesData(dx.k.MatricesWeightsExtraKind) : null,
          Dx = xx.getTransformMatrices(this),
          ox = Yx.n.Zero(),
          ix = new Yx.b,
          Xx = new Yx.b;
        let Ix, jx = 0;
        for (let Nx = 0; Nx < rx.length; Nx += 3, jx += 4) {
          let xx;
          for (Ix = 0; Ix < 4; Ix++) xx = cx[jx + Ix], xx > 0 && (Yx.b.FromFloat32ArrayToRefScaled(Dx, Math.floor(16 * hx[jx + Ix]), xx, Xx), ix.addToSelf(Xx));
          if (Jx)
            for (Ix = 0; Ix < 4; Ix++) xx = Sx[jx + Ix], xx > 0 && (Yx.b.FromFloat32ArrayToRefScaled(Dx, Math.floor(16 * tx[jx + Ix]), xx, Xx), ix.addToSelf(Xx));
          Yx.n.TransformCoordinatesFromFloatsToRef(Ox._sourcePositions[Nx], Ox._sourcePositions[Nx + 1], Ox._sourcePositions[Nx + 2], ix, ox), ox.toArray(rx, Nx), Hx && (Yx.n.TransformNormalFromFloatsToRef(Ox._sourceNormals[Nx], Ox._sourceNormals[Nx + 1], Ox._sourceNormals[Nx + 2], ix, ox), ox.toArray(Kx, Nx)), ix.reset()
        }
        return this.updateVerticesData(dx.k.PositionKind, rx), Hx && this.updateVerticesData(dx.k.NormalKind, Kx), this
      }
      static MinMax(xx) {
        let Hx = null,
          Ox = null;
        for (const rx of xx) {
          const xx = rx.Kw().boundingBox;
          Hx && Ox ? (Hx.minimizeInPlace(xx.minimumWorld), Ox.maximizeInPlace(xx.maximumWorld)) : (Hx = xx.minimumWorld.clone(), Ox = xx.maximumWorld.clone())
        }
        return Hx && Ox ? {
          min: Hx,
          max: Ox
        } : {
          min: Yx.n.Zero(),
          max: Yx.n.Zero()
        }
      }
      static Center(xx) {
        const Hx = xx instanceof Array ? kx.MinMax(xx) : xx;
        return Yx.n.Center(Hx.min, Hx.max)
      }
      static MergeMeshes(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        return (0, zx.j)(kx._MergeMeshesCoroutine(xx, Hx, Ox, rx, Kx, hx, !1))
      }
      static async MergeMeshesAsync(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, zx.f)(kx._MergeMeshesCoroutine(xx, Hx, Ox, rx, Kx, hx, !0), (0, zx.b)())
      }
      static * _MergeMeshesCoroutine(xx) {
        let Hx, Ox = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          rx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          hx = arguments.length > 4 ? arguments[4] : void 0,
          cx = arguments.length > 5 ? arguments[5] : void 0,
          Jx = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (xx = xx.filter(Boolean)).length) return null;
        if (!rx) {
          let Ox = 0;
          for (Hx = 0; Hx < xx.length; Hx++)
            if (Ox += xx[Hx].getTotalVertices(), Ox >= 65536) return px.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const tx = xx[0];
        cx && (hx = !1, xx.sort(((xx, Hx) => (xx.material?.uniqueId ?? -1) - (Hx.material?.uniqueId ?? -1))));
        const Sx = new Array,
          Dx = new Array,
          ox = new Array,
          ix = xx[0].sideOrientation;
        for (Hx = 0; Hx < xx.length; Hx++) {
          const Ox = xx[Hx];
          if (Ox.HV) return px.d.Warn("Cannot merge instance meshes."), null;
          if (ix !== Ox.sideOrientation) return px.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (hx || cx) {
            const xx = ox.reduce(((xx, Hx) => Math.max(xx, Hx.start + Hx.count)), 0);
            if (cx)
              if (Ox.material) {
                const Hx = Ox.material;
                if (Hx instanceof nx.c) {
                  for (let xx = 0; xx < Hx.qHx.length; xx++) Sx.indexOf(Hx.qHx[xx]) < 0 && Sx.push(Hx.qHx[xx]);
                  for (let rx = 0; rx < Ox.YG.length; rx++) Dx.push(Sx.indexOf(Hx.qHx[Ox.YG[rx].materialIndex])), ox.push({
                    start: xx + Ox.YG[rx].indexStart,
                    count: Ox.YG[rx].indexCount
                  })
                } else {
                  Sx.indexOf(Hx) < 0 && Sx.push(Hx);
                  for (let rx = 0; rx < Ox.YG.length; rx++) Dx.push(Sx.indexOf(Hx)), ox.push({
                    start: xx + Ox.YG[rx].indexStart,
                    count: Ox.YG[rx].indexCount
                  })
                }
              } else
                for (let Hx = 0; Hx < Ox.YG.length; Hx++) Dx.push(0), ox.push({
                  start: xx + Ox.YG[Hx].indexStart,
                  count: Ox.YG[Hx].indexCount
                });
            else ox.push({
              start: xx,
              count: Ox.getTotalIndices()
            })
          }
        }
        if (cx && ox.length > 1) {
          let xx = 0;
          for (let Hx = 1; Hx < ox.length; Hx++) {
            const Ox = ox[xx],
              rx = ox[Hx];
            Dx[Hx] === Dx[xx] && Ox.start + Ox.count === rx.start ? Ox.count += rx.count : (xx++, ox[xx] = rx, Dx[xx] = Dx[Hx])
          }
          ox.length = xx + 1, Dx.length = xx + 1
        }
        const Xx = xx => {
            const Hx = xx.computeWorldMatrix(!0);
            return {
              vertexData: Gx.d.ExtractFromMesh(xx, !1, !1),
              transform: Hx
            }
          },
          {
            vertexData: Ix,
            transform: jx
          } = Xx(xx[0]);
        Jx && (yield);
        const Nx = new Array(xx.length - 1);
        for (let zx = 1; zx < xx.length; zx++) Nx[zx - 1] = Xx(xx[zx]), Jx && (yield);
        const Ax = Ix._mergeCoroutine(jx, Nx, rx, Jx, !Ox);
        let fx = Ax.next();
        for (; !fx.done;) Jx && (yield), fx = Ax.next();
        const Tx = fx.value;
        Kx || (Kx = new kx(tx.name + "_merged", tx.qL()));
        const ax = Tx._applyToCoroutine(Kx, void 0, Jx);
        let Px = ax.next();
        for (; !Px.done;) Jx && (yield), Px = ax.next();
        if (Kx.checkCollisions = tx.checkCollisions, Kx.sideOrientation = tx.sideOrientation, Ox)
          for (Hx = 0; Hx < xx.length; Hx++) xx[Hx].dispose();
        if (hx || cx) {
          for (Kx.releaseSubMeshes(), Hx = 0; Hx < ox.length;) Qx.e.CreateFromIndices(0, ox[Hx].start, ox[Hx].count, Kx, void 0, !1), Hx++;
          for (const xx of Kx.YG) xx.refreshBoundingInfo();
          Kx.computeWorldMatrix(!0)
        }
        if (cx) {
          const xx = new nx.c(tx.name + "_merged", tx.qL());
          xx.qHx = Sx;
          for (let Hx = 0; Hx < Kx.YG.length; Hx++) Kx.YG[Hx].materialIndex = Dx[Hx];
          Kx.material = xx
        } else Kx.material = tx.material;
        return Kx
      }
      dHx(xx) {
        xx._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(xx)
      }
      bHx(xx) {
        const Hx = xx._indexInSourceMeshInstanceArray;
        if (-1 != Hx) {
          if (Hx !== this.instances.length - 1) {
            const xx = this.instances[this.instances.length - 1];
            this.instances[Hx] = xx, xx._indexInSourceMeshInstanceArray = Hx
          }
          xx._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === mx.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(xx) {
        const Hx = this.qL();
        return Hx.forcePointsCloud ? mx.b.PointFillMode : Hx.forceWireframe ? mx.b.WireFrameFillMode : this.overrideRenderingFillMode ?? xx
      }
      setMaterialByID(xx) {
        return this.setMaterialById(xx)
      }
      static CreateRibbon(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(xx, Hx, Ox, rx, Kx, hx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(xx, Hx, Ox, rx, Kx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(xx, Hx, Ox, rx, Kx, hx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(xx, Hx, Ox, rx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(xx, Hx, Ox, rx, Kx, hx, cx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(xx, Hx, Ox, rx, Kx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(xx, Hx, Ox, rx, Kx, hx, cx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(xx, Hx, Ox, rx, Kx, hx, cx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(xx, Hx, Ox, rx, Kx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(xx, Hx, Ox, rx, Kx, hx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(xx, Hx, Ox) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(xx, Hx, Ox) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(xx, Hx, Ox, rx, Kx, hx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(xx, Hx, Ox) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(xx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    kx.FRONTSIDE = Gx.d.FRONTSIDE, kx.BACKSIDE = Gx.d.BACKSIDE, kx.DOUBLESIDE = Gx.d.DOUBLESIDE, kx.DEFAULTSIDE = Gx.d.DEFAULTSIDE, kx.NO_CAP = 0, kx.CAP_START = 1, kx.CAP_END = 2, kx.CAP_ALL = 3, kx.NO_FLIP = 0, kx.FLIP_TILE = 1, kx.ROTATE_TILE = 2, kx.FLIP_ROW = 3, kx.ROTATE_ROW = 4, kx.FLIP_N_ROTATE_TILE = 5, kx.FLIP_N_ROTATE_ROW = 6, kx.CENTER = 0, kx.LEFT = 1, kx.RIGHT = 2, kx.TOP = 3, kx.BOTTOM = 4, kx.INSTANCEDMESH_SORT_TRANSPARENT = !1, kx._GroundMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GroundMesh")
    }, kx._GoldbergMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GoldbergMesh")
    }, kx._LinesMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("LinesMesh")
    }, kx._GreasedLineMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GreasedLineMesh")
    }, kx._GreasedLineRibbonMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GreasedLineRibbonMesh")
    }, kx._TrailMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("TrailMesh")
    }, kx._GaussianSplattingMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GaussianSplattingMesh")
    }, kx._GaussianSplattingPartProxyMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GaussianSplattingPartProxyMesh")
    }, kx._GaussianSplattingCompoundMeshParser = (xx, Hx) => {
      throw (0, Rx.k)("GaussianSplattingCompoundMesh")
    };
    let yx = !1;

    function vx() {
      yx || (yx = !0, (0, Ex.f)("BABYLON.Mesh", kx))
    }(rx = kx.prototype).wV ?? (rx.wV = (0, Rx.j)("Mesh", "wV")), (Kx = kx.prototype).simplify ?? (Kx.simplify = (0, Rx.j)("Mesh", "simplify")), (hx = kx.prototype).thinInstanceAdd ?? (hx.thinInstanceAdd = (0, Rx.j)("Mesh", "thinInstanceAdd")), (cx = kx.prototype).thinInstanceAddSelf ?? (cx.thinInstanceAddSelf = (0, Rx.j)("Mesh", "thinInstanceAddSelf")), (Jx = kx.prototype).thinInstanceRegisterAttribute ?? (Jx.thinInstanceRegisterAttribute = (0, Rx.j)("Mesh", "thinInstanceRegisterAttribute")), (tx = kx.prototype).thinInstanceSetMatrixAt ?? (tx.thinInstanceSetMatrixAt = (0, Rx.j)("Mesh", "thinInstanceSetMatrixAt")), (Sx = kx.prototype).thinInstanceSetAttributeAt ?? (Sx.thinInstanceSetAttributeAt = (0, Rx.j)("Mesh", "thinInstanceSetAttributeAt")), (Dx = kx.prototype).RHx ?? (Dx.RHx = (0, Rx.j)("Mesh", "RHx")), (ox = kx.prototype).thinInstanceGetWorldMatrices ?? (ox.thinInstanceGetWorldMatrices = (0, Rx.j)("Mesh", "thinInstanceGetWorldMatrices")), (ix = kx.prototype).nHx ?? (ix.nHx = (0, Rx.j)("Mesh", "nHx")), (Xx = kx.prototype).thinInstancePartialBufferUpdate ?? (Xx.thinInstancePartialBufferUpdate = (0, Rx.j)("Mesh", "thinInstancePartialBufferUpdate")), (Ix = kx.prototype).thinInstanceRefreshBoundingInfo ?? (Ix.thinInstanceRefreshBoundingInfo = (0, Rx.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (jx = kx.prototype).getEmittedParticleSystems ?? (jx.getEmittedParticleSystems = (0, Rx.j)("Mesh", "getEmittedParticleSystems")), (Nx = kx.prototype).getHierarchyEmittedParticleSystems ?? (Nx.getHierarchyEmittedParticleSystems = (0, Rx.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(kx.prototype, "edgesShareWithInstances") || Object.defineProperty(kx.prototype, "edgesShareWithInstances", (0, Rx.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(kx.prototype, "Grx") || Object.defineProperty(kx.prototype, "Grx", (0, Rx.f)("Mesh", "Grx")), Object.getOwnPropertyDescriptor(kx.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(kx.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Rx.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(kx.prototype, "WHx") || Object.defineProperty(kx.prototype, "WHx", (0, Rx.f)("Mesh", "WHx"))
  },
  43165: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix
    });
    var rx = Ox(42735),
      Kx = Ox(39428),
      hx = Ox(42912),
      cx = Ox(42595),
      Jx = Ox(39555),
      tx = Ox(41066),
      Sx = Ox(42738),
      Dx = Ox(43162),
      ox = Ox(42795),
      ix = Ox(43047);
    class Xx {}
    let Ix = (() => {
      var xx;
      let Hx, Ox, Ix, jx, Nx = [];
      return xx = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Dx.c)(this._applyToCoroutine.bind(this)), this.uniqueId = xx._UniqueIdGenerator, xx._UniqueIdGenerator++
        }
        set(xx, Hx) {
          switch (xx.length || tx.d.Warn(`Setting vertex data kind '${Hx}' with an empty array`), Hx) {
            case hx.k.PositionKind:
              this.positions = xx;
              break;
            case hx.k.NormalKind:
              this.normals = xx;
              break;
            case hx.k.TangentKind:
              this.tangents = xx;
              break;
            case hx.k.UVKind:
              this.uvs = xx;
              break;
            case hx.k.UV2Kind:
              this.uvs2 = xx;
              break;
            case hx.k.UV3Kind:
              this.uvs3 = xx;
              break;
            case hx.k.UV4Kind:
              this.uvs4 = xx;
              break;
            case hx.k.UV5Kind:
              this.uvs5 = xx;
              break;
            case hx.k.UV6Kind:
              this.uvs6 = xx;
              break;
            case hx.k.ColorKind:
              this.colors = xx;
              break;
            case hx.k.MatricesIndicesKind:
              this.matricesIndices = xx;
              break;
            case hx.k.MatricesWeightsKind:
              this.matricesWeights = xx;
              break;
            case hx.k.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = xx;
              break;
            case hx.k.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = xx
          }
        }
        applyToMesh(xx, Hx) {
          return this._applyTo(xx, Hx, !1), this
        }
        applyToGeometry(xx, Hx) {
          return this._applyTo(xx, Hx, !1), this
        }
        updateMesh(xx) {
          return this._update(xx), this
        }
        updateGeometry(xx) {
          return this._update(xx), this
        }* _applyToCoroutine(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (xx.setVerticesData(hx.k.PositionKind, this.positions, Hx), Ox && (yield)), this.normals && (xx.setVerticesData(hx.k.NormalKind, this.normals, Hx), Ox && (yield)), this.tangents && (xx.setVerticesData(hx.k.TangentKind, this.tangents, Hx), Ox && (yield)), this.uvs && (xx.setVerticesData(hx.k.UVKind, this.uvs, Hx), Ox && (yield)), this.uvs2 && (xx.setVerticesData(hx.k.UV2Kind, this.uvs2, Hx), Ox && (yield)), this.uvs3 && (xx.setVerticesData(hx.k.UV3Kind, this.uvs3, Hx), Ox && (yield)), this.uvs4 && (xx.setVerticesData(hx.k.UV4Kind, this.uvs4, Hx), Ox && (yield)), this.uvs5 && (xx.setVerticesData(hx.k.UV5Kind, this.uvs5, Hx), Ox && (yield)), this.uvs6 && (xx.setVerticesData(hx.k.UV6Kind, this.uvs6, Hx), Ox && (yield)), this.colors) {
            const rx = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            xx.setVerticesData(hx.k.ColorKind, this.colors, Hx, rx), this.hasVertexAlpha && void 0 !== xx.hasVertexAlpha && (xx.hasVertexAlpha = !0), Ox && (yield)
          }
          if (this.matricesIndices && (xx.setVerticesData(hx.k.MatricesIndicesKind, this.matricesIndices, Hx), Ox && (yield)), this.matricesWeights && (xx.setVerticesData(hx.k.MatricesWeightsKind, this.matricesWeights, Hx), Ox && (yield)), this.matricesIndicesExtra && (xx.setVerticesData(hx.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, Hx), Ox && (yield)), this.matricesWeightsExtra && (xx.setVerticesData(hx.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, Hx), Ox && (yield)), this.indices ? (xx.setIndices(this.indices, null, Hx), Ox && (yield)) : xx.setIndices([], null), xx.YG && this.materialInfos && this.materialInfos.length > 1) {
            const Hx = xx;
            Hx.YG = [];
            for (const xx of this.materialInfos) new ix.e(xx.materialIndex, xx.verticesStart, xx.verticesCount, xx.indexStart, xx.indexCount, Hx)
          }
          return this
        }
        _update(xx, Hx, Ox) {
          return this.positions && xx.updateVerticesData(hx.k.PositionKind, this.positions, Hx, Ox), this.normals && xx.updateVerticesData(hx.k.NormalKind, this.normals, Hx, Ox), this.tangents && xx.updateVerticesData(hx.k.TangentKind, this.tangents, Hx, Ox), this.uvs && xx.updateVerticesData(hx.k.UVKind, this.uvs, Hx, Ox), this.uvs2 && xx.updateVerticesData(hx.k.UV2Kind, this.uvs2, Hx, Ox), this.uvs3 && xx.updateVerticesData(hx.k.UV3Kind, this.uvs3, Hx, Ox), this.uvs4 && xx.updateVerticesData(hx.k.UV4Kind, this.uvs4, Hx, Ox), this.uvs5 && xx.updateVerticesData(hx.k.UV5Kind, this.uvs5, Hx, Ox), this.uvs6 && xx.updateVerticesData(hx.k.UV6Kind, this.uvs6, Hx, Ox), this.colors && xx.updateVerticesData(hx.k.ColorKind, this.colors, Hx, Ox), this.matricesIndices && xx.updateVerticesData(hx.k.MatricesIndicesKind, this.matricesIndices, Hx, Ox), this.matricesWeights && xx.updateVerticesData(hx.k.MatricesWeightsKind, this.matricesWeights, Hx, Ox), this.matricesIndicesExtra && xx.updateVerticesData(hx.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, Hx, Ox), this.matricesWeightsExtra && xx.updateVerticesData(hx.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, Hx, Ox), this.indices && xx.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const hx = Kx.j.hj[0],
            cx = Kx.j.hj[1];
          for (let Jx = Ox; Jx < Ox + rx; Jx += 3) Kx.n.FromArrayToRef(xx, Jx, hx), Kx.n.TransformCoordinatesToRef(hx, Hx, cx), xx[Jx] = cx.x, xx[Jx + 1] = cx.y, xx[Jx + 2] = cx.z
        }
        static _TransformVector3Normals(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const hx = Kx.j.hj[0],
            cx = Kx.j.hj[1];
          for (let Jx = Ox; Jx < Ox + rx; Jx += 3) Kx.n.FromArrayToRef(xx, Jx, hx), Kx.n.TransformNormalToRef(hx, Hx, cx), xx[Jx] = cx.x, xx[Jx + 1] = cx.y, xx[Jx + 2] = cx.z
        }
        static _TransformVector4Normals(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const hx = Kx.j.Vector4[0],
            cx = Kx.j.Vector4[1];
          for (let Jx = Ox; Jx < Ox + rx; Jx += 4) Kx.o.FromArrayToRef(xx, Jx, hx), Kx.o.TransformNormalToRef(hx, Hx, cx), xx[Jx] = cx.x, xx[Jx + 1] = cx.y, xx[Jx + 2] = cx.z, xx[Jx + 3] = cx.w
        }
        static _FlipFaces(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length;
          for (let rx = Hx; rx < Hx + Ox; rx += 3) {
            const Hx = xx[rx + 1];
            xx[rx + 1] = xx[rx + 2], xx[rx + 2] = Hx
          }
        }
        transform(Hx) {
          const Ox = Hx.determinant() < 0;
          return this.positions && xx._TransformVector3Coordinates(this.positions, Hx), this.normals && xx._TransformVector3Normals(this.normals, Hx), this.tangents && xx._TransformVector4Normals(this.tangents, Hx), Ox && this.indices && xx._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Hx = [];
          for (const Ox of this.materialInfos) {
            const rx = new xx;
            if (this.positions && (rx.positions = this.positions.slice(3 * Ox.verticesStart, 3 * (Ox.verticesCount + Ox.verticesStart))), this.normals && (rx.normals = this.normals.slice(3 * Ox.verticesStart, 3 * (Ox.verticesCount + Ox.verticesStart))), this.tangents && (rx.tangents = this.tangents.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.colors && (rx.colors = this.colors.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.uvs && (rx.uvs = this.uvs.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.uvs2 && (rx.uvs2 = this.uvs2.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.uvs3 && (rx.uvs3 = this.uvs3.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.uvs4 && (rx.uvs4 = this.uvs4.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.uvs5 && (rx.uvs5 = this.uvs5.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.uvs6 && (rx.uvs6 = this.uvs6.slice(2 * Ox.verticesStart, 2 * (Ox.verticesCount + Ox.verticesStart))), this.matricesIndices && (rx.matricesIndices = this.matricesIndices.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.matricesIndicesExtra && (rx.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.matricesWeights && (rx.matricesWeights = this.matricesWeights.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.matricesWeightsExtra && (rx.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * Ox.verticesStart, 4 * (Ox.verticesCount + Ox.verticesStart))), this.indices) {
              rx.indices = [];
              for (let xx = Ox.indexStart; xx < Ox.indexStart + Ox.indexCount; xx++) rx.indices.push(this.indices[xx] - Ox.verticesStart)
            }
            const Kx = new Xx;
            Kx.indexStart = 0, Kx.indexCount = rx.indices ? rx.indices.length : 0, Kx.materialIndex = Ox.materialIndex, Kx.verticesStart = 0, Kx.verticesCount = (rx.positions ? rx.positions.length : 0) / 3, rx.materialInfos = [Kx], Hx.push(rx)
          }
          return Hx
        }
        merge(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const hx = Array.isArray(xx) ? xx.map((xx => ({
            vertexData: xx
          }))) : [{
            vertexData: xx
          }];
          return (0, Dx.j)(this._mergeCoroutine(void 0, hx, Hx, !1, Ox, rx, Kx))
        }* _mergeCoroutine(Hx, Ox) {
          let rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Kx = arguments.length > 3 ? arguments[3] : void 0,
            cx = arguments.length > 4 ? arguments[4] : void 0,
            Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            tx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let Sx = Ox.map((xx => xx.vertexData)),
            Dx = this;
          if (tx)
            for (const xx of Sx) xx && (xx._validate(), !this.normals && xx.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && xx.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && xx.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && xx.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && xx.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && xx.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && xx.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && xx.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && xx.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && xx.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && xx.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && xx.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && xx.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const xx of Sx)
            if (xx)
              if (tx) this.normals && !xx.normals && (xx.normals = new Float32Array(xx.positions.length)), this.tangents && !xx.tangents && (xx.tangents = new Float32Array(xx.positions.length / 3 * 4)), this.uvs && !xx.uvs && (xx.uvs = new Float32Array(xx.positions.length / 3 * 2)), this.uvs2 && !xx.uvs2 && (xx.uvs2 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs3 && !xx.uvs3 && (xx.uvs3 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs4 && !xx.uvs4 && (xx.uvs4 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs5 && !xx.uvs5 && (xx.uvs5 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs6 && !xx.uvs6 && (xx.uvs6 = new Float32Array(xx.positions.length / 3 * 2)), this.colors && !xx.colors && (xx.colors = new Float32Array(xx.positions.length / 3 * 4), xx.colors.fill(1)), this.matricesIndices && !xx.matricesIndices && (xx.matricesIndices = new Float32Array(xx.positions.length / 3 * 4)), this.matricesWeights && !xx.matricesWeights && (xx.matricesWeights = new Float32Array(xx.positions.length / 3 * 4)), this.matricesIndicesExtra && !xx.matricesIndicesExtra && (xx.matricesIndicesExtra = new Float32Array(xx.positions.length / 3 * 4)), this.matricesWeightsExtra && !xx.matricesWeightsExtra && (xx.matricesWeightsExtra = new Float32Array(xx.positions.length / 3 * 4));
              else if (xx._validate(), !this.normals !== !xx.normals || !this.tangents !== !xx.tangents || !this.uvs !== !xx.uvs || !this.uvs2 !== !xx.uvs2 || !this.uvs3 !== !xx.uvs3 || !this.uvs4 !== !xx.uvs4 || !this.uvs5 !== !xx.uvs5 || !this.uvs6 !== !xx.uvs6 || !this.colors !== !xx.colors || !this.matricesIndices !== !xx.matricesIndices || !this.matricesWeights !== !xx.matricesWeights || !this.matricesIndicesExtra !== !xx.matricesIndicesExtra || !this.matricesWeightsExtra !== !xx.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Jx) {
            let xx, rx = 0,
              Kx = 0;
            const hx = [];
            let cx = null;
            const Jx = [];
            for (const Ox of this.splitBasedOnMaterialID()) Jx.push({
              vertexData: Ox,
              transform: Hx
            });
            for (const Hx of Ox)
              if (Hx.vertexData)
                for (const xx of Hx.vertexData.splitBasedOnMaterialID()) Jx.push({
                  vertexData: xx,
                  transform: Hx.transform
                });
            Jx.sort(((xx, Hx) => {
              const Ox = xx.vertexData.materialInfos ? xx.vertexData.materialInfos[0].materialIndex : 0,
                rx = Hx.vertexData.materialInfos ? Hx.vertexData.materialInfos[0].materialIndex : 0;
              return Ox > rx ? 1 : Ox === rx ? 0 : -1
            }));
            for (const Hx of Jx) {
              const Ox = Hx.vertexData;
              if (xx = Ox.materialInfos ? Ox.materialInfos[0].materialIndex : 0, cx && cx.materialIndex === xx) cx.indexCount += Ox.indices.length, cx.verticesCount += Ox.positions.length / 3;
              else {
                const Hx = new Xx;
                Hx.materialIndex = xx, Hx.indexStart = rx, Hx.indexCount = Ox.indices.length, Hx.verticesStart = Kx, Hx.verticesCount = Ox.positions.length / 3, hx.push(Hx), cx = Hx
              }
              rx += Ox.indices.length, Kx += Ox.positions.length / 3
            }
            const tx = Jx.splice(0, 1)[0];
            Dx = tx.vertexData, Hx = tx.transform, Sx = Jx.map((xx => xx.vertexData)), Ox = Jx, this.materialInfos = hx
          }
          const ox = Sx.reduce(((xx, Hx) => xx + (Hx.indices?.length ?? 0)), Dx.indices?.length ?? 0);
          let ix = cx || Sx.some((xx => xx.indices === Dx.indices)) ? Dx.indices?.slice() : Dx.indices;
          if (ox > 0) {
            let hx = ix?.length ?? 0;
            if (ix || (ix = new Array(ox)), ix.length !== ox) {
              if (Array.isArray(ix)) ix.length = ox;
              else {
                const xx = rx || ix instanceof Uint32Array ? new Uint32Array(ox) : new Uint16Array(ox);
                xx.set(ix), ix = xx
              }
              Hx && Hx.determinant() < 0 && xx._FlipFaces(ix, 0, hx)
            }
            let cx = Dx.positions ? Dx.positions.length / 3 : 0;
            for (const {
                vertexData: Hx,
                transform: rx
              }
              of Ox)
              if (Hx.indices) {
                for (let xx = 0; xx < Hx.indices.length; xx++) ix[hx + xx] = Hx.indices[xx] + cx;
                rx && rx.determinant() < 0 && xx._FlipFaces(ix, hx, Hx.indices.length), cx += Hx.positions.length / 3, hx += Hx.indices.length, Kx && (yield)
              }
          }
          return this.indices = ix, this.positions = xx._MergeElement(hx.k.PositionKind, Dx.positions, Hx, Ox.map((xx => [xx.vertexData.positions, xx.transform]))), Kx && (yield), Dx.normals && (this.normals = xx._MergeElement(hx.k.NormalKind, Dx.normals, Hx, Ox.map((xx => [xx.vertexData.normals, xx.transform]))), Kx && (yield)), Dx.tangents && (this.tangents = xx._MergeElement(hx.k.TangentKind, Dx.tangents, Hx, Ox.map((xx => [xx.vertexData.tangents, xx.transform]))), Kx && (yield)), Dx.uvs && (this.uvs = xx._MergeElement(hx.k.UVKind, Dx.uvs, Hx, Ox.map((xx => [xx.vertexData.uvs, xx.transform]))), Kx && (yield)), Dx.uvs2 && (this.uvs2 = xx._MergeElement(hx.k.UV2Kind, Dx.uvs2, Hx, Ox.map((xx => [xx.vertexData.uvs2, xx.transform]))), Kx && (yield)), Dx.uvs3 && (this.uvs3 = xx._MergeElement(hx.k.UV3Kind, Dx.uvs3, Hx, Ox.map((xx => [xx.vertexData.uvs3, xx.transform]))), Kx && (yield)), Dx.uvs4 && (this.uvs4 = xx._MergeElement(hx.k.UV4Kind, Dx.uvs4, Hx, Ox.map((xx => [xx.vertexData.uvs4, xx.transform]))), Kx && (yield)), Dx.uvs5 && (this.uvs5 = xx._MergeElement(hx.k.UV5Kind, Dx.uvs5, Hx, Ox.map((xx => [xx.vertexData.uvs5, xx.transform]))), Kx && (yield)), Dx.uvs6 && (this.uvs6 = xx._MergeElement(hx.k.UV6Kind, Dx.uvs6, Hx, Ox.map((xx => [xx.vertexData.uvs6, xx.transform]))), Kx && (yield)), Dx.colors && (this.colors = xx._MergeElement(hx.k.ColorKind, Dx.colors, Hx, Ox.map((xx => [xx.vertexData.colors, xx.transform]))), (void 0 !== Dx.hasVertexAlpha || Ox.some((xx => void 0 !== xx.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Dx.hasVertexAlpha || Ox.some((xx => xx.vertexData.hasVertexAlpha))), Kx && (yield)), Dx.matricesIndices && (this.matricesIndices = xx._MergeElement(hx.k.MatricesIndicesKind, Dx.matricesIndices, Hx, Ox.map((xx => [xx.vertexData.matricesIndices, xx.transform]))), Kx && (yield)), Dx.matricesWeights && (this.matricesWeights = xx._MergeElement(hx.k.MatricesWeightsKind, Dx.matricesWeights, Hx, Ox.map((xx => [xx.vertexData.matricesWeights, xx.transform]))), Kx && (yield)), Dx.matricesIndicesExtra && (this.matricesIndicesExtra = xx._MergeElement(hx.k.MatricesIndicesExtraKind, Dx.matricesIndicesExtra, Hx, Ox.map((xx => [xx.vertexData.matricesIndicesExtra, xx.transform]))), Kx && (yield)), Dx.matricesWeightsExtra && (this.matricesWeightsExtra = xx._MergeElement(hx.k.MatricesWeightsExtraKind, Dx.matricesWeightsExtra, Hx, Ox.map((xx => [xx.vertexData.matricesWeightsExtra, xx.transform])))), this
        }
        static _MergeElement(Hx, Ox, rx, Kx) {
          const cx = Kx.filter((xx => null !== xx[0] && void 0 !== xx[0]));
          if (!Ox && 0 == cx.length) return Ox;
          if (!Ox) return this._MergeElement(Hx, cx[0][0], cx[0][1], cx.slice(1));
          const Jx = cx.reduce(((xx, Hx) => xx + Hx[0].length), Ox.length),
            tx = Hx === hx.k.PositionKind ? xx._TransformVector3Coordinates : Hx === hx.k.NormalKind ? xx._TransformVector3Normals : Hx === hx.k.TangentKind ? xx._TransformVector4Normals : () => {};
          if (Ox instanceof Float32Array) {
            const xx = new Float32Array(Jx);
            xx.set(Ox), rx && tx(xx, rx, 0, Ox.length);
            let Hx = Ox.length;
            for (const [Ox, rx] of cx) xx.set(Ox, Hx), rx && tx(xx, rx, Hx, Ox.length), Hx += Ox.length;
            return xx
          } {
            const xx = new Array(Jx);
            for (let rx = 0; rx < Ox.length; rx++) xx[rx] = Ox[rx];
            rx && tx(xx, rx, 0, Ox.length);
            let Hx = Ox.length;
            for (const [Ox, rx] of cx) {
              for (let rx = 0; rx < Ox.length; rx++) xx[Hx + rx] = Ox[rx];
              rx && tx(xx, rx, Hx, Ox.length), Hx += Ox.length
            }
            return xx
          }
        }
        _validate() {
          if (!this.positions) throw new ox.j("Positions are required", ox.h.MeshInvalidPositionsError);
          const xx = (xx, Hx) => {
              const Ox = (0, hx.g)(xx);
              if (Hx.length % Ox !== 0) throw new Error("The " + xx + "s array count must be a multiple of " + Ox);
              return Hx.length / Ox
            },
            Hx = xx(hx.k.PositionKind, this.positions),
            Ox = (Ox, rx) => {
              const Kx = xx(Ox, rx);
              if (Kx !== Hx) throw new Error("The " + Ox + "s element count (" + Kx + ") does not match the positions count (" + Hx + ")")
            };
          this.normals && Ox(hx.k.NormalKind, this.normals), this.tangents && Ox(hx.k.TangentKind, this.tangents), this.uvs && Ox(hx.k.UVKind, this.uvs), this.uvs2 && Ox(hx.k.UV2Kind, this.uvs2), this.uvs3 && Ox(hx.k.UV3Kind, this.uvs3), this.uvs4 && Ox(hx.k.UV4Kind, this.uvs4), this.uvs5 && Ox(hx.k.UV5Kind, this.uvs5), this.uvs6 && Ox(hx.k.UV6Kind, this.uvs6), this.colors && Ox(hx.k.ColorKind, this.colors), this.matricesIndices && Ox(hx.k.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && Ox(hx.k.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && Ox(hx.k.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && Ox(hx.k.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Hx = this.serialize();
          return xx.Parse(Hx)
        }
        serialize() {
          const xx = {};
          if (this.positions && (xx.positions = Array.from(this.positions)), this.normals && (xx.normals = Array.from(this.normals)), this.tangents && (xx.tangents = Array.from(this.tangents)), this.uvs && (xx.uvs = Array.from(this.uvs)), this.uvs2 && (xx.uvs2 = Array.from(this.uvs2)), this.uvs3 && (xx.uvs3 = Array.from(this.uvs3)), this.uvs4 && (xx.uvs4 = Array.from(this.uvs4)), this.uvs5 && (xx.uvs5 = Array.from(this.uvs5)), this.uvs6 && (xx.uvs6 = Array.from(this.uvs6)), this.colors && (xx.colors = Array.from(this.colors), xx.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (xx.matricesIndices = Array.from(this.matricesIndices), xx.matricesIndicesExpanded = !0), this.matricesWeights && (xx.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (xx.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), xx.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (xx.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), xx.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            xx.materialInfos = [];
            for (const Hx of this.materialInfos) {
              const Ox = {
                indexStart: Hx.indexStart,
                indexCount: Hx.indexCount,
                materialIndex: Hx.materialIndex,
                verticesStart: Hx.verticesStart,
                verticesCount: Hx.verticesCount
              };
              xx.materialInfos.push(Ox)
            }
          }
          return xx
        }
        static ExtractFromMesh(Hx, Ox, rx) {
          return xx._ExtractFrom(Hx, Ox, rx)
        }
        static ExtractFromGeometry(Hx, Ox, rx) {
          return xx._ExtractFrom(Hx, Ox, rx)
        }
        static _ExtractFrom(Hx, Ox, rx) {
          const Kx = new xx;
          if (Hx.isVerticesDataPresent(hx.k.PositionKind) && (Kx.positions = Hx.getVerticesData(hx.k.PositionKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.NormalKind) && (Kx.normals = Hx.getVerticesData(hx.k.NormalKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.TangentKind) && (Kx.tangents = Hx.getVerticesData(hx.k.TangentKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UVKind) && (Kx.uvs = Hx.getVerticesData(hx.k.UVKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UV2Kind) && (Kx.uvs2 = Hx.getVerticesData(hx.k.UV2Kind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UV3Kind) && (Kx.uvs3 = Hx.getVerticesData(hx.k.UV3Kind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UV4Kind) && (Kx.uvs4 = Hx.getVerticesData(hx.k.UV4Kind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UV5Kind) && (Kx.uvs5 = Hx.getVerticesData(hx.k.UV5Kind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.UV6Kind) && (Kx.uvs6 = Hx.getVerticesData(hx.k.UV6Kind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.ColorKind)) {
            const xx = Hx.geometry || Hx,
              cx = xx.getVertexBuffer(hx.k.ColorKind),
              Jx = xx.getVerticesData(hx.k.ColorKind, Ox, rx);
            if (3 === cx.getSize()) {
              const xx = new Float32Array(4 * Jx.length / 3);
              for (let Hx = 0, Ox = 0; Hx < Jx.length; Hx += 3, Ox += 4) xx[Ox] = Jx[Hx], xx[Ox + 1] = Jx[Hx + 1], xx[Ox + 2] = Jx[Hx + 2], xx[Ox + 3] = 1;
              Kx.colors = xx
            } else {
              if (4 !== cx.getSize()) throw new Error(`Unexpected number of color components: ${cx.getSize()}`);
              Kx.colors = Jx
            }
          }
          return Hx.isVerticesDataPresent(hx.k.MatricesIndicesKind) && (Kx.matricesIndices = Hx.getVerticesData(hx.k.MatricesIndicesKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.MatricesWeightsKind) && (Kx.matricesWeights = Hx.getVerticesData(hx.k.MatricesWeightsKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.MatricesIndicesExtraKind) && (Kx.matricesIndicesExtra = Hx.getVerticesData(hx.k.MatricesIndicesExtraKind, Ox, rx)), Hx.isVerticesDataPresent(hx.k.MatricesWeightsExtraKind) && (Kx.matricesWeightsExtra = Hx.getVerticesData(hx.k.MatricesWeightsExtraKind, Ox, rx)), Kx.indices = Hx.thx(Ox, rx), Kx
        }
        static CreateRibbon(xx) {
          throw (0, cx.k)("ribbonBuilder")
        }
        static CreateBox(xx) {
          throw (0, cx.k)("boxBuilder")
        }
        static CreateTiledBox(xx) {
          throw (0, cx.k)("tiledBoxBuilder")
        }
        static CreateTiledPlane(xx) {
          throw (0, cx.k)("tiledPlaneBuilder")
        }
        static CreateSphere(xx) {
          throw (0, cx.k)("sphereBuilder")
        }
        static CreateCylinder(xx) {
          throw (0, cx.k)("cylinderBuilder")
        }
        static CreateTorus(xx) {
          throw (0, cx.k)("torusBuilder")
        }
        static CreateLineSystem(xx) {
          throw (0, cx.k)("linesBuilder")
        }
        static CreateDashedLines(xx) {
          throw (0, cx.k)("linesBuilder")
        }
        static CreateGround(xx) {
          throw (0, cx.k)("groundBuilder")
        }
        static CreateTiledGround(xx) {
          throw (0, cx.k)("groundBuilder")
        }
        static CreateGroundFromHeightMap(xx) {
          throw (0, cx.k)("groundBuilder")
        }
        static CreatePlane(xx) {
          throw (0, cx.k)("planeBuilder")
        }
        static CreateDisc(xx) {
          throw (0, cx.k)("discBuilder")
        }
        static CreatePolygon(xx, Hx, Ox, rx, Kx, hx, Jx) {
          throw (0, cx.k)("polygonBuilder")
        }
        static CreateIcoSphere(xx) {
          throw (0, cx.k)("icoSphereBuilder")
        }
        static CreatePolyhedron(xx) {
          throw (0, cx.k)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Kx.n.Up();
          throw (0, cx.k)("capsuleBuilder")
        }
        static CreateTorusKnot(xx) {
          throw (0, cx.k)("torusKnotBuilder")
        }
        static ComputeNormals(xx, Hx, Ox, rx) {
          let hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx = !1,
            ux = !1,
            dx = !1,
            Gx = !1,
            bx = 1,
            Mx = 0,
            Qx = null;
          rx && (Fx = !!rx.facetNormals, ux = !!rx.facetPositions, dx = !!rx.facetPartitioning, bx = !0 === rx.useRightHandedSystem ? -1 : 1, Mx = rx.ratio || 0, Gx = !!rx.depthSort, Qx = rx.distanceTo, Gx && void 0 === Qx && (Qx = Kx.n.Zero()));
          let mx = 0,
            sx = 0,
            nx = 0,
            lx = 0;
          for (dx && rx && rx.bbSize && (mx = rx.subDiv.X * Mx / rx.bbSize.x, sx = rx.subDiv.Y * Mx / rx.bbSize.y, nx = rx.subDiv.Z * Mx / rx.bbSize.z, lx = rx.subDiv.max * rx.subDiv.max, rx.facetPartitioning.length = 0), hx = 0; hx < xx.length; hx++) Ox[hx] = 0;
          const ex = Hx.length / 3 | 0;
          for (hx = 0; hx < ex; hx++) {
            if (Nx = 3 * Hx[3 * hx], Ax = Nx + 1, fx = Nx + 2, Tx = 3 * Hx[3 * hx + 1], ax = Tx + 1, Px = Tx + 2, zx = 3 * Hx[3 * hx + 2], Wx = zx + 1, Yx = zx + 2, cx = xx[Nx] - xx[Tx], Jx = xx[Ax] - xx[ax], tx = xx[fx] - xx[Px], Sx = xx[zx] - xx[Tx], Dx = xx[Wx] - xx[ax], ox = xx[Yx] - xx[Px], ix = bx * (Jx * ox - tx * Dx), Xx = bx * (tx * Sx - cx * ox), Ix = bx * (cx * Dx - Jx * Sx), jx = Math.sqrt(ix * ix + Xx * Xx + Ix * Ix), jx = 0 === jx ? 1 : jx, ix /= jx, Xx /= jx, Ix /= jx, Fx && rx && (rx.facetNormals[hx].x = ix, rx.facetNormals[hx].y = Xx, rx.facetNormals[hx].z = Ix), ux && rx && (rx.facetPositions[hx].x = (xx[Nx] + xx[Tx] + xx[zx]) / 3, rx.facetPositions[hx].y = (xx[Ax] + xx[ax] + xx[Wx]) / 3, rx.facetPositions[hx].z = (xx[fx] + xx[Px] + xx[Yx]) / 3), dx && rx) {
              const Hx = Math.floor((rx.facetPositions[hx].x - rx.bInfo.minimum.x * Mx) * mx),
                Ox = Math.floor((rx.facetPositions[hx].y - rx.bInfo.minimum.y * Mx) * sx),
                Kx = Math.floor((rx.facetPositions[hx].z - rx.bInfo.minimum.z * Mx) * nx),
                cx = Math.floor((xx[Nx] - rx.bInfo.minimum.x * Mx) * mx),
                Jx = Math.floor((xx[Ax] - rx.bInfo.minimum.y * Mx) * sx),
                tx = Math.floor((xx[fx] - rx.bInfo.minimum.z * Mx) * nx),
                Sx = Math.floor((xx[Tx] - rx.bInfo.minimum.x * Mx) * mx),
                Dx = Math.floor((xx[ax] - rx.bInfo.minimum.y * Mx) * sx),
                ox = Math.floor((xx[Px] - rx.bInfo.minimum.z * Mx) * nx),
                ix = Math.floor((xx[zx] - rx.bInfo.minimum.x * Mx) * mx),
                Xx = Math.floor((xx[Wx] - rx.bInfo.minimum.y * Mx) * sx),
                Ix = Math.floor((xx[Yx] - rx.bInfo.minimum.z * Mx) * nx),
                jx = cx + rx.subDiv.max * Jx + lx * tx,
                Fx = Sx + rx.subDiv.max * Dx + lx * ox,
                ux = ix + rx.subDiv.max * Xx + lx * Ix,
                dx = Hx + rx.subDiv.max * Ox + lx * Kx;
              rx.facetPartitioning[dx] = rx.facetPartitioning[dx] ? rx.facetPartitioning[dx] : [], rx.facetPartitioning[jx] = rx.facetPartitioning[jx] ? rx.facetPartitioning[jx] : [], rx.facetPartitioning[Fx] = rx.facetPartitioning[Fx] ? rx.facetPartitioning[Fx] : [], rx.facetPartitioning[ux] = rx.facetPartitioning[ux] ? rx.facetPartitioning[ux] : [], rx.facetPartitioning[jx].push(hx), Fx != jx && rx.facetPartitioning[Fx].push(hx), ux != Fx && ux != jx && rx.facetPartitioning[ux].push(hx), dx != jx && dx != Fx && dx != ux && rx.facetPartitioning[dx].push(hx)
            }
            if (Gx && rx && rx.facetPositions) {
              const xx = rx.depthSortedFacets[hx];
              xx.ind = 3 * hx, xx.sqDistance = Kx.n.DistanceSquared(rx.facetPositions[hx], Qx)
            }
            Ox[Nx] += ix, Ox[Ax] += Xx, Ox[fx] += Ix, Ox[Tx] += ix, Ox[ax] += Xx, Ox[Px] += Ix, Ox[zx] += ix, Ox[Wx] += Xx, Ox[Yx] += Ix
          }
          for (hx = 0; hx < Ox.length / 3; hx++) ix = Ox[3 * hx], Xx = Ox[3 * hx + 1], Ix = Ox[3 * hx + 2], jx = Math.sqrt(ix * ix + Xx * Xx + Ix * Ix), jx = 0 === jx ? 1 : jx, ix /= jx, Xx /= jx, Ix /= jx, Ox[3 * hx] = ix, Ox[3 * hx + 1] = Xx, Ox[3 * hx + 2] = Ix
        }
        static _ComputeSides(Hx, Ox, rx, hx, cx, Jx, tx) {
          const Sx = rx.length,
            Dx = hx.length;
          let ox, ix;
          switch (Hx = Hx || xx.DEFAULTSIDE) {
            case xx.FRONTSIDE:
              break;
            case xx.BACKSIDE:
              for (ox = 0; ox < Sx; ox += 3) {
                const xx = rx[ox];
                rx[ox] = rx[ox + 2], rx[ox + 2] = xx
              }
              for (ix = 0; ix < Dx; ix++) hx[ix] = -hx[ix];
              break;
            case xx.DOUBLESIDE: {
              const xx = Ox.length,
                Hx = xx / 3;
              for (let rx = 0; rx < xx; rx++) Ox[xx + rx] = Ox[rx];
              for (ox = 0; ox < Sx; ox += 3) rx[ox + Sx] = rx[ox + 2] + Hx, rx[ox + 1 + Sx] = rx[ox + 1] + Hx, rx[ox + 2 + Sx] = rx[ox] + Hx;
              for (ix = 0; ix < Dx; ix++) hx[Dx + ix] = -hx[ix];
              const Xx = cx.length;
              let Ix;
              for (Ix = 0; Ix < Xx; Ix++) cx[Ix + Xx] = cx[Ix];
              for (Jx = Jx || new Kx.o(0, 0, 1, 1), tx = tx || new Kx.o(0, 0, 1, 1), Ix = 0, ox = 0; ox < Xx / 2; ox++) cx[Ix] = Jx.x + (Jx.z - Jx.x) * cx[Ix], cx[Ix + 1] = Jx.y + (Jx.w - Jx.y) * cx[Ix + 1], cx[Ix + Xx] = tx.x + (tx.z - tx.x) * cx[Ix + Xx], cx[Ix + Xx + 1] = tx.y + (tx.w - tx.y) * cx[Ix + Xx + 1], Ix += 2;
              break
            }
          }
        }
        static Parse(Hx) {
          const Ox = new xx,
            rx = Hx.positions;
          rx && Ox.set(rx, hx.k.PositionKind);
          const Kx = Hx.normals;
          Kx && Ox.set(Kx, hx.k.NormalKind);
          const cx = Hx.tangents;
          cx && Ox.set(cx, hx.k.TangentKind);
          const tx = Hx.uvs;
          tx && Ox.set(tx, hx.k.UVKind);
          const Sx = Hx.uvs2;
          Sx && Ox.set(Sx, hx.k.UV2Kind);
          const Dx = Hx.uvs3;
          Dx && Ox.set(Dx, hx.k.UV3Kind);
          const ox = Hx.uvs4;
          ox && Ox.set(ox, hx.k.UV4Kind);
          const ix = Hx.uvs5;
          ix && Ox.set(ix, hx.k.UV5Kind);
          const Ix = Hx.uvs6;
          Ix && Ox.set(Ix, hx.k.UV6Kind);
          const jx = Hx.colors;
          jx && (Ox.set(Jx.g.CheckColors4(jx, rx.length / 3), hx.k.ColorKind), void 0 !== Hx.hasVertexAlpha && (Ox.hasVertexAlpha = Hx.hasVertexAlpha));
          const Nx = Hx.matricesIndices;
          Nx && Ox.set(Nx, hx.k.MatricesIndicesKind);
          const Ax = Hx.matricesWeights;
          Ax && Ox.set(Ax, hx.k.MatricesWeightsKind);
          const fx = Hx.indices;
          fx && (Ox.indices = fx);
          const Tx = Hx.materialInfos;
          if (Tx) {
            Ox.materialInfos = [];
            for (const xx of Tx) {
              const Hx = new Xx;
              Hx.indexCount = xx.indexCount, Hx.indexStart = xx.indexStart, Hx.verticesCount = xx.verticesCount, Hx.verticesStart = xx.verticesStart, Hx.materialIndex = xx.materialIndex, Ox.materialInfos.push(Hx)
            }
          }
          return Ox
        }
        static ImportVertexData(Hx, Ox) {
          const rx = xx.Parse(Hx);
          Ox.setAllVerticesData(rx, Hx.updatable)
        }
      }, (() => {
        const Kx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [Sx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Ox = [Sx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Ix = [Sx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], jx = [Sx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, rx.h)(xx, null, Hx, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector3Coordinates" in xx,
            get: xx => xx._TransformVector3Coordinates
          },
          metadata: Kx
        }, null, Nx), (0, rx.h)(xx, null, Ox, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector3Normals" in xx,
            get: xx => xx._TransformVector3Normals
          },
          metadata: Kx
        }, null, Nx), (0, rx.h)(xx, null, Ix, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector4Normals" in xx,
            get: xx => xx._TransformVector4Normals
          },
          metadata: Kx
        }, null, Nx), (0, rx.h)(xx, null, jx, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: xx => "_FlipFaces" in xx,
            get: xx => xx._FlipFaces
          },
          metadata: Kx
        }, null, Nx), Kx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kx
        })
      })(), xx.FRONTSIDE = ((0, rx.k)(xx, Nx), 0), xx.BACKSIDE = 1, xx.DOUBLESIDE = 2, xx.DEFAULTSIDE = 0, xx._UniqueIdGenerator = 0, xx
    })()
  },
  43233: (xx, Hx, Ox) => {
    var rx = Ox(39428),
      Kx = Ox(41066),
      hx = Ox(43059),
      cx = Ox(43156),
      Jx = Ox(42912);
    const tx = "bakedVertexAnimationSettingsInstanced";

    function Sx(xx) {
      const Hx = xx.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Hx instanceof Float32Array || Hx instanceof Uint16Array
    }

    function Dx(xx, Hx, Ox, rx) {
      Ox.NHx(Number.POSITIVE_INFINITY), rx.NHx(Number.NEGATIVE_INFINITY);
      for (let Kx = 0; Kx < 3 * Hx; Kx += 3) {
        const Hx = xx[Kx],
          hx = xx[Kx + 1],
          cx = xx[Kx + 2];
        Hx < Ox.x && (Ox.x = Hx), hx < Ox.y && (Ox.y = hx), cx < Ox.z && (Ox.z = cx), Hx > rx.x && (rx.x = Hx), hx > rx.y && (rx.y = hx), cx > rx.z && (rx.z = cx)
      }
    }

    function ox(xx, Hx, Ox) {
      Ox && (xx.x -= xx.x * Ox.x + Ox.y, xx.y -= xx.y * Ox.x + Ox.y, xx.z -= xx.z * Ox.x + Ox.y, Hx.x += Hx.x * Ox.x + Ox.y, Hx.y += Hx.y * Ox.x + Ox.y, Hx.z += Hx.z * Ox.x + Ox.y)
    }

    function ix(xx, Hx, Ox, Kx, hx) {
      const cx = rx.j.hj[7],
        Jx = rx.j.hj[8];
      for (let tx = 0; tx < 2; ++tx)
        for (let Sx = 0; Sx < 2; ++Sx)
          for (let Dx = 0; Dx < 2; ++Dx) cx.set(tx ? Hx.x : xx.x, Sx ? Hx.y : xx.y, Dx ? Hx.z : xx.z), rx.n.TransformCoordinatesToRef(cx, Ox, Jx), Kx.minimizeInPlace(Jx), hx.maximizeInPlace(Jx)
    }

    function Xx(xx, Hx, Ox, Kx, hx) {
      const cx = rx.j.hj[7];
      for (let Jx = 0; Jx < 3 * Hx; Jx += 3) rx.n.TransformCoordinatesFromFloatsToRef(xx[Jx], xx[Jx + 1], xx[Jx + 2], Ox, cx), Kx.minimizeInPlace(cx), hx.maximizeInPlace(cx)
    }
    let Ix = !1;
    Ix || (Ix = !0, cx.c.prototype.thinInstanceAdd = function(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.qL().rj().getCaps().instancedArrays) return Kx.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(xx) ? xx.length : 1);
      const Ox = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(xx))
        for (let rx = 0; rx < xx.length; ++rx) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx[rx], rx === xx.length - 1 && Hx);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx, Hx);
      return Ox
    }, cx.c.prototype.thinInstanceAddSelf = function() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(rx.b.IdentityReadOnly, xx)
    }, cx.c.prototype.thinInstanceRegisterAttribute = function(xx, Hx) {
      xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), this.removeVerticesData(xx), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[xx] = Hx, this._userThinInstanceBuffersStorage.sizes[xx] = Hx * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[xx] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[xx]), this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Jx.k(this.rj(), this._userThinInstanceBuffersStorage.data[xx], xx, !0, !1, Hx, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx])
    }, cx.c.prototype.thinInstanceSetMatrixAt = function(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || xx >= this._thinInstanceDataStorage.instancesCount) return !1;
      const rx = this._thinInstanceDataStorage.matrixData;
      return Hx.copyToArray(rx, 16 * xx), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[xx] = Hx), Ox && (this.nHx("matrix"), this.tj || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, cx.c.prototype.thinInstanceSetAttributeAt = function(xx, Hx, Ox) {
      let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[xx] || Hx >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(xx, 0), this._userThinInstanceBuffersStorage.data[xx].set(Ox, Hx * this._userThinInstanceBuffersStorage.strides[xx]), rx && this.nHx(xx), !0)
    }, Object.defineProperty(cx.c.prototype, "WHx", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(xx) {
        const Hx = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        xx <= (Hx ? Hx.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = xx)
      },
      enumerable: !0,
      configurable: !0
    }), cx.c.prototype._thinInstanceCreateMatrixBuffer = function(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const rx = new Jx.b(this.rj(), Hx, !Ox, 16, !1, !0);
      for (let Kx = 0; Kx < 4; Kx++) this.setVerticesBuffer(rx.createVertexBuffer(xx + Kx, 4 * Kx, 4));
      return rx
    }, cx.c.prototype.RHx = function(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (Ox = Ox || 16, "matrix" === xx) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Hx ? Hx.length : 32 * Ox, this._thinInstanceDataStorage.matrixData = Hx, this._thinInstanceDataStorage.worldMatrices = null, null !== Hx ? (this._thinInstanceDataStorage.instancesCount = Hx.length / Ox, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Hx, rx), this.tj || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.tj || this.refreshBoundingInfo());
      else if ("previousMatrix" === xx) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Hx, null !== Hx && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Hx, rx));
      else if ("splatIndex" === xx && Hx) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Hx.length / Ox, this._userThinInstanceBuffersStorage.data[xx] = Hx, this._userThinInstanceBuffersStorage.strides[xx] = Ox, this._userThinInstanceBuffersStorage.sizes[xx] = Hx.length;
        const rx = new Jx.b(this.rj(), Hx, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = rx;
        for (let Hx = 0; Hx < 4; Hx++) this.setVerticesBuffer(rx.createVertexBuffer(xx + Hx, 4 * Hx, 4))
      } else xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), null === Hx ? this._userThinInstanceBuffersStorage?.data[xx] && (this.removeVerticesData(xx), delete this._userThinInstanceBuffersStorage.data[xx], delete this._userThinInstanceBuffersStorage.strides[xx], delete this._userThinInstanceBuffersStorage.sizes[xx], delete this._userThinInstanceBuffersStorage.vertexBuffers[xx]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[xx] = Hx, this._userThinInstanceBuffersStorage.strides[xx] = Ox, this._userThinInstanceBuffersStorage.sizes[xx] = Hx.length, this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Jx.k(this.rj(), Hx, xx, !rx, !1, Ox, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
    }, cx.c.prototype.nHx = function(xx) {
      "matrix" === xx ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === xx ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === xx ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[xx], 0, this._thinInstanceDataStorage.instancesCount) : (xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[xx] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[xx].isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._userThinInstanceBuffersStorage.vertexBuffers[xx].updateDirectly(this._userThinInstanceBuffersStorage.data[xx], 0)))
    }, cx.c.prototype.thinInstancePartialBufferUpdate = function(xx, Hx, Ox) {
      if ("matrix" === xx) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Hx ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * Ox * Float32Array.BYTES_PER_ELEMENT, 16 * Hx), 16 * Ox) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Hx, Ox));
      else if (xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[xx]) {
        const rx = this._userThinInstanceBuffersStorage.vertexBuffers[xx];
        if ("number" === typeof Hx) {
          const rx = new Float32Array(this._userThinInstanceBuffersStorage.data[xx].buffer, this._userThinInstanceBuffersStorage.data[xx].byteOffset + Ox * this._userThinInstanceBuffersStorage.strides[xx] * Float32Array.BYTES_PER_ELEMENT, Hx * this._userThinInstanceBuffersStorage.strides[xx]);
          this._userThinInstanceBuffersStorage.vertexBuffers[xx].updateDirectly(rx, Ox * this._userThinInstanceBuffersStorage.strides[xx])
        } else rx.updateDirectly(Hx, Ox)
      }
    }, cx.c.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const xx = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Hx = 0; Hx < this._thinInstanceDataStorage.instancesCount; ++Hx) this._thinInstanceDataStorage.worldMatrices[Hx] = rx.b.FromArray(xx, 16 * Hx)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, cx.c.prototype.thinInstanceRefreshBoundingInfo = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const cx = this._thinInstanceDataStorage.boundingVectors;
      if (xx || !this.rawBoundingInfo) {
        if (cx.length = 0, Kx && function(xx, Hx, Ox) {
            const Kx = xx._userThinInstanceBuffersStorage,
              cx = Kx?.data[tx],
              Ix = Kx?.strides[tx];
            if (!cx || !Ix || Ix < 4 || !Sx(xx)) return !1;
            const jx = xx._thinInstanceDataStorage.matrixData;
            if (!jx) return !1;
            const Nx = {},
              Ax = rx.j.Vector4[0],
              fx = rx.j.hj[1],
              Tx = rx.j.hj[2],
              ax = rx.j.hj[3],
              Px = rx.j.hj[4],
              zx = rx.j.hj[5],
              Wx = rx.j.hj[6],
              Yx = rx.j.Matrix[2],
              Fx = xx.geometry ? xx.geometry.boundingBias : null,
              ux = xx.getTotalVertices();
            fx.NHx(Number.POSITIVE_INFINITY), Tx.NHx(Number.NEGATIVE_INFINITY), ax.NHx(Number.POSITIVE_INFINITY), Px.NHx(Number.NEGATIVE_INFINITY);
            for (let hx = 0; hx < xx._thinInstanceDataStorage.instancesCount; ++hx) {
              const Hx = hx * Ix;
              Ax.set(cx[Hx], cx[Hx + 1], cx[Hx + 2], cx[Hx + 3]);
              const Kx = xx._getData({
                applyMorph: Ox,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Ax,
                updatePositionsArray: !1,
                cache: Nx
              }, null, Jx.k.PositionKind);
              if (!Kx) return !1;
              Dx(Kx, ux, zx, Wx), ox(zx, Wx, Fx), fx.minimizeInPlace(zx), Tx.maximizeInPlace(Wx), rx.b.FromArrayToRef(jx, 16 * hx, Yx), Fx ? ix(zx, Wx, Yx, ax, Px) : Xx(Kx, ux, Yx, ax, Px)
            }
            return !(!isFinite(fx.x) || !isFinite(ax.x)) && (xx.Kw().reConstruct(ax, Px), xx.rawBoundingInfo = new hx.c(fx, Tx), function(xx, Hx) {
              xx.length = 0;
              for (let Ox = 0; Ox < Hx.boundingBox.vectors.length; ++Ox) xx.push(Hx.boundingBox.vectors[Ox].clone())
            }(Hx, xx.rawBoundingInfo), xx._updateBoundingInfo(), !0)
          }(this, cx, Ox)) return;
        Kx && this.bakedVertexAnimationManager?.isEnabled && Sx(this) ? this.refreshBoundingInfo({
          applySkeleton: Hx,
          applyMorph: Ox,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Hx, Ox);
        const xx = this.Kw();
        this.rawBoundingInfo = new hx.c(xx.minimum, xx.maximum)
      }
      const Ix = this.Kw(),
        jx = this._thinInstanceDataStorage.matrixData;
      if (0 === cx.length)
        for (let rx = 0; rx < Ix.boundingBox.vectors.length; ++rx) cx.push(Ix.boundingBox.vectors[rx].clone());
      rx.j.hj[0].NHx(Number.POSITIVE_INFINITY), rx.j.hj[1].NHx(Number.NEGATIVE_INFINITY);
      for (let hx = 0; hx < this._thinInstanceDataStorage.instancesCount; ++hx) {
        rx.b.FromArrayToRef(jx, 16 * hx, rx.j.Matrix[0]);
        for (let xx = 0; xx < cx.length; ++xx) rx.n.TransformCoordinatesToRef(cx[xx], rx.j.Matrix[0], rx.j.hj[2]), rx.j.hj[0].minimizeInPlace(rx.j.hj[2]), rx.j.hj[1].maximizeInPlace(rx.j.hj[2])
      }
      Ix.reConstruct(rx.j.hj[0], rx.j.hj[1]), this._updateBoundingInfo()
    }, cx.c.prototype._thinInstanceRecreateBuffer = function(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === xx ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Hx)) : "previousMatrix" === xx ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Hx)) : (xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[xx]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Jx.k(this.rj(), this._userThinInstanceBuffersStorage.data[xx], xx, !Hx, !1, this._userThinInstanceBuffersStorage.strides[xx], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
    }, cx.c.prototype._thinInstanceUpdateBufferSize = function(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      xx === Jx.k.ColorKind && (xx = Jx.k.ColorInstanceKind);
      const Ox = "matrix" === xx;
      if (!Ox && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[xx])) return;
      const rx = Ox ? 16 : this._userThinInstanceBuffersStorage.strides[xx],
        Kx = Ox ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[xx];
      let hx = Ox ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[xx];
      const cx = (this._thinInstanceDataStorage.instancesCount + Hx) * rx;
      let tx = Kx;
      for (; tx < cx;) tx *= 2;
      if (!hx || Kx != tx) {
        if (hx) {
          const xx = new Float32Array(tx);
          xx.set(hx, 0), hx = xx
        } else hx = new Float32Array(tx);
        Ox ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", hx, !1), this._thinInstanceDataStorage.matrixData = hx, this._thinInstanceDataStorage.matrixBufferSize = tx, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", hx, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[xx]?.dispose(), this._userThinInstanceBuffersStorage.data[xx] = hx, this._userThinInstanceBuffersStorage.sizes[xx] = tx, this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Jx.k(this.rj(), hx, xx, !0, !1, rx, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
      }
    }, cx.c.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, cx.c.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43190: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => fx,
      i: () => jx
    });
    var rx, Kx, hx, cx, Jx = Ox(42735),
      tx = Ox(42738),
      Sx = Ox(42758),
      Dx = Ox(39463),
      ox = Ox(39428),
      ix = Ox(42989),
      Xx = Ox(39478),
      Ix = Ox(42595);
    let jx = (() => {
      var xx;
      let Hx, Ox, rx, Kx, hx, cx, Xx, Ix, jx, Nx = ix.c,
        Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        Px = [],
        zx = [],
        Wx = [],
        Yx = [],
        Fx = [],
        ux = [],
        dx = [],
        Gx = [],
        bx = [],
        Mx = [],
        Qx = [],
        mx = [],
        sx = [],
        nx = [];
      return xx = class extends Nx {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Hx) {
          this._billboardMode !== Hx && (this._billboardMode = Hx, this._cache.useBillboardPosition = 0 !== (this._billboardMode & xx.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(xx) {
          this._infiniteDistance !== xx && (this._infiniteDistance = xx)
        }
        constructor(Hx) {
          let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Hx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new ox.n(0, 0, 1), this._up = new ox.n(0, 1, 0), this._right = new ox.n(1, 0, 0), this._position = (0, Jx.k)(this, Ax, ox.n.Zero()), this._rotation = ((0, Jx.k)(this, fx), (0, Jx.k)(this, Tx, ox.n.Zero())), this._rotationQuaternion = ((0, Jx.k)(this, ax), (0, Jx.k)(this, Px, null)), this._scaling = ((0, Jx.k)(this, zx), (0, Jx.k)(this, Wx, ox.n.One())), this._transformToBoneReferal = ((0, Jx.k)(this, Yx), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Jx.k)(this, Fx, xx.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Jx.k)(this, ux), (0, Jx.k)(this, dx, 1)), this._infiniteDistance = ((0, Jx.k)(this, Gx), (0, Jx.k)(this, bx, !1)), this.ignoreNonUniformScaling = ((0, Jx.k)(this, Mx), (0, Jx.k)(this, Qx, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Jx.k)(this, mx), (0, Jx.k)(this, sx, !1)), this._poseMatrix = ((0, Jx.k)(this, nx), null), this._localMatrix = ox.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = ox.n.Zero(), this._absoluteScaling = ox.n.Zero(), this._absoluteRotationQuaternion = ox.f.Identity(), this._pivotMatrix = ox.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Dx.c, this._nonUniformScaling = !1, Ox && this.qL().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(xx) {
          this._position = xx, this._markAsDirtyInternal()
        }
        isUsingPivotMatrix() {
          return this._usePivotMatrix
        }
        isUsingPostMultiplyPivotMatrix() {
          return this._postMultiplyPivotMatrix
        }
        get rotation() {
          return this._rotation
        }
        set rotation(xx) {
          this._rotation = xx, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get Co() {
          return this._scaling
        }
        set Co(xx) {
          this._scaling = xx, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(xx) {
          this._rotationQuaternion = xx, xx && this._rotation.NHx(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return ox.n.TransformNormalFromFloatsToRef(0, 0, this.qL().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return ox.n.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return ox.n.TransformNormalFromFloatsToRef(this.qL().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(xx) {
          return this._poseMatrix ? (this._poseMatrix.xR(xx), this) : (this._poseMatrix = xx.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = ox.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Hx = this._cache;
          return this._billboardMode === Hx.billboardMode && this._billboardMode === xx.BILLBOARDMODE_NONE && (!Hx.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const xx = this._cache;
          xx.localMatrixUpdated = !1, xx.billboardMode = -1, xx.infiniteDistance = !1, xx.useBillboardPosition = !1
        }
        get absolutePosition() {
          return this.getAbsolutePosition()
        }
        get absoluteScaling() {
          return this._syncAbsoluteScalingAndRotation(), this._absoluteScaling
        }
        get absoluteRotationQuaternion() {
          return this._syncAbsoluteScalingAndRotation(), this._absoluteRotationQuaternion
        }
        setPreTransformMatrix(xx) {
          return this.setPivotMatrix(xx, !1)
        }
        setPivotMatrix(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.xR(xx), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Hx, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = ox.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Hx = arguments.length > 1 ? arguments[1] : void 0,
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          const rx = this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0);
          rx && Ox && Ox(this, rx);
          for (const Kx of this.getChildTransformNodes(!0)) Kx.instantiateHierarchy(rx, Hx, Ox);
          return rx
        }
        hV() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return xx ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.NHx(0), this._rotationQuaternion = this._rotationQuaternion || ox.f.Identity(), xx.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = xx, this._absolutePosition.BHx(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get xSx() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(xx) {
          if (!xx) return this;
          let Hx, Ox, rx;
          if (void 0 === xx.x) {
            if (arguments.length < 3) return this;
            Hx = arguments[0], Ox = arguments[1], rx = arguments[2]
          } else Hx = xx.x, Ox = xx.y, rx = xx.z;
          if (this.parent) {
            const xx = ox.j.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(xx), ox.n.TransformCoordinatesFromFloatsToRef(Hx, Ox, rx, xx, this.position)
          } else this.position.x = Hx, this.position.y = Ox, this.position.z = rx;
          return this._absolutePosition.xR(xx), this
        }
        setPositionWithLocalVector(xx) {
          return this.computeWorldMatrix(), this.position = ox.n.TransformNormal(xx, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const xx = ox.j.Matrix[0];
          return this._localMatrix.invertToRef(xx), ox.n.TransformNormal(this.position, xx)
        }
        locallyTranslate(xx) {
          return this.computeWorldMatrix(!0), this.position = ox.n.TransformCoordinates(xx, this._localMatrix), this
        }
        lookAt(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const cx = xx._LookAtVectorCache,
            Jx = 0 === hx ? this.position : this.getAbsolutePosition();
          if (Hx.subtractToRef(Jx, cx), this.setDirection(cx, Ox, rx, Kx), 1 === hx && this.parent)
            if (this.rotationQuaternion) {
              const xx = ox.j.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(xx);
              const Hx = ox.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Hx), Hx.invert(), xx.multiplyToRef(Hx, xx), this.rotationQuaternion.fromRotationMatrix(xx)
            } else {
              const xx = ox.j.Quaternion[0];
              ox.f.FromEulerVectorToRef(this.rotation, xx);
              const Hx = ox.j.Matrix[0];
              xx.toRotationMatrix(Hx);
              const Ox = ox.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Ox), Ox.invert(), Hx.multiplyToRef(Ox, Hx), xx.fromRotationMatrix(Hx), xx.toEulerAnglesToRef(this.rotation)
            } return this
        }
        Z5(xx) {
          const Hx = ox.n.Zero();
          return this.getDirectionToRef(xx, Hx), Hx
        }
        getDirectionToRef(xx, Hx) {
          return ox.n.TransformNormalToRef(xx, this.getWorldMatrix(), Hx), this
        }
        setDirection(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Kx = -Math.atan2(xx.z, xx.x) + Math.PI / 2,
            hx = Math.sqrt(xx.x * xx.x + xx.z * xx.z),
            cx = -Math.atan2(xx.y, hx);
          return this.rotationQuaternion ? ox.f.RotationYawPitchRollToRef(Kx + Hx, cx + Ox, rx, this.rotationQuaternion) : (this.rotation.x = cx + Ox, this.rotation.y = Kx + Hx, this.rotation.z = rx), this
        }
        setPivotPoint(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.qL().getRenderId() && this.computeWorldMatrix(!0);
          const Ox = this.getWorldMatrix();
          if (1 == Hx) {
            const Hx = ox.j.Matrix[0];
            Ox.invertToRef(Hx), xx = ox.n.TransformCoordinates(xx, Hx)
          }
          return this.setPivotMatrix(ox.b.Translation(-xx.x, -xx.y, -xx.z), !0)
        }
        getPivotPoint() {
          const xx = ox.n.Zero();
          return this.getPivotPointToRef(xx), xx
        }
        getPivotPointToRef(xx) {
          return xx.x = -this._pivotMatrix.m[12], xx.y = -this._pivotMatrix.m[13], xx.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const xx = ox.n.Zero();
          return this.getAbsolutePivotPointToRef(xx), xx
        }
        getAbsolutePivotPointToRef(xx) {
          return this.getPivotPointToRef(xx), ox.n.TransformCoordinatesToRef(xx, this.getWorldMatrix(), xx), this
        }
        prx(xx) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Hx of this._children) Hx.prx(xx);
          return super.prx(xx)
        }
        setParent(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Hx && !this.parent) return this;
          const Kx = ox.j.Quaternion[0],
            hx = ox.j.hj[0],
            cx = ox.j.hj[1],
            Jx = ox.j.Matrix[1];
          ox.b.IdentityToRef(Jx);
          const tx = ox.j.Matrix[0];
          this.computeWorldMatrix(!0);
          let Sx = this.rotationQuaternion;
          return Sx || (Sx = xx._TmpRotation, ox.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Sx)), ox.b.ComposeToRef(this.Co, Sx, this.position, tx), this.parent && tx.multiplyToRef(this.parent.computeWorldMatrix(!0), tx), Hx && (Hx.computeWorldMatrix(!0).invertToRef(Jx), tx.multiplyToRef(Jx, tx)), tx.decompose(cx, Kx, hx, Ox ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.xR(Kx) : Kx.toEulerAnglesToRef(this.rotation), this.Co.xR(cx), this.position.xR(hx), this.parent = Hx, rx && this.setPivotMatrix(ox.b.Identity()), this
        }
        addChild(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return xx.setParent(this, Hx), this
        }
        removeChild(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return xx.parent !== this || xx.setParent(null, Hx), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(xx) {
          return this._nonUniformScaling !== xx && (this._nonUniformScaling = xx, !0)
        }
        attachToBone(xx, Hx) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Hx, this.parent = xx, xx.getSkeleton().prepare(!0), xx.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = xx ? this._currentParentWhenAttachingToBone : null, this) : (xx && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Hx, Ox, rx) {
          let Kx;
          if (Hx.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.NHx(0)), rx && 0 !== rx) {
            if (this.parent) {
              const xx = this.parent.getWorldMatrix(),
                rx = ox.j.Matrix[0];
              xx.invertToRef(rx), Hx = ox.n.TransformNormal(Hx, rx), xx.determinant() < 0 && (Ox *= -1)
            }
            Kx = ox.f.RotationAxisToRef(Hx, Ox, xx._RotationAxisCache), Kx.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Kx = ox.f.RotationAxisToRef(Hx, Ox, xx._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Kx, this.rotationQuaternion);
          return this
        }
        rotateAround(xx, Hx, Ox) {
          Hx.normalize(), this.rotationQuaternion || (this.rotationQuaternion = ox.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.NHx(0));
          const rx = ox.j.hj[0],
            Kx = ox.j.hj[1],
            hx = ox.j.hj[2],
            cx = ox.j.Quaternion[0],
            Jx = ox.j.Matrix[0],
            tx = ox.j.Matrix[1],
            Sx = ox.j.Matrix[2],
            Dx = ox.j.Matrix[3];
          return xx.subtractToRef(this.position, rx), ox.b.TranslationToRef(rx.x, rx.y, rx.z, Jx), ox.b.TranslationToRef(-rx.x, -rx.y, -rx.z, tx), ox.b.RotationAxisToRef(Hx, Ox, Sx), tx.multiplyToRef(Sx, Dx), Dx.multiplyToRef(Jx, Dx), Dx.decompose(Kx, cx, hx), this.position.addInPlace(hx), cx.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(xx, Hx, Ox) {
          const rx = xx.scale(Hx);
          if (Ox && 0 !== Ox) this.setAbsolutePosition(this.getAbsolutePosition().add(rx));
          else {
            const xx = this.getPositionExpressedInLocalSpace().add(rx);
            this.setPositionWithLocalVector(xx)
          }
          return this
        }
        addRotation(xx, Hx, Ox) {
          let rx;
          this.rotationQuaternion ? rx = this.rotationQuaternion : (rx = ox.j.Quaternion[1], ox.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, rx));
          const Kx = ox.j.Quaternion[0];
          return ox.f.RotationYawPitchRollToRef(Hx, xx, Ox, Kx), rx.multiplyInPlace(Kx), this.rotationQuaternion || rx.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== xx.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const rx = this.qL().getRenderId();
          if (!this._isDirty && !Hx && (this._currentRenderId === rx || this.isSynchronized())) return this._currentRenderId = rx, this._worldMatrix;
          Ox = Ox || this.qL().activeCamera, this._updateCache();
          const Kx = this._cache;
          Kx.pivotMatrixUpdated = !1, Kx.billboardMode = this.billboardMode, Kx.infiniteDistance = this.infiniteDistance, Kx.parent = this._parentNode, this._currentRenderId = rx, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const hx = this._getEffectiveParent(),
            cx = xx._TmpScaling;
          let Jx, tx = this._position;
          if (this._infiniteDistance && !this.parent && Ox) {
            const Hx = Ox.getWorldMatrix().m;
            tx = xx._TmpTranslation, tx.BHx(this._position.x + Hx[12], this._position.y + Hx[13], this._position.z + Hx[14])
          }
          if (cx.BHx(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Jx = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(ox.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.BHx(0, 0, 0))
            }
          } else Jx = xx._TmpRotation, ox.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Jx);
          if (this._usePivotMatrix) {
            const xx = ox.j.Matrix[1];
            ox.b.ScalingToRef(cx.x, cx.y, cx.z, xx);
            const Hx = ox.j.Matrix[0];
            Jx.toRotationMatrix(Hx), this._pivotMatrix.multiplyToRef(xx, ox.j.Matrix[4]), ox.j.Matrix[4].multiplyToRef(Hx, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(tx.x, tx.y, tx.z)
          } else ox.b.ComposeToRef(cx, Jx, tx, this._localMatrix);
          if (hx && hx.getWorldMatrix) {
            if (Hx && hx.computeWorldMatrix(Hx), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const xx = this.parent;
                xx.getSkeleton().prepare(), xx.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), ox.j.Matrix[7])
              } else ox.j.Matrix[7].xR(hx.getWorldMatrix());
              const Hx = ox.j.hj[5],
                Ox = ox.j.hj[6],
                rx = ox.j.Quaternion[0];
              ox.j.Matrix[7].decompose(Ox, rx, Hx), ox.b.ScalingToRef(Ox.x, Ox.y, Ox.z, ox.j.Matrix[7]), ox.j.Matrix[7].setTranslation(Hx), xx.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(rx, Hx), this._localMatrix.setTranslation(Hx)), this._localMatrix.multiplyToRef(ox.j.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const xx = this.parent;
              xx.getSkeleton().prepare(), this._localMatrix.multiplyToRef(xx.getFinalMatrix(), ox.j.Matrix[6]), ox.j.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(hx.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.xR(this._localMatrix);
          if (Ox && this.billboardMode)
            if (Kx.useBillboardPosition) {
              const Hx = ox.j.hj[0];
              this._worldMatrix.getTranslationToRef(Hx);
              const rx = Ox.globalPosition;
              this._worldMatrix.invertToRef(ox.j.Matrix[1]);
              const Kx = ox.j.hj[1];
              ox.n.TransformCoordinatesToRef(rx, ox.j.Matrix[1], Kx), Kx.normalize();
              const hx = -Math.atan2(Kx.z, Kx.x) + Math.PI / 2,
                cx = Math.sqrt(Kx.x * Kx.x + Kx.z * Kx.z),
                Jx = -Math.atan2(Kx.y, cx);
              if (ox.f.RotationYawPitchRollToRef(hx, Jx, 0, ox.j.Quaternion[0]), (this.billboardMode & xx.BILLBOARDMODE_ALL) !== xx.BILLBOARDMODE_ALL) {
                const Hx = ox.j.hj[1];
                ox.j.Quaternion[0].toEulerAnglesToRef(Hx), (this.billboardMode & xx.BILLBOARDMODE_X) !== xx.BILLBOARDMODE_X && (Hx.x = 0), (this.billboardMode & xx.BILLBOARDMODE_Y) !== xx.BILLBOARDMODE_Y && (Hx.y = 0), (this.billboardMode & xx.BILLBOARDMODE_Z) !== xx.BILLBOARDMODE_Z && (Hx.z = 0), ox.b.RotationYawPitchRollToRef(Hx.y, Hx.x, Hx.z, ox.j.Matrix[0])
              } else ox.b.FromQuaternionToRef(ox.j.Quaternion[0], ox.j.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ox.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ox.j.hj[0])
            } else {
              const Hx = ox.j.hj[0];
              this._worldMatrix.getTranslationToRef(Hx), ox.j.Matrix[1].xR(Ox.getViewMatrix());
              const rx = this.qL().useRightHandedSystem;
              if (rx && ox.j.Matrix[1].multiplyToRef(xx._TmpRHRestore, ox.j.Matrix[1]), ox.j.Matrix[1].setTranslationFromFloats(0, 0, 0), ox.j.Matrix[1].invertToRef(ox.j.Matrix[0]), (this.billboardMode & xx.BILLBOARDMODE_ALL) !== xx.BILLBOARDMODE_ALL) {
                ox.j.Matrix[0].decompose(void 0, ox.j.Quaternion[0], void 0);
                const Hx = ox.j.hj[1];
                ox.j.Quaternion[0].toEulerAnglesToRef(Hx), (this.billboardMode & xx.BILLBOARDMODE_X) !== xx.BILLBOARDMODE_X && (Hx.x = 0), (this.billboardMode & xx.BILLBOARDMODE_Y) !== xx.BILLBOARDMODE_Y && (Hx.y = 0), (this.billboardMode & xx.BILLBOARDMODE_Z) !== xx.BILLBOARDMODE_Z && (Hx.z = 0), rx && (Hx.y += Math.PI), ox.b.RotationYawPitchRollToRef(Hx.y, Hx.x, Hx.z, ox.j.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ox.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ox.j.hj[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : hx && hx._nonUniformScaling ? this._updateNonUniformScalingState(hx._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.BHx(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = ox.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), xx) {
            const xx = this.getChildren();
            for (let Hx = 0; Hx < xx.length; ++Hx) {
              const Ox = xx[Hx];
              if (Ox) {
                Ox.computeWorldMatrix();
                const xx = ox.j.Matrix[0];
                Ox._localMatrix.multiplyToRef(this._localMatrix, xx);
                const Hx = ox.j.Quaternion[0];
                xx.decompose(Ox.Co, Hx, Ox.position), Ox.rotationQuaternion ? Ox.rotationQuaternion.xR(Hx) : Hx.toEulerAnglesToRef(Ox.rotation)
              }
            }
          }
          this.Co.BHx(1, 1, 1), this.position.BHx(0, 0, 0), this.rotation.BHx(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = ox.f.Identity()), this._worldMatrix = ox.b.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(xx) {
          return this.onAfterWorldMatrixUpdateObservable.add(xx), this
        }
        unregisterAfterWorldMatrixUpdate(xx) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(xx), this
        }
        getPositionInCameraSpace() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return xx || (xx = this.qL().activeCamera), ox.n.TransformCoordinates(this.getAbsolutePosition(), xx.getViewMatrix())
        }
        getDistanceToCamera() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return xx || (xx = this.qL().activeCamera), this.getAbsolutePosition().subtract(xx.globalPosition).length()
        }
        clone(Hx, Ox, rx) {
          const Kx = Sx.c.Clone((() => new xx(Hx, this.qL())), this);
          if (Kx.name = Hx, Kx.id = Hx, Ox && (Kx.parent = Ox), !rx) {
            const xx = this.getDescendants(!0);
            for (let Ox = 0; Ox < xx.length; Ox++) {
              const rx = xx[Ox];
              rx.clone && rx.clone(Hx + "." + rx.name, Kx)
            }
          }
          return Kx
        }
        serialize(xx) {
          const Hx = Sx.c.Serialize(this, xx);
          return Hx.type = this.getClassName(), Hx.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Hx), Hx.localMatrix = this.getPivotMatrix().Jhx(), Hx.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Hx.hV = !0), Sx.c.AppendSerializedAnimations(this, Hx), Hx.bN = this.serializeAnimationRanges(), Hx
        }
        getChildTransformNodes(Hx, Ox) {
          const rx = [];
          return this._getDescendants(rx, Hx, (Hx => (!Ox || Ox(Hx)) && Hx instanceof xx)), rx
        }
        dispose(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.qL().stopAnimation(this), this.qL().removeTransformNode(this), this._parentContainer) {
            const xx = this._parentContainer.transformNodes.indexOf(this);
            xx > -1 && this._parentContainer.transformNodes.splice(xx, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), xx) {
            const xx = this.getChildTransformNodes(!0);
            for (const Hx of xx) Hx.parent = null, Hx.computeWorldMatrix(!0)
          }
          super.dispose(xx, Hx)
        }
        normalizeToUnitCube() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0,
            rx = null,
            Kx = null;
          Hx && (this.rotationQuaternion ? (Kx = this.rotationQuaternion.clone(), this.rotationQuaternion.BHx(0, 0, 0, 1)) : this.rotation && (rx = this.rotation.clone(), this.rotation.BHx(0, 0, 0)));
          const hx = this.getHierarchyBoundingVectors(xx, Ox),
            cx = hx.max.subtract(hx.min),
            Jx = Math.max(cx.x, cx.y, cx.z);
          if (0 === Jx) return this;
          const tx = 1 / Jx;
          return this.Co.scaleInPlace(tx), Hx && (this.rotationQuaternion && Kx ? this.rotationQuaternion.xR(Kx) : this.rotation && rx && this.rotation.xR(rx)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const Sx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, tx.J)("position")], Ox = [(0, tx.J)("rotation")], rx = [(0, tx.C)("rotationQuaternion")], Kx = [(0, tx.J)("Co")], hx = [(0, tx.L)("billboardMode")], cx = [(0, tx.L)()], Xx = [(0, tx.L)("infiniteDistance")], Ix = [(0, tx.L)()], jx = [(0, tx.L)()], (0, Jx.h)(null, null, Hx, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: xx => "_position" in xx,
            get: xx => xx._position,
            set: (xx, Hx) => {
              xx._position = Hx
            }
          },
          metadata: Sx
        }, Ax, fx), (0, Jx.h)(null, null, Ox, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_rotation" in xx,
            get: xx => xx._rotation,
            set: (xx, Hx) => {
              xx._rotation = Hx
            }
          },
          metadata: Sx
        }, Tx, ax), (0, Jx.h)(null, null, rx, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: xx => "_rotationQuaternion" in xx,
            get: xx => xx._rotationQuaternion,
            set: (xx, Hx) => {
              xx._rotationQuaternion = Hx
            }
          },
          metadata: Sx
        }, Px, zx), (0, Jx.h)(null, null, Kx, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "_scaling" in xx,
            get: xx => xx._scaling,
            set: (xx, Hx) => {
              xx._scaling = Hx
            }
          },
          metadata: Sx
        }, Wx, Yx), (0, Jx.h)(null, null, hx, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_billboardMode" in xx,
            get: xx => xx._billboardMode,
            set: (xx, Hx) => {
              xx._billboardMode = Hx
            }
          },
          metadata: Sx
        }, Fx, ux), (0, Jx.h)(null, null, cx, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: xx => "scalingDeterminant" in xx,
            get: xx => xx.scalingDeterminant,
            set: (xx, Hx) => {
              xx.scalingDeterminant = Hx
            }
          },
          metadata: Sx
        }, dx, Gx), (0, Jx.h)(null, null, Xx, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "_infiniteDistance" in xx,
            get: xx => xx._infiniteDistance,
            set: (xx, Hx) => {
              xx._infiniteDistance = Hx
            }
          },
          metadata: Sx
        }, bx, Mx), (0, Jx.h)(null, null, Ix, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "ignoreNonUniformScaling" in xx,
            get: xx => xx.ignoreNonUniformScaling,
            set: (xx, Hx) => {
              xx.ignoreNonUniformScaling = Hx
            }
          },
          metadata: Sx
        }, Qx, mx), (0, Jx.h)(null, null, jx, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: xx => "reIntegrateRotationIntoRotationQuaternion" in xx,
            get: xx => xx.reIntegrateRotationIntoRotationQuaternion,
            set: (xx, Hx) => {
              xx.reIntegrateRotationIntoRotationQuaternion = Hx
            }
          },
          metadata: Sx
        }, sx, nx), Sx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sx
        })
      })(), xx.BILLBOARDMODE_NONE = 0, xx.BILLBOARDMODE_X = 1, xx.BILLBOARDMODE_Y = 2, xx.BILLBOARDMODE_Z = 4, xx.BILLBOARDMODE_ALL = 7, xx.BILLBOARDMODE_USE_POSITION = 128, xx.BillboardUseParentOrientation = !1, xx._TmpRotation = ox.f.Zero(), xx._TmpScaling = ox.n.Zero(), xx._TmpTranslation = ox.n.Zero(), xx._TmpRHRestore = ox.b.Scaling(1, 1, -1), xx._LookAtVectorCache = new ox.n(0, 0, 0), xx._RotationAxisCache = new ox.f, xx
    })();

    function Nx(xx, Hx, Ox) {
      const rx = Sx.c.Parse((() => new jx(xx.name, Hx)), xx, Hx, Ox);
      if (xx.localMatrix ? rx.setPreTransformMatrix(ox.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && rx.setPivotMatrix(ox.b.FromArray(xx.pivotMatrix)), rx.aY(xx.isEnabled), rx._waitingParsedUniqueId = xx.uniqueId, void 0 !== xx.parentId && (rx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (rx._waitingParentInstanceIndex = xx.parentInstanceIndex), xx.hV && (rx._waitingFreezeWorldMatrix = xx.hV), xx.animations) {
        for (let Hx = 0; Hx < xx.animations.length; Hx++) {
          const Ox = xx.animations[Hx],
            Kx = (0, Xx.d)("BABYLON.Animation");
          Kx && rx.animations.push(Kx.Parse(Ox))
        }
        ix.c.ParseAnimationRanges(rx, xx, Hx)
      }
      return xx.autoAnimate && Hx.beginAnimation(rx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), rx
    }
    let Ax = !1;

    function fx() {
      Ax || (Ax = !0, jx.Parse = Nx)
    }(rx = jx.prototype).Ay ?? (rx.Ay = (0, Ix.j)("TransformNode", "Ay")), (Kx = jx.prototype).applyImpulse ?? (Kx.applyImpulse = (0, Ix.j)("TransformNode", "applyImpulse")), (hx = jx.prototype).applyAngularImpulse ?? (hx.applyAngularImpulse = (0, Ix.j)("TransformNode", "applyAngularImpulse")), (cx = jx.prototype).applyTorque ?? (cx.applyTorque = (0, Ix.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(jx.prototype, "physicsBody") || Object.defineProperty(jx.prototype, "physicsBody", (0, Ix.f)("TransformNode", "physicsBody"))
  },
  43162: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      try {
        const rx = xx.next();
        rx.done ? Hx(rx) : rx.value ? rx.value.then((() => {
          rx.value = void 0, Hx(rx)
        }), Ox) : Hx(rx)
      } catch (rx) {
        Ox(rx)
      }
    }

    function Kx() {
      let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (Ox, Kx, hx) => {
        const cx = performance.now();
        void 0 === xx || cx - xx > Hx ? (xx = cx, setTimeout((() => {
          rx(Ox, Kx, hx)
        }), 0)) : rx(Ox, Kx, hx)
      }
    }

    function hx(xx, Hx, Ox, rx, Kx) {
      const hx = () => {
        let cx;
        const Jx = xx => {
          xx.done ? Ox(xx.value) : void 0 === cx ? cx = !0 : hx()
        };
        do {
          cx = void 0, Kx && Kx.aborted ? rx(new Error("Aborted")) : Hx(xx, Jx, rx), void 0 === cx && (cx = !1)
        } while (cx)
      };
      hx()
    }

    function cx(xx, Hx) {
      let Ox;
      return hx(xx, rx, (xx => Ox = xx), (xx => {
        throw xx
      }), Hx), Ox
    }
    async function Jx(xx, Hx, Ox) {
      return await new Promise(((rx, Kx) => {
        hx(xx, Hx, rx, Kx, Ox)
      }))
    }

    function tx(xx, Hx) {
      return function() {
        return cx(xx(...arguments), Hx)
      }
    }
    Ox.d(Hx, {
      b: () => Kx,
      c: () => tx,
      f: () => Jx,
      j: () => cx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);