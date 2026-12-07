export const id = 319;
export const ids = [319];
export const modules = {
  44319: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ix,
      e: () => dx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44223),
      bx = gx(40693),
      Fx = gx(40666),
      fx = gx(44328),
      zx = gx(42401),
      kx = gx(40711),
      sx = gx(44002),
      ax = gx(41721),
      wx = gx(41373),
      Nx = gx(44071),
      lx = gx(44143);
    let Ix = (() => {
      var xx;
      let px, gx, kx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx = fx.b,
        yx = [],
        Dx = [],
        Jx = [],
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [],
        Ox = [],
        Vx = [],
        Mx = [],
        Gx = [],
        Sx = [],
        ux = [],
        ix = [],
        rx = [],
        mx = [],
        Ex = [],
        jx = [],
        Rx = [],
        Ax = [],
        xp = [],
        pp = [],
        gp = [],
        Zp = [],
        Pp = [];
      return xx = class extends Xx {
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
          let px, gx;
          if (this.mode === xx.PERSPECTIVE_CAMERA) this.fovMode === xx.FOVMODE_VERTICAL_FIXED ? (gx = 2 * this.minZ * Math.tan(this.fov / 2), px = this.uN().getAspectRatio(this) * gx) : (px = 2 * this.minZ * Math.tan(this.fov / 2), gx = px / this.uN().getAspectRatio(this));
          else {
            const xx = this.uN().getRenderWidth() / 2,
              Zx = this.uN().getRenderHeight() / 2;
            px = (this.orthoRight ?? xx) - (this.orthoLeft ?? -xx), gx = (this.orthoTop ?? Zx) - (this.orthoBottom ?? -Zx)
          }
          return px * gx
        }
        set orthoLeft(xx) {
          this._orthoLeft = xx;
          for (const px of this._rigCameras) px.orthoLeft = xx
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(xx) {
          this._orthoRight = xx;
          for (const px of this._rigCameras) px.orthoRight = xx
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(xx) {
          this._orthoBottom = xx;
          for (const px of this._rigCameras) px.orthoBottom = xx
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(xx) {
          this._orthoTop = xx;
          for (const px of this._rigCameras) px.orthoTop = xx
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(px / (2 * xx))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(xx) {
          this._baseInertia = xx
        }
        set mode(xx) {
          this._mode = xx;
          for (const px of this._rigCameras) px.mode = xx
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(px, gx, Px) {
          let fx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Nx.c)(), super(px, Px, !1), this.inputs = (0, Zx.l)(this, yx), this._position = (0, Zx.l)(this, Dx, Fx.o.Zero()), this._upVector = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, Fx.o.Up())), this.oblique = ((0, Zx.l)(this, Kx), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Zx.l)(this, Wx, .8), this.projectionPlaneTilt = ((0, Zx.l)(this, tx), (0, Zx.l)(this, Ox, 0)), this.minZ = ((0, Zx.l)(this, Vx), (0, Zx.l)(this, Mx, 1)), this.maxZ = ((0, Zx.l)(this, Gx), (0, Zx.l)(this, Sx, 1e4)), this._baseInertia = ((0, Zx.l)(this, ux), .9), this._mode = xx.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new ax.d(0, 0, 1, 1), this.layerMask = (0, Zx.l)(this, ix, 268435455), this.fovMode = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, xx.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Zx.l)(this, Ex), (0, Zx.l)(this, jx, xx.RIG_MODE_NONE)), this.interaxialDistance = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, void 0)), this.isStereoscopicSideBySide = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, void 0)), this.ignoreCameraMaxZ = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, !1)), this.customRenderTargets = ((0, Zx.l)(this, Pp), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new bx.d, this.onProjectionMatrixChangedObservable = new bx.d, this.onAfterCheckInputsObservable = new bx.d, this.onRestoreStateObservable = new bx.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Fx.b, this._postProcesses = new Array, this._activeMeshes = new Ux.i(256), this._globalPosition = Fx.o.Zero(), this._computedViewMatrix = Fx.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Fx.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Fx.d.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.pG().defaultCameraLayerMask, this.pG().addCamera(this), fx && !this.pG().activeCamera && (this.pG().activeCamera = this), this.position = gx, this.renderPassId = this.pG().uN().createRenderPassId(`Camera ${px}`)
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
          return "Ic"
        }
        toString(xx) {
          let px = "Name: " + this.name;
          if (px += ", type: " + this.getClassName(), this.animations)
            for (let gx = 0; gx < this.animations.length; gx++) px += ", animation[0]: " + this.animations[gx].toString(xx);
          return px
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
            for (const px of this._postProcesses)
              if (px && !px.isReady()) return !1;
          return super.isReady(xx)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Fx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Fx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(xx) {
          xx || super._updateCache(), this._cache.position.iJ(this.position), this._cache.upVector.iJ(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const px = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let gx = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === px;
          if (!gx) return !1;
          const Zx = this.uN();
          return this.mode === xx.PERSPECTIVE_CAMERA ? gx = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Zx.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (gx = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Zx.getRenderWidth() && this._cache.renderHeight === Zx.getRenderHeight(), this.oblique && (gx = gx && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), gx
        }
        attachControl(xx, px) {}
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
          for (let px = 0, gx = this._rigCameras.length; px < gx; px++) {
            const xx = this._rigCameras[px],
              gx = xx._rigPostProcess;
            if (gx) {
              "pass" === gx.getEffectName() && (xx.isIntermediate = 0 === this._postProcesses.length), xx._postProcesses = this._postProcesses.slice(0).concat(gx), gx.markTextureDirty()
            } else xx._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !xx.isReusable() && this._postProcesses.indexOf(xx) > -1 ? (zx.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == px || px < 0 ? this._postProcesses.push(xx) : null === this._postProcesses[px] ? this._postProcesses[px] = xx : this._postProcesses.splice(px, 0, xx), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.KPx(), this._postProcesses.indexOf(xx))
        }
        detachPostProcess(xx) {
          const px = this._postProcesses.indexOf(xx); - 1 !== px && (this._postProcesses[px] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.KPx(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Fx.b.Identity()
        }
        getViewMatrix(xx) {
          return !xx && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.pG().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(xx) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== xx && (this._projectionMatrix = xx)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(px) {
          if (this._doNotComputeProjectionMatrix || !px && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const gx = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = gx, this._refreshFrustumPlanes = !0;
          const Zx = this.uN(),
            Px = this.pG(),
            Ux = Zx.cbx;
          if (this.mode === xx.PERSPECTIVE_CAMERA) {
            let px;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Zx.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), px = Px.useRightHandedSystem ? Fx.b.PerspectiveFovRHToRef : Fx.b.PerspectiveFovLHToRef, px(this.fov, Zx.getAspectRatio(this), Ux ? gx : this.minZ, Ux ? this.minZ : gx, this._projectionMatrix, this.fovMode === xx.FOVMODE_VERTICAL_FIXED, Zx.isNDCHalfZRange, this.projectionPlaneTilt, Ux)
          } else {
            const xx = Zx.getRenderWidth() / 2,
              px = Zx.getRenderHeight() / 2;
            Px.useRightHandedSystem ? this.oblique ? Fx.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -px, this.orthoTop ?? px, Ux ? gx : this.minZ, Ux ? this.minZ : gx, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Zx.isNDCHalfZRange) : Fx.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -px, this.orthoTop ?? px, Ux ? gx : this.minZ, Ux ? this.minZ : gx, this._projectionMatrix, Zx.isNDCHalfZRange) : this.oblique ? Fx.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -px, this.orthoTop ?? px, Ux ? gx : this.minZ, Ux ? this.minZ : gx, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Zx.isNDCHalfZRange) : Fx.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -xx, this.orthoRight ?? xx, this.orthoBottom ?? -px, this.orthoTop ?? px, Ux ? gx : this.minZ, Ux ? this.minZ : gx, this._projectionMatrix, Zx.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Zx.getRenderWidth(), this._cache.renderHeight = Zx.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(xx) {
          return (this.radius || (this.target ? Fx.o.Distance(this.position, this.target) : this.position.length())) + xx
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? wx.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = wx.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), px && this.rigCameras.length > 0) {
            let px = !1;
            for (const gx of this.rigCameras) gx._updateFrustumPlanes(), px = px || xx.isInFrustum(gx._frustumPlanes);
            return px
          }
          return xx.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(xx) {
          return this._updateFrustumPlanes(), xx.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, sx.m)("Ray")
        }
        getForwardRayToRef(xx) {
          throw (0, sx.m)("Ray")
        }
        dispose(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.pG().stopAnimation(this), this.pG().removeCamera(this); this._rigCameras.length > 0;) {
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
              const px = this._postProcesses[xx];
              px && px.dispose(this)
            }
          }
          let Zx = this.customRenderTargets.length;
          for (; --Zx >= 0;) this.customRenderTargets[Zx].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.pG().uN().releaseRenderPassId(this.renderPassId), super.dispose(px, gx)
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
        setCameraRigMode(px, gx) {
          if (this.cameraRigMode !== px) {
            for (; this._rigCameras.length > 0;) {
              const xx = this._rigCameras.pop();
              xx && xx.dispose()
            }
            if (this.cameraRigMode = px, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = gx.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== xx.RIG_MODE_NONE) {
              const xx = this.createRigCamera(this.name + "_L", 0);
              xx && (xx._isLeftCamera = !0);
              const px = this.createRigCamera(this.name + "_R", 1);
              px && (px._isRightCamera = !0), xx && px && (this._rigCameras.push(xx), this._rigCameras.push(px))
            }
            this._setRigMode(gx), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(xx) {}
        _getVRProjectionMatrix() {
          return Fx.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.uN().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(xx, px) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[xx] = px, "interaxialDistance" === xx && (this._cameraRigParams.stereoHalfAngle = px / .0637 * (Math.PI / 180))
        }
        createRigCamera(xx, px) {
          return null
        }
        _updateRigCameras() {
          for (let xx = 0; xx < this._rigCameras.length; xx++) this._rigCameras[xx].minZ = this.minZ, this._rigCameras[xx].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[xx].fov = this.fov, this._rigCameras[xx].upVector.iJ(this.upVector);
          this.cameraRigMode === xx.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const xx = lx.e.Serialize(this);
          return xx.uniqueId = this.uniqueId, xx.type = this.getClassName(), this.parent && this.parent._serializeAsParent(xx), this.inputs && this.inputs.serialize(xx), lx.e.AppendSerializedAnimations(this, xx), xx.hI = this.serializeAnimationRanges(), xx.isEnabled = this.isEnabled(), xx
        }
        clone(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Zx = lx.e.Clone(xx.GetConstructorFromName(this.getClassName(), px, this.pG(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Zx.name = px, Zx.parent = gx, this.onClonedObservable.notifyObservers(Zx), Zx
        }
        jxx(xx) {
          const px = Fx.o.Zero();
          return this.getDirectionToRef(xx, px), px
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(xx, px) {
          Fx.o.TransformNormalToRef(xx, this.getWorldMatrix(), px)
        }
        static GetConstructorFromName(px, gx, Zx) {
          let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const bx = fx.b.Construct(px, gx, Zx, {
            interaxial_distance: Px,
            isStereoscopicSideBySide: Ux
          });
          return bx || (() => xx._CreateDefaultParsedCamera(gx, Zx))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let xx = this.pG().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (xx *= -1), xx
        }
      }, (() => {
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xx[Symbol.metadata] ?? null) : void 0;
        px = [(0, Px.H)("position")], gx = [(0, Px.H)("upVector")], kx = [(0, Px.L)()], Ix = [(0, Px.L)()], cx = [(0, Px.L)()], vx = [(0, Px.L)()], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.L)()], ox = [(0, Px.L)()], Lx = [(0, Px.L)()], Tx = [(0, Px.L)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], ex = [(0, Px.L)()], (0, Zx.h)(xx, null, kx, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoLeft" in xx,
            get: xx => xx.orthoLeft
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(xx, null, Ix, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoRight" in xx,
            get: xx => xx.orthoRight
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(xx, null, cx, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoBottom" in xx,
            get: xx => xx.orthoBottom
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(xx, null, vx, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: xx => "orthoTop" in xx,
            get: xx => xx.orthoTop
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(xx, null, nx, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: xx => "inertia" in xx,
            get: xx => xx.inertia
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(xx, null, ox, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: xx => "mode" in xx,
            get: xx => xx.mode
          },
          metadata: Ux
        }, null, yx), (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: xx => "_position" in xx,
            get: xx => xx._position,
            set: (xx, px) => {
              xx._position = px
            }
          },
          metadata: Ux
        }, Dx, Jx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: xx => "_upVector" in xx,
            get: xx => xx._upVector,
            set: (xx, px) => {
              xx._upVector = px
            }
          },
          metadata: Ux
        }, Qx, Kx), (0, Zx.h)(null, null, dx, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: xx => "fov" in xx,
            get: xx => xx.fov,
            set: (xx, px) => {
              xx.fov = px
            }
          },
          metadata: Ux
        }, Wx, tx), (0, Zx.h)(null, null, Yx, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: xx => "projectionPlaneTilt" in xx,
            get: xx => xx.projectionPlaneTilt,
            set: (xx, px) => {
              xx.projectionPlaneTilt = px
            }
          },
          metadata: Ux
        }, Ox, Vx), (0, Zx.h)(null, null, qx, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "minZ" in xx,
            get: xx => xx.minZ,
            set: (xx, px) => {
              xx.minZ = px
            }
          },
          metadata: Ux
        }, Mx, Gx), (0, Zx.h)(null, null, hx, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "maxZ" in xx,
            get: xx => xx.maxZ,
            set: (xx, px) => {
              xx.maxZ = px
            }
          },
          metadata: Ux
        }, Sx, ux), (0, Zx.h)(null, null, Lx, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "layerMask" in xx,
            get: xx => xx.layerMask,
            set: (xx, px) => {
              xx.layerMask = px
            }
          },
          metadata: Ux
        }, ix, rx), (0, Zx.h)(null, null, Tx, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "fovMode" in xx,
            get: xx => xx.fovMode,
            set: (xx, px) => {
              xx.fovMode = px
            }
          },
          metadata: Ux
        }, mx, Ex), (0, Zx.h)(null, null, Cx, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "cameraRigMode" in xx,
            get: xx => xx.cameraRigMode,
            set: (xx, px) => {
              xx.cameraRigMode = px
            }
          },
          metadata: Ux
        }, jx, Rx), (0, Zx.h)(null, null, Hx, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "interaxialDistance" in xx,
            get: xx => xx.interaxialDistance,
            set: (xx, px) => {
              xx.interaxialDistance = px
            }
          },
          metadata: Ux
        }, Ax, xp), (0, Zx.h)(null, null, Bx, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: xx => "isStereoscopicSideBySide" in xx,
            get: xx => xx.isStereoscopicSideBySide,
            set: (xx, px) => {
              xx.isStereoscopicSideBySide = px
            }
          },
          metadata: Ux
        }, pp, gp), (0, Zx.h)(null, null, ex, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "ignoreCameraMaxZ" in xx,
            get: xx => xx.ignoreCameraMaxZ,
            set: (xx, px) => {
              xx.ignoreCameraMaxZ = px
            }
          },
          metadata: Ux
        }, Zp, Pp), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx._CreateDefaultParsedCamera = (xx, px) => {
        throw (0, sx.m)("UniversalCamera")
      }, xx.PERSPECTIVE_CAMERA = 0, xx.ORTHOGRAPHIC_CAMERA = 1, xx.FOVMODE_VERTICAL_FIXED = 0, xx.FOVMODE_HORIZONTAL_FIXED = 1, xx.RIG_MODE_NONE = 0, xx.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, xx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, xx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, xx.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, xx.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, xx.RIG_MODE_VR = 20, xx.RIG_MODE_CUSTOM = 22, xx.ForceAttachControlToAlwaysPreventDefault = !1, xx
    })();

    function cx(xx, px) {
      const gx = xx.type,
        Zx = Ix.GetConstructorFromName(gx, xx.name, px, xx.interaxial_distance, xx.isStereoscopicSideBySide),
        Px = lx.e.Parse(Zx, xx, px);
      if (void 0 !== xx.parentId && (Px._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Px._waitingParentInstanceIndex = xx.parentInstanceIndex), Px.inputs && (Px.inputs.parse(xx), Px._setupInputs()), xx.upVector && (Px.upVector = Fx.o.FromArray(xx.upVector)), Px.setPosition && (Px.position.Egx(0, 0, 0), Px.setPosition(Fx.o.FromArray(xx.position))), xx.target && Px.setTarget && Px.setTarget(Fx.o.FromArray(xx.target)), xx.cameraRigMode) {
        const px = xx.interaxial_distance ? {
          interaxialDistance: xx.interaxial_distance
        } : {};
        Px.setCameraRigMode(xx.cameraRigMode, px)
      }
      if (xx.animations) {
        for (let px = 0; px < xx.animations.length; px++) {
          const gx = xx.animations[px],
            Zx = (0, kx.e)("BABYLON.Animation");
          Zx && Px.animations.push(Zx.Parse(gx))
        }
        fx.b.ParseAnimationRanges(Px, xx, px)
      }
      return xx.autoAnimate && px.beginAnimation(Px, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), void 0 !== xx.isEnabled && Px.pT(xx.isEnabled), Px
    }
    let vx = !1;

    function dx() {
      vx || (vx = !0, Ix.Parse = cx)
    }
  },
  44336: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx) {
        this._cameraPosition = px, this._behavior = gx, this.activeInput = !1, this.speed = 1, this.dxx = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Zx.o, this.rotationAccumulatedPixels = new Zx.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Zx.o.Zero(), this.rotationDeltaCurrentFrame = Zx.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new Zx.o, this.referenceFrameRate = 60, this._rotationVelocity = new Zx.o, this._prevFrameTimeMs = 0, this._scene = xx
      }
      computeCurrentFrameDeltas() {
        const xx = this._scene.uN().getDeltaTime(),
          px = this._getEffectiveDeltaMs(xx);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.dgx(0), this.rotationDeltaCurrentFrame.dgx(0), this.zoomDeltaCurrentFrame = 0, void(xx > 0 && (this._prevFrameTimeMs = xx));
        this.panDeltaCurrentFrame.dgx(0), this.rotationDeltaCurrentFrame.dgx(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Egx(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * px, this.panDeltaCurrentFrame), this._rotationVelocity.Egx(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.Egx(this._rotationVelocity.x * this.speed * this.rotationXSpeed * px, this._rotationVelocity.y * this.speed * this.rotationYSpeed * px, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.dxx * this._zoomSpeedMultiplier) * px, xx > 0 && (this._prevFrameTimeMs = xx), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.dgx(0), this.rotationAccumulatedPixels.dgx(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.dgx(0), this.rotationAccumulatedPixels.dgx(0)
      }
      resetPanVelocity() {
        this._panVelocity.dgx(0), this.panAccumulatedPixels.dgx(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(xx) {
        const px = this._scene.uN().getDeltaTime(),
          gx = this._getEffectiveDeltaMs(px),
          Zx = 1e3 / this.referenceFrameRate;
        return Math.pow(xx, gx / Zx)
      }
      getFrameIndependentInputScale(xx) {
        const px = 1 - xx;
        if (px <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(xx)) / px
      }
      _getEffectiveDeltaMs(xx) {
        return xx > 0 ? xx : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(xx, px, gx) {
        let Zx = xx;
        const Px = this._scene.uN().getDeltaTime(),
          Ux = this._getEffectiveDeltaMs(Px);
        if (0 === Ux) return Zx;
        const bx = this.getFrameIndependentDecay(gx);
        if (Zx *= bx, 0 !== px || this.activeInput) {
          const xx = 1 - gx;
          Zx += px / Ux * (xx > 0 ? (1 - bx) / xx : 1)
        } else Math.abs(Zx) < 1e-6 && (Zx = 0);
        return Zx
      }
    }
  },
  44342: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      constructor(xx, px) {
        this.inputMap = [], this.handlers = xx, this._createDefaultEntries = px, this.resetInputMap()
      }
      resolveInteraction(xx, px) {
        for (const gx of this.inputMap)
          if (gx.source === xx && this._entryMatches(gx, px)) return gx;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(xx, px, gx) {
        const Zx = this.inputMap;
        for (let Px = 0; Px < Zx.length; Px++) {
          const Ux = Zx[Px];
          if (Ux.source === xx && Ux.interaction === px && this._entryConditionsMatch(Ux, gx)) return Ux
        }
      }
      getEntries(xx, px, gx) {
        const Zx = [],
          Px = this.inputMap;
        for (let Ux = 0; Ux < Px.length; Ux++) {
          const bx = Px[Ux];
          bx.source === xx && bx.interaction === px && this._entryConditionsMatch(bx, gx) && Zx.push(bx)
        }
        return Zx
      }
      addEntry(xx) {
        const px = this._entrySpecificity(xx);
        let gx = this.inputMap.length;
        for (let Zx = 0; Zx < this.inputMap.length; Zx++)
          if (this._entrySpecificity(this.inputMap[Zx]) < px) {
            gx = Zx;
            break
          } this.inputMap.splice(gx, 0, xx)
      }
      setInteraction(xx, px, gx) {
        const Zx = this.resolveInteraction(xx, px);
        return Zx && this._entryCoversAllConditionsOf(Zx, px) ? (Zx.interaction = gx, !0) : (this.addEntry({
          source: xx,
          ...px ?? {},
          interaction: gx
        }), !0)
      }
      _entryCoversAllConditionsOf(xx, px) {
        if (!px) return !0;
        const gx = xx;
        for (const Zx of Object.keys(px)) {
          const xx = px[Zx];
          if (void 0 !== xx)
            if ("modifiers" === Zx) {
              const px = gx.modifiers ?? {};
              for (const gx of Object.keys(xx))
                if (void 0 !== xx[gx] && void 0 === px[gx]) return !1
            } else if (void 0 === gx[Zx]) return !1
        }
        return !0
      }
      setInteractions(xx, px, gx) {
        let Zx = 0;
        const Px = this.inputMap;
        for (let Ux = 0; Ux < Px.length; Ux++) {
          const bx = Px[Ux];
          bx.source === xx && this._entryMatches(bx, px) && (bx.interaction = gx, Zx++)
        }
        return Zx
      }
      _entryMatches(xx, px) {
        switch (xx.source) {
          case "pointer":
            return (void 0 === xx.button || xx.button === px?.button) && this._matchModifiers(xx.modifiers, px?.modifiers);
          case "wheel":
            return this._matchModifiers(xx.modifiers, px?.modifiers);
          case "touch":
            return void 0 === xx.touchCount || xx.touchCount === px?.touchCount;
          case "keyboard":
            return (void 0 === xx.key || (Array.isArray(xx.key) ? -1 !== xx.key.indexOf(px?.key ?? -1) : xx.key === px?.key)) && this._matchModifiers(xx.modifiers, px?.modifiers)
        }
      }
      _entryConditionsMatch(xx, px) {
        if (!px) return !0;
        switch (xx.source) {
          case "pointer":
            return (!("button" in px) || xx.button === px.button) && (!("modifiers" in px) || this._entryModifiersMatch(xx.modifiers, px.modifiers));
          case "wheel":
            return !("modifiers" in px) || this._entryModifiersMatch(xx.modifiers, px.modifiers);
          case "touch":
            return !("touchCount" in px) || xx.touchCount === px.touchCount;
          case "keyboard":
            if ("key" in px) {
              if (void 0 === xx.key) return void 0 === px.key;
              if (void 0 === px.key || (Array.isArray(xx.key) ? -1 === xx.key.indexOf(px.key) : xx.key !== px.key)) return !1
            }
            return !("modifiers" in px) || this._entryModifiersMatch(xx.modifiers, px.modifiers)
        }
      }
      _entrySpecificity(xx) {
        let px = 0;
        return "button" in xx && void 0 !== xx.button && px++, "key" in xx && void 0 !== xx.key && px++, "touchCount" in xx && void 0 !== xx.touchCount && px++, "modifiers" in xx && xx.modifiers && px++, px
      }
      _matchModifiers(xx, px) {
        return !xx || (void 0 === xx.ctrl || xx.ctrl === (px?.ctrl ?? !1)) && ((void 0 === xx.shift || xx.shift === (px?.shift ?? !1)) && (void 0 === xx.alt || xx.alt === (px?.alt ?? !1)))
      }
      _entryModifiersMatch(xx, px) {
        if (!px) return !xx;
        return void 0 !== px.ctrl || void 0 !== px.shift || void 0 !== px.alt ? (void 0 === px.ctrl || xx?.ctrl === px.ctrl) && ((void 0 === px.shift || xx?.shift === px.shift) && (void 0 === px.alt || xx?.alt === px.alt)) : !xx || void 0 === xx.ctrl && void 0 === xx.shift && void 0 === xx.alt
      }
    }
  },
  44314: (xx, px, gx) => {
    gx.d(px, {
      c: () => cx,
      e: () => lx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44319),
      bx = gx(40666),
      Fx = gx(40670),
      fx = gx(44333),
      zx = gx(44328),
      kx = gx(44336),
      sx = gx(44342);
    class ax extends kx.e {
      constructor(xx, px, gx) {
        super(xx, px, gx), this.input = new sx.b({
          translate: (xx, px, gx) => {
            this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += px, this.panAccumulatedPixels.z += gx
          },
          rotate: (xx, px) => {
            this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += px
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
    const wx = bx.b.Zero(),
      Nx = bx.d.Identity();
    let lx = (() => {
        var xx;
        let px, gx, zx, kx, sx = Ux.b,
          lx = [],
          Ix = [],
          cx = [],
          vx = [],
          dx = [],
          Yx = [],
          qx = [],
          hx = [];
        return xx = class extends sx {
          get inertia() {
            return this._targetInertia
          }
          set inertia(xx) {
            this._targetInertia = xx, this.movement && (this.movement.panInertia = xx, this.movement.rotationInertia = xx)
          }
          constructor(xx, px, gx) {
            super(xx, px, gx, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new bx.o(0, 0, 0), this.cameraRotation = new bx.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Zx.l)(this, lx, !1), this.rotation = ((0, Zx.l)(this, Ix), (0, Zx.l)(this, cx, void 0)), this.rotationQuaternion = (0, Zx.l)(this, vx), this.speed = (0, Zx.l)(this, dx, 2), this.noRotationConstraint = ((0, Zx.l)(this, Yx), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Fx.e, this._rotationEpsilon = Fx.e, this.lockedTarget = (0, Zx.l)(this, qx, null), this._currentTarget = ((0, Zx.l)(this, hx), bx.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = bx.b.Zero(), this._cameraTransformMatrix = bx.b.Zero(), this._cameraRotationMatrix = bx.b.Zero(), this._transformedReferencePoint = bx.o.Zero(), this._deferredPositionUpdate = new bx.o, this._deferredRotationQuaternionUpdate = new bx.d, this._deferredRotationUpdate = new bx.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = bx.o.Forward(this.pG().useRightHandedSystem), this.rotation = new bx.o(0, this.pG().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new ax(this.pG(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(xx) {
            this.getWorldMatrix();
            const px = bx.i.rN[0],
              gx = bx.i.rN[1];
            return gx.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(gx, px), px.scaleInPlace(xx), this.globalPosition.add(px)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.Egx(0, 0, 0), this.cameraRotation.Egx(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new bx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new bx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new bx.d(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(xx) {
            xx || super._updateCache();
            const px = this._getLockedTargetPosition();
            px ? this._cache.lockedTarget ? this._cache.lockedTarget.iJ(px) : this._cache.lockedTarget = px.clone() : this._cache.lockedTarget = null, this._cache.rotation.iJ(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.iJ(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const xx = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(xx) : !xx) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const xx = this.uN();
            return this.speed * Math.sqrt(xx.getDeltaTime() / (100 * xx.getFps()))
          }
          setTarget(xx) {
            this.upVector.normalize(), this._initialFocalDistance = xx.subtract(this.position).length(), this.position.z === xx.z && (this.position.z += Fx.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.pG().useRightHandedSystem ? bx.b.LookAtRHToRef(this.position, xx, bx.o.UpReadOnly, wx) : bx.b.LookAtLHToRef(this.position, xx, bx.o.UpReadOnly, wx), wx.invert();
            const px = this.rotationQuaternion || Nx;
            bx.d.FromRotationMatrixToRef(wx, px), px.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(bx.i.Matrix[0]), bx.o.TransformNormalToRef(this.cameraDirection, bx.i.Matrix[0], bx.i.rN[0]), this._deferredPositionUpdate.addInPlace(bx.i.rN[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.iJ(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.iJ(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const xx = this.movement,
              px = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            xx.panAccumulatedPixels.addInPlace(this.cameraDirection), xx.rotationAccumulatedPixels.x += this.cameraRotation.x, xx.rotationAccumulatedPixels.y += this.cameraRotation.y, xx.computeCurrentFrameDeltas(), this.cameraDirection.iJ(xx.panDeltaCurrentFrame), this.cameraRotation.set(xx.rotationDeltaCurrentFrame.x, xx.rotationDeltaCurrentFrame.y);
            const gx = this.speed * this._panningEpsilon;
            !px && Math.abs(this.cameraDirection.x) < gx && Math.abs(this.cameraDirection.y) < gx && Math.abs(this.cameraDirection.z) < gx && (this.cameraDirection.dgx(0), xx.resetPanVelocity());
            const Zx = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Px = this._decideIfNeedsToMove(),
              Ux = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.iJ(this.rotation), this._deferredPositionUpdate.iJ(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.iJ(this.rotationQuaternion), Px && this._updatePosition(), Ux) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Zx, this._deferredRotationUpdate.y += this.cameraRotation.y * Zx, !this.noRotationConstraint) {
                const xx = 1.570796;
                this._deferredRotationUpdate.x > xx && (this._deferredRotationUpdate.x = xx), this._deferredRotationUpdate.x < -xx && (this._deferredRotationUpdate.x = -xx)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.iJ(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (bx.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.iJ(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.dgx(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : bx.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return bx.o.TransformNormalToRef(bx.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), bx.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? fx.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (bx.d.FromEulerVectorToRef(this.rotation, Nx), fx.c.Y.rotateByQuaternionToRef(Nx, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(xx, px, gx) {
            if (this.pG().useRightHandedSystem ? bx.b.LookAtRHToRef(xx, px, gx, this._viewMatrix) : bx.b.LookAtLHToRef(xx, px, gx, this._viewMatrix), this.parent) {
              const xx = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(xx, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(px, gx) {
            if (this.cameraRigMode !== Ux.b.RIG_MODE_NONE) {
              const gx = new xx(px, this.position.clone(), this.pG());
              return gx.isRigCamera = !0, gx.rigParent = this, this.cameraRigMode === Ux.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new bx.d), gx._cameraRigParams = {}, gx.rotationQuaternion = new bx.d), gx.mode = this.mode, gx.orthoLeft = this.orthoLeft, gx.orthoRight = this.orthoRight, gx.orthoTop = this.orthoTop, gx.orthoBottom = this.orthoBottom, gx
            }
            return null
          }
          _updateRigCameras() {
            const xx = this._rigCameras[0],
              px = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Ux.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ux.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ux.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Ux.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ux.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const gx = this.cameraRigMode === Ux.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Zx = this.cameraRigMode === Ux.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * gx, xx), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Zx, px);
                break
              }
              case Ux.b.RIG_MODE_VR:
                xx.rotationQuaternion && px.rotationQuaternion && this.rotationQuaternion ? (xx.rotationQuaternion.iJ(this.rotationQuaternion), px.rotationQuaternion.iJ(this.rotationQuaternion)) : (xx.rotation.iJ(this.rotation), px.rotation.iJ(this.rotation)), xx.position.iJ(this.position), px.position.iJ(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(px, gx) {
            this.getTarget().subtractToRef(this.position, xx._TargetFocalPoint), xx._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Zx = xx._TargetFocalPoint.addInPlace(this.position);
            bx.b.TranslationToRef(-Zx.x, -Zx.y, -Zx.z, xx._TargetTransformMatrix), xx._TargetTransformMatrix.multiplyToRef(bx.b.RotationAxis(gx.upVector, px), xx._RigCamTransformMatrix), bx.b.TranslationToRef(Zx.x, Zx.y, Zx.z, xx._TargetTransformMatrix), xx._RigCamTransformMatrix.multiplyToRef(xx._TargetTransformMatrix, xx._RigCamTransformMatrix), bx.o.TransformCoordinatesToRef(this.position, xx._RigCamTransformMatrix, gx.position), gx.setTarget(Zx)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(sx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.H)()], zx = [(0, Px.L)()], kx = [(0, Px.w)("lockedTargetId")], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: xx => "updateUpVectorFromRotation" in xx,
              get: xx => xx.updateUpVectorFromRotation,
              set: (xx, px) => {
                xx.updateUpVectorFromRotation = px
              }
            },
            metadata: Ux
          }, lx, Ix), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: xx => "rotation" in xx,
              get: xx => xx.rotation,
              set: (xx, px) => {
                xx.rotation = px
              }
            },
            metadata: Ux
          }, cx, vx), (0, Zx.h)(null, null, zx, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: xx => "speed" in xx,
              get: xx => xx.speed,
              set: (xx, px) => {
                xx.speed = px
              }
            },
            metadata: Ux
          }, dx, Yx), (0, Zx.h)(null, null, kx, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: xx => "lockedTarget" in xx,
              get: xx => xx.lockedTarget,
              set: (xx, px) => {
                xx.lockedTarget = px
              }
            },
            metadata: Ux
          }, qx, hx), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx._RigCamTransformMatrix = new bx.b, xx._TargetTransformMatrix = new bx.b, xx._TargetFocalPoint = new bx.o, xx
      })(),
      Ix = !1;

    function cx() {
      Ix || (Ix = !0, zx.b.AddNodeConstructor("TargetCamera", ((xx, px) => () => new lx(xx, bx.o.Zero(), px))))
    }
  },
  44068: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(44021);
    let Px = !1;

    function Ux() {
      Px || (Px = !0, Zx.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Zx.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Zx.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Zx.c.prototype.getAspectRatio = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = xx.viewport;
        return this.getRenderWidth(px) * gx.width / (this.getRenderHeight(px) * gx.height)
      }, Zx.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Zx.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44155: (xx, px, gx) => {
    var Zx = gx(44021),
      Px = gx(44160);
    let Ux = !1;
    Ux || (Ux = !0, (0, Px.u)(), Zx.c.prototype._loadFileAsync = async function(xx, px, gx) {
      return await new Promise(((Zx, Px) => {
        this._loadFile(xx, (xx => {
          Zx(xx)
        }), void 0, px, gx, ((xx, px) => {
          Px(px)
        }))
      }))
    })
  },
  44149: (xx, px, gx) => {
    (0, gx(44071).c)()
  },
  44071: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(44021);
    let Px = !1;

    function Ux() {
      Px || (Px = !0, Zx.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Zx.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Zx.c.prototype.createRenderPassId = function(xx) {
        const px = ++Zx.c._RenderPassIdCounter;
        return this._renderPassNames[px] = xx ?? "NONAME", px
      }, Zx.c.prototype.releaseRenderPassId = function(xx) {
        this._renderPassNames[xx] = void 0;
        for (let px = 0; px < this.scenes.length; ++px) {
          const gx = this.scenes[px];
          for (let px = 0; px < gx.meshes.length; ++px) {
            const Zx = gx.meshes[px];
            if (Zx._releaseRenderPassId(xx), Zx.iH)
              for (let px = 0; px < Zx.iH.length; ++px) {
                Zx.iH[px]._removeDrawWrapper(xx)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(xx)
      })
    }
  },
  44195: (xx, px, gx) => {
    var Zx = gx(44202),
      Px = gx(44021);
    let Ux = !1;
    Ux || (Ux = !0, Px.c.GetCompatibleTextureLoader = Zx.e)
  },
  44079: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(43970);
    let Px = !1;

    function Ux() {
      Px || (Px = !0, Zx.ThinEngine.prototype.setAlphaMode = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[gx] === xx) {
          if (!px) {
            const px = 0 === xx;
            this.depthCullingState.depthMask !== px && (this.depthCullingState.depthMask = px)
          }
          return
        }
        const Zx = 0 === xx;
        this._alphaState.setAlphaBlend(!Zx, gx), this._alphaState.setAlphaMode(xx, gx), px || (this.depthCullingState.depthMask = Zx), this._alphaMode[gx] = xx
      })
    }
  },
  44092: (xx, px, gx) => {
    var Zx = gx(43959),
      Px = gx(42401),
      Ux = gx(43970),
      bx = gx(44100),
      Fx = gx(44058);
    class fx extends bx.b {
      setDepthStencilTexture(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(xx, px), !xx) return;
        const gx = this._engine,
          Zx = this._context,
          Px = xx._hardwareTexture;
        if (Px && xx._autoMSAAManagement && this._MSAAFramebuffer) {
          const px = gx._currentFramebuffer;
          gx._bindUnboundFramebuffer(this._MSAAFramebuffer), Zx.framebufferRenderbuffer(Zx.FRAMEBUFFER, (0, Fx.b)(xx.format) ? Zx.DEPTH_STENCIL_ATTACHMENT : Zx.DEPTH_ATTACHMENT, Zx.RENDERBUFFER, Px.getMSAARenderBuffer()), gx._bindUnboundFramebuffer(px)
        }
      }
      constructor(xx, px, gx, Zx, Px) {
        super(xx, px, gx, Zx), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Px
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
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const xx = this._engine,
            px = xx._currentFramebuffer,
            gx = this._context;
          xx._bindUnboundFramebuffer(this._framebuffer), gx.framebufferRenderbuffer(gx.FRAMEBUFFER, gx.DEPTH_STENCIL_ATTACHMENT, gx.RENDERBUFFER, null), gx.framebufferRenderbuffer(gx.FRAMEBUFFER, gx.DEPTH_ATTACHMENT, gx.RENDERBUFFER, null), gx.framebufferRenderbuffer(gx.FRAMEBUFFER, gx.STENCIL_ATTACHMENT, gx.RENDERBUFFER, null), xx._bindUnboundFramebuffer(px), gx.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(xx, px, gx, Zx, Px, Ux)
      }
      shareDepth(xx) {
        super.shareDepth(xx);
        const px = this._context,
          gx = this._depthStencilBuffer,
          Zx = xx._MSAAFramebuffer || xx._framebuffer,
          Px = this._engine;
        xx._depthStencilBuffer && xx._depthStencilBuffer !== gx && px.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = gx;
        const Ux = xx._generateStencilBuffer ? px.DEPTH_STENCIL_ATTACHMENT : px.DEPTH_ATTACHMENT;
        Px._bindUnboundFramebuffer(Zx), px.framebufferRenderbuffer(px.FRAMEBUFFER, Ux, px.RENDERBUFFER, gx), Px._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Px = xx._hardwareTexture;
        if (!Px) return;
        const Ux = this._framebuffer,
          bx = this._engine,
          Fx = bx._currentFramebuffer;
        let fx;
        if (bx._bindUnboundFramebuffer(Ux), bx.dl > 1) {
          const Ux = this._context;
          fx = Ux["COLOR_ATTACHMENT" + px], xx.is2DArray || xx.is3D ? (gx = gx ?? this.layerIndices?.[px] ?? 0, Ux.framebufferTextureLayer(Ux.FRAMEBUFFER, fx, Px.underlyingResource, Zx, gx)) : xx.isCube ? (gx = gx ?? this.faceIndices?.[px] ?? 0, Ux.framebufferTexture2D(Ux.FRAMEBUFFER, fx, Ux.TEXTURE_CUBE_MAP_POSITIVE_X + gx, Px.underlyingResource, Zx)) : Ux.framebufferTexture2D(Ux.FRAMEBUFFER, fx, Ux.TEXTURE_2D, Px.underlyingResource, Zx)
        } else {
          const xx = this._context;
          fx = xx["COLOR_ATTACHMENT" + px + "_WEBGL"];
          const Ux = void 0 !== gx ? xx.TEXTURE_CUBE_MAP_POSITIVE_X + gx : xx.TEXTURE_2D;
          xx.framebufferTexture2D(xx.FRAMEBUFFER, fx, Ux, Px.underlyingResource, Zx)
        }
        if (xx._autoMSAAManagement && this._MSAAFramebuffer) {
          const xx = this._context;
          bx._bindUnboundFramebuffer(this._MSAAFramebuffer), xx.framebufferRenderbuffer(xx.FRAMEBUFFER, fx, xx.RENDERBUFFER, Px.getMSAARenderBuffer())
        }
        bx._bindUnboundFramebuffer(Fx)
      }
      setTexture(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(xx, px, gx), this._bindTextureRenderTarget(xx, px)
      }
      setLayerAndFaceIndices(xx, px) {
        if (super.setLayerAndFaceIndices(xx, px), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const gx = this._attachments?.length ?? this.textures.length;
        for (let Zx = 0; Zx < gx; Zx++) {
          const xx = this.textures[Zx];
          xx && (xx.is2DArray || xx.is3D ? this._bindTextureRenderTarget(xx, Zx, this.layerIndices[Zx]) : xx.isCube ? this._bindTextureRenderTarget(xx, Zx, this.faceIndices[Zx]) : this._bindTextureRenderTarget(xx, Zx))
        }
      }
      setLayerAndFaceIndex() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(xx, px, gx), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Zx = this.textures[xx];
        Zx.is2DArray || Zx.is3D ? this._bindTextureRenderTarget(this.textures[xx], xx, this.layerIndices[xx]) : Zx.isCube && this._bindTextureRenderTarget(this.textures[xx], xx, this.faceIndices[xx])
      }
      resolveMSAATextures() {
        const xx = this._engine,
          px = xx._currentFramebuffer;
        xx._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), xx._bindUnboundFramebuffer(px)
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const px = this._context;
        xx || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (px.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (px.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (px.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(xx)
      }
    }
    let zx = !1;
    zx || (zx = !0, Ux.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(xx, px, gx) {
      const Zx = new fx(xx, px, gx, this, this._gl);
      return this._renderTargetWrapperCache.push(Zx), Zx
    }, Ux.ThinEngine.prototype.createRenderTargetTexture = function(xx, px) {
      const gx = this._createHardwareRenderTargetWrapper(!1, !1, xx);
      let Zx, Px, Ux = !0,
        bx = !1,
        Fx = !1,
        fx = 1;
      void 0 !== px && "object" === typeof px && (Ux = px.generateDepthBuffer ?? !0, bx = !!px.generateStencilBuffer, Fx = !!px.noColorAttachment, Zx = px.colorAttachment, fx = px.samples ?? 1, Px = px.label);
      const zx = Zx || (Fx ? null : this._createInternalTexture(xx, px, !0, 5)),
        kx = xx.width || xx,
        sx = xx.height || xx,
        ax = this._currentFramebuffer,
        wx = this._gl,
        Nx = wx.createFramebuffer();
      if (this._bindUnboundFramebuffer(Nx), gx._depthStencilBuffer = this._setupFramebufferDepthAttachments(bx, Ux, kx, sx), !zx || zx.is2DArray || zx.is3D || wx.framebufferTexture2D(wx.FRAMEBUFFER, wx.COLOR_ATTACHMENT0, wx.TEXTURE_2D, zx._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(ax), gx.label = Px ?? "RenderTargetWrapper", gx._framebuffer = Nx, gx._generateDepthBuffer = Ux, gx._generateStencilBuffer = bx, gx.setTextures(zx), Zx) {
        if (gx._samples = Zx.samples, Zx.samples > 1) {
          const xx = Zx._hardwareTexture.getMSAARenderBuffer(0);
          gx._MSAAFramebuffer = wx.createFramebuffer(), this._bindUnboundFramebuffer(gx._MSAAFramebuffer), wx.framebufferRenderbuffer(wx.FRAMEBUFFER, wx.COLOR_ATTACHMENT0, wx.RENDERBUFFER, xx), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(gx, fx);
      return gx
    }, Ux.ThinEngine.prototype._createDepthStencilTexture = function(xx, px, gx) {
      const Ux = this._gl,
        bx = xx.layers || 0,
        fx = xx.depth || 0;
      let zx = Ux.TEXTURE_2D;
      0 !== bx ? zx = Ux.TEXTURE_2D_ARRAY : 0 !== fx && (zx = Ux.TEXTURE_3D);
      const kx = new Zx.d(this, 12);
      if (kx.label = px.label, !this._caps.depthTextureExtension) return Px.c.Error("Depth texture is not supported by your browser or hardware."), kx;
      const sx = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...px
      };
      if (this._bindTextureDirectly(zx, kx, !0), this._setupDepthStencilTexture(kx, xx, 0 !== sx.comparisonFunction && sx.bilinearFiltering, sx.comparisonFunction, sx.samples), void 0 !== sx.depthTextureFormat) {
        if (15 !== sx.depthTextureFormat && 16 !== sx.depthTextureFormat && 17 !== sx.depthTextureFormat && 13 !== sx.depthTextureFormat && 14 !== sx.depthTextureFormat && 18 !== sx.depthTextureFormat) return Px.c.Error(`Depth texture ${sx.depthTextureFormat} format is not supported.`), kx;
        kx.format = sx.depthTextureFormat
      } else kx.format = sx.generateStencil ? 13 : 16;
      const ax = (0, Fx.b)(kx.format),
        wx = this._getWebGLTextureTypeFromDepthTextureFormat(kx.format),
        Nx = ax ? Ux.DEPTH_STENCIL : Ux.DEPTH_COMPONENT,
        lx = this._getInternalFormatFromDepthTextureFormat(kx.format, !0, ax);
      return kx.is2DArray ? Ux.texImage3D(zx, 0, lx, kx.width, kx.height, bx, 0, Nx, wx, null) : kx.is3D ? Ux.texImage3D(zx, 0, lx, kx.width, kx.height, fx, 0, Nx, wx, null) : Ux.texImage2D(zx, 0, lx, kx.width, kx.height, 0, Nx, wx, null), this._bindTextureDirectly(zx, null), this._internalTexturesCache.push(kx), gx._depthStencilBuffer && (Ux.deleteRenderbuffer(gx._depthStencilBuffer), gx._depthStencilBuffer = null), this._bindUnboundFramebuffer(gx._MSAAFramebuffer ?? gx._framebuffer), gx._generateStencilBuffer = ax, gx._depthStencilTextureWithStencil = ax, gx._depthStencilBuffer = this._setupFramebufferDepthAttachments(gx._generateStencilBuffer, gx._generateDepthBuffer, gx.width, gx.height, gx.samples, kx.format), this._bindUnboundFramebuffer(null), kx
    }, Ux.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(xx, px) {
      if (this.dl < 2 || !xx) return 1;
      if (xx.samples === px) return px;
      const gx = this._gl;
      px = Math.min(px, this.getCaps().maxMSAASamples), xx._depthStencilBuffer && (gx.deleteRenderbuffer(xx._depthStencilBuffer), xx._depthStencilBuffer = null), xx._MSAAFramebuffer && (gx.deleteFramebuffer(xx._MSAAFramebuffer), xx._MSAAFramebuffer = null);
      const Zx = xx.texture?._hardwareTexture;
      if (Zx?.releaseMSAARenderBuffers(), xx.texture && px > 1 && "function" === typeof gx.renderbufferStorageMultisample) {
        const Px = gx.createFramebuffer();
        if (!Px) throw new Error("Unable to create multi sampled framebuffer");
        xx._MSAAFramebuffer = Px, this._bindUnboundFramebuffer(xx._MSAAFramebuffer);
        const Ux = this._createRenderBuffer(xx.texture.width, xx.texture.height, px, -1, this._getRGBABufferInternalSizedFormat(xx.texture.type, xx.texture.format, xx.texture._useSRGBBuffer), gx.COLOR_ATTACHMENT0, !1);
        if (!Ux) throw new Error("Unable to create multi sampled framebuffer");
        Zx?.addMSAARenderBuffer(Ux)
      }
      this._bindUnboundFramebuffer(xx._MSAAFramebuffer ?? xx._framebuffer), xx.texture && (xx.texture.samples = px), xx._samples = px;
      const Px = xx._depthStencilTexture ? xx._depthStencilTexture.format : void 0;
      return xx._depthStencilBuffer = this._setupFramebufferDepthAttachments(xx._generateStencilBuffer, xx._generateDepthBuffer, xx.width, xx.height, px, Px), this._bindUnboundFramebuffer(null), px
    }, Ux.ThinEngine.prototype._setupDepthStencilTexture = function(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Ux = px.width ?? px,
        bx = px.height ?? px,
        Fx = px.layers || 0,
        fx = px.depth || 0;
      xx.baseWidth = Ux, xx.baseHeight = bx, xx.width = Ux, xx.height = bx, xx.is2DArray = Fx > 0, xx.depth = Fx || fx, xx.isReady = !0, xx.samples = Px, xx.generateMipMaps = !1, xx.samplingMode = gx ? 2 : 1, xx.type = 0, xx._comparisonFunction = Zx;
      const zx = this._gl,
        kx = this._getTextureTarget(xx),
        sx = this._getSamplingParameters(xx.samplingMode, !1);
      zx.texParameteri(kx, zx.TEXTURE_MAG_FILTER, sx.mag), zx.texParameteri(kx, zx.TEXTURE_MIN_FILTER, sx.min), zx.texParameteri(kx, zx.TEXTURE_WRAP_S, zx.CLAMP_TO_EDGE), zx.texParameteri(kx, zx.TEXTURE_WRAP_T, zx.CLAMP_TO_EDGE), this.dl > 1 && (0 === Zx ? (zx.texParameteri(kx, zx.TEXTURE_COMPARE_FUNC, 515), zx.texParameteri(kx, zx.TEXTURE_COMPARE_MODE, zx.NONE)) : (zx.texParameteri(kx, zx.TEXTURE_COMPARE_FUNC, Zx), zx.texParameteri(kx, zx.TEXTURE_COMPARE_MODE, zx.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43953: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx.d
    });
    var Zx = gx(43957);
    (0, gx(44079).d)();
    var Px = gx(43970);
    let Ux = !1;
    ! function() {
      if (Ux) return;
      Ux = !0;
      const xx = new WeakMap,
        px = new WeakMap,
        gx = new WeakMap,
        Zx = new WeakMap;
      Px.ThinEngine.prototype.getAlphaToCoverage = function() {
        return xx.get(this) ?? !1
      }, Px.ThinEngine.prototype.setAlphaToCoverage = function(gx) {
        (xx.get(this) !== gx || this._gl && px.get(this) !== this._gl) && (xx.set(this, gx), this._gl && (gx ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), px.set(this, this._gl)))
      }, Object.defineProperty(Px.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Zx.get(this) !== this._gl && (gx.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Zx.set(this, this._gl)), gx.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var bx = gx(43959),
      Fx = gx(42401),
      fx = gx(44051);
    let zx = !1;
    ! function() {
      function xx(xx, px, gx, Zx) {
        let Px, Ux = 1;
        1 === Zx ? Px = new Float32Array(px * gx * 4) : 2 === Zx ? (Px = new Uint16Array(px * gx * 4), Ux = 15360) : Px = 7 === Zx ? new Uint32Array(px * gx * 4) : new Uint8Array(px * gx * 4);
        for (let bx = 0; bx < px; bx++)
          for (let Zx = 0; Zx < gx; Zx++) {
            const gx = 3 * (Zx * px + bx),
              Fx = 4 * (Zx * px + bx);
            Px[Fx + 0] = xx[gx + 0], Px[Fx + 1] = xx[gx + 1], Px[Fx + 2] = xx[gx + 2], Px[Fx + 3] = Ux
          }
        return Px
      }

      function px(xx) {
        return function(px, gx, Zx, Px, Ux, Fx, fx, zx) {
          let kx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const ax = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            wx = xx ? 10 : 11,
            Nx = new bx.d(this, wx);
          Nx.baseWidth = gx, Nx.baseHeight = Zx, Nx.baseDepth = Px, Nx.width = gx, Nx.height = Zx, Nx.depth = Px, Nx.format = Ux, Nx.type = sx, Nx.generateMipMaps = Fx, Nx.samplingMode = zx, xx ? Nx.is3D = !0 : Nx.is2DArray = !0, this._doNotHandleContextLost || (Nx._bufferView = px), xx ? this.updateRawTexture3D(Nx, px, Ux, fx, kx, sx) : this.updateRawTexture2DArray(Nx, px, Ux, fx, kx, sx), this._bindTextureDirectly(ax, Nx, !0);
          const lx = this._getSamplingParameters(zx, Fx);
          return this._gl.texParameteri(ax, this._gl.TEXTURE_MAG_FILTER, lx.mag), this._gl.texParameteri(ax, this._gl.TEXTURE_MIN_FILTER, lx.min), Fx && this._gl.generateMipmap(ax), this._bindTextureDirectly(ax, null), this._internalTexturesCache.push(Nx), Nx
        }
      }

      function gx(xx) {
        return function(px, gx, Zx, Px) {
          let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Fx = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            fx = this._getWebGLTextureType(bx),
            zx = this._getInternalFormat(Zx),
            kx = this._getRGBABufferInternalSizedFormat(bx, Zx);
          this._bindTextureDirectly(Fx, px, !0), this._unpackFlipY(void 0 === Px || !!Px), this._doNotHandleContextLost || (px._bufferView = gx, px.format = Zx, px.invertY = Px, px._compression = Ux), px.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ux && gx ? this._gl.compressedTexImage3D(Fx, 0, this.getCaps().s3tc[Ux], px.width, px.height, px.depth, 0, gx) : this._gl.texImage3D(Fx, 0, kx, px.width, px.height, px.depth, 0, zx, fx, gx), px.generateMipMaps && this._gl.generateMipmap(Fx), this._bindTextureDirectly(Fx, null), px.isReady = !0
        }
      }
      zx || (zx = !0, Px.ThinEngine.prototype.updateRawTexture = function(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!xx) return;
        const Fx = this._getRGBABufferInternalSizedFormat(Ux, gx, bx),
          fx = this._getInternalFormat(gx),
          zx = this._getWebGLTextureType(Ux);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, xx, !0), this._unpackFlipY(void 0 === Zx || !!Zx), this._doNotHandleContextLost || (xx._bufferView = px, xx.format = gx, xx.type = Ux, xx.invertY = Zx, xx._compression = Px), xx.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Px && px ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Px], xx.width, xx.height, 0, px) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Fx, xx.width, xx.height, 0, fx, zx, px), xx.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), xx.isReady = !0
      }, Px.ThinEngine.prototype.createRawTexture = function(xx, px, gx, Zx, Px, Ux, Fx) {
        let fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          kx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const sx = new bx.d(this, 3);
        sx.baseWidth = px, sx.baseHeight = gx, sx.width = px, sx.height = gx, sx.format = Zx, sx.generateMipMaps = Px, sx.samplingMode = Fx, sx.invertY = Ux, sx._compression = fx, sx.type = zx, sx._useSRGBBuffer = this._getUseSRGBBuffer(kx, !Px), this._doNotHandleContextLost || (sx._bufferView = xx), this.updateRawTexture(sx, xx, Zx, Ux, fx, zx, sx._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, sx, !0);
        const ax = this._getSamplingParameters(Fx, Px);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ax.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ax.min), Px && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(sx), sx
      }, Px.ThinEngine.prototype.createRawCubeTexture = function(xx, px, gx, Zx, Px, Ux, zx) {
        let kx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const sx = this._gl,
          ax = new bx.d(this, 8);
        ax.isCube = !0, ax.format = gx, ax.type = Zx, this._doNotHandleContextLost || (ax._bufferViewArray = xx);
        const wx = this._getWebGLTextureType(Zx);
        let Nx = this._getInternalFormat(gx);
        Nx === sx.RGB && (Nx = sx.RGBA), wx !== sx.FLOAT || this._caps.textureFloatLinearFiltering ? wx !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? wx !== sx.FLOAT || this._caps.textureFloatRender ? wx !== sx.HALF_FLOAT || this._caps.colorBufferFloat || (Px = !1, Fx.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Px = !1, Fx.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Px = !1, zx = 1, Fx.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Px = !1, zx = 1, Fx.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const lx = px,
          Ix = lx;
        ax.width = lx, ax.height = Ix, ax.invertY = Ux, ax._compression = kx;
        if (!this.needPOTTextures || (0, fx.h)(ax.width) && (0, fx.h)(ax.height) || (Px = !1), xx) this.updateRawCubeTexture(ax, xx, gx, Zx, Ux, kx);
        else {
          const xx = this._getRGBABufferInternalSizedFormat(Zx),
            px = 0;
          this._bindTextureDirectly(sx.TEXTURE_CUBE_MAP, ax, !0);
          for (let gx = 0; gx < 6; gx++) kx ? sx.compressedTexImage2D(sx.TEXTURE_CUBE_MAP_POSITIVE_X + gx, px, this.getCaps().s3tc[kx], ax.width, ax.height, 0, void 0) : sx.texImage2D(sx.TEXTURE_CUBE_MAP_POSITIVE_X + gx, px, xx, ax.width, ax.height, 0, Nx, wx, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ax, !0), xx && Px && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const cx = this._getSamplingParameters(zx, Px);
        return sx.texParameteri(sx.TEXTURE_CUBE_MAP, sx.TEXTURE_MAG_FILTER, cx.mag), sx.texParameteri(sx.TEXTURE_CUBE_MAP, sx.TEXTURE_MIN_FILTER, cx.min), sx.texParameteri(sx.TEXTURE_CUBE_MAP, sx.TEXTURE_WRAP_S, sx.CLAMP_TO_EDGE), sx.texParameteri(sx.TEXTURE_CUBE_MAP, sx.TEXTURE_WRAP_T, sx.CLAMP_TO_EDGE), this._bindTextureDirectly(sx.TEXTURE_CUBE_MAP, null), ax.generateMipMaps = Px, ax.samplingMode = zx, ax.isReady = !0, ax
      }, Px.ThinEngine.prototype.updateRawCubeTexture = function(px, gx, Zx, Px, Ux) {
        let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        px._bufferViewArray = gx, px.format = Zx, px.type = Px, px.invertY = Ux, px._compression = bx;
        const zx = this._gl,
          kx = this._getWebGLTextureType(Px);
        let sx = this._getInternalFormat(Zx);
        const ax = this._getRGBABufferInternalSizedFormat(Px);
        let wx = !1;
        sx === zx.RGB && (sx = zx.RGBA, wx = !0), this._bindTextureDirectly(zx.TEXTURE_CUBE_MAP, px, !0), this._unpackFlipY(void 0 === Ux || !!Ux), px.width % 4 !== 0 && zx.pixelStorei(zx.UNPACK_ALIGNMENT, 1);
        for (let fx = 0; fx < 6; fx++) {
          let Zx = gx[fx];
          bx ? zx.compressedTexImage2D(zx.TEXTURE_CUBE_MAP_POSITIVE_X + fx, Fx, this.getCaps().s3tc[bx], px.width, px.height, 0, Zx) : (wx && (Zx = xx(Zx, px.width, px.height, Px)), zx.texImage2D(zx.TEXTURE_CUBE_MAP_POSITIVE_X + fx, Fx, ax, px.width, px.height, 0, sx, kx, Zx))
        }(!this.needPOTTextures || (0, fx.h)(px.width) && (0, fx.h)(px.height)) && px.generateMipMaps && 0 === Fx && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), px.isReady = !0
      }, Px.ThinEngine.prototype.createRawCubeTextureFromUrl = function(px, gx, Zx, Px, Ux, bx, Fx, fx) {
        let zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          kx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          sx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          ax = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const wx = this._gl,
          Nx = this.createRawCubeTexture(null, Zx, Px, Ux, !bx, ax, sx, null);
        gx?.addPendingData(Nx), Nx.url = px, Nx.isReady = !1, this._internalTexturesCache.push(Nx);
        const lx = (xx, px) => {
            gx?.removePendingData(Nx), kx && kx(xx ? xx.status + " " + xx.statusText : "Failed to parse texture data", px)
          },
          Ix = async px => {
            if (!Nx._hardwareTexture) return;
            const Zx = Fx(px);
            if (!Zx) return;
            const bx = Zx instanceof Promise ? await Zx : Zx,
              kx = Nx.width;
            if (fx) {
              const px = this._getWebGLTextureType(Ux);
              let gx = this._getInternalFormat(Px);
              const Zx = this._getRGBABufferInternalSizedFormat(Ux);
              let Fx = !1;
              gx === wx.RGB && (gx = wx.RGBA, Fx = !0), this._bindTextureDirectly(wx.TEXTURE_CUBE_MAP, Nx, !0), this._unpackFlipY(!1);
              const zx = fx(bx);
              for (let Px = 0; Px < zx.length; Px++) {
                const bx = kx >> Px;
                for (let fx = 0; fx < 6; fx++) {
                  let kx = zx[Px][fx];
                  Fx && (kx = xx(kx, bx, bx, Ux)), wx.texImage2D(fx, Px, Zx, bx, bx, 0, gx, px, kx)
                }
              }
              this._bindTextureDirectly(wx.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Nx, bx, Px, Ux, ax);
            Nx.isReady = !0, gx?.removePendingData(Nx), Nx.onLoadedObservable.notifyObservers(Nx), Nx.onLoadedObservable.clear(), zx && zx()
          };
        return this._loadFile(px, (xx => {
          Ix(xx).catch((xx => {
            lx(void 0, xx)
          }))
        }), void 0, gx?.offlineProvider, !0, lx), Nx
      }, Px.ThinEngine.prototype.createRawTexture2DArray = px(!1), Px.ThinEngine.prototype.createRawTexture3D = px(!0), Px.ThinEngine.prototype.updateRawTexture2DArray = gx(!1), Px.ThinEngine.prototype.updateRawTexture3D = gx(!0))
    }();
    var kx = gx(43995);
    let sx = !1;
    sx || (sx = !0, Px.ThinEngine.prototype._readTexturePixelsSync = function(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        zx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const sx = this._gl;
      if (!sx) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const xx = sx.createFramebuffer();
        if (!xx) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = xx
      }
      sx.bindFramebuffer(sx.FRAMEBUFFER, this._dummyFramebuffer), Zx > -1 && (xx.is2DArray || xx.is3D) ? sx.framebufferTextureLayer(sx.FRAMEBUFFER, sx.COLOR_ATTACHMENT0, xx._hardwareTexture?.underlyingResource, Px, Zx) : Zx > -1 ? sx.framebufferTexture2D(sx.FRAMEBUFFER, sx.COLOR_ATTACHMENT0, sx.TEXTURE_CUBE_MAP_POSITIVE_X + Zx, xx._hardwareTexture?.underlyingResource, Px) : sx.framebufferTexture2D(sx.FRAMEBUFFER, sx.COLOR_ATTACHMENT0, sx.TEXTURE_2D, xx._hardwareTexture?.underlyingResource, Px);
      let ax = void 0 !== xx.type ? this._getWebGLTextureType(xx.type) : sx.UNSIGNED_BYTE;
      return Fx ? Ux || (Ux = (0, kx.p)(xx.type, 4 * px * gx)) : ax === sx.UNSIGNED_BYTE ? (Ux || (Ux = new Uint8Array(4 * px * gx)), ax = sx.UNSIGNED_BYTE) : (Ux || (Ux = new Float32Array(4 * px * gx)), ax = sx.FLOAT), bx && this.flushFramebuffer(), sx.readPixels(fx, zx, px, gx, sx.RGBA, ax, Ux), sx.bindFramebuffer(sx.FRAMEBUFFER, this._currentFramebuffer), Ux
    }, Px.ThinEngine.prototype._readTexturePixels = function(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        zx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx))
    }), (0, gx(44085).d)();
    let ax = !1;
    ax || (ax = !0, Px.ThinEngine.prototype._createDepthStencilCubeTexture = function(xx, px) {
      const gx = new bx.d(this, 12);
      if (gx.isCube = !0, 1 === this.dl) return Fx.c.Error("Depth cube texture is not supported by WebGL 1."), gx;
      const Zx = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...px
        },
        Px = this._gl;
      this._bindTextureDirectly(Px.TEXTURE_CUBE_MAP, gx, !0), this._setupDepthStencilTexture(gx, xx, Zx.bilinearFiltering, Zx.comparisonFunction);
      for (let Ux = 0; Ux < 6; Ux++) Zx.generateStencil ? Px.texImage2D(Px.TEXTURE_CUBE_MAP_POSITIVE_X + Ux, 0, Px.DEPTH24_STENCIL8, xx, xx, 0, Px.DEPTH_STENCIL, Px.UNSIGNED_INT_24_8, null) : Px.texImage2D(Px.TEXTURE_CUBE_MAP_POSITIVE_X + Ux, 0, Px.DEPTH_COMPONENT24, xx, xx, 0, Px.DEPTH_COMPONENT, Px.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Px.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(gx), gx
    }, Px.ThinEngine.prototype._setCubeMapTextureParams = function(xx, px, gx) {
      const Zx = this._gl;
      Zx.texParameteri(Zx.TEXTURE_CUBE_MAP, Zx.TEXTURE_MAG_FILTER, Zx.LINEAR), Zx.texParameteri(Zx.TEXTURE_CUBE_MAP, Zx.TEXTURE_MIN_FILTER, px ? Zx.LINEAR_MIPMAP_LINEAR : Zx.LINEAR), Zx.texParameteri(Zx.TEXTURE_CUBE_MAP, Zx.TEXTURE_WRAP_S, Zx.CLAMP_TO_EDGE), Zx.texParameteri(Zx.TEXTURE_CUBE_MAP, Zx.TEXTURE_WRAP_T, Zx.CLAMP_TO_EDGE), xx.samplingMode = px ? 3 : 2, px && this.getCaps().textureMaxLevel && void 0 !== gx && gx > 0 && (Zx.texParameteri(Zx.TEXTURE_CUBE_MAP, Zx.TEXTURE_MAX_LEVEL, gx), xx._maxLodLevel = gx), this._bindTextureDirectly(Zx.TEXTURE_CUBE_MAP, null)
    }, Px.ThinEngine.prototype.createCubeTexture = function(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bx = arguments.length > 6 ? arguments[6] : void 0,
        zx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        kx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        ax = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        wx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Nx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        lx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Ix = this._gl;
      return this.createCubeTextureBase(xx, px, gx, !!Zx, Px, Ux, bx, zx, kx, sx, ax, wx, (xx => this._bindTextureDirectly(Ix.TEXTURE_CUBE_MAP, xx, !0)), ((xx, px) => {
        const gx = this.needPOTTextures ? (0, fx.g)(px[0].width, this._caps.maxCubemapTextureSize) : px[0].width,
          Ux = gx,
          zx = [Ix.TEXTURE_CUBE_MAP_POSITIVE_X, Ix.TEXTURE_CUBE_MAP_POSITIVE_Y, Ix.TEXTURE_CUBE_MAP_POSITIVE_Z, Ix.TEXTURE_CUBE_MAP_NEGATIVE_X, Ix.TEXTURE_CUBE_MAP_NEGATIVE_Y, Ix.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Ix.TEXTURE_CUBE_MAP, xx, !0), this._unpackFlipY(!1);
        const kx = bx ? this._getInternalFormat(bx, xx._useSRGBBuffer) : xx._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Ix.RGBA;
        let sx = bx ? this._getInternalFormat(bx) : Ix.RGBA;
        xx._useSRGBBuffer && 1 === this.dl && (sx = kx);
        for (let Zx = 0; Zx < zx.length; Zx++)
          if (px[Zx].width !== gx || px[Zx].height !== Ux) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Fx.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = gx, this._workingCanvas.height = Ux, this._workingContext.drawImage(px[Zx], 0, 0, px[Zx].width, px[Zx].height, 0, 0, gx, Ux), Ix.texImage2D(zx[Zx], 0, kx, sx, Ix.UNSIGNED_BYTE, this._workingCanvas)
          } else Ix.texImage2D(zx[Zx], 0, kx, sx, Ix.UNSIGNED_BYTE, px[Zx]);
        Zx || Ix.generateMipmap(Ix.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(xx, !Zx), xx.width = gx, xx.height = Ux, xx.isReady = !0, bx && (xx.format = bx), xx.onLoadedObservable.notifyObservers(xx), xx.onLoadedObservable.clear(), Px && Px()
      }), !!Nx, lx)
    }, Px.ThinEngine.prototype.generateMipMapsForCubemap = function(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx.generateMipMaps) {
        const gx = this._gl;
        this._bindTextureDirectly(gx.TEXTURE_CUBE_MAP, xx, !0), gx.generateMipmap(gx.TEXTURE_CUBE_MAP), px && this._bindTextureDirectly(gx.TEXTURE_CUBE_MAP, null)
      }
    });
    gx(44092);
    let wx = !1;
    wx || (wx = !0, Px.ThinEngine.prototype.setDepthStencilTexture = function(xx, px, gx, Zx) {
      void 0 !== xx && (px && (this._boundUniforms[xx] = px), gx && gx.depthStencilTexture ? this._setTexture(xx, gx, !1, !0, Zx) : this._setTexture(xx, null, void 0, void 0, Zx))
    });
    let Nx = !1;
    Nx || (Nx = !0, Px.ThinEngine.prototype.createRenderTargetCubeTexture = function(xx, px) {
      const gx = this._createHardwareRenderTargetWrapper(!1, !0, xx),
        Zx = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...px
        };
      Zx.generateStencilBuffer = Zx.generateDepthBuffer && Zx.generateStencilBuffer, (1 !== Zx.type || this._caps.textureFloatLinearFiltering) && (2 !== Zx.type || this._caps.textureHalfFloatLinearFiltering) || (Zx.samplingMode = 1);
      const Px = this._gl,
        Ux = new bx.d(this, 5);
      this._bindTextureDirectly(Px.TEXTURE_CUBE_MAP, Ux, !0);
      const fx = this._getSamplingParameters(Zx.samplingMode, Zx.generateMipMaps);
      1 !== Zx.type || this._caps.textureFloat || (Zx.type = 0, Fx.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Px.texParameteri(Px.TEXTURE_CUBE_MAP, Px.TEXTURE_MAG_FILTER, fx.mag), Px.texParameteri(Px.TEXTURE_CUBE_MAP, Px.TEXTURE_MIN_FILTER, fx.min), Px.texParameteri(Px.TEXTURE_CUBE_MAP, Px.TEXTURE_WRAP_S, Px.CLAMP_TO_EDGE), Px.texParameteri(Px.TEXTURE_CUBE_MAP, Px.TEXTURE_WRAP_T, Px.CLAMP_TO_EDGE);
      for (let bx = 0; bx < 6; bx++) Px.texImage2D(Px.TEXTURE_CUBE_MAP_POSITIVE_X + bx, 0, this._getRGBABufferInternalSizedFormat(Zx.type, Zx.format), xx, xx, 0, this._getInternalFormat(Zx.format), this._getWebGLTextureType(Zx.type), null);
      const zx = Px.createFramebuffer();
      return this._bindUnboundFramebuffer(zx), gx._depthStencilBuffer = this._setupFramebufferDepthAttachments(Zx.generateStencilBuffer, Zx.generateDepthBuffer, xx, xx), Zx.generateMipMaps && Px.generateMipmap(Px.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Px.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), gx._framebuffer = zx, gx._generateDepthBuffer = Zx.generateDepthBuffer, gx._generateStencilBuffer = Zx.generateStencilBuffer, Ux.width = xx, Ux.height = xx, Ux.isReady = !0, Ux.isCube = !0, Ux.samples = 1, Ux.generateMipMaps = Zx.generateMipMaps, Ux.samplingMode = Zx.samplingMode, Ux.type = Zx.type, Ux.format = Zx.format, this._internalTexturesCache.push(Ux), gx.setTextures(Ux), gx
    });
    var lx = gx(44107),
      Ix = gx(44114);
    let cx = !1;
    cx || (cx = !0, Px.ThinEngine.prototype.createPrefilteredCubeTexture = function(xx, px, Zx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        zx = arguments.length > 6 ? arguments[6] : void 0,
        kx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        sx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ax = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(xx, px, null, !1, (async xx => {
        if (!xx) return void(Ux && Ux(null));
        const fx = xx.texture;
        if (sx ? xx.info.sphericalPolynomial && (fx._sphericalPolynomial = xx.info.sphericalPolynomial) : fx._sphericalPolynomial = fx._sphericalPolynomial ?? new lx.c, fx._source = 9, this.getCaps().textureLOD) return void(Ux && Ux(fx));
        const zx = this._gl,
          kx = xx.width;
        if (!kx) return;
        const {
          DDSTools: ax
        } = await gx.e(666).then((() => gx(57185))), wx = [];
        for (let gx = 0; gx < 3; gx++) {
          const Ux = 1 - gx / 2,
            sx = Px,
            Nx = Math.log2(kx) * Zx + Px,
            lx = sx + (Nx - sx) * Ux,
            cx = Math.round(Math.min(Math.max(lx, 0), Nx)),
            vx = new bx.d(this, 2);
          if (vx.type = fx.type, vx.format = fx.format, vx.width = Math.pow(2, Math.max(Math.log2(kx) - cx, 0)), vx.height = vx.width, vx.isCube = !0, vx._cachedWrapU = 0, vx._cachedWrapV = 0, this._bindTextureDirectly(zx.TEXTURE_CUBE_MAP, vx, !0), vx.samplingMode = 2, zx.texParameteri(zx.TEXTURE_CUBE_MAP, zx.TEXTURE_MAG_FILTER, zx.LINEAR), zx.texParameteri(zx.TEXTURE_CUBE_MAP, zx.TEXTURE_MIN_FILTER, zx.LINEAR), zx.texParameteri(zx.TEXTURE_CUBE_MAP, zx.TEXTURE_WRAP_S, zx.CLAMP_TO_EDGE), zx.texParameteri(zx.TEXTURE_CUBE_MAP, zx.TEXTURE_WRAP_T, zx.CLAMP_TO_EDGE), xx.isDDS) {
            const px = xx.info,
              gx = xx.data;
            this._unpackFlipY(px.isCompressed), ax.UploadDDSLevels(this, vx, gx, px, !0, 6, cx)
          } else Fx.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(zx.TEXTURE_CUBE_MAP, null);
          const dx = new Ix.d(px);
          dx._isCube = !0, dx._texture = vx, vx.isReady = !0, wx.push(dx)
        }
        fx._lodTextureHigh = wx[2], fx._lodTextureMid = wx[1], fx._lodTextureLow = wx[0], Ux && Ux(fx)
      }), fx, zx, kx, sx, Zx, Px, null, void 0, !1, ax)
    });
    var vx = gx(44041);
    let dx = !1;
    dx || (dx = !0, Px.ThinEngine.prototype.createUniformBuffer = function(xx, px) {
      const gx = this._gl.createBuffer();
      if (!gx) throw new Error("Unable to create uniform buffer");
      const Zx = new vx.c(gx);
      return this.bindUniformBuffer(Zx), xx instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, xx, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(xx), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Zx.references = 1, Zx
    }, Px.ThinEngine.prototype.createDynamicUniformBuffer = function(xx, px) {
      const gx = this._gl.createBuffer();
      if (!gx) throw new Error("Unable to create dynamic uniform buffer");
      const Zx = new vx.c(gx);
      return this.bindUniformBuffer(Zx), xx instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, xx, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(xx), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Zx.references = 1, Zx
    }, Px.ThinEngine.prototype.updateUniformBuffer = function(xx, px, gx, Zx) {
      this.bindUniformBuffer(xx), void 0 === gx && (gx = 0), void 0 === Zx ? px instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, gx, px) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, gx, new Float32Array(px)) : px instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, px.subarray(gx, gx + Zx)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(px).subarray(gx, gx + Zx)), this.bindUniformBuffer(null)
    }, Px.ThinEngine.prototype.bindUniformBuffer = function(xx) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, xx ? xx.underlyingResource : null)
    }, Px.ThinEngine.prototype.bindUniformBufferBase = function(xx, px, gx) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, px, xx ? xx.underlyingResource : null)
    }, Px.ThinEngine.prototype.bindUniformBlock = function(xx, px, gx) {
      const Zx = xx.program,
        Px = this._gl.getUniformBlockIndex(Zx, px);
      4294967295 !== Px && this._gl.uniformBlockBinding(Zx, Px, gx)
    });
    var Yx = gx(43985),
      qx = gx(44021);
    let hx = !1;
    hx || (hx = !0, qx.c.prototype.displayLoadingUI = function() {
      if (!(0, Yx.o)()) return;
      const xx = this.loadingScreen;
      xx && xx.displayLoadingUI()
    }, qx.c.prototype.hideLoadingUI = function() {
      if (!(0, Yx.o)()) return;
      const xx = this._loadingScreen;
      xx && xx.hideLoadingUI()
    }, Object.defineProperty(qx.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = qx.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(xx) {
        this._loadingScreen = xx
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(qx.c.prototype, "loadingUIText", {
      set: function(xx) {
        this.loadingScreen.loadingUIText = xx
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(qx.c.prototype, "loadingUIBackgroundColor", {
      set: function(xx) {
        this.loadingScreen.loadingUIBackgroundColor = xx
      },
      enumerable: !0,
      configurable: !0
    })), (0, gx(44068).c)();
    let nx = !1;
    nx || (nx = !0, qx.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, qx.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, qx.c.prototype.setDepthFunction = function(xx) {
      this._depthCullingState.depthFunc = xx
    }, qx.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, qx.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, qx.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, qx.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, qx.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, qx.c.prototype.setDepthWrite = function(xx) {
      this._depthCullingState.depthMask = xx
    }, qx.c.prototype.setAlphaConstants = function(xx, px, gx, Zx) {
      this._alphaState.setAlphaBlendConstants(xx, px, gx, Zx)
    }, qx.c.prototype.getAlphaMode = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[xx]
    }, qx.c.prototype.getAlphaEquation = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[xx]
    });
    let ox = !1;
    ox || (ox = !0, qx.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, qx.c.prototype.setStencilBuffer = function(xx) {
      this._stencilState.stencilTest = xx
    }, qx.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, qx.c.prototype.setStencilMask = function(xx) {
      this._stencilState.stencilMask = xx
    }, qx.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, qx.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, qx.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, qx.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, qx.c.prototype.setStencilFunction = function(xx) {
      this._stencilState.stencilFunc = xx
    }, qx.c.prototype.setStencilBackFunction = function(xx) {
      this._stencilState.stencilBackFunc = xx
    }, qx.c.prototype.setStencilFunctionReference = function(xx) {
      this._stencilState.stencilFuncRef = xx
    }, qx.c.prototype.setStencilFunctionMask = function(xx) {
      this._stencilState.stencilFuncMask = xx
    }, qx.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, qx.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, qx.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, qx.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, qx.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, qx.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, qx.c.prototype.setStencilOperationFail = function(xx) {
      this._stencilState.stencilOpStencilFail = xx
    }, qx.c.prototype.setStencilBackOperationFail = function(xx) {
      this._stencilState.stencilBackOpStencilFail = xx
    }, qx.c.prototype.setStencilOperationDepthFail = function(xx) {
      this._stencilState.stencilOpDepthFail = xx
    }, qx.c.prototype.setStencilBackOperationDepthFail = function(xx) {
      this._stencilState.stencilBackOpDepthFail = xx
    }, qx.c.prototype.setStencilOperationPass = function(xx) {
      this._stencilState.stencilOpStencilDepthPass = xx
    }, qx.c.prototype.setStencilBackOperationPass = function(xx) {
      this._stencilState.stencilBackOpStencilDepthPass = xx
    }, qx.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, qx.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    gx(44149);
    let Lx = !1;
    Lx || (Lx = !0, qx.c.prototype.createDepthStencilTexture = function(xx, px, gx) {
      if (px.isCube) {
        const gx = xx.width || xx;
        return this._createDepthStencilCubeTexture(gx, px)
      }
      return this._createDepthStencilTexture(xx, px, gx)
    });
    gx(44155), gx(44195);
    let Tx = !1;
    Tx || (Tx = !0, Px.ThinEngine.prototype.enableScissor = function(xx, px, gx, Zx) {
      const Px = this._gl;
      Px.enable(Px.SCISSOR_TEST), Px.scissor(xx, px, gx, Zx)
    }, Px.ThinEngine.prototype.disableScissor = function() {
      const xx = this._gl;
      xx.disable(xx.SCISSOR_TEST)
    })
  },
  43957: (xx, px, gx) => {
    gx.d(px, {
      d: () => qx
    });
    var Zx = gx(43959),
      Px = gx(40687),
      Ux = gx(43970),
      bx = gx(44025);
    class Fx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new fx(xx)
      }
      sampleFrame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const px = xx - this._lastFrameTimeMs;
            this._rollingFrameTime.add(px)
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
    class fx {
      constructor(xx) {
        this._samples = new Array(xx), this.reset()
      }
      add(xx) {
        let px;
        if (this.isSaturated()) {
          const xx = this._samples[this._pos];
          px = xx - this.average, this.average -= px / (this._sampleCount - 1), this._m2 -= px * (xx - this.average)
        } else this._sampleCount++;
        px = xx - this.average, this.average += px / this._sampleCount, this._m2 += px * (xx - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = xx, this._pos++, this._pos %= this._samples.length
      }
      history(xx) {
        if (xx >= this._sampleCount || xx >= this._samples.length) return 0;
        const px = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(px - xx)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(xx) {
        const px = this._samples.length;
        return (xx % px + px) % px
      }
    }
    var zx = gx(44041),
      kx = gx(42401),
      sx = gx(44053),
      ax = gx(44021),
      wx = gx(43985);

    function Nx(xx) {
      const px = function(xx) {
        if (!(0, wx.h)() || !document.body) return null;
        const px = document.createElement("span");
        px.textContent = "Hg", px.style.font = xx;
        const gx = document.createElement("div");
        gx.style.display = "inline-block", gx.style.width = "1px", gx.style.height = "0px", gx.style.verticalAlign = "bottom";
        const Zx = document.createElement("div");
        let Px, Ux;
        Zx.style.whiteSpace = "nowrap", Zx.appendChild(px), Zx.appendChild(gx), document.body.appendChild(Zx);
        try {
          Ux = gx.getBoundingClientRect().top - px.getBoundingClientRect().top, gx.style.verticalAlign = "baseline", Px = gx.getBoundingClientRect().top - px.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Zx)
        }
        const bx = {
          ascent: Px,
          height: Ux,
          descent: Ux - Px
        };
        return lx(bx) ? bx : null
      }(xx);
      if (px) return px;
      const gx = function(xx) {
        let px = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? px = new OffscreenCanvas(64, 64) : (0, wx.h)() && "function" === typeof document.createElement && (px = document.createElement("canvas"), px.width = 64, px.height = 64);
          const gx = px?.getContext("2d");
          if (!gx) return null;
          gx.font = xx;
          const Zx = gx.measureText("Hg"),
            Px = Number(Zx.actualBoundingBoxAscent ?? Zx.fontBoundingBoxAscent),
            Ux = Number(Zx.actualBoundingBoxDescent ?? Zx.fontBoundingBoxDescent),
            bx = {
              ascent: Px,
              height: Px + Ux,
              descent: Ux
            };
          return lx(bx) ? bx : null
        } catch {
          return null
        } finally {
          const xx = px;
          "function" === typeof xx?.dispose && xx.dispose()
        }
      }(xx);
      return gx || function(xx) {
        const px = Math.max(1, function(xx) {
            const px = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(xx || ""));
            return px ? Number(px[1]) : 16
          }(xx)),
          gx = .8 * px,
          Zx = .2 * px;
        return {
          ascent: gx,
          height: gx + Zx,
          descent: Zx
        }
      }(xx)
    }

    function lx(xx) {
      return Number.isFinite(xx.ascent) && Number.isFinite(xx.height) && Number.isFinite(xx.descent) && xx.height > 0
    }

    function Ix(xx) {
      if (xx.requestPointerLock) {
        const px = xx.requestPointerLock();
        px instanceof Promise ? px.then((() => {
          xx.focus()
        })).catch((() => {})) : xx.focus()
      }
    }
    var cx = gx(44065),
      vx = gx(44018),
      dx = gx(44068),
      Yx = gx(44071);
    class qx extends Ux.ThinEngine {
      static get NpmPackage() {
        return ax.c.NpmPackage
      }
      static get Version() {
        return ax.c.Version
      }
      static get Instances() {
        return Px.b.Instances
      }
      static get LastCreatedEngine() {
        return Px.b.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Px.b.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(xx) {
        return ax.c.DefaultLoadingScreenFactory(xx)
      }
      get _supportsHardwareTextureRescaling() {
        return !!qx._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, dx.c)(), (0, Yx.c)(), super(xx, px, gx, Zx), this._performanceMonitor = new Fx, this._drawCalls = new cx.c, xx && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(xx) {
        super._sharedInit(xx),
          function(xx, px, gx) {
            xx._onCanvasFocus = () => {
              xx.onCanvasFocusObservable.notifyObservers(xx)
            }, xx._onCanvasBlur = () => {
              xx.onCanvasBlurObservable.notifyObservers(xx)
            }, xx._onCanvasContextMenu = px => {
              xx.disableContextMenu && px.preventDefault()
            }, px.addEventListener("focus", xx._onCanvasFocus), px.addEventListener("blur", xx._onCanvasBlur), px.addEventListener("contextmenu", xx._onCanvasContextMenu), xx._onBlur = () => {
              xx.disablePerformanceMonitorInBackground && xx.performanceMonitor.disable(), xx._windowIsBackground = !0
            }, xx._onFocus = () => {
              xx.disablePerformanceMonitorInBackground && xx.performanceMonitor.enable(), xx._windowIsBackground = !1
            }, xx._onCanvasPointerOut = gx => {
              document.elementFromPoint(gx.clientX, gx.clientY) !== px && xx.onCanvasPointerOutObservable.notifyObservers(gx)
            };
            const Zx = xx.getHostWindow();
            Zx && "function" === typeof Zx.addEventListener && (Zx.addEventListener("blur", xx._onBlur), Zx.addEventListener("focus", xx._onFocus)), px.addEventListener("pointerout", xx._onCanvasPointerOut), gx.doNotHandleTouchAction || function(xx) {
              xx && xx.setAttribute && (xx.setAttribute("touch-action", "none"), xx.style.touchAction = "none", xx.style.webkitTapHighlightColor = "transparent")
            }(px), !ax.c.audioEngine && gx.audioEngine && ax.c.AudioEngineFactory && (ax.c.audioEngine = ax.c.AudioEngineFactory(xx.getRenderingCanvas(), xx.getAudioContext(), xx.getAudioDestination())), (0, wx.h)() && (xx._onFullscreenChange = () => {
              xx.isFullscreen = !!document.fullscreenElement, xx.isFullscreen && xx._pointerLockRequested && px && Ix(px)
            }, document.addEventListener("fullscreenchange", xx._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", xx._onFullscreenChange, !1), xx._onPointerLockChange = () => {
              xx.isPointerLock = document.pointerLockElement === px
            }, document.addEventListener("pointerlockchange", xx._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", xx._onPointerLockChange, !1)), xx.enableOfflineSupport = void 0 !== ax.c.OfflineProviderFactory, xx._deterministicLockstep = !!gx.deterministicLockstep, xx._lockstepMaxSteps = gx.lockstepMaxSteps || 0, xx._timeStep = gx.timeStep || 1 / 60
          }(this, xx, this._creationOptions)
      }
      resizeImageBitmap(xx, px, gx) {
        return function(xx, px, gx, Zx) {
          const Px = xx.createCanvas(gx, Zx).getContext("2d");
          if (!Px) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Px.drawImage(px, 0, 0), Px.getImageData(0, 0, gx, Zx).data
        }(this, xx, px, gx)
      }
      async _createImageBitmapFromSource(xx, px) {
        return await async function(xx, px, gx) {
          return await new Promise(((Zx, Px) => {
            const Ux = new Image;
            Ux.onload = () => {
              Ux.decode().then((() => {
                xx.createImageBitmap(Ux, gx).then((xx => {
                  Zx(xx)
                }))
              }))
            }, Ux.onerror = () => {
              Px(`Error loading image ${Ux.src}`)
            }, Ux.src = px
          }))
        }(this, xx, px)
      }
      switchFullscreen(xx) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(xx)
      }
      enterFullscreen(xx) {
        this.isFullscreen || (this._pointerLockRequested = xx, this._renderingCanvas && function(xx) {
          const px = xx.requestFullscreen || xx.webkitRequestFullscreen;
          px && px.call(xx)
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
      setDirectViewport(xx, px, gx, Zx) {
        const Px = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(xx, px, gx, Zx), Px
      }
      scissorClear(xx, px, gx, Zx, Px) {
        this.enableScissor(xx, px, gx, Zx), this.clear(Px, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(xx) {
        const px = this._gl.getAttachedShaders(xx);
        return px ? this._gl.getShaderSource(px[0]) : null
      }
      getFragmentShaderSource(xx) {
        const px = this._gl.getAttachedShaders(xx);
        return px ? this._gl.getShaderSource(px[1]) : null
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
        return Nx(xx)
      }
      enterPointerlock() {
        this._renderingCanvas && Ix(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      IH() {
        this._measureFps(), super.IH()
      }
      _deletePipelineContext(xx) {
        const px = xx;
        px && px.program && px.transformFeedback && (this.deleteTransformFeedback(px.transformFeedback), px.transformFeedback = null), super._deletePipelineContext(xx)
      }
      createShaderProgram(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Px = Px || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const bx = super.createShaderProgram(xx, px, gx, Zx, Px, Ux);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), bx
      }
      _createShaderProgram(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ux = Zx.createProgram();
        if (xx.program = Ux, !Ux) throw new Error("Unable to create program");
        if (Zx.attachShader(Ux, px), Zx.attachShader(Ux, gx), this.dl > 1 && Px) {
          const px = this.createTransformFeedback();
          this.bindTransformFeedback(px), this.setTranformFeedbackVaryings(Ux, Px), xx.transformFeedback = px
        }
        return Zx.linkProgram(Ux), this.dl > 1 && Px && this.bindTransformFeedback(null), xx.context = Zx, xx.vertexShader = px, xx.fragmentShader = gx, xx.isParallelCompiled || this._finalizePipelineContext(xx), Ux
      }
      _releaseTexture(xx) {
        super._releaseTexture(xx)
      }
      _releaseRenderTargetWrapper(xx) {
        super._releaseRenderTargetWrapper(xx);
        for (const px of this.scenes) {
          for (const gx of px.postProcesses) gx._outputTexture === xx && (gx._outputTexture = null);
          for (const gx of px.cameras)
            for (const px of gx._postProcesses) px && px._outputTexture === xx && (px._outputTexture = null)
        }
      }
      _rescaleTexture(xx, px, gx, Zx, Px) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Ux = this.createRenderTargetTexture({
          width: px.width,
          height: px.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && qx._RescalePostProcessFactory && (this._rescalePostProcess = qx._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const bx = () => {
              this._rescalePostProcess.onApply = function(px) {
                px._bindTexture("textureSampler", xx)
              };
              let bx = gx;
              bx || (bx = this.scenes[this.scenes.length - 1]), bx.postProcessManager.directRender([this._rescalePostProcess], Ux, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, px, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Zx, 0, 0, px.width, px.height, 0), this.unBindFramebuffer(Ux), Ux.dispose(), Px && Px()
            },
            Fx = this._rescalePostProcess.getEffect();
          Fx ? Fx.executeWhenCompiled(bx) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((xx => {
            xx.executeWhenCompiled(bx)
          }))
        }
      }
      wrapWebGLTexture(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const bx = new sx.b(xx, this._gl),
          Fx = new Zx.d(this, 15, !0);
        return Fx._hardwareTexture = bx, Fx.baseWidth = Px, Fx.baseHeight = Ux, Fx.width = Px, Fx.height = Ux, Fx.isReady = !0, Fx.useMipMaps = px, this.updateTextureSamplingMode(gx, Fx), Fx
      }
      updateWrappedWebGLTexture(xx, px) {
        if (15 !== xx.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Zx of this._renderTargetWrapperCache)
          if (Zx.textures?.includes(xx)) {
            if (Zx.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Zx._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } xx._hardwareTexture = new sx.b(px, this._gl), xx.isReady = !0, xx._cachedCoordinatesMode = null, xx._cachedWrapU = null, xx._cachedWrapV = null, xx._cachedWrapR = null, xx._cachedAnisotropicFilteringLevel = null;
        for (const Zx in this._boundTexturesCache) this._boundTexturesCache[Zx] === xx && (this._boundTexturesCache[Zx] = null);
        this.updateTextureSamplingMode(xx.samplingMode, xx);
        const gx = this._gl;
        for (const Zx of this._renderTargetWrapperCache) {
          if (Zx.texture !== xx) continue;
          const Px = Zx,
            Ux = Zx.samples,
            bx = Ux > 1;
          Px._framebuffer && gx.deleteFramebuffer(Px._framebuffer), !bx && Px._depthStencilBuffer && (gx.deleteRenderbuffer(Px._depthStencilBuffer), Px._depthStencilBuffer = null);
          const Fx = this._currentFramebuffer,
            fx = gx.createFramebuffer();
          this._bindUnboundFramebuffer(fx), gx.framebufferTexture2D(gx.FRAMEBUFFER, gx.COLOR_ATTACHMENT0, gx.TEXTURE_2D, px, 0), bx || (Px._depthStencilBuffer = this._setupFramebufferDepthAttachments(Zx._generateStencilBuffer, Zx._generateDepthBuffer, Zx.width, Zx.height)), this._bindUnboundFramebuffer(Fx), Px._framebuffer = fx, bx && (Zx._samples = 1, this.updateRenderTargetTextureSampleCount(Px, Ux))
        }
      }
      _uploadImageToTexture(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Px = this._gl,
          Ux = this._getWebGLTextureType(xx.type),
          bx = this._getInternalFormat(xx.format),
          Fx = this._getRGBABufferInternalSizedFormat(xx.type, bx),
          fx = xx.isCube ? Px.TEXTURE_CUBE_MAP : Px.TEXTURE_2D;
        this._bindTextureDirectly(fx, xx, !0), this._unpackFlipY(xx.invertY);
        let zx = Px.TEXTURE_2D;
        xx.isCube && (zx = Px.TEXTURE_CUBE_MAP_POSITIVE_X + gx), Px.texImage2D(zx, Zx, Fx, bx, Ux, px), this._bindTextureDirectly(fx, null, !0)
      }
      updateTextureComparisonFunction(xx, px) {
        if (1 === this.dl) return void kx.c.Error("WebGL 1 does not support texture comparison.");
        const gx = this._gl;
        xx.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, xx, !0), 0 === px ? (gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_FUNC, 515), gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_MODE, gx.NONE)) : (gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_FUNC, px), gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_MODE, gx.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, xx, !0), 0 === px ? (gx.texParameteri(gx.TEXTURE_2D, gx.TEXTURE_COMPARE_FUNC, 515), gx.texParameteri(gx.TEXTURE_2D, gx.TEXTURE_COMPARE_MODE, gx.NONE)) : (gx.texParameteri(gx.TEXTURE_2D, gx.TEXTURE_COMPARE_FUNC, px), gx.texParameteri(gx.TEXTURE_2D, gx.TEXTURE_COMPARE_MODE, gx.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), xx._comparisonFunction = px
      }
      createInstancesBuffer(xx) {
        const px = this._gl.createBuffer();
        if (!px) throw new Error("Unable to create instance buffer");
        const gx = new zx.c(px);
        return gx.capacity = xx, this.bindArrayBuffer(gx), this._gl.bufferData(this._gl.ARRAY_BUFFER, xx, this._gl.DYNAMIC_DRAW), gx.references = 1, gx
      }
      deleteInstancesBuffer(xx) {
        this._gl.deleteBuffer(xx)
      }
      async _clientWaitAsync(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Zx = this._gl;
        return await new Promise(((Px, Ux) => {
          (0, vx.c)((() => {
            const gx = Zx.clientWaitSync(xx, px, 0);
            if (gx == Zx.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return gx != Zx.TIMEOUT_EXPIRED
          }), Px, Ux, gx)
        }))
      }
      _readPixelsAsync(xx, px, gx, Zx, Px, Ux, bx) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Fx = this._gl,
          fx = Fx.createBuffer();
        Fx.bindBuffer(Fx.PIXEL_PACK_BUFFER, fx), Fx.bufferData(Fx.PIXEL_PACK_BUFFER, bx.byteLength, Fx.STREAM_READ), Fx.readPixels(xx, px, gx, Zx, Px, Ux, 0), Fx.bindBuffer(Fx.PIXEL_PACK_BUFFER, null);
        const zx = Fx.fenceSync(Fx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return zx ? (Fx.flush(), this._clientWaitAsync(zx, 0, 10).then((() => (Fx.deleteSync(zx), Fx.bindBuffer(Fx.PIXEL_PACK_BUFFER, fx), Fx.getBufferSubData(Fx.PIXEL_PACK_BUFFER, 0, bx), Fx.bindBuffer(Fx.PIXEL_PACK_BUFFER, null), Fx.deleteBuffer(fx), bx)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(xx, px) {
            1 === Px.b.Instances.length && ax.c.audioEngine && (ax.c.audioEngine.dispose(), ax.c.audioEngine = null);
            const gx = xx.getHostWindow();
            gx && "function" === typeof gx.removeEventListener && (gx.removeEventListener("blur", xx._onBlur), gx.removeEventListener("focus", xx._onFocus)), px && (px.removeEventListener("focus", xx._onCanvasFocus), px.removeEventListener("blur", xx._onCanvasBlur), px.removeEventListener("pointerout", xx._onCanvasPointerOut), px.removeEventListener("contextmenu", xx._onCanvasContextMenu)), (0, wx.h)() && (document.removeEventListener("fullscreenchange", xx._onFullscreenChange), document.removeEventListener("mozfullscreenchange", xx._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", xx._onFullscreenChange), document.removeEventListener("msfullscreenchange", xx._onFullscreenChange), document.removeEventListener("pointerlockchange", xx._onPointerLockChange), document.removeEventListener("mspointerlockchange", xx._onPointerLockChange), document.removeEventListener("mozpointerlockchange", xx._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", xx._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    qx.ALPHA_DISABLE = 0, qx.ALPHA_ADD = 1, qx.ALPHA_COMBINE = 2, qx.ALPHA_SUBTRACT = 3, qx.ALPHA_MULTIPLY = 4, qx.ALPHA_MAXIMIZED = 5, qx.ALPHA_ONEONE = 6, qx.ALPHA_PREMULTIPLIED = 7, qx.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, qx.ALPHA_INTERPOLATE = 9, qx.ALPHA_SCREENMODE = 10, qx.DELAYLOADSTATE_NONE = 0, qx.DELAYLOADSTATE_LOADED = 1, qx.DELAYLOADSTATE_LOADING = 2, qx.DELAYLOADSTATE_NOTLOADED = 4, qx.NEVER = 512, qx.ALWAYS = 519, qx.LESS = 513, qx.EQUAL = 514, qx.LEQUAL = 515, qx.GREATER = 516, qx.GEQUAL = 518, qx.NOTEQUAL = 517, qx.KEEP = 7680, qx.REPLACE = 7681, qx.INCR = 7682, qx.DECR = 7683, qx.INVERT = 5386, qx.INCR_WRAP = 34055, qx.DECR_WRAP = 34056, qx.TEXTURE_CLAMP_ADDRESSMODE = 0, qx.TEXTURE_WRAP_ADDRESSMODE = 1, qx.TEXTURE_MIRROR_ADDRESSMODE = 2, qx.TEXTUREFORMAT_ALPHA = 0, qx.TEXTUREFORMAT_LUMINANCE = 1, qx.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, qx.TEXTUREFORMAT_RGB = 4, qx.TEXTUREFORMAT_RGBA = 5, qx.TEXTUREFORMAT_RED = 6, qx.TEXTUREFORMAT_R = 6, qx.TEXTUREFORMAT_R16_UNORM = 33322, qx.TEXTUREFORMAT_RG16_UNORM = 33324, qx.TEXTUREFORMAT_RGB16_UNORM = 32852, qx.TEXTUREFORMAT_RGBA16_UNORM = 32859, qx.TEXTUREFORMAT_R16_SNORM = 36760, qx.TEXTUREFORMAT_RG16_SNORM = 36761, qx.TEXTUREFORMAT_RGB16_SNORM = 36762, qx.TEXTUREFORMAT_RGBA16_SNORM = 36763, qx.TEXTUREFORMAT_RG = 7, qx.TEXTUREFORMAT_RED_INTEGER = 8, qx.TEXTUREFORMAT_R_INTEGER = 8, qx.TEXTUREFORMAT_RG_INTEGER = 9, qx.TEXTUREFORMAT_RGB_INTEGER = 10, qx.TEXTUREFORMAT_RGBA_INTEGER = 11, qx.TEXTURETYPE_UNSIGNED_BYTE = 0, qx.TEXTURETYPE_UNSIGNED_INT = 0, qx.TEXTURETYPE_FLOAT = 1, qx.TEXTURETYPE_HALF_FLOAT = 2, qx.TEXTURETYPE_BYTE = 3, qx.TEXTURETYPE_SHORT = 4, qx.TEXTURETYPE_UNSIGNED_SHORT = 5, qx.TEXTURETYPE_INT = 6, qx.TEXTURETYPE_UNSIGNED_INTEGER = 7, qx.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, qx.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, qx.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, qx.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, qx.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, qx.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, qx.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, qx.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, qx.TEXTURE_NEAREST_SAMPLINGMODE = 1, qx.TEXTURE_BILINEAR_SAMPLINGMODE = 2, qx.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, qx.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, qx.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, qx.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, qx.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, qx.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, qx.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, qx.TEXTURE_NEAREST_LINEAR = 7, qx.TEXTURE_NEAREST_NEAREST = 1, qx.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, qx.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, qx.TEXTURE_LINEAR_LINEAR = 2, qx.TEXTURE_LINEAR_NEAREST = 12, qx.TEXTURE_EXPLICIT_MODE = 0, qx.TEXTURE_SPHERICAL_MODE = 1, qx.TEXTURE_PLANAR_MODE = 2, qx.TEXTURE_CUBIC_MODE = 3, qx.TEXTURE_PROJECTION_MODE = 4, qx.TEXTURE_SKYBOX_MODE = 5, qx.TEXTURE_INVCUBIC_MODE = 6, qx.TEXTURE_EQUIRECTANGULAR_MODE = 7, qx.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, qx.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, qx.SCALEMODE_FLOOR = 1, qx.SCALEMODE_NEAREST = 2, qx.SCALEMODE_CEILING = 3
  },
  44100: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(44058);
    class Px {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(xx) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = xx, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, xx && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Zx.b)(xx.format))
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
        const px = this._textures[xx],
          gx = this._layerIndices?.[xx] ?? 0,
          Zx = this._faceIndices?.[xx] ?? 0;
        return px.isCube ? 6 * gx + Zx : px.is3D ? 0 : gx
      }
      get samples() {
        return this._samples
      }
      setSamples(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === xx && !gx) return xx;
        const Zx = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, xx, px) : this._engine.updateRenderTargetTextureSampleCount(this, xx);
        return this._samples = xx, Zx
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(xx, px, gx, Zx, Px) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = xx, this._isCube = px, this._size = gx, this._engine = Zx, this._depthStencilTexture = null, this.label = Px
      }
      setTextures(xx) {
        Array.isArray(xx) ? this._textures = xx : this._textures = xx ? [xx] : null
      }
      setTexture(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[px] !== xx && (this._textures[px] && gx && this._textures[px].dispose(), this._textures[px] = xx)
      }
      setLayerAndFaceIndices(xx, px) {
        this._layerIndices = xx, this._faceIndices = px
      }
      setLayerAndFaceIndex() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== px && px >= 0 && (this._layerIndices[xx] = px), void 0 !== gx && gx >= 0 && (this._faceIndices[xx] = gx)
      }
      createDepthStencilTexture() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = gx, this._depthStencilTextureLabel = Ux, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: px,
          comparisonFunction: xx,
          generateStencil: gx,
          isCube: this._isCube,
          samples: Zx,
          depthTextureFormat: Px,
          label: Ux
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
          const px = this.textures;
          if (px && px.length > 0) {
            let gx = !1,
              Zx = px.length,
              Px = -1;
            const Ux = px[px.length - 1]._source;
            14 !== Ux && 12 !== Ux || (gx = !0, Px = px[px.length - 1].format, Zx--);
            const bx = [],
              Fx = [],
              fx = [],
              zx = [],
              kx = [],
              sx = [],
              ax = [],
              wx = {};
            for (let xx = 0; xx < Zx; ++xx) {
              const gx = px[xx];
              bx.push(gx.samplingMode), Fx.push(gx.type), fx.push(gx.format);
              void 0 !== wx[gx.uniqueId] ? (zx.push(-1), ax.push(0)) : (wx[gx.uniqueId] = xx, gx.is2DArray ? (zx.push(35866), ax.push(gx.depth)) : gx.isCube ? (zx.push(34067), ax.push(0)) : gx.is3D ? (zx.push(32879), ax.push(gx.depth)) : (zx.push(3553), ax.push(0))), this._faceIndices && kx.push(this._faceIndices[xx] ?? 0), this._layerIndices && sx.push(this._layerIndices[xx] ?? 0)
            }
            const Nx = {
                samplingModes: bx,
                generateMipMaps: px[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: gx,
                depthTextureFormat: Px,
                types: Fx,
                formats: fx,
                uzx: Zx,
                targetTypes: zx,
                faceIndex: kx,
                layerIndex: sx,
                layerCounts: ax,
                label: this.label
              },
              lx = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            xx = this._engine.createMultipleRenderTarget(lx, Nx);
            for (let Ix = 0; Ix < Zx; ++Ix) {
              if (-1 !== zx[Ix]) continue;
              const gx = wx[px[Ix].uniqueId];
              xx.setTexture(xx.textures[gx], Ix)
            }
          }
        } else {
          const px = {};
          if (px.generateDepthBuffer = this._generateDepthBuffer, px.generateMipMaps = this.texture?.generateMipMaps ?? !1, px.generateStencilBuffer = this._generateStencilBuffer, px.samplingMode = this.texture?.samplingMode, px.type = this.texture?.type, px.format = this.texture?.format, px.noColorAttachment = !this._textures, px.label = this.label, this.isCube) xx = this._engine.createRenderTargetCubeTexture(this.width, px);
          else {
            const gx = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            xx = this._engine.createRenderTargetTexture(gx, px)
          }
          xx.texture && (xx.texture.isReady = !0)
        }
        return xx
      }
      _swapRenderTargetWrapper(xx) {
        if (this._textures && xx._textures)
          for (let px = 0; px < this._textures.length; ++px) this._textures[px]._swapAndDie(xx._textures[px], !1), xx._textures[px].isReady = !0;
        this._depthStencilTexture && xx._depthStencilTexture && (this._depthStencilTexture._swapAndDie(xx._depthStencilTexture), xx._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const xx = this._cloneRenderTargetWrapper();
        if (xx) {
          if (this._depthStencilTexture) {
            const px = this._depthStencilTexture.samplingMode,
              gx = this._depthStencilTexture.format,
              Zx = 2 === px || 3 === px || 11 === px;
            xx.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Zx, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, gx, this._depthStencilTextureLabel)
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
  44530: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      static get ForceFullSceneLoadingForIncremental() {
        return Zx._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(xx) {
        Zx._ForceFullSceneLoadingForIncremental = xx
      }
      static get ShowLoadingScreen() {
        return Zx._ShowLoadingScreen
      }
      static set ShowLoadingScreen(xx) {
        Zx._ShowLoadingScreen = xx
      }
      static get loggingLevel() {
        return Zx._LoggingLevel
      }
      static set loggingLevel(xx) {
        Zx._LoggingLevel = xx
      }
      static get CleanBoneMatrixWeights() {
        return Zx._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(xx) {
        Zx._CleanBoneMatrixWeights = xx
      }
    }
    Zx._ForceFullSceneLoadingForIncremental = !1, Zx._ShowLoadingScreen = !0, Zx._CleanBoneMatrixWeights = !1, Zx._LoggingLevel = 0
  },
  44202: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(42401);
    const Px = new Map;

    function Ux(xx, px) {
      (function(xx) {
        return Px.delete(xx)
      })(xx) && Zx.c.Warn(`Extension with the name '${xx}' already exists`), Px.set(xx, px)
    }

    function bx(xx, px) {
      "image/ktx" !== px && "image/ktx2" !== px || (xx = ".ktx"), Px.has(xx) || (xx.endsWith(".ies") && Ux(".ies", (async () => await gx.e(669).then((() => gx(57193))).then((xx => new xx._IESTextureLoader)))), xx.endsWith(".dds") && Ux(".dds", (async () => await gx.e(667).then((() => gx(57202))).then((xx => new xx._DDSTextureLoader)))), xx.endsWith(".basis") && Ux(".basis", (async () => await gx.e(670).then((() => gx(57211))).then((xx => new xx._BasisTextureLoader)))), xx.endsWith(".env") && Ux(".env", (async () => await Promise.all([gx.e(671), gx.e(668)]).then((() => gx(57215))).then((xx => new xx._ENVTextureLoader)))), xx.endsWith(".hdr") && Ux(".hdr", (async () => await gx.e(672).then((() => gx(57273))).then((xx => new xx._HDRTextureLoader)))), (xx.endsWith(".ktx") || xx.endsWith(".ktx2")) && (Ux(".ktx", (async () => await gx.e(673).then((() => gx(57278))).then((xx => new xx._KTXTextureLoader)))), Ux(".ktx2", (async () => await gx.e(673).then((() => gx(57278))).then((xx => new xx._KTXTextureLoader))))), xx.endsWith(".tga") && Ux(".tga", (async () => await gx.e(674).then((() => gx(57294))).then((xx => new xx._TGATextureLoader)))), xx.endsWith(".exr") && Ux(".exr", (async () => await gx.e(675).then((() => gx(57298))).then((xx => new xx._ExrTextureLoader)))));
      const Zx = Px.get(xx);
      return Zx ? Promise.resolve(Zx(px)) : null
    }
  },
  44555: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      e: () => zx
    });
    var Zx = gx(44391),
      Px = gx(44146),
      Ux = gx(40711);
    class bx extends Zx.b {
      get Sgx() {
        return this._subMaterials
      }
      set Sgx(xx) {
        this._subMaterials = xx, this._hookArray(xx)
      }
      getChildren() {
        return this.Sgx
      }
      constructor(xx, px) {
        super(xx, px, !0), this._waitingSubMaterialsUniqueIds = [], this.pG().addMultiMaterial(this), this.Sgx = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(xx) {
        var px = this;
        const gx = xx.push;
        xx.push = function() {
          for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
          const bx = gx.apply(xx, Px);
          return px._markAllSubMeshesAsTexturesDirty(), bx
        };
        const Zx = xx.splice;
        xx.splice = (px, gx) => {
          const Px = Zx.call(xx, px, gx ?? xx.length);
          return this._markAllSubMeshesAsTexturesDirty(), Px
        }
      }
      getSubMaterial(xx) {
        return xx < 0 || xx >= this.Sgx.length ? this.pG().defaultMaterial : this.Sgx[xx]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.Sgx.map((xx => xx ? xx.getActiveTextures() : [])))
      }
      hasTexture(xx) {
        if (super.hasTexture(xx)) return !0;
        for (let px = 0; px < this.Sgx.length; px++)
          if (this.Sgx[px]?.hasTexture(xx)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(xx, px, gx) {
        for (let Zx = 0; Zx < this.Sgx.length; Zx++) {
          const Px = this.Sgx[Zx];
          if (Px) {
            if (Px._storeEffectOnSubMeshes) {
              if (!Px.isReadyForSubMesh(xx, px, gx)) return !1;
              continue
            }
            if (!Px.isReady(xx)) return !1
          }
        }
        return !0
      }
      clone(xx, px) {
        const gx = new bx(xx, this.pG());
        for (let Zx = 0; Zx < this.Sgx.length; Zx++) {
          let Px;
          const Ux = this.Sgx[Zx];
          Px = px && Ux ? Ux.clone(xx + "-" + Ux.name) : this.Sgx[Zx], gx.Sgx.push(Px)
        }
        return gx
      }
      serialize() {
        const xx = {};
        xx.name = this.name, xx.id = this.id, xx.uniqueId = this.uniqueId, Px.e && (xx.tags = Px.e.GetTags(this)), xx.materialsUniqueIds = [], xx.materials = [];
        for (let px = 0; px < this.Sgx.length; px++) {
          const gx = this.Sgx[px];
          gx ? (xx.materialsUniqueIds.push(gx.uniqueId), xx.materials.push(gx.id)) : (xx.materialsUniqueIds.push(null), xx.materials.push(null))
        }
        return xx
      }
      dispose(xx, px, gx) {
        const Zx = this.pG();
        if (!Zx) return;
        if (gx)
          for (let Ux = 0; Ux < this.Sgx.length; Ux++) {
            const gx = this.Sgx[Ux];
            gx && gx.dispose(xx, px)
          }
        const Px = Zx.multiMaterials.indexOf(this);
        Px >= 0 && Zx.multiMaterials.splice(Px, 1), super.dispose(xx, px)
      }
    }
    let Fx = !1;

    function fx(xx, px) {
      const gx = new bx(xx.name, px);
      if (gx.id = xx.id, gx._loadedUniqueId = xx.uniqueId, Px.e && Px.e.AddTagsTo(gx, xx.tags), xx.materialsUniqueIds) gx._waitingSubMaterialsUniqueIds = xx.materialsUniqueIds;
      else
        for (const Zx of xx.materials) gx.Sgx.push(px.getLastMaterialById(Zx));
      return gx
    }

    function zx() {
      Fx || (Fx = !0, bx.ParseMultiMaterial = fx, (0, Ux.f)("BABYLON.MultiMaterial", bx))
    }
  },
  44333: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx, Px, Ux = gx(40666);
    ! function(xx) {
      xx[xx.LOCAL = 0] = "LOCAL", xx[xx.WORLD = 1] = "WORLD", xx[xx.BONE = 2] = "BONE"
    }(Zx || (Zx = {}));
    class bx {}
    bx.X = new Ux.o(1, 0, 0), bx.Y = new Ux.o(0, 1, 0), bx.Z = new Ux.o(0, 0, 1),
      function(xx) {
        xx[xx.X = 0] = "X", xx[xx.Y = 1] = "Y", xx[xx.Z = 2] = "Z"
      }(Px || (Px = {}))
  },
  44107: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      c: () => zx
    });
    var Zx = gx(40666);
    const Px = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Ux = [() => 1, xx => xx.y, xx => xx.z, xx => xx.x, xx => xx.x * xx.y, xx => xx.y * xx.z, xx => 3 * xx.z * xx.z - 1, xx => xx.x * xx.z, xx => xx.x * xx.x - xx.y * xx.y],
      bx = (xx, px) => Px[xx] * Ux[xx](px),
      Fx = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class fx {
      constructor() {
        this.preScaled = !1, this.l00 = Zx.o.Zero(), this.l1_1 = Zx.o.Zero(), this.l10 = Zx.o.Zero(), this.l11 = Zx.o.Zero(), this.l2_2 = Zx.o.Zero(), this.l2_1 = Zx.o.Zero(), this.l20 = Zx.o.Zero(), this.l21 = Zx.o.Zero(), this.l22 = Zx.o.Zero()
      }
      addLight(xx, px, gx) {
        Zx.i.rN[0].set(px.r, px.g, px.b);
        const Px = Zx.i.rN[0],
          Ux = Zx.i.rN[1];
        Px.scaleToRef(gx, Ux), Ux.scaleToRef(bx(0, xx), Zx.i.rN[2]), this.l00.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(1, xx), Zx.i.rN[2]), this.l1_1.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(2, xx), Zx.i.rN[2]), this.l10.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(3, xx), Zx.i.rN[2]), this.l11.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(4, xx), Zx.i.rN[2]), this.l2_2.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(5, xx), Zx.i.rN[2]), this.l2_1.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(6, xx), Zx.i.rN[2]), this.l20.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(7, xx), Zx.i.rN[2]), this.l21.addInPlace(Zx.i.rN[2]), Ux.scaleToRef(bx(8, xx), Zx.i.rN[2]), this.l22.addInPlace(Zx.i.rN[2])
      }
      scaleInPlace(xx) {
        this.l00.scaleInPlace(xx), this.l1_1.scaleInPlace(xx), this.l10.scaleInPlace(xx), this.l11.scaleInPlace(xx), this.l2_2.scaleInPlace(xx), this.l2_1.scaleInPlace(xx), this.l20.scaleInPlace(xx), this.l21.scaleInPlace(xx), this.l22.scaleInPlace(xx)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Fx[0]), this.l1_1.scaleInPlace(Fx[1]), this.l10.scaleInPlace(Fx[2]), this.l11.scaleInPlace(Fx[3]), this.l2_2.scaleInPlace(Fx[4]), this.l2_1.scaleInPlace(Fx[5]), this.l20.scaleInPlace(Fx[6]), this.l21.scaleInPlace(Fx[7]), this.l22.scaleInPlace(Fx[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Px[0]), this.l1_1.scaleInPlace(Px[1]), this.l10.scaleInPlace(Px[2]), this.l11.scaleInPlace(Px[3]), this.l2_2.scaleInPlace(Px[4]), this.l2_1.scaleInPlace(Px[5]), this.l20.scaleInPlace(Px[6]), this.l21.scaleInPlace(Px[7]), this.l22.scaleInPlace(Px[8])
      }
      updateFromArray(xx) {
        return Zx.o.FromArrayToRef(xx[0], 0, this.l00), Zx.o.FromArrayToRef(xx[1], 0, this.l1_1), Zx.o.FromArrayToRef(xx[2], 0, this.l10), Zx.o.FromArrayToRef(xx[3], 0, this.l11), Zx.o.FromArrayToRef(xx[4], 0, this.l2_2), Zx.o.FromArrayToRef(xx[5], 0, this.l2_1), Zx.o.FromArrayToRef(xx[6], 0, this.l20), Zx.o.FromArrayToRef(xx[7], 0, this.l21), Zx.o.FromArrayToRef(xx[8], 0, this.l22), this
      }
      updateFromFloatsArray(xx) {
        return Zx.o.FromFloatsToRef(xx[0], xx[1], xx[2], this.l00), Zx.o.FromFloatsToRef(xx[3], xx[4], xx[5], this.l1_1), Zx.o.FromFloatsToRef(xx[6], xx[7], xx[8], this.l10), Zx.o.FromFloatsToRef(xx[9], xx[10], xx[11], this.l11), Zx.o.FromFloatsToRef(xx[12], xx[13], xx[14], this.l2_2), Zx.o.FromFloatsToRef(xx[15], xx[16], xx[17], this.l2_1), Zx.o.FromFloatsToRef(xx[18], xx[19], xx[20], this.l20), Zx.o.FromFloatsToRef(xx[21], xx[22], xx[23], this.l21), Zx.o.FromFloatsToRef(xx[24], xx[25], xx[26], this.l22), this
      }
      static FromArray(xx) {
        return (new fx).updateFromArray(xx)
      }
      static FromPolynomial(xx) {
        const px = new fx;
        return px.l00 = xx.xx.scale(.376127).add(xx.yy.scale(.376127)).add(xx.zz.scale(.376126)), px.l1_1 = xx.y.scale(.977204), px.l10 = xx.z.scale(.977204), px.l11 = xx.x.scale(.977204), px.l2_2 = xx.xy.scale(1.16538), px.l2_1 = xx.yz.scale(1.16538), px.l20 = xx.zz.scale(1.34567).subtract(xx.xx.scale(.672834)).subtract(xx.yy.scale(.672834)), px.l21 = xx.zx.scale(1.16538), px.l22 = xx.xx.scale(1.16538).subtract(xx.yy.scale(1.16538)), px.l1_1.scaleInPlace(-1), px.l11.scaleInPlace(-1), px.l2_1.scaleInPlace(-1), px.l21.scaleInPlace(-1), px.scaleInPlace(Math.PI), px
      }
    }
    class zx {
      constructor() {
        this.x = Zx.o.Zero(), this.y = Zx.o.Zero(), this.z = Zx.o.Zero(), this.xx = Zx.o.Zero(), this.yy = Zx.o.Zero(), this.zz = Zx.o.Zero(), this.xy = Zx.o.Zero(), this.yz = Zx.o.Zero(), this.zx = Zx.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = fx.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(xx) {
        Zx.i.rN[0].Egx(xx.r, xx.g, xx.b);
        const px = Zx.i.rN[0];
        this.xx.addInPlace(px), this.yy.addInPlace(px), this.zz.addInPlace(px)
      }
      scaleInPlace(xx) {
        this.x.scaleInPlace(xx), this.y.scaleInPlace(xx), this.z.scaleInPlace(xx), this.xx.scaleInPlace(xx), this.yy.scaleInPlace(xx), this.zz.scaleInPlace(xx), this.yz.scaleInPlace(xx), this.zx.scaleInPlace(xx), this.xy.scaleInPlace(xx)
      }
      updateFromHarmonics(xx) {
        return this._harmonics = xx, this.x.iJ(xx.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.iJ(xx.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.iJ(xx.l10), this.z.scaleInPlace(1.02333), this.xx.iJ(xx.l00), Zx.i.rN[0].iJ(xx.l20).scaleInPlace(.247708), Zx.i.rN[1].iJ(xx.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).wzx(Zx.i.rN[0]).addInPlace(Zx.i.rN[1]), this.yy.iJ(xx.l00), this.yy.scaleInPlace(.886277).wzx(Zx.i.rN[0]).wzx(Zx.i.rN[1]), this.zz.iJ(xx.l00), Zx.i.rN[0].iJ(xx.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Zx.i.rN[0]), this.yz.iJ(xx.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.iJ(xx.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.iJ(xx.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(xx) {
        return (new zx).updateFromHarmonics(xx)
      }
      static FromArray(xx) {
        const px = new zx;
        return Zx.o.FromArrayToRef(xx[0], 0, px.x), Zx.o.FromArrayToRef(xx[1], 0, px.y), Zx.o.FromArrayToRef(xx[2], 0, px.z), Zx.o.FromArrayToRef(xx[3], 0, px.xx), Zx.o.FromArrayToRef(xx[4], 0, px.yy), Zx.o.FromArrayToRef(xx[5], 0, px.zz), Zx.o.FromArrayToRef(xx[6], 0, px.yz), Zx.o.FromArrayToRef(xx[7], 0, px.zx), Zx.o.FromArrayToRef(xx[8], 0, px.xy), px
      }
    }
  },
  44541: (xx, px, gx) => {
    gx.d(px, {
      e: () => Xx,
      g: () => Dx
    });
    var Zx = gx(44117),
      Px = gx(40693),
      Ux = gx(40666),
      bx = gx(44259),
      Fx = gx(44517),
      fx = gx(44550),
      zx = gx(44254),
      kx = gx(44403),
      sx = gx(44252);
    class ax {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Ux.o(0, 0, 0), this._diffPositionForCollisions = new Ux.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var wx, Nx, lx, Ix = gx(44002),
      cx = gx(44190),
      vx = gx(44417),
      dx = gx(40779),
      Yx = gx(40670),
      qx = gx(44333),
      hx = gx(42401),
      nx = gx(44122),
      ox = gx(44021),
      Lx = gx(40711);

    function Tx(xx, px) {
      return xx - Math.floor(xx / px) * px
    }

    function Cx(xx, px, gx) {
      xx instanceof Float32Array ? Ux.b.FromArrayToRef(xx, px, gx) : gx.Egx((0, cx.e)(xx[px]), (0, cx.e)(xx[px + 1]), (0, cx.e)(xx[px + 2]), (0, cx.e)(xx[px + 3]), (0, cx.e)(xx[px + 4]), (0, cx.e)(xx[px + 5]), (0, cx.e)(xx[px + 6]), (0, cx.e)(xx[px + 7]), (0, cx.e)(xx[px + 8]), (0, cx.e)(xx[px + 9]), (0, cx.e)(xx[px + 10]), (0, cx.e)(xx[px + 11]), (0, cx.e)(xx[px + 12]), (0, cx.e)(xx[px + 13]), (0, cx.e)(xx[px + 14]), (0, cx.e)(xx[px + 15]))
    }

    function Hx(xx, px, gx, Zx, Px, Fx, fx, zx, kx) {
      const sx = gx.texture,
        ax = sx?.getInternalTexture(),
        wx = ax?._bufferView;
      if (!(wx instanceof Float32Array) && !(wx instanceof Uint16Array)) return hx.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Nx = sx.getSize(),
        lx = function(xx, px) {
          const gx = xx.y - xx.x + 1,
            Zx = px * xx.w / gx,
            Px = Zx < 1 ? 0 : 1,
            Ux = gx - Px;
          let bx = Tx(Zx - Math.floor(Zx), 1) * Ux;
          return bx = Tx(bx + xx.z, Ux), Math.floor(bx) + xx.x + Px
        }(Zx, gx.time);
      if (!isFinite(lx) || lx < 0 || lx >= Nx.height) return hx.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Ix = Ux.i.rN[0],
        cx = Ux.i.Matrix[0],
        vx = Ux.i.Matrix[1],
        dx = lx * Nx.width * 4,
        Yx = px === bx.h.NormalKind ? Ux.o.TransformNormalFromFloatsToRef : Ux.o.TransformCoordinatesFromFloatsToRef;
      for (let Ux = 0, bx = 0; Ux < xx.length; Ux += 3, bx += 4) {
        let px, gx;
        for (cx.reset(), px = 0; px < 4 && px < kx; px++) gx = Fx[bx + px], gx > 0 && (Cx(wx, dx + 16 * Math.floor(Px[bx + px]), vx), vx.scaleAndAddToRef(gx, cx));
        if (fx && zx)
          for (px = 0; px < 4 && px + 4 < kx; px++) gx = zx[bx + px], gx > 0 && (Cx(wx, dx + 16 * Math.floor(fx[bx + px]), vx), vx.scaleAndAddToRef(gx, cx));
        Yx(xx[Ux], xx[Ux + 1], xx[Ux + 2], cx, Ix), Ix.toArray(xx, Ux)
      }
      return !0
    }
    class Bx {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ux.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class ex {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Bx, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new ax, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Xx = (() => {
        var xx;
        let px, ax = fx.h,
          wx = [];
        return xx = class extends ax {
          static get BILLBOARDMODE_NONE() {
            return fx.h.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return fx.h.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return fx.h.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return fx.h.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return fx.h.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return fx.h.BILLBOARDMODE_USE_POSITION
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
          set ia(xx) {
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
            const px = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = xx, (1 === px && 1 !== xx || 1 !== px && 1 === xx) && this._markSubMeshesAsDirty((xx => {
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
            this._internalAbstractMeshDataInfo._material !== xx && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = xx, xx && xx.meshMap && (xx.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.iH && (this.resetDrawCache(void 0, null == xx), this._unBindEffect()))
          }
          getMaterialForRenderPass(xx) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[xx]
          }
          setMaterialForRenderPass(xx, px) {
            this.resetDrawCache(xx), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const gx = this._internalAbstractMeshDataInfo._materialForRenderPass[xx];
            gx?.meshMap?.[this.uniqueId] && (gx.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[xx] = px, px && px.meshMap && (px.meshMap[this.uniqueId] = this)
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
            const px = this._internalAbstractMeshDataInfo._skeleton;
            px && px.needInitialSkinMatrix && px._unregisterMeshWithPoseMatrix(this), xx && xx.needInitialSkinMatrix && xx._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = xx, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(px) {
            var gx;
            let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(px, Zx, !1), gx = this, this._internalAbstractMeshDataInfo = new ex, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = xx.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Px.d, this.onCollisionPositionChangeObservable = new Px.d, this.onMaterialChangedObservable = new Px.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.xI = xx.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = dx.b.Red(), this.outlineWidth = .02, this.overlayColor = dx.b.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.iN = !1, this.EN = !1, this.actionManager = null, this.ellipsoid = new Ux.o(.5, 1, .5), this.ellipsoidOffset = new Ux.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new dx.c(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                YG: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Px.d, this._onCollisionPositionChange = function(xx, px) {
                let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                px.subtractToRef(gx._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, gx._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), gx._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > ox.c.CollisionsEpsilon && gx.position.addInPlace(gx._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Zx && gx.onCollideObservable.notifyObservers(Zx), gx.onCollisionPositionChangeObservable.notifyObservers(gx.position)
              }, Zx = this.pG(), this.layerMask = Zx.defaultRenderableLayerMask, Zx.Ibx(this), this._resyncLightSources(), this._uniformBuffer = new sx.b(this.pG().uN(), void 0, void 0, px, !this.pG().uN().isWebGPU), this._buildUniformLayout(), Zx.performancePriority) {
              case 2:
                this.EN = !0;
              case 1:
                this.iN = !0, this.xI = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(xx) {
            const px = this._uniformBuffer;
            px.Dgx("world", xx), px.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), px.update()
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
            let px = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            px += ", # of submeshes: " + (this.iH ? this.iH.length : 0);
            const gx = this._internalAbstractMeshDataInfo._skeleton;
            return gx && (px += ", skeleton: " + gx.name), xx && (px += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], px += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.YG ? "YES" : "NO")), px
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== fx.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(xx) {
            let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (px || this.actionManager.isRecursive)) {
              if (!xx) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(xx)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(xx, !1) : null
          }
          _releaseRenderPassId(xx) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.iH) {
              for (const xx of this.iH) xx._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const xx of this.pG().lights) xx.isEnabled() && xx.canAffectMesh(this) && this._lightSources.push(xx);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(xx) {
            const px = xx.isEnabled() && xx.canAffectMesh(this),
              gx = this._lightSources.indexOf(xx);
            let Zx = !1;
            if (-1 === gx) {
              if (!px) return;
              this._lightSources.push(xx)
            } else {
              if (px) return;
              Zx = !0, this._lightSources.splice(gx, 1)
            }
            this._markSubMeshesAsLightDirty(Zx)
          }
          _unBindEffect() {
            for (const xx of this.iH) xx.setEffect(null)
          }
          _removeLightSource(xx, px) {
            const gx = this._lightSources.indexOf(xx); - 1 !== gx && (this._lightSources.splice(gx, 1), this._markSubMeshesAsLightDirty(px))
          }
          _markSubMeshesAsDirty(xx) {
            if (this.iH)
              for (const px of this.iH)
                for (let gx = 0; gx < px._drawWrappers.length; ++gx) {
                  const Zx = px._drawWrappers[gx];
                  Zx && Zx.defines && Zx.defines.markAllAsDirty && xx(Zx.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((px => px.markAsLightDirty(xx)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((xx => xx.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((xx => xx.markAsMiscDirty()))
          }
          KPx(xx) {
            return this._currentRenderId = Number.MAX_VALUE, super.KPx(xx), this._isDirty = !0, this
          }
          resetDrawCache(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.iH)
              for (const gx of this.iH) gx.resetDrawCache(xx, px)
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
          qbx() {
            return null
          }
          getVerticesData(xx) {
            return null
          }
          setVerticesData(xx, px, gx, Zx) {
            return this
          }
          updateVerticesData(xx, px, gx, Zx) {
            return this
          }
          setIndices(xx, px) {
            return this
          }
          isVerticesDataPresent(xx) {
            return !1
          }
          Wm() {
            return this._masterMesh ? this._masterMesh.Wm() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.Wm()
          }
          setBoundingInfo(xx) {
            return this._boundingInfo = xx, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(xx, px, gx) {
            return this._boundingInfo = new kx.d(xx, px, gx), this._boundingInfo
          }
          normalizeToUnitCube() {
            let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(xx, px, gx)
          }
          get useBones() {
            return this.skeleton && this.pG().skeletonsEnabled && this.isVerticesDataPresent(bx.h.MatricesIndicesKind) && this.isVerticesDataPresent(bx.h.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(xx) {}
          _activate(xx, px) {
            return this._renderId = xx, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === fx.h.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get wG() {
            return !1
          }
          get Vzx() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(xx, px, gx) {
            return this.position.addInPlace(this.calcMovePOV(xx, px, gx)), this
          }
          calcMovePOV(xx, px, gx) {
            const Zx = new Ux.b;
            (this.rotationQuaternion ? this.rotationQuaternion : Ux.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Zx);
            const Px = Ux.o.Zero(),
              bx = this.definedFacingForward ? -1 : 1;
            return Ux.o.TransformCoordinatesFromFloatsToRef(xx * bx, px, gx * bx, Zx, Px), Px
          }
          rotatePOV(xx, px, gx) {
            return this.rotation.addInPlace(this.calcRotatePOV(xx, px, gx)), this
          }
          calcRotatePOV(xx, px, gx) {
            const Zx = this.definedFacingForward ? 1 : -1;
            return new Ux.o(xx * Zx, px, gx * Zx)
          }
          _refreshBoundingInfo(xx, px) {
            if (xx) {
              const gx = (0, vx.g)(xx, 0, this.getTotalVertices(), px);
              this._boundingInfo ? this._boundingInfo.reConstruct(gx.minimum, gx.maximum) : this._boundingInfo = new kx.d(gx.minimum, gx.maximum)
            }
            if (this.iH)
              for (let gx = 0; gx < this.iH.length; gx++) this.iH[gx].refreshBoundingInfo(xx);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(xx) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(xx.minimum, xx.maximum) : this._boundingInfo = new kx.d(xx.minimum, xx.maximum), this.iH)
              for (let px = 0; px < this.iH.length; px++) this.iH[px].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(xx, px, gx, Zx, Px, Fx, fx) {
            ! function(xx, px, gx, Zx, Px, Fx, fx) {
              const zx = Ux.i.rN[0],
                kx = Ux.i.Matrix[0],
                sx = Ux.i.Matrix[1],
                ax = px === bx.h.NormalKind ? Ux.o.TransformNormalFromFloatsToRef : Ux.o.TransformCoordinatesFromFloatsToRef;
              for (let bx = 0, wx = 0; bx < xx.length; bx += 3, wx += 4) {
                let px, Nx;
                for (kx.reset(), px = 0; px < 4; px++) Nx = Px[wx + px], Nx > 0 && (Ux.b.FromFloat32ArrayToRefScaled(gx, Math.floor(16 * Zx[wx + px]), Nx, sx), kx.addToSelf(sx));
                if (Fx && fx)
                  for (px = 0; px < 4; px++) Nx = fx[wx + px], Nx > 0 && (Ux.b.FromFloat32ArrayToRefScaled(gx, Math.floor(16 * Fx[wx + px]), Nx, sx), kx.addToSelf(sx));
                ax(xx[bx], xx[bx + 1], xx[bx + 2], kx, zx), zx.toArray(xx, bx)
              }
            }(xx, px, gx, Zx, Px, Fx, fx)
          }
          _getData(px, gx) {
            let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bx.h.PositionKind;
            const Px = px.cache,
              Fx = xx => {
                if (Px) {
                  const px = Px._vertexData || (Px._vertexData = {});
                  return px[xx] || this.copyVerticesData(xx, px), px[xx]
                }
                return this.getVerticesData(xx)
              };
            if (gx || (gx = Fx(Zx)), !gx) return null;
            Px ? (Px._outputData ? Px._outputData.set(gx) : Px._outputData = new Float32Array(gx), gx = Px._outputData) : (px.applyMorph && this.morphTargetManager || px.applySkeleton && this.skeleton || px.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (gx = gx.slice()), px.applyMorph && this.morphTargetManager && function(xx, px, gx) {
              let Zx;
              switch (px) {
                case bx.h.PositionKind:
                  Zx = xx => xx.getPositions();
                  break;
                case bx.h.NormalKind:
                  Zx = xx => xx.getNormals();
                  break;
                case bx.h.TangentKind:
                  Zx = xx => xx.getTangents();
                  break;
                case bx.h.UVKind:
                  Zx = xx => xx.getUVs();
                  break;
                case bx.h.UV2Kind:
                  Zx = xx => xx.getUV2s();
                  break;
                case bx.h.ColorKind:
                  Zx = xx => xx.getColors();
                  break;
                default:
                  return
              }
              for (let Px = 0; Px < xx.length; Px++) {
                let px = xx[Px];
                for (let Ux = 0; Ux < gx.numTargets; Ux++) {
                  const bx = gx.getTarget(Ux),
                    Fx = bx.influence;
                  if (0 !== Fx) {
                    const gx = Zx(bx);
                    gx && (px += (gx[Px] - xx[Px]) * Fx)
                  }
                }
                xx[Px] = px
              }
            }(gx, Zx, this.morphTargetManager);
            const fx = this.bakedVertexAnimationManager;
            let zx = !1;
            if (px.applyBakedVertexAnimation && fx?.isEnabled) {
              const xx = Fx(bx.h.MatricesIndicesKind),
                Px = Fx(bx.h.MatricesWeightsKind);
              if (Px && xx) {
                const Ux = this.numBoneInfluencers > 4,
                  kx = Ux ? Fx(bx.h.MatricesIndicesExtraKind) : null,
                  sx = Ux ? Fx(bx.h.MatricesWeightsExtraKind) : null;
                zx = Hx(gx, Zx, fx, px.bakedVertexAnimationSettings ?? fx.animationParameters, xx, Px, kx, sx, this.numBoneInfluencers)
              }
            }
            if (!zx && px.applySkeleton && this.skeleton) {
              const px = Fx(bx.h.MatricesIndicesKind),
                Px = Fx(bx.h.MatricesWeightsKind);
              if (Px && px) {
                const Ux = this.numBoneInfluencers > 4,
                  fx = Ux ? Fx(bx.h.MatricesIndicesExtraKind) : null,
                  zx = Ux ? Fx(bx.h.MatricesWeightsExtraKind) : null,
                  kx = this.skeleton.getTransformMatrices(this);
                xx._ApplySkeleton(gx, Zx, kx, px, Px, fx, zx)
              }
            }
            if (!1 !== px.updatePositionsArray && Zx === bx.h.PositionKind) {
              const xx = this._internalAbstractMeshDataInfo._positions || [],
                px = xx.length;
              if (xx.length = gx.length / 3, px < xx.length)
                for (let gx = px; gx < xx.length; gx++) xx[gx] = new Ux.o;
              for (let Zx = 0, Px = 0; Zx < xx.length; Zx++, Px += 3) xx[Zx].Egx(gx[Px], gx[Px + 1], gx[Px + 2]);
              this._internalAbstractMeshDataInfo._positions = xx
            }
            return gx
          }
          getNormalsData() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: xx,
              applyMorph: px,
              updatePositionsArray: !1
            }, null, bx.h.NormalKind)
          }
          hxx() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: xx,
              applyMorph: px,
              updatePositionsArray: !1
            }, gx, bx.h.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new kx.d(Ux.o.Zero(), Ux.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(xx) {
            if (!this.iH) return this;
            const px = this.iH.length;
            for (let gx = 0; gx < px; gx++) {
              const Zx = this.iH[gx];
              (px > 1 || !Zx.IsGlobal) && Zx.updateBoundingInfo(xx)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.EN || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(xx) {
            return this.Wm().isInFrustum(xx, this.cullingStrategy)
          }
          isCompletelyInFrustum(xx) {
            return this.Wm().isCompletelyInFrustum(xx)
          }
          Kzx(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = arguments.length > 2 ? arguments[2] : void 0;
            const Zx = this.Wm(),
              Px = xx.Wm();
            if (Zx.intersects(Px, px)) return !0;
            if (gx)
              for (const Ux of this.getChildMeshes())
                if (Ux.Kzx(xx, px, !0)) return !0;
            return !1
          }
          intersectsPoint(xx) {
            return this.Wm().intersectsPoint(xx)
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
            let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const gx = this.pG().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = gx.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, gx.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, xx, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, px), this
          }
          _collideForSubMesh(xx, px, gx) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!xx._lastColliderWorldVertices || !xx._lastColliderTransformMatrix.equals(px)) {
              xx._lastColliderTransformMatrix = px.clone(), xx._lastColliderWorldVertices = [], xx._trianglePlanes = [];
              const gx = xx.verticesStart,
                Zx = xx.verticesStart + xx.verticesCount;
              for (let Px = gx; Px < Zx; Px++) xx._lastColliderWorldVertices.push(Ux.o.TransformCoordinates(this._positions[Px], px))
            }
            return gx._collide(xx._trianglePlanes, xx._lastColliderWorldVertices, this.qbx(), xx.indexStart, xx.indexStart + xx.indexCount, xx.verticesStart, !!xx.jN(), this, this._shouldConvertRHS(), 7 === xx.jN()?.fillMode), this
          }
          _processCollisionsForSubMeshes(xx, px) {
            const gx = this._scene.getCollidingSubMeshCandidates(this, xx),
              Zx = gx.length;
            for (let Px = 0; Px < Zx; Px++) {
              const Ux = gx.data[Px];
              Zx > 1 && !Ux._checkCollision(xx) || this._collideForSubMesh(Ux, px, xx)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(xx) {
            if (!this.Wm()._checkCollision(xx)) return this;
            const px = Ux.i.Matrix[0],
              gx = Ux.i.Matrix[1];
            return Ux.b.ScalingToRef(1 / xx._radius.x, 1 / xx._radius.y, 1 / xx._radius.z, px), this.worldMatrixFromCache.multiplyToRef(px, gx), this._processCollisionsForSubMeshes(xx, gx), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(xx, px, gx) {
            let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Px = arguments.length > 4 ? arguments[4] : void 0,
              bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Fx = new zx.d,
              fx = this.getClassName(),
              kx = "InstancedLinesMesh" === fx || "LinesMesh" === fx || "GreasedLineMesh" === fx ? this.intersectionThreshold : 0,
              sx = this.Wm();
            if (!this.iH) return Fx;
            if (!bx && (!xx.intersectsSphere(sx.vzx, kx) || !xx.intersectsBox(sx.boundingBox, kx))) return Fx;
            if (Zx) return Fx.hit = !bx, Fx.pickedMesh = bx ? null : this, Fx.distance = bx ? 0 : Ux.o.Distance(xx.origin, sx.vzx.center), Fx.subMeshId = 0, Fx;
            if (!this._generatePointsArray()) return Fx;
            let ax = null;
            const wx = this._scene.getIntersectingSubMeshCandidates(this, xx),
              Nx = wx.length;
            let lx = !1;
            for (let Ux = 0; Ux < Nx; Ux++) {
              const xx = wx.data[Ux].jN();
              if (xx && (7 == xx.fillMode || 0 == xx.fillMode || 1 == xx.fillMode || 2 == xx.fillMode || 4 == xx.fillMode)) {
                lx = !0;
                break
              }
            }
            if (!lx) return Fx.hit = !0, Fx.pickedMesh = this, Fx.distance = Ux.o.Distance(xx.origin, sx.vzx.center), Fx.subMeshId = -1, Fx;
            for (let Ux = 0; Ux < Nx; Ux++) {
              const Zx = wx.data[Ux];
              if (Nx > 1 && !bx && !Zx.canIntersects(xx)) continue;
              const Px = Zx.intersects(xx, this._positions, this.qbx(), px, gx);
              if (Px && (px || !ax || Px.distance < ax.distance) && (ax = Px, ax.subMeshId = Zx._id, ax._internalSubMeshId = Ux, px)) break
            }
            if (ax) {
              const px = Px ?? this.getWorldMatrix(),
                gx = Ux.i.rN[0],
                Zx = Ux.i.rN[1];
              Ux.o.TransformCoordinatesToRef(xx.origin, px, gx), xx.direction.scaleToRef(ax.distance, Zx);
              const bx = Ux.o.TransformNormal(Zx, px).addInPlace(gx);
              return Fx.hit = !0, Fx.distance = Ux.o.Distance(gx, bx), Fx.pickedPoint = bx, Fx.pickedMesh = this, Fx.bu = ax.bu || 0, Fx.bv = ax.bv || 0, Fx.subMeshFaceId = ax.faceId, Fx.faceId = ax.faceId + wx.data[ax._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Fx.subMeshId = ax.subMeshId, Fx
            }
            return Fx
          }
          clone(xx, px, gx) {
            return null
          }
          releaseSubMeshes() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.iH)
              for (; this.iH.length;) this.iH[0].dispose(xx);
            else this.iH = [];
            return this
          }
          dispose(xx) {
            let px, gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Zx = this.pG();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Zx.freeActiveMeshes(), Zx.freeRenderingGroups(), Zx.renderingManager.maintainStateBetweenFrames && Zx.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((xx => xx !== this && xx.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), px = 0; px < this._intersectionsInProgress.length; px++) {
              const xx = this._intersectionsInProgress[px],
                gx = xx._intersectionsInProgress.indexOf(this);
              xx._intersectionsInProgress.splice(gx, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Px = Zx.lights;
            for (const bx of Px) {
              let xx = bx.includedOnlyMeshes.indexOf(this); - 1 !== xx && bx.includedOnlyMeshes.splice(xx, 1), xx = bx.excludedMeshes.indexOf(this), -1 !== xx && bx.excludedMeshes.splice(xx, 1);
              const px = bx.getShadowGenerators();
              if (px) {
                const gx = px.values();
                for (let px = gx.next(); !0 !== px.done; px = gx.next()) {
                  const gx = px.value.getShadowMap();
                  gx && gx.renderList && (xx = gx.renderList.indexOf(this), -1 !== xx && gx.renderList.splice(xx, 1))
                }
              }
            }
            this.releaseSubMeshes(Zx._isDisposing);
            const Ux = Zx.uN();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ux.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ux.wipeCaches(), Zx.nG(this), this._parentContainer) {
              const xx = this._parentContainer.meshes.indexOf(this);
              xx > -1 && this._parentContainer.meshes.splice(xx, 1), this._parentContainer = null
            }
            if (gx && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !xx)
              for (px = 0; px < Zx.jH.length; px++) Zx.jH[px].emitter === this && (Zx.jH[px].dispose(), px--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(xx, gx)
          }
          _initFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            xx.facetNormals || (xx.facetNormals = []), xx.facetPositions || (xx.facetPositions = []), xx.facetPartitioning || (xx.facetPartitioning = new Array), xx.facetNb = this.qbx().length / 3 | 0, xx.partitioningSubdivisions = xx.partitioningSubdivisions ? xx.partitioningSubdivisions : 10, xx.partitioningBBoxRatio = xx.partitioningBBoxRatio ? xx.partitioningBBoxRatio : 1.01;
            for (let px = 0; px < xx.facetNb; px++) xx.facetNormals[px] = Ux.o.Zero(), xx.facetPositions[px] = Ux.o.Zero();
            return xx.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            xx.facetDataEnabled || this._initFacetData();
            const px = this.getVerticesData(bx.h.PositionKind),
              gx = this.qbx(),
              Zx = this.getVerticesData(bx.h.NormalKind)?.slice(),
              Px = this.Wm();
            if (xx.facetDepthSort && !xx.facetDepthSortEnabled) {
              if (xx.facetDepthSortEnabled = !0, gx instanceof Uint16Array) xx.depthSortedIndices = new Uint16Array(gx);
              else if (gx instanceof Uint32Array) xx.depthSortedIndices = new Uint32Array(gx);
              else {
                let px = !1;
                for (let xx = 0; xx < gx.length; xx++)
                  if (gx[xx] > 65535) {
                    px = !0;
                    break
                  } xx.depthSortedIndices = px ? new Uint32Array(gx) : new Uint16Array(gx)
              }
              if (xx.facetDepthSortFunction = function(xx, px) {
                  return px.sqDistance - xx.sqDistance
                }, !xx.facetDepthSortFrom) {
                const px = this.pG().activeCamera;
                xx.facetDepthSortFrom = px ? px.position : Ux.o.Zero()
              }
              xx.depthSortedFacets = [];
              for (let px = 0; px < xx.facetNb; px++) {
                const gx = {
                  ind: 3 * px,
                  sqDistance: 0
                };
                xx.depthSortedFacets.push(gx)
              }
              xx.invertedMatrix = Ux.b.Identity(), xx.facetDepthSortOrigin = Ux.o.Zero()
            }
            xx.bbSize.x = Px.maximum.x - Px.minimum.x > Yx.e ? Px.maximum.x - Px.minimum.x : Yx.e, xx.bbSize.y = Px.maximum.y - Px.minimum.y > Yx.e ? Px.maximum.y - Px.minimum.y : Yx.e, xx.bbSize.z = Px.maximum.z - Px.minimum.z > Yx.e ? Px.maximum.z - Px.minimum.z : Yx.e;
            let fx = xx.bbSize.x > xx.bbSize.y ? xx.bbSize.x : xx.bbSize.y;
            if (fx = fx > xx.bbSize.z ? fx : xx.bbSize.z, xx.subDiv.max = xx.partitioningSubdivisions, xx.subDiv.X = Math.floor(xx.subDiv.max * xx.bbSize.x / fx), xx.subDiv.Y = Math.floor(xx.subDiv.max * xx.bbSize.y / fx), xx.subDiv.Z = Math.floor(xx.subDiv.max * xx.bbSize.z / fx), xx.subDiv.X = xx.subDiv.X < 1 ? 1 : xx.subDiv.X, xx.subDiv.Y = xx.subDiv.Y < 1 ? 1 : xx.subDiv.Y, xx.subDiv.Z = xx.subDiv.Z < 1 ? 1 : xx.subDiv.Z, xx.facetParameters.facetNormals = this.getFacetLocalNormals(), xx.facetParameters.facetPositions = this.getFacetLocalPositions(), xx.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), xx.facetParameters.bInfo = Px, xx.facetParameters.bbSize = xx.bbSize, xx.facetParameters.subDiv = xx.subDiv, xx.facetParameters.ratio = this.partitioningBBoxRatio, xx.facetParameters.depthSort = xx.facetDepthSort, xx.facetDepthSort && xx.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(xx.invertedMatrix), Ux.o.TransformCoordinatesToRef(xx.facetDepthSortFrom, xx.invertedMatrix, xx.facetDepthSortOrigin), xx.facetParameters.distanceTo = xx.facetDepthSortOrigin), xx.facetParameters.depthSortedFacets = xx.depthSortedFacets, Zx && Fx.b.ComputeNormals(px, gx, Zx, xx.facetParameters), xx.facetDepthSort && xx.facetDepthSortEnabled) {
              xx.depthSortedFacets.sort(xx.facetDepthSortFunction);
              const px = xx.depthSortedIndices.length / 3 | 0;
              for (let Zx = 0; Zx < px; Zx++) {
                const px = xx.depthSortedFacets[Zx].ind;
                xx.depthSortedIndices[3 * Zx] = gx[px], xx.depthSortedIndices[3 * Zx + 1] = gx[px + 1], xx.depthSortedIndices[3 * Zx + 2] = gx[px + 2]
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
            const px = Ux.o.Zero();
            return this.getFacetPositionToRef(xx, px), px
          }
          getFacetPositionToRef(xx, px) {
            const gx = this.getFacetLocalPositions()[xx],
              Zx = this.getWorldMatrix();
            return Ux.o.TransformCoordinatesToRef(gx, Zx, px), this
          }
          getFacetNormal(xx) {
            const px = Ux.o.Zero();
            return this.getFacetNormalToRef(xx, px), px
          }
          getFacetNormalToRef(xx, px) {
            const gx = this.getFacetLocalNormals()[xx];
            return Ux.o.TransformNormalToRef(gx, this.getWorldMatrix(), px), this
          }
          getFacetsAtLocalCoordinates(xx, px, gx) {
            const Zx = this.Wm(),
              Px = this._internalAbstractMeshDataInfo._facetData,
              Ux = Math.floor((xx - Zx.minimum.x * Px.partitioningBBoxRatio) * Px.subDiv.X * Px.partitioningBBoxRatio / Px.bbSize.x),
              bx = Math.floor((px - Zx.minimum.y * Px.partitioningBBoxRatio) * Px.subDiv.Y * Px.partitioningBBoxRatio / Px.bbSize.y),
              Fx = Math.floor((gx - Zx.minimum.z * Px.partitioningBBoxRatio) * Px.subDiv.Z * Px.partitioningBBoxRatio / Px.bbSize.z);
            return Ux < 0 || Ux > Px.subDiv.max || bx < 0 || bx > Px.subDiv.max || Fx < 0 || Fx > Px.subDiv.max ? null : Px.facetPartitioning[Ux + Px.subDiv.max * bx + Px.subDiv.max * Px.subDiv.max * Fx]
          }
          getClosestFacetAtCoordinates(xx, px, gx, Zx) {
            let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Fx = this.getWorldMatrix(),
              fx = Ux.i.Matrix[5];
            Fx.invertToRef(fx);
            const zx = Ux.i.rN[8];
            Ux.o.TransformCoordinatesFromFloatsToRef(xx, px, gx, fx, zx);
            const kx = this.getClosestFacetAtLocalCoordinates(zx.x, zx.y, zx.z, Zx, Px, bx);
            return Zx && Ux.o.TransformCoordinatesFromFloatsToRef(Zx.x, Zx.y, Zx.z, Fx, Zx), kx
          }
          getClosestFacetAtLocalCoordinates(xx, px, gx, Zx) {
            let Px, Ux, bx, Fx, fx, zx, kx, sx, ax = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              wx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Nx = null;
            const lx = this.getFacetLocalPositions(),
              Ix = this.getFacetLocalNormals(),
              cx = this.getFacetsAtLocalCoordinates(xx, px, gx);
            if (!cx) return null;
            let vx, dx, Yx, qx, hx = Number.MAX_VALUE;
            for (let nx = 0; nx < cx.length; nx++) dx = cx[nx], Yx = Ix[dx], qx = lx[dx], Fx = (xx - qx.x) * Yx.x + (px - qx.y) * Yx.y + (gx - qx.z) * Yx.z, (!ax || ax && wx && Fx >= 0 || ax && !wx && Fx <= 0) && (Fx = Yx.x * qx.x + Yx.y * qx.y + Yx.z * qx.z, fx = -(Yx.x * xx + Yx.y * px + Yx.z * gx - Fx) / (Yx.x * Yx.x + Yx.y * Yx.y + Yx.z * Yx.z), zx = xx + Yx.x * fx, kx = px + Yx.y * fx, sx = gx + Yx.z * fx, Px = zx - xx, Ux = kx - px, bx = sx - gx, vx = Px * Px + Ux * Ux + bx * bx, vx < hx && (hx = vx, Nx = dx, Zx && (Zx.x = zx, Zx.y = kx, Zx.z = sx)));
            return Nx
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const xx = this._internalAbstractMeshDataInfo._facetData;
            return xx.facetDataEnabled && (xx.facetDataEnabled = !1, xx.facetPositions = [], xx.facetNormals = [], xx.facetPartitioning = new Array, xx.facetParameters = {}, xx.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(xx, px) {
            return this
          }
          createNormals(xx) {
            const px = this.getVerticesData(bx.h.PositionKind),
              gx = this.qbx();
            let Zx;
            return Zx = this.isVerticesDataPresent(bx.h.NormalKind) ? this.getVerticesData(bx.h.NormalKind) : [], Fx.b.ComputeNormals(px, gx, Zx, {
              useRightHandedSystem: this.pG().useRightHandedSystem
            }), this.setVerticesData(bx.h.NormalKind, Zx, xx), this
          }
          async optimizeIndicesAsync() {
            const xx = this.qbx();
            if (!xx) return this;
            const {
              OptimizeIndices: px
            } = await gx.e(711).then((() => gx(57966)));
            return px(xx), this.setIndices(xx, this.getTotalVertices()), this
          }
          alignWithNormal(xx, px) {
            px || (px = qx.c.Y);
            const gx = Ux.i.rN[0],
              Zx = Ux.i.rN[1];
            return Ux.o.CrossToRef(px, xx, Zx), Ux.o.CrossToRef(xx, Zx, gx), this.rotationQuaternion ? Ux.d.RotationQuaternionFromAxisToRef(gx, xx, Zx, this.rotationQuaternion) : Ux.o.RotationFromAxisToRef(gx, xx, Zx, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Ix.m)("EdgesRenderer")
          }
          enableEdgesRendering(xx, px, gx) {
            throw (0, Ix.m)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.jH.filter((xx => xx.emitter === this))
          }
        }, (() => {
          const gx = "function" === typeof Symbol && Symbol.metadata ? Object.create(ax[Symbol.metadata] ?? null) : void 0;
          px = [nx.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Zx.h)(xx, null, px, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: xx => "_ApplySkeleton" in xx,
              get: xx => xx._ApplySkeleton
            },
            metadata: gx
          }, null, wx), gx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gx
          })
        })(), xx.OCCLUSION_TYPE_NONE = ((0, Zx.l)(xx, wx), 0), xx.OCCLUSION_TYPE_OPTIMISTIC = 1, xx.OCCLUSION_TYPE_STRICT = 2, xx.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, xx.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, xx.CULLINGSTRATEGY_STANDARD = 0, xx.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, xx.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, xx.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, xx.DefaultIsPickable = !0, xx
      })(),
      yx = !1;

    function Dx() {
      yx || (yx = !0, (0, Lx.f)("BABYLON.AbstractMesh", Xx))
    }(wx = Xx.prototype).createOrUpdateSubmeshesOctree ?? (wx.createOrUpdateSubmeshesOctree = (0, Ix.l)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Nx = Xx.prototype).getPhysicsImpostor ?? (Nx.getPhysicsImpostor = (0, Ix.l)("AbstractMesh", "getPhysicsImpostor")), (lx = Xx.prototype).setPhysicsLinkWith ?? (lx.setPhysicsLinkWith = (0, Ix.l)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Xx.prototype, "occlusionRetryCount") || Object.defineProperty(Xx.prototype, "occlusionRetryCount", (0, Ix.h)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Xx.prototype, "occlusionType") || Object.defineProperty(Xx.prototype, "occlusionType", (0, Ix.h)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Xx.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Xx.prototype, "occlusionQueryAlgorithmType", (0, Ix.h)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Xx.prototype, "isOccluded") || Object.defineProperty(Xx.prototype, "isOccluded", (0, Ix.h)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Xx.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Xx.prototype, "isOcclusionQueryInProgress", (0, Ix.h)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Xx.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Xx.prototype, "forceRenderingWhenOccluded", (0, Ix.h)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Xx.prototype, "occlusionForRenderPassId") || Object.defineProperty(Xx.prototype, "occlusionForRenderPassId", (0, Ix.h)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Xx.prototype, "decalMap") || Object.defineProperty(Xx.prototype, "decalMap", (0, Ix.h)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Xx.prototype, "Qm") || Object.defineProperty(Xx.prototype, "Qm", (0, Ix.h)("AbstractMesh", "Qm")), Object.getOwnPropertyDescriptor(Xx.prototype, "physicsImpostor") || Object.defineProperty(Xx.prototype, "physicsImpostor", (0, Ix.h)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Xx.prototype, "showBoundingBox") || Object.defineProperty(Xx.prototype, "showBoundingBox", (0, Ix.h)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Xx.prototype, "edgesRenderer") || Object.defineProperty(Xx.prototype, "edgesRenderer", (0, Ix.h)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Xx.prototype, "renderOutline") || Object.defineProperty(Xx.prototype, "renderOutline", (0, Ix.h)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Xx.prototype, "renderOverlay") || Object.defineProperty(Xx.prototype, "renderOverlay", (0, Ix.h)("AbstractMesh", "renderOverlay"))
  },
  44521: (xx, px, gx) => {
    gx.d(px, {
      c: () => cx
    });
    var Zx = gx(40666),
      Px = gx(40779),
      Ux = gx(44517),
      bx = gx(44259),
      Fx = gx(44397),
      fx = gx(44530),
      zx = gx(44403),
      kx = gx(44214),
      sx = gx(42401),
      ax = gx(44146),
      wx = gx(44417),
      Nx = gx(40687),
      lx = gx(44533),
      Ix = gx(44181);
    class cx {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(xx) {
        this._boundingBias ? this._boundingBias.iJ(xx) : this._boundingBias = xx.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(xx) {
        const px = new cx(cx.RandomId(), xx.pG());
        return px.applyToMesh(xx), px
      }
      get meshes() {
        return this._meshes
      }
      constructor(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Zx.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Zx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = px || Nx.b.LastCreatedScene, this._scene && (this.id = xx, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.uN(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Px, null !== bx && (this._totalVertices = bx), gx ? this.setAllVerticesData(gx, Px) : null === bx && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Ux && (this.applyToMesh(Ux), Ux.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      pG() {
        return this._scene
      }
      uN() {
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
        for (const px in this._vertexBuffers) xx.add(this._vertexBuffers[px].getWrapperBuffer());
        xx.forEach((xx => {
          xx._rebuild()
        }))
      }
      setAllVerticesData(xx, px) {
        xx.applyToGeometry(this, px), this._notifyUpdate()
      }
      setVerticesData(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        gx && Array.isArray(px) && (px = new Float32Array(px));
        const Px = new bx.h(this._engine, px, xx, {
          updatable: gx,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Zx,
          label: "Geometry_" + this.id + "_" + xx
        });
        this.setVerticesBuffer(Px)
      }
      removeVerticesData(xx) {
        this._vertexBuffers[xx] && (this._vertexBuffers[xx].dispose(), delete this._vertexBuffers[xx]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Px = xx.getKind();
        this._vertexBuffers[Px] && gx && this._vertexBuffers[Px].dispose(), xx._buffer && xx._ownsBuffer && xx._buffer._increaseReferences(), this._vertexBuffers[Px] = xx;
        const Ux = this._meshes,
          Fx = Ux.length;
        if (Px === bx.h.PositionKind) {
          this._totalVertices = px ?? xx._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : xx.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const gx = this._extend && this._extend.minimum || new Zx.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Px = this._extend && this._extend.maximum || new Zx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let xx = 0; xx < Fx; xx++) {
            const px = Ux[xx];
            px.buildBoundingInfo(gx, Px), px._createGlobalSubMesh(px.isUnIndexed), px.computeWorldMatrix(!0), px.synchronizeInstances()
          }
        }
        this._notifyUpdate(Px)
      }
      updateVerticesDataDirectly(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Px = this.getVertexBuffer(xx);
        Px && (Px.updateDirectly(px, gx, Zx), this._notifyUpdate(xx))
      }
      updateVerticesData(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this.getVertexBuffer(xx);
        Zx && (Zx.update(px), xx === bx.h.PositionKind && this._updateBoundingInfo(gx, px), this._notifyUpdate(xx))
      }
      _updateBoundingInfo(xx, px) {
        if (xx && this._updateExtend(px), this._resetPointsArrayCache(), xx) {
          const xx = this._meshes;
          for (const px of xx) {
            px.hasBoundingInfo ? px.Wm().reConstruct(this._extend.minimum, this._extend.maximum) : px.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const xx = px.iH;
            for (const px of xx) px.refreshBoundingInfo()
          }
        }
      }
      _bind(xx, px, gx, Zx) {
        if (!xx) return;
        void 0 === px && (px = this._indexBuffer);
        const Px = this.getVertexBuffers();
        if (!Px) return;
        if (px != this._indexBuffer || !this._vertexArrayObjects && !Zx) return void this._engine.bindBuffers(Px, px, xx, gx);
        const Ux = Zx || this._vertexArrayObjects,
          bx = this._engine;
        Ux[xx.key] || (Ux[xx.key] = bx.recordVertexArrayObject(Px, px, xx, gx)), bx.bindVertexArrayObject(Ux[xx.key], px)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(xx, px, gx) {
        const Zx = this.getVertexBuffer(xx);
        return Zx ? Zx.getFloatData(this._totalVertices, gx || px && 1 !== this._meshes.length) : null
      }
      copyVerticesData(xx, px) {
        const gx = this.getVertexBuffer(xx);
        if (!gx) return;
        px[xx] || (px[xx] = new Float32Array(this._totalVertices * gx.getSize()));
        const Zx = gx.getData();
        Zx && (0, Ix.e)(Zx, gx.getSize(), gx.type, gx.byteOffset, gx.byteStride, gx.normalized, this._totalVertices, px[xx])
      }
      isVertexBufferUpdatable(xx) {
        const px = this._vertexBuffers[xx];
        return !!px && px.isUpdatable()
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
        let px;
        if (!this._vertexBuffers && this._delayInfo)
          for (px in this._delayInfo) xx.push(px);
        else
          for (px in this._vertexBuffers) xx.push(px);
        return xx
      }
      updateIndices(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Zx = xx.length !== this._indices.length;
            if (gx || (this._indices = xx.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, xx, px), Zx)
              for (const xx of this._meshes) xx._createGlobalSubMesh(!0)
          } else this.setIndices(xx, null, !0)
      }
      setIndexBuffer(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = xx, this._totalVertices = px, this._totalIndices = gx, xx.is32Bits = null === Zx ? px > 65535 : Zx;
        for (const Px of this._meshes) Px._createGlobalSubMesh(!0), Px.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = xx, this._indexBufferIsUpdatable = gx, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, gx, "Geometry_" + this.id + "_IndexBuffer")), void 0 != px && (this._totalVertices = px);
        for (const Px of this._meshes) Px._createGlobalSubMesh(!Zx), Px.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      qbx(xx, px) {
        if (!this.isReady()) return null;
        const gx = this._indices;
        return px || xx && 1 !== this._meshes.length ? gx.slice() : gx
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        xx && this._vertexArrayObjects && this._vertexArrayObjects[xx.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[xx.key]), delete this._vertexArrayObjects[xx.key])
      }
      releaseForMesh(xx, px) {
        const gx = this._meshes,
          Zx = gx.indexOf(xx); - 1 !== Zx && (gx.splice(Zx, 1), this._vertexArrayObjects && xx._invalidateInstanceVertexArrayObject(), xx._geometry = null, 0 === gx.length && px && this.dispose())
      }
      applyToMesh(xx) {
        if (xx._geometry === this) return;
        const px = xx._geometry;
        px && px.releaseForMesh(xx), this._vertexArrayObjects && xx._invalidateInstanceVertexArrayObject();
        const gx = this._meshes;
        xx._geometry = this, xx._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), gx.push(xx), this.isReady() ? this._applyToMesh(xx) : this._boundingInfo && xx.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!xx && (xx = this.getVerticesData(bx.h.PositionKind), !xx)) return;
          this._extend = (0, wx.g)(xx, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(xx) {
        for (const px in this._vertexBuffers) {
          const gx = this._vertexBuffers[px];
          gx._buffer.getBuffer() || gx.create(), px === bx.h.PositionKind && (this._extend || this._updateExtend(), xx.buildBoundingInfo(this._extend.minimum, this._extend.maximum), xx._createGlobalSubMesh(xx.isUnIndexed), xx._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), xx._syncGeometryWithMorphTargetManager(), xx.synchronizeInstances()
      }
      _notifyUpdate(xx) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, xx), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const px of this._meshes) px._markSubMeshesAsAttributesDirty()
      }
      load(xx, px) {
        2 !== this.delayLoadState && (this.isReady() ? px && px() : (this.delayLoadState = 2, this._queueLoad(xx, px)))
      }
      _queueLoad(xx, px) {
        this.delayLoadingFile && (xx.addPendingData(this), (async () => {
          try {
            const gx = await xx._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void xx.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(gx), this), this.delayLoadState = 1, this._delayInfo = [], xx.removePendingData(this);
            const Zx = this._meshes,
              Px = Zx.length;
            for (let xx = 0; xx < Px; xx++) this._applyToMesh(Zx[xx]);
            px && px()
          } catch (gx) {
            xx.removePendingData(this), xx.Iy || sx.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${gx}`)
          }
        })())
      }
      toLeftHanded() {
        const xx = this.qbx(!1);
        if (null != xx && xx.length > 0) {
          for (let px = 0; px < xx.length; px += 3) {
            const gx = xx[px + 0];
            xx[px + 0] = xx[px + 2], xx[px + 2] = gx
          }
          this.setIndices(xx)
        }
        const px = this.getVerticesData(bx.h.PositionKind, !1);
        if (null != px && px.length > 0) {
          for (let xx = 0; xx < px.length; xx += 3) px[xx + 2] = -px[xx + 2];
          this.setVerticesData(bx.h.PositionKind, px, !1)
        }
        const gx = this.getVerticesData(bx.h.NormalKind, !1);
        if (null != gx && gx.length > 0) {
          for (let xx = 0; xx < gx.length; xx += 3) gx[xx + 2] = -gx[xx + 2];
          this.setVerticesData(bx.h.NormalKind, gx, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const xx = this.getVerticesData(bx.h.PositionKind);
        if (!xx || 0 === xx.length) return !1;
        for (let px = 3 * this._positionsCache.length, gx = this._positionsCache.length; px < xx.length; px += 3, ++gx) this._positionsCache[gx] = Zx.o.FromArray(xx, px);
        for (let px = 0, gx = 0; px < xx.length; px += 3, ++gx) this._positionsCache[gx].set(xx[0 + px], xx[1 + px], xx[2 + px]);
        return this._positionsCache.length = xx.length / 3, this._positions = this._positionsCache, !0
      }
      Iy() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const gx in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[gx]);
          this._vertexArrayObjects = {};
          const xx = this._meshes,
            px = xx.length;
          for (let gx = 0; gx < px; gx++) xx[gx]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const xx = this._meshes,
          px = xx.length;
        let gx;
        for (gx = 0; gx < px; gx++) this.releaseForMesh(xx[gx]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Zx in this._vertexBuffers) this._vertexBuffers[Zx].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const xx = this._parentContainer.geometries.indexOf(this);
          xx > -1 && this._parentContainer.geometries.splice(xx, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(xx) {
        const px = new cx(xx, this._scene),
          gx = this.qbx(void 0, !0);
        gx && px.setIndices(gx);
        let Zx, Px = !1;
        for (Zx in this._vertexBuffers) {
          const xx = this.getVertexBuffer(Zx),
            gx = xx.getData();
          if (!gx) continue;
          const Ux = xx.isUpdatable(),
            Fx = xx.getSize(),
            {
              type: fx,
              byteOffset: zx,
              byteStride: kx,
              normalized: sx
            } = xx;
          Px = Px || Ux;
          let ax = this._totalVertices;
          if (xx.getIsInstanced()) {
            let xx;
            xx = gx instanceof Array ? 4 * gx.length : gx.byteLength, ax = xx / kx
          }
          const wx = (0, Ix.p)(gx, Fx, fx, zx, kx, ax, !0),
            Nx = new bx.h(this._engine, wx, Zx, {
              updatable: Ux,
              useBytes: !1,
              stride: Fx,
              size: Fx,
              offset: 0,
              type: fx,
              normalized: sx,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            });
          px.setVerticesBuffer(Nx, ax)
        }
        for (Zx in px._updatable = Px, px.delayLoadState = this.delayLoadState, px.delayLoadingFile = this.delayLoadingFile, px._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) px._delayInfo = px._delayInfo || [], px._delayInfo.push(Zx);
        return px._boundingInfo = new zx.d(this._extend.minimum, this._extend.maximum), px
      }
      serialize() {
        const xx = {};
        return xx.id = this.id, xx.uniqueId = this.uniqueId, xx.updatable = this._updatable, ax.e && ax.e.HasTags(this) && (xx.tags = ax.e.GetTags(this)), xx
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
        return this.isVerticesDataPresent(bx.h.PositionKind) && (xx.positions = this._toNumberArray(this.getVerticesData(bx.h.PositionKind)), this.isVertexBufferUpdatable(bx.h.PositionKind) && (xx.positionsUpdatable = !0)), this.isVerticesDataPresent(bx.h.NormalKind) && (xx.normals = this._toNumberArray(this.getVerticesData(bx.h.NormalKind)), this.isVertexBufferUpdatable(bx.h.NormalKind) && (xx.normalsUpdatable = !0)), this.isVerticesDataPresent(bx.h.TangentKind) && (xx.tangents = this._toNumberArray(this.getVerticesData(bx.h.TangentKind)), this.isVertexBufferUpdatable(bx.h.TangentKind) && (xx.tangentsUpdatable = !0)), this.isVerticesDataPresent(bx.h.UVKind) && (xx.uvs = this._toNumberArray(this.getVerticesData(bx.h.UVKind)), this.isVertexBufferUpdatable(bx.h.UVKind) && (xx.uvsUpdatable = !0)), this.isVerticesDataPresent(bx.h.UV2Kind) && (xx.uvs2 = this._toNumberArray(this.getVerticesData(bx.h.UV2Kind)), this.isVertexBufferUpdatable(bx.h.UV2Kind) && (xx.uvs2Updatable = !0)), this.isVerticesDataPresent(bx.h.UV3Kind) && (xx.uvs3 = this._toNumberArray(this.getVerticesData(bx.h.UV3Kind)), this.isVertexBufferUpdatable(bx.h.UV3Kind) && (xx.uvs3Updatable = !0)), this.isVerticesDataPresent(bx.h.UV4Kind) && (xx.uvs4 = this._toNumberArray(this.getVerticesData(bx.h.UV4Kind)), this.isVertexBufferUpdatable(bx.h.UV4Kind) && (xx.uvs4Updatable = !0)), this.isVerticesDataPresent(bx.h.UV5Kind) && (xx.uvs5 = this._toNumberArray(this.getVerticesData(bx.h.UV5Kind)), this.isVertexBufferUpdatable(bx.h.UV5Kind) && (xx.uvs5Updatable = !0)), this.isVerticesDataPresent(bx.h.UV6Kind) && (xx.uvs6 = this._toNumberArray(this.getVerticesData(bx.h.UV6Kind)), this.isVertexBufferUpdatable(bx.h.UV6Kind) && (xx.uvs6Updatable = !0)), this.isVerticesDataPresent(bx.h.ColorKind) && (xx.colors = this._toNumberArray(this.getVerticesData(bx.h.ColorKind)), this.isVertexBufferUpdatable(bx.h.ColorKind) && (xx.colorsUpdatable = !0)), this.isVerticesDataPresent(bx.h.MatricesIndicesKind) && (xx.matricesIndices = this._toNumberArray(this.getVerticesData(bx.h.MatricesIndicesKind)), xx.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(bx.h.MatricesIndicesKind) && (xx.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(bx.h.MatricesWeightsKind) && (xx.matricesWeights = this._toNumberArray(this.getVerticesData(bx.h.MatricesWeightsKind)), this.isVertexBufferUpdatable(bx.h.MatricesWeightsKind) && (xx.matricesWeightsUpdatable = !0)), xx.indices = this._toNumberArray(this.qbx()), xx
      }
      static ExtractFromMesh(xx, px) {
        const gx = xx._geometry;
        return gx ? gx.copy(px) : null
      }
      static RandomId() {
        return kx.e.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(xx, px) {
        for (let gx = 0; gx < px.geometries.length; gx++)
          if (px.geometries[gx]._loadedUniqueId === xx) return px.geometries[gx];
        return null
      }
      static _ImportGeometry(xx, px) {
        const gx = px.pG(),
          Zx = xx.geometryUniqueId,
          Ux = xx.geometryId;
        if (Zx || Ux) {
          const xx = Zx ? this._GetGeometryByLoadedUniqueId(Zx, gx) : gx.getGeometryById(Ux);
          xx && xx.applyToMesh(px)
        } else if (xx instanceof ArrayBuffer) {
          const gx = px._binaryInfo;
          if (gx.positionsAttrDesc && gx.positionsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.positionsAttrDesc.offset, gx.positionsAttrDesc.count);
            px.setVerticesData(bx.h.PositionKind, Zx, !1)
          }
          if (gx.normalsAttrDesc && gx.normalsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.normalsAttrDesc.offset, gx.normalsAttrDesc.count);
            px.setVerticesData(bx.h.NormalKind, Zx, !1)
          }
          if (gx.tangetsAttrDesc && gx.tangetsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.tangetsAttrDesc.offset, gx.tangetsAttrDesc.count);
            px.setVerticesData(bx.h.TangentKind, Zx, !1)
          }
          if (gx.uvsAttrDesc && gx.uvsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvsAttrDesc.offset, gx.uvsAttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UVKind, Zx, !1)
          }
          if (gx.uvs2AttrDesc && gx.uvs2AttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvs2AttrDesc.offset, gx.uvs2AttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UV2Kind, Zx, !1)
          }
          if (gx.uvs3AttrDesc && gx.uvs3AttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvs3AttrDesc.offset, gx.uvs3AttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UV3Kind, Zx, !1)
          }
          if (gx.uvs4AttrDesc && gx.uvs4AttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvs4AttrDesc.offset, gx.uvs4AttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UV4Kind, Zx, !1)
          }
          if (gx.uvs5AttrDesc && gx.uvs5AttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvs5AttrDesc.offset, gx.uvs5AttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UV5Kind, Zx, !1)
          }
          if (gx.uvs6AttrDesc && gx.uvs6AttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.uvs6AttrDesc.offset, gx.uvs6AttrDesc.count);
            if (lx.e)
              for (let xx = 1; xx < Zx.length; xx += 2) Zx[xx] = 1 - Zx[xx];
            px.setVerticesData(bx.h.UV6Kind, Zx, !1)
          }
          if (gx.colorsAttrDesc && gx.colorsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.colorsAttrDesc.offset, gx.colorsAttrDesc.count);
            px.setVerticesData(bx.h.ColorKind, Zx, !1, gx.colorsAttrDesc.stride)
          }
          if (gx.matricesIndicesAttrDesc && gx.matricesIndicesAttrDesc.count > 0) {
            const Zx = new Int32Array(xx, gx.matricesIndicesAttrDesc.offset, gx.matricesIndicesAttrDesc.count),
              Px = [];
            for (let xx = 0; xx < Zx.length; xx++) {
              const px = Zx[xx];
              Px.push(255 & px), Px.push((65280 & px) >> 8), Px.push((16711680 & px) >> 16), Px.push(px >> 24 & 255)
            }
            px.setVerticesData(bx.h.MatricesIndicesKind, Px, !1)
          }
          if (gx.matricesIndicesExtraAttrDesc && gx.matricesIndicesExtraAttrDesc.count > 0) {
            const Zx = new Int32Array(xx, gx.matricesIndicesExtraAttrDesc.offset, gx.matricesIndicesExtraAttrDesc.count),
              Px = [];
            for (let xx = 0; xx < Zx.length; xx++) {
              const px = Zx[xx];
              Px.push(255 & px), Px.push((65280 & px) >> 8), Px.push((16711680 & px) >> 16), Px.push(px >> 24 & 255)
            }
            px.setVerticesData(bx.h.MatricesIndicesExtraKind, Px, !1)
          }
          if (gx.matricesWeightsAttrDesc && gx.matricesWeightsAttrDesc.count > 0) {
            const Zx = new Float32Array(xx, gx.matricesWeightsAttrDesc.offset, gx.matricesWeightsAttrDesc.count);
            px.setVerticesData(bx.h.MatricesWeightsKind, Zx, !1)
          }
          if (gx.indicesAttrDesc && gx.indicesAttrDesc.count > 0) {
            const Zx = new Int32Array(xx, gx.indicesAttrDesc.offset, gx.indicesAttrDesc.count);
            px.setIndices(Zx, null)
          }
          if (gx.subMeshesAttrDesc && gx.subMeshesAttrDesc.count > 0) {
            const Zx = new Int32Array(xx, gx.subMeshesAttrDesc.offset, 5 * gx.subMeshesAttrDesc.count);
            px.iH = [];
            for (let xx = 0; xx < gx.subMeshesAttrDesc.count; xx++) {
              const gx = Zx[5 * xx + 0],
                Px = Zx[5 * xx + 1],
                Ux = Zx[5 * xx + 2],
                bx = Zx[5 * xx + 3],
                fx = Zx[5 * xx + 4];
              Fx.e.AddToMesh(gx, Px, Ux, bx, fx, px)
            }
          }
        } else if (xx.positions && xx.normals && xx.indices) {
          if (px.setVerticesData(bx.h.PositionKind, xx.positions, xx.positions._updatable || xx.positionsUpdatable), px.setVerticesData(bx.h.NormalKind, xx.normals, xx.normals._updatable || xx.normalsUpdatable), xx.tangents && px.setVerticesData(bx.h.TangentKind, xx.tangents, xx.tangents._updatable || xx.tangentsUpdatable), xx.uvs && px.setVerticesData(bx.h.UVKind, xx.uvs, xx.uvs._updatable || xx.uvsUpdatable), xx.uvs2 && px.setVerticesData(bx.h.UV2Kind, xx.uvs2, xx.uvs2._updatable || xx.uvs2Updatable), xx.uvs3 && px.setVerticesData(bx.h.UV3Kind, xx.uvs3, xx.uvs3._updatable || xx.uvs3Updatable), xx.uvs4 && px.setVerticesData(bx.h.UV4Kind, xx.uvs4, xx.uvs4._updatable || xx.uvs4Updatable), xx.uvs5 && px.setVerticesData(bx.h.UV5Kind, xx.uvs5, xx.uvs5._updatable || xx.uvs5Updatable), xx.uvs6 && px.setVerticesData(bx.h.UV6Kind, xx.uvs6, xx.uvs6._updatable || xx.uvs6Updatable), xx.colors && px.setVerticesData(bx.h.ColorKind, Px.c.CheckColors4(xx.colors, xx.positions.length / 3), xx.colors._updatable), xx.matricesIndices)
            if (xx.matricesIndices._isExpanded || xx.matricesIndicesExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExpanded, px.setVerticesData(bx.h.MatricesIndicesKind, xx.matricesIndices, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable);
            else {
              const gx = [];
              for (let px = 0; px < xx.matricesIndices.length; px++) {
                const Zx = xx.matricesIndices[px];
                gx.push(255 & Zx), gx.push((65280 & Zx) >> 8), gx.push((16711680 & Zx) >> 16), gx.push(Zx >> 24 & 255)
              }
              px.setVerticesData(bx.h.MatricesIndicesKind, gx, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable)
            } if (xx.matricesIndicesExtra)
            if (xx.matricesIndicesExtraExpanded || xx.matricesIndicesExtra._isExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExtraExpanded, px.setVerticesData(bx.h.MatricesIndicesExtraKind, xx.matricesIndicesExtra, xx.matricesIndicesExtra._updatable || xx.matricesIndicesExtraUpdatable);
            else {
              const gx = [];
              for (let px = 0; px < xx.matricesIndicesExtra.length; px++) {
                const Zx = xx.matricesIndicesExtra[px];
                gx.push(255 & Zx), gx.push((65280 & Zx) >> 8), gx.push((16711680 & Zx) >> 16), gx.push(Zx >> 24 & 255)
              }
              px.setVerticesData(bx.h.MatricesIndicesExtraKind, gx, xx.matricesIndicesExtra._updatable || xx.matricesIndicesExtraUpdatable)
            } xx.matricesWeights && (cx._CleanMatricesWeights(xx, px), px.setVerticesData(bx.h.MatricesWeightsKind, xx.matricesWeights, xx.matricesWeights._updatable)), xx.matricesWeightsExtra && px.setVerticesData(bx.h.MatricesWeightsExtraKind, xx.matricesWeightsExtra, xx.matricesWeights._updatable), px.setIndices(xx.indices, null)
        }
        if (xx.iH) {
          px.iH = [];
          for (let gx = 0; gx < xx.iH.length; gx++) {
            const Zx = xx.iH[gx];
            Fx.e.AddToMesh(Zx.materialIndex, Zx.verticesStart, Zx.verticesCount, Zx.indexStart, Zx.indexCount, px)
          }
        }
        px._shouldGenerateFlatShading && (px.convertToFlatShadedMesh(), px._shouldGenerateFlatShading = !1), px.computeWorldMatrix(!0), gx.onMeshImportedObservable.notifyObservers(px)
      }
      static _CleanMatricesWeights(xx, px) {
        const gx = .001;
        if (!fx.b.CleanBoneMatrixWeights) return;
        let Zx;
        if (!(xx.skeletonId > -1)) return;
        {
          const gx = px.pG().getLastSkeletonById(xx.skeletonId);
          if (!gx) return;
          Zx = gx.bones.length
        }
        const Px = px.getVerticesData(bx.h.MatricesIndicesKind),
          Ux = px.getVerticesData(bx.h.MatricesIndicesExtraKind),
          Fx = xx.matricesWeights,
          zx = xx.matricesWeightsExtra,
          kx = xx.numBoneInfluencer,
          sx = Fx.length;
        for (let bx = 0; bx < sx; bx += 4) {
          let xx = 0,
            px = -1;
          for (let Zx = 0; Zx < 4; Zx++) {
            const Px = Fx[bx + Zx];
            xx += Px, Px < gx && px < 0 && (px = Zx)
          }
          if (zx)
            for (let Zx = 0; Zx < 4; Zx++) {
              const Px = zx[bx + Zx];
              xx += Px, Px < gx && px < 0 && (px = Zx + 4)
            }
          if ((px < 0 || px > kx - 1) && (px = kx - 1), xx > gx) {
            const px = 1 / xx;
            for (let xx = 0; xx < 4; xx++) Fx[bx + xx] *= px;
            if (zx)
              for (let xx = 0; xx < 4; xx++) zx[bx + xx] *= px
          } else px >= 4 ? (zx[bx + px - 4] = 1 - xx, Ux[bx + px - 4] = Zx) : (Fx[bx + px] = 1 - xx, Px[bx + px] = Zx)
        }
        px.setVerticesData(bx.h.MatricesIndicesKind, Px), xx.matricesWeightsExtra && px.setVerticesData(bx.h.MatricesIndicesExtraKind, Ux)
      }
      static Parse(xx, px, gx) {
        const Px = new cx(xx.id, px, void 0, xx.updatable);
        return Px._loadedUniqueId = xx.uniqueId, ax.e && ax.e.AddTagsTo(Px, xx.tags), xx.delayLoadingFile ? (Px.delayLoadState = 4, Px.delayLoadingFile = gx + xx.delayLoadingFile, Px._boundingInfo = new zx.d(Zx.o.FromArray(xx.boundingBoxMinimum), Zx.o.FromArray(xx.boundingBoxMaximum)), Px._delayInfo = [], xx.hasUVs && Px._delayInfo.push(bx.h.UVKind), xx.hasUVs2 && Px._delayInfo.push(bx.h.UV2Kind), xx.hasUVs3 && Px._delayInfo.push(bx.h.UV3Kind), xx.hasUVs4 && Px._delayInfo.push(bx.h.UV4Kind), xx.hasUVs5 && Px._delayInfo.push(bx.h.UV5Kind), xx.hasUVs6 && Px._delayInfo.push(bx.h.UV6Kind), xx.hasColors && Px._delayInfo.push(bx.h.ColorKind), xx.hasMatricesIndices && Px._delayInfo.push(bx.h.MatricesIndicesKind), xx.hasMatricesWeights && Px._delayInfo.push(bx.h.MatricesWeightsKind), Px._delayLoadingFunction = Ux.b.ImportVertexData) : Ux.b.ImportVertexData(xx, Px), px.pushGeometry(Px, !0), Px
      }
    }
  },
  44564: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      i: () => Nx
    });
    var Zx = gx(40666),
      Px = gx(42401),
      Ux = gx(44541),
      bx = gx(44508),
      Fx = gx(42396),
      fx = gx(44550),
      zx = gx(44259),
      kx = gx(40711);
    class sx extends Ux.e {
      constructor(xx, px) {
        super(xx, px.pG()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, px.egx(this), this._sourceMesh = px, this._unIndexed = px._unIndexed, this.position.iJ(px.position), this.rotation.iJ(px.rotation), this.os.iJ(px.os), px.rotationQuaternion && (this.rotationQuaternion = px.rotationQuaternion.clone()), this.animations = px.animations.slice();
        for (const gx of px.getAnimationRanges()) null != gx && this.createAnimationRange(gx.name, gx.from, gx.to);
        if (this.infiniteDistance = px.infiniteDistance, this.setPivotMatrix(px.getPivotMatrix()), px.skeleton || px.morphTargetManager || !px.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const xx = px.Wm();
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
        this._sourceMesh?.receiveShadows !== xx && Px.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(xx) {
        this._sourceMesh?.material !== xx && Px.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(xx) {
        this._sourceMesh?.visibility !== xx && Px.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(xx) {
        this._sourceMesh?.skeleton !== xx && Px.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(xx) {
        this._sourceMesh && xx !== this._sourceMesh.renderingGroupId && Px.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(xx) {
        this._sourceMesh && xx !== this._sourceMesh.meshBlendingTag && Px.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get Mzx() {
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
      getVerticesData(xx, px, gx) {
        return this._sourceMesh.getVerticesData(xx, px, gx)
      }
      copyVerticesData(xx, px) {
        this._sourceMesh.copyVerticesData(xx, px)
      }
      getVertexBuffer(xx, px) {
        return this._sourceMesh.getVertexBuffer(xx, px)
      }
      setVerticesData(xx, px, gx, Zx) {
        return this.Mzx && this.Mzx.setVerticesData(xx, px, gx, Zx), this.Mzx
      }
      updateVerticesData(xx, px, gx, Zx) {
        return this.Mzx && this.Mzx.updateVerticesData(xx, px, gx, Zx), this.Mzx
      }
      setIndices(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.Mzx && this.Mzx.setIndices(xx, px), this.Mzx
      }
      isVerticesDataPresent(xx) {
        return this._sourceMesh.isVerticesDataPresent(xx)
      }
      qbx() {
        return this._sourceMesh.qbx()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let xx, px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Wm().isLocked) return this;
        xx = "object" === typeof px ? px : {
          applySkeleton: px,
          applyMorph: gx
        };
        const Zx = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(xx, null, zx.h.PositionKind), Zx), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(xx, px) {
        if (super._activate(xx, px), this._sourceMesh.iH || Px.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, xx), px) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== fx.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Zx.b);
          const xx = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Zx.i.rN[7].iJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.iJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.iJ(Zx.i.rN[7]), this._currentLOD._masterMesh = xx, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get wG() {
        return !0
      }
      getLOD(xx) {
        if (!xx) return this;
        const px = this.Mzx.getLODLevels();
        if (px && 0 !== px.length) {
          const px = this.Wm();
          this._currentLOD = this.Mzx.getLOD(xx, px.vzx)
        } else this._currentLOD = this.Mzx;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(xx) {
        return this.Mzx._preActivateForIntermediateRendering(xx)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.iH)
          for (let xx = 0; xx < this._sourceMesh.iH.length; xx++) this._sourceMesh.iH[xx].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.Wm().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(xx);
        if (Fx.d.DeepCopy(this, Zx, ["name", "iH", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "Mzx", "wG", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Vzx", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Rzx", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), px && (Zx.parent = px), !gx)
          for (let Px = 0; Px < this.pG().meshes.length; Px++) {
            const xx = this.pG().meshes[Px];
            xx.parent === this && xx.clone(xx.name, Zx)
          }
        return Zx.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Zx), Zx
      }
      dispose(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.ygx(this), super.dispose(xx, px)
      }
      _serializeAsParent(xx) {
        super._serializeAsParent(xx), xx.parentId = this._sourceMesh.uniqueId, xx.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0, px && px.newSourcedMesh);
        Zx && gx && gx(this, Zx);
        for (const Px of this.getChildTransformNodes(!0)) Px.instantiateHierarchy(Zx, px, gx);
        return Zx
      }
    }
    let ax = !1;

    function wx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < px.length; Ux++) {
        const bx = xx[px[Ux]] ?? 0,
          Fx = Px + gx[Ux];
        bx.toArray ? bx.toArray(Zx, Fx) : bx.copyToArray ? bx.copyToArray(Zx, Fx) : Zx[Fx] = bx
      }
    }

    function Nx() {
      ax || (ax = !0, bx.b._instancedMeshFactory = (xx, px) => {
        const gx = new sx(xx, px);
        if (px.Qm) {
          gx.Qm = {};
          for (const xx in px.Qm) gx.Qm[xx] = px.Qm[xx]
        }
        return gx
      }, bx.b.prototype.Tm = function(xx, px) {
        if (!this.Qm) {
          this.Qm = {};
          for (const xx of this.instances) xx.Qm = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.uN().getCaps().vertexArrayObject ? {} : void 0
        }), this.Qm[xx] = null, this._userInstancedBuffersStorage.strides[xx] = px;
        const gx = this._userInstancedBuffersStorage;
        gx.interleavedKinds = [], gx.interleavedOffsets = [], gx.interleavedRowStride = 0;
        for (const Zx in gx.strides) gx.interleavedKinds.push(Zx), gx.interleavedOffsets.push(gx.interleavedRowStride), gx.interleavedRowStride += gx.strides[Zx];
        gx.interleavedData = new Float32Array(32 * gx.interleavedRowStride);
        for (const Zx in gx.interleavedBuffers) gx.interleavedBuffers[Zx].buffer.dispose();
        gx.interleavedBuffers = {}, gx.vertexBuffers[xx] = null;
        for (const Zx of this.instances) Zx.Qm[xx] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, bx.b.prototype._processInstancedBuffers = function(xx, px) {
        const gx = this._userInstancedBuffersStorage,
          Zx = gx.interleavedRowStride;
        if (!Zx) return;
        const Px = xx ? xx.length : 0,
          Ux = (Px + 1) * Zx;
        let bx = gx.interleavedData;
        if (bx.length < Ux) {
          let xx = bx.length;
          for (; xx < Ux;) xx *= 2;
          bx = gx.interleavedData = new Float32Array(xx)
        }
        const Fx = gx.interleavedKinds,
          fx = gx.interleavedOffsets;
        let kx = 0;
        px && (wx(this.Qm, Fx, fx, bx, kx), kx += Zx);
        for (let zx = 0; zx < Px; zx++) wx(xx[zx].Qm, Fx, fx, bx, kx), kx += Zx;
        let sx = "shared",
          ax = gx.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (sx = this._instanceDataStorage.engine.currentRenderPassId, gx.renderPasses || (gx.renderPasses = {}), gx.renderPasses[sx] || (gx.renderPasses[sx] = {}), ax = gx.renderPasses[sx]);
        const Nx = gx.interleavedBuffers[sx];
        let lx = !Nx || Nx.data !== bx;
        for (let zx = 0; !lx && zx < Fx.length; zx++) lx = !ax[Fx[zx]];
        if (!lx) return void Nx.buffer.updateDirectly(bx, 0);
        Nx?.buffer.dispose();
        const Ix = new zx.c(this.uN(), bx, !0, Zx, !1, !0);
        for (let zx = 0; zx < Fx.length; zx++) {
          const xx = Fx[zx],
            px = Ix.createVertexBuffer(xx, fx[zx], gx.strides[xx]);
          px.hashCode += px.byteOffset * 2 ** 24, ax[xx] = px
        }
        gx.interleavedBuffers[sx] = {
          buffer: Ix,
          data: bx
        }, this._invalidateInstanceVertexArrayObject()
      }, bx.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const xx in this._userInstancedBuffersStorage.vertexArrayObjects) this.uN().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[xx]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, bx.b.prototype._disposeInstanceSpecificData = function() {
        for (const px in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[px].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const px in this.Qm) this._userInstancedBuffersStorage.vertexBuffers[px] && this._userInstancedBuffersStorage.vertexBuffers[px].dispose();
        const xx = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (xx) {
          for (const px in xx) xx[px].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.Qm = {}
      }, (0, kx.f)("BABYLON.InstancedMesh", sx))
    }
  },
  44508: (xx, px, gx) => {
    gx.d(px, {
      b: () => jx,
      c: () => Ax,
      g: () => Gx
    });
    var Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx = gx(40693),
      vx = gx(44214),
      dx = gx(44160),
      Yx = gx(42396),
      qx = gx(44146),
      hx = gx(44513),
      nx = gx(44319),
      ox = gx(40666),
      Lx = gx(40779),
      Tx = gx(44328),
      Cx = gx(44259),
      Hx = gx(44517),
      Bx = gx(44521),
      ex = gx(44541),
      Xx = gx(44397),
      yx = gx(44391),
      Dx = gx(44481),
      Jx = gx(44555),
      Qx = gx(44530),
      Kx = gx(44143),
      Wx = gx(42401),
      tx = gx(40711),
      Ox = gx(44002),
      Vx = gx(44281);
    class Mx {
      constructor(xx, px) {
        this.distanceOrScreenCoverage = xx, this.mesh = px
      }
    }
    class Gx {}
    class Sx {
      constructor() {
        this.batchCache = new ix(this), this.batchCacheReplacementModeInFrozenMode = new ix(this), this.instancesBufferSize = 2048
      }
    }
    class ux {
      constructor() {
        this.renderPasses = {}
      }
    }
    class ix {
      constructor(xx) {
        this.parent = xx, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class rx {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class mx {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Ex = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class jx extends ex.e {
      static _GetDefaultSideOrientation(xx) {
        return xx || jx.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== xx && (xx && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Cx.h.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Cx.h.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = xx, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new cx.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new cx.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new cx.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new cx.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new cx.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(xx) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(xx)
      }
      get Vzx() {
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
      _copySource(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Px = this.pG();
        if (xx._geometry && xx._geometry.applyToMesh(this), Yx.d.DeepCopy(xx, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Vzx", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "wG", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Rzx", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = xx, Px.useClonedMeshMap && (xx._internalMeshDataInfo.meshMap || (xx._internalMeshDataInfo.meshMap = {}), xx._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = xx._originalBuilderSideOrientation, this._creationDataStorage = xx._creationDataStorage, xx._ranges) {
          const px = xx._ranges;
          for (const xx in px) Object.prototype.hasOwnProperty.call(px, xx) && px[xx] && this.createAnimationRange(xx, px[xx].from, px[xx].to)
        }
        if (xx.metadata && xx.metadata.clone ? this.metadata = xx.metadata.clone() : this.metadata = xx.metadata, this._internalMetadata = xx._internalMetadata, this.meshBlendingTag = xx.meshBlendingTag, qx.e && qx.e.HasTags(xx) && qx.e.AddTagsTo(this, qx.e.GetTags(xx, !0)), this.pT(xx.isEnabled(!1)), this.parent = xx.parent, this.setPivotMatrix(xx.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + xx.id, this.material = xx.material, !px) {
          const Px = xx.getDescendants(!0);
          for (let xx = 0; xx < Px.length; xx++) {
            const Ux = Px[xx];
            Ux._isMesh ? (Ex.parent = this, Ex.doNotCloneChildren = px, Ex.clonePhysicsImpostor = gx, Ex.cloneThinInstances = Zx, Ux.clone(this.name + "." + Ux.name, Ex)) : Ux.clone && Ux.clone(this.name + "." + Ux.name, this)
          }
        }
        if (xx.morphTargetManager && (this.morphTargetManager = xx.morphTargetManager), (0, Ox.d)(Px.getPhysicsEngine)) {
          const px = Px.getPhysicsEngine();
          if (gx && px)
            if (1 === px.getPluginVersion()) {
              const gx = px.getImpostorForPhysicsObject(xx);
              gx && (this.physicsImpostor = gx.clone(this))
            } else 2 === px.getPluginVersion() && xx.physicsBody && xx.physicsBody.clone(this)
        }
        for (let Ux = 0; Ux < Px.jH.length; Ux++) {
          const px = Px.jH[Ux];
          px.emitter === xx && px.clone(px.name, this)
        }
        if (this.skeleton = xx.skeleton, Zx && (xx._thinInstanceDataStorage.matrixData ? (this.Mgx("matrix", new Float32Array(xx._thinInstanceDataStorage.matrixData), 16, !xx._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = xx._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = xx._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = xx._thinInstanceDataStorage.matrixBufferSize, xx._userThinInstanceBuffersStorage)) {
          const px = xx._userThinInstanceBuffersStorage;
          for (const xx in px.data) this.Mgx(xx, new Float32Array(px.data[xx]), px.strides[xx], !px.vertexBuffers?.[xx]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[xx] = px.sizes[xx]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(xx) {
        let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ux = arguments.length > 4 ? arguments[4] : void 0,
          bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(xx, gx), this._internalMeshDataInfo = new mx, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new rx, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = jx.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, gx = this.pG(), this._instanceDataStorage = new ux, this._instanceDataStorage.engine = gx.uN(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new Sx), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (xx, px, gx) => {
          xx && gx && (this._uniformBuffer ? this.transferToEffect(px) : gx.bindOnlyWorldMatrix(px))
        };
        let Fx = !1;
        if (Zx && void 0 === Zx._addToSceneRootNodes) {
          const xx = Zx;
          px = xx.parent ?? null, Px = xx.source ?? null, Ux = xx.doNotCloneChildren ?? !1, bx = xx.clonePhysicsImpostor ?? !0, Fx = xx.cloneThinInstances ?? !1
        } else px = Zx;
        Px && this._copySource(Px, Ux, bx, Fx), null !== px && (this.parent = px), this._instanceDataStorage.hardwareInstancedRendering = this.uN().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = xx => {
          xx.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new cx.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), Px && Px.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = 0 === this.getTotalVertices() || px && px.doNotInstantiate && (!0 === px.doNotInstantiate || px.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Zx.parent = xx || this.parent, Zx.position = this.position.clone(), Zx.os = this.os.clone(), this.rotationQuaternion ? Zx.rotationQuaternion = this.rotationQuaternion.clone() : Zx.rotation = this.rotation.clone(), gx && gx(this, Zx);
        for (const Px of this.getChildTransformNodes(!0)) "InstancedMesh" === Px.getClassName() && "Mesh" === Zx.getClassName() && Px.Mzx === this ? Px.instantiateHierarchy(Zx, {
          doNotInstantiate: px && px.doNotInstantiate || !1,
          newSourcedMesh: Zx
        }, gx) : Px.instantiateHierarchy(Zx, px, gx);
        return Zx
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(xx) {
        let px = super.toString(xx);
        if (px += ", n vertices: " + this.getTotalVertices(), px += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let gx = 0; gx < this.animations.length; gx++) px += ", animation[0]: " + this.animations[gx].toString(xx);
        if (xx)
          if (this._geometry) {
            const xx = this.qbx(),
              gx = this.getVerticesData(Cx.h.PositionKind);
            gx && xx && (px += ", flat shading: " + (gx.length / 3 === xx.length ? "YES" : "NO"))
          } else px += ", flat shading: UNKNOWN";
        return px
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
        this._internalMeshDataInfo._LODLevels.sort(((px, gx) => px.distanceOrScreenCoverage < gx.distanceOrScreenCoverage ? xx : px.distanceOrScreenCoverage > gx.distanceOrScreenCoverage ? -xx : 0))
      }
      addLODLevel(xx, px) {
        if (px && px._masterMesh) return Wx.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const gx = new Mx(xx, px);
        return this._internalMeshDataInfo._LODLevels.push(gx), px && (px._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(xx) {
        const px = this._internalMeshDataInfo;
        for (let gx = 0; gx < px._LODLevels.length; gx++) {
          const Zx = px._LODLevels[gx];
          if (Zx.distanceOrScreenCoverage === xx) return Zx.mesh
        }
        return null
      }
      removeLODLevel(xx) {
        const px = this._internalMeshDataInfo;
        for (let gx = 0; gx < px._LODLevels.length; gx++) px._LODLevels[gx].mesh === xx && (px._LODLevels.splice(gx, 1), xx && (xx._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(xx, px) {
        const gx = this._internalMeshDataInfo;
        if (!gx._LODLevels || 0 === gx._LODLevels.length) return this;
        const Zx = px || this.Wm().vzx,
          Px = xx.mode === nx.b.ORTHOGRAPHIC_CAMERA ? xx.minZ : Zx.centerWorld.subtract(xx.globalPosition).length();
        let Ux = Px,
          bx = 1;
        if (gx._useLODScreenCoverage) {
          const px = xx.screenArea;
          let gx = Zx.radiusWorld * xx.minZ / Px;
          gx = gx * gx * Math.PI, Ux = gx / px, bx = -1
        }
        if (bx * gx._LODLevels[gx._LODLevels.length - 1].distanceOrScreenCoverage > bx * Ux) return this.onLODLevelSelection && this.onLODLevelSelection(Ux, this, this), this;
        for (let Fx = 0; Fx < gx._LODLevels.length; Fx++) {
          const xx = gx._LODLevels[Fx];
          if (bx * xx.distanceOrScreenCoverage < bx * Ux) {
            if (xx.mesh) {
              if (4 === xx.mesh.delayLoadState) return xx.mesh._checkDelayState(), this;
              if (2 === xx.mesh.delayLoadState) return this;
              xx.mesh._preActivate(), xx.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Ux, this, xx.mesh), xx.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Ux, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(xx, px, gx, Zx) {
        if (!this._geometry) return null;
        let Px = Zx ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[xx]?.getFloatData(this.instances.length + 1, gx || px && 1 !== this._geometry.meshes.length);
        return Px || (Px = this._geometry.getVerticesData(xx, px, gx)), Px
      }
      copyVerticesData(xx, px) {
        this._geometry && this._geometry.copyVerticesData(xx, px)
      }
      getVertexBuffer(xx, px) {
        return this._geometry ? (px ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[xx]) ?? this._geometry.getVertexBuffer(xx) : null
      }
      isVerticesDataPresent(xx, px) {
        return this._geometry ? !px && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[xx] || this._geometry.isVerticesDataPresent(xx) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(xx)
      }
      isVertexBufferUpdatable(xx, px) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(xx);
        if (!px) {
          const px = this._userInstancedBuffersStorage?.vertexBuffers[xx];
          if (px) return px.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(xx)
      }
      getVerticesDataKinds(xx) {
        if (!this._geometry) {
          const xx = [];
          if (this._delayInfo)
            for (const px of this._delayInfo) xx.push(px);
          return xx
        }
        const px = this._geometry.getVerticesDataKinds();
        if (!xx && this._userInstancedBuffersStorage)
          for (const gx in this._userInstancedBuffersStorage.vertexBuffers) - 1 === px.indexOf(gx) && px.push(gx);
        return px
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      qbx(xx, px) {
        return this._geometry ? this._geometry.qbx(xx, px) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(xx)) return !1;
        if (!this.iH || 0 === this.iH.length) return !0;
        if (!xx) return !0;
        const gx = this.uN(),
          Zx = this.pG(),
          Px = px || gx.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Ux = this.material || Zx.defaultMaterial;
        if (Ux)
          if (Ux._storeEffectOnSubMeshes)
            for (const Fx of this.iH) {
              const xx = Fx.jN();
              if (xx)
                if (xx._storeEffectOnSubMeshes) {
                  if (!xx.isReadyForSubMesh(this, Fx, Px)) return !1
                } else if (!xx.isReady(this, Px)) return !1
            } else if (!Ux.isReady(this, Px)) return !1;
        const bx = gx.currentRenderPassId;
        for (const Fx of this.lightSources) {
          const xx = Fx.getShadowGenerators();
          if (!xx) continue;
          const px = xx.values();
          for (let Zx = px.next(); !0 !== Zx.done; Zx = px.next()) {
            const xx = Zx.value;
            if (xx && (!xx.getShadowMap()?.renderList || xx.getShadowMap()?.renderList && -1 !== xx.getShadowMap()?.renderList?.indexOf(this))) {
              const px = xx.getShadowMap().renderPassIds ?? [gx.currentRenderPassId];
              for (let Zx = 0; Zx < px.length; ++Zx) {
                gx.currentRenderPassId = px[Zx];
                for (const px of this.iH)
                  if (!xx.isReady(px, Px, px.jN()?.needAlphaBlendingForMesh(this) ?? !1)) return gx.currentRenderPassId = bx, !1
              }
              gx.currentRenderPassId = bx
            }
          }
        }
        for (const Fx of this._internalMeshDataInfo._LODLevels)
          if (Fx.mesh && !Fx.mesh.isReady(Px)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      RN() {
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
        let px = this._instanceDataStorage.renderPasses[xx];
        return px || (px = new Sx, this._instanceDataStorage.renderPasses[xx] = px), px
      }
      _preActivate() {
        const xx = this._internalMeshDataInfo,
          px = this.pG().getRenderId();
        return xx._preActivateId === px || (xx._preActivateId = px, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(xx) {
        const px = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return px.visibleInstances && (px.visibleInstances.intermediateDefaultRenderId = xx), this
      }
      _registerInstanceForRenderId(xx, px) {
        const gx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return gx.visibleInstances || (gx.visibleInstances = {
          defaultRenderId: px,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), gx.visibleInstances[px] || (void 0 === gx.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete gx.visibleInstances[gx.previousRenderId], gx.previousRenderId = px, gx.visibleInstances[px] = new Array), gx.visibleInstances[px].push(xx), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.EN || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let xx, px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Wm().isLocked) return this;
        xx = "object" === typeof px ? px : {
          applySkeleton: px,
          applyMorph: gx
        };
        const Zx = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(xx, null, Cx.h.PositionKind), Zx), this
      }
      _createGlobalSubMesh(xx) {
        const px = this.getTotalVertices();
        if (!px || !this.qbx()) return null;
        if (this.iH && this.iH.length > 0) {
          const gx = this.qbx();
          if (!gx) return null;
          const Zx = gx.length;
          let Px = !1;
          if (xx) Px = !0;
          else
            for (const xx of this.iH) {
              if (xx.indexStart + xx.indexCount > Zx) {
                Px = !0;
                break
              }
              if (xx.verticesStart + xx.verticesCount > px) {
                Px = !0;
                break
              }
            }
          if (!Px) return this.iH[0]
        }
        return this.releaseSubMeshes(), new Xx.e(0, 0, px, 0, this.getTotalIndices() || (this.isUnIndexed ? px : 0), this)
      }
      subdivide(xx) {
        if (xx < 1) return;
        const px = this.getTotalIndices();
        let gx = px / xx | 0,
          Zx = 0;
        for (; gx % 3 !== 0;) gx++;
        this.releaseSubMeshes();
        for (let Px = 0; Px < xx && !(Zx >= px); Px++) Xx.e.CreateFromIndices(0, Zx, Zx + gx >= px ? px - Zx : gx, this, void 0, !1), Zx += gx;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(xx, px, gx, Zx);
        else {
          const Zx = new Hx.b;
          Zx.set(px, xx);
          const Px = this.pG();
          new Bx.c(Bx.c.RandomId(), Px, Zx, gx, this)
        }
        return this
      }
      removeVerticesData(xx) {
        this._geometry && this._geometry.removeVerticesData(xx)
      }
      markVerticesDataAsUpdatable(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this.getVertexBuffer(xx);
        gx && gx.isUpdatable() !== px && this.setVerticesData(xx, this.getVerticesData(xx), px)
      }
      setVerticesBuffer(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Bx.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(xx, gx, px), this
      }
      updateVerticesData(xx, px, gx, Zx) {
        return this._geometry ? (Zx ? (this.makeGeometryUnique(), this.updateVerticesData(xx, px, gx, !1)) : this._geometry.updateVerticesData(xx, px, gx), this) : this
      }
      updateMeshPositions(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this.getVerticesData(Cx.h.PositionKind);
        if (!gx) return this;
        if (xx(gx), this.updateVerticesData(Cx.h.PositionKind, gx, !1, !1), px) {
          const xx = this.qbx(),
            px = this.getVerticesData(Cx.h.NormalKind);
          if (!px) return this;
          Hx.b.ComputeNormals(gx, xx, px), this.updateVerticesData(Cx.h.NormalKind, px, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const xx = this._geometry,
          px = this._geometry.copy(Bx.c.RandomId());
        return xx.releaseForMesh(this, !0), px.applyToMesh(this), this
      }
      setIndexBuffer(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Px = this._geometry;
        Px || (Px = new Bx.c(Bx.c.RandomId(), this.pG(), void 0, void 0, this)), Px.setIndexBuffer(xx, px, gx, Zx)
      }
      setIndices(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(xx, px, gx, Zx);
        else {
          const Zx = new Hx.b;
          Zx.indices = xx;
          const Px = this.pG();
          new Bx.c(Bx.c.RandomId(), Px, Zx, gx, this, px)
        }
        return this
      }
      updateIndices(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(xx, px, gx), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(xx, px, gx) {
        let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Px = this.pG().uN();
        let Ux;
        if (this._unIndexed)
          if (this._getRenderingFillMode(gx) === yx.b.WireFrameFillMode) Ux = xx._getLinesIndexBuffer(this.qbx(), Px);
          else Ux = null;
        else switch (this._getRenderingFillMode(gx)) {
          case yx.b.PointFillMode:
            Ux = null;
            break;
          case yx.b.WireFrameFillMode:
            Ux = xx._getLinesIndexBuffer(this.qbx(), Px);
            break;
          default:
          case yx.b.TriangleFillMode:
            Ux = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(px, Ux, Zx)
      }
      _bindDirect(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(xx), gx && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const xx = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const px in xx) this._userInstancedBuffersStorage.vertexBuffers[px] = xx[px]
          }
          this._geometry._bind(xx, px, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(xx, px);
        return this
      }
      _draw(xx, px, gx) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Zx = this.pG().uN(),
          Px = Zx._currentMaterialContext,
          Ux = Px && Px.useVertexPulling;
        return this._unIndexed && px !== yx.b.WireFrameFillMode || px == yx.b.PointFillMode ? Zx.drawArraysType(px, xx.verticesStart, xx.verticesCount, this.forcedInstanceCount || gx) : px == yx.b.WireFrameFillMode ? Zx.drawElementsType(px, 0, xx._linesIndexCount, this.forcedInstanceCount || gx) : Ux ? Zx.drawArraysType(px, xx.indexStart, xx.indexCount, this.forcedInstanceCount || gx) : Zx.drawElementsType(px, xx.indexStart, xx.indexCount, this.forcedInstanceCount || gx), this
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (px) return gx.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[xx] = !1, gx.batchCacheReplacementModeInFrozenMode.renderSelf[xx] = !0, gx.batchCacheReplacementModeInFrozenMode;
          if (gx.previousBatch) return gx.previousBatch
        }
        const Zx = this.pG(),
          Px = Zx._isInIntermediateRendering(),
          Ux = Px ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          bx = gx.batchCache;
        if (bx.mustReturn = !1, bx.renderSelf[xx] = px || !Ux && this.isEnabled() && this.isVisible, bx.visibleInstances[xx] = null, gx.visibleInstances && !px) {
          const px = gx.visibleInstances,
            Ux = Zx.getRenderId(),
            Fx = Px ? px.intermediateDefaultRenderId : px.defaultRenderId;
          bx.visibleInstances[xx] = px[Ux], !bx.visibleInstances[xx] && Fx && (bx.visibleInstances[xx] = px[Fx])
        }
        return bx.hardwareInstancedRendering[xx] = !px && this._instanceDataStorage.hardwareInstancedRendering && null !== bx.visibleInstances[xx] && void 0 !== bx.visibleInstances[xx], gx.previousBatch = bx, bx
      }
      _updateInstancedBuffers(xx, px, gx, Zx, Px, Ux) {
        const bx = px.visibleInstances[xx._id],
          Fx = bx ? bx.length : 0,
          fx = px.parent,
          zx = this._instanceDataStorage;
        let kx = fx.instancesBuffer,
          sx = fx.instancesPreviousBuffer,
          ax = 0,
          wx = 0;
        const Nx = px.renderSelf[xx._id],
          lx = this._scene.floatingOriginOffset,
          Ix = !kx || gx !== fx.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !fx.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || zx.isFrozen && !Ix) wx = (Nx ? 1 : 0) + Fx;
        else {
          const px = this.getWorldMatrix();
          if (Nx) {
            this._scene.needsPreviousWorldMatrices && (zx.masterMeshPreviousWorldMatrix ? (zx.masterMeshPreviousWorldMatrix.copyToArray(fx.instancesPreviousData, ax), zx.masterMeshPreviousWorldMatrix.iJ(px)) : (zx.masterMeshPreviousWorldMatrix = px.clone(), zx.masterMeshPreviousWorldMatrix.copyToArray(fx.instancesPreviousData, ax))), px.copyToArray(fx.instancesData, ax);
            const xx = px.dbx();
            fx.instancesData[ax + 12] = xx[12] - lx.x, fx.instancesData[ax + 13] = xx[13] - lx.y, fx.instancesData[ax + 14] = xx[14] - lx.z, ax += 16, wx++
          }
          if (bx) {
            if (jx.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && xx.jN()?.needAlphaBlendingForMesh(xx.getRenderingMesh())) {
              const xx = this._scene.activeCamera.globalPosition;
              for (let px = 0; px < bx.length; px++) {
                const gx = bx[px];
                gx._distanceToCamera = ox.o.Distance(gx.Wm().vzx.centerWorld, xx)
              }
              bx.sort(((xx, px) => xx._distanceToCamera > px._distanceToCamera ? -1 : xx._distanceToCamera < px._distanceToCamera ? 1 : 0))
            }
            for (let xx = 0; xx < bx.length; xx++) {
              const px = bx[xx],
                gx = px.getWorldMatrix();
              gx.copyToArray(fx.instancesData, ax), this._scene.needsPreviousWorldMatrices && (px._previousWorldMatrix ? (px._previousWorldMatrix.copyToArray(fx.instancesPreviousData, ax), px._previousWorldMatrix.iJ(gx)) : (px._previousWorldMatrix = gx.clone(), px._previousWorldMatrix.copyToArray(fx.instancesPreviousData, ax)));
              const Zx = gx.dbx();
              fx.instancesData[ax + 12] = Zx[12] - lx.x, fx.instancesData[ax + 13] = Zx[13] - lx.y, fx.instancesData[ax + 14] = Zx[14] - lx.z, ax += 16, wx++
            }
          }
        }
        if (Ix) {
          let xx;
          if (kx && kx.dispose(), sx && sx.dispose(), kx = new Cx.c(Zx, fx.instancesData, !0, 16, !1, !0), fx.instancesBuffer = kx, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.uN().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) xx = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const px = this._instanceDataStorage.engine.currentRenderPassId;
            xx = this._userInstancedBuffersStorage.renderPasses[px], xx || (this._userInstancedBuffersStorage.renderPasses[px] = xx = {})
          }
          xx.world0 = kx.createVertexBuffer("world0", 0, 4), xx.world1 = kx.createVertexBuffer("world1", 4, 4), xx.world2 = kx.createVertexBuffer("world2", 8, 4), xx.world3 = kx.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (sx = new Cx.c(Zx, fx.instancesPreviousData, !0, 16, !1, !0), fx.instancesPreviousBuffer = sx, xx.previousWorld0 = sx.createVertexBuffer("previousWorld0", 0, 4), xx.previousWorld1 = sx.createVertexBuffer("previousWorld1", 4, 4), xx.previousWorld2 = sx.createVertexBuffer("previousWorld2", 8, 4), xx.previousWorld3 = sx.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (kx.updateDirectly(fx.instancesData, 0, wx), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || sx.updateDirectly(fx.instancesPreviousData, 0, wx));
        this._processInstancedBuffers(bx, Nx), Ux && void 0 !== Px && (this.pG()._activeIndices.addCount(xx.indexCount * wx, !1), Zx._currentDrawContext && (Zx._currentDrawContext.useInstancing = !0), this._bind(xx, Ux, Px), this._draw(xx, Px, wx)), !this._scene.needsPreviousWorldMatrices || Ix || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || sx.updateDirectly(fx.instancesData, 0, wx)
      }
      _renderWithInstances(xx, px, gx, Zx, Px) {
        const Ux = gx.visibleInstances[xx._id],
          bx = Ux ? Ux.length : 0,
          Fx = gx.parent,
          fx = Fx.instancesBufferSize,
          zx = 16 * (bx + 1) * 4;
        for (; Fx.instancesBufferSize < zx;) Fx.instancesBufferSize *= 2;
        return Fx.instancesData && fx == Fx.instancesBufferSize || (Fx.instancesData = new Float32Array(Fx.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Fx.instancesPreviousData || fx != Fx.instancesBufferSize) && (Fx.instancesPreviousData = new Float32Array(Fx.instancesBufferSize / 4)), this._updateInstancedBuffers(xx, gx, fx, Px, px, Zx), Px.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(xx, px, gx, Zx) {
        const Px = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.pG()._activeIndices.addCount(xx.indexCount * Px, !1), Zx._currentDrawContext && (Zx._currentDrawContext.useInstancing = !0), this._bind(xx, gx, px), this._draw(xx, px, Px), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Px) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Zx.unbindInstanceAttributes()
      }
      _processInstancedBuffers(xx, px) {}
      _processRendering(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = this.pG(),
          zx = fx.uN();
        if (Zx = this._getRenderingFillMode(Zx), Ux && px.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(px, Zx, gx, zx), this;
        if (Ux) this._renderWithInstances(px, Zx, Px, gx, zx);
        else {
          zx._currentDrawContext && (zx._currentDrawContext.useInstancing = !1);
          let gx = 0;
          Px.renderSelf[px._id] && (bx && bx(!1, xx.getWorldMatrix(), Fx), gx++, this._draw(px, Zx, this._instanceDataStorage.overridenInstanceCount));
          const Ux = Px.visibleInstances[px._id];
          if (Ux) {
            const xx = Ux.length;
            gx += xx;
            for (let gx = 0; gx < xx; gx++) {
              const xx = Ux[gx].getWorldMatrix();
              bx && bx(!0, xx, Fx), this._draw(px, Zx)
            }
          }
          fx._activeIndices.addCount(px.indexCount * gx, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx?.instancesBuffer && (px && xx.instancesBuffer.dispose(), xx.instancesBuffer = null), xx?.instancesPreviousBuffer && (px && xx.instancesPreviousBuffer.dispose(), xx.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const px in this._instanceDataStorage.renderPasses) {
          const gx = this._instanceDataStorage.renderPasses[px];
          this._disposeInstanceDataStorageRenderPass(gx, xx)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, xx), this._userInstancedBuffersStorage) {
          for (const px in this._userInstancedBuffersStorage.vertexBuffers) {
            const gx = this._userInstancedBuffersStorage.vertexBuffers[px];
            gx && (xx && gx.dispose(), this._userInstancedBuffersStorage.vertexBuffers[px] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(xx)
      }
      _releaseRenderPassId(xx) {
        const px = this._instanceDataStorage.renderPasses[xx];
        if (px && (this._disposeInstanceDataStorageRenderPass(px, !0), delete this._instanceDataStorage.renderPasses[xx]), this._userInstancedBuffersStorage?.renderPasses) {
          const px = this._userInstancedBuffersStorage.renderPasses[xx];
          if (px)
            for (const xx in px) px[xx]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[xx]
        }
        const gx = this._userInstancedBuffersStorage?.interleavedBuffers;
        gx?.[xx] && (gx[xx].buffer.dispose(), delete gx[xx])
      }
      _freeze() {
        if (this.iH) {
          for (let xx = 0; xx < this.iH.length; xx++) this._getInstancesRenderList(xx);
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
      renderWithRenderPassId(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ux = this._scene.uN(),
          bx = Ux.currentRenderPassId;
        if (void 0 !== xx && (Ux.currentRenderPassId = xx), Zx)(!Px || Px && Zx.isInFrustum(this._scene._frustumPlanes)) && this.render(Zx, !!px, gx);
        else
          for (let Fx = 0; Fx < this.iH.length; Fx++) {
            const xx = this.iH[Fx];
            (!Px || Px && xx.isInFrustum(this._scene._frustumPlanes)) && this.render(xx, !!px, gx)
          }
        return void 0 !== xx && (Ux.currentRenderPassId = bx), this
      }
      directRender() {
        if (!this.iH) return this;
        for (const xx of this.iH) this.render(xx, !1);
        return this
      }
      render(xx, px, gx) {
        const Zx = this.pG(),
          Px = Zx.uN();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Ux = Zx.activeCameras?.length ?? 0,
          bx = Ux > 1 && Zx.activeCamera === Zx.activeCameras[0] || Ux <= 1,
          Fx = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Px.currentRenderPassId;
        if (bx && this._checkOcclusionQuery(Fx) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const fx = this._getInstancesRenderList(xx._id, !!gx);
        if (fx.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let zx = 0,
          kx = null;
        this.ignoreCameraMaxZ && Zx.activeCamera && !Zx._isInIntermediateRendering() && (zx = Zx.activeCamera.maxZ, kx = Zx.activeCamera, Zx.activeCamera.maxZ = 0, Zx.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const sx = xx.getRenderingMesh(),
          ax = fx.hardwareInstancedRendering[xx._id] || sx.hasThinInstances || !!this._userInstancedBuffersStorage && !xx.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          wx = this._instanceDataStorage,
          Nx = xx.jN();
        if (!Nx) return kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), this;
        if (wx.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Nx) {
          if (Nx._storeEffectOnSubMeshes && !xx._drawWrapper?._wasPreviouslyReady || !Nx._storeEffectOnSubMeshes && !Nx._getDrawWrapper()._wasPreviouslyReady) return kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), this
        } else {
          if (Nx._storeEffectOnSubMeshes) {
            if (!Nx.isReadyForSubMesh(this, xx, ax)) return kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), this
          } else if (!Nx.isReady(this, ax)) return kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Nx
        }
        if (px) {
          const xx = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === xx.alphaModes.length) Px.setAlphaMode(xx.alphaMode);
          else
            for (let px = 0; px < xx.alphaModes.length; px++) {
              const gx = xx.alphaModes[px];
              Px.setAlphaMode(void 0 !== gx ? gx : 2, !1, px)
            }
        }
        let lx;
        lx = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? xx._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Ix = lx?.effect ?? null;
        for (let nx = 0, ox = Zx._beforeRenderingMeshStage; nx < ox.length; nx++) {
          ox[nx].action(this, xx, fx, Ix)
        }
        if (!lx || !Ix) return kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), this;
        const cx = gx || this;
        let vx;
        if (!wx.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const xx = cx._getWorldMatrixDeterminant();
          vx = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), xx < 0 && (vx = vx === yx.b.ClockWiseSideOrientation ? yx.b.CounterClockWiseSideOrientation : yx.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = vx
        }
        const dx = this._internalMeshDataInfo._effectiveMaterial._preBind(lx, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Px.setDepthWrite(!0);
        const Yx = this._internalMeshDataInfo._effectiveMaterial,
          qx = Yx.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ax || this._bind(xx, Ix, qx, !1);
        const hx = cx.getWorldMatrix();
        Yx._storeEffectOnSubMeshes ? Yx.bindForSubMesh(hx, this, xx) : Yx.bind(hx, this);
        try {
          Dx.e._BindAttachmentsForEffect(Px, Ix) && (!Yx.backFaceCulling && Yx.separateCullingPass && (Px.setState(!0, Yx.zOffset, !1, !dx, Yx.cullBackFaces, Yx.stencil, Yx.zOffsetUnits), this._processRendering(this, xx, Ix, qx, fx, ax, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Px.setState(!0, Yx.zOffset, !1, dx, Yx.cullBackFaces, Yx.stencil, Yx.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(xx)), this._processRendering(this, xx, Ix, qx, fx, ax, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          Dx.e._RestoreAttachments(Px)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let nx = 0, ox = Zx._afterRenderingMeshStage; nx < ox.length; nx++) {
          ox[nx].action(this, xx, fx, Ix)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), kx && (kx.maxZ = zx, Zx.updateTransformMatrix(!0)), 2 !== Zx.performancePriority || wx.isFrozen || this._freeze(), this
      }
      _renderRunFollower(xx, px) {
        const gx = this._scene,
          Zx = gx._engine;
        if (Zx.isWebGPU || xx._mesh !== this || 0 !== this.instances.length || this.render !== jx.prototype.render) return !1;
        const Px = xx.jN();
        if (!Px || Px !== gx._cachedMaterial || void 0 === Px._canBindRunFollower) return !1;
        const Ux = xx._drawWrapper,
          bx = Ux?.effect;
        if (!bx || bx !== gx._cachedEffect || this.visibility !== gx._cachedVisibility || Ux._forceRebindOnNextCall) return !1;
        const Fx = this.hasThinInstances;
        if (!Fx && this._userInstancedBuffersStorage) return !1;
        if (!Ux._wasPreviouslyReady || Ux._wasPreviouslyUsingInstances !== Fx) return !1;
        const fx = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || gx._isInIntermediateRendering() || 0 !== gx._beforeRenderingMeshStage.length || 0 !== gx._afterRenderingMeshStage.length || fx._onBeforeRenderObservable?.hasObservers() || fx._onBeforeBindObservable?.hasObservers() || fx._onAfterRenderObservable?.hasObservers()) return !1;
        const zx = this.occlusionType;
        if (void 0 !== zx && zx !== ex.e.OCCLUSION_TYPE_NONE || !Px._canBindRunFollower(gx, Zx, this, xx, bx)) return !1;
        const kx = this._internalAbstractMeshDataInfo,
          sx = kx._isActiveIntermediate;
        sx ? kx._isActiveIntermediate = !1 : kx._isActive = !1;
        const ax = gx.activeCameras?.length ?? 0;
        (ax > 1 && gx.activeCamera === gx.activeCameras[0] || ax <= 1) && this._checkOcclusionQuery(!1);
        const wx = this._getInstancesRenderList(xx._id);
        if (wx.mustReturn) return !0;
        if (!Fx && !wx.renderSelf[xx._id]) return sx ? kx._isActiveIntermediate = !0 : kx._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (fx._effectiveMaterial = Px, px)
          if (1 === Px.alphaModes.length) Zx.setAlphaMode(Px.alphaMode);
          else
            for (let lx = 0; lx < Px.alphaModes.length; lx++) {
              const xx = Px.alphaModes[lx];
              Zx.setAlphaMode(void 0 !== xx ? xx : 2, !1, lx)
            }
        if (Px.backFaceCulling || null !== Px.sideOrientation || Px._twoSidedLighting) {
          const xx = this._getWorldMatrixDeterminant();
          let px = Px._getEffectiveOrientation(this);
          xx < 0 && (px = px === yx.b.ClockWiseSideOrientation ? yx.b.CounterClockWiseSideOrientation : yx.b.ClockWiseSideOrientation), fx._effectiveSideOrientation = px
        }
        Px._preBind(Ux, fx._effectiveSideOrientation), Px.forceDepthWrite && Zx.setDepthWrite(!0);
        const Nx = Px.fillMode;
        return Fx || this._bind(xx, bx, Nx, !1), Px._bindRunFollower(this.getWorldMatrix(), this, xx, bx), this._processRendering(this, xx, bx, Nx, wx, Fx, this._onBeforeDraw, Px), Px.unbind(), 2 === gx.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Cx.h.MatricesWeightsKind) && (this.isVerticesDataPresent(Cx.h.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const xx = this.getVerticesData(Cx.h.MatricesWeightsKind),
          px = xx.length;
        for (let gx = 0; gx < px; gx += 4) {
          const px = xx[gx] + xx[gx + 1] + xx[gx + 2] + xx[gx + 3];
          if (0 === px) xx[gx] = 1;
          else {
            const Zx = 1 / px;
            xx[gx] *= Zx, xx[gx + 1] *= Zx, xx[gx + 2] *= Zx, xx[gx + 3] *= Zx
          }
        }
        this.setVerticesData(Cx.h.MatricesWeightsKind, xx)
      }
      _normalizeSkinWeightsAndExtra() {
        const xx = this.getVerticesData(Cx.h.MatricesWeightsExtraKind),
          px = this.getVerticesData(Cx.h.MatricesWeightsKind),
          gx = px.length;
        for (let Zx = 0; Zx < gx; Zx += 4) {
          let gx = px[Zx] + px[Zx + 1] + px[Zx + 2] + px[Zx + 3];
          if (gx += xx[Zx] + xx[Zx + 1] + xx[Zx + 2] + xx[Zx + 3], 0 === gx) px[Zx] = 1;
          else {
            const Px = 1 / gx;
            px[Zx] *= Px, px[Zx + 1] *= Px, px[Zx + 2] *= Px, px[Zx + 3] *= Px, xx[Zx] *= Px, xx[Zx + 1] *= Px, xx[Zx + 2] *= Px, xx[Zx + 3] *= Px
          }
        }
        this.setVerticesData(Cx.h.MatricesWeightsKind, px), this.setVerticesData(Cx.h.MatricesWeightsKind, xx)
      }
      validateSkinning() {
        const xx = this.getVerticesData(Cx.h.MatricesWeightsExtraKind),
          px = this.getVerticesData(Cx.h.MatricesWeightsKind);
        if (null === px || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Fs: "not skinned"
        };
        const gx = px.length;
        let Zx = 0,
          Px = 0,
          Ux = 0,
          bx = 0;
        const Fx = null === xx ? 4 : 8,
          fx = [];
        for (let wx = 0; wx <= Fx; wx++) fx[wx] = 0;
        for (let wx = 0; wx < gx; wx += 4) {
          let gx = px[wx],
            zx = gx,
            kx = 0 === zx ? 0 : 1;
          for (let Px = 1; Px < Fx; Px++) {
            const Ux = Px < 4 ? px[wx + Px] : xx[wx + Px - 4];
            Ux > gx && Zx++, 0 !== Ux && kx++, zx += Ux, gx = Ux
          }
          if (fx[kx]++, kx > Ux && (Ux = kx), 0 === zx) Px++;
          else {
            const gx = 1 / zx;
            let Zx = 0;
            for (let Px = 0; Px < Fx; Px++) Zx += Px < 4 ? Math.abs(px[wx + Px] - px[wx + Px] * gx) : Math.abs(xx[wx + Px - 4] - xx[wx + Px - 4] * gx);
            Zx > .001 && bx++
          }
        }
        const zx = this.skeleton.bones.length,
          kx = this.getVerticesData(Cx.h.MatricesIndicesKind),
          sx = this.getVerticesData(Cx.h.MatricesIndicesExtraKind);
        let ax = 0;
        for (let wx = 0; wx < gx; wx += 4)
          for (let xx = 0; xx < Fx; xx++) {
            const px = xx < 4 ? kx[wx + xx] : sx[wx + xx - 4];
            (px >= zx || px < 0) && ax++
          }
        return {
          skinned: !0,
          valid: 0 === Px && 0 === bx && 0 === ax,
          Fs: "Number of Weights = " + gx / 4 + "\nMaximum influences = " + Ux + "\nMissing Weights = " + Px + "\nNot Sorted = " + Zx + "\nNot Normalized = " + bx + "\nWeightCounts = [" + fx + "]\nNumber of bones = " + zx + "\nBad Bone Indices = " + ax
        }
      }
      _checkDelayState() {
        const xx = this.pG();
        return this._geometry ? this._geometry.load(xx) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(xx)), this
      }
      _queueLoad(xx) {
        xx.addPendingData(this);
        const px = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const gx = await xx._loadDelayedFileAsync(this.delayLoadingFile, px, !0);
            gx instanceof ArrayBuffer ? this._delayLoadingFunction(gx, this) : this._delayLoadingFunction(JSON.parse(gx), this);
            for (const xx of this.instances) xx.refreshBoundingInfo(), xx._syncSubMeshes();
            this.delayLoadState = 1, xx.removePendingData(this)
          } catch (gx) {
            xx.removePendingData(this), xx.Iy || Wx.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${gx}`)
          }
        })(), this
      }
      isInFrustum(xx) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(xx) && (this._checkDelayState(), !0))
      }
      setMaterialById(xx) {
        const px = this.pG().materials;
        let gx;
        for (gx = px.length - 1; gx > -1; gx--)
          if (px[gx].id === xx) return this.material = px[gx], this;
        const Zx = this.pG().multiMaterials;
        for (gx = Zx.length - 1; gx > -1; gx--)
          if (Zx[gx].id === xx) return this.material = Zx[gx], this;
        return this
      }
      getAnimatables() {
        const xx = [];
        return this.material && xx.push(this.material), this.skeleton && xx.push(this.skeleton), xx
      }
      bakeTransformIntoVertices(xx) {
        if (!this.isVerticesDataPresent(Cx.h.PositionKind)) return this;
        const px = this.iH.splice(0);
        this._resetPointsArrayCache();
        let gx = this.getVerticesData(Cx.h.PositionKind);
        const Zx = ox.o.Zero();
        let Px;
        for (Px = 0; Px < gx.length; Px += 3) ox.o.TransformCoordinatesFromFloatsToRef(gx[Px], gx[Px + 1], gx[Px + 2], xx, Zx).toArray(gx, Px);
        if (this.setVerticesData(Cx.h.PositionKind, gx, this.getVertexBuffer(Cx.h.PositionKind).isUpdatable()), this.isVerticesDataPresent(Cx.h.NormalKind)) {
          for (gx = this.getVerticesData(Cx.h.NormalKind), Px = 0; Px < gx.length; Px += 3) ox.o.TransformNormalFromFloatsToRef(gx[Px], gx[Px + 1], gx[Px + 2], xx, Zx).normalize().toArray(gx, Px);
          this.setVerticesData(Cx.h.NormalKind, gx, this.getVertexBuffer(Cx.h.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Cx.h.TangentKind)) {
          for (gx = this.getVerticesData(Cx.h.TangentKind), Px = 0; Px < gx.length; Px += 4) ox.o.TransformNormalFromFloatsToRef(gx[Px], gx[Px + 1], gx[Px + 2], xx, Zx).normalize().toArray(gx, Px);
          this.setVerticesData(Cx.h.TangentKind, gx, this.getVertexBuffer(Cx.h.TangentKind).isUpdatable())
        }
        return xx.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.iH = px, this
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
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (px && void 0 === px._addToSceneRootNodes) {
          const gx = px;
          return Ex.source = this, Ex.doNotCloneChildren = gx.doNotCloneChildren, Ex.clonePhysicsImpostor = gx.clonePhysicsImpostor, Ex.cloneThinInstances = gx.cloneThinInstances, new jx(xx, this.pG(), Ex)
        }
        return new jx(xx, this.pG(), px, this, gx, Zx)
      }
      dispose(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const gx = this._internalMeshDataInfo;
        if (gx._onBeforeDrawObservable && gx._onBeforeDrawObservable.clear(), gx._onBeforeBindObservable && gx._onBeforeBindObservable.clear(), gx._onBeforeRenderObservable && gx._onBeforeRenderObservable.clear(), gx._onAfterRenderObservable && gx._onAfterRenderObservable.clear(), gx._onBetweenPassObservable && gx._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (gx.meshMap)
            for (const xx in gx.meshMap) {
              const px = gx.meshMap[xx];
              px && (px._internalMeshDataInfo._source = null, gx.meshMap[xx] = void 0)
            }
          gx._source && gx._source._internalMeshDataInfo.meshMap && (gx._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const xx = this.pG().meshes;
          for (const px of xx) {
            const xx = px;
            xx._internalMeshDataInfo && xx._internalMeshDataInfo._source && xx._internalMeshDataInfo._source === this && (xx._internalMeshDataInfo._source = null)
          }
        }
        gx._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(xx, px)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(xx, px, gx, Zx, Px, Ux) {
        let bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fx = arguments.length > 7 ? arguments[7] : void 0;
        const fx = this.pG();
        return (0, dx.q)(xx, (xx => {
          const Fx = xx.width,
            fx = xx.height,
            zx = this.uN().createCanvas(Fx, fx).getContext("2d");
          zx.drawImage(xx, 0, 0);
          const kx = zx.getImageData(0, 0, Fx, fx).data;
          this.applyDisplacementMapFromBuffer(kx, Fx, fx, px, gx, Px, Ux, bx), Zx && Zx(this)
        }), Fx || (() => {}), fx.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Cx.h.PositionKind) || !this.isVerticesDataPresent(Cx.h.NormalKind) || !this.isVerticesDataPresent(Cx.h.UVKind)) return Wx.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const fx = this.getVerticesData(Cx.h.PositionKind, !0, !0),
          zx = this.getVerticesData(Cx.h.NormalKind),
          kx = this.getVerticesData(Cx.h.UVKind);
        let sx = ox.o.Zero();
        const ax = ox.o.Zero(),
          wx = ox.m.Zero();
        Ux = Ux || ox.m.Zero(), bx = bx || new ox.m(1, 1);
        for (let Nx = 0; Nx < fx.length; Nx += 3) {
          ox.o.FromArrayToRef(fx, Nx, sx), ox.o.FromArrayToRef(zx, Nx, ax), ox.m.FromArrayToRef(kx, Nx / 3 * 2, wx);
          const Fx = 4 * ((Math.abs(wx.x * bx.x + Ux.x % 1) * (px - 1) % px | 0) + (Math.abs(wx.y * bx.y + Ux.y % 1) * (gx - 1) % gx | 0) * px),
            lx = .3 * (xx[Fx] / 255) + .59 * (xx[Fx + 1] / 255) + .11 * (xx[Fx + 2] / 255);
          ax.normalize(), ax.scaleInPlace(Zx + (Px - Zx) * lx), sx = sx.add(ax), sx.toArray(fx, Nx)
        }
        return Hx.b.ComputeNormals(fx, this.qbx(), zx), Fx ? (this.setVerticesData(Cx.h.PositionKind, fx), this.setVerticesData(Cx.h.NormalKind, zx), this.setVerticesData(Cx.h.UVKind, kx)) : (this.updateVerticesData(Cx.h.PositionKind, fx), this.updateVerticesData(Cx.h.NormalKind, zx)), this
      }
      _getFlattenedNormals(xx, px) {
        const gx = new Float32Array(3 * xx.length);
        let Zx = 0;
        const Px = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Ux = 0; Ux < xx.length; Ux += 3) {
          const bx = ox.o.FromArray(px, 3 * xx[Ux]),
            Fx = ox.o.FromArray(px, 3 * xx[Ux + 1]),
            fx = ox.o.FromArray(px, 3 * xx[Ux + 2]),
            zx = bx.subtract(Fx),
            kx = fx.subtract(Fx),
            sx = ox.o.Normalize(ox.o.Cross(zx, kx));
          Px && sx.scaleInPlace(-1);
          for (let xx = 0; xx < 3; xx++) gx[Zx++] = sx.x, gx[Zx++] = sx.y, gx[Zx++] = sx.z
        }
        return gx
      }
      _convertToUnIndexedMesh() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = this.getVerticesDataKinds().filter((xx => !this.getVertexBuffer(xx)?.getIsInstanced())),
          gx = this.qbx(!1, !0),
          Zx = {},
          Px = (xx, px) => {
            const Zx = new Float32Array(gx.length * px);
            let Px = 0;
            for (let Ux = 0; Ux < gx.length; Ux++)
              for (let bx = 0; bx < px; bx++) Zx[Px++] = xx[gx[Ux] * px + bx];
            return Zx
          },
          Ux = this.Wm(),
          bx = this.geometry ? this.iH.slice(0) : [];
        for (const Fx of px) Zx[Fx] = this.getVerticesData(Fx);
        for (const Fx of px) {
          const px = this.getVertexBuffer(Fx),
            Ux = px.getSize();
          if (xx && Fx === Cx.h.NormalKind) {
            const xx = this._getFlattenedNormals(gx, Zx[Cx.h.PositionKind]);
            this.setVerticesData(Cx.h.NormalKind, xx, px.isUpdatable(), Ux)
          } else this.setVerticesData(Fx, Px(Zx[Fx], Ux), px.isUpdatable(), Ux)
        }
        if (this.morphTargetManager) {
          for (let px = 0; px < this.morphTargetManager.numTargets; px++) {
            const Zx = this.morphTargetManager.getTarget(px),
              Ux = Zx.getPositions();
            Zx.izx(Px(Ux, 3));
            const bx = Zx.getNormals();
            bx && Zx.setNormals(xx ? this._getFlattenedNormals(gx, Ux) : Px(bx, 3));
            const Fx = Zx.getTangents();
            Fx && Zx.setTangents(Px(Fx, 3));
            const fx = Zx.getUVs();
            fx && Zx.setUVs(Px(fx, 2));
            const zx = Zx.getColors();
            zx && Zx.setColors(Px(zx, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Fx = 0; Fx < gx.length; Fx++) gx[Fx] = Fx;
        this.setIndices(gx), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Fx of bx) {
          const xx = Fx.Wm();
          Xx.e.AddToMesh(Fx.materialIndex, Fx.indexStart, Fx.indexCount, Fx.indexStart, Fx.indexCount, this).setBoundingInfo(xx)
        }
        return this.setBoundingInfo(Ux), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = Hx.b.ExtractFromMesh(this);
        let gx;
        if (xx && this.isVerticesDataPresent(Cx.h.NormalKind) && px.normals) {
          for (gx = 0; gx < px.normals.length; gx++) px.normals[gx] *= -1;
          this.setVerticesData(Cx.h.NormalKind, px.normals, this.isVertexBufferUpdatable(Cx.h.NormalKind))
        }
        if (px.indices) {
          let xx;
          for (gx = 0; gx < px.indices.length; gx += 3) xx = px.indices[gx + 1], px.indices[gx + 1] = px.indices[gx + 2], px.indices[gx + 2] = xx;
          this.setIndices(px.indices, null, this.isVertexBufferUpdatable(Cx.h.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const px = Hx.b.ExtractFromMesh(this),
          gx = px.indices && !Array.isArray(px.indices) && Array.from ? Array.from(px.indices) : px.indices,
          Zx = px.positions && !Array.isArray(px.positions) && Array.from ? Array.from(px.positions) : px.positions,
          Px = px.uvs && !Array.isArray(px.uvs) && Array.from ? Array.from(px.uvs) : px.uvs,
          Ux = px.normals && !Array.isArray(px.normals) && Array.from ? Array.from(px.normals) : px.normals;
        if (gx && Zx) {
          px.indices = gx, px.positions = Zx, Px && (px.uvs = Px), Ux && (px.normals = Ux);
          const bx = xx + 1,
            Fx = [];
          for (let xx = 0; xx < bx + 1; xx++) Fx[xx] = [];
          let fx, zx;
          const kx = new ox.o(0, 0, 0),
            sx = new ox.o(0, 0, 0),
            ax = new ox.m(0, 0),
            wx = [],
            Nx = [],
            lx = [];
          let Ix, cx, vx, dx = Zx.length;
          Px && (cx = Px.length), Ux && (vx = Ux.length);
          for (let xx = 0; xx < gx.length; xx += 3) {
            Nx[0] = gx[xx], Nx[1] = gx[xx + 1], Nx[2] = gx[xx + 2];
            for (let xx = 0; xx < 3; xx++)
              if (fx = Nx[xx], zx = Nx[(xx + 1) % 3], void 0 === lx[fx] && void 0 === lx[zx] ? (lx[fx] = [], lx[zx] = []) : (void 0 === lx[fx] && (lx[fx] = []), void 0 === lx[zx] && (lx[zx] = [])), void 0 === lx[fx][zx] && void 0 === lx[zx][fx]) {
                lx[fx][zx] = [], kx.x = (Zx[3 * zx] - Zx[3 * fx]) / bx, kx.y = (Zx[3 * zx + 1] - Zx[3 * fx + 1]) / bx, kx.z = (Zx[3 * zx + 2] - Zx[3 * fx + 2]) / bx, Ux && (sx.x = (Ux[3 * zx] - Ux[3 * fx]) / bx, sx.y = (Ux[3 * zx + 1] - Ux[3 * fx + 1]) / bx, sx.z = (Ux[3 * zx + 2] - Ux[3 * fx + 2]) / bx), Px && (ax.x = (Px[2 * zx] - Px[2 * fx]) / bx, ax.y = (Px[2 * zx + 1] - Px[2 * fx + 1]) / bx), lx[fx][zx].push(fx);
                for (let xx = 1; xx < bx; xx++) lx[fx][zx].push(Zx.length / 3), Zx[dx++] = Zx[3 * fx] + xx * kx.x, Zx[dx++] = Zx[3 * fx + 1] + xx * kx.y, Zx[dx++] = Zx[3 * fx + 2] + xx * kx.z, Ux && (Ux[vx++] = Ux[3 * fx] + xx * sx.x, Ux[vx++] = Ux[3 * fx + 1] + xx * sx.y, Ux[vx++] = Ux[3 * fx + 2] + xx * sx.z), Px && (Px[cx++] = Px[2 * fx] + xx * ax.x, Px[cx++] = Px[2 * fx + 1] + xx * ax.y);
                lx[fx][zx].push(zx), lx[zx][fx] = [], Ix = lx[fx][zx].length;
                for (let xx = 0; xx < Ix; xx++) lx[zx][fx][xx] = lx[fx][zx][Ix - 1 - xx]
              } Fx[0][0] = gx[xx], Fx[1][0] = lx[gx[xx]][gx[xx + 1]][1], Fx[1][1] = lx[gx[xx]][gx[xx + 2]][1];
            for (let px = 2; px < bx; px++) {
              Fx[px][0] = lx[gx[xx]][gx[xx + 1]][px], Fx[px][px] = lx[gx[xx]][gx[xx + 2]][px], kx.x = (Zx[3 * Fx[px][px]] - Zx[3 * Fx[px][0]]) / px, kx.y = (Zx[3 * Fx[px][px] + 1] - Zx[3 * Fx[px][0] + 1]) / px, kx.z = (Zx[3 * Fx[px][px] + 2] - Zx[3 * Fx[px][0] + 2]) / px, Ux && (sx.x = (Ux[3 * Fx[px][px]] - Ux[3 * Fx[px][0]]) / px, sx.y = (Ux[3 * Fx[px][px] + 1] - Ux[3 * Fx[px][0] + 1]) / px, sx.z = (Ux[3 * Fx[px][px] + 2] - Ux[3 * Fx[px][0] + 2]) / px), Px && (ax.x = (Px[2 * Fx[px][px]] - Px[2 * Fx[px][0]]) / px, ax.y = (Px[2 * Fx[px][px] + 1] - Px[2 * Fx[px][0] + 1]) / px);
              for (let xx = 1; xx < px; xx++) Fx[px][xx] = Zx.length / 3, Zx[dx++] = Zx[3 * Fx[px][0]] + xx * kx.x, Zx[dx++] = Zx[3 * Fx[px][0] + 1] + xx * kx.y, Zx[dx++] = Zx[3 * Fx[px][0] + 2] + xx * kx.z, Ux && (Ux[vx++] = Ux[3 * Fx[px][0]] + xx * sx.x, Ux[vx++] = Ux[3 * Fx[px][0] + 1] + xx * sx.y, Ux[vx++] = Ux[3 * Fx[px][0] + 2] + xx * sx.z), Px && (Px[cx++] = Px[2 * Fx[px][0]] + xx * ax.x, Px[cx++] = Px[2 * Fx[px][0] + 1] + xx * ax.y)
            }
            Fx[bx] = lx[gx[xx + 1]][gx[xx + 2]], wx.push(Fx[0][0], Fx[1][0], Fx[1][1]);
            for (let xx = 1; xx < bx; xx++) {
              let px;
              for (px = 0; px < xx; px++) wx.push(Fx[xx][px], Fx[xx + 1][px], Fx[xx + 1][px + 1]), wx.push(Fx[xx][px], Fx[xx + 1][px + 1], Fx[xx][px + 1]);
              wx.push(Fx[xx][px], Fx[xx + 1][px], Fx[xx + 1][px + 1])
            }
          }
          px.indices = wx, px.applyToMesh(this, this.isVertexBufferUpdatable(Cx.h.PositionKind))
        } else Wx.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const xx = Hx.b.ExtractFromMesh(this),
          px = xx.uvs,
          gx = xx.indices,
          Zx = xx.positions,
          Px = xx.colors,
          Ux = xx.matricesIndices,
          bx = xx.matricesWeights,
          Fx = xx.matricesIndicesExtra,
          fx = xx.matricesWeightsExtra;
        if (void 0 === gx || void 0 === Zx || null === gx || null === Zx) Wx.c.Warn("VertexData contains empty entries");
        else {
          const zx = [],
            kx = [],
            sx = [],
            ax = [],
            wx = [],
            Nx = [],
            lx = [],
            Ix = [];
          let cx, vx = 0;
          const dx = {};
          let Yx, qx;
          for (let xx = 0; xx < gx.length; xx += 3) {
            qx = [gx[xx], gx[xx + 1], gx[xx + 2]], cx = [];
            for (let xx = 0; xx < 3; xx++) {
              cx[xx] = "";
              for (let px = 0; px < 3; px++) Math.abs(Zx[3 * qx[xx] + px]) < 1e-8 && (Zx[3 * qx[xx] + px] = 0), cx[xx] += Zx[3 * qx[xx] + px] + "|"
            }
            if (cx[0] != cx[1] && cx[0] != cx[2] && cx[1] != cx[2])
              for (let xx = 0; xx < 3; xx++) {
                if (Yx = dx[cx[xx]], void 0 === Yx) {
                  dx[cx[xx]] = vx, Yx = vx++;
                  for (let px = 0; px < 3; px++) zx.push(Zx[3 * qx[xx] + px]);
                  if (null !== Px && void 0 !== Px)
                    for (let px = 0; px < 4; px++) ax.push(Px[4 * qx[xx] + px]);
                  if (null !== px && void 0 !== px)
                    for (let gx = 0; gx < 2; gx++) sx.push(px[2 * qx[xx] + gx]);
                  if (null !== Ux && void 0 !== Ux)
                    for (let px = 0; px < 4; px++) wx.push(Ux[4 * qx[xx] + px]);
                  if (null !== bx && void 0 !== bx)
                    for (let px = 0; px < 4; px++) Nx.push(bx[4 * qx[xx] + px]);
                  if (null !== Fx && void 0 !== Fx)
                    for (let px = 0; px < 4; px++) lx.push(Fx[4 * qx[xx] + px]);
                  if (null !== fx && void 0 !== fx)
                    for (let px = 0; px < 4; px++) Ix.push(fx[4 * qx[xx] + px])
                }
                kx.push(Yx)
              }
          }
          const hx = [];
          Hx.b.ComputeNormals(zx, kx, hx), xx.positions = zx, xx.indices = kx, xx.normals = hx, null !== px && void 0 !== px && (xx.uvs = sx), null !== Px && void 0 !== Px && (xx.colors = ax), null !== Ux && void 0 !== Ux && (xx.matricesIndices = wx), null !== bx && void 0 !== bx && (xx.matricesWeights = Nx), null !== Fx && void 0 !== Fx && (xx.matricesIndicesExtra = lx), null !== bx && void 0 !== bx && (xx.matricesWeightsExtra = Ix), xx.applyToMesh(this, this.isVertexBufferUpdatable(Cx.h.PositionKind))
        }
      }
      static _instancedMeshFactory(xx, px) {
        throw (0, Ox.m)("InstancedMesh")
      }
      static _PhysicsImpostorParser(xx, px, gx) {
        throw (0, Ox.m)("PhysicsImpostor")
      }
      createInstance(xx) {
        const px = jx._instancedMeshFactory(xx, this);
        return px.parent = this.parent, px
      }
      synchronizeInstances() {
        for (let xx = 0; xx < this.instances.length; xx++) {
          this.instances[xx]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(xx) {
        const px = this.qbx(),
          gx = this.getVerticesData(Cx.h.PositionKind);
        if (!gx || !px) return this;
        const Zx = [];
        for (let Ux = 0; Ux < gx.length; Ux += 3) Zx.push(ox.o.FromArray(gx, Ux));
        const Px = [];
        return vx.c.SyncAsyncForLoop(Zx.length, 40, (xx => {
          const px = Zx.length - 1 - xx,
            gx = Zx[px];
          for (let Ux = 0; Ux < px; ++Ux) {
            const xx = Zx[Ux];
            if (gx.equals(xx)) {
              Px[px] = Ux;
              break
            }
          }
        }), (() => {
          for (let xx = 0; xx < px.length; ++xx) px[xx] = Px[px[xx]] || px[xx];
          const gx = this.iH.slice(0);
          this.setIndices(px), this.iH = gx, xx && xx(this)
        })), this
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        xx.name = this.name, xx.id = this.id, xx.uniqueId = this.uniqueId, xx.type = this.getClassName(), qx.e && qx.e.HasTags(this) && (xx.tags = qx.e.GetTags(this)), xx.position = this.position.dbx(), this.rotationQuaternion ? xx.rotationQuaternion = this.rotationQuaternion.dbx() : this.rotation && (xx.rotation = this.rotation.dbx()), xx.os = this.os.dbx(), this._postMultiplyPivotMatrix ? xx.pivotMatrix = this.getPivotMatrix().dbx() : xx.localMatrix = this.getPivotMatrix().dbx(), xx.isEnabled = this.isEnabled(!1), xx.isVisible = this.isVisible, xx.infiniteDistance = this.infiniteDistance, xx.pickable = this.xI, xx.receiveShadows = this.receiveShadows, xx.billboardMode = this.billboardMode, xx.visibility = this.visibility, xx.iN = this.iN, xx.checkCollisions = this.checkCollisions, xx.ellipsoid = this.ellipsoid.dbx(), xx.ellipsoidOffset = this.ellipsoidOffset.dbx(), xx.EN = this.EN, xx.isBlocker = this.isBlocker, xx.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (xx.YG = !0), this.parent && this.parent._serializeAsParent(xx), xx.isUnIndexed = this.isUnIndexed;
        const px = this._geometry;
        if (px && this.iH) {
          xx.geometryUniqueId = px.uniqueId, xx.geometryId = px.id, xx.iH = [];
          for (let px = 0; px < this.iH.length; px++) {
            const gx = this.iH[px];
            xx.iH.push({
              materialIndex: gx.materialIndex,
              verticesStart: gx.verticesStart,
              verticesCount: gx.verticesCount,
              indexStart: gx.indexStart,
              indexCount: gx.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (xx.materialUniqueId = this.material.uniqueId, xx.materialId = this.material.id) : (this.material = null, xx.materialUniqueId = this._scene.defaultMaterial.uniqueId, xx.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (xx.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (xx.skeletonId = this.skeleton.id, xx.skeletonUniqueId = this.skeleton.uniqueId, xx.numBoneInfluencers = this.numBoneInfluencers), this.pG()._getComponent(Vx.e.NAME_PHYSICSENGINE)) {
          const px = this.getPhysicsImpostor?.();
          px && (xx.physicsMass = px.getParam("Qb"), xx.physicsFriction = px.getParam("friction"), xx.physicsRestitution = px.getParam("Qb"), xx.physicsImpostor = px.type)
        }
        this.metadata && (xx.metadata = this.metadata), 0 !== this.meshBlendingTag && (xx.meshBlendingTag = this.meshBlendingTag), xx.instances = [];
        for (let gx = 0; gx < this.instances.length; gx++) {
          const px = this.instances[gx];
          if (px.doNotSerialize) continue;
          const Zx = {
            name: px.name,
            id: px.id,
            isEnabled: px.isEnabled(!1),
            isVisible: px.isVisible,
            xI: px.xI,
            checkCollisions: px.checkCollisions,
            position: px.position.dbx(),
            os: px.os.dbx()
          };
          if (px.parent && px.parent._serializeAsParent(Zx), px.rotationQuaternion ? Zx.rotationQuaternion = px.rotationQuaternion.dbx() : px.rotation && (Zx.rotation = px.rotation.dbx()), this.pG()._getComponent(Vx.e.NAME_PHYSICSENGINE)) {
            const xx = px.getPhysicsImpostor?.();
            xx && (Zx.physicsMass = xx.getParam("Qb"), Zx.physicsFriction = xx.getParam("friction"), Zx.physicsRestitution = xx.getParam("Qb"), Zx.physicsImpostor = xx.type)
          }
          px.metadata && (Zx.metadata = px.metadata), px.actionManager && (Zx.actions = px.actionManager.serialize(px.name)), xx.instances.push(Zx), Kx.e.AppendSerializedAnimations(px, Zx), Zx.hI = px.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (xx.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.CPx
          }, this._userThinInstanceBuffersStorage)) {
          const px = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const xx in this._userThinInstanceBuffersStorage.data) px.data[xx] = Array.from(this._userThinInstanceBuffersStorage.data[xx]), px.sizes[xx] = this._userThinInstanceBuffersStorage.sizes[xx], px.strides[xx] = this._userThinInstanceBuffersStorage.strides[xx];
          xx.thinInstances.userThinInstance = px
        }
        return Kx.e.AppendSerializedAnimations(this, xx), xx.hI = this.serializeAnimationRanges(), xx.layerMask = this.layerMask, xx.alphaIndex = this.alphaIndex, xx.hasVertexAlpha = this.hasVertexAlpha, xx.overlayAlpha = this.overlayAlpha, xx.overlayColor = this.overlayColor.dbx(), xx.renderOverlay = this.renderOverlay, xx.applyFog = this.applyFog, this.actionManager && (xx.actions = this.actionManager.serialize(this.name)), xx
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const xx = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (xx && xx.vertexCount) {
          if (xx.vertexCount !== this.getTotalVertices()) return Wx.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (xx.isUsingTextureForTargets) return;
          for (let px = 0; px < xx.numInfluencers; px++) {
            const gx = xx.getActiveTarget(px),
              Zx = gx.getPositions();
            if (!Zx) return void Wx.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Cx.h.PositionKind + px, Zx, !1, 3);
            const Px = gx.getNormals();
            Px && this.geometry.setVerticesData(Cx.h.NormalKind + px, Px, !1, 3);
            const Ux = gx.getTangents();
            Ux && this.geometry.setVerticesData(Cx.h.TangentKind + px, Ux, !1, 3);
            const bx = gx.getUVs();
            bx && this.geometry.setVerticesData(Cx.h.UVKind + "_" + px, bx, !1, 2);
            const Fx = gx.getUV2s();
            Fx && this.geometry.setVerticesData(Cx.h.UV2Kind + "_" + px, Fx, !1, 2);
            const fx = gx.getColors();
            fx && this.geometry.setVerticesData(Cx.h.ColorKind + px, fx, !1, 4)
          }
        } else {
          let xx = 0;
          for (; this.geometry.isVerticesDataPresent(Cx.h.PositionKind + xx);) this.geometry.removeVerticesData(Cx.h.PositionKind + xx), this.geometry.isVerticesDataPresent(Cx.h.NormalKind + xx) && this.geometry.removeVerticesData(Cx.h.NormalKind + xx), this.geometry.isVerticesDataPresent(Cx.h.TangentKind + xx) && this.geometry.removeVerticesData(Cx.h.TangentKind + xx), this.geometry.isVerticesDataPresent(Cx.h.UVKind + "_" + xx) && this.geometry.removeVerticesData(Cx.h.UVKind + "_" + xx), this.geometry.isVerticesDataPresent(Cx.h.UV2Kind + "_" + xx) && this.geometry.removeVerticesData(Cx.h.UV2Kind + "_" + xx), this.geometry.isVerticesDataPresent(Cx.h.ColorKind + xx) && this.geometry.removeVerticesData(Cx.h.ColorKind + xx), xx++
        }
      }
      static Parse(xx, px, gx) {
        let Zx, Px = !1;
        if (xx.type && "LinesMesh" === xx.type ? Zx = jx._LinesMeshParser(xx, px) : xx.type && "GroundMesh" === xx.type ? Zx = jx._GroundMeshParser(xx, px) : xx.type && "GoldbergMesh" === xx.type ? Zx = jx._GoldbergMeshParser(xx, px) : xx.type && "GreasedLineMesh" === xx.type ? Zx = jx._GreasedLineMeshParser(xx, px) : xx.type && "TrailMesh" === xx.type ? Zx = jx._TrailMeshParser(xx, px) : xx.type && "GaussianSplattingMesh" === xx.type ? (Zx = xx._isCompound ? jx._GaussianSplattingCompoundMeshParser(xx, px) : jx._GaussianSplattingMeshParser(xx, px), Px = !0) : xx.type && "GaussianSplattingPartProxyMesh" === xx.type ? (Zx = jx._GaussianSplattingPartProxyMeshParser(xx, px), Px = !0) : Zx = new jx(xx.name, px), Zx.id = xx.id, Zx._waitingParsedUniqueId = xx.uniqueId, qx.e && qx.e.AddTagsTo(Zx, xx.tags), Zx.position = ox.o.FromArray(xx.position), void 0 !== xx.metadata && (Zx.metadata = xx.metadata), void 0 !== xx.meshBlendingTag && (Zx.meshBlendingTag = xx.meshBlendingTag), xx.rotationQuaternion ? Zx.rotationQuaternion = ox.d.FromArray(xx.rotationQuaternion) : xx.rotation && (Zx.rotation = ox.o.FromArray(xx.rotation)), Zx.os = ox.o.FromArray(xx.os), xx.localMatrix ? Zx.setPreTransformMatrix(ox.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && Zx.setPivotMatrix(ox.b.FromArray(xx.pivotMatrix)), Zx.pT(xx.isEnabled), Zx.isVisible = xx.isVisible, Zx.infiniteDistance = xx.infiniteDistance, Zx.iN = !!xx.iN, Zx.showBoundingBox = xx.showBoundingBox, Zx.showSubMeshesBoundingBox = xx.showSubMeshesBoundingBox, void 0 !== xx.applyFog && (Zx.applyFog = xx.applyFog), void 0 !== xx.pickable && (Zx.xI = xx.pickable), void 0 !== xx.alphaIndex && (Zx.alphaIndex = xx.alphaIndex), Zx.receiveShadows = xx.receiveShadows, void 0 !== xx.billboardMode && (Zx.billboardMode = xx.billboardMode), void 0 !== xx.visibility && (Zx.visibility = xx.visibility), Zx.checkCollisions = xx.checkCollisions, Zx.EN = !!xx.EN, xx.ellipsoid && (Zx.ellipsoid = ox.o.FromArray(xx.ellipsoid)), xx.ellipsoidOffset && (Zx.ellipsoidOffset = ox.o.FromArray(xx.ellipsoidOffset)), null != xx.overrideMaterialSideOrientation && (Zx.sideOrientation = xx.overrideMaterialSideOrientation), void 0 !== xx.sideOrientation && (Zx.sideOrientation = xx.sideOrientation), void 0 !== xx.isBlocker && (Zx.isBlocker = xx.isBlocker), Zx._shouldGenerateFlatShading = xx.useFlatShading, xx.YG && (Zx._waitingData.YG = xx.YG), void 0 !== xx.parentId && (Zx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Zx._waitingParentInstanceIndex = xx.parentInstanceIndex), void 0 !== xx.actions && (Zx._waitingData.actions = xx.actions), void 0 !== xx.overlayAlpha && (Zx.overlayAlpha = xx.overlayAlpha), void 0 !== xx.overlayColor && (Zx.overlayColor = Lx.b.FromArray(xx.overlayColor)), void 0 !== xx.renderOverlay && (Zx.renderOverlay = xx.renderOverlay), Zx.isUnIndexed = !!xx.isUnIndexed, Zx.hasVertexAlpha = xx.hasVertexAlpha, xx.delayLoadingFile ? (Zx.delayLoadState = 4, Zx.delayLoadingFile = gx + xx.delayLoadingFile, Zx.buildBoundingInfo(ox.o.FromArray(xx.boundingBoxMinimum), ox.o.FromArray(xx.boundingBoxMaximum)), xx._binaryInfo && (Zx._binaryInfo = xx._binaryInfo), Zx._delayInfo = [], xx.hasUVs && Zx._delayInfo.push(Cx.h.UVKind), xx.hasUVs2 && Zx._delayInfo.push(Cx.h.UV2Kind), xx.hasUVs3 && Zx._delayInfo.push(Cx.h.UV3Kind), xx.hasUVs4 && Zx._delayInfo.push(Cx.h.UV4Kind), xx.hasUVs5 && Zx._delayInfo.push(Cx.h.UV5Kind), xx.hasUVs6 && Zx._delayInfo.push(Cx.h.UV6Kind), xx.hasColors && Zx._delayInfo.push(Cx.h.ColorKind), xx.hasMatricesIndices && Zx._delayInfo.push(Cx.h.MatricesIndicesKind), xx.hasMatricesWeights && Zx._delayInfo.push(Cx.h.MatricesWeightsKind), Zx._delayLoadingFunction = Bx.c._ImportGeometry, Qx.b.ForceFullSceneLoadingForIncremental && Zx._checkDelayState()) : Px || Bx.c._ImportGeometry(xx, Zx), xx.materialUniqueId ? Zx._waitingMaterialId = xx.materialUniqueId : xx.materialId && (Zx._waitingMaterialId = xx.materialId), xx.morphTargetManagerId > -1 && (Zx._waitingMorphTargetManagerId = xx.morphTargetManagerId), void 0 !== xx.skeletonId && null !== xx.skeletonId && (Zx.skeleton = px.getLastSkeletonById(xx.skeletonId), Zx._waitingSkeletonId = xx.skeletonId, xx.numBoneInfluencers && (Zx.numBoneInfluencers = xx.numBoneInfluencers)), void 0 !== xx.skeletonUniqueId && null !== xx.skeletonUniqueId && (Zx._waitingSkeletonUniqueId = xx.skeletonUniqueId), xx.animations) {
          for (let px = 0; px < xx.animations.length; px++) {
            const gx = xx.animations[px],
              Px = (0, tx.e)("BABYLON.Animation");
            Px && Zx.animations.push(Px.Parse(gx))
          }
          Tx.b.ParseAnimationRanges(Zx, xx, px)
        }
        if (xx.autoAnimate && px.beginAnimation(Zx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), xx.layerMask && !isNaN(xx.layerMask) ? Zx.layerMask = Math.abs(parseInt(xx.layerMask)) : Zx.layerMask = 268435455, xx.physicsImpostor && (Zx.physicsImpostor = jx._PhysicsImpostorParser(px, Zx, xx)), xx.lodMeshIds && (Zx._waitingData.lods = {
            ids: xx.lodMeshIds,
            distances: xx.lodDistances ? xx.lodDistances : null,
            coverages: xx.lodCoverages ? xx.lodCoverages : null
          }), xx.instances)
          for (let Ux = 0; Ux < xx.instances.length; Ux++) {
            const gx = xx.instances[Ux],
              Px = Zx.createInstance(gx.name);
            if (gx.id && (Px.id = gx.id), qx.e && (gx.tags ? qx.e.AddTagsTo(Px, gx.tags) : qx.e.AddTagsTo(Px, xx.tags)), Px.position = ox.o.FromArray(gx.position), void 0 !== gx.metadata && (Px.metadata = gx.metadata), void 0 !== gx.parentId && (Px._waitingParentId = gx.parentId), void 0 !== gx.parentInstanceIndex && (Px._waitingParentInstanceIndex = gx.parentInstanceIndex), void 0 !== gx.isEnabled && null !== gx.isEnabled && Px.pT(gx.isEnabled), void 0 !== gx.isVisible && null !== gx.isVisible && (Px.isVisible = gx.isVisible), void 0 !== gx.xI && null !== gx.xI && (Px.xI = gx.xI), gx.rotationQuaternion ? Px.rotationQuaternion = ox.d.FromArray(gx.rotationQuaternion) : gx.rotation && (Px.rotation = ox.o.FromArray(gx.rotation)), Px.os = ox.o.FromArray(gx.os), void 0 != gx.checkCollisions && null != gx.checkCollisions && (Px.checkCollisions = gx.checkCollisions), void 0 != gx.pickable && null != gx.pickable && (Px.xI = gx.pickable), void 0 != gx.showBoundingBox && null != gx.showBoundingBox && (Px.showBoundingBox = gx.showBoundingBox), void 0 != gx.showSubMeshesBoundingBox && null != gx.showSubMeshesBoundingBox && (Px.showSubMeshesBoundingBox = gx.showSubMeshesBoundingBox), void 0 != gx.alphaIndex && null != gx.showSubMeshesBoundingBox && (Px.alphaIndex = gx.alphaIndex), gx.physicsImpostor && (Px.physicsImpostor = jx._PhysicsImpostorParser(px, Px, gx)), void 0 !== gx.actions && (Px._waitingData.actions = gx.actions), gx.animations) {
              for (let xx = 0; xx < gx.animations.length; xx++) {
                const px = gx.animations[xx],
                  Zx = (0, tx.e)("BABYLON.Animation");
                Zx && Px.animations.push(Zx.Parse(px))
              }
              Tx.b.ParseAnimationRanges(Px, gx, px), gx.autoAnimate && px.beginAnimation(Px, gx.autoAnimateFrom, gx.autoAnimateTo, gx.autoAnimateLoop, gx.autoAnimateSpeed || 1)
            }
          }
        if (xx.thinInstances) {
          const px = xx.thinInstances;
          if (Zx.CPx = !!px.enablePicking, px.matrixData ? (Zx.Mgx("matrix", new Float32Array(px.matrixData), 16, !1), Zx._thinInstanceDataStorage.matrixBufferSize = px.matrixBufferSize, Zx._thinInstanceDataStorage.instancesCount = px.instancesCount) : Zx._thinInstanceDataStorage.matrixBufferSize = px.matrixBufferSize, xx.thinInstances.userThinInstance) {
            const px = xx.thinInstances.userThinInstance;
            for (const xx in px.data) Zx.Mgx(xx, new Float32Array(px.data[xx]), px.strides[xx], !1), Zx._userThinInstanceBuffersStorage.sizes[xx] = px.sizes[xx]
          }
        }
        return Zx
      }
      setPositionsForCPUSkinning() {
        const xx = this._internalMeshDataInfo;
        if (!xx._sourcePositions) {
          const px = this.getVerticesData(Cx.h.PositionKind);
          if (!px) return xx._sourcePositions;
          xx._sourcePositions = new Float32Array(px), this.isVertexBufferUpdatable(Cx.h.PositionKind) || this.setVerticesData(Cx.h.PositionKind, px, !0)
        }
        return xx._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const xx = this._internalMeshDataInfo;
        if (!xx._sourceNormals) {
          const px = this.getVerticesData(Cx.h.NormalKind);
          if (!px) return xx._sourceNormals;
          xx._sourceNormals = new Float32Array(px), this.isVertexBufferUpdatable(Cx.h.NormalKind) || this.setVerticesData(Cx.h.NormalKind, px, !0)
        }
        return xx._sourceNormals
      }
      applySkeleton(xx) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.pG().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.pG().getFrameId(), !this.isVerticesDataPresent(Cx.h.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Cx.h.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Cx.h.MatricesWeightsKind)) return this;
        const px = this.isVerticesDataPresent(Cx.h.NormalKind),
          gx = this._internalMeshDataInfo;
        if (!gx._sourcePositions) {
          const xx = this.iH.slice();
          this.setPositionsForCPUSkinning(), this.iH = xx
        }
        px && !gx._sourceNormals && this.setNormalsForCPUSkinning();
        let Zx = this.getVerticesData(Cx.h.PositionKind);
        if (!Zx) return this;
        Zx instanceof Float32Array || (Zx = new Float32Array(Zx));
        let Px = this.getVerticesData(Cx.h.NormalKind);
        if (px) {
          if (!Px) return this;
          Px instanceof Float32Array || (Px = new Float32Array(Px))
        }
        const Ux = this.getVerticesData(Cx.h.MatricesIndicesKind),
          bx = this.getVerticesData(Cx.h.MatricesWeightsKind);
        if (!bx || !Ux) return this;
        const Fx = this.numBoneInfluencers > 4,
          fx = Fx ? this.getVerticesData(Cx.h.MatricesIndicesExtraKind) : null,
          zx = Fx ? this.getVerticesData(Cx.h.MatricesWeightsExtraKind) : null,
          kx = xx.getTransformMatrices(this),
          sx = ox.o.Zero(),
          ax = new ox.b,
          wx = new ox.b;
        let Nx, lx = 0;
        for (let Ix = 0; Ix < Zx.length; Ix += 3, lx += 4) {
          let xx;
          for (Nx = 0; Nx < 4; Nx++) xx = bx[lx + Nx], xx > 0 && (ox.b.FromFloat32ArrayToRefScaled(kx, Math.floor(16 * Ux[lx + Nx]), xx, wx), ax.addToSelf(wx));
          if (Fx)
            for (Nx = 0; Nx < 4; Nx++) xx = zx[lx + Nx], xx > 0 && (ox.b.FromFloat32ArrayToRefScaled(kx, Math.floor(16 * fx[lx + Nx]), xx, wx), ax.addToSelf(wx));
          ox.o.TransformCoordinatesFromFloatsToRef(gx._sourcePositions[Ix], gx._sourcePositions[Ix + 1], gx._sourcePositions[Ix + 2], ax, sx), sx.toArray(Zx, Ix), px && (ox.o.TransformNormalFromFloatsToRef(gx._sourceNormals[Ix], gx._sourceNormals[Ix + 1], gx._sourceNormals[Ix + 2], ax, sx), sx.toArray(Px, Ix)), ax.reset()
        }
        return this.updateVerticesData(Cx.h.PositionKind, Zx), px && this.updateVerticesData(Cx.h.NormalKind, Px), this
      }
      static MinMax(xx) {
        let px = null,
          gx = null;
        for (const Zx of xx) {
          const xx = Zx.Wm().boundingBox;
          px && gx ? (px.minimizeInPlace(xx.minimumWorld), gx.maximizeInPlace(xx.maximumWorld)) : (px = xx.minimumWorld.clone(), gx = xx.maximumWorld.clone())
        }
        return px && gx ? {
          min: px,
          max: gx
        } : {
          min: ox.o.Zero(),
          max: ox.o.Zero()
        }
      }
      static Center(xx) {
        const px = xx instanceof Array ? jx.MinMax(xx) : xx;
        return ox.o.Center(px.min, px.max)
      }
      static MergeMeshes(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        return (0, hx.j)(jx._MergeMeshesCoroutine(xx, px, gx, Zx, Px, Ux, !1))
      }
      static async MergeMeshesAsync(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, hx.i)(jx._MergeMeshesCoroutine(xx, px, gx, Zx, Px, Ux, !0), (0, hx.d)())
      }
      static * _MergeMeshesCoroutine(xx) {
        let px, gx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Zx = arguments.length > 2 ? arguments[2] : void 0,
          Px = arguments.length > 3 ? arguments[3] : void 0,
          Ux = arguments.length > 4 ? arguments[4] : void 0,
          bx = arguments.length > 5 ? arguments[5] : void 0,
          Fx = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (xx = xx.filter(Boolean)).length) return null;
        if (!Zx) {
          let gx = 0;
          for (px = 0; px < xx.length; px++)
            if (gx += xx[px].getTotalVertices(), gx >= 65536) return Wx.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const fx = xx[0];
        bx && (Ux = !1, xx.sort(((xx, px) => (xx.material?.uniqueId ?? -1) - (px.material?.uniqueId ?? -1))));
        const zx = new Array,
          kx = new Array,
          sx = new Array,
          ax = xx[0].sideOrientation;
        for (px = 0; px < xx.length; px++) {
          const gx = xx[px];
          if (gx.wG) return Wx.c.Warn("Cannot merge instance meshes."), null;
          if (ax !== gx.sideOrientation) return Wx.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Ux || bx) {
            const xx = sx.reduce(((xx, px) => Math.max(xx, px.start + px.count)), 0);
            if (bx)
              if (gx.material) {
                const px = gx.material;
                if (px instanceof Jx.b) {
                  for (let xx = 0; xx < px.Sgx.length; xx++) zx.indexOf(px.Sgx[xx]) < 0 && zx.push(px.Sgx[xx]);
                  for (let Zx = 0; Zx < gx.iH.length; Zx++) kx.push(zx.indexOf(px.Sgx[gx.iH[Zx].materialIndex])), sx.push({
                    start: xx + gx.iH[Zx].indexStart,
                    count: gx.iH[Zx].indexCount
                  })
                } else {
                  zx.indexOf(px) < 0 && zx.push(px);
                  for (let Zx = 0; Zx < gx.iH.length; Zx++) kx.push(zx.indexOf(px)), sx.push({
                    start: xx + gx.iH[Zx].indexStart,
                    count: gx.iH[Zx].indexCount
                  })
                }
              } else
                for (let px = 0; px < gx.iH.length; px++) kx.push(0), sx.push({
                  start: xx + gx.iH[px].indexStart,
                  count: gx.iH[px].indexCount
                });
            else sx.push({
              start: xx,
              count: gx.getTotalIndices()
            })
          }
        }
        if (bx && sx.length > 1) {
          let xx = 0;
          for (let px = 1; px < sx.length; px++) {
            const gx = sx[xx],
              Zx = sx[px];
            kx[px] === kx[xx] && gx.start + gx.count === Zx.start ? gx.count += Zx.count : (xx++, sx[xx] = Zx, kx[xx] = kx[px])
          }
          sx.length = xx + 1, kx.length = xx + 1
        }
        const wx = xx => {
            const px = xx.computeWorldMatrix(!0);
            return {
              vertexData: Hx.b.ExtractFromMesh(xx, !1, !1),
              transform: px
            }
          },
          {
            vertexData: Nx,
            transform: lx
          } = wx(xx[0]);
        Fx && (yield);
        const Ix = new Array(xx.length - 1);
        for (let hx = 1; hx < xx.length; hx++) Ix[hx - 1] = wx(xx[hx]), Fx && (yield);
        const cx = Nx._mergeCoroutine(lx, Ix, Zx, Fx, !gx);
        let vx = cx.next();
        for (; !vx.done;) Fx && (yield), vx = cx.next();
        const dx = vx.value;
        Px || (Px = new jx(fx.name + "_merged", fx.pG()));
        const Yx = dx._applyToCoroutine(Px, void 0, Fx);
        let qx = Yx.next();
        for (; !qx.done;) Fx && (yield), qx = Yx.next();
        if (Px.checkCollisions = fx.checkCollisions, Px.sideOrientation = fx.sideOrientation, gx)
          for (px = 0; px < xx.length; px++) xx[px].dispose();
        if (Ux || bx) {
          for (Px.releaseSubMeshes(), px = 0; px < sx.length;) Xx.e.CreateFromIndices(0, sx[px].start, sx[px].count, Px, void 0, !1), px++;
          for (const xx of Px.iH) xx.refreshBoundingInfo();
          Px.computeWorldMatrix(!0)
        }
        if (bx) {
          const xx = new Jx.b(fx.name + "_merged", fx.pG());
          xx.Sgx = zx;
          for (let px = 0; px < Px.iH.length; px++) Px.iH[px].materialIndex = kx[px];
          Px.material = xx
        } else Px.material = fx.material;
        return Px
      }
      egx(xx) {
        xx._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(xx)
      }
      ygx(xx) {
        const px = xx._indexInSourceMeshInstanceArray;
        if (-1 != px) {
          if (px !== this.instances.length - 1) {
            const xx = this.instances[this.instances.length - 1];
            this.instances[px] = xx, xx._indexInSourceMeshInstanceArray = px
          }
          xx._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === yx.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(xx) {
        const px = this.pG();
        return px.forcePointsCloud ? yx.b.PointFillMode : px.forceWireframe ? yx.b.WireFrameFillMode : this.overrideRenderingFillMode ?? xx
      }
      setMaterialByID(xx) {
        return this.setMaterialById(xx)
      }
      static CreateRibbon(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(xx, px, gx, Zx, Px, Ux) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(xx, px, gx, Zx, Px) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(xx, px, gx, Zx, Px, Ux) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(xx, px, gx, Zx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(xx, px, gx, Zx, Px, Ux, bx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(xx, px, gx, Zx, Px) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(xx, px, gx, Zx, Px, Ux, bx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(xx, px, gx, Zx, Px, Ux, bx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(xx, px, gx, Zx, Px) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(xx, px, gx, Zx, Px, Ux) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(xx, px, gx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(xx, px, gx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(xx, px, gx, Zx, Px, Ux) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(xx, px, gx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(xx) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    jx.FRONTSIDE = Hx.b.FRONTSIDE, jx.BACKSIDE = Hx.b.BACKSIDE, jx.DOUBLESIDE = Hx.b.DOUBLESIDE, jx.DEFAULTSIDE = Hx.b.DEFAULTSIDE, jx.NO_CAP = 0, jx.CAP_START = 1, jx.CAP_END = 2, jx.CAP_ALL = 3, jx.NO_FLIP = 0, jx.FLIP_TILE = 1, jx.ROTATE_TILE = 2, jx.FLIP_ROW = 3, jx.ROTATE_ROW = 4, jx.FLIP_N_ROTATE_TILE = 5, jx.FLIP_N_ROTATE_ROW = 6, jx.CENTER = 0, jx.LEFT = 1, jx.RIGHT = 2, jx.TOP = 3, jx.BOTTOM = 4, jx.INSTANCEDMESH_SORT_TRANSPARENT = !1, jx._GroundMeshParser = (xx, px) => {
      throw (0, Ox.m)("GroundMesh")
    }, jx._GoldbergMeshParser = (xx, px) => {
      throw (0, Ox.m)("GoldbergMesh")
    }, jx._LinesMeshParser = (xx, px) => {
      throw (0, Ox.m)("LinesMesh")
    }, jx._GreasedLineMeshParser = (xx, px) => {
      throw (0, Ox.m)("GreasedLineMesh")
    }, jx._GreasedLineRibbonMeshParser = (xx, px) => {
      throw (0, Ox.m)("GreasedLineRibbonMesh")
    }, jx._TrailMeshParser = (xx, px) => {
      throw (0, Ox.m)("TrailMesh")
    }, jx._GaussianSplattingMeshParser = (xx, px) => {
      throw (0, Ox.m)("GaussianSplattingMesh")
    }, jx._GaussianSplattingPartProxyMeshParser = (xx, px) => {
      throw (0, Ox.m)("GaussianSplattingPartProxyMesh")
    }, jx._GaussianSplattingCompoundMeshParser = (xx, px) => {
      throw (0, Ox.m)("GaussianSplattingCompoundMesh")
    };
    let Rx = !1;

    function Ax() {
      Rx || (Rx = !0, (0, tx.f)("BABYLON.Mesh", jx))
    }(Zx = jx.prototype).Tm ?? (Zx.Tm = (0, Ox.l)("Mesh", "Tm")), (Px = jx.prototype).simplify ?? (Px.simplify = (0, Ox.l)("Mesh", "simplify")), (Ux = jx.prototype).thinInstanceAdd ?? (Ux.thinInstanceAdd = (0, Ox.l)("Mesh", "thinInstanceAdd")), (bx = jx.prototype).thinInstanceAddSelf ?? (bx.thinInstanceAddSelf = (0, Ox.l)("Mesh", "thinInstanceAddSelf")), (Fx = jx.prototype).thinInstanceRegisterAttribute ?? (Fx.thinInstanceRegisterAttribute = (0, Ox.l)("Mesh", "thinInstanceRegisterAttribute")), (fx = jx.prototype).thinInstanceSetMatrixAt ?? (fx.thinInstanceSetMatrixAt = (0, Ox.l)("Mesh", "thinInstanceSetMatrixAt")), (zx = jx.prototype).thinInstanceSetAttributeAt ?? (zx.thinInstanceSetAttributeAt = (0, Ox.l)("Mesh", "thinInstanceSetAttributeAt")), (kx = jx.prototype).Mgx ?? (kx.Mgx = (0, Ox.l)("Mesh", "Mgx")), (sx = jx.prototype).thinInstanceGetWorldMatrices ?? (sx.thinInstanceGetWorldMatrices = (0, Ox.l)("Mesh", "thinInstanceGetWorldMatrices")), (ax = jx.prototype).Kgx ?? (ax.Kgx = (0, Ox.l)("Mesh", "Kgx")), (wx = jx.prototype).thinInstancePartialBufferUpdate ?? (wx.thinInstancePartialBufferUpdate = (0, Ox.l)("Mesh", "thinInstancePartialBufferUpdate")), (Nx = jx.prototype).thinInstanceRefreshBoundingInfo ?? (Nx.thinInstanceRefreshBoundingInfo = (0, Ox.l)("Mesh", "thinInstanceRefreshBoundingInfo")), (lx = jx.prototype).getEmittedParticleSystems ?? (lx.getEmittedParticleSystems = (0, Ox.l)("Mesh", "getEmittedParticleSystems")), (Ix = jx.prototype).getHierarchyEmittedParticleSystems ?? (Ix.getHierarchyEmittedParticleSystems = (0, Ox.l)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(jx.prototype, "edgesShareWithInstances") || Object.defineProperty(jx.prototype, "edgesShareWithInstances", (0, Ox.h)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(jx.prototype, "CPx") || Object.defineProperty(jx.prototype, "CPx", (0, Ox.h)("Mesh", "CPx")), Object.getOwnPropertyDescriptor(jx.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(jx.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Ox.h)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(jx.prototype, "Tgx") || Object.defineProperty(jx.prototype, "Tgx", (0, Ox.h)("Mesh", "Tgx"))
  },
  44517: (xx, px, gx) => {
    gx.d(px, {
      b: () => Nx
    });
    var Zx = gx(44117),
      Px = gx(40666),
      Ux = gx(44259),
      bx = gx(44002),
      Fx = gx(40779),
      fx = gx(42401),
      zx = gx(44122),
      kx = gx(44513),
      sx = gx(44175),
      ax = gx(44397);
    class wx {}
    let Nx = (() => {
      var xx;
      let px, gx, Nx, lx, Ix = [];
      return xx = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, kx.f)(this._applyToCoroutine.bind(this)), this.uniqueId = xx._UniqueIdGenerator, xx._UniqueIdGenerator++
        }
        set(xx, px) {
          switch (xx.length || fx.c.Warn(`Setting vertex data kind '${px}' with an empty array`), px) {
            case Ux.h.PositionKind:
              this.positions = xx;
              break;
            case Ux.h.NormalKind:
              this.normals = xx;
              break;
            case Ux.h.TangentKind:
              this.tangents = xx;
              break;
            case Ux.h.UVKind:
              this.uvs = xx;
              break;
            case Ux.h.UV2Kind:
              this.uvs2 = xx;
              break;
            case Ux.h.UV3Kind:
              this.uvs3 = xx;
              break;
            case Ux.h.UV4Kind:
              this.uvs4 = xx;
              break;
            case Ux.h.UV5Kind:
              this.uvs5 = xx;
              break;
            case Ux.h.UV6Kind:
              this.uvs6 = xx;
              break;
            case Ux.h.ColorKind:
              this.colors = xx;
              break;
            case Ux.h.MatricesIndicesKind:
              this.matricesIndices = xx;
              break;
            case Ux.h.MatricesWeightsKind:
              this.matricesWeights = xx;
              break;
            case Ux.h.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = xx;
              break;
            case Ux.h.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = xx
          }
        }
        applyToMesh(xx, px) {
          return this._applyTo(xx, px, !1), this
        }
        applyToGeometry(xx, px) {
          return this._applyTo(xx, px, !1), this
        }
        updateMesh(xx) {
          return this._update(xx), this
        }
        updateGeometry(xx) {
          return this._update(xx), this
        }* _applyToCoroutine(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (xx.setVerticesData(Ux.h.PositionKind, this.positions, px), gx && (yield)), this.normals && (xx.setVerticesData(Ux.h.NormalKind, this.normals, px), gx && (yield)), this.tangents && (xx.setVerticesData(Ux.h.TangentKind, this.tangents, px), gx && (yield)), this.uvs && (xx.setVerticesData(Ux.h.UVKind, this.uvs, px), gx && (yield)), this.uvs2 && (xx.setVerticesData(Ux.h.UV2Kind, this.uvs2, px), gx && (yield)), this.uvs3 && (xx.setVerticesData(Ux.h.UV3Kind, this.uvs3, px), gx && (yield)), this.uvs4 && (xx.setVerticesData(Ux.h.UV4Kind, this.uvs4, px), gx && (yield)), this.uvs5 && (xx.setVerticesData(Ux.h.UV5Kind, this.uvs5, px), gx && (yield)), this.uvs6 && (xx.setVerticesData(Ux.h.UV6Kind, this.uvs6, px), gx && (yield)), this.colors) {
            const Zx = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            xx.setVerticesData(Ux.h.ColorKind, this.colors, px, Zx), this.hasVertexAlpha && void 0 !== xx.hasVertexAlpha && (xx.hasVertexAlpha = !0), gx && (yield)
          }
          if (this.matricesIndices && (xx.setVerticesData(Ux.h.MatricesIndicesKind, this.matricesIndices, px), gx && (yield)), this.matricesWeights && (xx.setVerticesData(Ux.h.MatricesWeightsKind, this.matricesWeights, px), gx && (yield)), this.matricesIndicesExtra && (xx.setVerticesData(Ux.h.MatricesIndicesExtraKind, this.matricesIndicesExtra, px), gx && (yield)), this.matricesWeightsExtra && (xx.setVerticesData(Ux.h.MatricesWeightsExtraKind, this.matricesWeightsExtra, px), gx && (yield)), this.indices ? (xx.setIndices(this.indices, null, px), gx && (yield)) : xx.setIndices([], null), xx.iH && this.materialInfos && this.materialInfos.length > 1) {
            const px = xx;
            px.iH = [];
            for (const xx of this.materialInfos) new ax.e(xx.materialIndex, xx.verticesStart, xx.verticesCount, xx.indexStart, xx.indexCount, px)
          }
          return this
        }
        _update(xx, px, gx) {
          return this.positions && xx.updateVerticesData(Ux.h.PositionKind, this.positions, px, gx), this.normals && xx.updateVerticesData(Ux.h.NormalKind, this.normals, px, gx), this.tangents && xx.updateVerticesData(Ux.h.TangentKind, this.tangents, px, gx), this.uvs && xx.updateVerticesData(Ux.h.UVKind, this.uvs, px, gx), this.uvs2 && xx.updateVerticesData(Ux.h.UV2Kind, this.uvs2, px, gx), this.uvs3 && xx.updateVerticesData(Ux.h.UV3Kind, this.uvs3, px, gx), this.uvs4 && xx.updateVerticesData(Ux.h.UV4Kind, this.uvs4, px, gx), this.uvs5 && xx.updateVerticesData(Ux.h.UV5Kind, this.uvs5, px, gx), this.uvs6 && xx.updateVerticesData(Ux.h.UV6Kind, this.uvs6, px, gx), this.colors && xx.updateVerticesData(Ux.h.ColorKind, this.colors, px, gx), this.matricesIndices && xx.updateVerticesData(Ux.h.MatricesIndicesKind, this.matricesIndices, px, gx), this.matricesWeights && xx.updateVerticesData(Ux.h.MatricesWeightsKind, this.matricesWeights, px, gx), this.matricesIndicesExtra && xx.updateVerticesData(Ux.h.MatricesIndicesExtraKind, this.matricesIndicesExtra, px, gx), this.matricesWeightsExtra && xx.updateVerticesData(Ux.h.MatricesWeightsExtraKind, this.matricesWeightsExtra, px, gx), this.indices && xx.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const Ux = Px.i.rN[0],
            bx = Px.i.rN[1];
          for (let Fx = gx; Fx < gx + Zx; Fx += 3) Px.o.FromArrayToRef(xx, Fx, Ux), Px.o.TransformCoordinatesToRef(Ux, px, bx), xx[Fx] = bx.x, xx[Fx + 1] = bx.y, xx[Fx + 2] = bx.z
        }
        static _TransformVector3Normals(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const Ux = Px.i.rN[0],
            bx = Px.i.rN[1];
          for (let Fx = gx; Fx < gx + Zx; Fx += 3) Px.o.FromArrayToRef(xx, Fx, Ux), Px.o.TransformNormalToRef(Ux, px, bx), xx[Fx] = bx.x, xx[Fx + 1] = bx.y, xx[Fx + 2] = bx.z
        }
        static _TransformVector4Normals(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          const Ux = Px.i.Vector4[0],
            bx = Px.i.Vector4[1];
          for (let Fx = gx; Fx < gx + Zx; Fx += 4) Px.s.FromArrayToRef(xx, Fx, Ux), Px.s.TransformNormalToRef(Ux, px, bx), xx[Fx] = bx.x, xx[Fx + 1] = bx.y, xx[Fx + 2] = bx.z, xx[Fx + 3] = bx.w
        }
        static _FlipFaces(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length;
          for (let Zx = px; Zx < px + gx; Zx += 3) {
            const px = xx[Zx + 1];
            xx[Zx + 1] = xx[Zx + 2], xx[Zx + 2] = px
          }
        }
        transform(px) {
          const gx = px.determinant() < 0;
          return this.positions && xx._TransformVector3Coordinates(this.positions, px), this.normals && xx._TransformVector3Normals(this.normals, px), this.tangents && xx._TransformVector4Normals(this.tangents, px), gx && this.indices && xx._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const px = [];
          for (const gx of this.materialInfos) {
            const Zx = new xx;
            if (this.positions && (Zx.positions = this.positions.slice(3 * gx.verticesStart, 3 * (gx.verticesCount + gx.verticesStart))), this.normals && (Zx.normals = this.normals.slice(3 * gx.verticesStart, 3 * (gx.verticesCount + gx.verticesStart))), this.tangents && (Zx.tangents = this.tangents.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.colors && (Zx.colors = this.colors.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.uvs && (Zx.uvs = this.uvs.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.uvs2 && (Zx.uvs2 = this.uvs2.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.uvs3 && (Zx.uvs3 = this.uvs3.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.uvs4 && (Zx.uvs4 = this.uvs4.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.uvs5 && (Zx.uvs5 = this.uvs5.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.uvs6 && (Zx.uvs6 = this.uvs6.slice(2 * gx.verticesStart, 2 * (gx.verticesCount + gx.verticesStart))), this.matricesIndices && (Zx.matricesIndices = this.matricesIndices.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.matricesIndicesExtra && (Zx.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.matricesWeights && (Zx.matricesWeights = this.matricesWeights.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.matricesWeightsExtra && (Zx.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * gx.verticesStart, 4 * (gx.verticesCount + gx.verticesStart))), this.indices) {
              Zx.indices = [];
              for (let xx = gx.indexStart; xx < gx.indexStart + gx.indexCount; xx++) Zx.indices.push(this.indices[xx] - gx.verticesStart)
            }
            const Px = new wx;
            Px.indexStart = 0, Px.indexCount = Zx.indices ? Zx.indices.length : 0, Px.materialIndex = gx.materialIndex, Px.verticesStart = 0, Px.verticesCount = (Zx.positions ? Zx.positions.length : 0) / 3, Zx.materialInfos = [Px], px.push(Zx)
          }
          return px
        }
        merge(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Ux = Array.isArray(xx) ? xx.map((xx => ({
            vertexData: xx
          }))) : [{
            vertexData: xx
          }];
          return (0, kx.j)(this._mergeCoroutine(void 0, Ux, px, !1, gx, Zx, Px))
        }* _mergeCoroutine(px, gx) {
          let Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Px = arguments.length > 3 ? arguments[3] : void 0,
            bx = arguments.length > 4 ? arguments[4] : void 0,
            Fx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let zx = gx.map((xx => xx.vertexData)),
            kx = this;
          if (fx)
            for (const xx of zx) xx && (xx._validate(), !this.normals && xx.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && xx.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && xx.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && xx.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && xx.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && xx.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && xx.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && xx.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && xx.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && xx.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && xx.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && xx.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && xx.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const xx of zx)
            if (xx)
              if (fx) this.normals && !xx.normals && (xx.normals = new Float32Array(xx.positions.length)), this.tangents && !xx.tangents && (xx.tangents = new Float32Array(xx.positions.length / 3 * 4)), this.uvs && !xx.uvs && (xx.uvs = new Float32Array(xx.positions.length / 3 * 2)), this.uvs2 && !xx.uvs2 && (xx.uvs2 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs3 && !xx.uvs3 && (xx.uvs3 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs4 && !xx.uvs4 && (xx.uvs4 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs5 && !xx.uvs5 && (xx.uvs5 = new Float32Array(xx.positions.length / 3 * 2)), this.uvs6 && !xx.uvs6 && (xx.uvs6 = new Float32Array(xx.positions.length / 3 * 2)), this.colors && !xx.colors && (xx.colors = new Float32Array(xx.positions.length / 3 * 4), xx.colors.fill(1)), this.matricesIndices && !xx.matricesIndices && (xx.matricesIndices = new Float32Array(xx.positions.length / 3 * 4)), this.matricesWeights && !xx.matricesWeights && (xx.matricesWeights = new Float32Array(xx.positions.length / 3 * 4)), this.matricesIndicesExtra && !xx.matricesIndicesExtra && (xx.matricesIndicesExtra = new Float32Array(xx.positions.length / 3 * 4)), this.matricesWeightsExtra && !xx.matricesWeightsExtra && (xx.matricesWeightsExtra = new Float32Array(xx.positions.length / 3 * 4));
              else if (xx._validate(), !this.normals !== !xx.normals || !this.tangents !== !xx.tangents || !this.uvs !== !xx.uvs || !this.uvs2 !== !xx.uvs2 || !this.uvs3 !== !xx.uvs3 || !this.uvs4 !== !xx.uvs4 || !this.uvs5 !== !xx.uvs5 || !this.uvs6 !== !xx.uvs6 || !this.colors !== !xx.colors || !this.matricesIndices !== !xx.matricesIndices || !this.matricesWeights !== !xx.matricesWeights || !this.matricesIndicesExtra !== !xx.matricesIndicesExtra || !this.matricesWeightsExtra !== !xx.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Fx) {
            let xx, Zx = 0,
              Px = 0;
            const Ux = [];
            let bx = null;
            const Fx = [];
            for (const gx of this.splitBasedOnMaterialID()) Fx.push({
              vertexData: gx,
              transform: px
            });
            for (const px of gx)
              if (px.vertexData)
                for (const xx of px.vertexData.splitBasedOnMaterialID()) Fx.push({
                  vertexData: xx,
                  transform: px.transform
                });
            Fx.sort(((xx, px) => {
              const gx = xx.vertexData.materialInfos ? xx.vertexData.materialInfos[0].materialIndex : 0,
                Zx = px.vertexData.materialInfos ? px.vertexData.materialInfos[0].materialIndex : 0;
              return gx > Zx ? 1 : gx === Zx ? 0 : -1
            }));
            for (const px of Fx) {
              const gx = px.vertexData;
              if (xx = gx.materialInfos ? gx.materialInfos[0].materialIndex : 0, bx && bx.materialIndex === xx) bx.indexCount += gx.indices.length, bx.verticesCount += gx.positions.length / 3;
              else {
                const px = new wx;
                px.materialIndex = xx, px.indexStart = Zx, px.indexCount = gx.indices.length, px.verticesStart = Px, px.verticesCount = gx.positions.length / 3, Ux.push(px), bx = px
              }
              Zx += gx.indices.length, Px += gx.positions.length / 3
            }
            const fx = Fx.splice(0, 1)[0];
            kx = fx.vertexData, px = fx.transform, zx = Fx.map((xx => xx.vertexData)), gx = Fx, this.materialInfos = Ux
          }
          const sx = zx.reduce(((xx, px) => xx + (px.indices?.length ?? 0)), kx.indices?.length ?? 0);
          let ax = bx || zx.some((xx => xx.indices === kx.indices)) ? kx.indices?.slice() : kx.indices;
          if (sx > 0) {
            let Ux = ax?.length ?? 0;
            if (ax || (ax = new Array(sx)), ax.length !== sx) {
              if (Array.isArray(ax)) ax.length = sx;
              else {
                const xx = Zx || ax instanceof Uint32Array ? new Uint32Array(sx) : new Uint16Array(sx);
                xx.set(ax), ax = xx
              }
              px && px.determinant() < 0 && xx._FlipFaces(ax, 0, Ux)
            }
            let bx = kx.positions ? kx.positions.length / 3 : 0;
            for (const {
                vertexData: px,
                transform: Zx
              }
              of gx)
              if (px.indices) {
                for (let xx = 0; xx < px.indices.length; xx++) ax[Ux + xx] = px.indices[xx] + bx;
                Zx && Zx.determinant() < 0 && xx._FlipFaces(ax, Ux, px.indices.length), bx += px.positions.length / 3, Ux += px.indices.length, Px && (yield)
              }
          }
          return this.indices = ax, this.positions = xx._MergeElement(Ux.h.PositionKind, kx.positions, px, gx.map((xx => [xx.vertexData.positions, xx.transform]))), Px && (yield), kx.normals && (this.normals = xx._MergeElement(Ux.h.NormalKind, kx.normals, px, gx.map((xx => [xx.vertexData.normals, xx.transform]))), Px && (yield)), kx.tangents && (this.tangents = xx._MergeElement(Ux.h.TangentKind, kx.tangents, px, gx.map((xx => [xx.vertexData.tangents, xx.transform]))), Px && (yield)), kx.uvs && (this.uvs = xx._MergeElement(Ux.h.UVKind, kx.uvs, px, gx.map((xx => [xx.vertexData.uvs, xx.transform]))), Px && (yield)), kx.uvs2 && (this.uvs2 = xx._MergeElement(Ux.h.UV2Kind, kx.uvs2, px, gx.map((xx => [xx.vertexData.uvs2, xx.transform]))), Px && (yield)), kx.uvs3 && (this.uvs3 = xx._MergeElement(Ux.h.UV3Kind, kx.uvs3, px, gx.map((xx => [xx.vertexData.uvs3, xx.transform]))), Px && (yield)), kx.uvs4 && (this.uvs4 = xx._MergeElement(Ux.h.UV4Kind, kx.uvs4, px, gx.map((xx => [xx.vertexData.uvs4, xx.transform]))), Px && (yield)), kx.uvs5 && (this.uvs5 = xx._MergeElement(Ux.h.UV5Kind, kx.uvs5, px, gx.map((xx => [xx.vertexData.uvs5, xx.transform]))), Px && (yield)), kx.uvs6 && (this.uvs6 = xx._MergeElement(Ux.h.UV6Kind, kx.uvs6, px, gx.map((xx => [xx.vertexData.uvs6, xx.transform]))), Px && (yield)), kx.colors && (this.colors = xx._MergeElement(Ux.h.ColorKind, kx.colors, px, gx.map((xx => [xx.vertexData.colors, xx.transform]))), (void 0 !== kx.hasVertexAlpha || gx.some((xx => void 0 !== xx.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = kx.hasVertexAlpha || gx.some((xx => xx.vertexData.hasVertexAlpha))), Px && (yield)), kx.matricesIndices && (this.matricesIndices = xx._MergeElement(Ux.h.MatricesIndicesKind, kx.matricesIndices, px, gx.map((xx => [xx.vertexData.matricesIndices, xx.transform]))), Px && (yield)), kx.matricesWeights && (this.matricesWeights = xx._MergeElement(Ux.h.MatricesWeightsKind, kx.matricesWeights, px, gx.map((xx => [xx.vertexData.matricesWeights, xx.transform]))), Px && (yield)), kx.matricesIndicesExtra && (this.matricesIndicesExtra = xx._MergeElement(Ux.h.MatricesIndicesExtraKind, kx.matricesIndicesExtra, px, gx.map((xx => [xx.vertexData.matricesIndicesExtra, xx.transform]))), Px && (yield)), kx.matricesWeightsExtra && (this.matricesWeightsExtra = xx._MergeElement(Ux.h.MatricesWeightsExtraKind, kx.matricesWeightsExtra, px, gx.map((xx => [xx.vertexData.matricesWeightsExtra, xx.transform])))), this
        }
        static _MergeElement(px, gx, Zx, Px) {
          const bx = Px.filter((xx => null !== xx[0] && void 0 !== xx[0]));
          if (!gx && 0 == bx.length) return gx;
          if (!gx) return this._MergeElement(px, bx[0][0], bx[0][1], bx.slice(1));
          const Fx = bx.reduce(((xx, px) => xx + px[0].length), gx.length),
            fx = px === Ux.h.PositionKind ? xx._TransformVector3Coordinates : px === Ux.h.NormalKind ? xx._TransformVector3Normals : px === Ux.h.TangentKind ? xx._TransformVector4Normals : () => {};
          if (gx instanceof Float32Array) {
            const xx = new Float32Array(Fx);
            xx.set(gx), Zx && fx(xx, Zx, 0, gx.length);
            let px = gx.length;
            for (const [gx, Zx] of bx) xx.set(gx, px), Zx && fx(xx, Zx, px, gx.length), px += gx.length;
            return xx
          } {
            const xx = new Array(Fx);
            for (let Zx = 0; Zx < gx.length; Zx++) xx[Zx] = gx[Zx];
            Zx && fx(xx, Zx, 0, gx.length);
            let px = gx.length;
            for (const [gx, Zx] of bx) {
              for (let Zx = 0; Zx < gx.length; Zx++) xx[px + Zx] = gx[Zx];
              Zx && fx(xx, Zx, px, gx.length), px += gx.length
            }
            return xx
          }
        }
        _validate() {
          if (!this.positions) throw new sx.g("Positions are required", sx.f.MeshInvalidPositionsError);
          const xx = (xx, px) => {
              const gx = (0, Ux.g)(xx);
              if (px.length % gx !== 0) throw new Error("The " + xx + "s array count must be a multiple of " + gx);
              return px.length / gx
            },
            px = xx(Ux.h.PositionKind, this.positions),
            gx = (gx, Zx) => {
              const Px = xx(gx, Zx);
              if (Px !== px) throw new Error("The " + gx + "s element count (" + Px + ") does not match the positions count (" + px + ")")
            };
          this.normals && gx(Ux.h.NormalKind, this.normals), this.tangents && gx(Ux.h.TangentKind, this.tangents), this.uvs && gx(Ux.h.UVKind, this.uvs), this.uvs2 && gx(Ux.h.UV2Kind, this.uvs2), this.uvs3 && gx(Ux.h.UV3Kind, this.uvs3), this.uvs4 && gx(Ux.h.UV4Kind, this.uvs4), this.uvs5 && gx(Ux.h.UV5Kind, this.uvs5), this.uvs6 && gx(Ux.h.UV6Kind, this.uvs6), this.colors && gx(Ux.h.ColorKind, this.colors), this.matricesIndices && gx(Ux.h.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && gx(Ux.h.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && gx(Ux.h.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && gx(Ux.h.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const px = this.serialize();
          return xx.Parse(px)
        }
        serialize() {
          const xx = {};
          if (this.positions && (xx.positions = Array.from(this.positions)), this.normals && (xx.normals = Array.from(this.normals)), this.tangents && (xx.tangents = Array.from(this.tangents)), this.uvs && (xx.uvs = Array.from(this.uvs)), this.uvs2 && (xx.uvs2 = Array.from(this.uvs2)), this.uvs3 && (xx.uvs3 = Array.from(this.uvs3)), this.uvs4 && (xx.uvs4 = Array.from(this.uvs4)), this.uvs5 && (xx.uvs5 = Array.from(this.uvs5)), this.uvs6 && (xx.uvs6 = Array.from(this.uvs6)), this.colors && (xx.colors = Array.from(this.colors), xx.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (xx.matricesIndices = Array.from(this.matricesIndices), xx.matricesIndicesExpanded = !0), this.matricesWeights && (xx.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (xx.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), xx.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (xx.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), xx.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            xx.materialInfos = [];
            for (const px of this.materialInfos) {
              const gx = {
                indexStart: px.indexStart,
                indexCount: px.indexCount,
                materialIndex: px.materialIndex,
                verticesStart: px.verticesStart,
                verticesCount: px.verticesCount
              };
              xx.materialInfos.push(gx)
            }
          }
          return xx
        }
        static ExtractFromMesh(px, gx, Zx) {
          return xx._ExtractFrom(px, gx, Zx)
        }
        static ExtractFromGeometry(px, gx, Zx) {
          return xx._ExtractFrom(px, gx, Zx)
        }
        static _ExtractFrom(px, gx, Zx) {
          const Px = new xx;
          if (px.isVerticesDataPresent(Ux.h.PositionKind) && (Px.positions = px.getVerticesData(Ux.h.PositionKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.NormalKind) && (Px.normals = px.getVerticesData(Ux.h.NormalKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.TangentKind) && (Px.tangents = px.getVerticesData(Ux.h.TangentKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UVKind) && (Px.uvs = px.getVerticesData(Ux.h.UVKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UV2Kind) && (Px.uvs2 = px.getVerticesData(Ux.h.UV2Kind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UV3Kind) && (Px.uvs3 = px.getVerticesData(Ux.h.UV3Kind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UV4Kind) && (Px.uvs4 = px.getVerticesData(Ux.h.UV4Kind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UV5Kind) && (Px.uvs5 = px.getVerticesData(Ux.h.UV5Kind, gx, Zx)), px.isVerticesDataPresent(Ux.h.UV6Kind) && (Px.uvs6 = px.getVerticesData(Ux.h.UV6Kind, gx, Zx)), px.isVerticesDataPresent(Ux.h.ColorKind)) {
            const xx = px.geometry || px,
              bx = xx.getVertexBuffer(Ux.h.ColorKind),
              Fx = xx.getVerticesData(Ux.h.ColorKind, gx, Zx);
            if (3 === bx.getSize()) {
              const xx = new Float32Array(4 * Fx.length / 3);
              for (let px = 0, gx = 0; px < Fx.length; px += 3, gx += 4) xx[gx] = Fx[px], xx[gx + 1] = Fx[px + 1], xx[gx + 2] = Fx[px + 2], xx[gx + 3] = 1;
              Px.colors = xx
            } else {
              if (4 !== bx.getSize()) throw new Error(`Unexpected number of color components: ${bx.getSize()}`);
              Px.colors = Fx
            }
          }
          return px.isVerticesDataPresent(Ux.h.MatricesIndicesKind) && (Px.matricesIndices = px.getVerticesData(Ux.h.MatricesIndicesKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.MatricesWeightsKind) && (Px.matricesWeights = px.getVerticesData(Ux.h.MatricesWeightsKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.MatricesIndicesExtraKind) && (Px.matricesIndicesExtra = px.getVerticesData(Ux.h.MatricesIndicesExtraKind, gx, Zx)), px.isVerticesDataPresent(Ux.h.MatricesWeightsExtraKind) && (Px.matricesWeightsExtra = px.getVerticesData(Ux.h.MatricesWeightsExtraKind, gx, Zx)), Px.indices = px.qbx(gx, Zx), Px
        }
        static CreateRibbon(xx) {
          throw (0, bx.m)("ribbonBuilder")
        }
        static CreateBox(xx) {
          throw (0, bx.m)("boxBuilder")
        }
        static CreateTiledBox(xx) {
          throw (0, bx.m)("tiledBoxBuilder")
        }
        static CreateTiledPlane(xx) {
          throw (0, bx.m)("tiledPlaneBuilder")
        }
        static CreateSphere(xx) {
          throw (0, bx.m)("sphereBuilder")
        }
        static CreateCylinder(xx) {
          throw (0, bx.m)("cylinderBuilder")
        }
        static CreateTorus(xx) {
          throw (0, bx.m)("torusBuilder")
        }
        static CreateLineSystem(xx) {
          throw (0, bx.m)("linesBuilder")
        }
        static CreateDashedLines(xx) {
          throw (0, bx.m)("linesBuilder")
        }
        static CreateGround(xx) {
          throw (0, bx.m)("groundBuilder")
        }
        static CreateTiledGround(xx) {
          throw (0, bx.m)("groundBuilder")
        }
        static CreateGroundFromHeightMap(xx) {
          throw (0, bx.m)("groundBuilder")
        }
        static CreatePlane(xx) {
          throw (0, bx.m)("planeBuilder")
        }
        static CreateDisc(xx) {
          throw (0, bx.m)("discBuilder")
        }
        static CreatePolygon(xx, px, gx, Zx, Px, Ux, Fx) {
          throw (0, bx.m)("polygonBuilder")
        }
        static CreateIcoSphere(xx) {
          throw (0, bx.m)("icoSphereBuilder")
        }
        static CreatePolyhedron(xx) {
          throw (0, bx.m)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Px.o.Up();
          throw (0, bx.m)("capsuleBuilder")
        }
        static CreateTorusKnot(xx) {
          throw (0, bx.m)("torusKnotBuilder")
        }
        static ComputeNormals(xx, px, gx, Zx) {
          let Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx = !1,
            Tx = !1,
            Cx = !1,
            Hx = !1,
            Bx = 1,
            ex = 0,
            Xx = null;
          Zx && (Lx = !!Zx.facetNormals, Tx = !!Zx.facetPositions, Cx = !!Zx.facetPartitioning, Bx = !0 === Zx.useRightHandedSystem ? -1 : 1, ex = Zx.ratio || 0, Hx = !!Zx.depthSort, Xx = Zx.distanceTo, Hx && void 0 === Xx && (Xx = Px.o.Zero()));
          let yx = 0,
            Dx = 0,
            Jx = 0,
            Qx = 0;
          for (Cx && Zx && Zx.bbSize && (yx = Zx.subDiv.X * ex / Zx.bbSize.x, Dx = Zx.subDiv.Y * ex / Zx.bbSize.y, Jx = Zx.subDiv.Z * ex / Zx.bbSize.z, Qx = Zx.subDiv.max * Zx.subDiv.max, Zx.facetPartitioning.length = 0), Ux = 0; Ux < xx.length; Ux++) gx[Ux] = 0;
          const Kx = px.length / 3 | 0;
          for (Ux = 0; Ux < Kx; Ux++) {
            if (Ix = 3 * px[3 * Ux], cx = Ix + 1, vx = Ix + 2, dx = 3 * px[3 * Ux + 1], Yx = dx + 1, qx = dx + 2, hx = 3 * px[3 * Ux + 2], nx = hx + 1, ox = hx + 2, bx = xx[Ix] - xx[dx], Fx = xx[cx] - xx[Yx], fx = xx[vx] - xx[qx], zx = xx[hx] - xx[dx], kx = xx[nx] - xx[Yx], sx = xx[ox] - xx[qx], ax = Bx * (Fx * sx - fx * kx), wx = Bx * (fx * zx - bx * sx), Nx = Bx * (bx * kx - Fx * zx), lx = Math.sqrt(ax * ax + wx * wx + Nx * Nx), lx = 0 === lx ? 1 : lx, ax /= lx, wx /= lx, Nx /= lx, Lx && Zx && (Zx.facetNormals[Ux].x = ax, Zx.facetNormals[Ux].y = wx, Zx.facetNormals[Ux].z = Nx), Tx && Zx && (Zx.facetPositions[Ux].x = (xx[Ix] + xx[dx] + xx[hx]) / 3, Zx.facetPositions[Ux].y = (xx[cx] + xx[Yx] + xx[nx]) / 3, Zx.facetPositions[Ux].z = (xx[vx] + xx[qx] + xx[ox]) / 3), Cx && Zx) {
              const px = Math.floor((Zx.facetPositions[Ux].x - Zx.bInfo.minimum.x * ex) * yx),
                gx = Math.floor((Zx.facetPositions[Ux].y - Zx.bInfo.minimum.y * ex) * Dx),
                Px = Math.floor((Zx.facetPositions[Ux].z - Zx.bInfo.minimum.z * ex) * Jx),
                bx = Math.floor((xx[Ix] - Zx.bInfo.minimum.x * ex) * yx),
                Fx = Math.floor((xx[cx] - Zx.bInfo.minimum.y * ex) * Dx),
                fx = Math.floor((xx[vx] - Zx.bInfo.minimum.z * ex) * Jx),
                zx = Math.floor((xx[dx] - Zx.bInfo.minimum.x * ex) * yx),
                kx = Math.floor((xx[Yx] - Zx.bInfo.minimum.y * ex) * Dx),
                sx = Math.floor((xx[qx] - Zx.bInfo.minimum.z * ex) * Jx),
                ax = Math.floor((xx[hx] - Zx.bInfo.minimum.x * ex) * yx),
                wx = Math.floor((xx[nx] - Zx.bInfo.minimum.y * ex) * Dx),
                Nx = Math.floor((xx[ox] - Zx.bInfo.minimum.z * ex) * Jx),
                lx = bx + Zx.subDiv.max * Fx + Qx * fx,
                Lx = zx + Zx.subDiv.max * kx + Qx * sx,
                Tx = ax + Zx.subDiv.max * wx + Qx * Nx,
                Cx = px + Zx.subDiv.max * gx + Qx * Px;
              Zx.facetPartitioning[Cx] = Zx.facetPartitioning[Cx] ? Zx.facetPartitioning[Cx] : [], Zx.facetPartitioning[lx] = Zx.facetPartitioning[lx] ? Zx.facetPartitioning[lx] : [], Zx.facetPartitioning[Lx] = Zx.facetPartitioning[Lx] ? Zx.facetPartitioning[Lx] : [], Zx.facetPartitioning[Tx] = Zx.facetPartitioning[Tx] ? Zx.facetPartitioning[Tx] : [], Zx.facetPartitioning[lx].push(Ux), Lx != lx && Zx.facetPartitioning[Lx].push(Ux), Tx != Lx && Tx != lx && Zx.facetPartitioning[Tx].push(Ux), Cx != lx && Cx != Lx && Cx != Tx && Zx.facetPartitioning[Cx].push(Ux)
            }
            if (Hx && Zx && Zx.facetPositions) {
              const xx = Zx.depthSortedFacets[Ux];
              xx.ind = 3 * Ux, xx.sqDistance = Px.o.DistanceSquared(Zx.facetPositions[Ux], Xx)
            }
            gx[Ix] += ax, gx[cx] += wx, gx[vx] += Nx, gx[dx] += ax, gx[Yx] += wx, gx[qx] += Nx, gx[hx] += ax, gx[nx] += wx, gx[ox] += Nx
          }
          for (Ux = 0; Ux < gx.length / 3; Ux++) ax = gx[3 * Ux], wx = gx[3 * Ux + 1], Nx = gx[3 * Ux + 2], lx = Math.sqrt(ax * ax + wx * wx + Nx * Nx), lx = 0 === lx ? 1 : lx, ax /= lx, wx /= lx, Nx /= lx, gx[3 * Ux] = ax, gx[3 * Ux + 1] = wx, gx[3 * Ux + 2] = Nx
        }
        static _ComputeSides(px, gx, Zx, Ux, bx, Fx, fx) {
          const zx = Zx.length,
            kx = Ux.length;
          let sx, ax;
          switch (px = px || xx.DEFAULTSIDE) {
            case xx.FRONTSIDE:
              break;
            case xx.BACKSIDE:
              for (sx = 0; sx < zx; sx += 3) {
                const xx = Zx[sx];
                Zx[sx] = Zx[sx + 2], Zx[sx + 2] = xx
              }
              for (ax = 0; ax < kx; ax++) Ux[ax] = -Ux[ax];
              break;
            case xx.DOUBLESIDE: {
              const xx = gx.length,
                px = xx / 3;
              for (let Zx = 0; Zx < xx; Zx++) gx[xx + Zx] = gx[Zx];
              for (sx = 0; sx < zx; sx += 3) Zx[sx + zx] = Zx[sx + 2] + px, Zx[sx + 1 + zx] = Zx[sx + 1] + px, Zx[sx + 2 + zx] = Zx[sx] + px;
              for (ax = 0; ax < kx; ax++) Ux[kx + ax] = -Ux[ax];
              const wx = bx.length;
              let Nx;
              for (Nx = 0; Nx < wx; Nx++) bx[Nx + wx] = bx[Nx];
              for (Fx = Fx || new Px.s(0, 0, 1, 1), fx = fx || new Px.s(0, 0, 1, 1), Nx = 0, sx = 0; sx < wx / 2; sx++) bx[Nx] = Fx.x + (Fx.z - Fx.x) * bx[Nx], bx[Nx + 1] = Fx.y + (Fx.w - Fx.y) * bx[Nx + 1], bx[Nx + wx] = fx.x + (fx.z - fx.x) * bx[Nx + wx], bx[Nx + wx + 1] = fx.y + (fx.w - fx.y) * bx[Nx + wx + 1], Nx += 2;
              break
            }
          }
        }
        static Parse(px) {
          const gx = new xx,
            Zx = px.positions;
          Zx && gx.set(Zx, Ux.h.PositionKind);
          const Px = px.normals;
          Px && gx.set(Px, Ux.h.NormalKind);
          const bx = px.tangents;
          bx && gx.set(bx, Ux.h.TangentKind);
          const fx = px.uvs;
          fx && gx.set(fx, Ux.h.UVKind);
          const zx = px.uvs2;
          zx && gx.set(zx, Ux.h.UV2Kind);
          const kx = px.uvs3;
          kx && gx.set(kx, Ux.h.UV3Kind);
          const sx = px.uvs4;
          sx && gx.set(sx, Ux.h.UV4Kind);
          const ax = px.uvs5;
          ax && gx.set(ax, Ux.h.UV5Kind);
          const Nx = px.uvs6;
          Nx && gx.set(Nx, Ux.h.UV6Kind);
          const lx = px.colors;
          lx && (gx.set(Fx.c.CheckColors4(lx, Zx.length / 3), Ux.h.ColorKind), void 0 !== px.hasVertexAlpha && (gx.hasVertexAlpha = px.hasVertexAlpha));
          const Ix = px.matricesIndices;
          Ix && gx.set(Ix, Ux.h.MatricesIndicesKind);
          const cx = px.matricesWeights;
          cx && gx.set(cx, Ux.h.MatricesWeightsKind);
          const vx = px.indices;
          vx && (gx.indices = vx);
          const dx = px.materialInfos;
          if (dx) {
            gx.materialInfos = [];
            for (const xx of dx) {
              const px = new wx;
              px.indexCount = xx.indexCount, px.indexStart = xx.indexStart, px.verticesCount = xx.verticesCount, px.verticesStart = xx.verticesStart, px.materialIndex = xx.materialIndex, gx.materialInfos.push(px)
            }
          }
          return gx
        }
        static ImportVertexData(px, gx) {
          const Zx = xx.Parse(px);
          gx.setAllVerticesData(Zx, px.updatable)
        }
      }, (() => {
        const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [zx.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], gx = [zx.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Nx = [zx.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], lx = [zx.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Zx.h)(xx, null, px, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector3Coordinates" in xx,
            get: xx => xx._TransformVector3Coordinates
          },
          metadata: Px
        }, null, Ix), (0, Zx.h)(xx, null, gx, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector3Normals" in xx,
            get: xx => xx._TransformVector3Normals
          },
          metadata: Px
        }, null, Ix), (0, Zx.h)(xx, null, Nx, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: xx => "_TransformVector4Normals" in xx,
            get: xx => xx._TransformVector4Normals
          },
          metadata: Px
        }, null, Ix), (0, Zx.h)(xx, null, lx, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: xx => "_FlipFaces" in xx,
            get: xx => xx._FlipFaces
          },
          metadata: Px
        }, null, Ix), Px && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Px
        })
      })(), xx.FRONTSIDE = ((0, Zx.l)(xx, Ix), 0), xx.BACKSIDE = 1, xx.DOUBLESIDE = 2, xx.DEFAULTSIDE = 0, xx._UniqueIdGenerator = 0, xx
    })()
  },
  44574: (xx, px, gx) => {
    var Zx = gx(40666),
      Px = gx(42401),
      Ux = gx(44403),
      bx = gx(44508),
      Fx = gx(44259);
    const fx = "bakedVertexAnimationSettingsInstanced";

    function zx(xx) {
      const px = xx.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return px instanceof Float32Array || px instanceof Uint16Array
    }

    function kx(xx, px, gx, Zx) {
      gx.dgx(Number.POSITIVE_INFINITY), Zx.dgx(Number.NEGATIVE_INFINITY);
      for (let Px = 0; Px < 3 * px; Px += 3) {
        const px = xx[Px],
          Ux = xx[Px + 1],
          bx = xx[Px + 2];
        px < gx.x && (gx.x = px), Ux < gx.y && (gx.y = Ux), bx < gx.z && (gx.z = bx), px > Zx.x && (Zx.x = px), Ux > Zx.y && (Zx.y = Ux), bx > Zx.z && (Zx.z = bx)
      }
    }

    function sx(xx, px, gx) {
      gx && (xx.x -= xx.x * gx.x + gx.y, xx.y -= xx.y * gx.x + gx.y, xx.z -= xx.z * gx.x + gx.y, px.x += px.x * gx.x + gx.y, px.y += px.y * gx.x + gx.y, px.z += px.z * gx.x + gx.y)
    }

    function ax(xx, px, gx, Px, Ux) {
      const bx = Zx.i.rN[7],
        Fx = Zx.i.rN[8];
      for (let fx = 0; fx < 2; ++fx)
        for (let zx = 0; zx < 2; ++zx)
          for (let kx = 0; kx < 2; ++kx) bx.set(fx ? px.x : xx.x, zx ? px.y : xx.y, kx ? px.z : xx.z), Zx.o.TransformCoordinatesToRef(bx, gx, Fx), Px.minimizeInPlace(Fx), Ux.maximizeInPlace(Fx)
    }

    function wx(xx, px, gx, Px, Ux) {
      const bx = Zx.i.rN[7];
      for (let Fx = 0; Fx < 3 * px; Fx += 3) Zx.o.TransformCoordinatesFromFloatsToRef(xx[Fx], xx[Fx + 1], xx[Fx + 2], gx, bx), Px.minimizeInPlace(bx), Ux.maximizeInPlace(bx)
    }
    let Nx = !1;
    Nx || (Nx = !0, bx.b.prototype.thinInstanceAdd = function(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.pG().uN().getCaps().instancedArrays) return Px.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(xx) ? xx.length : 1);
      const gx = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(xx))
        for (let Zx = 0; Zx < xx.length; ++Zx) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx[Zx], Zx === xx.length - 1 && px);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, xx, px);
      return gx
    }, bx.b.prototype.thinInstanceAddSelf = function() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Zx.b.IdentityReadOnly, xx)
    }, bx.b.prototype.thinInstanceRegisterAttribute = function(xx, px) {
      xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), this.removeVerticesData(xx), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[xx] = px, this._userThinInstanceBuffersStorage.sizes[xx] = px * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[xx] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[xx]), this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Fx.h(this.uN(), this._userThinInstanceBuffersStorage.data[xx], xx, !0, !1, px, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx])
    }, bx.b.prototype.thinInstanceSetMatrixAt = function(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || xx >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Zx = this._thinInstanceDataStorage.matrixData;
      return px.copyToArray(Zx, 16 * xx), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[xx] = px), gx && (this.Kgx("matrix"), this.EN || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, bx.b.prototype.thinInstanceSetAttributeAt = function(xx, px, gx) {
      let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[xx] || px >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(xx, 0), this._userThinInstanceBuffersStorage.data[xx].set(gx, px * this._userThinInstanceBuffersStorage.strides[xx]), Zx && this.Kgx(xx), !0)
    }, Object.defineProperty(bx.b.prototype, "Tgx", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(xx) {
        const px = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        xx <= (px ? px.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = xx)
      },
      enumerable: !0,
      configurable: !0
    }), bx.b.prototype._thinInstanceCreateMatrixBuffer = function(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Zx = new Fx.c(this.uN(), px, !gx, 16, !1, !0);
      for (let Px = 0; Px < 4; Px++) this.setVerticesBuffer(Zx.createVertexBuffer(xx + Px, 4 * Px, 4));
      return Zx
    }, bx.b.prototype.Mgx = function(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (gx = gx || 16, "matrix" === xx) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = px ? px.length : 32 * gx, this._thinInstanceDataStorage.matrixData = px, this._thinInstanceDataStorage.worldMatrices = null, null !== px ? (this._thinInstanceDataStorage.instancesCount = px.length / gx, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", px, Zx), this.EN || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.EN || this.refreshBoundingInfo());
      else if ("previousMatrix" === xx) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = px, null !== px && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", px, Zx));
      else if ("splatIndex" === xx && px) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = px.length / gx, this._userThinInstanceBuffersStorage.data[xx] = px, this._userThinInstanceBuffersStorage.strides[xx] = gx, this._userThinInstanceBuffersStorage.sizes[xx] = px.length;
        const Zx = new Fx.c(this.uN(), px, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Zx;
        for (let px = 0; px < 4; px++) this.setVerticesBuffer(Zx.createVertexBuffer(xx + px, 4 * px, 4))
      } else xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), null === px ? this._userThinInstanceBuffersStorage?.data[xx] && (this.removeVerticesData(xx), delete this._userThinInstanceBuffersStorage.data[xx], delete this._userThinInstanceBuffersStorage.strides[xx], delete this._userThinInstanceBuffersStorage.sizes[xx], delete this._userThinInstanceBuffersStorage.vertexBuffers[xx]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[xx] = px, this._userThinInstanceBuffersStorage.strides[xx] = gx, this._userThinInstanceBuffersStorage.sizes[xx] = px.length, this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Fx.h(this.uN(), px, xx, !Zx, !1, gx, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
    }, bx.b.prototype.Kgx = function(xx) {
      "matrix" === xx ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === xx ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === xx ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[xx], 0, this._thinInstanceDataStorage.instancesCount) : (xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[xx] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[xx].isUpdatable() && this._thinInstanceRecreateBuffer(xx), this._userThinInstanceBuffersStorage.vertexBuffers[xx].updateDirectly(this._userThinInstanceBuffersStorage.data[xx], 0)))
    }, bx.b.prototype.thinInstancePartialBufferUpdate = function(xx, px, gx) {
      if ("matrix" === xx) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof px ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * gx * Float32Array.BYTES_PER_ELEMENT, 16 * px), 16 * gx) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(px, gx));
      else if (xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[xx]) {
        const Zx = this._userThinInstanceBuffersStorage.vertexBuffers[xx];
        if ("number" === typeof px) {
          const Zx = new Float32Array(this._userThinInstanceBuffersStorage.data[xx].buffer, this._userThinInstanceBuffersStorage.data[xx].byteOffset + gx * this._userThinInstanceBuffersStorage.strides[xx] * Float32Array.BYTES_PER_ELEMENT, px * this._userThinInstanceBuffersStorage.strides[xx]);
          this._userThinInstanceBuffersStorage.vertexBuffers[xx].updateDirectly(Zx, gx * this._userThinInstanceBuffersStorage.strides[xx])
        } else Zx.updateDirectly(px, gx)
      }
    }, bx.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const xx = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let px = 0; px < this._thinInstanceDataStorage.instancesCount; ++px) this._thinInstanceDataStorage.worldMatrices[px] = Zx.b.FromArray(xx, 16 * px)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, bx.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const bx = this._thinInstanceDataStorage.boundingVectors;
      if (xx || !this.rawBoundingInfo) {
        if (bx.length = 0, Px && function(xx, px, gx) {
            const Px = xx._userThinInstanceBuffersStorage,
              bx = Px?.data[fx],
              Nx = Px?.strides[fx];
            if (!bx || !Nx || Nx < 4 || !zx(xx)) return !1;
            const lx = xx._thinInstanceDataStorage.matrixData;
            if (!lx) return !1;
            const Ix = {},
              cx = Zx.i.Vector4[0],
              vx = Zx.i.rN[1],
              dx = Zx.i.rN[2],
              Yx = Zx.i.rN[3],
              qx = Zx.i.rN[4],
              hx = Zx.i.rN[5],
              nx = Zx.i.rN[6],
              ox = Zx.i.Matrix[2],
              Lx = xx.geometry ? xx.geometry.boundingBias : null,
              Tx = xx.getTotalVertices();
            vx.dgx(Number.POSITIVE_INFINITY), dx.dgx(Number.NEGATIVE_INFINITY), Yx.dgx(Number.POSITIVE_INFINITY), qx.dgx(Number.NEGATIVE_INFINITY);
            for (let Ux = 0; Ux < xx._thinInstanceDataStorage.instancesCount; ++Ux) {
              const px = Ux * Nx;
              cx.set(bx[px], bx[px + 1], bx[px + 2], bx[px + 3]);
              const Px = xx._getData({
                applyMorph: gx,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: cx,
                updatePositionsArray: !1,
                cache: Ix
              }, null, Fx.h.PositionKind);
              if (!Px) return !1;
              kx(Px, Tx, hx, nx), sx(hx, nx, Lx), vx.minimizeInPlace(hx), dx.maximizeInPlace(nx), Zx.b.FromArrayToRef(lx, 16 * Ux, ox), Lx ? ax(hx, nx, ox, Yx, qx) : wx(Px, Tx, ox, Yx, qx)
            }
            return !(!isFinite(vx.x) || !isFinite(Yx.x)) && (xx.Wm().reConstruct(Yx, qx), xx.rawBoundingInfo = new Ux.d(vx, dx), function(xx, px) {
              xx.length = 0;
              for (let gx = 0; gx < px.boundingBox.vectors.length; ++gx) xx.push(px.boundingBox.vectors[gx].clone())
            }(px, xx.rawBoundingInfo), xx._updateBoundingInfo(), !0)
          }(this, bx, gx)) return;
        Px && this.bakedVertexAnimationManager?.isEnabled && zx(this) ? this.refreshBoundingInfo({
          applySkeleton: px,
          applyMorph: gx,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(px, gx);
        const xx = this.Wm();
        this.rawBoundingInfo = new Ux.d(xx.minimum, xx.maximum)
      }
      const Nx = this.Wm(),
        lx = this._thinInstanceDataStorage.matrixData;
      if (0 === bx.length)
        for (let Zx = 0; Zx < Nx.boundingBox.vectors.length; ++Zx) bx.push(Nx.boundingBox.vectors[Zx].clone());
      Zx.i.rN[0].dgx(Number.POSITIVE_INFINITY), Zx.i.rN[1].dgx(Number.NEGATIVE_INFINITY);
      for (let Ux = 0; Ux < this._thinInstanceDataStorage.instancesCount; ++Ux) {
        Zx.b.FromArrayToRef(lx, 16 * Ux, Zx.i.Matrix[0]);
        for (let xx = 0; xx < bx.length; ++xx) Zx.o.TransformCoordinatesToRef(bx[xx], Zx.i.Matrix[0], Zx.i.rN[2]), Zx.i.rN[0].minimizeInPlace(Zx.i.rN[2]), Zx.i.rN[1].maximizeInPlace(Zx.i.rN[2])
      }
      Nx.reConstruct(Zx.i.rN[0], Zx.i.rN[1]), this._updateBoundingInfo()
    }, bx.b.prototype._thinInstanceRecreateBuffer = function(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === xx ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, px)) : "previousMatrix" === xx ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, px)) : (xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[xx]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Fx.h(this.uN(), this._userThinInstanceBuffersStorage.data[xx], xx, !px, !1, this._userThinInstanceBuffersStorage.strides[xx], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
    }, bx.b.prototype._thinInstanceUpdateBufferSize = function(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      xx === Fx.h.ColorKind && (xx = Fx.h.ColorInstanceKind);
      const gx = "matrix" === xx;
      if (!gx && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[xx])) return;
      const Zx = gx ? 16 : this._userThinInstanceBuffersStorage.strides[xx],
        Px = gx ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[xx];
      let Ux = gx ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[xx];
      const bx = (this._thinInstanceDataStorage.instancesCount + px) * Zx;
      let fx = Px;
      for (; fx < bx;) fx *= 2;
      if (!Ux || Px != fx) {
        if (Ux) {
          const xx = new Float32Array(fx);
          xx.set(Ux, 0), Ux = xx
        } else Ux = new Float32Array(fx);
        gx ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ux, !1), this._thinInstanceDataStorage.matrixData = Ux, this._thinInstanceDataStorage.matrixBufferSize = fx, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Ux, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[xx]?.dispose(), this._userThinInstanceBuffersStorage.data[xx] = Ux, this._userThinInstanceBuffersStorage.sizes[xx] = fx, this._userThinInstanceBuffersStorage.vertexBuffers[xx] = new Fx.h(this.uN(), Ux, xx, !0, !1, Zx, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[xx]))
      }
    }, bx.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, bx.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44550: (xx, px, gx) => {
    gx.d(px, {
      d: () => vx,
      h: () => lx
    });
    var Zx, Px, Ux, bx, Fx = gx(44117),
      fx = gx(44122),
      zx = gx(44143),
      kx = gx(40693),
      sx = gx(40666),
      ax = gx(44328),
      wx = gx(40711),
      Nx = gx(44002);
    let lx = (() => {
      var xx;
      let px, gx, Zx, Px, Ux, bx, wx, Nx, lx, Ix = ax.b,
        cx = [],
        vx = [],
        dx = [],
        Yx = [],
        qx = [],
        hx = [],
        nx = [],
        ox = [],
        Lx = [],
        Tx = [],
        Cx = [],
        Hx = [],
        Bx = [],
        ex = [],
        Xx = [],
        yx = [],
        Dx = [],
        Jx = [];
      return xx = class extends Ix {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(px) {
          this._billboardMode !== px && (this._billboardMode = px, this._cache.useBillboardPosition = 0 !== (this._billboardMode & xx.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(xx) {
          this._infiniteDistance !== xx && (this._infiniteDistance = xx)
        }
        constructor(px) {
          let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(px, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new sx.o(0, 0, 1), this._up = new sx.o(0, 1, 0), this._right = new sx.o(1, 0, 0), this._position = (0, Fx.l)(this, cx, sx.o.Zero()), this._rotation = ((0, Fx.l)(this, vx), (0, Fx.l)(this, dx, sx.o.Zero())), this._rotationQuaternion = ((0, Fx.l)(this, Yx), (0, Fx.l)(this, qx, null)), this._scaling = ((0, Fx.l)(this, hx), (0, Fx.l)(this, nx, sx.o.One())), this._transformToBoneReferal = ((0, Fx.l)(this, ox), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Fx.l)(this, Lx, xx.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Fx.l)(this, Tx), (0, Fx.l)(this, Cx, 1)), this._infiniteDistance = ((0, Fx.l)(this, Hx), (0, Fx.l)(this, Bx, !1)), this.ignoreNonUniformScaling = ((0, Fx.l)(this, ex), (0, Fx.l)(this, Xx, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Fx.l)(this, yx), (0, Fx.l)(this, Dx, !1)), this._poseMatrix = ((0, Fx.l)(this, Jx), null), this._localMatrix = sx.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = sx.o.Zero(), this._absoluteScaling = sx.o.Zero(), this._absoluteRotationQuaternion = sx.d.Identity(), this._pivotMatrix = sx.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new kx.d, this._nonUniformScaling = !1, gx && this.pG().addTransformNode(this)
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
        get os() {
          return this._scaling
        }
        set os(xx) {
          this._scaling = xx, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(xx) {
          this._rotationQuaternion = xx, xx && this._rotation.dgx(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return sx.o.TransformNormalFromFloatsToRef(0, 0, this.pG().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return sx.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return sx.o.TransformNormalFromFloatsToRef(this.pG().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(xx) {
          return this._poseMatrix ? (this._poseMatrix.iJ(xx), this) : (this._poseMatrix = xx.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = sx.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const px = this._cache;
          return this._billboardMode === px.billboardMode && this._billboardMode === xx.BILLBOARDMODE_NONE && (!px.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.iJ(xx), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = px, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = sx.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            px = arguments.length > 1 ? arguments[1] : void 0,
            gx = arguments.length > 2 ? arguments[2] : void 0;
          const Zx = this.clone("Clone of " + (this.name || this.id), xx || this.parent, !0);
          Zx && gx && gx(this, Zx);
          for (const Px of this.getChildTransformNodes(!0)) Px.instantiateHierarchy(Zx, px, gx);
          return Zx
        }
        YG() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return xx ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.dgx(0), this._rotationQuaternion = this._rotationQuaternion || sx.d.Identity(), xx.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = xx, this._absolutePosition.Egx(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get Rzx() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(xx) {
          if (!xx) return this;
          let px, gx, Zx;
          if (void 0 === xx.x) {
            if (arguments.length < 3) return this;
            px = arguments[0], gx = arguments[1], Zx = arguments[2]
          } else px = xx.x, gx = xx.y, Zx = xx.z;
          if (this.parent) {
            const xx = sx.i.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(xx), sx.o.TransformCoordinatesFromFloatsToRef(px, gx, Zx, xx, this.position)
          } else this.position.x = px, this.position.y = gx, this.position.z = Zx;
          return this._absolutePosition.iJ(xx), this
        }
        setPositionWithLocalVector(xx) {
          return this.computeWorldMatrix(), this.position = sx.o.TransformNormal(xx, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const xx = sx.i.Matrix[0];
          return this._localMatrix.invertToRef(xx), sx.o.TransformNormal(this.position, xx)
        }
        locallyTranslate(xx) {
          return this.computeWorldMatrix(!0), this.position = sx.o.TransformCoordinates(xx, this._localMatrix), this
        }
        lookAt(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const bx = xx._LookAtVectorCache,
            Fx = 0 === Ux ? this.position : this.getAbsolutePosition();
          if (px.subtractToRef(Fx, bx), this.setDirection(bx, gx, Zx, Px), 1 === Ux && this.parent)
            if (this.rotationQuaternion) {
              const xx = sx.i.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(xx);
              const px = sx.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(px), px.invert(), xx.multiplyToRef(px, xx), this.rotationQuaternion.fromRotationMatrix(xx)
            } else {
              const xx = sx.i.Quaternion[0];
              sx.d.FromEulerVectorToRef(this.rotation, xx);
              const px = sx.i.Matrix[0];
              xx.toRotationMatrix(px);
              const gx = sx.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(gx), gx.invert(), px.multiplyToRef(gx, px), xx.fromRotationMatrix(px), xx.toEulerAnglesToRef(this.rotation)
            } return this
        }
        jxx(xx) {
          const px = sx.o.Zero();
          return this.getDirectionToRef(xx, px), px
        }
        getDirectionToRef(xx, px) {
          return sx.o.TransformNormalToRef(xx, this.getWorldMatrix(), px), this
        }
        setDirection(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Px = -Math.atan2(xx.z, xx.x) + Math.PI / 2,
            Ux = Math.sqrt(xx.x * xx.x + xx.z * xx.z),
            bx = -Math.atan2(xx.y, Ux);
          return this.rotationQuaternion ? sx.d.RotationYawPitchRollToRef(Px + px, bx + gx, Zx, this.rotationQuaternion) : (this.rotation.x = bx + gx, this.rotation.y = Px + px, this.rotation.z = Zx), this
        }
        setPivotPoint(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.pG().getRenderId() && this.computeWorldMatrix(!0);
          const gx = this.getWorldMatrix();
          if (1 == px) {
            const px = sx.i.Matrix[0];
            gx.invertToRef(px), xx = sx.o.TransformCoordinates(xx, px)
          }
          return this.setPivotMatrix(sx.b.Translation(-xx.x, -xx.y, -xx.z), !0)
        }
        getPivotPoint() {
          const xx = sx.o.Zero();
          return this.getPivotPointToRef(xx), xx
        }
        getPivotPointToRef(xx) {
          return xx.x = -this._pivotMatrix.m[12], xx.y = -this._pivotMatrix.m[13], xx.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const xx = sx.o.Zero();
          return this.getAbsolutePivotPointToRef(xx), xx
        }
        getAbsolutePivotPointToRef(xx) {
          return this.getPivotPointToRef(xx), sx.o.TransformCoordinatesToRef(xx, this.getWorldMatrix(), xx), this
        }
        KPx(xx) {
          if (this._isDirty) return this;
          if (this._children)
            for (const px of this._children) px.KPx(xx);
          return super.KPx(xx)
        }
        setParent(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!px && !this.parent) return this;
          const Px = sx.i.Quaternion[0],
            Ux = sx.i.rN[0],
            bx = sx.i.rN[1],
            Fx = sx.i.Matrix[1];
          sx.b.IdentityToRef(Fx);
          const fx = sx.i.Matrix[0];
          this.computeWorldMatrix(!0);
          let zx = this.rotationQuaternion;
          return zx || (zx = xx._TmpRotation, sx.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, zx)), sx.b.ComposeToRef(this.os, zx, this.position, fx), this.parent && fx.multiplyToRef(this.parent.computeWorldMatrix(!0), fx), px && (px.computeWorldMatrix(!0).invertToRef(Fx), fx.multiplyToRef(Fx, fx)), fx.decompose(bx, Px, Ux, gx ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.iJ(Px) : Px.toEulerAnglesToRef(this.rotation), this.os.iJ(bx), this.position.iJ(Ux), this.parent = px, Zx && this.setPivotMatrix(sx.b.Identity()), this
        }
        addChild(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return xx.setParent(this, px), this
        }
        removeChild(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return xx.parent !== this || xx.setParent(null, px), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(xx) {
          return this._nonUniformScaling !== xx && (this._nonUniformScaling = xx, !0)
        }
        attachToBone(xx, px) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = px, this.parent = xx, xx.getSkeleton().prepare(!0), xx.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = xx ? this._currentParentWhenAttachingToBone : null, this) : (xx && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(px, gx, Zx) {
          let Px;
          if (px.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.dgx(0)), Zx && 0 !== Zx) {
            if (this.parent) {
              const xx = this.parent.getWorldMatrix(),
                Zx = sx.i.Matrix[0];
              xx.invertToRef(Zx), px = sx.o.TransformNormal(px, Zx), xx.determinant() < 0 && (gx *= -1)
            }
            Px = sx.d.RotationAxisToRef(px, gx, xx._RotationAxisCache), Px.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Px = sx.d.RotationAxisToRef(px, gx, xx._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Px, this.rotationQuaternion);
          return this
        }
        rotateAround(xx, px, gx) {
          px.normalize(), this.rotationQuaternion || (this.rotationQuaternion = sx.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.dgx(0));
          const Zx = sx.i.rN[0],
            Px = sx.i.rN[1],
            Ux = sx.i.rN[2],
            bx = sx.i.Quaternion[0],
            Fx = sx.i.Matrix[0],
            fx = sx.i.Matrix[1],
            zx = sx.i.Matrix[2],
            kx = sx.i.Matrix[3];
          return xx.subtractToRef(this.position, Zx), sx.b.TranslationToRef(Zx.x, Zx.y, Zx.z, Fx), sx.b.TranslationToRef(-Zx.x, -Zx.y, -Zx.z, fx), sx.b.RotationAxisToRef(px, gx, zx), fx.multiplyToRef(zx, kx), kx.multiplyToRef(Fx, kx), kx.decompose(Px, bx, Ux), this.position.addInPlace(Ux), bx.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(xx, px, gx) {
          const Zx = xx.scale(px);
          if (gx && 0 !== gx) this.setAbsolutePosition(this.getAbsolutePosition().add(Zx));
          else {
            const xx = this.getPositionExpressedInLocalSpace().add(Zx);
            this.setPositionWithLocalVector(xx)
          }
          return this
        }
        addRotation(xx, px, gx) {
          let Zx;
          this.rotationQuaternion ? Zx = this.rotationQuaternion : (Zx = sx.i.Quaternion[1], sx.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Zx));
          const Px = sx.i.Quaternion[0];
          return sx.d.RotationYawPitchRollToRef(px, xx, gx, Px), Zx.multiplyInPlace(Px), this.rotationQuaternion || Zx.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== xx.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Zx = this.pG().getRenderId();
          if (!this._isDirty && !px && (this._currentRenderId === Zx || this.isSynchronized())) return this._currentRenderId = Zx, this._worldMatrix;
          gx = gx || this.pG().activeCamera, this._updateCache();
          const Px = this._cache;
          Px.pivotMatrixUpdated = !1, Px.billboardMode = this.billboardMode, Px.infiniteDistance = this.infiniteDistance, Px.parent = this._parentNode, this._currentRenderId = Zx, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Ux = this._getEffectiveParent(),
            bx = xx._TmpScaling;
          let Fx, fx = this._position;
          if (this._infiniteDistance && !this.parent && gx) {
            const px = gx.getWorldMatrix().m;
            fx = xx._TmpTranslation, fx.Egx(this._position.x + px[12], this._position.y + px[13], this._position.z + px[14])
          }
          if (bx.Egx(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Fx = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(sx.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.Egx(0, 0, 0))
            }
          } else Fx = xx._TmpRotation, sx.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Fx);
          if (this._usePivotMatrix) {
            const xx = sx.i.Matrix[1];
            sx.b.ScalingToRef(bx.x, bx.y, bx.z, xx);
            const px = sx.i.Matrix[0];
            Fx.toRotationMatrix(px), this._pivotMatrix.multiplyToRef(xx, sx.i.Matrix[4]), sx.i.Matrix[4].multiplyToRef(px, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(fx.x, fx.y, fx.z)
          } else sx.b.ComposeToRef(bx, Fx, fx, this._localMatrix);
          if (Ux && Ux.getWorldMatrix) {
            if (px && Ux.computeWorldMatrix(px), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const xx = this.parent;
                xx.getSkeleton().prepare(), xx.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), sx.i.Matrix[7])
              } else sx.i.Matrix[7].iJ(Ux.getWorldMatrix());
              const px = sx.i.rN[5],
                gx = sx.i.rN[6],
                Zx = sx.i.Quaternion[0];
              sx.i.Matrix[7].decompose(gx, Zx, px), sx.b.ScalingToRef(gx.x, gx.y, gx.z, sx.i.Matrix[7]), sx.i.Matrix[7].setTranslation(px), xx.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Zx, px), this._localMatrix.setTranslation(px)), this._localMatrix.multiplyToRef(sx.i.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const xx = this.parent;
              xx.getSkeleton().prepare(), this._localMatrix.multiplyToRef(xx.getFinalMatrix(), sx.i.Matrix[6]), sx.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Ux.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.iJ(this._localMatrix);
          if (gx && this.billboardMode)
            if (Px.useBillboardPosition) {
              const px = sx.i.rN[0];
              this._worldMatrix.getTranslationToRef(px);
              const Zx = gx.globalPosition;
              this._worldMatrix.invertToRef(sx.i.Matrix[1]);
              const Px = sx.i.rN[1];
              sx.o.TransformCoordinatesToRef(Zx, sx.i.Matrix[1], Px), Px.normalize();
              const Ux = -Math.atan2(Px.z, Px.x) + Math.PI / 2,
                bx = Math.sqrt(Px.x * Px.x + Px.z * Px.z),
                Fx = -Math.atan2(Px.y, bx);
              if (sx.d.RotationYawPitchRollToRef(Ux, Fx, 0, sx.i.Quaternion[0]), (this.billboardMode & xx.BILLBOARDMODE_ALL) !== xx.BILLBOARDMODE_ALL) {
                const px = sx.i.rN[1];
                sx.i.Quaternion[0].toEulerAnglesToRef(px), (this.billboardMode & xx.BILLBOARDMODE_X) !== xx.BILLBOARDMODE_X && (px.x = 0), (this.billboardMode & xx.BILLBOARDMODE_Y) !== xx.BILLBOARDMODE_Y && (px.y = 0), (this.billboardMode & xx.BILLBOARDMODE_Z) !== xx.BILLBOARDMODE_Z && (px.z = 0), sx.b.RotationYawPitchRollToRef(px.y, px.x, px.z, sx.i.Matrix[0])
              } else sx.b.FromQuaternionToRef(sx.i.Quaternion[0], sx.i.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(sx.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(sx.i.rN[0])
            } else {
              const px = sx.i.rN[0];
              this._worldMatrix.getTranslationToRef(px), sx.i.Matrix[1].iJ(gx.getViewMatrix());
              const Zx = this.pG().useRightHandedSystem;
              if (Zx && sx.i.Matrix[1].multiplyToRef(xx._TmpRHRestore, sx.i.Matrix[1]), sx.i.Matrix[1].setTranslationFromFloats(0, 0, 0), sx.i.Matrix[1].invertToRef(sx.i.Matrix[0]), (this.billboardMode & xx.BILLBOARDMODE_ALL) !== xx.BILLBOARDMODE_ALL) {
                sx.i.Matrix[0].decompose(void 0, sx.i.Quaternion[0], void 0);
                const px = sx.i.rN[1];
                sx.i.Quaternion[0].toEulerAnglesToRef(px), (this.billboardMode & xx.BILLBOARDMODE_X) !== xx.BILLBOARDMODE_X && (px.x = 0), (this.billboardMode & xx.BILLBOARDMODE_Y) !== xx.BILLBOARDMODE_Y && (px.y = 0), (this.billboardMode & xx.BILLBOARDMODE_Z) !== xx.BILLBOARDMODE_Z && (px.z = 0), Zx && (px.y += Math.PI), sx.b.RotationYawPitchRollToRef(px.y, px.x, px.z, sx.i.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(sx.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(sx.i.rN[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Ux && Ux._nonUniformScaling ? this._updateNonUniformScalingState(Ux._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.Egx(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = sx.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), xx) {
            const xx = this.getChildren();
            for (let px = 0; px < xx.length; ++px) {
              const gx = xx[px];
              if (gx) {
                gx.computeWorldMatrix();
                const xx = sx.i.Matrix[0];
                gx._localMatrix.multiplyToRef(this._localMatrix, xx);
                const px = sx.i.Quaternion[0];
                xx.decompose(gx.os, px, gx.position), gx.rotationQuaternion ? gx.rotationQuaternion.iJ(px) : px.toEulerAnglesToRef(gx.rotation)
              }
            }
          }
          this.os.Egx(1, 1, 1), this.position.Egx(0, 0, 0), this.rotation.Egx(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = sx.d.Identity()), this._worldMatrix = sx.b.Identity()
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
          return xx || (xx = this.pG().activeCamera), sx.o.TransformCoordinates(this.getAbsolutePosition(), xx.getViewMatrix())
        }
        getDistanceToCamera() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return xx || (xx = this.pG().activeCamera), this.getAbsolutePosition().subtract(xx.globalPosition).length()
        }
        clone(px, gx, Zx) {
          const Px = zx.e.Clone((() => new xx(px, this.pG())), this);
          if (Px.name = px, Px.id = px, gx && (Px.parent = gx), !Zx) {
            const xx = this.getDescendants(!0);
            for (let gx = 0; gx < xx.length; gx++) {
              const Zx = xx[gx];
              Zx.clone && Zx.clone(px + "." + Zx.name, Px)
            }
          }
          return Px
        }
        serialize(xx) {
          const px = zx.e.Serialize(this, xx);
          return px.type = this.getClassName(), px.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(px), px.localMatrix = this.getPivotMatrix().dbx(), px.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (px.YG = !0), zx.e.AppendSerializedAnimations(this, px), px.hI = this.serializeAnimationRanges(), px
        }
        getChildTransformNodes(px, gx) {
          const Zx = [];
          return this._getDescendants(Zx, px, (px => (!gx || gx(px)) && px instanceof xx)), Zx
        }
        dispose(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.pG().stopAnimation(this), this.pG().removeTransformNode(this), this._parentContainer) {
            const xx = this._parentContainer.transformNodes.indexOf(this);
            xx > -1 && this._parentContainer.transformNodes.splice(xx, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), xx) {
            const xx = this.getChildTransformNodes(!0);
            for (const px of xx) px.parent = null, px.computeWorldMatrix(!0)
          }
          super.dispose(xx, px)
        }
        normalizeToUnitCube() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gx = arguments.length > 2 ? arguments[2] : void 0,
            Zx = null,
            Px = null;
          px && (this.rotationQuaternion ? (Px = this.rotationQuaternion.clone(), this.rotationQuaternion.Egx(0, 0, 0, 1)) : this.rotation && (Zx = this.rotation.clone(), this.rotation.Egx(0, 0, 0)));
          const Ux = this.getHierarchyBoundingVectors(xx, gx),
            bx = Ux.max.subtract(Ux.min),
            Fx = Math.max(bx.x, bx.y, bx.z);
          if (0 === Fx) return this;
          const fx = 1 / Fx;
          return this.os.scaleInPlace(fx), px && (this.rotationQuaternion && Px ? this.rotationQuaternion.iJ(Px) : this.rotation && Zx && this.rotation.iJ(Zx)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const zx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ix[Symbol.metadata] ?? null) : void 0;
        px = [(0, fx.H)("position")], gx = [(0, fx.H)("rotation")], Zx = [(0, fx.z)("rotationQuaternion")], Px = [(0, fx.H)("os")], Ux = [(0, fx.L)("billboardMode")], bx = [(0, fx.L)()], wx = [(0, fx.L)("infiniteDistance")], Nx = [(0, fx.L)()], lx = [(0, fx.L)()], (0, Fx.h)(null, null, px, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: xx => "_position" in xx,
            get: xx => xx._position,
            set: (xx, px) => {
              xx._position = px
            }
          },
          metadata: zx
        }, cx, vx), (0, Fx.h)(null, null, gx, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_rotation" in xx,
            get: xx => xx._rotation,
            set: (xx, px) => {
              xx._rotation = px
            }
          },
          metadata: zx
        }, dx, Yx), (0, Fx.h)(null, null, Zx, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: xx => "_rotationQuaternion" in xx,
            get: xx => xx._rotationQuaternion,
            set: (xx, px) => {
              xx._rotationQuaternion = px
            }
          },
          metadata: zx
        }, qx, hx), (0, Fx.h)(null, null, Px, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "_scaling" in xx,
            get: xx => xx._scaling,
            set: (xx, px) => {
              xx._scaling = px
            }
          },
          metadata: zx
        }, nx, ox), (0, Fx.h)(null, null, Ux, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_billboardMode" in xx,
            get: xx => xx._billboardMode,
            set: (xx, px) => {
              xx._billboardMode = px
            }
          },
          metadata: zx
        }, Lx, Tx), (0, Fx.h)(null, null, bx, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: xx => "scalingDeterminant" in xx,
            get: xx => xx.scalingDeterminant,
            set: (xx, px) => {
              xx.scalingDeterminant = px
            }
          },
          metadata: zx
        }, Cx, Hx), (0, Fx.h)(null, null, wx, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: xx => "_infiniteDistance" in xx,
            get: xx => xx._infiniteDistance,
            set: (xx, px) => {
              xx._infiniteDistance = px
            }
          },
          metadata: zx
        }, Bx, ex), (0, Fx.h)(null, null, Nx, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: xx => "ignoreNonUniformScaling" in xx,
            get: xx => xx.ignoreNonUniformScaling,
            set: (xx, px) => {
              xx.ignoreNonUniformScaling = px
            }
          },
          metadata: zx
        }, Xx, yx), (0, Fx.h)(null, null, lx, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: xx => "reIntegrateRotationIntoRotationQuaternion" in xx,
            get: xx => xx.reIntegrateRotationIntoRotationQuaternion,
            set: (xx, px) => {
              xx.reIntegrateRotationIntoRotationQuaternion = px
            }
          },
          metadata: zx
        }, Dx, Jx), zx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zx
        })
      })(), xx.BILLBOARDMODE_NONE = 0, xx.BILLBOARDMODE_X = 1, xx.BILLBOARDMODE_Y = 2, xx.BILLBOARDMODE_Z = 4, xx.BILLBOARDMODE_ALL = 7, xx.BILLBOARDMODE_USE_POSITION = 128, xx.BillboardUseParentOrientation = !1, xx._TmpRotation = sx.d.Zero(), xx._TmpScaling = sx.o.Zero(), xx._TmpTranslation = sx.o.Zero(), xx._TmpRHRestore = sx.b.Scaling(1, 1, -1), xx._LookAtVectorCache = new sx.o(0, 0, 0), xx._RotationAxisCache = new sx.d, xx
    })();

    function Ix(xx, px, gx) {
      const Zx = zx.e.Parse((() => new lx(xx.name, px)), xx, px, gx);
      if (xx.localMatrix ? Zx.setPreTransformMatrix(sx.b.FromArray(xx.localMatrix)) : xx.pivotMatrix && Zx.setPivotMatrix(sx.b.FromArray(xx.pivotMatrix)), Zx.pT(xx.isEnabled), Zx._waitingParsedUniqueId = xx.uniqueId, void 0 !== xx.parentId && (Zx._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Zx._waitingParentInstanceIndex = xx.parentInstanceIndex), xx.YG && (Zx._waitingFreezeWorldMatrix = xx.YG), xx.animations) {
        for (let px = 0; px < xx.animations.length; px++) {
          const gx = xx.animations[px],
            Px = (0, wx.e)("BABYLON.Animation");
          Px && Zx.animations.push(Px.Parse(gx))
        }
        ax.b.ParseAnimationRanges(Zx, xx, px)
      }
      return xx.autoAnimate && px.beginAnimation(Zx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), Zx
    }
    let cx = !1;

    function vx() {
      cx || (cx = !0, lx.Parse = Ix)
    }(Zx = lx.prototype).k_ ?? (Zx.k_ = (0, Nx.l)("TransformNode", "k_")), (Px = lx.prototype).applyImpulse ?? (Px.applyImpulse = (0, Nx.l)("TransformNode", "applyImpulse")), (Ux = lx.prototype).applyAngularImpulse ?? (Ux.applyAngularImpulse = (0, Nx.l)("TransformNode", "applyAngularImpulse")), (bx = lx.prototype).applyTorque ?? (bx.applyTorque = (0, Nx.l)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(lx.prototype, "physicsBody") || Object.defineProperty(lx.prototype, "physicsBody", (0, Nx.h)("TransformNode", "physicsBody"))
  },
  44513: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      try {
        const Zx = xx.next();
        Zx.done ? px(Zx) : Zx.value ? Zx.value.then((() => {
          Zx.value = void 0, px(Zx)
        }), gx) : px(Zx)
      } catch (Zx) {
        gx(Zx)
      }
    }

    function Px() {
      let xx, px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (gx, Px, Ux) => {
        const bx = performance.now();
        void 0 === xx || bx - xx > px ? (xx = bx, setTimeout((() => {
          Zx(gx, Px, Ux)
        }), 0)) : Zx(gx, Px, Ux)
      }
    }

    function Ux(xx, px, gx, Zx, Px) {
      const Ux = () => {
        let bx;
        const Fx = xx => {
          xx.done ? gx(xx.value) : void 0 === bx ? bx = !0 : Ux()
        };
        do {
          bx = void 0, Px && Px.aborted ? Zx(new Error("Aborted")) : px(xx, Fx, Zx), void 0 === bx && (bx = !1)
        } while (bx)
      };
      Ux()
    }

    function bx(xx, px) {
      let gx;
      return Ux(xx, Zx, (xx => gx = xx), (xx => {
        throw xx
      }), px), gx
    }
    async function Fx(xx, px, gx) {
      return await new Promise(((Zx, Px) => {
        Ux(xx, px, Zx, Px, gx)
      }))
    }

    function fx(xx, px) {
      return function() {
        return bx(xx(...arguments), px)
      }
    }
    gx.d(px, {
      d: () => Px,
      f: () => fx,
      i: () => Fx,
      j: () => bx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);