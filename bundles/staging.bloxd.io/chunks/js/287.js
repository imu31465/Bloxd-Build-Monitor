export const id = 287;
export const ids = [287];
export const modules = {
  42181: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX,
      e: () => TX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(42074),
      AX = CX(38580),
      oX = CX(38547),
      iX = CX(42184),
      LX = CX(40278),
      cX = CX(38593),
      dX = CX(41861),
      hX = CX(39618),
      PX = CX(39261),
      GX = CX(41937),
      NX = CX(41994);
    let eX = (() => {
      var XX;
      let RX, CX, cX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX = iX.e,
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        lX = [],
        YX = [],
        DX = [],
        IX = [],
        wX = [],
        HX = [],
        sX = [],
        OX = [],
        gX = [],
        EX = [],
        tX = [],
        rX = [],
        XR = [],
        RR = [],
        CR = [],
        fR = [],
        aR = [];
      return XX = class extends UX {
        get position() {
          return this._position
        }
        set position(XX) {
          this._position = XX
        }
        set upVector(XX) {
          this._upVector = XX
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let RX, CX;
          if (this.mode === XX.PERSPECTIVE_CAMERA) this.fovMode === XX.FOVMODE_VERTICAL_FIXED ? (CX = 2 * this.minZ * Math.tan(this.fov / 2), RX = this.gG().getAspectRatio(this) * CX) : (RX = 2 * this.minZ * Math.tan(this.fov / 2), CX = RX / this.gG().getAspectRatio(this));
          else {
            const XX = this.gG().getRenderWidth() / 2,
              fX = this.gG().getRenderHeight() / 2;
            RX = (this.orthoRight ?? XX) - (this.orthoLeft ?? -XX), CX = (this.orthoTop ?? fX) - (this.orthoBottom ?? -fX)
          }
          return RX * CX
        }
        set orthoLeft(XX) {
          this._orthoLeft = XX;
          for (const RX of this._rigCameras) RX.orthoLeft = XX
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(XX) {
          this._orthoRight = XX;
          for (const RX of this._rigCameras) RX.orthoRight = XX
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(XX) {
          this._orthoBottom = XX;
          for (const RX of this._rigCameras) RX.orthoBottom = XX
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(XX) {
          this._orthoTop = XX;
          for (const RX of this._rigCameras) RX.orthoTop = XX
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(RX / (2 * XX))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(XX) {
          this._baseInertia = XX
        }
        set mode(XX) {
          this._mode = XX;
          for (const RX of this._rigCameras) RX.mode = XX
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(RX, CX, aX) {
          let iX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, GX.b)(), super(RX, aX, !1), this.inputs = (0, fX.k)(this, FX), this._position = (0, fX.k)(this, xX, oX.r.Zero()), this._upVector = ((0, fX.k)(this, yX), (0, fX.k)(this, kX, oX.r.Up())), this.oblique = ((0, fX.k)(this, mX), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, fX.k)(this, vX, .8), this.projectionPlaneTilt = ((0, fX.k)(this, KX), (0, fX.k)(this, qX, 0)), this.minZ = ((0, fX.k)(this, lX), (0, fX.k)(this, YX, 1)), this.maxZ = ((0, fX.k)(this, DX), (0, fX.k)(this, IX, 1e4)), this._baseInertia = ((0, fX.k)(this, wX), .9), this._mode = XX.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new hX.d(0, 0, 1, 1), this.layerMask = (0, fX.k)(this, HX, 268435455), this.fovMode = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, XX.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, fX.k)(this, gX), (0, fX.k)(this, EX, XX.RIG_MODE_NONE)), this.interaxialDistance = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, void 0)), this.isStereoscopicSideBySide = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, void 0)), this.ignoreCameraMaxZ = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, !1)), this.customRenderTargets = ((0, fX.k)(this, aR), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new AX.d, this.onProjectionMatrixChangedObservable = new AX.d, this.onAfterCheckInputsObservable = new AX.d, this.onRestoreStateObservable = new AX.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new oX.b, this._postProcesses = new Array, this._activeMeshes = new nX.h(256), this._globalPosition = oX.r.Zero(), this._computedViewMatrix = oX.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = oX.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = oX.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.Bx().defaultCameraLayerMask, this.Bx().addCamera(this), iX && !this.Bx().activeCamera && (this.Bx().activeCamera = this), this.position = CX, this.renderPassId = this.Bx().gG().createRenderPassId(`Camera ${RX}`)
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
          return "ib"
        }
        toString(XX) {
          let RX = "Name: " + this.name;
          if (RX += ", type: " + this.getClassName(), this.animations)
            for (let CX = 0; CX < this.animations.length; CX++) RX += ", animation[0]: " + this.animations[CX].toString(XX);
          return RX
        }
        applyVerticalCorrection() {
          const XX = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -XX.x : XX.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(XX) {
          return -1 !== this._activeMeshes.indexOf(XX)
        }
        isReady() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (XX)
            for (const RX of this._postProcesses)
              if (RX && !RX.isReady()) return !1;
          return super.isReady(XX)
        }
        _initCache() {
          super._initCache(), this._cache.position = new oX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new oX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(XX) {
          XX || super._updateCache(), this._cache.position.YV(this.position), this._cache.upVector.YV(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const RX = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let CX = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === RX;
          if (!CX) return !1;
          const fX = this.gG();
          return this.mode === XX.PERSPECTIVE_CAMERA ? CX = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === fX.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (CX = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === fX.getRenderWidth() && this._cache.renderHeight === fX.getRenderHeight(), this.oblique && (CX = CX && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), CX
        }
        attachControl(XX, RX) {}
        detachControl(XX) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== XX.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let XX = 0; XX < this._postProcesses.length; XX++)
            if (null !== this._postProcesses[XX]) return this._postProcesses[XX];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const XX = this._getFirstPostProcess();
          XX && XX.markTextureDirty();
          for (let RX = 0, CX = this._rigCameras.length; RX < CX; RX++) {
            const XX = this._rigCameras[RX],
              CX = XX._rigPostProcess;
            if (CX) {
              "pass" === CX.getEffectName() && (XX.isIntermediate = 0 === this._postProcesses.length), XX._postProcesses = this._postProcesses.slice(0).concat(CX), CX.markTextureDirty()
            } else XX._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !XX.isReusable() && this._postProcesses.indexOf(XX) > -1 ? (LX.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == RX || RX < 0 ? this._postProcesses.push(XX) : null === this._postProcesses[RX] ? this._postProcesses[RX] = XX : this._postProcesses.splice(RX, 0, XX), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.XCX(), this._postProcesses.indexOf(XX))
        }
        detachPostProcess(XX) {
          const RX = this._postProcesses.indexOf(XX); - 1 !== RX && (this._postProcesses[RX] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.XCX(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return oX.b.Identity()
        }
        getViewMatrix(XX) {
          return !XX && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Bx().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(XX) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== XX && (this._projectionMatrix = XX)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(RX) {
          if (this._doNotComputeProjectionMatrix || !RX && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const CX = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = CX, this._refreshFrustumPlanes = !0;
          const fX = this.gG(),
            aX = this.Bx(),
            nX = fX.bfX;
          if (this.mode === XX.PERSPECTIVE_CAMERA) {
            let RX;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = fX.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), RX = aX.useRightHandedSystem ? oX.b.PerspectiveFovRHToRef : oX.b.PerspectiveFovLHToRef, RX(this.fov, fX.getAspectRatio(this), nX ? CX : this.minZ, nX ? this.minZ : CX, this._projectionMatrix, this.fovMode === XX.FOVMODE_VERTICAL_FIXED, fX.isNDCHalfZRange, this.projectionPlaneTilt, nX)
          } else {
            const XX = fX.getRenderWidth() / 2,
              RX = fX.getRenderHeight() / 2;
            aX.useRightHandedSystem ? this.oblique ? oX.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -XX, this.orthoRight ?? XX, this.orthoBottom ?? -RX, this.orthoTop ?? RX, nX ? CX : this.minZ, nX ? this.minZ : CX, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, fX.isNDCHalfZRange) : oX.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -XX, this.orthoRight ?? XX, this.orthoBottom ?? -RX, this.orthoTop ?? RX, nX ? CX : this.minZ, nX ? this.minZ : CX, this._projectionMatrix, fX.isNDCHalfZRange) : this.oblique ? oX.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -XX, this.orthoRight ?? XX, this.orthoBottom ?? -RX, this.orthoTop ?? RX, nX ? CX : this.minZ, nX ? this.minZ : CX, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, fX.isNDCHalfZRange) : oX.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -XX, this.orthoRight ?? XX, this.orthoBottom ?? -RX, this.orthoTop ?? RX, nX ? CX : this.minZ, nX ? this.minZ : CX, this._projectionMatrix, fX.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = fX.getRenderWidth(), this._cache.renderHeight = fX.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(XX) {
          return (this.radius || (this.target ? oX.r.Distance(this.position, this.target) : this.position.length())) + XX
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? PX.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = PX.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), RX && this.rigCameras.length > 0) {
            let RX = !1;
            for (const CX of this.rigCameras) CX._updateFrustumPlanes(), RX = RX || XX.isInFrustum(CX._frustumPlanes);
            return RX
          }
          return XX.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(XX) {
          return this._updateFrustumPlanes(), XX.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, dX.j)("Ray")
        }
        getForwardRayToRef(XX) {
          throw (0, dX.j)("Ray")
        }
        dispose(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Bx().stopAnimation(this), this.Bx().removeCamera(this); this._rigCameras.length > 0;) {
            const XX = this._rigCameras.pop();
            XX && XX.dispose()
          }
          if (this._parentContainer) {
            const XX = this._parentContainer.cameras.indexOf(this);
            XX > -1 && this._parentContainer.cameras.splice(XX, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== XX.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let XX = this._postProcesses.length;
            for (; --XX >= 0;) {
              const RX = this._postProcesses[XX];
              RX && RX.dispose(this)
            }
          }
          let fX = this.customRenderTargets.length;
          for (; --fX >= 0;) this.customRenderTargets[fX].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Bx().gG().releaseRenderPassId(this.renderPassId), super.dispose(RX, CX)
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
        setCameraRigMode(RX, CX) {
          if (this.cameraRigMode !== RX) {
            for (; this._rigCameras.length > 0;) {
              const XX = this._rigCameras.pop();
              XX && XX.dispose()
            }
            if (this.cameraRigMode = RX, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = CX.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== XX.RIG_MODE_NONE) {
              const XX = this.createRigCamera(this.name + "_L", 0);
              XX && (XX._isLeftCamera = !0);
              const RX = this.createRigCamera(this.name + "_R", 1);
              RX && (RX._isRightCamera = !0), XX && RX && (this._rigCameras.push(XX), this._rigCameras.push(RX))
            }
            this._setRigMode(CX), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(XX) {}
        _getVRProjectionMatrix() {
          return oX.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.gG().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(XX, RX) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[XX] = RX, "interaxialDistance" === XX && (this._cameraRigParams.stereoHalfAngle = RX / .0637 * (Math.PI / 180))
        }
        createRigCamera(XX, RX) {
          return null
        }
        _updateRigCameras() {
          for (let XX = 0; XX < this._rigCameras.length; XX++) this._rigCameras[XX].minZ = this.minZ, this._rigCameras[XX].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[XX].fov = this.fov, this._rigCameras[XX].upVector.YV(this.upVector);
          this.cameraRigMode === XX.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const XX = NX.d.Serialize(this);
          return XX.uniqueId = this.uniqueId, XX.type = this.getClassName(), this.parent && this.parent._serializeAsParent(XX), this.inputs && this.inputs.serialize(XX), NX.d.AppendSerializedAnimations(this, XX), XX.Je = this.serializeAnimationRanges(), XX.isEnabled = this.isEnabled(), XX
        }
        clone(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fX = NX.d.Clone(XX.GetConstructorFromName(this.getClassName(), RX, this.Bx(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return fX.name = RX, fX.parent = CX, this.onClonedObservable.notifyObservers(fX), fX
        }
        sH(XX) {
          const RX = oX.r.Zero();
          return this.getDirectionToRef(XX, RX), RX
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(XX, RX) {
          oX.r.TransformNormalToRef(XX, this.getWorldMatrix(), RX)
        }
        static GetConstructorFromName(RX, CX, fX) {
          let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            nX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const AX = iX.e.Construct(RX, CX, fX, {
            interaxial_distance: aX,
            isStereoscopicSideBySide: nX
          });
          return AX || (() => XX._CreateDefaultParsedCamera(CX, fX))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let XX = this.Bx().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (XX *= -1), XX
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(UX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, aX.G)("position")], CX = [(0, aX.G)("upVector")], cX = [(0, aX.H)()], eX = [(0, aX.H)()], bX = [(0, aX.H)()], QX = [(0, aX.H)()], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)()], zX = [(0, aX.H)()], WX = [(0, aX.H)()], ZX = [(0, aX.H)()], JX = [(0, aX.H)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], MX = [(0, aX.H)()], (0, fX.j)(XX, null, cX, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: XX => "orthoLeft" in XX,
            get: XX => XX.orthoLeft
          },
          metadata: nX
        }, null, FX), (0, fX.j)(XX, null, eX, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: XX => "orthoRight" in XX,
            get: XX => XX.orthoRight
          },
          metadata: nX
        }, null, FX), (0, fX.j)(XX, null, bX, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: XX => "orthoBottom" in XX,
            get: XX => XX.orthoBottom
          },
          metadata: nX
        }, null, FX), (0, fX.j)(XX, null, QX, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: XX => "orthoTop" in XX,
            get: XX => XX.orthoTop
          },
          metadata: nX
        }, null, FX), (0, fX.j)(XX, null, zX, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: XX => "inertia" in XX,
            get: XX => XX.inertia
          },
          metadata: nX
        }, null, FX), (0, fX.j)(XX, null, WX, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: XX => "mode" in XX,
            get: XX => XX.mode
          },
          metadata: nX
        }, null, FX), (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: XX => "_position" in XX,
            get: XX => XX._position,
            set: (XX, RX) => {
              XX._position = RX
            }
          },
          metadata: nX
        }, xX, yX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: XX => "_upVector" in XX,
            get: XX => XX._upVector,
            set: (XX, RX) => {
              XX._upVector = RX
            }
          },
          metadata: nX
        }, kX, mX), (0, fX.j)(null, null, TX, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: XX => "fov" in XX,
            get: XX => XX.fov,
            set: (XX, RX) => {
              XX.fov = RX
            }
          },
          metadata: nX
        }, vX, KX), (0, fX.j)(null, null, uX, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: XX => "projectionPlaneTilt" in XX,
            get: XX => XX.projectionPlaneTilt,
            set: (XX, RX) => {
              XX.projectionPlaneTilt = RX
            }
          },
          metadata: nX
        }, qX, lX), (0, fX.j)(null, null, jX, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: XX => "minZ" in XX,
            get: XX => XX.minZ,
            set: (XX, RX) => {
              XX.minZ = RX
            }
          },
          metadata: nX
        }, YX, DX), (0, fX.j)(null, null, SX, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: XX => "maxZ" in XX,
            get: XX => XX.maxZ,
            set: (XX, RX) => {
              XX.maxZ = RX
            }
          },
          metadata: nX
        }, IX, wX), (0, fX.j)(null, null, ZX, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: XX => "layerMask" in XX,
            get: XX => XX.layerMask,
            set: (XX, RX) => {
              XX.layerMask = RX
            }
          },
          metadata: nX
        }, HX, sX), (0, fX.j)(null, null, JX, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "fovMode" in XX,
            get: XX => XX.fovMode,
            set: (XX, RX) => {
              XX.fovMode = RX
            }
          },
          metadata: nX
        }, OX, gX), (0, fX.j)(null, null, pX, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "cameraRigMode" in XX,
            get: XX => XX.cameraRigMode,
            set: (XX, RX) => {
              XX.cameraRigMode = RX
            }
          },
          metadata: nX
        }, EX, tX), (0, fX.j)(null, null, BX, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: XX => "interaxialDistance" in XX,
            get: XX => XX.interaxialDistance,
            set: (XX, RX) => {
              XX.interaxialDistance = RX
            }
          },
          metadata: nX
        }, rX, XR), (0, fX.j)(null, null, VX, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: XX => "isStereoscopicSideBySide" in XX,
            get: XX => XX.isStereoscopicSideBySide,
            set: (XX, RX) => {
              XX.isStereoscopicSideBySide = RX
            }
          },
          metadata: nX
        }, RR, CR), (0, fX.j)(null, null, MX, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: XX => "ignoreCameraMaxZ" in XX,
            get: XX => XX.ignoreCameraMaxZ,
            set: (XX, RX) => {
              XX.ignoreCameraMaxZ = RX
            }
          },
          metadata: nX
        }, fR, aR), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX._CreateDefaultParsedCamera = (XX, RX) => {
        throw (0, dX.j)("UniversalCamera")
      }, XX.PERSPECTIVE_CAMERA = 0, XX.ORTHOGRAPHIC_CAMERA = 1, XX.FOVMODE_VERTICAL_FIXED = 0, XX.FOVMODE_HORIZONTAL_FIXED = 1, XX.RIG_MODE_NONE = 0, XX.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, XX.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, XX.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, XX.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, XX.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, XX.RIG_MODE_VR = 20, XX.RIG_MODE_CUSTOM = 22, XX.ForceAttachControlToAlwaysPreventDefault = !1, XX
    })();

    function bX(XX, RX) {
      const CX = XX.type,
        fX = eX.GetConstructorFromName(CX, XX.name, RX, XX.interaxial_distance, XX.isStereoscopicSideBySide),
        aX = NX.d.Parse(fX, XX, RX);
      if (void 0 !== XX.parentId && (aX._waitingParentId = XX.parentId), void 0 !== XX.parentInstanceIndex && (aX._waitingParentInstanceIndex = XX.parentInstanceIndex), aX.inputs && (aX.inputs.parse(XX), aX._setupInputs()), XX.upVector && (aX.upVector = oX.r.FromArray(XX.upVector)), aX.setPosition && (aX.position.LXX(0, 0, 0), aX.setPosition(oX.r.FromArray(XX.position))), XX.target && aX.setTarget && aX.setTarget(oX.r.FromArray(XX.target)), XX.cameraRigMode) {
        const RX = XX.interaxial_distance ? {
          interaxialDistance: XX.interaxial_distance
        } : {};
        aX.setCameraRigMode(XX.cameraRigMode, RX)
      }
      if (XX.animations) {
        for (let RX = 0; RX < XX.animations.length; RX++) {
          const CX = XX.animations[RX],
            fX = (0, cX.e)("BABYLON.Animation");
          fX && aX.animations.push(fX.Parse(CX))
        }
        iX.e.ParseAnimationRanges(aX, XX, RX)
      }
      return XX.autoAnimate && RX.beginAnimation(aX, XX.autoAnimateFrom, XX.autoAnimateTo, XX.autoAnimateLoop, XX.autoAnimateSpeed || 1), void 0 !== XX.isEnabled && aX.OW(XX.isEnabled), aX
    }
    let QX = !1;

    function TX() {
      QX || (QX = !0, eX.Parse = bX)
    }
  },
  42196: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX) {
        this._cameraPosition = RX, this._behavior = CX, this.activeInput = !1, this.speed = 1, this.rD = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new fX.r, this.rotationAccumulatedPixels = new fX.r, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = fX.r.Zero(), this.rotationDeltaCurrentFrame = fX.r.Zero(), this._zoomVelocity = 0, this._panVelocity = new fX.r, this.referenceFrameRate = 60, this._rotationVelocity = new fX.r, this._prevFrameTimeMs = 0, this._scene = XX
      }
      computeCurrentFrameDeltas() {
        const XX = this._scene.gG().getDeltaTime(),
          RX = this._getEffectiveDeltaMs(XX);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.v_(0), this.rotationDeltaCurrentFrame.v_(0), this.zoomDeltaCurrentFrame = 0, void(XX > 0 && (this._prevFrameTimeMs = XX));
        this.panDeltaCurrentFrame.v_(0), this.rotationDeltaCurrentFrame.v_(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.LXX(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * RX, this.panDeltaCurrentFrame), this._rotationVelocity.LXX(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.LXX(this._rotationVelocity.x * this.speed * this.rotationXSpeed * RX, this._rotationVelocity.y * this.speed * this.rotationYSpeed * RX, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.rD * this._zoomSpeedMultiplier) * RX, XX > 0 && (this._prevFrameTimeMs = XX), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.v_(0), this.rotationAccumulatedPixels.v_(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.v_(0), this.rotationAccumulatedPixels.v_(0)
      }
      resetPanVelocity() {
        this._panVelocity.v_(0), this.panAccumulatedPixels.v_(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(XX) {
        const RX = this._scene.gG().getDeltaTime(),
          CX = this._getEffectiveDeltaMs(RX),
          fX = 1e3 / this.referenceFrameRate;
        return Math.pow(XX, CX / fX)
      }
      getFrameIndependentInputScale(XX) {
        const RX = 1 - XX;
        if (RX <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(XX)) / RX
      }
      _getEffectiveDeltaMs(XX) {
        return XX > 0 ? XX : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(XX, RX, CX) {
        let fX = XX;
        const aX = this._scene.gG().getDeltaTime(),
          nX = this._getEffectiveDeltaMs(aX);
        if (0 === nX) return fX;
        const AX = this.getFrameIndependentDecay(CX);
        if (fX *= AX, 0 !== RX || this.activeInput) {
          const XX = 1 - CX;
          fX += RX / nX * (XX > 0 ? (1 - AX) / XX : 1)
        } else Math.abs(fX) < 1e-6 && (fX = 0);
        return fX
      }
    }
  },
  42204: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor(XX, RX) {
        this.inputMap = [], this.handlers = XX, this._createDefaultEntries = RX, this.resetInputMap()
      }
      resolveInteraction(XX, RX) {
        for (const CX of this.inputMap)
          if (CX.source === XX && this._entryMatches(CX, RX)) return CX;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(XX, RX, CX) {
        const fX = this.inputMap;
        for (let aX = 0; aX < fX.length; aX++) {
          const nX = fX[aX];
          if (nX.source === XX && nX.interaction === RX && this._entryConditionsMatch(nX, CX)) return nX
        }
      }
      getEntries(XX, RX, CX) {
        const fX = [],
          aX = this.inputMap;
        for (let nX = 0; nX < aX.length; nX++) {
          const AX = aX[nX];
          AX.source === XX && AX.interaction === RX && this._entryConditionsMatch(AX, CX) && fX.push(AX)
        }
        return fX
      }
      addEntry(XX) {
        const RX = this._entrySpecificity(XX);
        let CX = this.inputMap.length;
        for (let fX = 0; fX < this.inputMap.length; fX++)
          if (this._entrySpecificity(this.inputMap[fX]) < RX) {
            CX = fX;
            break
          } this.inputMap.splice(CX, 0, XX)
      }
      setInteraction(XX, RX, CX) {
        const fX = this.resolveInteraction(XX, RX);
        return fX && this._entryCoversAllConditionsOf(fX, RX) ? (fX.interaction = CX, !0) : (this.addEntry({
          source: XX,
          ...RX ?? {},
          interaction: CX
        }), !0)
      }
      _entryCoversAllConditionsOf(XX, RX) {
        if (!RX) return !0;
        const CX = XX;
        for (const fX of Object.keys(RX)) {
          const XX = RX[fX];
          if (void 0 !== XX)
            if ("modifiers" === fX) {
              const RX = CX.modifiers ?? {};
              for (const CX of Object.keys(XX))
                if (void 0 !== XX[CX] && void 0 === RX[CX]) return !1
            } else if (void 0 === CX[fX]) return !1
        }
        return !0
      }
      setInteractions(XX, RX, CX) {
        let fX = 0;
        const aX = this.inputMap;
        for (let nX = 0; nX < aX.length; nX++) {
          const AX = aX[nX];
          AX.source === XX && this._entryMatches(AX, RX) && (AX.interaction = CX, fX++)
        }
        return fX
      }
      _entryMatches(XX, RX) {
        switch (XX.source) {
          case "pointer":
            return (void 0 === XX.button || XX.button === RX?.button) && this._matchModifiers(XX.modifiers, RX?.modifiers);
          case "wheel":
            return this._matchModifiers(XX.modifiers, RX?.modifiers);
          case "touch":
            return void 0 === XX.touchCount || XX.touchCount === RX?.touchCount;
          case "keyboard":
            return (void 0 === XX.key || (Array.isArray(XX.key) ? -1 !== XX.key.indexOf(RX?.key ?? -1) : XX.key === RX?.key)) && this._matchModifiers(XX.modifiers, RX?.modifiers)
        }
      }
      _entryConditionsMatch(XX, RX) {
        if (!RX) return !0;
        switch (XX.source) {
          case "pointer":
            return (!("button" in RX) || XX.button === RX.button) && (!("modifiers" in RX) || this._entryModifiersMatch(XX.modifiers, RX.modifiers));
          case "wheel":
            return !("modifiers" in RX) || this._entryModifiersMatch(XX.modifiers, RX.modifiers);
          case "touch":
            return !("touchCount" in RX) || XX.touchCount === RX.touchCount;
          case "keyboard":
            if ("key" in RX) {
              if (void 0 === XX.key) return void 0 === RX.key;
              if (void 0 === RX.key || (Array.isArray(XX.key) ? -1 === XX.key.indexOf(RX.key) : XX.key !== RX.key)) return !1
            }
            return !("modifiers" in RX) || this._entryModifiersMatch(XX.modifiers, RX.modifiers)
        }
      }
      _entrySpecificity(XX) {
        let RX = 0;
        return "button" in XX && void 0 !== XX.button && RX++, "key" in XX && void 0 !== XX.key && RX++, "touchCount" in XX && void 0 !== XX.touchCount && RX++, "modifiers" in XX && XX.modifiers && RX++, RX
      }
      _matchModifiers(XX, RX) {
        return !XX || (void 0 === XX.ctrl || XX.ctrl === (RX?.ctrl ?? !1)) && ((void 0 === XX.shift || XX.shift === (RX?.shift ?? !1)) && (void 0 === XX.alt || XX.alt === (RX?.alt ?? !1)))
      }
      _entryModifiersMatch(XX, RX) {
        if (!RX) return !XX;
        return void 0 !== RX.ctrl || void 0 !== RX.shift || void 0 !== RX.alt ? (void 0 === RX.ctrl || XX?.ctrl === RX.ctrl) && ((void 0 === RX.shift || XX?.shift === RX.shift) && (void 0 === RX.alt || XX?.alt === RX.alt)) : !XX || void 0 === XX.ctrl && void 0 === XX.shift && void 0 === XX.alt
      }
    }
  },
  42176: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => bX,
      e: () => NX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(42181),
      AX = CX(38547),
      oX = CX(38552),
      iX = CX(42190),
      LX = CX(42184),
      cX = CX(42196),
      dX = CX(42204);
    class hX extends cX.e {
      constructor(XX, RX, CX) {
        super(XX, RX, CX), this.input = new dX.c({
          translate: (XX, RX, CX) => {
            this.panAccumulatedPixels.x += XX, this.panAccumulatedPixels.y += RX, this.panAccumulatedPixels.z += CX
          },
          rotate: (XX, RX) => {
            this.rotationAccumulatedPixels.x += XX, this.rotationAccumulatedPixels.y += RX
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
    const PX = AX.b.Zero(),
      GX = AX.f.Identity();
    let NX = (() => {
        var XX;
        let RX, CX, LX, cX, dX = nX.c,
          NX = [],
          eX = [],
          bX = [],
          QX = [],
          TX = [],
          uX = [],
          jX = [],
          SX = [];
        return XX = class extends dX {
          get inertia() {
            return this._targetInertia
          }
          set inertia(XX) {
            this._targetInertia = XX, this.movement && (this.movement.panInertia = XX, this.movement.rotationInertia = XX)
          }
          constructor(XX, RX, CX) {
            super(XX, RX, CX, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new AX.r(0, 0, 0), this.cameraRotation = new AX.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, fX.k)(this, NX, !1), this.rotation = ((0, fX.k)(this, eX), (0, fX.k)(this, bX, void 0)), this.rotationQuaternion = (0, fX.k)(this, QX), this.speed = (0, fX.k)(this, TX, 2), this.noRotationConstraint = ((0, fX.k)(this, uX), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = oX.b, this._rotationEpsilon = oX.b, this.lockedTarget = (0, fX.k)(this, jX, null), this._currentTarget = ((0, fX.k)(this, SX), AX.r.Zero()), this._initialFocalDistance = 1, this._viewMatrix = AX.b.Zero(), this._cameraTransformMatrix = AX.b.Zero(), this._cameraRotationMatrix = AX.b.Zero(), this._transformedReferencePoint = AX.r.Zero(), this._deferredPositionUpdate = new AX.r, this._deferredRotationQuaternionUpdate = new AX.f, this._deferredRotationUpdate = new AX.r, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = AX.r.Forward(this.Bx().useRightHandedSystem), this.rotation = new AX.r(0, this.Bx().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new hX(this.Bx(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(XX) {
            this.getWorldMatrix();
            const RX = AX.m.tG[0],
              CX = AX.m.tG[1];
            return CX.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(CX, RX), RX.scaleInPlace(XX), this.globalPosition.add(RX)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const XX = this.lockedTarget;
              XX.computeWorldMatrix().getTranslationToRef(XX.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.LXX(0, 0, 0), this.cameraRotation.LXX(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new AX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new AX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new AX.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(XX) {
            XX || super._updateCache();
            const RX = this._getLockedTargetPosition();
            RX ? this._cache.lockedTarget ? this._cache.lockedTarget.YV(RX) : this._cache.lockedTarget = RX.clone() : this._cache.lockedTarget = null, this._cache.rotation.YV(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.YV(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const XX = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(XX) : !XX) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const XX = this.gG();
            return this.speed * Math.sqrt(XX.getDeltaTime() / (100 * XX.getFps()))
          }
          setTarget(XX) {
            this.upVector.normalize(), this._initialFocalDistance = XX.subtract(this.position).length(), this.position.z === XX.z && (this.position.z += oX.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.Bx().useRightHandedSystem ? AX.b.LookAtRHToRef(this.position, XX, AX.r.UpReadOnly, PX) : AX.b.LookAtLHToRef(this.position, XX, AX.r.UpReadOnly, PX), PX.invert();
            const RX = this.rotationQuaternion || GX;
            AX.f.FromRotationMatrixToRef(PX, RX), RX.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(XX) {
            this.setTarget(XX)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(AX.m.Matrix[0]), AX.r.TransformNormalToRef(this.cameraDirection, AX.m.Matrix[0], AX.m.tG[0]), this._deferredPositionUpdate.addInPlace(AX.m.tG[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.YV(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.YV(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const XX = this.movement,
              RX = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            XX.panAccumulatedPixels.addInPlace(this.cameraDirection), XX.rotationAccumulatedPixels.x += this.cameraRotation.x, XX.rotationAccumulatedPixels.y += this.cameraRotation.y, XX.computeCurrentFrameDeltas(), this.cameraDirection.YV(XX.panDeltaCurrentFrame), this.cameraRotation.set(XX.rotationDeltaCurrentFrame.x, XX.rotationDeltaCurrentFrame.y);
            const CX = this.speed * this._panningEpsilon;
            !RX && Math.abs(this.cameraDirection.x) < CX && Math.abs(this.cameraDirection.y) < CX && Math.abs(this.cameraDirection.z) < CX && (this.cameraDirection.v_(0), XX.resetPanVelocity());
            const fX = this.invertRotation ? -this.inverseRotationSpeed : 1,
              aX = this._decideIfNeedsToMove(),
              nX = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.YV(this.rotation), this._deferredPositionUpdate.YV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.YV(this.rotationQuaternion), aX && this._updatePosition(), nX) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * fX, this._deferredRotationUpdate.y += this.cameraRotation.y * fX, !this.noRotationConstraint) {
                const XX = 1.570796;
                this._deferredRotationUpdate.x > XX && (this._deferredRotationUpdate.x = XX), this._deferredRotationUpdate.x < -XX && (this._deferredRotationUpdate.x = -XX)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.YV(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (AX.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.YV(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.v_(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : AX.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return AX.r.TransformNormalToRef(AX.r.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), AX.r.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? iX.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (AX.f.FromEulerVectorToRef(this.rotation, GX), iX.c.Y.rotateByQuaternionToRef(GX, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(XX, RX, CX) {
            if (this.Bx().useRightHandedSystem ? AX.b.LookAtRHToRef(XX, RX, CX, this._viewMatrix) : AX.b.LookAtLHToRef(XX, RX, CX, this._viewMatrix), this.parent) {
              const XX = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(XX, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(RX, CX) {
            if (this.cameraRigMode !== nX.c.RIG_MODE_NONE) {
              const CX = new XX(RX, this.position.clone(), this.Bx());
              return CX.isRigCamera = !0, CX.rigParent = this, this.cameraRigMode === nX.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new AX.f), CX._cameraRigParams = {}, CX.rotationQuaternion = new AX.f), CX.mode = this.mode, CX.orthoLeft = this.orthoLeft, CX.orthoRight = this.orthoRight, CX.orthoTop = this.orthoTop, CX.orthoBottom = this.orthoBottom, CX
            }
            return null
          }
          _updateRigCameras() {
            const XX = this._rigCameras[0],
              RX = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case nX.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case nX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case nX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case nX.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case nX.c.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const CX = this.cameraRigMode === nX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  fX = this.cameraRigMode === nX.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * CX, XX), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * fX, RX);
                break
              }
              case nX.c.RIG_MODE_VR:
                XX.rotationQuaternion && RX.rotationQuaternion && this.rotationQuaternion ? (XX.rotationQuaternion.YV(this.rotationQuaternion), RX.rotationQuaternion.YV(this.rotationQuaternion)) : (XX.rotation.YV(this.rotation), RX.rotation.YV(this.rotation)), XX.position.YV(this.position), RX.position.YV(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(RX, CX) {
            this.getTarget().subtractToRef(this.position, XX._TargetFocalPoint), XX._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const fX = XX._TargetFocalPoint.addInPlace(this.position);
            AX.b.TranslationToRef(-fX.x, -fX.y, -fX.z, XX._TargetTransformMatrix), XX._TargetTransformMatrix.multiplyToRef(AX.b.RotationAxis(CX.upVector, RX), XX._RigCamTransformMatrix), AX.b.TranslationToRef(fX.x, fX.y, fX.z, XX._TargetTransformMatrix), XX._RigCamTransformMatrix.multiplyToRef(XX._TargetTransformMatrix, XX._RigCamTransformMatrix), AX.r.TransformCoordinatesToRef(this.position, XX._RigCamTransformMatrix, CX.position), CX.setTarget(fX)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(dX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.G)()], LX = [(0, aX.H)()], cX = [(0, aX.v)("lockedTargetId")], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: XX => "updateUpVectorFromRotation" in XX,
              get: XX => XX.updateUpVectorFromRotation,
              set: (XX, RX) => {
                XX.updateUpVectorFromRotation = RX
              }
            },
            metadata: nX
          }, NX, eX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: XX => "rotation" in XX,
              get: XX => XX.rotation,
              set: (XX, RX) => {
                XX.rotation = RX
              }
            },
            metadata: nX
          }, bX, QX), (0, fX.j)(null, null, LX, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: XX => "speed" in XX,
              get: XX => XX.speed,
              set: (XX, RX) => {
                XX.speed = RX
              }
            },
            metadata: nX
          }, TX, uX), (0, fX.j)(null, null, cX, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: XX => "lockedTarget" in XX,
              get: XX => XX.lockedTarget,
              set: (XX, RX) => {
                XX.lockedTarget = RX
              }
            },
            metadata: nX
          }, jX, SX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX._RigCamTransformMatrix = new AX.b, XX._TargetTransformMatrix = new AX.b, XX._TargetFocalPoint = new AX.r, XX
      })(),
      eX = !1;

    function bX() {
      eX || (eX = !0, LX.e.AddNodeConstructor("TargetCamera", ((XX, RX) => () => new NX(XX, AX.r.Zero(), RX))))
    }
  },
  41932: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(41880);
    let aX = !1;

    function nX() {
      aX || (aX = !0, fX.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, fX.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, fX.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, fX.e.prototype.getAspectRatio = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = XX.viewport;
        return this.getRenderWidth(RX) * CX.width / (this.getRenderHeight(RX) * CX.height)
      }, fX.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, fX.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42008: (XX, RX, CX) => {
    var fX = CX(41880),
      aX = CX(42016);
    let nX = !1;
    nX || (nX = !0, (0, aX.u)(), fX.e.prototype._loadFileAsync = async function(XX, RX, CX) {
      return await new Promise(((fX, aX) => {
        this._loadFile(XX, (XX => {
          fX(XX)
        }), void 0, RX, CX, ((XX, RX) => {
          aX(RX)
        }))
      }))
    })
  },
  42002: (XX, RX, CX) => {
    (0, CX(41937).b)()
  },
  41937: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(41880);
    let aX = !1;

    function nX() {
      aX || (aX = !0, fX.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, fX.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, fX.e.prototype.createRenderPassId = function(XX) {
        const RX = ++fX.e._RenderPassIdCounter;
        return this._renderPassNames[RX] = XX ?? "NONAME", RX
      }, fX.e.prototype.releaseRenderPassId = function(XX) {
        this._renderPassNames[XX] = void 0;
        for (let RX = 0; RX < this.scenes.length; ++RX) {
          const CX = this.scenes[RX];
          for (let RX = 0; RX < CX.meshes.length; ++RX) {
            const fX = CX.meshes[RX];
            if (fX._releaseRenderPassId(XX), fX.yJ)
              for (let RX = 0; RX < fX.yJ.length; ++RX) {
                fX.yJ[RX]._removeDrawWrapper(XX)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(XX)
      })
    }
  },
  42050: (XX, RX, CX) => {
    var fX = CX(42054),
      aX = CX(41880);
    let nX = !1;
    nX || (nX = !0, aX.e.GetCompatibleTextureLoader = fX.b)
  },
  41939: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(41818);
    let aX = !1;

    function nX() {
      aX || (aX = !0, fX.ThinEngine.prototype.setAlphaMode = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[CX] === XX) {
          if (!RX) {
            const RX = 0 === XX;
            this.depthCullingState.depthMask !== RX && (this.depthCullingState.depthMask = RX)
          }
          return
        }
        const fX = 0 === XX;
        this._alphaState.setAlphaBlend(!fX, CX), this._alphaState.setAlphaMode(XX, CX), RX || (this.depthCullingState.depthMask = fX), this._alphaMode[CX] = XX
      })
    }
  },
  41949: (XX, RX, CX) => {
    var fX = CX(41806),
      aX = CX(40278),
      nX = CX(41818),
      AX = CX(41953),
      oX = CX(41922);
    class iX extends AX.c {
      setDepthStencilTexture(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(XX, RX), !XX) return;
        const CX = this._engine,
          fX = this._context,
          aX = XX._hardwareTexture;
        if (aX && XX._autoMSAAManagement && this._MSAAFramebuffer) {
          const RX = CX._currentFramebuffer;
          CX._bindUnboundFramebuffer(this._MSAAFramebuffer), fX.framebufferRenderbuffer(fX.FRAMEBUFFER, (0, oX.c)(XX.format) ? fX.DEPTH_STENCIL_ATTACHMENT : fX.DEPTH_ATTACHMENT, fX.RENDERBUFFER, aX.getMSAARenderBuffer()), CX._bindUnboundFramebuffer(RX)
        }
      }
      constructor(XX, RX, CX, fX, aX) {
        super(XX, RX, CX, fX), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = aX
      }
      _cloneRenderTargetWrapper() {
        let XX;
        return this._colorTextureArray && this._depthStencilTextureArray ? (XX = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), XX.texture.isReady = !0) : XX = super._cloneRenderTargetWrapper(), XX
      }
      _swapRenderTargetWrapper(XX) {
        super._swapRenderTargetWrapper(XX), XX._framebuffer = this._framebuffer, XX._depthStencilBuffer = this._depthStencilBuffer, XX._MSAAFramebuffer = this._MSAAFramebuffer, XX._colorTextureArray = this._colorTextureArray, XX._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const XX = this._engine,
            RX = XX._currentFramebuffer,
            CX = this._context;
          XX._bindUnboundFramebuffer(this._framebuffer), CX.framebufferRenderbuffer(CX.FRAMEBUFFER, CX.DEPTH_STENCIL_ATTACHMENT, CX.RENDERBUFFER, null), CX.framebufferRenderbuffer(CX.FRAMEBUFFER, CX.DEPTH_ATTACHMENT, CX.RENDERBUFFER, null), CX.framebufferRenderbuffer(CX.FRAMEBUFFER, CX.STENCIL_ATTACHMENT, CX.RENDERBUFFER, null), XX._bindUnboundFramebuffer(RX), CX.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(XX, RX, CX, fX, aX, nX)
      }
      shareDepth(XX) {
        super.shareDepth(XX);
        const RX = this._context,
          CX = this._depthStencilBuffer,
          fX = XX._MSAAFramebuffer || XX._framebuffer,
          aX = this._engine;
        XX._depthStencilBuffer && XX._depthStencilBuffer !== CX && RX.deleteRenderbuffer(XX._depthStencilBuffer), XX._depthStencilBuffer = CX;
        const nX = XX._generateStencilBuffer ? RX.DEPTH_STENCIL_ATTACHMENT : RX.DEPTH_ATTACHMENT;
        aX._bindUnboundFramebuffer(fX), RX.framebufferRenderbuffer(RX.FRAMEBUFFER, nX, RX.RENDERBUFFER, CX), aX._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aX = XX._hardwareTexture;
        if (!aX) return;
        const nX = this._framebuffer,
          AX = this._engine,
          oX = AX._currentFramebuffer;
        let iX;
        if (AX._bindUnboundFramebuffer(nX), AX.zN > 1) {
          const nX = this._context;
          iX = nX["COLOR_ATTACHMENT" + RX], XX.is2DArray || XX.is3D ? (CX = CX ?? this.layerIndices?.[RX] ?? 0, nX.framebufferTextureLayer(nX.FRAMEBUFFER, iX, aX.underlyingResource, fX, CX)) : XX.isCube ? (CX = CX ?? this.faceIndices?.[RX] ?? 0, nX.framebufferTexture2D(nX.FRAMEBUFFER, iX, nX.TEXTURE_CUBE_MAP_POSITIVE_X + CX, aX.underlyingResource, fX)) : nX.framebufferTexture2D(nX.FRAMEBUFFER, iX, nX.TEXTURE_2D, aX.underlyingResource, fX)
        } else {
          const XX = this._context;
          iX = XX["COLOR_ATTACHMENT" + RX + "_WEBGL"];
          const nX = void 0 !== CX ? XX.TEXTURE_CUBE_MAP_POSITIVE_X + CX : XX.TEXTURE_2D;
          XX.framebufferTexture2D(XX.FRAMEBUFFER, iX, nX, aX.underlyingResource, fX)
        }
        if (XX._autoMSAAManagement && this._MSAAFramebuffer) {
          const XX = this._context;
          AX._bindUnboundFramebuffer(this._MSAAFramebuffer), XX.framebufferRenderbuffer(XX.FRAMEBUFFER, iX, XX.RENDERBUFFER, aX.getMSAARenderBuffer())
        }
        AX._bindUnboundFramebuffer(oX)
      }
      setTexture(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(XX, RX, CX), this._bindTextureRenderTarget(XX, RX)
      }
      setLayerAndFaceIndices(XX, RX) {
        if (super.setLayerAndFaceIndices(XX, RX), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const CX = this._attachments?.length ?? this.textures.length;
        for (let fX = 0; fX < CX; fX++) {
          const XX = this.textures[fX];
          XX && (XX.is2DArray || XX.is3D ? this._bindTextureRenderTarget(XX, fX, this.layerIndices[fX]) : XX.isCube ? this._bindTextureRenderTarget(XX, fX, this.faceIndices[fX]) : this._bindTextureRenderTarget(XX, fX))
        }
      }
      setLayerAndFaceIndex() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(XX, RX, CX), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const fX = this.textures[XX];
        fX.is2DArray || fX.is3D ? this._bindTextureRenderTarget(this.textures[XX], XX, this.layerIndices[XX]) : fX.isCube && this._bindTextureRenderTarget(this.textures[XX], XX, this.faceIndices[XX])
      }
      resolveMSAATextures() {
        const XX = this._engine,
          RX = XX._currentFramebuffer;
        XX._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), XX._bindUnboundFramebuffer(RX)
      }
      dispose() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const RX = this._context;
        XX || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (RX.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (RX.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (RX.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(XX)
      }
    }
    let LX = !1;
    LX || (LX = !0, nX.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(XX, RX, CX) {
      const fX = new iX(XX, RX, CX, this, this._gl);
      return this._renderTargetWrapperCache.push(fX), fX
    }, nX.ThinEngine.prototype.createRenderTargetTexture = function(XX, RX) {
      const CX = this._createHardwareRenderTargetWrapper(!1, !1, XX);
      let fX, aX, nX = !0,
        AX = !1,
        oX = !1,
        iX = 1;
      void 0 !== RX && "object" === typeof RX && (nX = RX.generateDepthBuffer ?? !0, AX = !!RX.generateStencilBuffer, oX = !!RX.noColorAttachment, fX = RX.colorAttachment, iX = RX.samples ?? 1, aX = RX.label);
      const LX = fX || (oX ? null : this._createInternalTexture(XX, RX, !0, 5)),
        cX = XX.width || XX,
        dX = XX.height || XX,
        hX = this._currentFramebuffer,
        PX = this._gl,
        GX = PX.createFramebuffer();
      if (this._bindUnboundFramebuffer(GX), CX._depthStencilBuffer = this._setupFramebufferDepthAttachments(AX, nX, cX, dX), !LX || LX.is2DArray || LX.is3D || PX.framebufferTexture2D(PX.FRAMEBUFFER, PX.COLOR_ATTACHMENT0, PX.TEXTURE_2D, LX._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(hX), CX.label = aX ?? "RenderTargetWrapper", CX._framebuffer = GX, CX._generateDepthBuffer = nX, CX._generateStencilBuffer = AX, CX.setTextures(LX), fX) {
        if (CX._samples = fX.samples, fX.samples > 1) {
          const XX = fX._hardwareTexture.getMSAARenderBuffer(0);
          CX._MSAAFramebuffer = PX.createFramebuffer(), this._bindUnboundFramebuffer(CX._MSAAFramebuffer), PX.framebufferRenderbuffer(PX.FRAMEBUFFER, PX.COLOR_ATTACHMENT0, PX.RENDERBUFFER, XX), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(CX, iX);
      return CX
    }, nX.ThinEngine.prototype._createDepthStencilTexture = function(XX, RX, CX) {
      const nX = this._gl,
        AX = XX.layers || 0,
        iX = XX.depth || 0;
      let LX = nX.TEXTURE_2D;
      0 !== AX ? LX = nX.TEXTURE_2D_ARRAY : 0 !== iX && (LX = nX.TEXTURE_3D);
      const cX = new fX.b(this, 12);
      if (cX.label = RX.label, !this._caps.depthTextureExtension) return aX.e.Error("Depth texture is not supported by your browser or hardware."), cX;
      const dX = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...RX
      };
      if (this._bindTextureDirectly(LX, cX, !0), this._setupDepthStencilTexture(cX, XX, 0 !== dX.comparisonFunction && dX.bilinearFiltering, dX.comparisonFunction, dX.samples), void 0 !== dX.depthTextureFormat) {
        if (15 !== dX.depthTextureFormat && 16 !== dX.depthTextureFormat && 17 !== dX.depthTextureFormat && 13 !== dX.depthTextureFormat && 14 !== dX.depthTextureFormat && 18 !== dX.depthTextureFormat) return aX.e.Error(`Depth texture ${dX.depthTextureFormat} format is not supported.`), cX;
        cX.format = dX.depthTextureFormat
      } else cX.format = dX.generateStencil ? 13 : 16;
      const hX = (0, oX.c)(cX.format),
        PX = this._getWebGLTextureTypeFromDepthTextureFormat(cX.format),
        GX = hX ? nX.DEPTH_STENCIL : nX.DEPTH_COMPONENT,
        NX = this._getInternalFormatFromDepthTextureFormat(cX.format, !0, hX);
      return cX.is2DArray ? nX.texImage3D(LX, 0, NX, cX.width, cX.height, AX, 0, GX, PX, null) : cX.is3D ? nX.texImage3D(LX, 0, NX, cX.width, cX.height, iX, 0, GX, PX, null) : nX.texImage2D(LX, 0, NX, cX.width, cX.height, 0, GX, PX, null), this._bindTextureDirectly(LX, null), this._internalTexturesCache.push(cX), CX._depthStencilBuffer && (nX.deleteRenderbuffer(CX._depthStencilBuffer), CX._depthStencilBuffer = null), this._bindUnboundFramebuffer(CX._MSAAFramebuffer ?? CX._framebuffer), CX._generateStencilBuffer = hX, CX._depthStencilTextureWithStencil = hX, CX._depthStencilBuffer = this._setupFramebufferDepthAttachments(CX._generateStencilBuffer, CX._generateDepthBuffer, CX.width, CX.height, CX.samples, cX.format), this._bindUnboundFramebuffer(null), cX
    }, nX.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(XX, RX) {
      if (this.zN < 2 || !XX) return 1;
      if (XX.samples === RX) return RX;
      const CX = this._gl;
      RX = Math.min(RX, this.getCaps().maxMSAASamples), XX._depthStencilBuffer && (CX.deleteRenderbuffer(XX._depthStencilBuffer), XX._depthStencilBuffer = null), XX._MSAAFramebuffer && (CX.deleteFramebuffer(XX._MSAAFramebuffer), XX._MSAAFramebuffer = null);
      const fX = XX.texture?._hardwareTexture;
      if (fX?.releaseMSAARenderBuffers(), XX.texture && RX > 1 && "function" === typeof CX.renderbufferStorageMultisample) {
        const aX = CX.createFramebuffer();
        if (!aX) throw new Error("Unable to create multi sampled framebuffer");
        XX._MSAAFramebuffer = aX, this._bindUnboundFramebuffer(XX._MSAAFramebuffer);
        const nX = this._createRenderBuffer(XX.texture.width, XX.texture.height, RX, -1, this._getRGBABufferInternalSizedFormat(XX.texture.type, XX.texture.format, XX.texture._useSRGBBuffer), CX.COLOR_ATTACHMENT0, !1);
        if (!nX) throw new Error("Unable to create multi sampled framebuffer");
        fX?.addMSAARenderBuffer(nX)
      }
      this._bindUnboundFramebuffer(XX._MSAAFramebuffer ?? XX._framebuffer), XX.texture && (XX.texture.samples = RX), XX._samples = RX;
      const aX = XX._depthStencilTexture ? XX._depthStencilTexture.format : void 0;
      return XX._depthStencilBuffer = this._setupFramebufferDepthAttachments(XX._generateStencilBuffer, XX._generateDepthBuffer, XX.width, XX.height, RX, aX), this._bindUnboundFramebuffer(null), RX
    }, nX.ThinEngine.prototype._setupDepthStencilTexture = function(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const nX = RX.width ?? RX,
        AX = RX.height ?? RX,
        oX = RX.layers || 0,
        iX = RX.depth || 0;
      XX.baseWidth = nX, XX.baseHeight = AX, XX.width = nX, XX.height = AX, XX.is2DArray = oX > 0, XX.depth = oX || iX, XX.isReady = !0, XX.samples = aX, XX.generateMipMaps = !1, XX.samplingMode = CX ? 2 : 1, XX.type = 0, XX._comparisonFunction = fX;
      const LX = this._gl,
        cX = this._getTextureTarget(XX),
        dX = this._getSamplingParameters(XX.samplingMode, !1);
      LX.texParameteri(cX, LX.TEXTURE_MAG_FILTER, dX.mag), LX.texParameteri(cX, LX.TEXTURE_MIN_FILTER, dX.min), LX.texParameteri(cX, LX.TEXTURE_WRAP_S, LX.CLAMP_TO_EDGE), LX.texParameteri(cX, LX.TEXTURE_WRAP_T, LX.CLAMP_TO_EDGE), this.zN > 1 && (0 === fX ? (LX.texParameteri(cX, LX.TEXTURE_COMPARE_FUNC, 515), LX.texParameteri(cX, LX.TEXTURE_COMPARE_MODE, LX.NONE)) : (LX.texParameteri(cX, LX.TEXTURE_COMPARE_FUNC, fX), LX.texParameteri(cX, LX.TEXTURE_COMPARE_MODE, LX.COMPARE_REF_TO_TEXTURE)))
    })
  },
  41789: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX.b
    });
    var fX = CX(41797);
    (0, CX(41939).c)();
    var aX = CX(41818);
    let nX = !1;
    ! function() {
      if (nX) return;
      nX = !0;
      const XX = new WeakMap,
        RX = new WeakMap,
        CX = new WeakMap,
        fX = new WeakMap;
      aX.ThinEngine.prototype.getAlphaToCoverage = function() {
        return XX.get(this) ?? !1
      }, aX.ThinEngine.prototype.setAlphaToCoverage = function(CX) {
        (XX.get(this) !== CX || this._gl && RX.get(this) !== this._gl) && (XX.set(this, CX), this._gl && (CX ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), RX.set(this, this._gl)))
      }, Object.defineProperty(aX.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (fX.get(this) !== this._gl && (CX.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), fX.set(this, this._gl)), CX.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var AX = CX(41806),
      oX = CX(40278),
      iX = CX(41911);
    let LX = !1;
    ! function() {
      function XX(XX, RX, CX, fX) {
        let aX, nX = 1;
        1 === fX ? aX = new Float32Array(RX * CX * 4) : 2 === fX ? (aX = new Uint16Array(RX * CX * 4), nX = 15360) : aX = 7 === fX ? new Uint32Array(RX * CX * 4) : new Uint8Array(RX * CX * 4);
        for (let AX = 0; AX < RX; AX++)
          for (let fX = 0; fX < CX; fX++) {
            const CX = 3 * (fX * RX + AX),
              oX = 4 * (fX * RX + AX);
            aX[oX + 0] = XX[CX + 0], aX[oX + 1] = XX[CX + 1], aX[oX + 2] = XX[CX + 2], aX[oX + 3] = nX
          }
        return aX
      }

      function RX(XX) {
        return function(RX, CX, fX, aX, nX, oX, iX, LX) {
          let cX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const hX = XX ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            PX = XX ? 10 : 11,
            GX = new AX.b(this, PX);
          GX.baseWidth = CX, GX.baseHeight = fX, GX.baseDepth = aX, GX.width = CX, GX.height = fX, GX.depth = aX, GX.format = nX, GX.type = dX, GX.generateMipMaps = oX, GX.samplingMode = LX, XX ? GX.is3D = !0 : GX.is2DArray = !0, this._doNotHandleContextLost || (GX._bufferView = RX), XX ? this.updateRawTexture3D(GX, RX, nX, iX, cX, dX) : this.updateRawTexture2DArray(GX, RX, nX, iX, cX, dX), this._bindTextureDirectly(hX, GX, !0);
          const NX = this._getSamplingParameters(LX, oX);
          return this._gl.texParameteri(hX, this._gl.TEXTURE_MAG_FILTER, NX.mag), this._gl.texParameteri(hX, this._gl.TEXTURE_MIN_FILTER, NX.min), oX && this._gl.generateMipmap(hX), this._bindTextureDirectly(hX, null), this._internalTexturesCache.push(GX), GX
        }
      }

      function CX(XX) {
        return function(RX, CX, fX, aX) {
          let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const oX = XX ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            iX = this._getWebGLTextureType(AX),
            LX = this._getInternalFormat(fX),
            cX = this._getRGBABufferInternalSizedFormat(AX, fX);
          this._bindTextureDirectly(oX, RX, !0), this._unpackFlipY(void 0 === aX || !!aX), this._doNotHandleContextLost || (RX._bufferView = CX, RX.format = fX, RX.invertY = aX, RX._compression = nX), RX.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), nX && CX ? this._gl.compressedTexImage3D(oX, 0, this.getCaps().s3tc[nX], RX.width, RX.height, RX.depth, 0, CX) : this._gl.texImage3D(oX, 0, cX, RX.width, RX.height, RX.depth, 0, LX, iX, CX), RX.generateMipMaps && this._gl.generateMipmap(oX), this._bindTextureDirectly(oX, null), RX.isReady = !0
        }
      }
      LX || (LX = !0, aX.ThinEngine.prototype.updateRawTexture = function(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!XX) return;
        const oX = this._getRGBABufferInternalSizedFormat(nX, CX, AX),
          iX = this._getInternalFormat(CX),
          LX = this._getWebGLTextureType(nX);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, XX, !0), this._unpackFlipY(void 0 === fX || !!fX), this._doNotHandleContextLost || (XX._bufferView = RX, XX.format = CX, XX.type = nX, XX.invertY = fX, XX._compression = aX), XX.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), aX && RX ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[aX], XX.width, XX.height, 0, RX) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, oX, XX.width, XX.height, 0, iX, LX, RX), XX.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), XX.isReady = !0
      }, aX.ThinEngine.prototype.createRawTexture = function(XX, RX, CX, fX, aX, nX, oX) {
        let iX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          cX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const dX = new AX.b(this, 3);
        dX.baseWidth = RX, dX.baseHeight = CX, dX.width = RX, dX.height = CX, dX.format = fX, dX.generateMipMaps = aX, dX.samplingMode = oX, dX.invertY = nX, dX._compression = iX, dX.type = LX, dX._useSRGBBuffer = this._getUseSRGBBuffer(cX, !aX), this._doNotHandleContextLost || (dX._bufferView = XX), this.updateRawTexture(dX, XX, fX, nX, iX, LX, dX._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, dX, !0);
        const hX = this._getSamplingParameters(oX, aX);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, hX.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, hX.min), aX && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(dX), dX
      }, aX.ThinEngine.prototype.createRawCubeTexture = function(XX, RX, CX, fX, aX, nX, LX) {
        let cX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const dX = this._gl,
          hX = new AX.b(this, 8);
        hX.isCube = !0, hX.format = CX, hX.type = fX, this._doNotHandleContextLost || (hX._bufferViewArray = XX);
        const PX = this._getWebGLTextureType(fX);
        let GX = this._getInternalFormat(CX);
        GX === dX.RGB && (GX = dX.RGBA), PX !== dX.FLOAT || this._caps.textureFloatLinearFiltering ? PX !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? PX !== dX.FLOAT || this._caps.textureFloatRender ? PX !== dX.HALF_FLOAT || this._caps.colorBufferFloat || (aX = !1, oX.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (aX = !1, oX.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (aX = !1, LX = 1, oX.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (aX = !1, LX = 1, oX.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const NX = RX,
          eX = NX;
        hX.width = NX, hX.height = eX, hX.invertY = nX, hX._compression = cX;
        if (!this.needPOTTextures || (0, iX.i)(hX.width) && (0, iX.i)(hX.height) || (aX = !1), XX) this.updateRawCubeTexture(hX, XX, CX, fX, nX, cX);
        else {
          const XX = this._getRGBABufferInternalSizedFormat(fX),
            RX = 0;
          this._bindTextureDirectly(dX.TEXTURE_CUBE_MAP, hX, !0);
          for (let CX = 0; CX < 6; CX++) cX ? dX.compressedTexImage2D(dX.TEXTURE_CUBE_MAP_POSITIVE_X + CX, RX, this.getCaps().s3tc[cX], hX.width, hX.height, 0, void 0) : dX.texImage2D(dX.TEXTURE_CUBE_MAP_POSITIVE_X + CX, RX, XX, hX.width, hX.height, 0, GX, PX, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hX, !0), XX && aX && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const bX = this._getSamplingParameters(LX, aX);
        return dX.texParameteri(dX.TEXTURE_CUBE_MAP, dX.TEXTURE_MAG_FILTER, bX.mag), dX.texParameteri(dX.TEXTURE_CUBE_MAP, dX.TEXTURE_MIN_FILTER, bX.min), dX.texParameteri(dX.TEXTURE_CUBE_MAP, dX.TEXTURE_WRAP_S, dX.CLAMP_TO_EDGE), dX.texParameteri(dX.TEXTURE_CUBE_MAP, dX.TEXTURE_WRAP_T, dX.CLAMP_TO_EDGE), this._bindTextureDirectly(dX.TEXTURE_CUBE_MAP, null), hX.generateMipMaps = aX, hX.samplingMode = LX, hX.isReady = !0, hX
      }, aX.ThinEngine.prototype.updateRawCubeTexture = function(RX, CX, fX, aX, nX) {
        let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        RX._bufferViewArray = CX, RX.format = fX, RX.type = aX, RX.invertY = nX, RX._compression = AX;
        const LX = this._gl,
          cX = this._getWebGLTextureType(aX);
        let dX = this._getInternalFormat(fX);
        const hX = this._getRGBABufferInternalSizedFormat(aX);
        let PX = !1;
        dX === LX.RGB && (dX = LX.RGBA, PX = !0), this._bindTextureDirectly(LX.TEXTURE_CUBE_MAP, RX, !0), this._unpackFlipY(void 0 === nX || !!nX), RX.width % 4 !== 0 && LX.pixelStorei(LX.UNPACK_ALIGNMENT, 1);
        for (let iX = 0; iX < 6; iX++) {
          let fX = CX[iX];
          AX ? LX.compressedTexImage2D(LX.TEXTURE_CUBE_MAP_POSITIVE_X + iX, oX, this.getCaps().s3tc[AX], RX.width, RX.height, 0, fX) : (PX && (fX = XX(fX, RX.width, RX.height, aX)), LX.texImage2D(LX.TEXTURE_CUBE_MAP_POSITIVE_X + iX, oX, hX, RX.width, RX.height, 0, dX, cX, fX))
        }(!this.needPOTTextures || (0, iX.i)(RX.width) && (0, iX.i)(RX.height)) && RX.generateMipMaps && 0 === oX && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), RX.isReady = !0
      }, aX.ThinEngine.prototype.createRawCubeTextureFromUrl = function(RX, CX, fX, aX, nX, AX, oX, iX) {
        let LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          cX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          dX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          hX = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const PX = this._gl,
          GX = this.createRawCubeTexture(null, fX, aX, nX, !AX, hX, dX, null);
        CX?.addPendingData(GX), GX.url = RX, GX.isReady = !1, this._internalTexturesCache.push(GX);
        const NX = (XX, RX) => {
            CX?.removePendingData(GX), cX && cX(XX ? XX.status + " " + XX.statusText : "Failed to parse texture data", RX)
          },
          eX = async RX => {
            if (!GX._hardwareTexture) return;
            const fX = oX(RX);
            if (!fX) return;
            const AX = fX instanceof Promise ? await fX : fX,
              cX = GX.width;
            if (iX) {
              const RX = this._getWebGLTextureType(nX);
              let CX = this._getInternalFormat(aX);
              const fX = this._getRGBABufferInternalSizedFormat(nX);
              let oX = !1;
              CX === PX.RGB && (CX = PX.RGBA, oX = !0), this._bindTextureDirectly(PX.TEXTURE_CUBE_MAP, GX, !0), this._unpackFlipY(!1);
              const LX = iX(AX);
              for (let aX = 0; aX < LX.length; aX++) {
                const AX = cX >> aX;
                for (let iX = 0; iX < 6; iX++) {
                  let cX = LX[aX][iX];
                  oX && (cX = XX(cX, AX, AX, nX)), PX.texImage2D(iX, aX, fX, AX, AX, 0, CX, RX, cX)
                }
              }
              this._bindTextureDirectly(PX.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(GX, AX, aX, nX, hX);
            GX.isReady = !0, CX?.removePendingData(GX), GX.onLoadedObservable.notifyObservers(GX), GX.onLoadedObservable.clear(), LX && LX()
          };
        return this._loadFile(RX, (XX => {
          eX(XX).catch((XX => {
            NX(void 0, XX)
          }))
        }), void 0, CX?.offlineProvider, !0, NX), GX
      }, aX.ThinEngine.prototype.createRawTexture2DArray = RX(!1), aX.ThinEngine.prototype.createRawTexture3D = RX(!0), aX.ThinEngine.prototype.updateRawTexture2DArray = CX(!1), aX.ThinEngine.prototype.updateRawTexture3D = CX(!0))
    }();
    var cX = CX(41854);
    let dX = !1;
    dX || (dX = !0, aX.ThinEngine.prototype._readTexturePixelsSync = function(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        LX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const dX = this._gl;
      if (!dX) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const XX = dX.createFramebuffer();
        if (!XX) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = XX
      }
      dX.bindFramebuffer(dX.FRAMEBUFFER, this._dummyFramebuffer), fX > -1 && (XX.is2DArray || XX.is3D) ? dX.framebufferTextureLayer(dX.FRAMEBUFFER, dX.COLOR_ATTACHMENT0, XX._hardwareTexture?.underlyingResource, aX, fX) : fX > -1 ? dX.framebufferTexture2D(dX.FRAMEBUFFER, dX.COLOR_ATTACHMENT0, dX.TEXTURE_CUBE_MAP_POSITIVE_X + fX, XX._hardwareTexture?.underlyingResource, aX) : dX.framebufferTexture2D(dX.FRAMEBUFFER, dX.COLOR_ATTACHMENT0, dX.TEXTURE_2D, XX._hardwareTexture?.underlyingResource, aX);
      let hX = void 0 !== XX.type ? this._getWebGLTextureType(XX.type) : dX.UNSIGNED_BYTE;
      return oX ? nX || (nX = (0, cX.i)(XX.type, 4 * RX * CX)) : hX === dX.UNSIGNED_BYTE ? (nX || (nX = new Uint8Array(4 * RX * CX)), hX = dX.UNSIGNED_BYTE) : (nX || (nX = new Float32Array(4 * RX * CX)), hX = dX.FLOAT), AX && this.flushFramebuffer(), dX.readPixels(iX, LX, RX, CX, dX.RGBA, hX, nX), dX.bindFramebuffer(dX.FRAMEBUFFER, this._currentFramebuffer), nX
    }, aX.ThinEngine.prototype._readTexturePixels = function(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        LX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX))
    }), (0, CX(41946).b)();
    let hX = !1;
    hX || (hX = !0, aX.ThinEngine.prototype._createDepthStencilCubeTexture = function(XX, RX) {
      const CX = new AX.b(this, 12);
      if (CX.isCube = !0, 1 === this.zN) return oX.e.Error("Depth cube texture is not supported by WebGL 1."), CX;
      const fX = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...RX
        },
        aX = this._gl;
      this._bindTextureDirectly(aX.TEXTURE_CUBE_MAP, CX, !0), this._setupDepthStencilTexture(CX, XX, fX.bilinearFiltering, fX.comparisonFunction);
      for (let nX = 0; nX < 6; nX++) fX.generateStencil ? aX.texImage2D(aX.TEXTURE_CUBE_MAP_POSITIVE_X + nX, 0, aX.DEPTH24_STENCIL8, XX, XX, 0, aX.DEPTH_STENCIL, aX.UNSIGNED_INT_24_8, null) : aX.texImage2D(aX.TEXTURE_CUBE_MAP_POSITIVE_X + nX, 0, aX.DEPTH_COMPONENT24, XX, XX, 0, aX.DEPTH_COMPONENT, aX.UNSIGNED_INT, null);
      return this._bindTextureDirectly(aX.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(CX), CX
    }, aX.ThinEngine.prototype._setCubeMapTextureParams = function(XX, RX, CX) {
      const fX = this._gl;
      fX.texParameteri(fX.TEXTURE_CUBE_MAP, fX.TEXTURE_MAG_FILTER, fX.LINEAR), fX.texParameteri(fX.TEXTURE_CUBE_MAP, fX.TEXTURE_MIN_FILTER, RX ? fX.LINEAR_MIPMAP_LINEAR : fX.LINEAR), fX.texParameteri(fX.TEXTURE_CUBE_MAP, fX.TEXTURE_WRAP_S, fX.CLAMP_TO_EDGE), fX.texParameteri(fX.TEXTURE_CUBE_MAP, fX.TEXTURE_WRAP_T, fX.CLAMP_TO_EDGE), XX.samplingMode = RX ? 3 : 2, RX && this.getCaps().textureMaxLevel && void 0 !== CX && CX > 0 && (fX.texParameteri(fX.TEXTURE_CUBE_MAP, fX.TEXTURE_MAX_LEVEL, CX), XX._maxLodLevel = CX), this._bindTextureDirectly(fX.TEXTURE_CUBE_MAP, null)
    }, aX.ThinEngine.prototype.createCubeTexture = function(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AX = arguments.length > 6 ? arguments[6] : void 0,
        LX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        cX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        hX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        PX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        GX = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        NX = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const eX = this._gl;
      return this.createCubeTextureBase(XX, RX, CX, !!fX, aX, nX, AX, LX, cX, dX, hX, PX, (XX => this._bindTextureDirectly(eX.TEXTURE_CUBE_MAP, XX, !0)), ((XX, RX) => {
        const CX = this.needPOTTextures ? (0, iX.h)(RX[0].width, this._caps.maxCubemapTextureSize) : RX[0].width,
          nX = CX,
          LX = [eX.TEXTURE_CUBE_MAP_POSITIVE_X, eX.TEXTURE_CUBE_MAP_POSITIVE_Y, eX.TEXTURE_CUBE_MAP_POSITIVE_Z, eX.TEXTURE_CUBE_MAP_NEGATIVE_X, eX.TEXTURE_CUBE_MAP_NEGATIVE_Y, eX.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(eX.TEXTURE_CUBE_MAP, XX, !0), this._unpackFlipY(!1);
        const cX = AX ? this._getInternalFormat(AX, XX._useSRGBBuffer) : XX._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : eX.RGBA;
        let dX = AX ? this._getInternalFormat(AX) : eX.RGBA;
        XX._useSRGBBuffer && 1 === this.zN && (dX = cX);
        for (let fX = 0; fX < LX.length; fX++)
          if (RX[fX].width !== CX || RX[fX].height !== nX) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void oX.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = CX, this._workingCanvas.height = nX, this._workingContext.drawImage(RX[fX], 0, 0, RX[fX].width, RX[fX].height, 0, 0, CX, nX), eX.texImage2D(LX[fX], 0, cX, dX, eX.UNSIGNED_BYTE, this._workingCanvas)
          } else eX.texImage2D(LX[fX], 0, cX, dX, eX.UNSIGNED_BYTE, RX[fX]);
        fX || eX.generateMipmap(eX.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(XX, !fX), XX.width = CX, XX.height = nX, XX.isReady = !0, AX && (XX.format = AX), XX.onLoadedObservable.notifyObservers(XX), XX.onLoadedObservable.clear(), aX && aX()
      }), !!GX, NX)
    }, aX.ThinEngine.prototype.generateMipMapsForCubemap = function(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (XX.generateMipMaps) {
        const CX = this._gl;
        this._bindTextureDirectly(CX.TEXTURE_CUBE_MAP, XX, !0), CX.generateMipmap(CX.TEXTURE_CUBE_MAP), RX && this._bindTextureDirectly(CX.TEXTURE_CUBE_MAP, null)
      }
    });
    CX(41949);
    let PX = !1;
    PX || (PX = !0, aX.ThinEngine.prototype.setDepthStencilTexture = function(XX, RX, CX, fX) {
      void 0 !== XX && (RX && (this._boundUniforms[XX] = RX), CX && CX.depthStencilTexture ? this._setTexture(XX, CX, !1, !0, fX) : this._setTexture(XX, null, void 0, void 0, fX))
    });
    let GX = !1;
    GX || (GX = !0, aX.ThinEngine.prototype.createRenderTargetCubeTexture = function(XX, RX) {
      const CX = this._createHardwareRenderTargetWrapper(!1, !0, XX),
        fX = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...RX
        };
      fX.generateStencilBuffer = fX.generateDepthBuffer && fX.generateStencilBuffer, (1 !== fX.type || this._caps.textureFloatLinearFiltering) && (2 !== fX.type || this._caps.textureHalfFloatLinearFiltering) || (fX.samplingMode = 1);
      const aX = this._gl,
        nX = new AX.b(this, 5);
      this._bindTextureDirectly(aX.TEXTURE_CUBE_MAP, nX, !0);
      const iX = this._getSamplingParameters(fX.samplingMode, fX.generateMipMaps);
      1 !== fX.type || this._caps.textureFloat || (fX.type = 0, oX.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), aX.texParameteri(aX.TEXTURE_CUBE_MAP, aX.TEXTURE_MAG_FILTER, iX.mag), aX.texParameteri(aX.TEXTURE_CUBE_MAP, aX.TEXTURE_MIN_FILTER, iX.min), aX.texParameteri(aX.TEXTURE_CUBE_MAP, aX.TEXTURE_WRAP_S, aX.CLAMP_TO_EDGE), aX.texParameteri(aX.TEXTURE_CUBE_MAP, aX.TEXTURE_WRAP_T, aX.CLAMP_TO_EDGE);
      for (let AX = 0; AX < 6; AX++) aX.texImage2D(aX.TEXTURE_CUBE_MAP_POSITIVE_X + AX, 0, this._getRGBABufferInternalSizedFormat(fX.type, fX.format), XX, XX, 0, this._getInternalFormat(fX.format), this._getWebGLTextureType(fX.type), null);
      const LX = aX.createFramebuffer();
      return this._bindUnboundFramebuffer(LX), CX._depthStencilBuffer = this._setupFramebufferDepthAttachments(fX.generateStencilBuffer, fX.generateDepthBuffer, XX, XX), fX.generateMipMaps && aX.generateMipmap(aX.TEXTURE_CUBE_MAP), this._bindTextureDirectly(aX.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), CX._framebuffer = LX, CX._generateDepthBuffer = fX.generateDepthBuffer, CX._generateStencilBuffer = fX.generateStencilBuffer, nX.width = XX, nX.height = XX, nX.isReady = !0, nX.isCube = !0, nX.samples = 1, nX.generateMipMaps = fX.generateMipMaps, nX.samplingMode = fX.samplingMode, nX.type = fX.type, nX.format = fX.format, this._internalTexturesCache.push(nX), CX.setTextures(nX), CX
    });
    var NX = CX(41958),
      eX = CX(41962);
    let bX = !1;
    bX || (bX = !0, aX.ThinEngine.prototype.createPrefilteredCubeTexture = function(XX, RX, fX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        iX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        LX = arguments.length > 6 ? arguments[6] : void 0,
        cX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        dX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        hX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(XX, RX, null, !1, (async XX => {
        if (!XX) return void(nX && nX(null));
        const iX = XX.texture;
        if (dX ? XX.info.sphericalPolynomial && (iX._sphericalPolynomial = XX.info.sphericalPolynomial) : iX._sphericalPolynomial = iX._sphericalPolynomial ?? new NX.c, iX._source = 9, this.getCaps().textureLOD) return void(nX && nX(iX));
        const LX = this._gl,
          cX = XX.width;
        if (!cX) return;
        const {
          DDSTools: hX
        } = await CX.e(625).then((() => CX(54155))), PX = [];
        for (let CX = 0; CX < 3; CX++) {
          const nX = 1 - CX / 2,
            dX = aX,
            GX = Math.log2(cX) * fX + aX,
            NX = dX + (GX - dX) * nX,
            bX = Math.round(Math.min(Math.max(NX, 0), GX)),
            QX = new AX.b(this, 2);
          if (QX.type = iX.type, QX.format = iX.format, QX.width = Math.pow(2, Math.max(Math.log2(cX) - bX, 0)), QX.height = QX.width, QX.isCube = !0, QX._cachedWrapU = 0, QX._cachedWrapV = 0, this._bindTextureDirectly(LX.TEXTURE_CUBE_MAP, QX, !0), QX.samplingMode = 2, LX.texParameteri(LX.TEXTURE_CUBE_MAP, LX.TEXTURE_MAG_FILTER, LX.LINEAR), LX.texParameteri(LX.TEXTURE_CUBE_MAP, LX.TEXTURE_MIN_FILTER, LX.LINEAR), LX.texParameteri(LX.TEXTURE_CUBE_MAP, LX.TEXTURE_WRAP_S, LX.CLAMP_TO_EDGE), LX.texParameteri(LX.TEXTURE_CUBE_MAP, LX.TEXTURE_WRAP_T, LX.CLAMP_TO_EDGE), XX.isDDS) {
            const RX = XX.info,
              CX = XX.data;
            this._unpackFlipY(RX.isCompressed), hX.UploadDDSLevels(this, QX, CX, RX, !0, 6, bX)
          } else oX.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(LX.TEXTURE_CUBE_MAP, null);
          const TX = new eX.c(RX);
          TX._isCube = !0, TX._texture = QX, QX.isReady = !0, PX.push(TX)
        }
        iX._lodTextureHigh = PX[2], iX._lodTextureMid = PX[1], iX._lodTextureLow = PX[0], nX && nX(iX)
      }), iX, LX, cX, dX, fX, aX, null, void 0, !1, hX)
    });
    var QX = CX(41899);
    let TX = !1;
    TX || (TX = !0, aX.ThinEngine.prototype.createUniformBuffer = function(XX, RX) {
      const CX = this._gl.createBuffer();
      if (!CX) throw new Error("Unable to create uniform buffer");
      const fX = new QX.b(CX);
      return this.bindUniformBuffer(fX), XX instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, XX, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(XX), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), fX.references = 1, fX
    }, aX.ThinEngine.prototype.createDynamicUniformBuffer = function(XX, RX) {
      const CX = this._gl.createBuffer();
      if (!CX) throw new Error("Unable to create dynamic uniform buffer");
      const fX = new QX.b(CX);
      return this.bindUniformBuffer(fX), XX instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, XX, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(XX), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), fX.references = 1, fX
    }, aX.ThinEngine.prototype.updateUniformBuffer = function(XX, RX, CX, fX) {
      this.bindUniformBuffer(XX), void 0 === CX && (CX = 0), void 0 === fX ? RX instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, CX, RX) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, CX, new Float32Array(RX)) : RX instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, RX.subarray(CX, CX + fX)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(RX).subarray(CX, CX + fX)), this.bindUniformBuffer(null)
    }, aX.ThinEngine.prototype.bindUniformBuffer = function(XX) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, XX ? XX.underlyingResource : null)
    }, aX.ThinEngine.prototype.bindUniformBufferBase = function(XX, RX, CX) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, RX, XX ? XX.underlyingResource : null)
    }, aX.ThinEngine.prototype.bindUniformBlock = function(XX, RX, CX) {
      const fX = XX.program,
        aX = this._gl.getUniformBlockIndex(fX, RX);
      4294967295 !== aX && this._gl.uniformBlockBinding(fX, aX, CX)
    });
    var uX = CX(41840),
      jX = CX(41880);
    let SX = !1;
    SX || (SX = !0, jX.e.prototype.displayLoadingUI = function() {
      if (!(0, uX.j)()) return;
      const XX = this.loadingScreen;
      XX && XX.displayLoadingUI()
    }, jX.e.prototype.hideLoadingUI = function() {
      if (!(0, uX.j)()) return;
      const XX = this._loadingScreen;
      XX && XX.hideLoadingUI()
    }, Object.defineProperty(jX.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = jX.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(XX) {
        this._loadingScreen = XX
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(jX.e.prototype, "loadingUIText", {
      set: function(XX) {
        this.loadingScreen.loadingUIText = XX
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(jX.e.prototype, "loadingUIBackgroundColor", {
      set: function(XX) {
        this.loadingScreen.loadingUIBackgroundColor = XX
      },
      enumerable: !0,
      configurable: !0
    })), (0, CX(41932).b)();
    let zX = !1;
    zX || (zX = !0, jX.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, jX.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, jX.e.prototype.setDepthFunction = function(XX) {
      this._depthCullingState.depthFunc = XX
    }, jX.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, jX.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, jX.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, jX.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, jX.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, jX.e.prototype.setDepthWrite = function(XX) {
      this._depthCullingState.depthMask = XX
    }, jX.e.prototype.setAlphaConstants = function(XX, RX, CX, fX) {
      this._alphaState.setAlphaBlendConstants(XX, RX, CX, fX)
    }, jX.e.prototype.getAlphaMode = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[XX]
    }, jX.e.prototype.getAlphaEquation = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[XX]
    });
    let WX = !1;
    WX || (WX = !0, jX.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, jX.e.prototype.setStencilBuffer = function(XX) {
      this._stencilState.stencilTest = XX
    }, jX.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, jX.e.prototype.setStencilMask = function(XX) {
      this._stencilState.stencilMask = XX
    }, jX.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, jX.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, jX.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, jX.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, jX.e.prototype.setStencilFunction = function(XX) {
      this._stencilState.stencilFunc = XX
    }, jX.e.prototype.setStencilBackFunction = function(XX) {
      this._stencilState.stencilBackFunc = XX
    }, jX.e.prototype.setStencilFunctionReference = function(XX) {
      this._stencilState.stencilFuncRef = XX
    }, jX.e.prototype.setStencilFunctionMask = function(XX) {
      this._stencilState.stencilFuncMask = XX
    }, jX.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, jX.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, jX.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, jX.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, jX.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, jX.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, jX.e.prototype.setStencilOperationFail = function(XX) {
      this._stencilState.stencilOpStencilFail = XX
    }, jX.e.prototype.setStencilBackOperationFail = function(XX) {
      this._stencilState.stencilBackOpStencilFail = XX
    }, jX.e.prototype.setStencilOperationDepthFail = function(XX) {
      this._stencilState.stencilOpDepthFail = XX
    }, jX.e.prototype.setStencilBackOperationDepthFail = function(XX) {
      this._stencilState.stencilBackOpDepthFail = XX
    }, jX.e.prototype.setStencilOperationPass = function(XX) {
      this._stencilState.stencilOpStencilDepthPass = XX
    }, jX.e.prototype.setStencilBackOperationPass = function(XX) {
      this._stencilState.stencilBackOpStencilDepthPass = XX
    }, jX.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, jX.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    CX(42002);
    let ZX = !1;
    ZX || (ZX = !0, jX.e.prototype.createDepthStencilTexture = function(XX, RX, CX) {
      if (RX.isCube) {
        const CX = XX.width || XX;
        return this._createDepthStencilCubeTexture(CX, RX)
      }
      return this._createDepthStencilTexture(XX, RX, CX)
    });
    CX(42008), CX(42050);
    let JX = !1;
    JX || (JX = !0, aX.ThinEngine.prototype.enableScissor = function(XX, RX, CX, fX) {
      const aX = this._gl;
      aX.enable(aX.SCISSOR_TEST), aX.scissor(XX, RX, CX, fX)
    }, aX.ThinEngine.prototype.disableScissor = function() {
      const XX = this._gl;
      XX.disable(XX.SCISSOR_TEST)
    })
  },
  41797: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => jX
    });
    var fX = CX(41806),
      aX = CX(38574),
      nX = CX(41818),
      AX = CX(41882);
    class oX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new iX(XX)
      }
      sampleFrame() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const RX = XX - this._lastFrameTimeMs;
            this._rollingFrameTime.add(RX)
          }
          this._lastFrameTimeMs = XX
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
        const XX = this._rollingFrameTime.history(0);
        return 0 === XX ? 0 : 1e3 / XX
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
    class iX {
      constructor(XX) {
        this._samples = new Array(XX), this.reset()
      }
      add(XX) {
        let RX;
        if (this.isSaturated()) {
          const XX = this._samples[this._pos];
          RX = XX - this.average, this.average -= RX / (this._sampleCount - 1), this._m2 -= RX * (XX - this.average)
        } else this._sampleCount++;
        RX = XX - this.average, this.average += RX / this._sampleCount, this._m2 += RX * (XX - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = XX, this._pos++, this._pos %= this._samples.length
      }
      history(XX) {
        if (XX >= this._sampleCount || XX >= this._samples.length) return 0;
        const RX = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(RX - XX)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(XX) {
        const RX = this._samples.length;
        return (XX % RX + RX) % RX
      }
    }
    var LX = CX(41899),
      cX = CX(40278),
      dX = CX(41919),
      hX = CX(41880),
      PX = CX(41840);

    function GX(XX) {
      const RX = function(XX) {
        if (!(0, PX.g)() || !document.body) return null;
        const RX = document.createElement("span");
        RX.textContent = "Hg", RX.style.font = XX;
        const CX = document.createElement("div");
        CX.style.display = "inline-block", CX.style.width = "1px", CX.style.height = "0px", CX.style.verticalAlign = "bottom";
        const fX = document.createElement("div");
        let aX, nX;
        fX.style.whiteSpace = "nowrap", fX.appendChild(RX), fX.appendChild(CX), document.body.appendChild(fX);
        try {
          nX = CX.getBoundingClientRect().top - RX.getBoundingClientRect().top, CX.style.verticalAlign = "baseline", aX = CX.getBoundingClientRect().top - RX.getBoundingClientRect().top
        } finally {
          document.body.removeChild(fX)
        }
        const AX = {
          ascent: aX,
          height: nX,
          descent: nX - aX
        };
        return NX(AX) ? AX : null
      }(XX);
      if (RX) return RX;
      const CX = function(XX) {
        let RX = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? RX = new OffscreenCanvas(64, 64) : (0, PX.g)() && "function" === typeof document.createElement && (RX = document.createElement("canvas"), RX.width = 64, RX.height = 64);
          const CX = RX?.getContext("2d");
          if (!CX) return null;
          CX.font = XX;
          const fX = CX.measureText("Hg"),
            aX = Number(fX.actualBoundingBoxAscent ?? fX.fontBoundingBoxAscent),
            nX = Number(fX.actualBoundingBoxDescent ?? fX.fontBoundingBoxDescent),
            AX = {
              ascent: aX,
              height: aX + nX,
              descent: nX
            };
          return NX(AX) ? AX : null
        } catch {
          return null
        } finally {
          const XX = RX;
          "function" === typeof XX?.dispose && XX.dispose()
        }
      }(XX);
      return CX || function(XX) {
        const RX = Math.max(1, function(XX) {
            const RX = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(XX || ""));
            return RX ? Number(RX[1]) : 16
          }(XX)),
          CX = .8 * RX,
          fX = .2 * RX;
        return {
          ascent: CX,
          height: CX + fX,
          descent: fX
        }
      }(XX)
    }

    function NX(XX) {
      return Number.isFinite(XX.ascent) && Number.isFinite(XX.height) && Number.isFinite(XX.descent) && XX.height > 0
    }

    function eX(XX) {
      if (XX.requestPointerLock) {
        const RX = XX.requestPointerLock();
        RX instanceof Promise ? RX.then((() => {
          XX.focus()
        })).catch((() => {})) : XX.focus()
      }
    }
    var bX = CX(41929),
      QX = CX(41873),
      TX = CX(41932),
      uX = CX(41937);
    class jX extends nX.ThinEngine {
      static get NpmPackage() {
        return hX.e.NpmPackage
      }
      static get Version() {
        return hX.e.Version
      }
      static get Instances() {
        return aX.b.Instances
      }
      static get LastCreatedEngine() {
        return aX.b.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return aX.b.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(XX) {
        return hX.e.DefaultLoadingScreenFactory(XX)
      }
      get _supportsHardwareTextureRescaling() {
        return !!jX._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, TX.b)(), (0, uX.b)(), super(XX, RX, CX, fX), this._performanceMonitor = new oX, this._drawCalls = new bX.d, XX && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(XX) {
        super._sharedInit(XX),
          function(XX, RX, CX) {
            XX._onCanvasFocus = () => {
              XX.onCanvasFocusObservable.notifyObservers(XX)
            }, XX._onCanvasBlur = () => {
              XX.onCanvasBlurObservable.notifyObservers(XX)
            }, XX._onCanvasContextMenu = RX => {
              XX.disableContextMenu && RX.preventDefault()
            }, RX.addEventListener("focus", XX._onCanvasFocus), RX.addEventListener("blur", XX._onCanvasBlur), RX.addEventListener("contextmenu", XX._onCanvasContextMenu), XX._onBlur = () => {
              XX.disablePerformanceMonitorInBackground && XX.performanceMonitor.disable(), XX._windowIsBackground = !0
            }, XX._onFocus = () => {
              XX.disablePerformanceMonitorInBackground && XX.performanceMonitor.enable(), XX._windowIsBackground = !1
            }, XX._onCanvasPointerOut = CX => {
              document.elementFromPoint(CX.clientX, CX.clientY) !== RX && XX.onCanvasPointerOutObservable.notifyObservers(CX)
            };
            const fX = XX.getHostWindow();
            fX && "function" === typeof fX.addEventListener && (fX.addEventListener("blur", XX._onBlur), fX.addEventListener("focus", XX._onFocus)), RX.addEventListener("pointerout", XX._onCanvasPointerOut), CX.doNotHandleTouchAction || function(XX) {
              XX && XX.setAttribute && (XX.setAttribute("touch-action", "none"), XX.style.touchAction = "none", XX.style.webkitTapHighlightColor = "transparent")
            }(RX), !hX.e.audioEngine && CX.audioEngine && hX.e.AudioEngineFactory && (hX.e.audioEngine = hX.e.AudioEngineFactory(XX.getRenderingCanvas(), XX.getAudioContext(), XX.getAudioDestination())), (0, PX.g)() && (XX._onFullscreenChange = () => {
              XX.isFullscreen = !!document.fullscreenElement, XX.isFullscreen && XX._pointerLockRequested && RX && eX(RX)
            }, document.addEventListener("fullscreenchange", XX._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", XX._onFullscreenChange, !1), XX._onPointerLockChange = () => {
              XX.isPointerLock = document.pointerLockElement === RX
            }, document.addEventListener("pointerlockchange", XX._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", XX._onPointerLockChange, !1)), XX.enableOfflineSupport = void 0 !== hX.e.OfflineProviderFactory, XX._deterministicLockstep = !!CX.deterministicLockstep, XX._lockstepMaxSteps = CX.lockstepMaxSteps || 0, XX._timeStep = CX.timeStep || 1 / 60
          }(this, XX, this._creationOptions)
      }
      resizeImageBitmap(XX, RX, CX) {
        return function(XX, RX, CX, fX) {
          const aX = XX.createCanvas(CX, fX).getContext("2d");
          if (!aX) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return aX.drawImage(RX, 0, 0), aX.getImageData(0, 0, CX, fX).data
        }(this, XX, RX, CX)
      }
      async _createImageBitmapFromSource(XX, RX) {
        return await async function(XX, RX, CX) {
          return await new Promise(((fX, aX) => {
            const nX = new Image;
            nX.onload = () => {
              nX.decode().then((() => {
                XX.createImageBitmap(nX, CX).then((XX => {
                  fX(XX)
                }))
              }))
            }, nX.onerror = () => {
              aX(`Error loading image ${nX.src}`)
            }, nX.src = RX
          }))
        }(this, XX, RX)
      }
      switchFullscreen(XX) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(XX)
      }
      enterFullscreen(XX) {
        this.isFullscreen || (this._pointerLockRequested = XX, this._renderingCanvas && function(XX) {
          const RX = XX.requestFullscreen || XX.webkitRequestFullscreen;
          RX && RX.call(XX)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const XX = document;
          document.exitFullscreen ? document.exitFullscreen() : XX.webkitCancelFullScreen && XX.webkitCancelFullScreen()
        }()
      }
      setDitheringState(XX) {
        XX ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(XX) {
        XX ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(XX, RX, CX, fX) {
        const aX = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(XX, RX, CX, fX), aX
      }
      scissorClear(XX, RX, CX, fX, aX) {
        this.enableScissor(XX, RX, CX, fX), this.clear(aX, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(XX) {
        const RX = this._gl.getAttachedShaders(XX);
        return RX ? this._gl.getShaderSource(RX[0]) : null
      }
      getFragmentShaderSource(XX) {
        const RX = this._gl.getAttachedShaders(XX);
        return RX ? this._gl.getShaderSource(RX[1]) : null
      }
      set framebufferDimensionsObject(XX) {
        this._framebufferDimensionsObject = XX, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const XX of this.scenes) XX.resetCachedMaterial(), XX._rebuildGeometries();
        for (const XX of this._virtualScenes) XX.resetCachedMaterial(), XX._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(XX) {
        return GX(XX)
      }
      enterPointerlock() {
        this._renderingCanvas && eX(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      bJ() {
        this._measureFps(), super.bJ()
      }
      _deletePipelineContext(XX) {
        const RX = XX;
        RX && RX.program && RX.transformFeedback && (this.deleteTransformFeedback(RX.transformFeedback), RX.transformFeedback = null), super._deletePipelineContext(XX)
      }
      createShaderProgram(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        aX = aX || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const AX = super.createShaderProgram(XX, RX, CX, fX, aX, nX);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), AX
      }
      _createShaderProgram(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const nX = fX.createProgram();
        if (XX.program = nX, !nX) throw new Error("Unable to create program");
        if (fX.attachShader(nX, RX), fX.attachShader(nX, CX), this.zN > 1 && aX) {
          const RX = this.createTransformFeedback();
          this.bindTransformFeedback(RX), this.setTranformFeedbackVaryings(nX, aX), XX.transformFeedback = RX
        }
        return fX.linkProgram(nX), this.zN > 1 && aX && this.bindTransformFeedback(null), XX.context = fX, XX.vertexShader = RX, XX.fragmentShader = CX, XX.isParallelCompiled || this._finalizePipelineContext(XX), nX
      }
      _releaseTexture(XX) {
        super._releaseTexture(XX)
      }
      _releaseRenderTargetWrapper(XX) {
        super._releaseRenderTargetWrapper(XX);
        for (const RX of this.scenes) {
          for (const CX of RX.postProcesses) CX._outputTexture === XX && (CX._outputTexture = null);
          for (const CX of RX.cameras)
            for (const RX of CX._postProcesses) RX && RX._outputTexture === XX && (RX._outputTexture = null)
        }
      }
      _rescaleTexture(XX, RX, CX, fX, aX) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const nX = this.createRenderTargetTexture({
          width: RX.width,
          height: RX.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && jX._RescalePostProcessFactory && (this._rescalePostProcess = jX._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const AX = () => {
              this._rescalePostProcess.onApply = function(RX) {
                RX._bindTexture("textureSampler", XX)
              };
              let AX = CX;
              AX || (AX = this.scenes[this.scenes.length - 1]), AX.postProcessManager.directRender([this._rescalePostProcess], nX, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, RX, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, fX, 0, 0, RX.width, RX.height, 0), this.unBindFramebuffer(nX), nX.dispose(), aX && aX()
            },
            oX = this._rescalePostProcess.getEffect();
          oX ? oX.executeWhenCompiled(AX) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((XX => {
            XX.executeWhenCompiled(AX)
          }))
        }
      }
      wrapWebGLTexture(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const AX = new dX.c(XX, this._gl),
          oX = new fX.b(this, 15, !0);
        return oX._hardwareTexture = AX, oX.baseWidth = aX, oX.baseHeight = nX, oX.width = aX, oX.height = nX, oX.isReady = !0, oX.useMipMaps = RX, this.updateTextureSamplingMode(CX, oX), oX
      }
      updateWrappedWebGLTexture(XX, RX) {
        if (15 !== XX.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const fX of this._renderTargetWrapperCache)
          if (fX.textures?.includes(XX)) {
            if (fX.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (fX._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } XX._hardwareTexture = new dX.c(RX, this._gl), XX.isReady = !0, XX._cachedCoordinatesMode = null, XX._cachedWrapU = null, XX._cachedWrapV = null, XX._cachedWrapR = null, XX._cachedAnisotropicFilteringLevel = null;
        for (const fX in this._boundTexturesCache) this._boundTexturesCache[fX] === XX && (this._boundTexturesCache[fX] = null);
        this.updateTextureSamplingMode(XX.samplingMode, XX);
        const CX = this._gl;
        for (const fX of this._renderTargetWrapperCache) {
          if (fX.texture !== XX) continue;
          const aX = fX,
            nX = fX.samples,
            AX = nX > 1;
          aX._framebuffer && CX.deleteFramebuffer(aX._framebuffer), !AX && aX._depthStencilBuffer && (CX.deleteRenderbuffer(aX._depthStencilBuffer), aX._depthStencilBuffer = null);
          const oX = this._currentFramebuffer,
            iX = CX.createFramebuffer();
          this._bindUnboundFramebuffer(iX), CX.framebufferTexture2D(CX.FRAMEBUFFER, CX.COLOR_ATTACHMENT0, CX.TEXTURE_2D, RX, 0), AX || (aX._depthStencilBuffer = this._setupFramebufferDepthAttachments(fX._generateStencilBuffer, fX._generateDepthBuffer, fX.width, fX.height)), this._bindUnboundFramebuffer(oX), aX._framebuffer = iX, AX && (fX._samples = 1, this.updateRenderTargetTextureSampleCount(aX, nX))
        }
      }
      _uploadImageToTexture(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aX = this._gl,
          nX = this._getWebGLTextureType(XX.type),
          AX = this._getInternalFormat(XX.format),
          oX = this._getRGBABufferInternalSizedFormat(XX.type, AX),
          iX = XX.isCube ? aX.TEXTURE_CUBE_MAP : aX.TEXTURE_2D;
        this._bindTextureDirectly(iX, XX, !0), this._unpackFlipY(XX.invertY);
        let LX = aX.TEXTURE_2D;
        XX.isCube && (LX = aX.TEXTURE_CUBE_MAP_POSITIVE_X + CX), aX.texImage2D(LX, fX, oX, AX, nX, RX), this._bindTextureDirectly(iX, null, !0)
      }
      updateTextureComparisonFunction(XX, RX) {
        if (1 === this.zN) return void cX.e.Error("WebGL 1 does not support texture comparison.");
        const CX = this._gl;
        XX.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, XX, !0), 0 === RX ? (CX.texParameteri(CX.TEXTURE_CUBE_MAP, CX.TEXTURE_COMPARE_FUNC, 515), CX.texParameteri(CX.TEXTURE_CUBE_MAP, CX.TEXTURE_COMPARE_MODE, CX.NONE)) : (CX.texParameteri(CX.TEXTURE_CUBE_MAP, CX.TEXTURE_COMPARE_FUNC, RX), CX.texParameteri(CX.TEXTURE_CUBE_MAP, CX.TEXTURE_COMPARE_MODE, CX.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, XX, !0), 0 === RX ? (CX.texParameteri(CX.TEXTURE_2D, CX.TEXTURE_COMPARE_FUNC, 515), CX.texParameteri(CX.TEXTURE_2D, CX.TEXTURE_COMPARE_MODE, CX.NONE)) : (CX.texParameteri(CX.TEXTURE_2D, CX.TEXTURE_COMPARE_FUNC, RX), CX.texParameteri(CX.TEXTURE_2D, CX.TEXTURE_COMPARE_MODE, CX.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), XX._comparisonFunction = RX
      }
      createInstancesBuffer(XX) {
        const RX = this._gl.createBuffer();
        if (!RX) throw new Error("Unable to create instance buffer");
        const CX = new LX.b(RX);
        return CX.dh = XX, this.bindArrayBuffer(CX), this._gl.bufferData(this._gl.ARRAY_BUFFER, XX, this._gl.DYNAMIC_DRAW), CX.references = 1, CX
      }
      deleteInstancesBuffer(XX) {
        this._gl.deleteBuffer(XX)
      }
      async _clientWaitAsync(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const fX = this._gl;
        return await new Promise(((aX, nX) => {
          (0, QX.f)((() => {
            const CX = fX.clientWaitSync(XX, RX, 0);
            if (CX == fX.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return CX != fX.TIMEOUT_EXPIRED
          }), aX, nX, CX)
        }))
      }
      _readPixelsAsync(XX, RX, CX, fX, aX, nX, AX) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const oX = this._gl,
          iX = oX.createBuffer();
        oX.bindBuffer(oX.PIXEL_PACK_BUFFER, iX), oX.bufferData(oX.PIXEL_PACK_BUFFER, AX.byteLength, oX.STREAM_READ), oX.readPixels(XX, RX, CX, fX, aX, nX, 0), oX.bindBuffer(oX.PIXEL_PACK_BUFFER, null);
        const LX = oX.fenceSync(oX.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return LX ? (oX.flush(), this._clientWaitAsync(LX, 0, 10).then((() => (oX.deleteSync(LX), oX.bindBuffer(oX.PIXEL_PACK_BUFFER, iX), oX.getBufferSubData(oX.PIXEL_PACK_BUFFER, 0, AX), oX.bindBuffer(oX.PIXEL_PACK_BUFFER, null), oX.deleteBuffer(iX), AX)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(XX, RX) {
            1 === aX.b.Instances.length && hX.e.audioEngine && (hX.e.audioEngine.dispose(), hX.e.audioEngine = null);
            const CX = XX.getHostWindow();
            CX && "function" === typeof CX.removeEventListener && (CX.removeEventListener("blur", XX._onBlur), CX.removeEventListener("focus", XX._onFocus)), RX && (RX.removeEventListener("focus", XX._onCanvasFocus), RX.removeEventListener("blur", XX._onCanvasBlur), RX.removeEventListener("pointerout", XX._onCanvasPointerOut), RX.removeEventListener("contextmenu", XX._onCanvasContextMenu)), (0, PX.g)() && (document.removeEventListener("fullscreenchange", XX._onFullscreenChange), document.removeEventListener("mozfullscreenchange", XX._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", XX._onFullscreenChange), document.removeEventListener("msfullscreenchange", XX._onFullscreenChange), document.removeEventListener("pointerlockchange", XX._onPointerLockChange), document.removeEventListener("mspointerlockchange", XX._onPointerLockChange), document.removeEventListener("mozpointerlockchange", XX._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", XX._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    jX.ALPHA_DISABLE = 0, jX.ALPHA_ADD = 1, jX.ALPHA_COMBINE = 2, jX.ALPHA_SUBTRACT = 3, jX.ALPHA_MULTIPLY = 4, jX.ALPHA_MAXIMIZED = 5, jX.ALPHA_ONEONE = 6, jX.ALPHA_PREMULTIPLIED = 7, jX.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, jX.ALPHA_INTERPOLATE = 9, jX.ALPHA_SCREENMODE = 10, jX.DELAYLOADSTATE_NONE = 0, jX.DELAYLOADSTATE_LOADED = 1, jX.DELAYLOADSTATE_LOADING = 2, jX.DELAYLOADSTATE_NOTLOADED = 4, jX.NEVER = 512, jX.ALWAYS = 519, jX.LESS = 513, jX.EQUAL = 514, jX.LEQUAL = 515, jX.GREATER = 516, jX.GEQUAL = 518, jX.NOTEQUAL = 517, jX.KEEP = 7680, jX.REPLACE = 7681, jX.INCR = 7682, jX.DECR = 7683, jX.INVERT = 5386, jX.INCR_WRAP = 34055, jX.DECR_WRAP = 34056, jX.TEXTURE_CLAMP_ADDRESSMODE = 0, jX.TEXTURE_WRAP_ADDRESSMODE = 1, jX.TEXTURE_MIRROR_ADDRESSMODE = 2, jX.TEXTUREFORMAT_ALPHA = 0, jX.TEXTUREFORMAT_LUMINANCE = 1, jX.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, jX.TEXTUREFORMAT_RGB = 4, jX.TEXTUREFORMAT_RGBA = 5, jX.TEXTUREFORMAT_RED = 6, jX.TEXTUREFORMAT_R = 6, jX.TEXTUREFORMAT_R16_UNORM = 33322, jX.TEXTUREFORMAT_RG16_UNORM = 33324, jX.TEXTUREFORMAT_RGB16_UNORM = 32852, jX.TEXTUREFORMAT_RGBA16_UNORM = 32859, jX.TEXTUREFORMAT_R16_SNORM = 36760, jX.TEXTUREFORMAT_RG16_SNORM = 36761, jX.TEXTUREFORMAT_RGB16_SNORM = 36762, jX.TEXTUREFORMAT_RGBA16_SNORM = 36763, jX.TEXTUREFORMAT_RG = 7, jX.TEXTUREFORMAT_RED_INTEGER = 8, jX.TEXTUREFORMAT_R_INTEGER = 8, jX.TEXTUREFORMAT_RG_INTEGER = 9, jX.TEXTUREFORMAT_RGB_INTEGER = 10, jX.TEXTUREFORMAT_RGBA_INTEGER = 11, jX.TEXTURETYPE_UNSIGNED_BYTE = 0, jX.TEXTURETYPE_UNSIGNED_INT = 0, jX.TEXTURETYPE_FLOAT = 1, jX.TEXTURETYPE_HALF_FLOAT = 2, jX.TEXTURETYPE_BYTE = 3, jX.TEXTURETYPE_SHORT = 4, jX.TEXTURETYPE_UNSIGNED_SHORT = 5, jX.TEXTURETYPE_INT = 6, jX.TEXTURETYPE_UNSIGNED_INTEGER = 7, jX.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, jX.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, jX.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, jX.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, jX.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, jX.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, jX.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, jX.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, jX.TEXTURE_NEAREST_SAMPLINGMODE = 1, jX.TEXTURE_BILINEAR_SAMPLINGMODE = 2, jX.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, jX.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, jX.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, jX.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, jX.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, jX.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, jX.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, jX.TEXTURE_NEAREST_LINEAR = 7, jX.TEXTURE_NEAREST_NEAREST = 1, jX.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, jX.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, jX.TEXTURE_LINEAR_LINEAR = 2, jX.TEXTURE_LINEAR_NEAREST = 12, jX.TEXTURE_EXPLICIT_MODE = 0, jX.TEXTURE_SPHERICAL_MODE = 1, jX.TEXTURE_PLANAR_MODE = 2, jX.TEXTURE_CUBIC_MODE = 3, jX.TEXTURE_PROJECTION_MODE = 4, jX.TEXTURE_SKYBOX_MODE = 5, jX.TEXTURE_INVCUBIC_MODE = 6, jX.TEXTURE_EQUIRECTANGULAR_MODE = 7, jX.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, jX.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, jX.SCALEMODE_FLOOR = 1, jX.SCALEMODE_NEAREST = 2, jX.SCALEMODE_CEILING = 3
  },
  41953: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(41922);
    class aX {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(XX) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = XX, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, XX && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, fX.c)(XX.format))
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
      getBaseArrayLayer(XX) {
        if (!this._textures) return -1;
        const RX = this._textures[XX],
          CX = this._layerIndices?.[XX] ?? 0,
          fX = this._faceIndices?.[XX] ?? 0;
        return RX.isCube ? 6 * CX + fX : RX.is3D ? 0 : CX
      }
      get samples() {
        return this._samples
      }
      setSamples(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === XX && !CX) return XX;
        const fX = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, XX, RX) : this._engine.updateRenderTargetTextureSampleCount(this, XX);
        return this._samples = XX, fX
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(XX, RX, CX, fX, aX) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = XX, this._isCube = RX, this._size = CX, this._engine = fX, this._depthStencilTexture = null, this.label = aX
      }
      setTextures(XX) {
        Array.isArray(XX) ? this._textures = XX : this._textures = XX ? [XX] : null
      }
      setTexture(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[RX] !== XX && (this._textures[RX] && CX && this._textures[RX].dispose(), this._textures[RX] = XX)
      }
      setLayerAndFaceIndices(XX, RX) {
        this._layerIndices = XX, this._faceIndices = RX
      }
      setLayerAndFaceIndex() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== RX && RX >= 0 && (this._layerIndices[XX] = RX), void 0 !== CX && CX >= 0 && (this._faceIndices[XX] = CX)
      }
      createDepthStencilTexture() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = CX, this._depthStencilTextureLabel = nX, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: RX,
          comparisonFunction: XX,
          generateStencil: CX,
          isCube: this._isCube,
          samples: fX,
          depthTextureFormat: aX,
          label: nX
        }, this), this._depthStencilTexture
      }
      _shareDepth(XX) {
        this.shareDepth(XX)
      }
      shareDepth(XX) {
        this._depthStencilTexture && (XX._depthStencilTexture && XX._depthStencilTexture.dispose(), XX._depthStencilTexture = this._depthStencilTexture, XX._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(XX) {
        this.texture && this.texture._swapAndDie(XX), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let XX = null;
        if (this._isMulti) {
          const RX = this.textures;
          if (RX && RX.length > 0) {
            let CX = !1,
              fX = RX.length,
              aX = -1;
            const nX = RX[RX.length - 1]._source;
            14 !== nX && 12 !== nX || (CX = !0, aX = RX[RX.length - 1].format, fX--);
            const AX = [],
              oX = [],
              iX = [],
              LX = [],
              cX = [],
              dX = [],
              hX = [],
              PX = {};
            for (let XX = 0; XX < fX; ++XX) {
              const CX = RX[XX];
              AX.push(CX.samplingMode), oX.push(CX.type), iX.push(CX.format);
              void 0 !== PX[CX.uniqueId] ? (LX.push(-1), hX.push(0)) : (PX[CX.uniqueId] = XX, CX.is2DArray ? (LX.push(35866), hX.push(CX.depth)) : CX.isCube ? (LX.push(34067), hX.push(0)) : CX.is3D ? (LX.push(32879), hX.push(CX.depth)) : (LX.push(3553), hX.push(0))), this._faceIndices && cX.push(this._faceIndices[XX] ?? 0), this._layerIndices && dX.push(this._layerIndices[XX] ?? 0)
            }
            const GX = {
                samplingModes: AX,
                generateMipMaps: RX[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: CX,
                depthTextureFormat: aX,
                types: oX,
                formats: iX,
                ioX: fX,
                targetTypes: LX,
                faceIndex: cX,
                layerIndex: dX,
                layerCounts: hX,
                label: this.label
              },
              NX = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            XX = this._engine.createMultipleRenderTarget(NX, GX);
            for (let eX = 0; eX < fX; ++eX) {
              if (-1 !== LX[eX]) continue;
              const CX = PX[RX[eX].uniqueId];
              XX.setTexture(XX.textures[CX], eX)
            }
          }
        } else {
          const RX = {};
          if (RX.generateDepthBuffer = this._generateDepthBuffer, RX.generateMipMaps = this.texture?.generateMipMaps ?? !1, RX.generateStencilBuffer = this._generateStencilBuffer, RX.samplingMode = this.texture?.samplingMode, RX.type = this.texture?.type, RX.format = this.texture?.format, RX.noColorAttachment = !this._textures, RX.label = this.label, this.isCube) XX = this._engine.createRenderTargetCubeTexture(this.width, RX);
          else {
            const CX = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            XX = this._engine.createRenderTargetTexture(CX, RX)
          }
          XX.texture && (XX.texture.isReady = !0)
        }
        return XX
      }
      _swapRenderTargetWrapper(XX) {
        if (this._textures && XX._textures)
          for (let RX = 0; RX < this._textures.length; ++RX) this._textures[RX]._swapAndDie(XX._textures[RX], !1), XX._textures[RX].isReady = !0;
        this._depthStencilTexture && XX._depthStencilTexture && (this._depthStencilTexture._swapAndDie(XX._depthStencilTexture), XX._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const XX = this._cloneRenderTargetWrapper();
        if (XX) {
          if (this._depthStencilTexture) {
            const RX = this._depthStencilTexture.samplingMode,
              CX = this._depthStencilTexture.format,
              fX = 2 === RX || 3 === RX || 11 === RX;
            XX.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, fX, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, CX, this._depthStencilTextureLabel)
          }
          this.samples > 1 && XX.setSamples(this.samples), XX._swapRenderTargetWrapper(this), XX.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let XX = 0; XX < this._textures.length; ++XX) this._textures[XX].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  42398: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      static get ForceFullSceneLoadingForIncremental() {
        return fX._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(XX) {
        fX._ForceFullSceneLoadingForIncremental = XX
      }
      static get ShowLoadingScreen() {
        return fX._ShowLoadingScreen
      }
      static set ShowLoadingScreen(XX) {
        fX._ShowLoadingScreen = XX
      }
      static get loggingLevel() {
        return fX._LoggingLevel
      }
      static set loggingLevel(XX) {
        fX._LoggingLevel = XX
      }
      static get CleanBoneMatrixWeights() {
        return fX._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(XX) {
        fX._CleanBoneMatrixWeights = XX
      }
    }
    fX._ForceFullSceneLoadingForIncremental = !1, fX._ShowLoadingScreen = !0, fX._CleanBoneMatrixWeights = !1, fX._LoggingLevel = 0
  },
  42054: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(40278);
    const aX = new Map;

    function nX(XX, RX) {
      (function(XX) {
        return aX.delete(XX)
      })(XX) && fX.e.Warn(`Extension with the name '${XX}' already exists`), aX.set(XX, RX)
    }

    function AX(XX, RX) {
      "image/ktx" !== RX && "image/ktx2" !== RX || (XX = ".ktx"), aX.has(XX) || (XX.endsWith(".ies") && nX(".ies", (async () => await CX.e(628).then((() => CX(54165))).then((XX => new XX._IESTextureLoader)))), XX.endsWith(".dds") && nX(".dds", (async () => await CX.e(626).then((() => CX(54173))).then((XX => new XX._DDSTextureLoader)))), XX.endsWith(".basis") && nX(".basis", (async () => await CX.e(629).then((() => CX(54180))).then((XX => new XX._BasisTextureLoader)))), XX.endsWith(".env") && nX(".env", (async () => await Promise.all([CX.e(630), CX.e(627)]).then((() => CX(54183))).then((XX => new XX._ENVTextureLoader)))), XX.endsWith(".hdr") && nX(".hdr", (async () => await CX.e(631).then((() => CX(54235))).then((XX => new XX._HDRTextureLoader)))), (XX.endsWith(".ktx") || XX.endsWith(".ktx2")) && (nX(".ktx", (async () => await CX.e(632).then((() => CX(54242))).then((XX => new XX._KTXTextureLoader)))), nX(".ktx2", (async () => await CX.e(632).then((() => CX(54242))).then((XX => new XX._KTXTextureLoader))))), XX.endsWith(".tga") && nX(".tga", (async () => await CX.e(633).then((() => CX(54256))).then((XX => new XX._TGATextureLoader)))), XX.endsWith(".exr") && nX(".exr", (async () => await CX.e(634).then((() => CX(54263))).then((XX => new XX._ExrTextureLoader)))));
      const fX = aX.get(XX);
      return fX ? Promise.resolve(fX(RX)) : null
    }
  },
  42424: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => LX
    });
    var fX = CX(42258),
      aX = CX(41997),
      nX = CX(38593);
    class AX extends fX.e {
      get nXX() {
        return this._subMaterials
      }
      set nXX(XX) {
        this._subMaterials = XX, this._hookArray(XX)
      }
      getChildren() {
        return this.nXX
      }
      constructor(XX, RX) {
        super(XX, RX, !0), this._waitingSubMaterialsUniqueIds = [], this.Bx().addMultiMaterial(this), this.nXX = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(XX) {
        var RX = this;
        const CX = XX.push;
        XX.push = function() {
          for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
          const AX = CX.apply(XX, aX);
          return RX._markAllSubMeshesAsTexturesDirty(), AX
        };
        const fX = XX.splice;
        XX.splice = (RX, CX) => {
          const aX = fX.call(XX, RX, CX ?? XX.length);
          return this._markAllSubMeshesAsTexturesDirty(), aX
        }
      }
      getSubMaterial(XX) {
        return XX < 0 || XX >= this.nXX.length ? this.Bx().defaultMaterial : this.nXX[XX]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.nXX.map((XX => XX ? XX.getActiveTextures() : [])))
      }
      hasTexture(XX) {
        if (super.hasTexture(XX)) return !0;
        for (let RX = 0; RX < this.nXX.length; RX++)
          if (this.nXX[RX]?.hasTexture(XX)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(XX, RX, CX) {
        for (let fX = 0; fX < this.nXX.length; fX++) {
          const aX = this.nXX[fX];
          if (aX) {
            if (aX._storeEffectOnSubMeshes) {
              if (!aX.isReadyForSubMesh(XX, RX, CX)) return !1;
              continue
            }
            if (!aX.isReady(XX)) return !1
          }
        }
        return !0
      }
      clone(XX, RX) {
        const CX = new AX(XX, this.Bx());
        for (let fX = 0; fX < this.nXX.length; fX++) {
          let aX;
          const nX = this.nXX[fX];
          aX = RX && nX ? nX.clone(XX + "-" + nX.name) : this.nXX[fX], CX.nXX.push(aX)
        }
        return CX
      }
      serialize() {
        const XX = {};
        XX.name = this.name, XX.id = this.id, XX.uniqueId = this.uniqueId, aX.b && (XX.tags = aX.b.GetTags(this)), XX.materialsUniqueIds = [], XX.materials = [];
        for (let RX = 0; RX < this.nXX.length; RX++) {
          const CX = this.nXX[RX];
          CX ? (XX.materialsUniqueIds.push(CX.uniqueId), XX.materials.push(CX.id)) : (XX.materialsUniqueIds.push(null), XX.materials.push(null))
        }
        return XX
      }
      dispose(XX, RX, CX) {
        const fX = this.Bx();
        if (!fX) return;
        if (CX)
          for (let nX = 0; nX < this.nXX.length; nX++) {
            const CX = this.nXX[nX];
            CX && CX.dispose(XX, RX)
          }
        const aX = fX.multiMaterials.indexOf(this);
        aX >= 0 && fX.multiMaterials.splice(aX, 1), super.dispose(XX, RX)
      }
    }
    let oX = !1;

    function iX(XX, RX) {
      const CX = new AX(XX.name, RX);
      if (CX.id = XX.id, CX._loadedUniqueId = XX.uniqueId, aX.b && aX.b.AddTagsTo(CX, XX.tags), XX.materialsUniqueIds) CX._waitingSubMaterialsUniqueIds = XX.materialsUniqueIds;
      else
        for (const fX of XX.materials) CX.nXX.push(RX.getLastMaterialById(fX));
      return CX
    }

    function LX() {
      oX || (oX = !0, AX.ParseMultiMaterial = iX, (0, nX.f)("BABYLON.MultiMaterial", AX))
    }
  },
  42190: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX, aX, nX = CX(38547);
    ! function(XX) {
      XX[XX.LOCAL = 0] = "LOCAL", XX[XX.WORLD = 1] = "WORLD", XX[XX.BONE = 2] = "BONE"
    }(fX || (fX = {}));
    class AX {}
    AX.X = new nX.r(1, 0, 0), AX.Y = new nX.r(0, 1, 0), AX.Z = new nX.r(0, 0, 1),
      function(XX) {
        XX[XX.X = 0] = "X", XX[XX.Y = 1] = "Y", XX[XX.Z = 2] = "Z"
      }(aX || (aX = {}))
  },
  41958: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      c: () => LX
    });
    var fX = CX(38547);
    const aX = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      nX = [() => 1, XX => XX.y, XX => XX.z, XX => XX.x, XX => XX.x * XX.y, XX => XX.y * XX.z, XX => 3 * XX.z * XX.z - 1, XX => XX.x * XX.z, XX => XX.x * XX.x - XX.y * XX.y],
      AX = (XX, RX) => aX[XX] * nX[XX](RX),
      oX = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class iX {
      constructor() {
        this.preScaled = !1, this.l00 = fX.r.Zero(), this.l1_1 = fX.r.Zero(), this.l10 = fX.r.Zero(), this.l11 = fX.r.Zero(), this.l2_2 = fX.r.Zero(), this.l2_1 = fX.r.Zero(), this.l20 = fX.r.Zero(), this.l21 = fX.r.Zero(), this.l22 = fX.r.Zero()
      }
      addLight(XX, RX, CX) {
        fX.m.tG[0].set(RX.r, RX.g, RX.b);
        const aX = fX.m.tG[0],
          nX = fX.m.tG[1];
        aX.scaleToRef(CX, nX), nX.scaleToRef(AX(0, XX), fX.m.tG[2]), this.l00.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(1, XX), fX.m.tG[2]), this.l1_1.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(2, XX), fX.m.tG[2]), this.l10.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(3, XX), fX.m.tG[2]), this.l11.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(4, XX), fX.m.tG[2]), this.l2_2.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(5, XX), fX.m.tG[2]), this.l2_1.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(6, XX), fX.m.tG[2]), this.l20.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(7, XX), fX.m.tG[2]), this.l21.addInPlace(fX.m.tG[2]), nX.scaleToRef(AX(8, XX), fX.m.tG[2]), this.l22.addInPlace(fX.m.tG[2])
      }
      scaleInPlace(XX) {
        this.l00.scaleInPlace(XX), this.l1_1.scaleInPlace(XX), this.l10.scaleInPlace(XX), this.l11.scaleInPlace(XX), this.l2_2.scaleInPlace(XX), this.l2_1.scaleInPlace(XX), this.l20.scaleInPlace(XX), this.l21.scaleInPlace(XX), this.l22.scaleInPlace(XX)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(oX[0]), this.l1_1.scaleInPlace(oX[1]), this.l10.scaleInPlace(oX[2]), this.l11.scaleInPlace(oX[3]), this.l2_2.scaleInPlace(oX[4]), this.l2_1.scaleInPlace(oX[5]), this.l20.scaleInPlace(oX[6]), this.l21.scaleInPlace(oX[7]), this.l22.scaleInPlace(oX[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(aX[0]), this.l1_1.scaleInPlace(aX[1]), this.l10.scaleInPlace(aX[2]), this.l11.scaleInPlace(aX[3]), this.l2_2.scaleInPlace(aX[4]), this.l2_1.scaleInPlace(aX[5]), this.l20.scaleInPlace(aX[6]), this.l21.scaleInPlace(aX[7]), this.l22.scaleInPlace(aX[8])
      }
      updateFromArray(XX) {
        return fX.r.FromArrayToRef(XX[0], 0, this.l00), fX.r.FromArrayToRef(XX[1], 0, this.l1_1), fX.r.FromArrayToRef(XX[2], 0, this.l10), fX.r.FromArrayToRef(XX[3], 0, this.l11), fX.r.FromArrayToRef(XX[4], 0, this.l2_2), fX.r.FromArrayToRef(XX[5], 0, this.l2_1), fX.r.FromArrayToRef(XX[6], 0, this.l20), fX.r.FromArrayToRef(XX[7], 0, this.l21), fX.r.FromArrayToRef(XX[8], 0, this.l22), this
      }
      updateFromFloatsArray(XX) {
        return fX.r.FromFloatsToRef(XX[0], XX[1], XX[2], this.l00), fX.r.FromFloatsToRef(XX[3], XX[4], XX[5], this.l1_1), fX.r.FromFloatsToRef(XX[6], XX[7], XX[8], this.l10), fX.r.FromFloatsToRef(XX[9], XX[10], XX[11], this.l11), fX.r.FromFloatsToRef(XX[12], XX[13], XX[14], this.l2_2), fX.r.FromFloatsToRef(XX[15], XX[16], XX[17], this.l2_1), fX.r.FromFloatsToRef(XX[18], XX[19], XX[20], this.l20), fX.r.FromFloatsToRef(XX[21], XX[22], XX[23], this.l21), fX.r.FromFloatsToRef(XX[24], XX[25], XX[26], this.l22), this
      }
      static FromArray(XX) {
        return (new iX).updateFromArray(XX)
      }
      static FromPolynomial(XX) {
        const RX = new iX;
        return RX.l00 = XX.xx.scale(.376127).add(XX.yy.scale(.376127)).add(XX.zz.scale(.376126)), RX.l1_1 = XX.y.scale(.977204), RX.l10 = XX.z.scale(.977204), RX.l11 = XX.x.scale(.977204), RX.l2_2 = XX.xy.scale(1.16538), RX.l2_1 = XX.yz.scale(1.16538), RX.l20 = XX.zz.scale(1.34567).subtract(XX.xx.scale(.672834)).subtract(XX.yy.scale(.672834)), RX.l21 = XX.zx.scale(1.16538), RX.l22 = XX.xx.scale(1.16538).subtract(XX.yy.scale(1.16538)), RX.l1_1.scaleInPlace(-1), RX.l11.scaleInPlace(-1), RX.l2_1.scaleInPlace(-1), RX.l21.scaleInPlace(-1), RX.scaleInPlace(Math.PI), RX
      }
    }
    class LX {
      constructor() {
        this.x = fX.r.Zero(), this.y = fX.r.Zero(), this.z = fX.r.Zero(), this.xx = fX.r.Zero(), this.yy = fX.r.Zero(), this.zz = fX.r.Zero(), this.xy = fX.r.Zero(), this.yz = fX.r.Zero(), this.zx = fX.r.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = iX.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(XX) {
        fX.m.tG[0].LXX(XX.r, XX.g, XX.b);
        const RX = fX.m.tG[0];
        this.xx.addInPlace(RX), this.yy.addInPlace(RX), this.zz.addInPlace(RX)
      }
      scaleInPlace(XX) {
        this.x.scaleInPlace(XX), this.y.scaleInPlace(XX), this.z.scaleInPlace(XX), this.xx.scaleInPlace(XX), this.yy.scaleInPlace(XX), this.zz.scaleInPlace(XX), this.yz.scaleInPlace(XX), this.zx.scaleInPlace(XX), this.xy.scaleInPlace(XX)
      }
      updateFromHarmonics(XX) {
        return this._harmonics = XX, this.x.YV(XX.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.YV(XX.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.YV(XX.l10), this.z.scaleInPlace(1.02333), this.xx.YV(XX.l00), fX.m.tG[0].YV(XX.l20).scaleInPlace(.247708), fX.m.tG[1].YV(XX.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).QaX(fX.m.tG[0]).addInPlace(fX.m.tG[1]), this.yy.YV(XX.l00), this.yy.scaleInPlace(.886277).QaX(fX.m.tG[0]).QaX(fX.m.tG[1]), this.zz.YV(XX.l00), fX.m.tG[0].YV(XX.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(fX.m.tG[0]), this.yz.YV(XX.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.YV(XX.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.YV(XX.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(XX) {
        return (new LX).updateFromHarmonics(XX)
      }
      static FromArray(XX) {
        const RX = new LX;
        return fX.r.FromArrayToRef(XX[0], 0, RX.x), fX.r.FromArrayToRef(XX[1], 0, RX.y), fX.r.FromArrayToRef(XX[2], 0, RX.z), fX.r.FromArrayToRef(XX[3], 0, RX.xx), fX.r.FromArrayToRef(XX[4], 0, RX.yy), fX.r.FromArrayToRef(XX[5], 0, RX.zz), fX.r.FromArrayToRef(XX[6], 0, RX.yz), fX.r.FromArrayToRef(XX[7], 0, RX.zx), fX.r.FromArrayToRef(XX[8], 0, RX.xy), RX
      }
    }
  },
  42414: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => UX,
      g: () => xX
    });
    var fX = CX(41969),
      aX = CX(38580),
      nX = CX(38547),
      AX = CX(42111),
      oX = CX(42393),
      iX = CX(42419),
      LX = CX(42108),
      cX = CX(42279),
      dX = CX(42100);
    class hX {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new nX.r(0, 0, 0), this._diffPositionForCollisions = new nX.r(0, 0, 0), this._collisionResponse = !0
      }
    }
    var PX, GX, NX, eX = CX(41861),
      bX = CX(42047),
      QX = CX(42287),
      TX = CX(38664),
      uX = CX(38552),
      jX = CX(42190),
      SX = CX(40278),
      zX = CX(41975),
      WX = CX(41880),
      ZX = CX(38593);

    function JX(XX, RX) {
      return XX - Math.floor(XX / RX) * RX
    }

    function pX(XX, RX, CX) {
      XX instanceof Float32Array ? nX.b.FromArrayToRef(XX, RX, CX) : CX.LXX((0, bX.c)(XX[RX]), (0, bX.c)(XX[RX + 1]), (0, bX.c)(XX[RX + 2]), (0, bX.c)(XX[RX + 3]), (0, bX.c)(XX[RX + 4]), (0, bX.c)(XX[RX + 5]), (0, bX.c)(XX[RX + 6]), (0, bX.c)(XX[RX + 7]), (0, bX.c)(XX[RX + 8]), (0, bX.c)(XX[RX + 9]), (0, bX.c)(XX[RX + 10]), (0, bX.c)(XX[RX + 11]), (0, bX.c)(XX[RX + 12]), (0, bX.c)(XX[RX + 13]), (0, bX.c)(XX[RX + 14]), (0, bX.c)(XX[RX + 15]))
    }

    function BX(XX, RX, CX, fX, aX, oX, iX, LX, cX) {
      const dX = CX.texture,
        hX = dX?.getInternalTexture(),
        PX = hX?._bufferView;
      if (!(PX instanceof Float32Array) && !(PX instanceof Uint16Array)) return SX.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const GX = dX.getSize(),
        NX = function(XX, RX) {
          const CX = XX.y - XX.x + 1,
            fX = RX * XX.w / CX,
            aX = fX < 1 ? 0 : 1,
            nX = CX - aX;
          let AX = JX(fX - Math.floor(fX), 1) * nX;
          return AX = JX(AX + XX.z, nX), Math.floor(AX) + XX.x + aX
        }(fX, CX.time);
      if (!isFinite(NX) || NX < 0 || NX >= GX.height) return SX.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const eX = nX.m.tG[0],
        bX = nX.m.Matrix[0],
        QX = nX.m.Matrix[1],
        TX = NX * GX.width * 4,
        uX = RX === AX.i.NormalKind ? nX.r.TransformNormalFromFloatsToRef : nX.r.TransformCoordinatesFromFloatsToRef;
      for (let nX = 0, AX = 0; nX < XX.length; nX += 3, AX += 4) {
        let RX, CX;
        for (bX.reset(), RX = 0; RX < 4 && RX < cX; RX++) CX = oX[AX + RX], CX > 0 && (pX(PX, TX + 16 * Math.floor(aX[AX + RX]), QX), QX.scaleAndAddToRef(CX, bX));
        if (iX && LX)
          for (RX = 0; RX < 4 && RX + 4 < cX; RX++) CX = LX[AX + RX], CX > 0 && (pX(PX, TX + 16 * Math.floor(iX[AX + RX]), QX), QX.scaleAndAddToRef(CX, bX));
        uX(XX[nX], XX[nX + 1], XX[nX + 2], bX, eX), eX.toArray(XX, nX)
      }
      return !0
    }
    class VX {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = nX.r.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class MX {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new VX, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new hX, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let UX = (() => {
        var XX;
        let RX, hX = iX.g,
          PX = [];
        return XX = class extends hX {
          static get BILLBOARDMODE_NONE() {
            return iX.g.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return iX.g.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return iX.g.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return iX.g.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return iX.g.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return iX.g.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(XX) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = XX
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(XX) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = XX
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(XX) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = XX
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(XX) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = XX
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(XX) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = XX
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(XX) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== XX && (this._internalAbstractMeshDataInfo._morphTargetManager = XX, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(XX) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== XX && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = XX, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(XX) {
            return !!super._updateNonUniformScalingState(XX) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(XX) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = XX
          }
          set rh(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(XX)
          }
          set onCollisionPositionChange(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(XX)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(XX) {
            if (this._internalAbstractMeshDataInfo._visibility === XX) return;
            const RX = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = XX, (1 === RX && 1 !== XX || 1 !== RX && 1 === XX) && this._markSubMeshesAsDirty((XX => {
              XX.markAsMiscDirty(), XX.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(XX) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = XX
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(XX) {
            this._internalAbstractMeshDataInfo._renderingGroupId = XX
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(XX) {
            if (!Number.isInteger(XX) || XX < 0 || XX > 255 || 0 !== XX && 0 === (63 & XX)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = XX
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(XX) {
            this._setMaterial(XX)
          }
          _setMaterial(XX) {
            this._internalAbstractMeshDataInfo._material !== XX && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = XX, XX && XX.meshMap && (XX.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.yJ && (this.resetDrawCache(void 0, null == XX), this._unBindEffect()))
          }
          getMaterialForRenderPass(XX) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[XX]
          }
          setMaterialForRenderPass(XX, RX) {
            this.resetDrawCache(XX), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const CX = this._internalAbstractMeshDataInfo._materialForRenderPass[XX];
            CX?.meshMap?.[this.uniqueId] && (CX.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[XX] = RX, RX && RX.meshMap && (RX.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(XX) {
            this._internalAbstractMeshDataInfo._receiveShadows !== XX && (this._internalAbstractMeshDataInfo._receiveShadows = XX, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(XX) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== XX && (this._internalAbstractMeshDataInfo._hasVertexAlpha = XX, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(XX) {
            this._internalAbstractMeshDataInfo._useVertexColors !== XX && (this._internalAbstractMeshDataInfo._useVertexColors = XX, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(XX) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== XX && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = XX, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(XX) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== XX && (this._internalAbstractMeshDataInfo._numBoneInfluencers = XX, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(XX) {
            this._internalAbstractMeshDataInfo._applyFog !== XX && (this._internalAbstractMeshDataInfo._applyFog = XX, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(XX) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = XX
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(XX) {
            XX !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = XX, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(XX) ? -1 : XX
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = XX
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(XX) ? -1 : XX
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = XX
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(XX) {
            const RX = this._internalAbstractMeshDataInfo._skeleton;
            RX && RX.needInitialSkinMatrix && RX._unregisterMeshWithPoseMatrix(this), XX && XX.needInitialSkinMatrix && XX._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = XX, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(RX) {
            var CX;
            let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(RX, fX, !1), CX = this, this._internalAbstractMeshDataInfo = new MX, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = XX.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new aX.d, this.onCollisionPositionChangeObservable = new aX.d, this.onMaterialChangedObservable = new aX.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.ne = XX.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = TX.b.Red(), this.outlineWidth = .02, this.overlayColor = TX.b.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.EG = !1, this.XN = !1, this.actionManager = null, this.ellipsoid = new nX.r(.5, 1, .5), this.ellipsoidOffset = new nX.r(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new TX.d(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                Py: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new aX.d, this._onCollisionPositionChange = function(XX, RX) {
                let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                RX.subtractToRef(CX._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, CX._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), CX._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > WX.e.CollisionsEpsilon && CX.position.addInPlace(CX._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), fX && CX.onCollideObservable.notifyObservers(fX), CX.onCollisionPositionChangeObservable.notifyObservers(CX.position)
              }, fX = this.Bx(), this.layerMask = fX.defaultRenderableLayerMask, fX.AaX(this), this._resyncLightSources(), this._uniformBuffer = new dX.e(this.Bx().gG(), void 0, void 0, RX, !this.Bx().gG().isWebGPU), this._buildUniformLayout(), fX.performancePriority) {
              case 2:
                this.XN = !0;
              case 1:
                this.EG = !0, this.ne = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(XX) {
            const RX = this._uniformBuffer;
            RX.I9("world", XX), RX.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), RX.update()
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
          toString(XX) {
            let RX = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            RX += ", # of submeshes: " + (this.yJ ? this.yJ.length : 0);
            const CX = this._internalAbstractMeshDataInfo._skeleton;
            return CX && (RX += ", skeleton: " + CX.name), XX && (RX += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], RX += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.Py ? "YES" : "NO")), RX
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== iX.g.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(XX) {
            let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (RX || this.actionManager.isRecursive)) {
              if (!XX) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(XX)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(XX, !1) : null
          }
          _releaseRenderPassId(XX) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.yJ) {
              for (const XX of this.yJ) XX._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const XX of this.Bx().lights) XX.isEnabled() && XX.canAffectMesh(this) && this._lightSources.push(XX);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(XX) {
            const RX = XX.isEnabled() && XX.canAffectMesh(this),
              CX = this._lightSources.indexOf(XX);
            let fX = !1;
            if (-1 === CX) {
              if (!RX) return;
              this._lightSources.push(XX)
            } else {
              if (RX) return;
              fX = !0, this._lightSources.splice(CX, 1)
            }
            this._markSubMeshesAsLightDirty(fX)
          }
          _unBindEffect() {
            for (const XX of this.yJ) XX.setEffect(null)
          }
          _removeLightSource(XX, RX) {
            const CX = this._lightSources.indexOf(XX); - 1 !== CX && (this._lightSources.splice(CX, 1), this._markSubMeshesAsLightDirty(RX))
          }
          _markSubMeshesAsDirty(XX) {
            if (this.yJ)
              for (const RX of this.yJ)
                for (let CX = 0; CX < RX._drawWrappers.length; ++CX) {
                  const fX = RX._drawWrappers[CX];
                  fX && fX.defines && fX.defines.markAllAsDirty && XX(fX.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((RX => RX.markAsLightDirty(XX)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((XX => XX.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((XX => XX.markAsMiscDirty()))
          }
          XCX(XX) {
            return this._currentRenderId = Number.MAX_VALUE, super.XCX(XX), this._isDirty = !0, this
          }
          resetDrawCache(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.yJ)
              for (const CX of this.yJ) CX.resetDrawCache(XX, RX)
          }
          get isBlocked() {
            return !1
          }
          getLOD(XX) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          laX() {
            return null
          }
          getVerticesData(XX) {
            return null
          }
          setVerticesData(XX, RX, CX, fX) {
            return this
          }
          updateVerticesData(XX, RX, CX, fX) {
            return this
          }
          setIndices(XX, RX) {
            return this
          }
          isVerticesDataPresent(XX) {
            return !1
          }
          Zk() {
            return this._masterMesh ? this._masterMesh.Zk() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.Zk()
          }
          setBoundingInfo(XX) {
            return this._boundingInfo = XX, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(XX, RX, CX) {
            return this._boundingInfo = new cX.b(XX, RX, CX), this._boundingInfo
          }
          normalizeToUnitCube() {
            let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(XX, RX, CX)
          }
          get useBones() {
            return this.skeleton && this.Bx().skeletonsEnabled && this.isVerticesDataPresent(AX.i.MatricesIndicesKind) && this.isVerticesDataPresent(AX.i.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(XX) {}
          _activate(XX, RX) {
            return this._renderId = XX, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === iX.g.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get Ix() {
            return !1
          }
          get HaX() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(XX, RX, CX) {
            return this.position.addInPlace(this.calcMovePOV(XX, RX, CX)), this
          }
          calcMovePOV(XX, RX, CX) {
            const fX = new nX.b;
            (this.rotationQuaternion ? this.rotationQuaternion : nX.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(fX);
            const aX = nX.r.Zero(),
              AX = this.definedFacingForward ? -1 : 1;
            return nX.r.TransformCoordinatesFromFloatsToRef(XX * AX, RX, CX * AX, fX, aX), aX
          }
          rotatePOV(XX, RX, CX) {
            return this.rotation.addInPlace(this.calcRotatePOV(XX, RX, CX)), this
          }
          calcRotatePOV(XX, RX, CX) {
            const fX = this.definedFacingForward ? 1 : -1;
            return new nX.r(XX * fX, RX, CX * fX)
          }
          _refreshBoundingInfo(XX, RX) {
            if (XX) {
              const CX = (0, QX.i)(XX, 0, this.getTotalVertices(), RX);
              this._boundingInfo ? this._boundingInfo.reConstruct(CX.minimum, CX.maximum) : this._boundingInfo = new cX.b(CX.minimum, CX.maximum)
            }
            if (this.yJ)
              for (let CX = 0; CX < this.yJ.length; CX++) this.yJ[CX].refreshBoundingInfo(XX);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(XX) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(XX.minimum, XX.maximum) : this._boundingInfo = new cX.b(XX.minimum, XX.maximum), this.yJ)
              for (let RX = 0; RX < this.yJ.length; RX++) this.yJ[RX].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(XX, RX, CX, fX, aX, oX, iX) {
            ! function(XX, RX, CX, fX, aX, oX, iX) {
              const LX = nX.m.tG[0],
                cX = nX.m.Matrix[0],
                dX = nX.m.Matrix[1],
                hX = RX === AX.i.NormalKind ? nX.r.TransformNormalFromFloatsToRef : nX.r.TransformCoordinatesFromFloatsToRef;
              for (let AX = 0, PX = 0; AX < XX.length; AX += 3, PX += 4) {
                let RX, GX;
                for (cX.reset(), RX = 0; RX < 4; RX++) GX = aX[PX + RX], GX > 0 && (nX.b.FromFloat32ArrayToRefScaled(CX, Math.floor(16 * fX[PX + RX]), GX, dX), cX.addToSelf(dX));
                if (oX && iX)
                  for (RX = 0; RX < 4; RX++) GX = iX[PX + RX], GX > 0 && (nX.b.FromFloat32ArrayToRefScaled(CX, Math.floor(16 * oX[PX + RX]), GX, dX), cX.addToSelf(dX));
                hX(XX[AX], XX[AX + 1], XX[AX + 2], cX, LX), LX.toArray(XX, AX)
              }
            }(XX, RX, CX, fX, aX, oX, iX)
          }
          _getData(RX, CX) {
            let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AX.i.PositionKind;
            const aX = RX.cache,
              oX = XX => {
                if (aX) {
                  const RX = aX._vertexData || (aX._vertexData = {});
                  return RX[XX] || this.copyVerticesData(XX, RX), RX[XX]
                }
                return this.getVerticesData(XX)
              };
            if (CX || (CX = oX(fX)), !CX) return null;
            aX ? (aX._outputData ? aX._outputData.set(CX) : aX._outputData = new Float32Array(CX), CX = aX._outputData) : (RX.applyMorph && this.morphTargetManager || RX.applySkeleton && this.skeleton || RX.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (CX = CX.slice()), RX.applyMorph && this.morphTargetManager && function(XX, RX, CX) {
              let fX;
              switch (RX) {
                case AX.i.PositionKind:
                  fX = XX => XX.getPositions();
                  break;
                case AX.i.NormalKind:
                  fX = XX => XX.getNormals();
                  break;
                case AX.i.TangentKind:
                  fX = XX => XX.getTangents();
                  break;
                case AX.i.UVKind:
                  fX = XX => XX.getUVs();
                  break;
                case AX.i.UV2Kind:
                  fX = XX => XX.getUV2s();
                  break;
                case AX.i.ColorKind:
                  fX = XX => XX.getColors();
                  break;
                default:
                  return
              }
              for (let aX = 0; aX < XX.length; aX++) {
                let RX = XX[aX];
                for (let nX = 0; nX < CX.numTargets; nX++) {
                  const AX = CX.getTarget(nX),
                    oX = AX.influence;
                  if (0 !== oX) {
                    const CX = fX(AX);
                    CX && (RX += (CX[aX] - XX[aX]) * oX)
                  }
                }
                XX[aX] = RX
              }
            }(CX, fX, this.morphTargetManager);
            const iX = this.bakedVertexAnimationManager;
            let LX = !1;
            if (RX.applyBakedVertexAnimation && iX?.isEnabled) {
              const XX = oX(AX.i.MatricesIndicesKind),
                aX = oX(AX.i.MatricesWeightsKind);
              if (aX && XX) {
                const nX = this.numBoneInfluencers > 4,
                  cX = nX ? oX(AX.i.MatricesIndicesExtraKind) : null,
                  dX = nX ? oX(AX.i.MatricesWeightsExtraKind) : null;
                LX = BX(CX, fX, iX, RX.bakedVertexAnimationSettings ?? iX.animationParameters, XX, aX, cX, dX, this.numBoneInfluencers)
              }
            }
            if (!LX && RX.applySkeleton && this.skeleton) {
              const RX = oX(AX.i.MatricesIndicesKind),
                aX = oX(AX.i.MatricesWeightsKind);
              if (aX && RX) {
                const nX = this.numBoneInfluencers > 4,
                  iX = nX ? oX(AX.i.MatricesIndicesExtraKind) : null,
                  LX = nX ? oX(AX.i.MatricesWeightsExtraKind) : null,
                  cX = this.skeleton.getTransformMatrices(this);
                XX._ApplySkeleton(CX, fX, cX, RX, aX, iX, LX)
              }
            }
            if (!1 !== RX.updatePositionsArray && fX === AX.i.PositionKind) {
              const XX = this._internalAbstractMeshDataInfo._positions || [],
                RX = XX.length;
              if (XX.length = CX.length / 3, RX < XX.length)
                for (let CX = RX; CX < XX.length; CX++) XX[CX] = new nX.r;
              for (let fX = 0, aX = 0; fX < XX.length; fX++, aX += 3) XX[fX].LXX(CX[aX], CX[aX + 1], CX[aX + 2]);
              this._internalAbstractMeshDataInfo._positions = XX
            }
            return CX
          }
          getNormalsData() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: XX,
              applyMorph: RX,
              updatePositionsArray: !1
            }, null, AX.i.NormalKind)
          }
          xI() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: XX,
              applyMorph: RX,
              updatePositionsArray: !1
            }, CX, AX.i.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new cX.b(nX.r.Zero(), nX.r.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(XX) {
            if (!this.yJ) return this;
            const RX = this.yJ.length;
            for (let CX = 0; CX < RX; CX++) {
              const fX = this.yJ[CX];
              (RX > 1 || !fX.IsGlobal) && fX.updateBoundingInfo(XX)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.XN || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(XX) {
            return this.Zk().isInFrustum(XX, this.cullingStrategy)
          }
          isCompletelyInFrustum(XX) {
            return this.Zk().isCompletelyInFrustum(XX)
          }
          vaX(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              CX = arguments.length > 2 ? arguments[2] : void 0;
            const fX = this.Zk(),
              aX = XX.Zk();
            if (fX.intersects(aX, RX)) return !0;
            if (CX)
              for (const nX of this.getChildMeshes())
                if (nX.vaX(XX, RX, !0)) return !0;
            return !1
          }
          intersectsPoint(XX) {
            return this.Zk().intersectsPoint(XX)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(XX) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = XX
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(XX) {
            let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const CX = this.Bx().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = CX.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, CX.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, XX, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, RX), this
          }
          _collideForSubMesh(XX, RX, CX) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!XX._lastColliderWorldVertices || !XX._lastColliderTransformMatrix.equals(RX)) {
              XX._lastColliderTransformMatrix = RX.clone(), XX._lastColliderWorldVertices = [], XX._trianglePlanes = [];
              const CX = XX.verticesStart,
                fX = XX.verticesStart + XX.verticesCount;
              for (let aX = CX; aX < fX; aX++) XX._lastColliderWorldVertices.push(nX.r.TransformCoordinates(this._positions[aX], RX))
            }
            return CX._collide(XX._trianglePlanes, XX._lastColliderWorldVertices, this.laX(), XX.indexStart, XX.indexStart + XX.indexCount, XX.verticesStart, !!XX.RN(), this, this._shouldConvertRHS(), 7 === XX.RN()?.fillMode), this
          }
          _processCollisionsForSubMeshes(XX, RX) {
            const CX = this._scene.getCollidingSubMeshCandidates(this, XX),
              fX = CX.length;
            for (let aX = 0; aX < fX; aX++) {
              const nX = CX.data[aX];
              fX > 1 && !nX._checkCollision(XX) || this._collideForSubMesh(nX, RX, XX)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(XX) {
            if (!this.Zk()._checkCollision(XX)) return this;
            const RX = nX.m.Matrix[0],
              CX = nX.m.Matrix[1];
            return nX.b.ScalingToRef(1 / XX._radius.x, 1 / XX._radius.y, 1 / XX._radius.z, RX), this.worldMatrixFromCache.multiplyToRef(RX, CX), this._processCollisionsForSubMeshes(XX, CX), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(XX, RX, CX) {
            let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aX = arguments.length > 4 ? arguments[4] : void 0,
              AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const oX = new LX.e,
              iX = this.getClassName(),
              cX = "InstancedLinesMesh" === iX || "LinesMesh" === iX || "GreasedLineMesh" === iX ? this.intersectionThreshold : 0,
              dX = this.Zk();
            if (!this.yJ) return oX;
            if (!AX && (!XX.intersectsSphere(dX.SaX, cX) || !XX.intersectsBox(dX.boundingBox, cX))) return oX;
            if (fX) return oX.hit = !AX, oX.pickedMesh = AX ? null : this, oX.distance = AX ? 0 : nX.r.Distance(XX.origin, dX.SaX.center), oX.subMeshId = 0, oX;
            if (!this._generatePointsArray()) return oX;
            let hX = null;
            const PX = this._scene.getIntersectingSubMeshCandidates(this, XX),
              GX = PX.length;
            let NX = !1;
            for (let nX = 0; nX < GX; nX++) {
              const XX = PX.data[nX].RN();
              if (XX && (7 == XX.fillMode || 0 == XX.fillMode || 1 == XX.fillMode || 2 == XX.fillMode || 4 == XX.fillMode)) {
                NX = !0;
                break
              }
            }
            if (!NX) return oX.hit = !0, oX.pickedMesh = this, oX.distance = nX.r.Distance(XX.origin, dX.SaX.center), oX.subMeshId = -1, oX;
            for (let nX = 0; nX < GX; nX++) {
              const fX = PX.data[nX];
              if (GX > 1 && !AX && !fX.canIntersects(XX)) continue;
              const aX = fX.intersects(XX, this._positions, this.laX(), RX, CX);
              if (aX && (RX || !hX || aX.distance < hX.distance) && (hX = aX, hX.subMeshId = fX._id, hX._internalSubMeshId = nX, RX)) break
            }
            if (hX) {
              const RX = aX ?? this.getWorldMatrix(),
                CX = nX.m.tG[0],
                fX = nX.m.tG[1];
              nX.r.TransformCoordinatesToRef(XX.origin, RX, CX), XX.direction.scaleToRef(hX.distance, fX);
              const AX = nX.r.TransformNormal(fX, RX).addInPlace(CX);
              return oX.hit = !0, oX.distance = nX.r.Distance(CX, AX), oX.pickedPoint = AX, oX.pickedMesh = this, oX.bu = hX.bu || 0, oX.bv = hX.bv || 0, oX.subMeshFaceId = hX.faceId, oX.faceId = hX.faceId + PX.data[hX._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), oX.subMeshId = hX.subMeshId, oX
            }
            return oX
          }
          clone(XX, RX, CX) {
            return null
          }
          releaseSubMeshes() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.yJ)
              for (; this.yJ.length;) this.yJ[0].dispose(XX);
            else this.yJ = [];
            return this
          }
          dispose(XX) {
            let RX, CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const fX = this.Bx();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), fX.freeActiveMeshes(), fX.freeRenderingGroups(), fX.renderingManager.maintainStateBetweenFrames && fX.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((XX => XX !== this && XX.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), RX = 0; RX < this._intersectionsInProgress.length; RX++) {
              const XX = this._intersectionsInProgress[RX],
                CX = XX._intersectionsInProgress.indexOf(this);
              XX._intersectionsInProgress.splice(CX, 1)
            }
            this._intersectionsInProgress.length = 0;
            const aX = fX.lights;
            for (const AX of aX) {
              let XX = AX.includedOnlyMeshes.indexOf(this); - 1 !== XX && AX.includedOnlyMeshes.splice(XX, 1), XX = AX.excludedMeshes.indexOf(this), -1 !== XX && AX.excludedMeshes.splice(XX, 1);
              const RX = AX.getShadowGenerators();
              if (RX) {
                const CX = RX.values();
                for (let RX = CX.next(); !0 !== RX.done; RX = CX.next()) {
                  const CX = RX.value.getShadowMap();
                  CX && CX.renderList && (XX = CX.renderList.indexOf(this), -1 !== XX && CX.renderList.splice(XX, 1))
                }
              }
            }
            this.releaseSubMeshes(fX._isDisposing);
            const nX = fX.gG();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, nX.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), nX.wipeCaches(), fX.Qy(this), this._parentContainer) {
              const XX = this._parentContainer.meshes.indexOf(this);
              XX > -1 && this._parentContainer.meshes.splice(XX, 1), this._parentContainer = null
            }
            if (CX && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !XX)
              for (RX = 0; RX < fX.mJ.length; RX++) fX.mJ[RX].emitter === this && (fX.mJ[RX].dispose(), RX--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(XX, CX)
          }
          _initFacetData() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            XX.facetNormals || (XX.facetNormals = []), XX.facetPositions || (XX.facetPositions = []), XX.facetPartitioning || (XX.facetPartitioning = new Array), XX.facetNb = this.laX().length / 3 | 0, XX.partitioningSubdivisions = XX.partitioningSubdivisions ? XX.partitioningSubdivisions : 10, XX.partitioningBBoxRatio = XX.partitioningBBoxRatio ? XX.partitioningBBoxRatio : 1.01;
            for (let RX = 0; RX < XX.facetNb; RX++) XX.facetNormals[RX] = nX.r.Zero(), XX.facetPositions[RX] = nX.r.Zero();
            return XX.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            XX.facetDataEnabled || this._initFacetData();
            const RX = this.getVerticesData(AX.i.PositionKind),
              CX = this.laX(),
              fX = this.getVerticesData(AX.i.NormalKind)?.slice(),
              aX = this.Zk();
            if (XX.facetDepthSort && !XX.facetDepthSortEnabled) {
              if (XX.facetDepthSortEnabled = !0, CX instanceof Uint16Array) XX.depthSortedIndices = new Uint16Array(CX);
              else if (CX instanceof Uint32Array) XX.depthSortedIndices = new Uint32Array(CX);
              else {
                let RX = !1;
                for (let XX = 0; XX < CX.length; XX++)
                  if (CX[XX] > 65535) {
                    RX = !0;
                    break
                  } XX.depthSortedIndices = RX ? new Uint32Array(CX) : new Uint16Array(CX)
              }
              if (XX.facetDepthSortFunction = function(XX, RX) {
                  return RX.sqDistance - XX.sqDistance
                }, !XX.facetDepthSortFrom) {
                const RX = this.Bx().activeCamera;
                XX.facetDepthSortFrom = RX ? RX.position : nX.r.Zero()
              }
              XX.depthSortedFacets = [];
              for (let RX = 0; RX < XX.facetNb; RX++) {
                const CX = {
                  ind: 3 * RX,
                  sqDistance: 0
                };
                XX.depthSortedFacets.push(CX)
              }
              XX.invertedMatrix = nX.b.Identity(), XX.facetDepthSortOrigin = nX.r.Zero()
            }
            XX.bbSize.x = aX.maximum.x - aX.minimum.x > uX.b ? aX.maximum.x - aX.minimum.x : uX.b, XX.bbSize.y = aX.maximum.y - aX.minimum.y > uX.b ? aX.maximum.y - aX.minimum.y : uX.b, XX.bbSize.z = aX.maximum.z - aX.minimum.z > uX.b ? aX.maximum.z - aX.minimum.z : uX.b;
            let iX = XX.bbSize.x > XX.bbSize.y ? XX.bbSize.x : XX.bbSize.y;
            if (iX = iX > XX.bbSize.z ? iX : XX.bbSize.z, XX.subDiv.max = XX.partitioningSubdivisions, XX.subDiv.X = Math.floor(XX.subDiv.max * XX.bbSize.x / iX), XX.subDiv.Y = Math.floor(XX.subDiv.max * XX.bbSize.y / iX), XX.subDiv.Z = Math.floor(XX.subDiv.max * XX.bbSize.z / iX), XX.subDiv.X = XX.subDiv.X < 1 ? 1 : XX.subDiv.X, XX.subDiv.Y = XX.subDiv.Y < 1 ? 1 : XX.subDiv.Y, XX.subDiv.Z = XX.subDiv.Z < 1 ? 1 : XX.subDiv.Z, XX.facetParameters.facetNormals = this.getFacetLocalNormals(), XX.facetParameters.facetPositions = this.getFacetLocalPositions(), XX.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), XX.facetParameters.bInfo = aX, XX.facetParameters.bbSize = XX.bbSize, XX.facetParameters.subDiv = XX.subDiv, XX.facetParameters.ratio = this.partitioningBBoxRatio, XX.facetParameters.depthSort = XX.facetDepthSort, XX.facetDepthSort && XX.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(XX.invertedMatrix), nX.r.TransformCoordinatesToRef(XX.facetDepthSortFrom, XX.invertedMatrix, XX.facetDepthSortOrigin), XX.facetParameters.distanceTo = XX.facetDepthSortOrigin), XX.facetParameters.depthSortedFacets = XX.depthSortedFacets, fX && oX.b.ComputeNormals(RX, CX, fX, XX.facetParameters), XX.facetDepthSort && XX.facetDepthSortEnabled) {
              XX.depthSortedFacets.sort(XX.facetDepthSortFunction);
              const RX = XX.depthSortedIndices.length / 3 | 0;
              for (let fX = 0; fX < RX; fX++) {
                const RX = XX.depthSortedFacets[fX].ind;
                XX.depthSortedIndices[3 * fX] = CX[RX], XX.depthSortedIndices[3 * fX + 1] = CX[RX + 1], XX.depthSortedIndices[3 * fX + 2] = CX[RX + 2]
              }
              this.updateIndices(XX.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            return XX.facetNormals || this.updateFacetData(), XX.facetNormals
          }
          getFacetLocalPositions() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            return XX.facetPositions || this.updateFacetData(), XX.facetPositions
          }
          getFacetLocalPartitioning() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            return XX.facetPartitioning || this.updateFacetData(), XX.facetPartitioning
          }
          getFacetPosition(XX) {
            const RX = nX.r.Zero();
            return this.getFacetPositionToRef(XX, RX), RX
          }
          getFacetPositionToRef(XX, RX) {
            const CX = this.getFacetLocalPositions()[XX],
              fX = this.getWorldMatrix();
            return nX.r.TransformCoordinatesToRef(CX, fX, RX), this
          }
          getFacetNormal(XX) {
            const RX = nX.r.Zero();
            return this.getFacetNormalToRef(XX, RX), RX
          }
          getFacetNormalToRef(XX, RX) {
            const CX = this.getFacetLocalNormals()[XX];
            return nX.r.TransformNormalToRef(CX, this.getWorldMatrix(), RX), this
          }
          getFacetsAtLocalCoordinates(XX, RX, CX) {
            const fX = this.Zk(),
              aX = this._internalAbstractMeshDataInfo._facetData,
              nX = Math.floor((XX - fX.minimum.x * aX.partitioningBBoxRatio) * aX.subDiv.X * aX.partitioningBBoxRatio / aX.bbSize.x),
              AX = Math.floor((RX - fX.minimum.y * aX.partitioningBBoxRatio) * aX.subDiv.Y * aX.partitioningBBoxRatio / aX.bbSize.y),
              oX = Math.floor((CX - fX.minimum.z * aX.partitioningBBoxRatio) * aX.subDiv.Z * aX.partitioningBBoxRatio / aX.bbSize.z);
            return nX < 0 || nX > aX.subDiv.max || AX < 0 || AX > aX.subDiv.max || oX < 0 || oX > aX.subDiv.max ? null : aX.facetPartitioning[nX + aX.subDiv.max * AX + aX.subDiv.max * aX.subDiv.max * oX]
          }
          getClosestFacetAtCoordinates(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const oX = this.getWorldMatrix(),
              iX = nX.m.Matrix[5];
            oX.invertToRef(iX);
            const LX = nX.m.tG[8];
            nX.r.TransformCoordinatesFromFloatsToRef(XX, RX, CX, iX, LX);
            const cX = this.getClosestFacetAtLocalCoordinates(LX.x, LX.y, LX.z, fX, aX, AX);
            return fX && nX.r.TransformCoordinatesFromFloatsToRef(fX.x, fX.y, fX.z, oX, fX), cX
          }
          getClosestFacetAtLocalCoordinates(XX, RX, CX, fX) {
            let aX, nX, AX, oX, iX, LX, cX, dX, hX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              PX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              GX = null;
            const NX = this.getFacetLocalPositions(),
              eX = this.getFacetLocalNormals(),
              bX = this.getFacetsAtLocalCoordinates(XX, RX, CX);
            if (!bX) return null;
            let QX, TX, uX, jX, SX = Number.MAX_VALUE;
            for (let zX = 0; zX < bX.length; zX++) TX = bX[zX], uX = eX[TX], jX = NX[TX], oX = (XX - jX.x) * uX.x + (RX - jX.y) * uX.y + (CX - jX.z) * uX.z, (!hX || hX && PX && oX >= 0 || hX && !PX && oX <= 0) && (oX = uX.x * jX.x + uX.y * jX.y + uX.z * jX.z, iX = -(uX.x * XX + uX.y * RX + uX.z * CX - oX) / (uX.x * uX.x + uX.y * uX.y + uX.z * uX.z), LX = XX + uX.x * iX, cX = RX + uX.y * iX, dX = CX + uX.z * iX, aX = LX - XX, nX = cX - RX, AX = dX - CX, QX = aX * aX + nX * nX + AX * AX, QX < SX && (SX = QX, GX = TX, fX && (fX.x = LX, fX.y = cX, fX.z = dX)));
            return GX
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const XX = this._internalAbstractMeshDataInfo._facetData;
            return XX.facetDataEnabled && (XX.facetDataEnabled = !1, XX.facetPositions = [], XX.facetNormals = [], XX.facetPartitioning = new Array, XX.facetParameters = {}, XX.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(XX, RX) {
            return this
          }
          createNormals(XX) {
            const RX = this.getVerticesData(AX.i.PositionKind),
              CX = this.laX();
            let fX;
            return fX = this.isVerticesDataPresent(AX.i.NormalKind) ? this.getVerticesData(AX.i.NormalKind) : [], oX.b.ComputeNormals(RX, CX, fX, {
              useRightHandedSystem: this.Bx().useRightHandedSystem
            }), this.setVerticesData(AX.i.NormalKind, fX, XX), this
          }
          async optimizeIndicesAsync() {
            const XX = this.laX();
            if (!XX) return this;
            const {
              OptimizeIndices: RX
            } = await CX.e(670).then((() => CX(54947)));
            return RX(XX), this.setIndices(XX, this.getTotalVertices()), this
          }
          alignWithNormal(XX, RX) {
            RX || (RX = jX.c.Y);
            const CX = nX.m.tG[0],
              fX = nX.m.tG[1];
            return nX.r.CrossToRef(RX, XX, fX), nX.r.CrossToRef(XX, fX, CX), this.rotationQuaternion ? nX.f.RotationQuaternionFromAxisToRef(CX, XX, fX, this.rotationQuaternion) : nX.r.RotationFromAxisToRef(CX, XX, fX, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, eX.j)("EdgesRenderer")
          }
          enableEdgesRendering(XX, RX, CX) {
            throw (0, eX.j)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.mJ.filter((XX => XX.emitter === this))
          }
        }, (() => {
          const CX = "function" === typeof Symbol && Symbol.metadata ? Object.create(hX[Symbol.metadata] ?? null) : void 0;
          RX = [zX.g.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, fX.j)(XX, null, RX, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: XX => "_ApplySkeleton" in XX,
              get: XX => XX._ApplySkeleton
            },
            metadata: CX
          }, null, PX), CX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CX
          })
        })(), XX.OCCLUSION_TYPE_NONE = ((0, fX.k)(XX, PX), 0), XX.OCCLUSION_TYPE_OPTIMISTIC = 1, XX.OCCLUSION_TYPE_STRICT = 2, XX.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, XX.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, XX.CULLINGSTRATEGY_STANDARD = 0, XX.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, XX.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, XX.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, XX.DefaultIsPickable = !0, XX
      })(),
      FX = !1;

    function xX() {
      FX || (FX = !0, (0, ZX.f)("BABYLON.AbstractMesh", UX))
    }(PX = UX.prototype).createOrUpdateSubmeshesOctree ?? (PX.createOrUpdateSubmeshesOctree = (0, eX.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (GX = UX.prototype).getPhysicsImpostor ?? (GX.getPhysicsImpostor = (0, eX.g)("AbstractMesh", "getPhysicsImpostor")), (NX = UX.prototype).setPhysicsLinkWith ?? (NX.setPhysicsLinkWith = (0, eX.g)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(UX.prototype, "occlusionRetryCount") || Object.defineProperty(UX.prototype, "occlusionRetryCount", (0, eX.d)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(UX.prototype, "occlusionType") || Object.defineProperty(UX.prototype, "occlusionType", (0, eX.d)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(UX.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(UX.prototype, "occlusionQueryAlgorithmType", (0, eX.d)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(UX.prototype, "isOccluded") || Object.defineProperty(UX.prototype, "isOccluded", (0, eX.d)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(UX.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(UX.prototype, "isOcclusionQueryInProgress", (0, eX.d)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(UX.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(UX.prototype, "forceRenderingWhenOccluded", (0, eX.d)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(UX.prototype, "occlusionForRenderPassId") || Object.defineProperty(UX.prototype, "occlusionForRenderPassId", (0, eX.d)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(UX.prototype, "decalMap") || Object.defineProperty(UX.prototype, "decalMap", (0, eX.d)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(UX.prototype, "zk") || Object.defineProperty(UX.prototype, "zk", (0, eX.d)("AbstractMesh", "zk")), Object.getOwnPropertyDescriptor(UX.prototype, "physicsImpostor") || Object.defineProperty(UX.prototype, "physicsImpostor", (0, eX.d)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(UX.prototype, "showBoundingBox") || Object.defineProperty(UX.prototype, "showBoundingBox", (0, eX.d)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(UX.prototype, "edgesRenderer") || Object.defineProperty(UX.prototype, "edgesRenderer", (0, eX.d)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(UX.prototype, "renderOutline") || Object.defineProperty(UX.prototype, "renderOutline", (0, eX.d)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(UX.prototype, "renderOverlay") || Object.defineProperty(UX.prototype, "renderOverlay", (0, eX.d)("AbstractMesh", "renderOverlay"))
  },
  42395: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => bX
    });
    var fX = CX(38547),
      aX = CX(38664),
      nX = CX(42393),
      AX = CX(42111),
      oX = CX(42265),
      iX = CX(42398),
      LX = CX(42279),
      cX = CX(42064),
      dX = CX(40278),
      hX = CX(41997),
      PX = CX(42287),
      GX = CX(38574),
      NX = CX(42405),
      eX = CX(42042);
    class bX {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(XX) {
        this._boundingBias ? this._boundingBias.YV(XX) : this._boundingBias = XX.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(XX) {
        const RX = new bX(bX.RandomId(), XX.Bx());
        return RX.applyToMesh(XX), RX
      }
      get meshes() {
        return this._meshes
      }
      constructor(XX, RX, CX) {
        let aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new fX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new fX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = RX || GX.b.LastCreatedScene, this._scene && (this.id = XX, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.gG(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = aX, null !== AX && (this._totalVertices = AX), CX ? this.setAllVerticesData(CX, aX) : null === AX && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), nX && (this.applyToMesh(nX), nX.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      Bx() {
        return this._scene
      }
      gG() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let XX = 0; XX < this._meshes.length; XX++)
          if (!this._meshes[XX].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const XX = new Set;
        for (const RX in this._vertexBuffers) XX.add(this._vertexBuffers[RX].getWrapperBuffer());
        XX.forEach((XX => {
          XX._rebuild()
        }))
      }
      setAllVerticesData(XX, RX) {
        XX.applyToGeometry(this, RX), this._notifyUpdate()
      }
      setVerticesData(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0;
        CX && Array.isArray(RX) && (RX = new Float32Array(RX));
        const aX = new AX.i(this._engine, RX, XX, {
          updatable: CX,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: fX,
          label: "Geometry_" + this.id + "_" + XX
        });
        this.setVerticesBuffer(aX)
      }
      removeVerticesData(XX) {
        this._vertexBuffers[XX] && (this._vertexBuffers[XX].dispose(), delete this._vertexBuffers[XX]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const aX = XX.getKind();
        this._vertexBuffers[aX] && CX && this._vertexBuffers[aX].dispose(), XX._buffer && XX._ownsBuffer && XX._buffer._increaseReferences(), this._vertexBuffers[aX] = XX;
        const nX = this._meshes,
          oX = nX.length;
        if (aX === AX.i.PositionKind) {
          this._totalVertices = RX ?? XX._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : XX.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const CX = this._extend && this._extend.minimum || new fX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            aX = this._extend && this._extend.maximum || new fX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let XX = 0; XX < oX; XX++) {
            const RX = nX[XX];
            RX.buildBoundingInfo(CX, aX), RX._createGlobalSubMesh(RX.isUnIndexed), RX.computeWorldMatrix(!0), RX.synchronizeInstances()
          }
        }
        this._notifyUpdate(aX)
      }
      updateVerticesDataDirectly(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aX = this.getVertexBuffer(XX);
        aX && (aX.updateDirectly(RX, CX, fX), this._notifyUpdate(XX))
      }
      updateVerticesData(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = this.getVertexBuffer(XX);
        fX && (fX.update(RX), XX === AX.i.PositionKind && this._updateBoundingInfo(CX, RX), this._notifyUpdate(XX))
      }
      _updateBoundingInfo(XX, RX) {
        if (XX && this._updateExtend(RX), this._resetPointsArrayCache(), XX) {
          const XX = this._meshes;
          for (const RX of XX) {
            RX.hasBoundingInfo ? RX.Zk().reConstruct(this._extend.minimum, this._extend.maximum) : RX.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const XX = RX.yJ;
            for (const RX of XX) RX.refreshBoundingInfo()
          }
        }
      }
      _bind(XX, RX, CX, fX) {
        if (!XX) return;
        void 0 === RX && (RX = this._indexBuffer);
        const aX = this.getVertexBuffers();
        if (!aX) return;
        if (RX != this._indexBuffer || !this._vertexArrayObjects && !fX) return void this._engine.bindBuffers(aX, RX, XX, CX);
        const nX = fX || this._vertexArrayObjects,
          AX = this._engine;
        nX[XX.key] || (nX[XX.key] = AX.recordVertexArrayObject(aX, RX, XX, CX)), AX.bindVertexArrayObject(nX[XX.key], RX)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(XX, RX, CX) {
        const fX = this.getVertexBuffer(XX);
        return fX ? fX.getFloatData(this._totalVertices, CX || RX && 1 !== this._meshes.length) : null
      }
      copyVerticesData(XX, RX) {
        const CX = this.getVertexBuffer(XX);
        if (!CX) return;
        RX[XX] || (RX[XX] = new Float32Array(this._totalVertices * CX.getSize()));
        const fX = CX.getData();
        fX && (0, eX.e)(fX, CX.getSize(), CX.type, CX.byteOffset, CX.byteStride, CX.normalized, this._totalVertices, RX[XX])
      }
      isVertexBufferUpdatable(XX) {
        const RX = this._vertexBuffers[XX];
        return !!RX && RX.isUpdatable()
      }
      getVertexBuffer(XX) {
        return this.isReady() ? this._vertexBuffers[XX] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(XX) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[XX] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(XX)
      }
      getVerticesDataKinds() {
        const XX = [];
        let RX;
        if (!this._vertexBuffers && this._delayInfo)
          for (RX in this._delayInfo) XX.push(RX);
        else
          for (RX in this._vertexBuffers) XX.push(RX);
        return XX
      }
      updateIndices(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const fX = XX.length !== this._indices.length;
            if (CX || (this._indices = XX.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, XX, RX), fX)
              for (const XX of this._meshes) XX._createGlobalSubMesh(!0)
          } else this.setIndices(XX, null, !0)
      }
      setIndexBuffer(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = XX, this._totalVertices = RX, this._totalIndices = CX, XX.is32Bits = null === fX ? RX > 65535 : fX;
        for (const aX of this._meshes) aX._createGlobalSubMesh(!0), aX.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = XX, this._indexBufferIsUpdatable = CX, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, CX, "Geometry_" + this.id + "_IndexBuffer")), void 0 != RX && (this._totalVertices = RX);
        for (const aX of this._meshes) aX._createGlobalSubMesh(!fX), aX.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      laX(XX, RX) {
        if (!this.isReady()) return null;
        const CX = this._indices;
        return RX || XX && 1 !== this._meshes.length ? CX.slice() : CX
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        XX && this._vertexArrayObjects && this._vertexArrayObjects[XX.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[XX.key]), delete this._vertexArrayObjects[XX.key])
      }
      releaseForMesh(XX, RX) {
        const CX = this._meshes,
          fX = CX.indexOf(XX); - 1 !== fX && (CX.splice(fX, 1), this._vertexArrayObjects && XX._invalidateInstanceVertexArrayObject(), XX._geometry = null, 0 === CX.length && RX && this.dispose())
      }
      applyToMesh(XX) {
        if (XX._geometry === this) return;
        const RX = XX._geometry;
        RX && RX.releaseForMesh(XX), this._vertexArrayObjects && XX._invalidateInstanceVertexArrayObject();
        const CX = this._meshes;
        XX._geometry = this, XX._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), CX.push(XX), this.isReady() ? this._applyToMesh(XX) : this._boundingInfo && XX.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!XX && (XX = this.getVerticesData(AX.i.PositionKind), !XX)) return;
          this._extend = (0, PX.i)(XX, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(XX) {
        for (const RX in this._vertexBuffers) {
          const CX = this._vertexBuffers[RX];
          CX._buffer.getBuffer() || CX.create(), RX === AX.i.PositionKind && (this._extend || this._updateExtend(), XX.buildBoundingInfo(this._extend.minimum, this._extend.maximum), XX._createGlobalSubMesh(XX.isUnIndexed), XX._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), XX._syncGeometryWithMorphTargetManager(), XX.synchronizeInstances()
      }
      _notifyUpdate(XX) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, XX), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const RX of this._meshes) RX._markSubMeshesAsAttributesDirty()
      }
      load(XX, RX) {
        2 !== this.delayLoadState && (this.isReady() ? RX && RX() : (this.delayLoadState = 2, this._queueLoad(XX, RX)))
      }
      _queueLoad(XX, RX) {
        this.delayLoadingFile && (XX.addPendingData(this), (async () => {
          try {
            const CX = await XX._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void XX.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(CX), this), this.delayLoadState = 1, this._delayInfo = [], XX.removePendingData(this);
            const fX = this._meshes,
              aX = fX.length;
            for (let XX = 0; XX < aX; XX++) this._applyToMesh(fX[XX]);
            RX && RX()
          } catch (CX) {
            XX.removePendingData(this), XX.mp || dX.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${CX}`)
          }
        })())
      }
      toLeftHanded() {
        const XX = this.laX(!1);
        if (null != XX && XX.length > 0) {
          for (let RX = 0; RX < XX.length; RX += 3) {
            const CX = XX[RX + 0];
            XX[RX + 0] = XX[RX + 2], XX[RX + 2] = CX
          }
          this.setIndices(XX)
        }
        const RX = this.getVerticesData(AX.i.PositionKind, !1);
        if (null != RX && RX.length > 0) {
          for (let XX = 0; XX < RX.length; XX += 3) RX[XX + 2] = -RX[XX + 2];
          this.setVerticesData(AX.i.PositionKind, RX, !1)
        }
        const CX = this.getVerticesData(AX.i.NormalKind, !1);
        if (null != CX && CX.length > 0) {
          for (let XX = 0; XX < CX.length; XX += 3) CX[XX + 2] = -CX[XX + 2];
          this.setVerticesData(AX.i.NormalKind, CX, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const XX = this.getVerticesData(AX.i.PositionKind);
        if (!XX || 0 === XX.length) return !1;
        for (let RX = 3 * this._positionsCache.length, CX = this._positionsCache.length; RX < XX.length; RX += 3, ++CX) this._positionsCache[CX] = fX.r.FromArray(XX, RX);
        for (let RX = 0, CX = 0; RX < XX.length; RX += 3, ++CX) this._positionsCache[CX].set(XX[0 + RX], XX[1 + RX], XX[2 + RX]);
        return this._positionsCache.length = XX.length / 3, this._positions = this._positionsCache, !0
      }
      mp() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const CX in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[CX]);
          this._vertexArrayObjects = {};
          const XX = this._meshes,
            RX = XX.length;
          for (let CX = 0; CX < RX; CX++) XX[CX]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const XX = this._meshes,
          RX = XX.length;
        let CX;
        for (CX = 0; CX < RX; CX++) this.releaseForMesh(XX[CX]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const fX in this._vertexBuffers) this._vertexBuffers[fX].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const XX = this._parentContainer.geometries.indexOf(this);
          XX > -1 && this._parentContainer.geometries.splice(XX, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(XX) {
        const RX = new bX(XX, this._scene),
          CX = this.laX(void 0, !0);
        CX && RX.setIndices(CX);
        let fX, aX = !1;
        for (fX in this._vertexBuffers) {
          const XX = this.getVertexBuffer(fX),
            CX = XX.getData();
          if (!CX) continue;
          const nX = XX.isUpdatable(),
            oX = XX.getSize(),
            {
              type: iX,
              byteOffset: LX,
              byteStride: cX,
              normalized: dX
            } = XX;
          aX = aX || nX;
          let hX = this._totalVertices;
          if (XX.getIsInstanced()) {
            let XX;
            XX = CX instanceof Array ? 4 * CX.length : CX.byteLength, hX = XX / cX
          }
          const PX = (0, eX.s)(CX, oX, iX, LX, cX, hX, !0),
            GX = new AX.i(this._engine, PX, fX, {
              updatable: nX,
              useBytes: !1,
              stride: oX,
              size: oX,
              offset: 0,
              type: iX,
              normalized: dX,
              takeBufferOwnership: !0,
              instanced: XX.getIsInstanced()
            });
          RX.setVerticesBuffer(GX, hX)
        }
        for (fX in RX._updatable = aX, RX.delayLoadState = this.delayLoadState, RX.delayLoadingFile = this.delayLoadingFile, RX._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) RX._delayInfo = RX._delayInfo || [], RX._delayInfo.push(fX);
        return RX._boundingInfo = new LX.b(this._extend.minimum, this._extend.maximum), RX
      }
      serialize() {
        const XX = {};
        return XX.id = this.id, XX.uniqueId = this.uniqueId, XX.updatable = this._updatable, hX.b && hX.b.HasTags(this) && (XX.tags = hX.b.GetTags(this)), XX
      }
      _toNumberArray(XX) {
        return Array.isArray(XX) ? XX : Array.prototype.slice.call(XX)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const XX in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, XX) && (this._vertexBuffers[XX]._buffer._data = null)
      }
      serializeVerticeData() {
        const XX = this.serialize();
        return this.isVerticesDataPresent(AX.i.PositionKind) && (XX.positions = this._toNumberArray(this.getVerticesData(AX.i.PositionKind)), this.isVertexBufferUpdatable(AX.i.PositionKind) && (XX.positionsUpdatable = !0)), this.isVerticesDataPresent(AX.i.NormalKind) && (XX.normals = this._toNumberArray(this.getVerticesData(AX.i.NormalKind)), this.isVertexBufferUpdatable(AX.i.NormalKind) && (XX.normalsUpdatable = !0)), this.isVerticesDataPresent(AX.i.TangentKind) && (XX.tangents = this._toNumberArray(this.getVerticesData(AX.i.TangentKind)), this.isVertexBufferUpdatable(AX.i.TangentKind) && (XX.tangentsUpdatable = !0)), this.isVerticesDataPresent(AX.i.UVKind) && (XX.uvs = this._toNumberArray(this.getVerticesData(AX.i.UVKind)), this.isVertexBufferUpdatable(AX.i.UVKind) && (XX.uvsUpdatable = !0)), this.isVerticesDataPresent(AX.i.UV2Kind) && (XX.uvs2 = this._toNumberArray(this.getVerticesData(AX.i.UV2Kind)), this.isVertexBufferUpdatable(AX.i.UV2Kind) && (XX.uvs2Updatable = !0)), this.isVerticesDataPresent(AX.i.UV3Kind) && (XX.uvs3 = this._toNumberArray(this.getVerticesData(AX.i.UV3Kind)), this.isVertexBufferUpdatable(AX.i.UV3Kind) && (XX.uvs3Updatable = !0)), this.isVerticesDataPresent(AX.i.UV4Kind) && (XX.uvs4 = this._toNumberArray(this.getVerticesData(AX.i.UV4Kind)), this.isVertexBufferUpdatable(AX.i.UV4Kind) && (XX.uvs4Updatable = !0)), this.isVerticesDataPresent(AX.i.UV5Kind) && (XX.uvs5 = this._toNumberArray(this.getVerticesData(AX.i.UV5Kind)), this.isVertexBufferUpdatable(AX.i.UV5Kind) && (XX.uvs5Updatable = !0)), this.isVerticesDataPresent(AX.i.UV6Kind) && (XX.uvs6 = this._toNumberArray(this.getVerticesData(AX.i.UV6Kind)), this.isVertexBufferUpdatable(AX.i.UV6Kind) && (XX.uvs6Updatable = !0)), this.isVerticesDataPresent(AX.i.ColorKind) && (XX.colors = this._toNumberArray(this.getVerticesData(AX.i.ColorKind)), this.isVertexBufferUpdatable(AX.i.ColorKind) && (XX.colorsUpdatable = !0)), this.isVerticesDataPresent(AX.i.MatricesIndicesKind) && (XX.matricesIndices = this._toNumberArray(this.getVerticesData(AX.i.MatricesIndicesKind)), XX.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(AX.i.MatricesIndicesKind) && (XX.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(AX.i.MatricesWeightsKind) && (XX.matricesWeights = this._toNumberArray(this.getVerticesData(AX.i.MatricesWeightsKind)), this.isVertexBufferUpdatable(AX.i.MatricesWeightsKind) && (XX.matricesWeightsUpdatable = !0)), XX.indices = this._toNumberArray(this.laX()), XX
      }
      static ExtractFromMesh(XX, RX) {
        const CX = XX._geometry;
        return CX ? CX.copy(RX) : null
      }
      static RandomId() {
        return cX.h.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(XX, RX) {
        for (let CX = 0; CX < RX.geometries.length; CX++)
          if (RX.geometries[CX]._loadedUniqueId === XX) return RX.geometries[CX];
        return null
      }
      static _ImportGeometry(XX, RX) {
        const CX = RX.Bx(),
          fX = XX.geometryUniqueId,
          nX = XX.geometryId;
        if (fX || nX) {
          const XX = fX ? this._GetGeometryByLoadedUniqueId(fX, CX) : CX.getGeometryById(nX);
          XX && XX.applyToMesh(RX)
        } else if (XX instanceof ArrayBuffer) {
          const CX = RX._binaryInfo;
          if (CX.positionsAttrDesc && CX.positionsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.positionsAttrDesc.offset, CX.positionsAttrDesc.count);
            RX.setVerticesData(AX.i.PositionKind, fX, !1)
          }
          if (CX.normalsAttrDesc && CX.normalsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.normalsAttrDesc.offset, CX.normalsAttrDesc.count);
            RX.setVerticesData(AX.i.NormalKind, fX, !1)
          }
          if (CX.tangetsAttrDesc && CX.tangetsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.tangetsAttrDesc.offset, CX.tangetsAttrDesc.count);
            RX.setVerticesData(AX.i.TangentKind, fX, !1)
          }
          if (CX.uvsAttrDesc && CX.uvsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvsAttrDesc.offset, CX.uvsAttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UVKind, fX, !1)
          }
          if (CX.uvs2AttrDesc && CX.uvs2AttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvs2AttrDesc.offset, CX.uvs2AttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UV2Kind, fX, !1)
          }
          if (CX.uvs3AttrDesc && CX.uvs3AttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvs3AttrDesc.offset, CX.uvs3AttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UV3Kind, fX, !1)
          }
          if (CX.uvs4AttrDesc && CX.uvs4AttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvs4AttrDesc.offset, CX.uvs4AttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UV4Kind, fX, !1)
          }
          if (CX.uvs5AttrDesc && CX.uvs5AttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvs5AttrDesc.offset, CX.uvs5AttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UV5Kind, fX, !1)
          }
          if (CX.uvs6AttrDesc && CX.uvs6AttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.uvs6AttrDesc.offset, CX.uvs6AttrDesc.count);
            if (NX.b)
              for (let XX = 1; XX < fX.length; XX += 2) fX[XX] = 1 - fX[XX];
            RX.setVerticesData(AX.i.UV6Kind, fX, !1)
          }
          if (CX.colorsAttrDesc && CX.colorsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.colorsAttrDesc.offset, CX.colorsAttrDesc.count);
            RX.setVerticesData(AX.i.ColorKind, fX, !1, CX.colorsAttrDesc.stride)
          }
          if (CX.matricesIndicesAttrDesc && CX.matricesIndicesAttrDesc.count > 0) {
            const fX = new Int32Array(XX, CX.matricesIndicesAttrDesc.offset, CX.matricesIndicesAttrDesc.count),
              aX = [];
            for (let XX = 0; XX < fX.length; XX++) {
              const RX = fX[XX];
              aX.push(255 & RX), aX.push((65280 & RX) >> 8), aX.push((16711680 & RX) >> 16), aX.push(RX >> 24 & 255)
            }
            RX.setVerticesData(AX.i.MatricesIndicesKind, aX, !1)
          }
          if (CX.matricesIndicesExtraAttrDesc && CX.matricesIndicesExtraAttrDesc.count > 0) {
            const fX = new Int32Array(XX, CX.matricesIndicesExtraAttrDesc.offset, CX.matricesIndicesExtraAttrDesc.count),
              aX = [];
            for (let XX = 0; XX < fX.length; XX++) {
              const RX = fX[XX];
              aX.push(255 & RX), aX.push((65280 & RX) >> 8), aX.push((16711680 & RX) >> 16), aX.push(RX >> 24 & 255)
            }
            RX.setVerticesData(AX.i.MatricesIndicesExtraKind, aX, !1)
          }
          if (CX.matricesWeightsAttrDesc && CX.matricesWeightsAttrDesc.count > 0) {
            const fX = new Float32Array(XX, CX.matricesWeightsAttrDesc.offset, CX.matricesWeightsAttrDesc.count);
            RX.setVerticesData(AX.i.MatricesWeightsKind, fX, !1)
          }
          if (CX.indicesAttrDesc && CX.indicesAttrDesc.count > 0) {
            const fX = new Int32Array(XX, CX.indicesAttrDesc.offset, CX.indicesAttrDesc.count);
            RX.setIndices(fX, null)
          }
          if (CX.subMeshesAttrDesc && CX.subMeshesAttrDesc.count > 0) {
            const fX = new Int32Array(XX, CX.subMeshesAttrDesc.offset, 5 * CX.subMeshesAttrDesc.count);
            RX.yJ = [];
            for (let XX = 0; XX < CX.subMeshesAttrDesc.count; XX++) {
              const CX = fX[5 * XX + 0],
                aX = fX[5 * XX + 1],
                nX = fX[5 * XX + 2],
                AX = fX[5 * XX + 3],
                iX = fX[5 * XX + 4];
              oX.b.AddToMesh(CX, aX, nX, AX, iX, RX)
            }
          }
        } else if (XX.positions && XX.normals && XX.indices) {
          if (RX.setVerticesData(AX.i.PositionKind, XX.positions, XX.positions._updatable || XX.positionsUpdatable), RX.setVerticesData(AX.i.NormalKind, XX.normals, XX.normals._updatable || XX.normalsUpdatable), XX.tangents && RX.setVerticesData(AX.i.TangentKind, XX.tangents, XX.tangents._updatable || XX.tangentsUpdatable), XX.uvs && RX.setVerticesData(AX.i.UVKind, XX.uvs, XX.uvs._updatable || XX.uvsUpdatable), XX.uvs2 && RX.setVerticesData(AX.i.UV2Kind, XX.uvs2, XX.uvs2._updatable || XX.uvs2Updatable), XX.uvs3 && RX.setVerticesData(AX.i.UV3Kind, XX.uvs3, XX.uvs3._updatable || XX.uvs3Updatable), XX.uvs4 && RX.setVerticesData(AX.i.UV4Kind, XX.uvs4, XX.uvs4._updatable || XX.uvs4Updatable), XX.uvs5 && RX.setVerticesData(AX.i.UV5Kind, XX.uvs5, XX.uvs5._updatable || XX.uvs5Updatable), XX.uvs6 && RX.setVerticesData(AX.i.UV6Kind, XX.uvs6, XX.uvs6._updatable || XX.uvs6Updatable), XX.colors && RX.setVerticesData(AX.i.ColorKind, aX.d.CheckColors4(XX.colors, XX.positions.length / 3), XX.colors._updatable), XX.matricesIndices)
            if (XX.matricesIndices._isExpanded || XX.matricesIndicesExpanded) delete XX.matricesIndices._isExpanded, delete XX.matricesIndicesExpanded, RX.setVerticesData(AX.i.MatricesIndicesKind, XX.matricesIndices, XX.matricesIndices._updatable || XX.matricesIndicesUpdatable);
            else {
              const CX = [];
              for (let RX = 0; RX < XX.matricesIndices.length; RX++) {
                const fX = XX.matricesIndices[RX];
                CX.push(255 & fX), CX.push((65280 & fX) >> 8), CX.push((16711680 & fX) >> 16), CX.push(fX >> 24 & 255)
              }
              RX.setVerticesData(AX.i.MatricesIndicesKind, CX, XX.matricesIndices._updatable || XX.matricesIndicesUpdatable)
            } if (XX.matricesIndicesExtra)
            if (XX.matricesIndicesExtraExpanded || XX.matricesIndicesExtra._isExpanded) delete XX.matricesIndices._isExpanded, delete XX.matricesIndicesExtraExpanded, RX.setVerticesData(AX.i.MatricesIndicesExtraKind, XX.matricesIndicesExtra, XX.matricesIndicesExtra._updatable || XX.matricesIndicesExtraUpdatable);
            else {
              const CX = [];
              for (let RX = 0; RX < XX.matricesIndicesExtra.length; RX++) {
                const fX = XX.matricesIndicesExtra[RX];
                CX.push(255 & fX), CX.push((65280 & fX) >> 8), CX.push((16711680 & fX) >> 16), CX.push(fX >> 24 & 255)
              }
              RX.setVerticesData(AX.i.MatricesIndicesExtraKind, CX, XX.matricesIndicesExtra._updatable || XX.matricesIndicesExtraUpdatable)
            } XX.matricesWeights && (bX._CleanMatricesWeights(XX, RX), RX.setVerticesData(AX.i.MatricesWeightsKind, XX.matricesWeights, XX.matricesWeights._updatable)), XX.matricesWeightsExtra && RX.setVerticesData(AX.i.MatricesWeightsExtraKind, XX.matricesWeightsExtra, XX.matricesWeights._updatable), RX.setIndices(XX.indices, null)
        }
        if (XX.yJ) {
          RX.yJ = [];
          for (let CX = 0; CX < XX.yJ.length; CX++) {
            const fX = XX.yJ[CX];
            oX.b.AddToMesh(fX.materialIndex, fX.verticesStart, fX.verticesCount, fX.indexStart, fX.indexCount, RX)
          }
        }
        RX._shouldGenerateFlatShading && (RX.convertToFlatShadedMesh(), RX._shouldGenerateFlatShading = !1), RX.computeWorldMatrix(!0), CX.onMeshImportedObservable.notifyObservers(RX)
      }
      static _CleanMatricesWeights(XX, RX) {
        const CX = .001;
        if (!iX.b.CleanBoneMatrixWeights) return;
        let fX;
        if (!(XX.skeletonId > -1)) return;
        {
          const CX = RX.Bx().getLastSkeletonById(XX.skeletonId);
          if (!CX) return;
          fX = CX.bones.length
        }
        const aX = RX.getVerticesData(AX.i.MatricesIndicesKind),
          nX = RX.getVerticesData(AX.i.MatricesIndicesExtraKind),
          oX = XX.matricesWeights,
          LX = XX.matricesWeightsExtra,
          cX = XX.numBoneInfluencer,
          dX = oX.length;
        for (let AX = 0; AX < dX; AX += 4) {
          let XX = 0,
            RX = -1;
          for (let fX = 0; fX < 4; fX++) {
            const aX = oX[AX + fX];
            XX += aX, aX < CX && RX < 0 && (RX = fX)
          }
          if (LX)
            for (let fX = 0; fX < 4; fX++) {
              const aX = LX[AX + fX];
              XX += aX, aX < CX && RX < 0 && (RX = fX + 4)
            }
          if ((RX < 0 || RX > cX - 1) && (RX = cX - 1), XX > CX) {
            const RX = 1 / XX;
            for (let XX = 0; XX < 4; XX++) oX[AX + XX] *= RX;
            if (LX)
              for (let XX = 0; XX < 4; XX++) LX[AX + XX] *= RX
          } else RX >= 4 ? (LX[AX + RX - 4] = 1 - XX, nX[AX + RX - 4] = fX) : (oX[AX + RX] = 1 - XX, aX[AX + RX] = fX)
        }
        RX.setVerticesData(AX.i.MatricesIndicesKind, aX), XX.matricesWeightsExtra && RX.setVerticesData(AX.i.MatricesIndicesExtraKind, nX)
      }
      static Parse(XX, RX, CX) {
        const aX = new bX(XX.id, RX, void 0, XX.updatable);
        return aX._loadedUniqueId = XX.uniqueId, hX.b && hX.b.AddTagsTo(aX, XX.tags), XX.delayLoadingFile ? (aX.delayLoadState = 4, aX.delayLoadingFile = CX + XX.delayLoadingFile, aX._boundingInfo = new LX.b(fX.r.FromArray(XX.boundingBoxMinimum), fX.r.FromArray(XX.boundingBoxMaximum)), aX._delayInfo = [], XX.hasUVs && aX._delayInfo.push(AX.i.UVKind), XX.hasUVs2 && aX._delayInfo.push(AX.i.UV2Kind), XX.hasUVs3 && aX._delayInfo.push(AX.i.UV3Kind), XX.hasUVs4 && aX._delayInfo.push(AX.i.UV4Kind), XX.hasUVs5 && aX._delayInfo.push(AX.i.UV5Kind), XX.hasUVs6 && aX._delayInfo.push(AX.i.UV6Kind), XX.hasColors && aX._delayInfo.push(AX.i.ColorKind), XX.hasMatricesIndices && aX._delayInfo.push(AX.i.MatricesIndicesKind), XX.hasMatricesWeights && aX._delayInfo.push(AX.i.MatricesWeightsKind), aX._delayLoadingFunction = nX.b.ImportVertexData) : nX.b.ImportVertexData(XX, aX), RX.pushGeometry(aX, !0), aX
      }
    }
  },
  42441: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      d: () => GX
    });
    var fX = CX(38547),
      aX = CX(40278),
      nX = CX(42414),
      AX = CX(42381),
      oX = CX(40274),
      iX = CX(42419),
      LX = CX(42111),
      cX = CX(38593);
    class dX extends nX.e {
      constructor(XX, RX) {
        super(XX, RX.Bx()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, RX.W9(this), this._sourceMesh = RX, this._unIndexed = RX._unIndexed, this.position.YV(RX.position), this.rotation.YV(RX.rotation), this.qd.YV(RX.qd), RX.rotationQuaternion && (this.rotationQuaternion = RX.rotationQuaternion.clone()), this.animations = RX.animations.slice();
        for (const CX of RX.getAnimationRanges()) null != CX && this.createAnimationRange(CX.name, CX.from, CX.to);
        if (this.infiniteDistance = RX.infiniteDistance, this.setPivotMatrix(RX.getPivotMatrix()), RX.skeleton || RX.morphTargetManager || !RX.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const XX = RX.Zk();
          this.buildBoundingInfo(XX.minimum, XX.maximum)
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
      set receiveShadows(XX) {
        this._sourceMesh?.receiveShadows !== XX && aX.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(XX) {
        this._sourceMesh?.material !== XX && aX.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(XX) {
        this._sourceMesh?.visibility !== XX && aX.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(XX) {
        this._sourceMesh?.skeleton !== XX && aX.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(XX) {
        this._sourceMesh && XX !== this._sourceMesh.renderingGroupId && aX.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(XX) {
        this._sourceMesh && XX !== this._sourceMesh.meshBlendingTag && aX.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get saX() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(XX) {
        return this._sourceMesh.createInstance(XX)
      }
      isReady() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(XX, !0)
      }
      getVerticesData(XX, RX, CX) {
        return this._sourceMesh.getVerticesData(XX, RX, CX)
      }
      copyVerticesData(XX, RX) {
        this._sourceMesh.copyVerticesData(XX, RX)
      }
      getVertexBuffer(XX, RX) {
        return this._sourceMesh.getVertexBuffer(XX, RX)
      }
      setVerticesData(XX, RX, CX, fX) {
        return this.saX && this.saX.setVerticesData(XX, RX, CX, fX), this.saX
      }
      updateVerticesData(XX, RX, CX, fX) {
        return this.saX && this.saX.updateVerticesData(XX, RX, CX, fX), this.saX
      }
      setIndices(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.saX && this.saX.setIndices(XX, RX), this.saX
      }
      isVerticesDataPresent(XX) {
        return this._sourceMesh.isVerticesDataPresent(XX)
      }
      laX() {
        return this._sourceMesh.laX()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let XX, RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Zk().isLocked) return this;
        XX = "object" === typeof RX ? RX : {
          applySkeleton: RX,
          applyMorph: CX
        };
        const fX = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(XX, null, LX.i.PositionKind), fX), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(XX, RX) {
        if (super._activate(XX, RX), this._sourceMesh.yJ || aX.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, XX), RX) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== iX.g.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new fX.b);
          const XX = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, fX.m.tG[7].YV(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.YV(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.YV(fX.m.tG[7]), this._currentLOD._masterMesh = XX, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get Ix() {
        return !0
      }
      getLOD(XX) {
        if (!XX) return this;
        const RX = this.saX.getLODLevels();
        if (RX && 0 !== RX.length) {
          const RX = this.Zk();
          this._currentLOD = this.saX.getLOD(XX, RX.SaX)
        } else this._currentLOD = this.saX;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(XX) {
        return this.saX._preActivateForIntermediateRendering(XX)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.yJ)
          for (let XX = 0; XX < this._sourceMesh.yJ.length; XX++) this._sourceMesh.yJ[XX].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.Zk().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(XX);
        if (oX.e.DeepCopy(this, fX, ["name", "yJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "saX", "Ix", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "HaX", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "PoX", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), RX && (fX.parent = RX), !CX)
          for (let aX = 0; aX < this.Bx().meshes.length; aX++) {
            const XX = this.Bx().meshes[aX];
            XX.parent === this && XX.clone(XX.name, fX)
          }
        return fX.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(fX), fX
      }
      dispose(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.K9(this), super.dispose(XX, RX)
      }
      _serializeAsParent(XX) {
        super._serializeAsParent(XX), XX.parentId = this._sourceMesh.uniqueId, XX.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = this.clone("Clone of " + (this.name || this.id), XX || this.parent, !0, RX && RX.newSourcedMesh);
        fX && CX && CX(this, fX);
        for (const aX of this.getChildTransformNodes(!0)) aX.instantiateHierarchy(fX, RX, CX);
        return fX
      }
    }
    let hX = !1;

    function PX(XX, RX, CX, fX, aX) {
      for (let nX = 0; nX < RX.length; nX++) {
        const AX = XX[RX[nX]] ?? 0,
          oX = aX + CX[nX];
        AX.toArray ? AX.toArray(fX, oX) : AX.copyToArray ? AX.copyToArray(fX, oX) : fX[oX] = AX
      }
    }

    function GX() {
      hX || (hX = !0, AX.e._instancedMeshFactory = (XX, RX) => {
        const CX = new dX(XX, RX);
        if (RX.zk) {
          CX.zk = {};
          for (const XX in RX.zk) CX.zk[XX] = RX.zk[XX]
        }
        return CX
      }, AX.e.prototype.Nk = function(XX, RX) {
        if (!this.zk) {
          this.zk = {};
          for (const XX of this.instances) XX.zk = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.gG().getCaps().vertexArrayObject ? {} : void 0
        }), this.zk[XX] = null, this._userInstancedBuffersStorage.strides[XX] = RX;
        const CX = this._userInstancedBuffersStorage;
        CX.interleavedKinds = [], CX.interleavedOffsets = [], CX.interleavedRowStride = 0;
        for (const fX in CX.strides) CX.interleavedKinds.push(fX), CX.interleavedOffsets.push(CX.interleavedRowStride), CX.interleavedRowStride += CX.strides[fX];
        CX.interleavedData = new Float32Array(32 * CX.interleavedRowStride);
        for (const fX in CX.interleavedBuffers) CX.interleavedBuffers[fX].buffer.dispose();
        CX.interleavedBuffers = {}, CX.vertexBuffers[XX] = null;
        for (const fX of this.instances) fX.zk[XX] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, AX.e.prototype._processInstancedBuffers = function(XX, RX) {
        const CX = this._userInstancedBuffersStorage,
          fX = CX.interleavedRowStride;
        if (!fX) return;
        const aX = XX ? XX.length : 0,
          nX = (aX + 1) * fX;
        let AX = CX.interleavedData;
        if (AX.length < nX) {
          let XX = AX.length;
          for (; XX < nX;) XX *= 2;
          AX = CX.interleavedData = new Float32Array(XX)
        }
        const oX = CX.interleavedKinds,
          iX = CX.interleavedOffsets;
        let cX = 0;
        RX && (PX(this.zk, oX, iX, AX, cX), cX += fX);
        for (let LX = 0; LX < aX; LX++) PX(XX[LX].zk, oX, iX, AX, cX), cX += fX;
        let dX = "shared",
          hX = CX.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (dX = this._instanceDataStorage.engine.currentRenderPassId, CX.renderPasses || (CX.renderPasses = {}), CX.renderPasses[dX] || (CX.renderPasses[dX] = {}), hX = CX.renderPasses[dX]);
        const GX = CX.interleavedBuffers[dX];
        let NX = !GX || GX.data !== AX;
        for (let LX = 0; !NX && LX < oX.length; LX++) NX = !hX[oX[LX]];
        if (!NX) return void GX.buffer.updateDirectly(AX, 0);
        GX?.buffer.dispose();
        const eX = new LX.c(this.gG(), AX, !0, fX, !1, !0);
        for (let LX = 0; LX < oX.length; LX++) {
          const XX = oX[LX],
            RX = eX.createVertexBuffer(XX, iX[LX], CX.strides[XX]);
          RX.hashCode += RX.byteOffset * 2 ** 24, hX[XX] = RX
        }
        CX.interleavedBuffers[dX] = {
          buffer: eX,
          data: AX
        }, this._invalidateInstanceVertexArrayObject()
      }, AX.e.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const XX in this._userInstancedBuffersStorage.vertexArrayObjects) this.gG().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[XX]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, AX.e.prototype._disposeInstanceSpecificData = function() {
        for (const RX in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[RX].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const RX in this.zk) this._userInstancedBuffersStorage.vertexBuffers[RX] && this._userInstancedBuffersStorage.vertexBuffers[RX].dispose();
        const XX = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (XX) {
          for (const RX in XX) XX[RX].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.zk = {}
      }, (0, cX.f)("BABYLON.InstancedMesh", dX))
    }
  },
  42381: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => EX,
      g: () => rX,
      k: () => DX
    });
    var fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX = CX(38580),
      QX = CX(42064),
      TX = CX(42016),
      uX = CX(40274),
      jX = CX(41997),
      SX = CX(42389),
      zX = CX(42181),
      WX = CX(38547),
      ZX = CX(38664),
      JX = CX(42184),
      pX = CX(42111),
      BX = CX(42393),
      VX = CX(42395),
      MX = CX(42414),
      UX = CX(42265),
      FX = CX(42258),
      xX = CX(42343),
      yX = CX(42424),
      kX = CX(42398),
      mX = CX(41994),
      vX = CX(40278),
      KX = CX(38593),
      qX = CX(41861),
      lX = CX(42144);
    class YX {
      constructor(XX, RX) {
        this.distanceOrScreenCoverage = XX, this.mesh = RX
      }
    }
    class DX {}
    class IX {
      constructor() {
        this.batchCache = new HX(this), this.batchCacheReplacementModeInFrozenMode = new HX(this), this.instancesBufferSize = 2048
      }
    }
    class wX {
      constructor() {
        this.renderPasses = {}
      }
    }
    class HX {
      constructor(XX) {
        this.parent = XX, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class sX {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class OX {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const gX = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class EX extends MX.e {
      static _GetDefaultSideOrientation(XX) {
        return XX || EX.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(XX) {
        this._internalMeshDataInfo._useLODScreenCoverage = XX, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(XX) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== XX && (XX && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(pX.i.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(pX.i.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = XX, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new bX.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new bX.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new bX.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new bX.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new bX.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(XX) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(XX)
      }
      get HaX() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(XX) {
        this._internalMeshDataInfo._forcedInstanceCount = XX
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(XX) {
        this._internalMeshDataInfo._sideOrientation = XX, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === XX || !this._scene.useRightHandedSystem && 0 === XX
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(XX) {
        this.sideOrientation = XX, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(XX) {
        this._internalMeshDataInfo._overrideRenderingFillMode = XX
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(XX) {
        XX && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (XX.sideOrientation = null), this._setMaterial(XX)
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
      set isUnIndexed(XX) {
        this._unIndexed !== XX && (this._unIndexed = XX, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const XX = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return XX ? XX.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const XX = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return XX ? XX.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(XX) {
        this._instanceDataStorage.manualUpdate = XX
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(XX) {
        this._instanceDataStorage.previousManualUpdate = XX
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(XX) {
        this._instanceDataStorage.forceMatrixUpdates = XX
      }
      _copySource(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aX = this.Bx();
        if (XX._geometry && XX._geometry.applyToMesh(this), uX.e.DeepCopy(XX, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "HaX", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "Ix", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "PoX", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = XX, aX.useClonedMeshMap && (XX._internalMeshDataInfo.meshMap || (XX._internalMeshDataInfo.meshMap = {}), XX._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = XX._originalBuilderSideOrientation, this._creationDataStorage = XX._creationDataStorage, XX._ranges) {
          const RX = XX._ranges;
          for (const XX in RX) Object.prototype.hasOwnProperty.call(RX, XX) && RX[XX] && this.createAnimationRange(XX, RX[XX].from, RX[XX].to)
        }
        if (XX.metadata && XX.metadata.clone ? this.metadata = XX.metadata.clone() : this.metadata = XX.metadata, this._internalMetadata = XX._internalMetadata, this.meshBlendingTag = XX.meshBlendingTag, jX.b && jX.b.HasTags(XX) && jX.b.AddTagsTo(this, jX.b.GetTags(XX, !0)), this.OW(XX.isEnabled(!1)), this.parent = XX.parent, this.setPivotMatrix(XX.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + XX.id, this.material = XX.material, !RX) {
          const aX = XX.getDescendants(!0);
          for (let XX = 0; XX < aX.length; XX++) {
            const nX = aX[XX];
            nX._isMesh ? (gX.parent = this, gX.doNotCloneChildren = RX, gX.clonePhysicsImpostor = CX, gX.cloneThinInstances = fX, nX.clone(this.name + "." + nX.name, gX)) : nX.clone && nX.clone(this.name + "." + nX.name, this)
          }
        }
        if (XX.morphTargetManager && (this.morphTargetManager = XX.morphTargetManager), (0, qX.b)(aX.getPhysicsEngine)) {
          const RX = aX.getPhysicsEngine();
          if (CX && RX)
            if (1 === RX.getPluginVersion()) {
              const CX = RX.getImpostorForPhysicsObject(XX);
              CX && (this.physicsImpostor = CX.clone(this))
            } else 2 === RX.getPluginVersion() && XX.physicsBody && XX.physicsBody.clone(this)
        }
        for (let nX = 0; nX < aX.mJ.length; nX++) {
          const RX = aX.mJ[nX];
          RX.emitter === XX && RX.clone(RX.name, this)
        }
        if (this.skeleton = XX.skeleton, fX && (XX._thinInstanceDataStorage.matrixData ? (this.fXX("matrix", new Float32Array(XX._thinInstanceDataStorage.matrixData), 16, !XX._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = XX._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = XX._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = XX._thinInstanceDataStorage.matrixBufferSize, XX._userThinInstanceBuffersStorage)) {
          const RX = XX._userThinInstanceBuffersStorage;
          for (const XX in RX.data) this.fXX(XX, new Float32Array(RX.data[XX]), RX.strides[XX], !RX.vertexBuffers?.[XX]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[XX] = RX.sizes[XX]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(XX) {
        let RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nX = arguments.length > 4 ? arguments[4] : void 0,
          AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(XX, CX), this._internalMeshDataInfo = new OX, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new sX, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = EX.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, CX = this.Bx(), this._instanceDataStorage = new wX, this._instanceDataStorage.engine = CX.gG(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new IX), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (XX, RX, CX) => {
          XX && CX && (this._uniformBuffer ? this.transferToEffect(RX) : CX.bindOnlyWorldMatrix(RX))
        };
        let oX = !1;
        if (fX && void 0 === fX._addToSceneRootNodes) {
          const XX = fX;
          RX = XX.parent ?? null, aX = XX.source ?? null, nX = XX.doNotCloneChildren ?? !1, AX = XX.clonePhysicsImpostor ?? !0, oX = XX.cloneThinInstances ?? !1
        } else RX = fX;
        aX && this._copySource(aX, nX, AX, oX), null !== RX && (this.parent = RX), this._instanceDataStorage.hardwareInstancedRendering = this.gG().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = XX => {
          XX.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new bX.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), aX && aX.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = 0 === this.getTotalVertices() || RX && RX.doNotInstantiate && (!0 === RX.doNotInstantiate || RX.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), XX || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        fX.parent = XX || this.parent, fX.position = this.position.clone(), fX.qd = this.qd.clone(), this.rotationQuaternion ? fX.rotationQuaternion = this.rotationQuaternion.clone() : fX.rotation = this.rotation.clone(), CX && CX(this, fX);
        for (const aX of this.getChildTransformNodes(!0)) "InstancedMesh" === aX.getClassName() && "Mesh" === fX.getClassName() && aX.saX === this ? aX.instantiateHierarchy(fX, {
          doNotInstantiate: RX && RX.doNotInstantiate || !1,
          newSourcedMesh: fX
        }, CX) : aX.instantiateHierarchy(fX, RX, CX);
        return fX
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(XX) {
        let RX = super.toString(XX);
        if (RX += ", n vertices: " + this.getTotalVertices(), RX += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let CX = 0; CX < this.animations.length; CX++) RX += ", animation[0]: " + this.animations[CX].toString(XX);
        if (XX)
          if (this._geometry) {
            const XX = this.laX(),
              CX = this.getVerticesData(pX.i.PositionKind);
            CX && XX && (RX += ", flat shading: " + (CX.length / 3 === XX.length ? "YES" : "NO"))
          } else RX += ", flat shading: UNKNOWN";
        return RX
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const XX of this.instances) XX._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const XX = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((RX, CX) => RX.distanceOrScreenCoverage < CX.distanceOrScreenCoverage ? XX : RX.distanceOrScreenCoverage > CX.distanceOrScreenCoverage ? -XX : 0))
      }
      addLODLevel(XX, RX) {
        if (RX && RX._masterMesh) return vX.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const CX = new YX(XX, RX);
        return this._internalMeshDataInfo._LODLevels.push(CX), RX && (RX._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(XX) {
        const RX = this._internalMeshDataInfo;
        for (let CX = 0; CX < RX._LODLevels.length; CX++) {
          const fX = RX._LODLevels[CX];
          if (fX.distanceOrScreenCoverage === XX) return fX.mesh
        }
        return null
      }
      removeLODLevel(XX) {
        const RX = this._internalMeshDataInfo;
        for (let CX = 0; CX < RX._LODLevels.length; CX++) RX._LODLevels[CX].mesh === XX && (RX._LODLevels.splice(CX, 1), XX && (XX._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(XX, RX) {
        const CX = this._internalMeshDataInfo;
        if (!CX._LODLevels || 0 === CX._LODLevels.length) return this;
        const fX = RX || this.Zk().SaX,
          aX = XX.mode === zX.c.ORTHOGRAPHIC_CAMERA ? XX.minZ : fX.centerWorld.subtract(XX.globalPosition).length();
        let nX = aX,
          AX = 1;
        if (CX._useLODScreenCoverage) {
          const RX = XX.screenArea;
          let CX = fX.radiusWorld * XX.minZ / aX;
          CX = CX * CX * Math.PI, nX = CX / RX, AX = -1
        }
        if (AX * CX._LODLevels[CX._LODLevels.length - 1].distanceOrScreenCoverage > AX * nX) return this.onLODLevelSelection && this.onLODLevelSelection(nX, this, this), this;
        for (let oX = 0; oX < CX._LODLevels.length; oX++) {
          const XX = CX._LODLevels[oX];
          if (AX * XX.distanceOrScreenCoverage < AX * nX) {
            if (XX.mesh) {
              if (4 === XX.mesh.delayLoadState) return XX.mesh._checkDelayState(), this;
              if (2 === XX.mesh.delayLoadState) return this;
              XX.mesh._preActivate(), XX.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(nX, this, XX.mesh), XX.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(nX, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(XX, RX, CX, fX) {
        if (!this._geometry) return null;
        let aX = fX ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[XX]?.getFloatData(this.instances.length + 1, CX || RX && 1 !== this._geometry.meshes.length);
        return aX || (aX = this._geometry.getVerticesData(XX, RX, CX)), aX
      }
      copyVerticesData(XX, RX) {
        this._geometry && this._geometry.copyVerticesData(XX, RX)
      }
      getVertexBuffer(XX, RX) {
        return this._geometry ? (RX ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[XX]) ?? this._geometry.getVertexBuffer(XX) : null
      }
      isVerticesDataPresent(XX, RX) {
        return this._geometry ? !RX && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[XX] || this._geometry.isVerticesDataPresent(XX) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(XX)
      }
      isVertexBufferUpdatable(XX, RX) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(XX);
        if (!RX) {
          const RX = this._userInstancedBuffersStorage?.vertexBuffers[XX];
          if (RX) return RX.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(XX)
      }
      getVerticesDataKinds(XX) {
        if (!this._geometry) {
          const XX = [];
          if (this._delayInfo)
            for (const RX of this._delayInfo) XX.push(RX);
          return XX
        }
        const RX = this._geometry.getVerticesDataKinds();
        if (!XX && this._userInstancedBuffersStorage)
          for (const CX in this._userInstancedBuffersStorage.vertexBuffers) - 1 === RX.indexOf(CX) && RX.push(CX);
        return RX
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      laX(XX, RX) {
        return this._geometry ? this._geometry.laX(XX, RX) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(XX)) return !1;
        if (!this.yJ || 0 === this.yJ.length) return !0;
        if (!XX) return !0;
        const CX = this.gG(),
          fX = this.Bx(),
          aX = RX || CX.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const nX = this.material || fX.defaultMaterial;
        if (nX)
          if (nX._storeEffectOnSubMeshes)
            for (const oX of this.yJ) {
              const XX = oX.RN();
              if (XX)
                if (XX._storeEffectOnSubMeshes) {
                  if (!XX.isReadyForSubMesh(this, oX, aX)) return !1
                } else if (!XX.isReady(this, aX)) return !1
            } else if (!nX.isReady(this, aX)) return !1;
        const AX = CX.currentRenderPassId;
        for (const oX of this.lightSources) {
          const XX = oX.getShadowGenerators();
          if (!XX) continue;
          const RX = XX.values();
          for (let fX = RX.next(); !0 !== fX.done; fX = RX.next()) {
            const XX = fX.value;
            if (XX && (!XX.getShadowMap()?.renderList || XX.getShadowMap()?.renderList && -1 !== XX.getShadowMap()?.renderList?.indexOf(this))) {
              const RX = XX.getShadowMap().renderPassIds ?? [CX.currentRenderPassId];
              for (let fX = 0; fX < RX.length; ++fX) {
                CX.currentRenderPassId = RX[fX];
                for (const RX of this.yJ)
                  if (!XX.isReady(RX, aX, RX.RN()?.needAlphaBlendingForMesh(this) ?? !1)) return CX.currentRenderPassId = AX, !1
              }
              CX.currentRenderPassId = AX
            }
          }
        }
        for (const oX of this._internalMeshDataInfo._LODLevels)
          if (oX.mesh && !oX.mesh.isReady(aX)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      CN() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(XX) {
        this._instanceDataStorage.overridenInstanceCount = XX
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const XX = this._instanceDataStorage.engine.currentRenderPassId;
        let RX = this._instanceDataStorage.renderPasses[XX];
        return RX || (RX = new IX, this._instanceDataStorage.renderPasses[XX] = RX), RX
      }
      _preActivate() {
        const XX = this._internalMeshDataInfo,
          RX = this.Bx().getRenderId();
        return XX._preActivateId === RX || (XX._preActivateId = RX, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(XX) {
        const RX = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return RX.visibleInstances && (RX.visibleInstances.intermediateDefaultRenderId = XX), this
      }
      _registerInstanceForRenderId(XX, RX) {
        const CX = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return CX.visibleInstances || (CX.visibleInstances = {
          defaultRenderId: RX,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), CX.visibleInstances[RX] || (void 0 === CX.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete CX.visibleInstances[CX.previousRenderId], CX.previousRenderId = RX, CX.visibleInstances[RX] = new Array), CX.visibleInstances[RX].push(XX), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.XN || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let XX, RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.Zk().isLocked) return this;
        XX = "object" === typeof RX ? RX : {
          applySkeleton: RX,
          applyMorph: CX
        };
        const fX = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(XX, null, pX.i.PositionKind), fX), this
      }
      _createGlobalSubMesh(XX) {
        const RX = this.getTotalVertices();
        if (!RX || !this.laX()) return null;
        if (this.yJ && this.yJ.length > 0) {
          const CX = this.laX();
          if (!CX) return null;
          const fX = CX.length;
          let aX = !1;
          if (XX) aX = !0;
          else
            for (const XX of this.yJ) {
              if (XX.indexStart + XX.indexCount > fX) {
                aX = !0;
                break
              }
              if (XX.verticesStart + XX.verticesCount > RX) {
                aX = !0;
                break
              }
            }
          if (!aX) return this.yJ[0]
        }
        return this.releaseSubMeshes(), new UX.b(0, 0, RX, 0, this.getTotalIndices() || (this.isUnIndexed ? RX : 0), this)
      }
      subdivide(XX) {
        if (XX < 1) return;
        const RX = this.getTotalIndices();
        let CX = RX / XX | 0,
          fX = 0;
        for (; CX % 3 !== 0;) CX++;
        this.releaseSubMeshes();
        for (let aX = 0; aX < XX && !(fX >= RX); aX++) UX.b.CreateFromIndices(0, fX, fX + CX >= RX ? RX - fX : CX, this, void 0, !1), fX += CX;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(XX, RX, CX, fX);
        else {
          const fX = new BX.b;
          fX.set(RX, XX);
          const aX = this.Bx();
          new VX.d(VX.d.RandomId(), aX, fX, CX, this)
        }
        return this
      }
      removeVerticesData(XX) {
        this._geometry && this._geometry.removeVerticesData(XX)
      }
      markVerticesDataAsUpdatable(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this.getVertexBuffer(XX);
        CX && CX.isUpdatable() !== RX && this.setVerticesData(XX, this.getVerticesData(XX), RX)
      }
      setVerticesBuffer(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = VX.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(XX, CX, RX), this
      }
      updateVerticesData(XX, RX, CX, fX) {
        return this._geometry ? (fX ? (this.makeGeometryUnique(), this.updateVerticesData(XX, RX, CX, !1)) : this._geometry.updateVerticesData(XX, RX, CX), this) : this
      }
      updateMeshPositions(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this.getVerticesData(pX.i.PositionKind);
        if (!CX) return this;
        if (XX(CX), this.updateVerticesData(pX.i.PositionKind, CX, !1, !1), RX) {
          const XX = this.laX(),
            RX = this.getVerticesData(pX.i.NormalKind);
          if (!RX) return this;
          BX.b.ComputeNormals(CX, XX, RX), this.updateVerticesData(pX.i.NormalKind, RX, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const XX = this._geometry,
          RX = this._geometry.copy(VX.d.RandomId());
        return XX.releaseForMesh(this, !0), RX.applyToMesh(this), this
      }
      setIndexBuffer(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aX = this._geometry;
        aX || (aX = new VX.d(VX.d.RandomId(), this.Bx(), void 0, void 0, this)), aX.setIndexBuffer(XX, RX, CX, fX)
      }
      setIndices(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(XX, RX, CX, fX);
        else {
          const fX = new BX.b;
          fX.indices = XX;
          const aX = this.Bx();
          new VX.d(VX.d.RandomId(), aX, fX, CX, this, RX)
        }
        return this
      }
      updateIndices(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(XX, RX, CX), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(XX, RX, CX) {
        let fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const aX = this.Bx().gG();
        let nX;
        if (this._unIndexed)
          if (this._getRenderingFillMode(CX) === FX.e.WireFrameFillMode) nX = XX._getLinesIndexBuffer(this.laX(), aX);
          else nX = null;
        else switch (this._getRenderingFillMode(CX)) {
          case FX.e.PointFillMode:
            nX = null;
            break;
          case FX.e.WireFrameFillMode:
            nX = XX._getLinesIndexBuffer(this.laX(), aX);
            break;
          default:
          case FX.e.TriangleFillMode:
            nX = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(RX, nX, fX)
      }
      _bindDirect(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(XX), CX && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const XX = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const RX in XX) this._userInstancedBuffersStorage.vertexBuffers[RX] = XX[RX]
          }
          this._geometry._bind(XX, RX, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(XX, RX);
        return this
      }
      _draw(XX, RX, CX) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const fX = this.Bx().gG(),
          aX = fX._currentMaterialContext,
          nX = aX && aX.useVertexPulling;
        return this._unIndexed && RX !== FX.e.WireFrameFillMode || RX == FX.e.PointFillMode ? fX.drawArraysType(RX, XX.verticesStart, XX.verticesCount, this.forcedInstanceCount || CX) : RX == FX.e.WireFrameFillMode ? fX.drawElementsType(RX, 0, XX._linesIndexCount, this.forcedInstanceCount || CX) : nX ? fX.drawArraysType(RX, XX.indexStart, XX.indexCount, this.forcedInstanceCount || CX) : fX.drawElementsType(RX, XX.indexStart, XX.indexCount, this.forcedInstanceCount || CX), this
      }
      registerBeforeRender(XX) {
        return this.onBeforeRenderObservable.add(XX), this
      }
      unregisterBeforeRender(XX) {
        return this.onBeforeRenderObservable.removeCallback(XX), this
      }
      registerAfterRender(XX) {
        return this.onAfterRenderObservable.add(XX), this
      }
      unregisterAfterRender(XX) {
        return this.onAfterRenderObservable.removeCallback(XX), this
      }
      _getInstancesRenderList(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (RX) return CX.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[XX] = !1, CX.batchCacheReplacementModeInFrozenMode.renderSelf[XX] = !0, CX.batchCacheReplacementModeInFrozenMode;
          if (CX.previousBatch) return CX.previousBatch
        }
        const fX = this.Bx(),
          aX = fX._isInIntermediateRendering(),
          nX = aX ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          AX = CX.batchCache;
        if (AX.mustReturn = !1, AX.renderSelf[XX] = RX || !nX && this.isEnabled() && this.isVisible, AX.visibleInstances[XX] = null, CX.visibleInstances && !RX) {
          const RX = CX.visibleInstances,
            nX = fX.getRenderId(),
            oX = aX ? RX.intermediateDefaultRenderId : RX.defaultRenderId;
          AX.visibleInstances[XX] = RX[nX], !AX.visibleInstances[XX] && oX && (AX.visibleInstances[XX] = RX[oX])
        }
        return AX.hardwareInstancedRendering[XX] = !RX && this._instanceDataStorage.hardwareInstancedRendering && null !== AX.visibleInstances[XX] && void 0 !== AX.visibleInstances[XX], CX.previousBatch = AX, AX
      }
      _updateInstancedBuffers(XX, RX, CX, fX, aX, nX) {
        const AX = RX.visibleInstances[XX._id],
          oX = AX ? AX.length : 0,
          iX = RX.parent,
          LX = this._instanceDataStorage;
        let cX = iX.instancesBuffer,
          dX = iX.instancesPreviousBuffer,
          hX = 0,
          PX = 0;
        const GX = RX.renderSelf[XX._id],
          NX = this._scene.floatingOriginOffset,
          eX = !cX || CX !== iX.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !iX.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || LX.isFrozen && !eX) PX = (GX ? 1 : 0) + oX;
        else {
          const RX = this.getWorldMatrix();
          if (GX) {
            this._scene.needsPreviousWorldMatrices && (LX.masterMeshPreviousWorldMatrix ? (LX.masterMeshPreviousWorldMatrix.copyToArray(iX.instancesPreviousData, hX), LX.masterMeshPreviousWorldMatrix.YV(RX)) : (LX.masterMeshPreviousWorldMatrix = RX.clone(), LX.masterMeshPreviousWorldMatrix.copyToArray(iX.instancesPreviousData, hX))), RX.copyToArray(iX.instancesData, hX);
            const XX = RX.CaX();
            iX.instancesData[hX + 12] = XX[12] - NX.x, iX.instancesData[hX + 13] = XX[13] - NX.y, iX.instancesData[hX + 14] = XX[14] - NX.z, hX += 16, PX++
          }
          if (AX) {
            if (EX.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && XX.RN()?.needAlphaBlendingForMesh(XX.getRenderingMesh())) {
              const XX = this._scene.activeCamera.globalPosition;
              for (let RX = 0; RX < AX.length; RX++) {
                const CX = AX[RX];
                CX._distanceToCamera = WX.r.Distance(CX.Zk().SaX.centerWorld, XX)
              }
              AX.sort(((XX, RX) => XX._distanceToCamera > RX._distanceToCamera ? -1 : XX._distanceToCamera < RX._distanceToCamera ? 1 : 0))
            }
            for (let XX = 0; XX < AX.length; XX++) {
              const RX = AX[XX],
                CX = RX.getWorldMatrix();
              CX.copyToArray(iX.instancesData, hX), this._scene.needsPreviousWorldMatrices && (RX._previousWorldMatrix ? (RX._previousWorldMatrix.copyToArray(iX.instancesPreviousData, hX), RX._previousWorldMatrix.YV(CX)) : (RX._previousWorldMatrix = CX.clone(), RX._previousWorldMatrix.copyToArray(iX.instancesPreviousData, hX)));
              const fX = CX.CaX();
              iX.instancesData[hX + 12] = fX[12] - NX.x, iX.instancesData[hX + 13] = fX[13] - NX.y, iX.instancesData[hX + 14] = fX[14] - NX.z, hX += 16, PX++
            }
          }
        }
        if (eX) {
          let XX;
          if (cX && cX.dispose(), dX && dX.dispose(), cX = new pX.c(fX, iX.instancesData, !0, 16, !1, !0), iX.instancesBuffer = cX, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.gG().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) XX = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const RX = this._instanceDataStorage.engine.currentRenderPassId;
            XX = this._userInstancedBuffersStorage.renderPasses[RX], XX || (this._userInstancedBuffersStorage.renderPasses[RX] = XX = {})
          }
          XX.world0 = cX.createVertexBuffer("world0", 0, 4), XX.world1 = cX.createVertexBuffer("world1", 4, 4), XX.world2 = cX.createVertexBuffer("world2", 8, 4), XX.world3 = cX.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (dX = new pX.c(fX, iX.instancesPreviousData, !0, 16, !1, !0), iX.instancesPreviousBuffer = dX, XX.previousWorld0 = dX.createVertexBuffer("previousWorld0", 0, 4), XX.previousWorld1 = dX.createVertexBuffer("previousWorld1", 4, 4), XX.previousWorld2 = dX.createVertexBuffer("previousWorld2", 8, 4), XX.previousWorld3 = dX.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (cX.updateDirectly(iX.instancesData, 0, PX), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || dX.updateDirectly(iX.instancesPreviousData, 0, PX));
        this._processInstancedBuffers(AX, GX), nX && void 0 !== aX && (this.Bx()._activeIndices.addCount(XX.indexCount * PX, !1), fX._currentDrawContext && (fX._currentDrawContext.useInstancing = !0), this._bind(XX, nX, aX), this._draw(XX, aX, PX)), !this._scene.needsPreviousWorldMatrices || eX || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || dX.updateDirectly(iX.instancesData, 0, PX)
      }
      _renderWithInstances(XX, RX, CX, fX, aX) {
        const nX = CX.visibleInstances[XX._id],
          AX = nX ? nX.length : 0,
          oX = CX.parent,
          iX = oX.instancesBufferSize,
          LX = 16 * (AX + 1) * 4;
        for (; oX.instancesBufferSize < LX;) oX.instancesBufferSize *= 2;
        return oX.instancesData && iX == oX.instancesBufferSize || (oX.instancesData = new Float32Array(oX.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !oX.instancesPreviousData || iX != oX.instancesBufferSize) && (oX.instancesPreviousData = new Float32Array(oX.instancesBufferSize / 4)), this._updateInstancedBuffers(XX, CX, iX, aX, RX, fX), aX.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(XX, RX, CX, fX) {
        const aX = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.Bx()._activeIndices.addCount(XX.indexCount * aX, !1), fX._currentDrawContext && (fX._currentDrawContext.useInstancing = !0), this._bind(XX, CX, RX), this._draw(XX, RX, aX), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, aX) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), fX.unbindInstanceAttributes()
      }
      _processInstancedBuffers(XX, RX) {}
      _processRendering(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = this.Bx(),
          LX = iX.gG();
        if (fX = this._getRenderingFillMode(fX), nX && RX.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(RX, fX, CX, LX), this;
        if (nX) this._renderWithInstances(RX, fX, aX, CX, LX);
        else {
          LX._currentDrawContext && (LX._currentDrawContext.useInstancing = !1);
          let CX = 0;
          aX.renderSelf[RX._id] && (AX && AX(!1, XX.getWorldMatrix(), oX), CX++, this._draw(RX, fX, this._instanceDataStorage.overridenInstanceCount));
          const nX = aX.visibleInstances[RX._id];
          if (nX) {
            const XX = nX.length;
            CX += XX;
            for (let CX = 0; CX < XX; CX++) {
              const XX = nX[CX].getWorldMatrix();
              AX && AX(!0, XX, oX), this._draw(RX, fX)
            }
          }
          iX._activeIndices.addCount(RX.indexCount * CX, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        XX?.instancesBuffer && (RX && XX.instancesBuffer.dispose(), XX.instancesBuffer = null), XX?.instancesPreviousBuffer && (RX && XX.instancesPreviousBuffer.dispose(), XX.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RX in this._instanceDataStorage.renderPasses) {
          const CX = this._instanceDataStorage.renderPasses[RX];
          this._disposeInstanceDataStorageRenderPass(CX, XX)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, XX), this._userInstancedBuffersStorage) {
          for (const RX in this._userInstancedBuffersStorage.vertexBuffers) {
            const CX = this._userInstancedBuffersStorage.vertexBuffers[RX];
            CX && (XX && CX.dispose(), this._userInstancedBuffersStorage.vertexBuffers[RX] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(XX)
      }
      _releaseRenderPassId(XX) {
        const RX = this._instanceDataStorage.renderPasses[XX];
        if (RX && (this._disposeInstanceDataStorageRenderPass(RX, !0), delete this._instanceDataStorage.renderPasses[XX]), this._userInstancedBuffersStorage?.renderPasses) {
          const RX = this._userInstancedBuffersStorage.renderPasses[XX];
          if (RX)
            for (const XX in RX) RX[XX]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[XX]
        }
        const CX = this._userInstancedBuffersStorage?.interleavedBuffers;
        CX?.[XX] && (CX[XX].buffer.dispose(), delete CX[XX])
      }
      _freeze() {
        if (this.yJ) {
          for (let XX = 0; XX < this.yJ.length; XX++) this._getInstancesRenderList(XX);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const XX in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[XX].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const nX = this._scene.gG(),
          AX = nX.currentRenderPassId;
        if (void 0 !== XX && (nX.currentRenderPassId = XX), fX)(!aX || aX && fX.isInFrustum(this._scene._frustumPlanes)) && this.render(fX, !!RX, CX);
        else
          for (let oX = 0; oX < this.yJ.length; oX++) {
            const XX = this.yJ[oX];
            (!aX || aX && XX.isInFrustum(this._scene._frustumPlanes)) && this.render(XX, !!RX, CX)
          }
        return void 0 !== XX && (nX.currentRenderPassId = AX), this
      }
      directRender() {
        if (!this.yJ) return this;
        for (const XX of this.yJ) this.render(XX, !1);
        return this
      }
      render(XX, RX, CX) {
        const fX = this.Bx(),
          aX = fX.gG();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const nX = fX.activeCameras?.length ?? 0,
          AX = nX > 1 && fX.activeCamera === fX.activeCameras[0] || nX <= 1,
          oX = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== aX.currentRenderPassId;
        if (AX && this._checkOcclusionQuery(oX) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const iX = this._getInstancesRenderList(XX._id, !!CX);
        if (iX.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let LX = 0,
          cX = null;
        this.ignoreCameraMaxZ && fX.activeCamera && !fX._isInIntermediateRendering() && (LX = fX.activeCamera.maxZ, cX = fX.activeCamera, fX.activeCamera.maxZ = 0, fX.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const dX = XX.getRenderingMesh(),
          hX = iX.hardwareInstancedRendering[XX._id] || dX.hasThinInstances || !!this._userInstancedBuffersStorage && !XX.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          PX = this._instanceDataStorage,
          GX = XX.RN();
        if (!GX) return cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), this;
        if (PX.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === GX) {
          if (GX._storeEffectOnSubMeshes && !XX._drawWrapper?._wasPreviouslyReady || !GX._storeEffectOnSubMeshes && !GX._getDrawWrapper()._wasPreviouslyReady) return cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), this
        } else {
          if (GX._storeEffectOnSubMeshes) {
            if (!GX.isReadyForSubMesh(this, XX, hX)) return cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), this
          } else if (!GX.isReady(this, hX)) return cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = GX
        }
        if (RX) {
          const XX = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === XX.alphaModes.length) aX.setAlphaMode(XX.alphaMode);
          else
            for (let RX = 0; RX < XX.alphaModes.length; RX++) {
              const CX = XX.alphaModes[RX];
              aX.setAlphaMode(void 0 !== CX ? CX : 2, !1, RX)
            }
        }
        let NX;
        NX = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? XX._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const eX = NX?.effect ?? null;
        for (let zX = 0, WX = fX._beforeRenderingMeshStage; zX < WX.length; zX++) {
          WX[zX].action(this, XX, iX, eX)
        }
        if (!NX || !eX) return cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), this;
        const bX = CX || this;
        let QX;
        if (!PX.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const XX = bX._getWorldMatrixDeterminant();
          QX = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), XX < 0 && (QX = QX === FX.e.ClockWiseSideOrientation ? FX.e.CounterClockWiseSideOrientation : FX.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = QX
        }
        const TX = this._internalMeshDataInfo._effectiveMaterial._preBind(NX, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && aX.setDepthWrite(!0);
        const uX = this._internalMeshDataInfo._effectiveMaterial,
          jX = uX.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), hX || this._bind(XX, eX, jX, !1);
        const SX = bX.getWorldMatrix();
        uX._storeEffectOnSubMeshes ? uX.bindForSubMesh(SX, this, XX) : uX.bind(SX, this);
        try {
          xX.d._BindAttachmentsForEffect(aX, eX) && (!uX.backFaceCulling && uX.separateCullingPass && (aX.setState(!0, uX.zOffset, !1, !TX, uX.cullBackFaces, uX.stencil, uX.zOffsetUnits), this._processRendering(this, XX, eX, jX, iX, hX, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), aX.setState(!0, uX.zOffset, !1, TX, uX.cullBackFaces, uX.stencil, uX.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(XX)), this._processRendering(this, XX, eX, jX, iX, hX, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          xX.d._RestoreAttachments(aX)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let zX = 0, WX = fX._afterRenderingMeshStage; zX < WX.length; zX++) {
          WX[zX].action(this, XX, iX, eX)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), cX && (cX.maxZ = LX, fX.updateTransformMatrix(!0)), 2 !== fX.performancePriority || PX.isFrozen || this._freeze(), this
      }
      _renderRunFollower(XX, RX) {
        const CX = this._scene,
          fX = CX._engine;
        if (fX.isWebGPU || XX._mesh !== this || 0 !== this.instances.length || this.render !== EX.prototype.render) return !1;
        const aX = XX.RN();
        if (!aX || aX !== CX._cachedMaterial || void 0 === aX._canBindRunFollower) return !1;
        const nX = XX._drawWrapper,
          AX = nX?.effect;
        if (!AX || AX !== CX._cachedEffect || this.visibility !== CX._cachedVisibility || nX._forceRebindOnNextCall) return !1;
        const oX = this.hasThinInstances;
        if (!oX && this._userInstancedBuffersStorage) return !1;
        if (!nX._wasPreviouslyReady || nX._wasPreviouslyUsingInstances !== oX) return !1;
        const iX = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || CX._isInIntermediateRendering() || 0 !== CX._beforeRenderingMeshStage.length || 0 !== CX._afterRenderingMeshStage.length || iX._onBeforeRenderObservable?.hasObservers() || iX._onBeforeBindObservable?.hasObservers() || iX._onAfterRenderObservable?.hasObservers()) return !1;
        const LX = this.occlusionType;
        if (void 0 !== LX && LX !== MX.e.OCCLUSION_TYPE_NONE || !aX._canBindRunFollower(CX, fX, this, XX, AX)) return !1;
        const cX = this._internalAbstractMeshDataInfo,
          dX = cX._isActiveIntermediate;
        dX ? cX._isActiveIntermediate = !1 : cX._isActive = !1;
        const hX = CX.activeCameras?.length ?? 0;
        (hX > 1 && CX.activeCamera === CX.activeCameras[0] || hX <= 1) && this._checkOcclusionQuery(!1);
        const PX = this._getInstancesRenderList(XX._id);
        if (PX.mustReturn) return !0;
        if (!oX && !PX.renderSelf[XX._id]) return dX ? cX._isActiveIntermediate = !0 : cX._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (iX._effectiveMaterial = aX, RX)
          if (1 === aX.alphaModes.length) fX.setAlphaMode(aX.alphaMode);
          else
            for (let NX = 0; NX < aX.alphaModes.length; NX++) {
              const XX = aX.alphaModes[NX];
              fX.setAlphaMode(void 0 !== XX ? XX : 2, !1, NX)
            }
        if (aX.backFaceCulling || null !== aX.sideOrientation || aX._twoSidedLighting) {
          const XX = this._getWorldMatrixDeterminant();
          let RX = aX._getEffectiveOrientation(this);
          XX < 0 && (RX = RX === FX.e.ClockWiseSideOrientation ? FX.e.CounterClockWiseSideOrientation : FX.e.ClockWiseSideOrientation), iX._effectiveSideOrientation = RX
        }
        aX._preBind(nX, iX._effectiveSideOrientation), aX.forceDepthWrite && fX.setDepthWrite(!0);
        const GX = aX.fillMode;
        return oX || this._bind(XX, AX, GX, !1), aX._bindRunFollower(this.getWorldMatrix(), this, XX, AX), this._processRendering(this, XX, AX, GX, PX, oX, this._onBeforeDraw, aX), aX.unbind(), 2 === CX.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(pX.i.MatricesWeightsKind) && (this.isVerticesDataPresent(pX.i.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const XX = this.getVerticesData(pX.i.MatricesWeightsKind),
          RX = XX.length;
        for (let CX = 0; CX < RX; CX += 4) {
          const RX = XX[CX] + XX[CX + 1] + XX[CX + 2] + XX[CX + 3];
          if (0 === RX) XX[CX] = 1;
          else {
            const fX = 1 / RX;
            XX[CX] *= fX, XX[CX + 1] *= fX, XX[CX + 2] *= fX, XX[CX + 3] *= fX
          }
        }
        this.setVerticesData(pX.i.MatricesWeightsKind, XX)
      }
      _normalizeSkinWeightsAndExtra() {
        const XX = this.getVerticesData(pX.i.MatricesWeightsExtraKind),
          RX = this.getVerticesData(pX.i.MatricesWeightsKind),
          CX = RX.length;
        for (let fX = 0; fX < CX; fX += 4) {
          let CX = RX[fX] + RX[fX + 1] + RX[fX + 2] + RX[fX + 3];
          if (CX += XX[fX] + XX[fX + 1] + XX[fX + 2] + XX[fX + 3], 0 === CX) RX[fX] = 1;
          else {
            const aX = 1 / CX;
            RX[fX] *= aX, RX[fX + 1] *= aX, RX[fX + 2] *= aX, RX[fX + 3] *= aX, XX[fX] *= aX, XX[fX + 1] *= aX, XX[fX + 2] *= aX, XX[fX + 3] *= aX
          }
        }
        this.setVerticesData(pX.i.MatricesWeightsKind, RX), this.setVerticesData(pX.i.MatricesWeightsKind, XX)
      }
      validateSkinning() {
        const XX = this.getVerticesData(pX.i.MatricesWeightsExtraKind),
          RX = this.getVerticesData(pX.i.MatricesWeightsKind);
        if (null === RX || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Wd: "not skinned"
        };
        const CX = RX.length;
        let fX = 0,
          aX = 0,
          nX = 0,
          AX = 0;
        const oX = null === XX ? 4 : 8,
          iX = [];
        for (let PX = 0; PX <= oX; PX++) iX[PX] = 0;
        for (let PX = 0; PX < CX; PX += 4) {
          let CX = RX[PX],
            LX = CX,
            cX = 0 === LX ? 0 : 1;
          for (let aX = 1; aX < oX; aX++) {
            const nX = aX < 4 ? RX[PX + aX] : XX[PX + aX - 4];
            nX > CX && fX++, 0 !== nX && cX++, LX += nX, CX = nX
          }
          if (iX[cX]++, cX > nX && (nX = cX), 0 === LX) aX++;
          else {
            const CX = 1 / LX;
            let fX = 0;
            for (let aX = 0; aX < oX; aX++) fX += aX < 4 ? Math.abs(RX[PX + aX] - RX[PX + aX] * CX) : Math.abs(XX[PX + aX - 4] - XX[PX + aX - 4] * CX);
            fX > .001 && AX++
          }
        }
        const LX = this.skeleton.bones.length,
          cX = this.getVerticesData(pX.i.MatricesIndicesKind),
          dX = this.getVerticesData(pX.i.MatricesIndicesExtraKind);
        let hX = 0;
        for (let PX = 0; PX < CX; PX += 4)
          for (let XX = 0; XX < oX; XX++) {
            const RX = XX < 4 ? cX[PX + XX] : dX[PX + XX - 4];
            (RX >= LX || RX < 0) && hX++
          }
        return {
          skinned: !0,
          valid: 0 === aX && 0 === AX && 0 === hX,
          Wd: "Number of Weights = " + CX / 4 + "\nMaximum influences = " + nX + "\nMissing Weights = " + aX + "\nNot Sorted = " + fX + "\nNot Normalized = " + AX + "\nWeightCounts = [" + iX + "]\nNumber of bones = " + LX + "\nBad Bone Indices = " + hX
        }
      }
      _checkDelayState() {
        const XX = this.Bx();
        return this._geometry ? this._geometry.load(XX) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(XX)), this
      }
      _queueLoad(XX) {
        XX.addPendingData(this);
        const RX = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const CX = await XX._loadDelayedFileAsync(this.delayLoadingFile, RX, !0);
            CX instanceof ArrayBuffer ? this._delayLoadingFunction(CX, this) : this._delayLoadingFunction(JSON.parse(CX), this);
            for (const XX of this.instances) XX.refreshBoundingInfo(), XX._syncSubMeshes();
            this.delayLoadState = 1, XX.removePendingData(this)
          } catch (CX) {
            XX.removePendingData(this), XX.mp || vX.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${CX}`)
          }
        })(), this
      }
      isInFrustum(XX) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(XX) && (this._checkDelayState(), !0))
      }
      setMaterialById(XX) {
        const RX = this.Bx().materials;
        let CX;
        for (CX = RX.length - 1; CX > -1; CX--)
          if (RX[CX].id === XX) return this.material = RX[CX], this;
        const fX = this.Bx().multiMaterials;
        for (CX = fX.length - 1; CX > -1; CX--)
          if (fX[CX].id === XX) return this.material = fX[CX], this;
        return this
      }
      getAnimatables() {
        const XX = [];
        return this.material && XX.push(this.material), this.skeleton && XX.push(this.skeleton), XX
      }
      bakeTransformIntoVertices(XX) {
        if (!this.isVerticesDataPresent(pX.i.PositionKind)) return this;
        const RX = this.yJ.splice(0);
        this._resetPointsArrayCache();
        let CX = this.getVerticesData(pX.i.PositionKind);
        const fX = WX.r.Zero();
        let aX;
        for (aX = 0; aX < CX.length; aX += 3) WX.r.TransformCoordinatesFromFloatsToRef(CX[aX], CX[aX + 1], CX[aX + 2], XX, fX).toArray(CX, aX);
        if (this.setVerticesData(pX.i.PositionKind, CX, this.getVertexBuffer(pX.i.PositionKind).isUpdatable()), this.isVerticesDataPresent(pX.i.NormalKind)) {
          for (CX = this.getVerticesData(pX.i.NormalKind), aX = 0; aX < CX.length; aX += 3) WX.r.TransformNormalFromFloatsToRef(CX[aX], CX[aX + 1], CX[aX + 2], XX, fX).normalize().toArray(CX, aX);
          this.setVerticesData(pX.i.NormalKind, CX, this.getVertexBuffer(pX.i.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(pX.i.TangentKind)) {
          for (CX = this.getVerticesData(pX.i.TangentKind), aX = 0; aX < CX.length; aX += 4) WX.r.TransformNormalFromFloatsToRef(CX[aX], CX[aX + 1], CX[aX + 2], XX, fX).normalize().toArray(CX, aX);
          this.setVerticesData(pX.i.TangentKind, CX, this.getVertexBuffer(pX.i.TangentKind).isUpdatable())
        }
        return XX.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.yJ = RX, this
      }
      bakeCurrentTransformIntoVertices() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(XX), this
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (RX && void 0 === RX._addToSceneRootNodes) {
          const CX = RX;
          return gX.source = this, gX.doNotCloneChildren = CX.doNotCloneChildren, gX.clonePhysicsImpostor = CX.clonePhysicsImpostor, gX.cloneThinInstances = CX.cloneThinInstances, new EX(XX, this.Bx(), gX)
        }
        return new EX(XX, this.Bx(), RX, this, CX, fX)
      }
      dispose(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const CX = this._internalMeshDataInfo;
        if (CX._onBeforeDrawObservable && CX._onBeforeDrawObservable.clear(), CX._onBeforeBindObservable && CX._onBeforeBindObservable.clear(), CX._onBeforeRenderObservable && CX._onBeforeRenderObservable.clear(), CX._onAfterRenderObservable && CX._onAfterRenderObservable.clear(), CX._onBetweenPassObservable && CX._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (CX.meshMap)
            for (const XX in CX.meshMap) {
              const RX = CX.meshMap[XX];
              RX && (RX._internalMeshDataInfo._source = null, CX.meshMap[XX] = void 0)
            }
          CX._source && CX._source._internalMeshDataInfo.meshMap && (CX._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const XX = this.Bx().meshes;
          for (const RX of XX) {
            const XX = RX;
            XX._internalMeshDataInfo && XX._internalMeshDataInfo._source && XX._internalMeshDataInfo._source === this && (XX._internalMeshDataInfo._source = null)
          }
        }
        CX._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(XX, RX)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(XX, RX, CX, fX, aX, nX) {
        let AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          oX = arguments.length > 7 ? arguments[7] : void 0;
        const iX = this.Bx();
        return (0, TX.r)(XX, (XX => {
          const oX = XX.width,
            iX = XX.height,
            LX = this.gG().createCanvas(oX, iX).getContext("2d");
          LX.drawImage(XX, 0, 0);
          const cX = LX.getImageData(0, 0, oX, iX).data;
          this.applyDisplacementMapFromBuffer(cX, oX, iX, RX, CX, aX, nX, AX), fX && fX(this)
        }), oX || (() => {}), iX.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(XX, RX, CX, fX, aX, nX, AX) {
        let oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(pX.i.PositionKind) || !this.isVerticesDataPresent(pX.i.NormalKind) || !this.isVerticesDataPresent(pX.i.UVKind)) return vX.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const iX = this.getVerticesData(pX.i.PositionKind, !0, !0),
          LX = this.getVerticesData(pX.i.NormalKind),
          cX = this.getVerticesData(pX.i.UVKind);
        let dX = WX.r.Zero();
        const hX = WX.r.Zero(),
          PX = WX.n.Zero();
        nX = nX || WX.n.Zero(), AX = AX || new WX.n(1, 1);
        for (let GX = 0; GX < iX.length; GX += 3) {
          WX.r.FromArrayToRef(iX, GX, dX), WX.r.FromArrayToRef(LX, GX, hX), WX.n.FromArrayToRef(cX, GX / 3 * 2, PX);
          const oX = 4 * ((Math.abs(PX.x * AX.x + nX.x % 1) * (RX - 1) % RX | 0) + (Math.abs(PX.y * AX.y + nX.y % 1) * (CX - 1) % CX | 0) * RX),
            NX = .3 * (XX[oX] / 255) + .59 * (XX[oX + 1] / 255) + .11 * (XX[oX + 2] / 255);
          hX.normalize(), hX.scaleInPlace(fX + (aX - fX) * NX), dX = dX.add(hX), dX.toArray(iX, GX)
        }
        return BX.b.ComputeNormals(iX, this.laX(), LX), oX ? (this.setVerticesData(pX.i.PositionKind, iX), this.setVerticesData(pX.i.NormalKind, LX), this.setVerticesData(pX.i.UVKind, cX)) : (this.updateVerticesData(pX.i.PositionKind, iX), this.updateVerticesData(pX.i.NormalKind, LX)), this
      }
      _getFlattenedNormals(XX, RX) {
        const CX = new Float32Array(3 * XX.length);
        let fX = 0;
        const aX = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let nX = 0; nX < XX.length; nX += 3) {
          const AX = WX.r.FromArray(RX, 3 * XX[nX]),
            oX = WX.r.FromArray(RX, 3 * XX[nX + 1]),
            iX = WX.r.FromArray(RX, 3 * XX[nX + 2]),
            LX = AX.subtract(oX),
            cX = iX.subtract(oX),
            dX = WX.r.Normalize(WX.r.Cross(LX, cX));
          aX && dX.scaleInPlace(-1);
          for (let XX = 0; XX < 3; XX++) CX[fX++] = dX.x, CX[fX++] = dX.y, CX[fX++] = dX.z
        }
        return CX
      }
      _convertToUnIndexedMesh() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = this.getVerticesDataKinds().filter((XX => !this.getVertexBuffer(XX)?.getIsInstanced())),
          CX = this.laX(!1, !0),
          fX = {},
          aX = (XX, RX) => {
            const fX = new Float32Array(CX.length * RX);
            let aX = 0;
            for (let nX = 0; nX < CX.length; nX++)
              for (let AX = 0; AX < RX; AX++) fX[aX++] = XX[CX[nX] * RX + AX];
            return fX
          },
          nX = this.Zk(),
          AX = this.geometry ? this.yJ.slice(0) : [];
        for (const oX of RX) fX[oX] = this.getVerticesData(oX);
        for (const oX of RX) {
          const RX = this.getVertexBuffer(oX),
            nX = RX.getSize();
          if (XX && oX === pX.i.NormalKind) {
            const XX = this._getFlattenedNormals(CX, fX[pX.i.PositionKind]);
            this.setVerticesData(pX.i.NormalKind, XX, RX.isUpdatable(), nX)
          } else this.setVerticesData(oX, aX(fX[oX], nX), RX.isUpdatable(), nX)
        }
        if (this.morphTargetManager) {
          for (let RX = 0; RX < this.morphTargetManager.numTargets; RX++) {
            const fX = this.morphTargetManager.getTarget(RX),
              nX = fX.getPositions();
            fX.LoX(aX(nX, 3));
            const AX = fX.getNormals();
            AX && fX.setNormals(XX ? this._getFlattenedNormals(CX, nX) : aX(AX, 3));
            const oX = fX.getTangents();
            oX && fX.setTangents(aX(oX, 3));
            const iX = fX.getUVs();
            iX && fX.setUVs(aX(iX, 2));
            const LX = fX.getColors();
            LX && fX.setColors(aX(LX, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let oX = 0; oX < CX.length; oX++) CX[oX] = oX;
        this.setIndices(CX), this._unIndexed = !0, this.releaseSubMeshes();
        for (const oX of AX) {
          const XX = oX.Zk();
          UX.b.AddToMesh(oX.materialIndex, oX.indexStart, oX.indexCount, oX.indexStart, oX.indexCount, this).setBoundingInfo(XX)
        }
        return this.setBoundingInfo(nX), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = BX.b.ExtractFromMesh(this);
        let CX;
        if (XX && this.isVerticesDataPresent(pX.i.NormalKind) && RX.normals) {
          for (CX = 0; CX < RX.normals.length; CX++) RX.normals[CX] *= -1;
          this.setVerticesData(pX.i.NormalKind, RX.normals, this.isVertexBufferUpdatable(pX.i.NormalKind))
        }
        if (RX.indices) {
          let XX;
          for (CX = 0; CX < RX.indices.length; CX += 3) XX = RX.indices[CX + 1], RX.indices[CX + 1] = RX.indices[CX + 2], RX.indices[CX + 2] = XX;
          this.setIndices(RX.indices, null, this.isVertexBufferUpdatable(pX.i.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const RX = BX.b.ExtractFromMesh(this),
          CX = RX.indices && !Array.isArray(RX.indices) && Array.from ? Array.from(RX.indices) : RX.indices,
          fX = RX.positions && !Array.isArray(RX.positions) && Array.from ? Array.from(RX.positions) : RX.positions,
          aX = RX.uvs && !Array.isArray(RX.uvs) && Array.from ? Array.from(RX.uvs) : RX.uvs,
          nX = RX.normals && !Array.isArray(RX.normals) && Array.from ? Array.from(RX.normals) : RX.normals;
        if (CX && fX) {
          RX.indices = CX, RX.positions = fX, aX && (RX.uvs = aX), nX && (RX.normals = nX);
          const AX = XX + 1,
            oX = [];
          for (let XX = 0; XX < AX + 1; XX++) oX[XX] = [];
          let iX, LX;
          const cX = new WX.r(0, 0, 0),
            dX = new WX.r(0, 0, 0),
            hX = new WX.n(0, 0),
            PX = [],
            GX = [],
            NX = [];
          let eX, bX, QX, TX = fX.length;
          aX && (bX = aX.length), nX && (QX = nX.length);
          for (let XX = 0; XX < CX.length; XX += 3) {
            GX[0] = CX[XX], GX[1] = CX[XX + 1], GX[2] = CX[XX + 2];
            for (let XX = 0; XX < 3; XX++)
              if (iX = GX[XX], LX = GX[(XX + 1) % 3], void 0 === NX[iX] && void 0 === NX[LX] ? (NX[iX] = [], NX[LX] = []) : (void 0 === NX[iX] && (NX[iX] = []), void 0 === NX[LX] && (NX[LX] = [])), void 0 === NX[iX][LX] && void 0 === NX[LX][iX]) {
                NX[iX][LX] = [], cX.x = (fX[3 * LX] - fX[3 * iX]) / AX, cX.y = (fX[3 * LX + 1] - fX[3 * iX + 1]) / AX, cX.z = (fX[3 * LX + 2] - fX[3 * iX + 2]) / AX, nX && (dX.x = (nX[3 * LX] - nX[3 * iX]) / AX, dX.y = (nX[3 * LX + 1] - nX[3 * iX + 1]) / AX, dX.z = (nX[3 * LX + 2] - nX[3 * iX + 2]) / AX), aX && (hX.x = (aX[2 * LX] - aX[2 * iX]) / AX, hX.y = (aX[2 * LX + 1] - aX[2 * iX + 1]) / AX), NX[iX][LX].push(iX);
                for (let XX = 1; XX < AX; XX++) NX[iX][LX].push(fX.length / 3), fX[TX++] = fX[3 * iX] + XX * cX.x, fX[TX++] = fX[3 * iX + 1] + XX * cX.y, fX[TX++] = fX[3 * iX + 2] + XX * cX.z, nX && (nX[QX++] = nX[3 * iX] + XX * dX.x, nX[QX++] = nX[3 * iX + 1] + XX * dX.y, nX[QX++] = nX[3 * iX + 2] + XX * dX.z), aX && (aX[bX++] = aX[2 * iX] + XX * hX.x, aX[bX++] = aX[2 * iX + 1] + XX * hX.y);
                NX[iX][LX].push(LX), NX[LX][iX] = [], eX = NX[iX][LX].length;
                for (let XX = 0; XX < eX; XX++) NX[LX][iX][XX] = NX[iX][LX][eX - 1 - XX]
              } oX[0][0] = CX[XX], oX[1][0] = NX[CX[XX]][CX[XX + 1]][1], oX[1][1] = NX[CX[XX]][CX[XX + 2]][1];
            for (let RX = 2; RX < AX; RX++) {
              oX[RX][0] = NX[CX[XX]][CX[XX + 1]][RX], oX[RX][RX] = NX[CX[XX]][CX[XX + 2]][RX], cX.x = (fX[3 * oX[RX][RX]] - fX[3 * oX[RX][0]]) / RX, cX.y = (fX[3 * oX[RX][RX] + 1] - fX[3 * oX[RX][0] + 1]) / RX, cX.z = (fX[3 * oX[RX][RX] + 2] - fX[3 * oX[RX][0] + 2]) / RX, nX && (dX.x = (nX[3 * oX[RX][RX]] - nX[3 * oX[RX][0]]) / RX, dX.y = (nX[3 * oX[RX][RX] + 1] - nX[3 * oX[RX][0] + 1]) / RX, dX.z = (nX[3 * oX[RX][RX] + 2] - nX[3 * oX[RX][0] + 2]) / RX), aX && (hX.x = (aX[2 * oX[RX][RX]] - aX[2 * oX[RX][0]]) / RX, hX.y = (aX[2 * oX[RX][RX] + 1] - aX[2 * oX[RX][0] + 1]) / RX);
              for (let XX = 1; XX < RX; XX++) oX[RX][XX] = fX.length / 3, fX[TX++] = fX[3 * oX[RX][0]] + XX * cX.x, fX[TX++] = fX[3 * oX[RX][0] + 1] + XX * cX.y, fX[TX++] = fX[3 * oX[RX][0] + 2] + XX * cX.z, nX && (nX[QX++] = nX[3 * oX[RX][0]] + XX * dX.x, nX[QX++] = nX[3 * oX[RX][0] + 1] + XX * dX.y, nX[QX++] = nX[3 * oX[RX][0] + 2] + XX * dX.z), aX && (aX[bX++] = aX[2 * oX[RX][0]] + XX * hX.x, aX[bX++] = aX[2 * oX[RX][0] + 1] + XX * hX.y)
            }
            oX[AX] = NX[CX[XX + 1]][CX[XX + 2]], PX.push(oX[0][0], oX[1][0], oX[1][1]);
            for (let XX = 1; XX < AX; XX++) {
              let RX;
              for (RX = 0; RX < XX; RX++) PX.push(oX[XX][RX], oX[XX + 1][RX], oX[XX + 1][RX + 1]), PX.push(oX[XX][RX], oX[XX + 1][RX + 1], oX[XX][RX + 1]);
              PX.push(oX[XX][RX], oX[XX + 1][RX], oX[XX + 1][RX + 1])
            }
          }
          RX.indices = PX, RX.applyToMesh(this, this.isVertexBufferUpdatable(pX.i.PositionKind))
        } else vX.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const XX = BX.b.ExtractFromMesh(this),
          RX = XX.uvs,
          CX = XX.indices,
          fX = XX.positions,
          aX = XX.colors,
          nX = XX.matricesIndices,
          AX = XX.matricesWeights,
          oX = XX.matricesIndicesExtra,
          iX = XX.matricesWeightsExtra;
        if (void 0 === CX || void 0 === fX || null === CX || null === fX) vX.e.Warn("VertexData contains empty entries");
        else {
          const LX = [],
            cX = [],
            dX = [],
            hX = [],
            PX = [],
            GX = [],
            NX = [],
            eX = [];
          let bX, QX = 0;
          const TX = {};
          let uX, jX;
          for (let XX = 0; XX < CX.length; XX += 3) {
            jX = [CX[XX], CX[XX + 1], CX[XX + 2]], bX = [];
            for (let XX = 0; XX < 3; XX++) {
              bX[XX] = "";
              for (let RX = 0; RX < 3; RX++) Math.abs(fX[3 * jX[XX] + RX]) < 1e-8 && (fX[3 * jX[XX] + RX] = 0), bX[XX] += fX[3 * jX[XX] + RX] + "|"
            }
            if (bX[0] != bX[1] && bX[0] != bX[2] && bX[1] != bX[2])
              for (let XX = 0; XX < 3; XX++) {
                if (uX = TX[bX[XX]], void 0 === uX) {
                  TX[bX[XX]] = QX, uX = QX++;
                  for (let RX = 0; RX < 3; RX++) LX.push(fX[3 * jX[XX] + RX]);
                  if (null !== aX && void 0 !== aX)
                    for (let RX = 0; RX < 4; RX++) hX.push(aX[4 * jX[XX] + RX]);
                  if (null !== RX && void 0 !== RX)
                    for (let CX = 0; CX < 2; CX++) dX.push(RX[2 * jX[XX] + CX]);
                  if (null !== nX && void 0 !== nX)
                    for (let RX = 0; RX < 4; RX++) PX.push(nX[4 * jX[XX] + RX]);
                  if (null !== AX && void 0 !== AX)
                    for (let RX = 0; RX < 4; RX++) GX.push(AX[4 * jX[XX] + RX]);
                  if (null !== oX && void 0 !== oX)
                    for (let RX = 0; RX < 4; RX++) NX.push(oX[4 * jX[XX] + RX]);
                  if (null !== iX && void 0 !== iX)
                    for (let RX = 0; RX < 4; RX++) eX.push(iX[4 * jX[XX] + RX])
                }
                cX.push(uX)
              }
          }
          const SX = [];
          BX.b.ComputeNormals(LX, cX, SX), XX.positions = LX, XX.indices = cX, XX.normals = SX, null !== RX && void 0 !== RX && (XX.uvs = dX), null !== aX && void 0 !== aX && (XX.colors = hX), null !== nX && void 0 !== nX && (XX.matricesIndices = PX), null !== AX && void 0 !== AX && (XX.matricesWeights = GX), null !== oX && void 0 !== oX && (XX.matricesIndicesExtra = NX), null !== AX && void 0 !== AX && (XX.matricesWeightsExtra = eX), XX.applyToMesh(this, this.isVertexBufferUpdatable(pX.i.PositionKind))
        }
      }
      static _instancedMeshFactory(XX, RX) {
        throw (0, qX.j)("InstancedMesh")
      }
      static _PhysicsImpostorParser(XX, RX, CX) {
        throw (0, qX.j)("PhysicsImpostor")
      }
      createInstance(XX) {
        const RX = EX._instancedMeshFactory(XX, this);
        return RX.parent = this.parent, RX
      }
      synchronizeInstances() {
        for (let XX = 0; XX < this.instances.length; XX++) {
          this.instances[XX]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(XX) {
        const RX = this.laX(),
          CX = this.getVerticesData(pX.i.PositionKind);
        if (!CX || !RX) return this;
        const fX = [];
        for (let nX = 0; nX < CX.length; nX += 3) fX.push(WX.r.FromArray(CX, nX));
        const aX = [];
        return QX.b.SyncAsyncForLoop(fX.length, 40, (XX => {
          const RX = fX.length - 1 - XX,
            CX = fX[RX];
          for (let nX = 0; nX < RX; ++nX) {
            const XX = fX[nX];
            if (CX.equals(XX)) {
              aX[RX] = nX;
              break
            }
          }
        }), (() => {
          for (let XX = 0; XX < RX.length; ++XX) RX[XX] = aX[RX[XX]] || RX[XX];
          const CX = this.yJ.slice(0);
          this.setIndices(RX), this.yJ = CX, XX && XX(this)
        })), this
      }
      serialize() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        XX.name = this.name, XX.id = this.id, XX.uniqueId = this.uniqueId, XX.type = this.getClassName(), jX.b && jX.b.HasTags(this) && (XX.tags = jX.b.GetTags(this)), XX.position = this.position.CaX(), this.rotationQuaternion ? XX.rotationQuaternion = this.rotationQuaternion.CaX() : this.rotation && (XX.rotation = this.rotation.CaX()), XX.qd = this.qd.CaX(), this._postMultiplyPivotMatrix ? XX.pivotMatrix = this.getPivotMatrix().CaX() : XX.localMatrix = this.getPivotMatrix().CaX(), XX.isEnabled = this.isEnabled(!1), XX.isVisible = this.isVisible, XX.infiniteDistance = this.infiniteDistance, XX.pickable = this.ne, XX.receiveShadows = this.receiveShadows, XX.billboardMode = this.billboardMode, XX.visibility = this.visibility, XX.EG = this.EG, XX.checkCollisions = this.checkCollisions, XX.ellipsoid = this.ellipsoid.CaX(), XX.ellipsoidOffset = this.ellipsoidOffset.CaX(), XX.XN = this.XN, XX.isBlocker = this.isBlocker, XX.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (XX.Py = !0), this.parent && this.parent._serializeAsParent(XX), XX.isUnIndexed = this.isUnIndexed;
        const RX = this._geometry;
        if (RX && this.yJ) {
          XX.geometryUniqueId = RX.uniqueId, XX.geometryId = RX.id, XX.yJ = [];
          for (let RX = 0; RX < this.yJ.length; RX++) {
            const CX = this.yJ[RX];
            XX.yJ.push({
              materialIndex: CX.materialIndex,
              verticesStart: CX.verticesStart,
              verticesCount: CX.verticesCount,
              indexStart: CX.indexStart,
              indexCount: CX.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (XX.materialUniqueId = this.material.uniqueId, XX.materialId = this.material.id) : (this.material = null, XX.materialUniqueId = this._scene.defaultMaterial.uniqueId, XX.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (XX.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (XX.skeletonId = this.skeleton.id, XX.skeletonUniqueId = this.skeleton.uniqueId, XX.numBoneInfluencers = this.numBoneInfluencers), this.Bx()._getComponent(lX.b.NAME_PHYSICSENGINE)) {
          const RX = this.getPhysicsImpostor?.();
          RX && (XX.physicsMass = RX.getParam("ao"), XX.physicsFriction = RX.getParam("friction"), XX.physicsRestitution = RX.getParam("ao"), XX.physicsImpostor = RX.type)
        }
        this.metadata && (XX.metadata = this.metadata), 0 !== this.meshBlendingTag && (XX.meshBlendingTag = this.meshBlendingTag), XX.instances = [];
        for (let CX = 0; CX < this.instances.length; CX++) {
          const RX = this.instances[CX];
          if (RX.doNotSerialize) continue;
          const fX = {
            name: RX.name,
            id: RX.id,
            isEnabled: RX.isEnabled(!1),
            isVisible: RX.isVisible,
            ne: RX.ne,
            checkCollisions: RX.checkCollisions,
            position: RX.position.CaX(),
            qd: RX.qd.CaX()
          };
          if (RX.parent && RX.parent._serializeAsParent(fX), RX.rotationQuaternion ? fX.rotationQuaternion = RX.rotationQuaternion.CaX() : RX.rotation && (fX.rotation = RX.rotation.CaX()), this.Bx()._getComponent(lX.b.NAME_PHYSICSENGINE)) {
            const XX = RX.getPhysicsImpostor?.();
            XX && (fX.physicsMass = XX.getParam("ao"), fX.physicsFriction = XX.getParam("friction"), fX.physicsRestitution = XX.getParam("ao"), fX.physicsImpostor = XX.type)
          }
          RX.metadata && (fX.metadata = RX.metadata), RX.actionManager && (fX.actions = RX.actionManager.serialize(RX.name)), XX.instances.push(fX), mX.d.AppendSerializedAnimations(RX, fX), fX.Je = RX.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (XX.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.IRX
          }, this._userThinInstanceBuffersStorage)) {
          const RX = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const XX in this._userThinInstanceBuffersStorage.data) RX.data[XX] = Array.from(this._userThinInstanceBuffersStorage.data[XX]), RX.sizes[XX] = this._userThinInstanceBuffersStorage.sizes[XX], RX.strides[XX] = this._userThinInstanceBuffersStorage.strides[XX];
          XX.thinInstances.userThinInstance = RX
        }
        return mX.d.AppendSerializedAnimations(this, XX), XX.Je = this.serializeAnimationRanges(), XX.layerMask = this.layerMask, XX.alphaIndex = this.alphaIndex, XX.hasVertexAlpha = this.hasVertexAlpha, XX.overlayAlpha = this.overlayAlpha, XX.overlayColor = this.overlayColor.CaX(), XX.renderOverlay = this.renderOverlay, XX.applyFog = this.applyFog, this.actionManager && (XX.actions = this.actionManager.serialize(this.name)), XX
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const XX = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (XX && XX.vertexCount) {
          if (XX.vertexCount !== this.getTotalVertices()) return vX.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (XX.isUsingTextureForTargets) return;
          for (let RX = 0; RX < XX.numInfluencers; RX++) {
            const CX = XX.getActiveTarget(RX),
              fX = CX.getPositions();
            if (!fX) return void vX.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(pX.i.PositionKind + RX, fX, !1, 3);
            const aX = CX.getNormals();
            aX && this.geometry.setVerticesData(pX.i.NormalKind + RX, aX, !1, 3);
            const nX = CX.getTangents();
            nX && this.geometry.setVerticesData(pX.i.TangentKind + RX, nX, !1, 3);
            const AX = CX.getUVs();
            AX && this.geometry.setVerticesData(pX.i.UVKind + "_" + RX, AX, !1, 2);
            const oX = CX.getUV2s();
            oX && this.geometry.setVerticesData(pX.i.UV2Kind + "_" + RX, oX, !1, 2);
            const iX = CX.getColors();
            iX && this.geometry.setVerticesData(pX.i.ColorKind + RX, iX, !1, 4)
          }
        } else {
          let XX = 0;
          for (; this.geometry.isVerticesDataPresent(pX.i.PositionKind + XX);) this.geometry.removeVerticesData(pX.i.PositionKind + XX), this.geometry.isVerticesDataPresent(pX.i.NormalKind + XX) && this.geometry.removeVerticesData(pX.i.NormalKind + XX), this.geometry.isVerticesDataPresent(pX.i.TangentKind + XX) && this.geometry.removeVerticesData(pX.i.TangentKind + XX), this.geometry.isVerticesDataPresent(pX.i.UVKind + "_" + XX) && this.geometry.removeVerticesData(pX.i.UVKind + "_" + XX), this.geometry.isVerticesDataPresent(pX.i.UV2Kind + "_" + XX) && this.geometry.removeVerticesData(pX.i.UV2Kind + "_" + XX), this.geometry.isVerticesDataPresent(pX.i.ColorKind + XX) && this.geometry.removeVerticesData(pX.i.ColorKind + XX), XX++
        }
      }
      static Parse(XX, RX, CX) {
        let fX, aX = !1;
        if (XX.type && "LinesMesh" === XX.type ? fX = EX._LinesMeshParser(XX, RX) : XX.type && "GroundMesh" === XX.type ? fX = EX._GroundMeshParser(XX, RX) : XX.type && "GoldbergMesh" === XX.type ? fX = EX._GoldbergMeshParser(XX, RX) : XX.type && "GreasedLineMesh" === XX.type ? fX = EX._GreasedLineMeshParser(XX, RX) : XX.type && "TrailMesh" === XX.type ? fX = EX._TrailMeshParser(XX, RX) : XX.type && "GaussianSplattingMesh" === XX.type ? (fX = XX._isCompound ? EX._GaussianSplattingCompoundMeshParser(XX, RX) : EX._GaussianSplattingMeshParser(XX, RX), aX = !0) : XX.type && "GaussianSplattingPartProxyMesh" === XX.type ? (fX = EX._GaussianSplattingPartProxyMeshParser(XX, RX), aX = !0) : fX = new EX(XX.name, RX), fX.id = XX.id, fX._waitingParsedUniqueId = XX.uniqueId, jX.b && jX.b.AddTagsTo(fX, XX.tags), fX.position = WX.r.FromArray(XX.position), void 0 !== XX.metadata && (fX.metadata = XX.metadata), void 0 !== XX.meshBlendingTag && (fX.meshBlendingTag = XX.meshBlendingTag), XX.rotationQuaternion ? fX.rotationQuaternion = WX.f.FromArray(XX.rotationQuaternion) : XX.rotation && (fX.rotation = WX.r.FromArray(XX.rotation)), fX.qd = WX.r.FromArray(XX.qd), XX.localMatrix ? fX.setPreTransformMatrix(WX.b.FromArray(XX.localMatrix)) : XX.pivotMatrix && fX.setPivotMatrix(WX.b.FromArray(XX.pivotMatrix)), fX.OW(XX.isEnabled), fX.isVisible = XX.isVisible, fX.infiniteDistance = XX.infiniteDistance, fX.EG = !!XX.EG, fX.showBoundingBox = XX.showBoundingBox, fX.showSubMeshesBoundingBox = XX.showSubMeshesBoundingBox, void 0 !== XX.applyFog && (fX.applyFog = XX.applyFog), void 0 !== XX.pickable && (fX.ne = XX.pickable), void 0 !== XX.alphaIndex && (fX.alphaIndex = XX.alphaIndex), fX.receiveShadows = XX.receiveShadows, void 0 !== XX.billboardMode && (fX.billboardMode = XX.billboardMode), void 0 !== XX.visibility && (fX.visibility = XX.visibility), fX.checkCollisions = XX.checkCollisions, fX.XN = !!XX.XN, XX.ellipsoid && (fX.ellipsoid = WX.r.FromArray(XX.ellipsoid)), XX.ellipsoidOffset && (fX.ellipsoidOffset = WX.r.FromArray(XX.ellipsoidOffset)), null != XX.overrideMaterialSideOrientation && (fX.sideOrientation = XX.overrideMaterialSideOrientation), void 0 !== XX.sideOrientation && (fX.sideOrientation = XX.sideOrientation), void 0 !== XX.isBlocker && (fX.isBlocker = XX.isBlocker), fX._shouldGenerateFlatShading = XX.useFlatShading, XX.Py && (fX._waitingData.Py = XX.Py), void 0 !== XX.parentId && (fX._waitingParentId = XX.parentId), void 0 !== XX.parentInstanceIndex && (fX._waitingParentInstanceIndex = XX.parentInstanceIndex), void 0 !== XX.actions && (fX._waitingData.actions = XX.actions), void 0 !== XX.overlayAlpha && (fX.overlayAlpha = XX.overlayAlpha), void 0 !== XX.overlayColor && (fX.overlayColor = ZX.b.FromArray(XX.overlayColor)), void 0 !== XX.renderOverlay && (fX.renderOverlay = XX.renderOverlay), fX.isUnIndexed = !!XX.isUnIndexed, fX.hasVertexAlpha = XX.hasVertexAlpha, XX.delayLoadingFile ? (fX.delayLoadState = 4, fX.delayLoadingFile = CX + XX.delayLoadingFile, fX.buildBoundingInfo(WX.r.FromArray(XX.boundingBoxMinimum), WX.r.FromArray(XX.boundingBoxMaximum)), XX._binaryInfo && (fX._binaryInfo = XX._binaryInfo), fX._delayInfo = [], XX.hasUVs && fX._delayInfo.push(pX.i.UVKind), XX.hasUVs2 && fX._delayInfo.push(pX.i.UV2Kind), XX.hasUVs3 && fX._delayInfo.push(pX.i.UV3Kind), XX.hasUVs4 && fX._delayInfo.push(pX.i.UV4Kind), XX.hasUVs5 && fX._delayInfo.push(pX.i.UV5Kind), XX.hasUVs6 && fX._delayInfo.push(pX.i.UV6Kind), XX.hasColors && fX._delayInfo.push(pX.i.ColorKind), XX.hasMatricesIndices && fX._delayInfo.push(pX.i.MatricesIndicesKind), XX.hasMatricesWeights && fX._delayInfo.push(pX.i.MatricesWeightsKind), fX._delayLoadingFunction = VX.d._ImportGeometry, kX.b.ForceFullSceneLoadingForIncremental && fX._checkDelayState()) : aX || VX.d._ImportGeometry(XX, fX), XX.materialUniqueId ? fX._waitingMaterialId = XX.materialUniqueId : XX.materialId && (fX._waitingMaterialId = XX.materialId), XX.morphTargetManagerId > -1 && (fX._waitingMorphTargetManagerId = XX.morphTargetManagerId), void 0 !== XX.skeletonId && null !== XX.skeletonId && (fX.skeleton = RX.getLastSkeletonById(XX.skeletonId), fX._waitingSkeletonId = XX.skeletonId, XX.numBoneInfluencers && (fX.numBoneInfluencers = XX.numBoneInfluencers)), void 0 !== XX.skeletonUniqueId && null !== XX.skeletonUniqueId && (fX._waitingSkeletonUniqueId = XX.skeletonUniqueId), XX.animations) {
          for (let RX = 0; RX < XX.animations.length; RX++) {
            const CX = XX.animations[RX],
              aX = (0, KX.e)("BABYLON.Animation");
            aX && fX.animations.push(aX.Parse(CX))
          }
          JX.e.ParseAnimationRanges(fX, XX, RX)
        }
        if (XX.autoAnimate && RX.beginAnimation(fX, XX.autoAnimateFrom, XX.autoAnimateTo, XX.autoAnimateLoop, XX.autoAnimateSpeed || 1), XX.layerMask && !isNaN(XX.layerMask) ? fX.layerMask = Math.abs(parseInt(XX.layerMask)) : fX.layerMask = 268435455, XX.physicsImpostor && (fX.physicsImpostor = EX._PhysicsImpostorParser(RX, fX, XX)), XX.lodMeshIds && (fX._waitingData.lods = {
            ids: XX.lodMeshIds,
            distances: XX.lodDistances ? XX.lodDistances : null,
            coverages: XX.lodCoverages ? XX.lodCoverages : null
          }), XX.instances)
          for (let nX = 0; nX < XX.instances.length; nX++) {
            const CX = XX.instances[nX],
              aX = fX.createInstance(CX.name);
            if (CX.id && (aX.id = CX.id), jX.b && (CX.tags ? jX.b.AddTagsTo(aX, CX.tags) : jX.b.AddTagsTo(aX, XX.tags)), aX.position = WX.r.FromArray(CX.position), void 0 !== CX.metadata && (aX.metadata = CX.metadata), void 0 !== CX.parentId && (aX._waitingParentId = CX.parentId), void 0 !== CX.parentInstanceIndex && (aX._waitingParentInstanceIndex = CX.parentInstanceIndex), void 0 !== CX.isEnabled && null !== CX.isEnabled && aX.OW(CX.isEnabled), void 0 !== CX.isVisible && null !== CX.isVisible && (aX.isVisible = CX.isVisible), void 0 !== CX.ne && null !== CX.ne && (aX.ne = CX.ne), CX.rotationQuaternion ? aX.rotationQuaternion = WX.f.FromArray(CX.rotationQuaternion) : CX.rotation && (aX.rotation = WX.r.FromArray(CX.rotation)), aX.qd = WX.r.FromArray(CX.qd), void 0 != CX.checkCollisions && null != CX.checkCollisions && (aX.checkCollisions = CX.checkCollisions), void 0 != CX.pickable && null != CX.pickable && (aX.ne = CX.pickable), void 0 != CX.showBoundingBox && null != CX.showBoundingBox && (aX.showBoundingBox = CX.showBoundingBox), void 0 != CX.showSubMeshesBoundingBox && null != CX.showSubMeshesBoundingBox && (aX.showSubMeshesBoundingBox = CX.showSubMeshesBoundingBox), void 0 != CX.alphaIndex && null != CX.showSubMeshesBoundingBox && (aX.alphaIndex = CX.alphaIndex), CX.physicsImpostor && (aX.physicsImpostor = EX._PhysicsImpostorParser(RX, aX, CX)), void 0 !== CX.actions && (aX._waitingData.actions = CX.actions), CX.animations) {
              for (let XX = 0; XX < CX.animations.length; XX++) {
                const RX = CX.animations[XX],
                  fX = (0, KX.e)("BABYLON.Animation");
                fX && aX.animations.push(fX.Parse(RX))
              }
              JX.e.ParseAnimationRanges(aX, CX, RX), CX.autoAnimate && RX.beginAnimation(aX, CX.autoAnimateFrom, CX.autoAnimateTo, CX.autoAnimateLoop, CX.autoAnimateSpeed || 1)
            }
          }
        if (XX.thinInstances) {
          const RX = XX.thinInstances;
          if (fX.IRX = !!RX.enablePicking, RX.matrixData ? (fX.fXX("matrix", new Float32Array(RX.matrixData), 16, !1), fX._thinInstanceDataStorage.matrixBufferSize = RX.matrixBufferSize, fX._thinInstanceDataStorage.instancesCount = RX.instancesCount) : fX._thinInstanceDataStorage.matrixBufferSize = RX.matrixBufferSize, XX.thinInstances.userThinInstance) {
            const RX = XX.thinInstances.userThinInstance;
            for (const XX in RX.data) fX.fXX(XX, new Float32Array(RX.data[XX]), RX.strides[XX], !1), fX._userThinInstanceBuffersStorage.sizes[XX] = RX.sizes[XX]
          }
        }
        return fX
      }
      setPositionsForCPUSkinning() {
        const XX = this._internalMeshDataInfo;
        if (!XX._sourcePositions) {
          const RX = this.getVerticesData(pX.i.PositionKind);
          if (!RX) return XX._sourcePositions;
          XX._sourcePositions = new Float32Array(RX), this.isVertexBufferUpdatable(pX.i.PositionKind) || this.setVerticesData(pX.i.PositionKind, RX, !0)
        }
        return XX._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const XX = this._internalMeshDataInfo;
        if (!XX._sourceNormals) {
          const RX = this.getVerticesData(pX.i.NormalKind);
          if (!RX) return XX._sourceNormals;
          XX._sourceNormals = new Float32Array(RX), this.isVertexBufferUpdatable(pX.i.NormalKind) || this.setVerticesData(pX.i.NormalKind, RX, !0)
        }
        return XX._sourceNormals
      }
      applySkeleton(XX) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.Bx().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.Bx().getFrameId(), !this.isVerticesDataPresent(pX.i.PositionKind)) return this;
        if (!this.isVerticesDataPresent(pX.i.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(pX.i.MatricesWeightsKind)) return this;
        const RX = this.isVerticesDataPresent(pX.i.NormalKind),
          CX = this._internalMeshDataInfo;
        if (!CX._sourcePositions) {
          const XX = this.yJ.slice();
          this.setPositionsForCPUSkinning(), this.yJ = XX
        }
        RX && !CX._sourceNormals && this.setNormalsForCPUSkinning();
        let fX = this.getVerticesData(pX.i.PositionKind);
        if (!fX) return this;
        fX instanceof Float32Array || (fX = new Float32Array(fX));
        let aX = this.getVerticesData(pX.i.NormalKind);
        if (RX) {
          if (!aX) return this;
          aX instanceof Float32Array || (aX = new Float32Array(aX))
        }
        const nX = this.getVerticesData(pX.i.MatricesIndicesKind),
          AX = this.getVerticesData(pX.i.MatricesWeightsKind);
        if (!AX || !nX) return this;
        const oX = this.numBoneInfluencers > 4,
          iX = oX ? this.getVerticesData(pX.i.MatricesIndicesExtraKind) : null,
          LX = oX ? this.getVerticesData(pX.i.MatricesWeightsExtraKind) : null,
          cX = XX.getTransformMatrices(this),
          dX = WX.r.Zero(),
          hX = new WX.b,
          PX = new WX.b;
        let GX, NX = 0;
        for (let eX = 0; eX < fX.length; eX += 3, NX += 4) {
          let XX;
          for (GX = 0; GX < 4; GX++) XX = AX[NX + GX], XX > 0 && (WX.b.FromFloat32ArrayToRefScaled(cX, Math.floor(16 * nX[NX + GX]), XX, PX), hX.addToSelf(PX));
          if (oX)
            for (GX = 0; GX < 4; GX++) XX = LX[NX + GX], XX > 0 && (WX.b.FromFloat32ArrayToRefScaled(cX, Math.floor(16 * iX[NX + GX]), XX, PX), hX.addToSelf(PX));
          WX.r.TransformCoordinatesFromFloatsToRef(CX._sourcePositions[eX], CX._sourcePositions[eX + 1], CX._sourcePositions[eX + 2], hX, dX), dX.toArray(fX, eX), RX && (WX.r.TransformNormalFromFloatsToRef(CX._sourceNormals[eX], CX._sourceNormals[eX + 1], CX._sourceNormals[eX + 2], hX, dX), dX.toArray(aX, eX)), hX.reset()
        }
        return this.updateVerticesData(pX.i.PositionKind, fX), RX && this.updateVerticesData(pX.i.NormalKind, aX), this
      }
      static MinMax(XX) {
        let RX = null,
          CX = null;
        for (const fX of XX) {
          const XX = fX.Zk().boundingBox;
          RX && CX ? (RX.minimizeInPlace(XX.minimumWorld), CX.maximizeInPlace(XX.maximumWorld)) : (RX = XX.minimumWorld.clone(), CX = XX.maximumWorld.clone())
        }
        return RX && CX ? {
          min: RX,
          max: CX
        } : {
          min: WX.r.Zero(),
          max: WX.r.Zero()
        }
      }
      static Center(XX) {
        const RX = XX instanceof Array ? EX.MinMax(XX) : XX;
        return WX.r.Center(RX.min, RX.max)
      }
      static MergeMeshes(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        return (0, SX.i)(EX._MergeMeshesCoroutine(XX, RX, CX, fX, aX, nX, !1))
      }
      static async MergeMeshesAsync(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, SX.f)(EX._MergeMeshesCoroutine(XX, RX, CX, fX, aX, nX, !0), (0, SX.b)())
      }
      static * _MergeMeshesCoroutine(XX) {
        let RX, CX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fX = arguments.length > 2 ? arguments[2] : void 0,
          aX = arguments.length > 3 ? arguments[3] : void 0,
          nX = arguments.length > 4 ? arguments[4] : void 0,
          AX = arguments.length > 5 ? arguments[5] : void 0,
          oX = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (XX = XX.filter(Boolean)).length) return null;
        if (!fX) {
          let CX = 0;
          for (RX = 0; RX < XX.length; RX++)
            if (CX += XX[RX].getTotalVertices(), CX >= 65536) return vX.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const iX = XX[0];
        AX && (nX = !1, XX.sort(((XX, RX) => (XX.material?.uniqueId ?? -1) - (RX.material?.uniqueId ?? -1))));
        const LX = new Array,
          cX = new Array,
          dX = new Array,
          hX = XX[0].sideOrientation;
        for (RX = 0; RX < XX.length; RX++) {
          const CX = XX[RX];
          if (CX.Ix) return vX.e.Warn("Cannot merge instance meshes."), null;
          if (hX !== CX.sideOrientation) return vX.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (nX || AX) {
            const XX = dX.reduce(((XX, RX) => Math.max(XX, RX.start + RX.count)), 0);
            if (AX)
              if (CX.material) {
                const RX = CX.material;
                if (RX instanceof yX.c) {
                  for (let XX = 0; XX < RX.nXX.length; XX++) LX.indexOf(RX.nXX[XX]) < 0 && LX.push(RX.nXX[XX]);
                  for (let fX = 0; fX < CX.yJ.length; fX++) cX.push(LX.indexOf(RX.nXX[CX.yJ[fX].materialIndex])), dX.push({
                    start: XX + CX.yJ[fX].indexStart,
                    count: CX.yJ[fX].indexCount
                  })
                } else {
                  LX.indexOf(RX) < 0 && LX.push(RX);
                  for (let fX = 0; fX < CX.yJ.length; fX++) cX.push(LX.indexOf(RX)), dX.push({
                    start: XX + CX.yJ[fX].indexStart,
                    count: CX.yJ[fX].indexCount
                  })
                }
              } else
                for (let RX = 0; RX < CX.yJ.length; RX++) cX.push(0), dX.push({
                  start: XX + CX.yJ[RX].indexStart,
                  count: CX.yJ[RX].indexCount
                });
            else dX.push({
              start: XX,
              count: CX.getTotalIndices()
            })
          }
        }
        if (AX && dX.length > 1) {
          let XX = 0;
          for (let RX = 1; RX < dX.length; RX++) {
            const CX = dX[XX],
              fX = dX[RX];
            cX[RX] === cX[XX] && CX.start + CX.count === fX.start ? CX.count += fX.count : (XX++, dX[XX] = fX, cX[XX] = cX[RX])
          }
          dX.length = XX + 1, cX.length = XX + 1
        }
        const PX = XX => {
            const RX = XX.computeWorldMatrix(!0);
            return {
              vertexData: BX.b.ExtractFromMesh(XX, !1, !1),
              transform: RX
            }
          },
          {
            vertexData: GX,
            transform: NX
          } = PX(XX[0]);
        oX && (yield);
        const eX = new Array(XX.length - 1);
        for (let SX = 1; SX < XX.length; SX++) eX[SX - 1] = PX(XX[SX]), oX && (yield);
        const bX = GX._mergeCoroutine(NX, eX, fX, oX, !CX);
        let QX = bX.next();
        for (; !QX.done;) oX && (yield), QX = bX.next();
        const TX = QX.value;
        aX || (aX = new EX(iX.name + "_merged", iX.Bx()));
        const uX = TX._applyToCoroutine(aX, void 0, oX);
        let jX = uX.next();
        for (; !jX.done;) oX && (yield), jX = uX.next();
        if (aX.checkCollisions = iX.checkCollisions, aX.sideOrientation = iX.sideOrientation, CX)
          for (RX = 0; RX < XX.length; RX++) XX[RX].dispose();
        if (nX || AX) {
          for (aX.releaseSubMeshes(), RX = 0; RX < dX.length;) UX.b.CreateFromIndices(0, dX[RX].start, dX[RX].count, aX, void 0, !1), RX++;
          for (const XX of aX.yJ) XX.refreshBoundingInfo();
          aX.computeWorldMatrix(!0)
        }
        if (AX) {
          const XX = new yX.c(iX.name + "_merged", iX.Bx());
          XX.nXX = LX;
          for (let RX = 0; RX < aX.yJ.length; RX++) aX.yJ[RX].materialIndex = cX[RX];
          aX.material = XX
        } else aX.material = iX.material;
        return aX
      }
      W9(XX) {
        XX._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(XX)
      }
      K9(XX) {
        const RX = XX._indexInSourceMeshInstanceArray;
        if (-1 != RX) {
          if (RX !== this.instances.length - 1) {
            const XX = this.instances[this.instances.length - 1];
            this.instances[RX] = XX, XX._indexInSourceMeshInstanceArray = RX
          }
          XX._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === FX.e.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(XX) {
        const RX = this.Bx();
        return RX.forcePointsCloud ? FX.e.PointFillMode : RX.forceWireframe ? FX.e.WireFrameFillMode : this.overrideRenderingFillMode ?? XX
      }
      setMaterialByID(XX) {
        return this.setMaterialById(XX)
      }
      static CreateRibbon(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(XX, RX, CX, fX, aX, nX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(XX, RX, CX, fX, aX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(XX, RX, CX, fX, aX, nX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(XX, RX, CX, fX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(XX, RX, CX, fX, aX, nX, AX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(XX, RX, CX, fX, aX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(XX, RX, CX, fX, aX, nX, AX, oX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(XX, RX, CX, fX, aX, nX, AX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(XX, RX, CX, fX, aX, nX, AX, oX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(XX, RX, CX, fX, aX, nX, AX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(XX, RX, CX, fX, aX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(XX, RX, CX, fX, aX, nX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(XX, RX, CX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(XX, RX, CX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(XX, RX, CX, fX, aX, nX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(XX, RX, CX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(XX) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    EX.FRONTSIDE = BX.b.FRONTSIDE, EX.BACKSIDE = BX.b.BACKSIDE, EX.DOUBLESIDE = BX.b.DOUBLESIDE, EX.DEFAULTSIDE = BX.b.DEFAULTSIDE, EX.NO_CAP = 0, EX.CAP_START = 1, EX.CAP_END = 2, EX.CAP_ALL = 3, EX.NO_FLIP = 0, EX.FLIP_TILE = 1, EX.ROTATE_TILE = 2, EX.FLIP_ROW = 3, EX.ROTATE_ROW = 4, EX.FLIP_N_ROTATE_TILE = 5, EX.FLIP_N_ROTATE_ROW = 6, EX.CENTER = 0, EX.LEFT = 1, EX.RIGHT = 2, EX.TOP = 3, EX.BOTTOM = 4, EX.INSTANCEDMESH_SORT_TRANSPARENT = !1, EX._GroundMeshParser = (XX, RX) => {
      throw (0, qX.j)("GroundMesh")
    }, EX._GoldbergMeshParser = (XX, RX) => {
      throw (0, qX.j)("GoldbergMesh")
    }, EX._LinesMeshParser = (XX, RX) => {
      throw (0, qX.j)("LinesMesh")
    }, EX._GreasedLineMeshParser = (XX, RX) => {
      throw (0, qX.j)("GreasedLineMesh")
    }, EX._GreasedLineRibbonMeshParser = (XX, RX) => {
      throw (0, qX.j)("GreasedLineRibbonMesh")
    }, EX._TrailMeshParser = (XX, RX) => {
      throw (0, qX.j)("TrailMesh")
    }, EX._GaussianSplattingMeshParser = (XX, RX) => {
      throw (0, qX.j)("GaussianSplattingMesh")
    }, EX._GaussianSplattingPartProxyMeshParser = (XX, RX) => {
      throw (0, qX.j)("GaussianSplattingPartProxyMesh")
    }, EX._GaussianSplattingCompoundMeshParser = (XX, RX) => {
      throw (0, qX.j)("GaussianSplattingCompoundMesh")
    };
    let tX = !1;

    function rX() {
      tX || (tX = !0, (0, KX.f)("BABYLON.Mesh", EX))
    }(fX = EX.prototype).Nk ?? (fX.Nk = (0, qX.g)("Mesh", "Nk")), (aX = EX.prototype).simplify ?? (aX.simplify = (0, qX.g)("Mesh", "simplify")), (nX = EX.prototype).thinInstanceAdd ?? (nX.thinInstanceAdd = (0, qX.g)("Mesh", "thinInstanceAdd")), (AX = EX.prototype).thinInstanceAddSelf ?? (AX.thinInstanceAddSelf = (0, qX.g)("Mesh", "thinInstanceAddSelf")), (oX = EX.prototype).thinInstanceRegisterAttribute ?? (oX.thinInstanceRegisterAttribute = (0, qX.g)("Mesh", "thinInstanceRegisterAttribute")), (iX = EX.prototype).thinInstanceSetMatrixAt ?? (iX.thinInstanceSetMatrixAt = (0, qX.g)("Mesh", "thinInstanceSetMatrixAt")), (LX = EX.prototype).thinInstanceSetAttributeAt ?? (LX.thinInstanceSetAttributeAt = (0, qX.g)("Mesh", "thinInstanceSetAttributeAt")), (cX = EX.prototype).fXX ?? (cX.fXX = (0, qX.g)("Mesh", "fXX")), (dX = EX.prototype).thinInstanceGetWorldMatrices ?? (dX.thinInstanceGetWorldMatrices = (0, qX.g)("Mesh", "thinInstanceGetWorldMatrices")), (hX = EX.prototype).Z6 ?? (hX.Z6 = (0, qX.g)("Mesh", "Z6")), (PX = EX.prototype).thinInstancePartialBufferUpdate ?? (PX.thinInstancePartialBufferUpdate = (0, qX.g)("Mesh", "thinInstancePartialBufferUpdate")), (GX = EX.prototype).thinInstanceRefreshBoundingInfo ?? (GX.thinInstanceRefreshBoundingInfo = (0, qX.g)("Mesh", "thinInstanceRefreshBoundingInfo")), (NX = EX.prototype).getEmittedParticleSystems ?? (NX.getEmittedParticleSystems = (0, qX.g)("Mesh", "getEmittedParticleSystems")), (eX = EX.prototype).getHierarchyEmittedParticleSystems ?? (eX.getHierarchyEmittedParticleSystems = (0, qX.g)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(EX.prototype, "edgesShareWithInstances") || Object.defineProperty(EX.prototype, "edgesShareWithInstances", (0, qX.d)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(EX.prototype, "IRX") || Object.defineProperty(EX.prototype, "IRX", (0, qX.d)("Mesh", "IRX")), Object.getOwnPropertyDescriptor(EX.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(EX.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, qX.d)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(EX.prototype, "Z8") || Object.defineProperty(EX.prototype, "Z8", (0, qX.d)("Mesh", "Z8"))
  },
  42393: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX
    });
    var fX = CX(41969),
      aX = CX(38547),
      nX = CX(42111),
      AX = CX(41861),
      oX = CX(38664),
      iX = CX(40278),
      LX = CX(41975),
      cX = CX(42389),
      dX = CX(42031),
      hX = CX(42265);
    class PX {}
    let GX = (() => {
      var XX;
      let RX, CX, GX, NX, eX = [];
      return XX = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, cX.d)(this._applyToCoroutine.bind(this)), this.uniqueId = XX._UniqueIdGenerator, XX._UniqueIdGenerator++
        }
        set(XX, RX) {
          switch (XX.length || iX.e.Warn(`Setting vertex data kind '${RX}' with an empty array`), RX) {
            case nX.i.PositionKind:
              this.positions = XX;
              break;
            case nX.i.NormalKind:
              this.normals = XX;
              break;
            case nX.i.TangentKind:
              this.tangents = XX;
              break;
            case nX.i.UVKind:
              this.uvs = XX;
              break;
            case nX.i.UV2Kind:
              this.uvs2 = XX;
              break;
            case nX.i.UV3Kind:
              this.uvs3 = XX;
              break;
            case nX.i.UV4Kind:
              this.uvs4 = XX;
              break;
            case nX.i.UV5Kind:
              this.uvs5 = XX;
              break;
            case nX.i.UV6Kind:
              this.uvs6 = XX;
              break;
            case nX.i.ColorKind:
              this.colors = XX;
              break;
            case nX.i.MatricesIndicesKind:
              this.matricesIndices = XX;
              break;
            case nX.i.MatricesWeightsKind:
              this.matricesWeights = XX;
              break;
            case nX.i.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = XX;
              break;
            case nX.i.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = XX
          }
        }
        applyToMesh(XX, RX) {
          return this._applyTo(XX, RX, !1), this
        }
        applyToGeometry(XX, RX) {
          return this._applyTo(XX, RX, !1), this
        }
        updateMesh(XX) {
          return this._update(XX), this
        }
        updateGeometry(XX) {
          return this._update(XX), this
        }* _applyToCoroutine(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (XX.setVerticesData(nX.i.PositionKind, this.positions, RX), CX && (yield)), this.normals && (XX.setVerticesData(nX.i.NormalKind, this.normals, RX), CX && (yield)), this.tangents && (XX.setVerticesData(nX.i.TangentKind, this.tangents, RX), CX && (yield)), this.uvs && (XX.setVerticesData(nX.i.UVKind, this.uvs, RX), CX && (yield)), this.uvs2 && (XX.setVerticesData(nX.i.UV2Kind, this.uvs2, RX), CX && (yield)), this.uvs3 && (XX.setVerticesData(nX.i.UV3Kind, this.uvs3, RX), CX && (yield)), this.uvs4 && (XX.setVerticesData(nX.i.UV4Kind, this.uvs4, RX), CX && (yield)), this.uvs5 && (XX.setVerticesData(nX.i.UV5Kind, this.uvs5, RX), CX && (yield)), this.uvs6 && (XX.setVerticesData(nX.i.UV6Kind, this.uvs6, RX), CX && (yield)), this.colors) {
            const fX = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            XX.setVerticesData(nX.i.ColorKind, this.colors, RX, fX), this.hasVertexAlpha && void 0 !== XX.hasVertexAlpha && (XX.hasVertexAlpha = !0), CX && (yield)
          }
          if (this.matricesIndices && (XX.setVerticesData(nX.i.MatricesIndicesKind, this.matricesIndices, RX), CX && (yield)), this.matricesWeights && (XX.setVerticesData(nX.i.MatricesWeightsKind, this.matricesWeights, RX), CX && (yield)), this.matricesIndicesExtra && (XX.setVerticesData(nX.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, RX), CX && (yield)), this.matricesWeightsExtra && (XX.setVerticesData(nX.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, RX), CX && (yield)), this.indices ? (XX.setIndices(this.indices, null, RX), CX && (yield)) : XX.setIndices([], null), XX.yJ && this.materialInfos && this.materialInfos.length > 1) {
            const RX = XX;
            RX.yJ = [];
            for (const XX of this.materialInfos) new hX.b(XX.materialIndex, XX.verticesStart, XX.verticesCount, XX.indexStart, XX.indexCount, RX)
          }
          return this
        }
        _update(XX, RX, CX) {
          return this.positions && XX.updateVerticesData(nX.i.PositionKind, this.positions, RX, CX), this.normals && XX.updateVerticesData(nX.i.NormalKind, this.normals, RX, CX), this.tangents && XX.updateVerticesData(nX.i.TangentKind, this.tangents, RX, CX), this.uvs && XX.updateVerticesData(nX.i.UVKind, this.uvs, RX, CX), this.uvs2 && XX.updateVerticesData(nX.i.UV2Kind, this.uvs2, RX, CX), this.uvs3 && XX.updateVerticesData(nX.i.UV3Kind, this.uvs3, RX, CX), this.uvs4 && XX.updateVerticesData(nX.i.UV4Kind, this.uvs4, RX, CX), this.uvs5 && XX.updateVerticesData(nX.i.UV5Kind, this.uvs5, RX, CX), this.uvs6 && XX.updateVerticesData(nX.i.UV6Kind, this.uvs6, RX, CX), this.colors && XX.updateVerticesData(nX.i.ColorKind, this.colors, RX, CX), this.matricesIndices && XX.updateVerticesData(nX.i.MatricesIndicesKind, this.matricesIndices, RX, CX), this.matricesWeights && XX.updateVerticesData(nX.i.MatricesWeightsKind, this.matricesWeights, RX, CX), this.matricesIndicesExtra && XX.updateVerticesData(nX.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, RX, CX), this.matricesWeightsExtra && XX.updateVerticesData(nX.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, RX, CX), this.indices && XX.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length;
          const nX = aX.m.tG[0],
            AX = aX.m.tG[1];
          for (let oX = CX; oX < CX + fX; oX += 3) aX.r.FromArrayToRef(XX, oX, nX), aX.r.TransformCoordinatesToRef(nX, RX, AX), XX[oX] = AX.x, XX[oX + 1] = AX.y, XX[oX + 2] = AX.z
        }
        static _TransformVector3Normals(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length;
          const nX = aX.m.tG[0],
            AX = aX.m.tG[1];
          for (let oX = CX; oX < CX + fX; oX += 3) aX.r.FromArrayToRef(XX, oX, nX), aX.r.TransformNormalToRef(nX, RX, AX), XX[oX] = AX.x, XX[oX + 1] = AX.y, XX[oX + 2] = AX.z
        }
        static _TransformVector4Normals(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length;
          const nX = aX.m.Vector4[0],
            AX = aX.m.Vector4[1];
          for (let oX = CX; oX < CX + fX; oX += 4) aX.t.FromArrayToRef(XX, oX, nX), aX.t.TransformNormalToRef(nX, RX, AX), XX[oX] = AX.x, XX[oX + 1] = AX.y, XX[oX + 2] = AX.z, XX[oX + 3] = AX.w
        }
        static _FlipFaces(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX.length;
          for (let fX = RX; fX < RX + CX; fX += 3) {
            const RX = XX[fX + 1];
            XX[fX + 1] = XX[fX + 2], XX[fX + 2] = RX
          }
        }
        transform(RX) {
          const CX = RX.determinant() < 0;
          return this.positions && XX._TransformVector3Coordinates(this.positions, RX), this.normals && XX._TransformVector3Normals(this.normals, RX), this.tangents && XX._TransformVector4Normals(this.tangents, RX), CX && this.indices && XX._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const RX = [];
          for (const CX of this.materialInfos) {
            const fX = new XX;
            if (this.positions && (fX.positions = this.positions.slice(3 * CX.verticesStart, 3 * (CX.verticesCount + CX.verticesStart))), this.normals && (fX.normals = this.normals.slice(3 * CX.verticesStart, 3 * (CX.verticesCount + CX.verticesStart))), this.tangents && (fX.tangents = this.tangents.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.colors && (fX.colors = this.colors.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.uvs && (fX.uvs = this.uvs.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.uvs2 && (fX.uvs2 = this.uvs2.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.uvs3 && (fX.uvs3 = this.uvs3.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.uvs4 && (fX.uvs4 = this.uvs4.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.uvs5 && (fX.uvs5 = this.uvs5.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.uvs6 && (fX.uvs6 = this.uvs6.slice(2 * CX.verticesStart, 2 * (CX.verticesCount + CX.verticesStart))), this.matricesIndices && (fX.matricesIndices = this.matricesIndices.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.matricesIndicesExtra && (fX.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.matricesWeights && (fX.matricesWeights = this.matricesWeights.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.matricesWeightsExtra && (fX.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * CX.verticesStart, 4 * (CX.verticesCount + CX.verticesStart))), this.indices) {
              fX.indices = [];
              for (let XX = CX.indexStart; XX < CX.indexStart + CX.indexCount; XX++) fX.indices.push(this.indices[XX] - CX.verticesStart)
            }
            const aX = new PX;
            aX.indexStart = 0, aX.indexCount = fX.indices ? fX.indices.length : 0, aX.materialIndex = CX.materialIndex, aX.verticesStart = 0, aX.verticesCount = (fX.positions ? fX.positions.length : 0) / 3, fX.materialInfos = [aX], RX.push(fX)
          }
          return RX
        }
        merge(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const nX = Array.isArray(XX) ? XX.map((XX => ({
            vertexData: XX
          }))) : [{
            vertexData: XX
          }];
          return (0, cX.i)(this._mergeCoroutine(void 0, nX, RX, !1, CX, fX, aX))
        }* _mergeCoroutine(RX, CX) {
          let fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            aX = arguments.length > 3 ? arguments[3] : void 0,
            AX = arguments.length > 4 ? arguments[4] : void 0,
            oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            iX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let LX = CX.map((XX => XX.vertexData)),
            cX = this;
          if (iX)
            for (const XX of LX) XX && (XX._validate(), !this.normals && XX.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && XX.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && XX.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && XX.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && XX.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && XX.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && XX.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && XX.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && XX.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && XX.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && XX.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && XX.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && XX.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const XX of LX)
            if (XX)
              if (iX) this.normals && !XX.normals && (XX.normals = new Float32Array(XX.positions.length)), this.tangents && !XX.tangents && (XX.tangents = new Float32Array(XX.positions.length / 3 * 4)), this.uvs && !XX.uvs && (XX.uvs = new Float32Array(XX.positions.length / 3 * 2)), this.uvs2 && !XX.uvs2 && (XX.uvs2 = new Float32Array(XX.positions.length / 3 * 2)), this.uvs3 && !XX.uvs3 && (XX.uvs3 = new Float32Array(XX.positions.length / 3 * 2)), this.uvs4 && !XX.uvs4 && (XX.uvs4 = new Float32Array(XX.positions.length / 3 * 2)), this.uvs5 && !XX.uvs5 && (XX.uvs5 = new Float32Array(XX.positions.length / 3 * 2)), this.uvs6 && !XX.uvs6 && (XX.uvs6 = new Float32Array(XX.positions.length / 3 * 2)), this.colors && !XX.colors && (XX.colors = new Float32Array(XX.positions.length / 3 * 4), XX.colors.fill(1)), this.matricesIndices && !XX.matricesIndices && (XX.matricesIndices = new Float32Array(XX.positions.length / 3 * 4)), this.matricesWeights && !XX.matricesWeights && (XX.matricesWeights = new Float32Array(XX.positions.length / 3 * 4)), this.matricesIndicesExtra && !XX.matricesIndicesExtra && (XX.matricesIndicesExtra = new Float32Array(XX.positions.length / 3 * 4)), this.matricesWeightsExtra && !XX.matricesWeightsExtra && (XX.matricesWeightsExtra = new Float32Array(XX.positions.length / 3 * 4));
              else if (XX._validate(), !this.normals !== !XX.normals || !this.tangents !== !XX.tangents || !this.uvs !== !XX.uvs || !this.uvs2 !== !XX.uvs2 || !this.uvs3 !== !XX.uvs3 || !this.uvs4 !== !XX.uvs4 || !this.uvs5 !== !XX.uvs5 || !this.uvs6 !== !XX.uvs6 || !this.colors !== !XX.colors || !this.matricesIndices !== !XX.matricesIndices || !this.matricesWeights !== !XX.matricesWeights || !this.matricesIndicesExtra !== !XX.matricesIndicesExtra || !this.matricesWeightsExtra !== !XX.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (oX) {
            let XX, fX = 0,
              aX = 0;
            const nX = [];
            let AX = null;
            const oX = [];
            for (const CX of this.splitBasedOnMaterialID()) oX.push({
              vertexData: CX,
              transform: RX
            });
            for (const RX of CX)
              if (RX.vertexData)
                for (const XX of RX.vertexData.splitBasedOnMaterialID()) oX.push({
                  vertexData: XX,
                  transform: RX.transform
                });
            oX.sort(((XX, RX) => {
              const CX = XX.vertexData.materialInfos ? XX.vertexData.materialInfos[0].materialIndex : 0,
                fX = RX.vertexData.materialInfos ? RX.vertexData.materialInfos[0].materialIndex : 0;
              return CX > fX ? 1 : CX === fX ? 0 : -1
            }));
            for (const RX of oX) {
              const CX = RX.vertexData;
              if (XX = CX.materialInfos ? CX.materialInfos[0].materialIndex : 0, AX && AX.materialIndex === XX) AX.indexCount += CX.indices.length, AX.verticesCount += CX.positions.length / 3;
              else {
                const RX = new PX;
                RX.materialIndex = XX, RX.indexStart = fX, RX.indexCount = CX.indices.length, RX.verticesStart = aX, RX.verticesCount = CX.positions.length / 3, nX.push(RX), AX = RX
              }
              fX += CX.indices.length, aX += CX.positions.length / 3
            }
            const iX = oX.splice(0, 1)[0];
            cX = iX.vertexData, RX = iX.transform, LX = oX.map((XX => XX.vertexData)), CX = oX, this.materialInfos = nX
          }
          const dX = LX.reduce(((XX, RX) => XX + (RX.indices?.length ?? 0)), cX.indices?.length ?? 0);
          let hX = AX || LX.some((XX => XX.indices === cX.indices)) ? cX.indices?.slice() : cX.indices;
          if (dX > 0) {
            let nX = hX?.length ?? 0;
            if (hX || (hX = new Array(dX)), hX.length !== dX) {
              if (Array.isArray(hX)) hX.length = dX;
              else {
                const XX = fX || hX instanceof Uint32Array ? new Uint32Array(dX) : new Uint16Array(dX);
                XX.set(hX), hX = XX
              }
              RX && RX.determinant() < 0 && XX._FlipFaces(hX, 0, nX)
            }
            let AX = cX.positions ? cX.positions.length / 3 : 0;
            for (const {
                vertexData: RX,
                transform: fX
              }
              of CX)
              if (RX.indices) {
                for (let XX = 0; XX < RX.indices.length; XX++) hX[nX + XX] = RX.indices[XX] + AX;
                fX && fX.determinant() < 0 && XX._FlipFaces(hX, nX, RX.indices.length), AX += RX.positions.length / 3, nX += RX.indices.length, aX && (yield)
              }
          }
          return this.indices = hX, this.positions = XX._MergeElement(nX.i.PositionKind, cX.positions, RX, CX.map((XX => [XX.vertexData.positions, XX.transform]))), aX && (yield), cX.normals && (this.normals = XX._MergeElement(nX.i.NormalKind, cX.normals, RX, CX.map((XX => [XX.vertexData.normals, XX.transform]))), aX && (yield)), cX.tangents && (this.tangents = XX._MergeElement(nX.i.TangentKind, cX.tangents, RX, CX.map((XX => [XX.vertexData.tangents, XX.transform]))), aX && (yield)), cX.uvs && (this.uvs = XX._MergeElement(nX.i.UVKind, cX.uvs, RX, CX.map((XX => [XX.vertexData.uvs, XX.transform]))), aX && (yield)), cX.uvs2 && (this.uvs2 = XX._MergeElement(nX.i.UV2Kind, cX.uvs2, RX, CX.map((XX => [XX.vertexData.uvs2, XX.transform]))), aX && (yield)), cX.uvs3 && (this.uvs3 = XX._MergeElement(nX.i.UV3Kind, cX.uvs3, RX, CX.map((XX => [XX.vertexData.uvs3, XX.transform]))), aX && (yield)), cX.uvs4 && (this.uvs4 = XX._MergeElement(nX.i.UV4Kind, cX.uvs4, RX, CX.map((XX => [XX.vertexData.uvs4, XX.transform]))), aX && (yield)), cX.uvs5 && (this.uvs5 = XX._MergeElement(nX.i.UV5Kind, cX.uvs5, RX, CX.map((XX => [XX.vertexData.uvs5, XX.transform]))), aX && (yield)), cX.uvs6 && (this.uvs6 = XX._MergeElement(nX.i.UV6Kind, cX.uvs6, RX, CX.map((XX => [XX.vertexData.uvs6, XX.transform]))), aX && (yield)), cX.colors && (this.colors = XX._MergeElement(nX.i.ColorKind, cX.colors, RX, CX.map((XX => [XX.vertexData.colors, XX.transform]))), (void 0 !== cX.hasVertexAlpha || CX.some((XX => void 0 !== XX.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = cX.hasVertexAlpha || CX.some((XX => XX.vertexData.hasVertexAlpha))), aX && (yield)), cX.matricesIndices && (this.matricesIndices = XX._MergeElement(nX.i.MatricesIndicesKind, cX.matricesIndices, RX, CX.map((XX => [XX.vertexData.matricesIndices, XX.transform]))), aX && (yield)), cX.matricesWeights && (this.matricesWeights = XX._MergeElement(nX.i.MatricesWeightsKind, cX.matricesWeights, RX, CX.map((XX => [XX.vertexData.matricesWeights, XX.transform]))), aX && (yield)), cX.matricesIndicesExtra && (this.matricesIndicesExtra = XX._MergeElement(nX.i.MatricesIndicesExtraKind, cX.matricesIndicesExtra, RX, CX.map((XX => [XX.vertexData.matricesIndicesExtra, XX.transform]))), aX && (yield)), cX.matricesWeightsExtra && (this.matricesWeightsExtra = XX._MergeElement(nX.i.MatricesWeightsExtraKind, cX.matricesWeightsExtra, RX, CX.map((XX => [XX.vertexData.matricesWeightsExtra, XX.transform])))), this
        }
        static _MergeElement(RX, CX, fX, aX) {
          const AX = aX.filter((XX => null !== XX[0] && void 0 !== XX[0]));
          if (!CX && 0 == AX.length) return CX;
          if (!CX) return this._MergeElement(RX, AX[0][0], AX[0][1], AX.slice(1));
          const oX = AX.reduce(((XX, RX) => XX + RX[0].length), CX.length),
            iX = RX === nX.i.PositionKind ? XX._TransformVector3Coordinates : RX === nX.i.NormalKind ? XX._TransformVector3Normals : RX === nX.i.TangentKind ? XX._TransformVector4Normals : () => {};
          if (CX instanceof Float32Array) {
            const XX = new Float32Array(oX);
            XX.set(CX), fX && iX(XX, fX, 0, CX.length);
            let RX = CX.length;
            for (const [CX, fX] of AX) XX.set(CX, RX), fX && iX(XX, fX, RX, CX.length), RX += CX.length;
            return XX
          } {
            const XX = new Array(oX);
            for (let fX = 0; fX < CX.length; fX++) XX[fX] = CX[fX];
            fX && iX(XX, fX, 0, CX.length);
            let RX = CX.length;
            for (const [CX, fX] of AX) {
              for (let fX = 0; fX < CX.length; fX++) XX[RX + fX] = CX[fX];
              fX && iX(XX, fX, RX, CX.length), RX += CX.length
            }
            return XX
          }
        }
        _validate() {
          if (!this.positions) throw new dX.l("Positions are required", dX.h.MeshInvalidPositionsError);
          const XX = (XX, RX) => {
              const CX = (0, nX.f)(XX);
              if (RX.length % CX !== 0) throw new Error("The " + XX + "s array count must be a multiple of " + CX);
              return RX.length / CX
            },
            RX = XX(nX.i.PositionKind, this.positions),
            CX = (CX, fX) => {
              const aX = XX(CX, fX);
              if (aX !== RX) throw new Error("The " + CX + "s element count (" + aX + ") does not match the positions count (" + RX + ")")
            };
          this.normals && CX(nX.i.NormalKind, this.normals), this.tangents && CX(nX.i.TangentKind, this.tangents), this.uvs && CX(nX.i.UVKind, this.uvs), this.uvs2 && CX(nX.i.UV2Kind, this.uvs2), this.uvs3 && CX(nX.i.UV3Kind, this.uvs3), this.uvs4 && CX(nX.i.UV4Kind, this.uvs4), this.uvs5 && CX(nX.i.UV5Kind, this.uvs5), this.uvs6 && CX(nX.i.UV6Kind, this.uvs6), this.colors && CX(nX.i.ColorKind, this.colors), this.matricesIndices && CX(nX.i.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && CX(nX.i.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && CX(nX.i.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && CX(nX.i.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const RX = this.serialize();
          return XX.Parse(RX)
        }
        serialize() {
          const XX = {};
          if (this.positions && (XX.positions = Array.from(this.positions)), this.normals && (XX.normals = Array.from(this.normals)), this.tangents && (XX.tangents = Array.from(this.tangents)), this.uvs && (XX.uvs = Array.from(this.uvs)), this.uvs2 && (XX.uvs2 = Array.from(this.uvs2)), this.uvs3 && (XX.uvs3 = Array.from(this.uvs3)), this.uvs4 && (XX.uvs4 = Array.from(this.uvs4)), this.uvs5 && (XX.uvs5 = Array.from(this.uvs5)), this.uvs6 && (XX.uvs6 = Array.from(this.uvs6)), this.colors && (XX.colors = Array.from(this.colors), XX.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (XX.matricesIndices = Array.from(this.matricesIndices), XX.matricesIndicesExpanded = !0), this.matricesWeights && (XX.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (XX.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), XX.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (XX.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), XX.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            XX.materialInfos = [];
            for (const RX of this.materialInfos) {
              const CX = {
                indexStart: RX.indexStart,
                indexCount: RX.indexCount,
                materialIndex: RX.materialIndex,
                verticesStart: RX.verticesStart,
                verticesCount: RX.verticesCount
              };
              XX.materialInfos.push(CX)
            }
          }
          return XX
        }
        static ExtractFromMesh(RX, CX, fX) {
          return XX._ExtractFrom(RX, CX, fX)
        }
        static ExtractFromGeometry(RX, CX, fX) {
          return XX._ExtractFrom(RX, CX, fX)
        }
        static _ExtractFrom(RX, CX, fX) {
          const aX = new XX;
          if (RX.isVerticesDataPresent(nX.i.PositionKind) && (aX.positions = RX.getVerticesData(nX.i.PositionKind, CX, fX)), RX.isVerticesDataPresent(nX.i.NormalKind) && (aX.normals = RX.getVerticesData(nX.i.NormalKind, CX, fX)), RX.isVerticesDataPresent(nX.i.TangentKind) && (aX.tangents = RX.getVerticesData(nX.i.TangentKind, CX, fX)), RX.isVerticesDataPresent(nX.i.UVKind) && (aX.uvs = RX.getVerticesData(nX.i.UVKind, CX, fX)), RX.isVerticesDataPresent(nX.i.UV2Kind) && (aX.uvs2 = RX.getVerticesData(nX.i.UV2Kind, CX, fX)), RX.isVerticesDataPresent(nX.i.UV3Kind) && (aX.uvs3 = RX.getVerticesData(nX.i.UV3Kind, CX, fX)), RX.isVerticesDataPresent(nX.i.UV4Kind) && (aX.uvs4 = RX.getVerticesData(nX.i.UV4Kind, CX, fX)), RX.isVerticesDataPresent(nX.i.UV5Kind) && (aX.uvs5 = RX.getVerticesData(nX.i.UV5Kind, CX, fX)), RX.isVerticesDataPresent(nX.i.UV6Kind) && (aX.uvs6 = RX.getVerticesData(nX.i.UV6Kind, CX, fX)), RX.isVerticesDataPresent(nX.i.ColorKind)) {
            const XX = RX.geometry || RX,
              AX = XX.getVertexBuffer(nX.i.ColorKind),
              oX = XX.getVerticesData(nX.i.ColorKind, CX, fX);
            if (3 === AX.getSize()) {
              const XX = new Float32Array(4 * oX.length / 3);
              for (let RX = 0, CX = 0; RX < oX.length; RX += 3, CX += 4) XX[CX] = oX[RX], XX[CX + 1] = oX[RX + 1], XX[CX + 2] = oX[RX + 2], XX[CX + 3] = 1;
              aX.colors = XX
            } else {
              if (4 !== AX.getSize()) throw new Error(`Unexpected number of color components: ${AX.getSize()}`);
              aX.colors = oX
            }
          }
          return RX.isVerticesDataPresent(nX.i.MatricesIndicesKind) && (aX.matricesIndices = RX.getVerticesData(nX.i.MatricesIndicesKind, CX, fX)), RX.isVerticesDataPresent(nX.i.MatricesWeightsKind) && (aX.matricesWeights = RX.getVerticesData(nX.i.MatricesWeightsKind, CX, fX)), RX.isVerticesDataPresent(nX.i.MatricesIndicesExtraKind) && (aX.matricesIndicesExtra = RX.getVerticesData(nX.i.MatricesIndicesExtraKind, CX, fX)), RX.isVerticesDataPresent(nX.i.MatricesWeightsExtraKind) && (aX.matricesWeightsExtra = RX.getVerticesData(nX.i.MatricesWeightsExtraKind, CX, fX)), aX.indices = RX.laX(CX, fX), aX
        }
        static CreateRibbon(XX) {
          throw (0, AX.j)("ribbonBuilder")
        }
        static CreateBox(XX) {
          throw (0, AX.j)("boxBuilder")
        }
        static CreateTiledBox(XX) {
          throw (0, AX.j)("tiledBoxBuilder")
        }
        static CreateTiledPlane(XX) {
          throw (0, AX.j)("tiledPlaneBuilder")
        }
        static CreateSphere(XX) {
          throw (0, AX.j)("sphereBuilder")
        }
        static CreateCylinder(XX) {
          throw (0, AX.j)("cylinderBuilder")
        }
        static CreateTorus(XX) {
          throw (0, AX.j)("torusBuilder")
        }
        static CreateLineSystem(XX) {
          throw (0, AX.j)("linesBuilder")
        }
        static CreateDashedLines(XX) {
          throw (0, AX.j)("linesBuilder")
        }
        static CreateGround(XX) {
          throw (0, AX.j)("groundBuilder")
        }
        static CreateTiledGround(XX) {
          throw (0, AX.j)("groundBuilder")
        }
        static CreateGroundFromHeightMap(XX) {
          throw (0, AX.j)("groundBuilder")
        }
        static CreatePlane(XX) {
          throw (0, AX.j)("planeBuilder")
        }
        static CreateDisc(XX) {
          throw (0, AX.j)("discBuilder")
        }
        static CreatePolygon(XX, RX, CX, fX, aX, nX, oX) {
          throw (0, AX.j)("polygonBuilder")
        }
        static CreateIcoSphere(XX) {
          throw (0, AX.j)("icoSphereBuilder")
        }
        static CreatePolyhedron(XX) {
          throw (0, AX.j)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || aX.r.Up();
          throw (0, AX.j)("capsuleBuilder")
        }
        static CreateTorusKnot(XX) {
          throw (0, AX.j)("torusKnotBuilder")
        }
        static ComputeNormals(XX, RX, CX, fX) {
          let nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX = !1,
            JX = !1,
            pX = !1,
            BX = !1,
            VX = 1,
            MX = 0,
            UX = null;
          fX && (ZX = !!fX.facetNormals, JX = !!fX.facetPositions, pX = !!fX.facetPartitioning, VX = !0 === fX.useRightHandedSystem ? -1 : 1, MX = fX.ratio || 0, BX = !!fX.depthSort, UX = fX.distanceTo, BX && void 0 === UX && (UX = aX.r.Zero()));
          let FX = 0,
            xX = 0,
            yX = 0,
            kX = 0;
          for (pX && fX && fX.bbSize && (FX = fX.subDiv.X * MX / fX.bbSize.x, xX = fX.subDiv.Y * MX / fX.bbSize.y, yX = fX.subDiv.Z * MX / fX.bbSize.z, kX = fX.subDiv.max * fX.subDiv.max, fX.facetPartitioning.length = 0), nX = 0; nX < XX.length; nX++) CX[nX] = 0;
          const mX = RX.length / 3 | 0;
          for (nX = 0; nX < mX; nX++) {
            if (eX = 3 * RX[3 * nX], bX = eX + 1, QX = eX + 2, TX = 3 * RX[3 * nX + 1], uX = TX + 1, jX = TX + 2, SX = 3 * RX[3 * nX + 2], zX = SX + 1, WX = SX + 2, AX = XX[eX] - XX[TX], oX = XX[bX] - XX[uX], iX = XX[QX] - XX[jX], LX = XX[SX] - XX[TX], cX = XX[zX] - XX[uX], dX = XX[WX] - XX[jX], hX = VX * (oX * dX - iX * cX), PX = VX * (iX * LX - AX * dX), GX = VX * (AX * cX - oX * LX), NX = Math.sqrt(hX * hX + PX * PX + GX * GX), NX = 0 === NX ? 1 : NX, hX /= NX, PX /= NX, GX /= NX, ZX && fX && (fX.facetNormals[nX].x = hX, fX.facetNormals[nX].y = PX, fX.facetNormals[nX].z = GX), JX && fX && (fX.facetPositions[nX].x = (XX[eX] + XX[TX] + XX[SX]) / 3, fX.facetPositions[nX].y = (XX[bX] + XX[uX] + XX[zX]) / 3, fX.facetPositions[nX].z = (XX[QX] + XX[jX] + XX[WX]) / 3), pX && fX) {
              const RX = Math.floor((fX.facetPositions[nX].x - fX.bInfo.minimum.x * MX) * FX),
                CX = Math.floor((fX.facetPositions[nX].y - fX.bInfo.minimum.y * MX) * xX),
                aX = Math.floor((fX.facetPositions[nX].z - fX.bInfo.minimum.z * MX) * yX),
                AX = Math.floor((XX[eX] - fX.bInfo.minimum.x * MX) * FX),
                oX = Math.floor((XX[bX] - fX.bInfo.minimum.y * MX) * xX),
                iX = Math.floor((XX[QX] - fX.bInfo.minimum.z * MX) * yX),
                LX = Math.floor((XX[TX] - fX.bInfo.minimum.x * MX) * FX),
                cX = Math.floor((XX[uX] - fX.bInfo.minimum.y * MX) * xX),
                dX = Math.floor((XX[jX] - fX.bInfo.minimum.z * MX) * yX),
                hX = Math.floor((XX[SX] - fX.bInfo.minimum.x * MX) * FX),
                PX = Math.floor((XX[zX] - fX.bInfo.minimum.y * MX) * xX),
                GX = Math.floor((XX[WX] - fX.bInfo.minimum.z * MX) * yX),
                NX = AX + fX.subDiv.max * oX + kX * iX,
                ZX = LX + fX.subDiv.max * cX + kX * dX,
                JX = hX + fX.subDiv.max * PX + kX * GX,
                pX = RX + fX.subDiv.max * CX + kX * aX;
              fX.facetPartitioning[pX] = fX.facetPartitioning[pX] ? fX.facetPartitioning[pX] : [], fX.facetPartitioning[NX] = fX.facetPartitioning[NX] ? fX.facetPartitioning[NX] : [], fX.facetPartitioning[ZX] = fX.facetPartitioning[ZX] ? fX.facetPartitioning[ZX] : [], fX.facetPartitioning[JX] = fX.facetPartitioning[JX] ? fX.facetPartitioning[JX] : [], fX.facetPartitioning[NX].push(nX), ZX != NX && fX.facetPartitioning[ZX].push(nX), JX != ZX && JX != NX && fX.facetPartitioning[JX].push(nX), pX != NX && pX != ZX && pX != JX && fX.facetPartitioning[pX].push(nX)
            }
            if (BX && fX && fX.facetPositions) {
              const XX = fX.depthSortedFacets[nX];
              XX.ind = 3 * nX, XX.sqDistance = aX.r.DistanceSquared(fX.facetPositions[nX], UX)
            }
            CX[eX] += hX, CX[bX] += PX, CX[QX] += GX, CX[TX] += hX, CX[uX] += PX, CX[jX] += GX, CX[SX] += hX, CX[zX] += PX, CX[WX] += GX
          }
          for (nX = 0; nX < CX.length / 3; nX++) hX = CX[3 * nX], PX = CX[3 * nX + 1], GX = CX[3 * nX + 2], NX = Math.sqrt(hX * hX + PX * PX + GX * GX), NX = 0 === NX ? 1 : NX, hX /= NX, PX /= NX, GX /= NX, CX[3 * nX] = hX, CX[3 * nX + 1] = PX, CX[3 * nX + 2] = GX
        }
        static _ComputeSides(RX, CX, fX, nX, AX, oX, iX) {
          const LX = fX.length,
            cX = nX.length;
          let dX, hX;
          switch (RX = RX || XX.DEFAULTSIDE) {
            case XX.FRONTSIDE:
              break;
            case XX.BACKSIDE:
              for (dX = 0; dX < LX; dX += 3) {
                const XX = fX[dX];
                fX[dX] = fX[dX + 2], fX[dX + 2] = XX
              }
              for (hX = 0; hX < cX; hX++) nX[hX] = -nX[hX];
              break;
            case XX.DOUBLESIDE: {
              const XX = CX.length,
                RX = XX / 3;
              for (let fX = 0; fX < XX; fX++) CX[XX + fX] = CX[fX];
              for (dX = 0; dX < LX; dX += 3) fX[dX + LX] = fX[dX + 2] + RX, fX[dX + 1 + LX] = fX[dX + 1] + RX, fX[dX + 2 + LX] = fX[dX] + RX;
              for (hX = 0; hX < cX; hX++) nX[cX + hX] = -nX[hX];
              const PX = AX.length;
              let GX;
              for (GX = 0; GX < PX; GX++) AX[GX + PX] = AX[GX];
              for (oX = oX || new aX.t(0, 0, 1, 1), iX = iX || new aX.t(0, 0, 1, 1), GX = 0, dX = 0; dX < PX / 2; dX++) AX[GX] = oX.x + (oX.z - oX.x) * AX[GX], AX[GX + 1] = oX.y + (oX.w - oX.y) * AX[GX + 1], AX[GX + PX] = iX.x + (iX.z - iX.x) * AX[GX + PX], AX[GX + PX + 1] = iX.y + (iX.w - iX.y) * AX[GX + PX + 1], GX += 2;
              break
            }
          }
        }
        static Parse(RX) {
          const CX = new XX,
            fX = RX.positions;
          fX && CX.set(fX, nX.i.PositionKind);
          const aX = RX.normals;
          aX && CX.set(aX, nX.i.NormalKind);
          const AX = RX.tangents;
          AX && CX.set(AX, nX.i.TangentKind);
          const iX = RX.uvs;
          iX && CX.set(iX, nX.i.UVKind);
          const LX = RX.uvs2;
          LX && CX.set(LX, nX.i.UV2Kind);
          const cX = RX.uvs3;
          cX && CX.set(cX, nX.i.UV3Kind);
          const dX = RX.uvs4;
          dX && CX.set(dX, nX.i.UV4Kind);
          const hX = RX.uvs5;
          hX && CX.set(hX, nX.i.UV5Kind);
          const GX = RX.uvs6;
          GX && CX.set(GX, nX.i.UV6Kind);
          const NX = RX.colors;
          NX && (CX.set(oX.d.CheckColors4(NX, fX.length / 3), nX.i.ColorKind), void 0 !== RX.hasVertexAlpha && (CX.hasVertexAlpha = RX.hasVertexAlpha));
          const eX = RX.matricesIndices;
          eX && CX.set(eX, nX.i.MatricesIndicesKind);
          const bX = RX.matricesWeights;
          bX && CX.set(bX, nX.i.MatricesWeightsKind);
          const QX = RX.indices;
          QX && (CX.indices = QX);
          const TX = RX.materialInfos;
          if (TX) {
            CX.materialInfos = [];
            for (const XX of TX) {
              const RX = new PX;
              RX.indexCount = XX.indexCount, RX.indexStart = XX.indexStart, RX.verticesCount = XX.verticesCount, RX.verticesStart = XX.verticesStart, RX.materialIndex = XX.materialIndex, CX.materialInfos.push(RX)
            }
          }
          return CX
        }
        static ImportVertexData(RX, CX) {
          const fX = XX.Parse(RX);
          CX.setAllVerticesData(fX, RX.updatable)
        }
      }, (() => {
        const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [LX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], CX = [LX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], GX = [LX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], NX = [LX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, fX.j)(XX, null, RX, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: XX => "_TransformVector3Coordinates" in XX,
            get: XX => XX._TransformVector3Coordinates
          },
          metadata: aX
        }, null, eX), (0, fX.j)(XX, null, CX, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: XX => "_TransformVector3Normals" in XX,
            get: XX => XX._TransformVector3Normals
          },
          metadata: aX
        }, null, eX), (0, fX.j)(XX, null, GX, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: XX => "_TransformVector4Normals" in XX,
            get: XX => XX._TransformVector4Normals
          },
          metadata: aX
        }, null, eX), (0, fX.j)(XX, null, NX, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: XX => "_FlipFaces" in XX,
            get: XX => XX._FlipFaces
          },
          metadata: aX
        }, null, eX), aX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aX
        })
      })(), XX.FRONTSIDE = ((0, fX.k)(XX, eX), 0), XX.BACKSIDE = 1, XX.DOUBLESIDE = 2, XX.DEFAULTSIDE = 0, XX._UniqueIdGenerator = 0, XX
    })()
  },
  42455: (XX, RX, CX) => {
    var fX = CX(38547),
      aX = CX(40278),
      nX = CX(42279),
      AX = CX(42381),
      oX = CX(42111);
    const iX = "bakedVertexAnimationSettingsInstanced";

    function LX(XX) {
      const RX = XX.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return RX instanceof Float32Array || RX instanceof Uint16Array
    }

    function cX(XX, RX, CX, fX) {
      CX.v_(Number.POSITIVE_INFINITY), fX.v_(Number.NEGATIVE_INFINITY);
      for (let aX = 0; aX < 3 * RX; aX += 3) {
        const RX = XX[aX],
          nX = XX[aX + 1],
          AX = XX[aX + 2];
        RX < CX.x && (CX.x = RX), nX < CX.y && (CX.y = nX), AX < CX.z && (CX.z = AX), RX > fX.x && (fX.x = RX), nX > fX.y && (fX.y = nX), AX > fX.z && (fX.z = AX)
      }
    }

    function dX(XX, RX, CX) {
      CX && (XX.x -= XX.x * CX.x + CX.y, XX.y -= XX.y * CX.x + CX.y, XX.z -= XX.z * CX.x + CX.y, RX.x += RX.x * CX.x + CX.y, RX.y += RX.y * CX.x + CX.y, RX.z += RX.z * CX.x + CX.y)
    }

    function hX(XX, RX, CX, aX, nX) {
      const AX = fX.m.tG[7],
        oX = fX.m.tG[8];
      for (let iX = 0; iX < 2; ++iX)
        for (let LX = 0; LX < 2; ++LX)
          for (let cX = 0; cX < 2; ++cX) AX.set(iX ? RX.x : XX.x, LX ? RX.y : XX.y, cX ? RX.z : XX.z), fX.r.TransformCoordinatesToRef(AX, CX, oX), aX.minimizeInPlace(oX), nX.maximizeInPlace(oX)
    }

    function PX(XX, RX, CX, aX, nX) {
      const AX = fX.m.tG[7];
      for (let oX = 0; oX < 3 * RX; oX += 3) fX.r.TransformCoordinatesFromFloatsToRef(XX[oX], XX[oX + 1], XX[oX + 2], CX, AX), aX.minimizeInPlace(AX), nX.maximizeInPlace(AX)
    }
    let GX = !1;
    GX || (GX = !0, AX.e.prototype.thinInstanceAdd = function(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.Bx().gG().getCaps().instancedArrays) return aX.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(XX) ? XX.length : 1);
      const CX = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(XX))
        for (let fX = 0; fX < XX.length; ++fX) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, XX[fX], fX === XX.length - 1 && RX);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, XX, RX);
      return CX
    }, AX.e.prototype.thinInstanceAddSelf = function() {
      let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(fX.b.IdentityReadOnly, XX)
    }, AX.e.prototype.thinInstanceRegisterAttribute = function(XX, RX) {
      XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this.removeVerticesData(XX), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[XX] = RX, this._userThinInstanceBuffersStorage.sizes[XX] = RX * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[XX] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[XX]), this._userThinInstanceBuffersStorage.vertexBuffers[XX] = new oX.i(this.gG(), this._userThinInstanceBuffersStorage.data[XX], XX, !0, !1, RX, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[XX])
    }, AX.e.prototype.thinInstanceSetMatrixAt = function(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || XX >= this._thinInstanceDataStorage.instancesCount) return !1;
      const fX = this._thinInstanceDataStorage.matrixData;
      return RX.copyToArray(fX, 16 * XX), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[XX] = RX), CX && (this.Z6("matrix"), this.XN || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, AX.e.prototype.thinInstanceSetAttributeAt = function(XX, RX, CX) {
      let fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[XX] || RX >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(XX, 0), this._userThinInstanceBuffersStorage.data[XX].set(CX, RX * this._userThinInstanceBuffersStorage.strides[XX]), fX && this.Z6(XX), !0)
    }, Object.defineProperty(AX.e.prototype, "Z8", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(XX) {
        const RX = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        XX <= (RX ? RX.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = XX)
      },
      enumerable: !0,
      configurable: !0
    }), AX.e.prototype._thinInstanceCreateMatrixBuffer = function(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fX = new oX.c(this.gG(), RX, !CX, 16, !1, !0);
      for (let aX = 0; aX < 4; aX++) this.setVerticesBuffer(fX.createVertexBuffer(XX + aX, 4 * aX, 4));
      return fX
    }, AX.e.prototype.fXX = function(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (CX = CX || 16, "matrix" === XX) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = RX ? RX.length : 32 * CX, this._thinInstanceDataStorage.matrixData = RX, this._thinInstanceDataStorage.worldMatrices = null, null !== RX ? (this._thinInstanceDataStorage.instancesCount = RX.length / CX, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", RX, fX), this.XN || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.XN || this.refreshBoundingInfo());
      else if ("previousMatrix" === XX) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = RX, null !== RX && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", RX, fX));
      else if ("splatIndex" === XX && RX) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = RX.length / CX, this._userThinInstanceBuffersStorage.data[XX] = RX, this._userThinInstanceBuffersStorage.strides[XX] = CX, this._userThinInstanceBuffersStorage.sizes[XX] = RX.length;
        const fX = new oX.c(this.gG(), RX, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = fX;
        for (let RX = 0; RX < 4; RX++) this.setVerticesBuffer(fX.createVertexBuffer(XX + RX, 4 * RX, 4))
      } else XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), null === RX ? this._userThinInstanceBuffersStorage?.data[XX] && (this.removeVerticesData(XX), delete this._userThinInstanceBuffersStorage.data[XX], delete this._userThinInstanceBuffersStorage.strides[XX], delete this._userThinInstanceBuffersStorage.sizes[XX], delete this._userThinInstanceBuffersStorage.vertexBuffers[XX]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[XX] = RX, this._userThinInstanceBuffersStorage.strides[XX] = CX, this._userThinInstanceBuffersStorage.sizes[XX] = RX.length, this._userThinInstanceBuffersStorage.vertexBuffers[XX] = new oX.i(this.gG(), RX, XX, !fX, !1, CX, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[XX]))
    }, AX.e.prototype.Z6 = function(XX) {
      "matrix" === XX ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(XX), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === XX ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(XX), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === XX ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[XX], 0, this._thinInstanceDataStorage.instancesCount) : (XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[XX] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[XX].isUpdatable() && this._thinInstanceRecreateBuffer(XX), this._userThinInstanceBuffersStorage.vertexBuffers[XX].updateDirectly(this._userThinInstanceBuffersStorage.data[XX], 0)))
    }, AX.e.prototype.thinInstancePartialBufferUpdate = function(XX, RX, CX) {
      if ("matrix" === XX) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof RX ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * CX * Float32Array.BYTES_PER_ELEMENT, 16 * RX), 16 * CX) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(RX, CX));
      else if (XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[XX]) {
        const fX = this._userThinInstanceBuffersStorage.vertexBuffers[XX];
        if ("number" === typeof RX) {
          const fX = new Float32Array(this._userThinInstanceBuffersStorage.data[XX].buffer, this._userThinInstanceBuffersStorage.data[XX].byteOffset + CX * this._userThinInstanceBuffersStorage.strides[XX] * Float32Array.BYTES_PER_ELEMENT, RX * this._userThinInstanceBuffersStorage.strides[XX]);
          this._userThinInstanceBuffersStorage.vertexBuffers[XX].updateDirectly(fX, CX * this._userThinInstanceBuffersStorage.strides[XX])
        } else fX.updateDirectly(RX, CX)
      }
    }, AX.e.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const XX = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let RX = 0; RX < this._thinInstanceDataStorage.instancesCount; ++RX) this._thinInstanceDataStorage.worldMatrices[RX] = fX.b.FromArray(XX, 16 * RX)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, AX.e.prototype.thinInstanceRefreshBoundingInfo = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const AX = this._thinInstanceDataStorage.boundingVectors;
      if (XX || !this.rawBoundingInfo) {
        if (AX.length = 0, aX && function(XX, RX, CX) {
            const aX = XX._userThinInstanceBuffersStorage,
              AX = aX?.data[iX],
              GX = aX?.strides[iX];
            if (!AX || !GX || GX < 4 || !LX(XX)) return !1;
            const NX = XX._thinInstanceDataStorage.matrixData;
            if (!NX) return !1;
            const eX = {},
              bX = fX.m.Vector4[0],
              QX = fX.m.tG[1],
              TX = fX.m.tG[2],
              uX = fX.m.tG[3],
              jX = fX.m.tG[4],
              SX = fX.m.tG[5],
              zX = fX.m.tG[6],
              WX = fX.m.Matrix[2],
              ZX = XX.geometry ? XX.geometry.boundingBias : null,
              JX = XX.getTotalVertices();
            QX.v_(Number.POSITIVE_INFINITY), TX.v_(Number.NEGATIVE_INFINITY), uX.v_(Number.POSITIVE_INFINITY), jX.v_(Number.NEGATIVE_INFINITY);
            for (let nX = 0; nX < XX._thinInstanceDataStorage.instancesCount; ++nX) {
              const RX = nX * GX;
              bX.set(AX[RX], AX[RX + 1], AX[RX + 2], AX[RX + 3]);
              const aX = XX._getData({
                applyMorph: CX,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: bX,
                updatePositionsArray: !1,
                cache: eX
              }, null, oX.i.PositionKind);
              if (!aX) return !1;
              cX(aX, JX, SX, zX), dX(SX, zX, ZX), QX.minimizeInPlace(SX), TX.maximizeInPlace(zX), fX.b.FromArrayToRef(NX, 16 * nX, WX), ZX ? hX(SX, zX, WX, uX, jX) : PX(aX, JX, WX, uX, jX)
            }
            return !(!isFinite(QX.x) || !isFinite(uX.x)) && (XX.Zk().reConstruct(uX, jX), XX.rawBoundingInfo = new nX.b(QX, TX), function(XX, RX) {
              XX.length = 0;
              for (let CX = 0; CX < RX.boundingBox.vectors.length; ++CX) XX.push(RX.boundingBox.vectors[CX].clone())
            }(RX, XX.rawBoundingInfo), XX._updateBoundingInfo(), !0)
          }(this, AX, CX)) return;
        aX && this.bakedVertexAnimationManager?.isEnabled && LX(this) ? this.refreshBoundingInfo({
          applySkeleton: RX,
          applyMorph: CX,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(RX, CX);
        const XX = this.Zk();
        this.rawBoundingInfo = new nX.b(XX.minimum, XX.maximum)
      }
      const GX = this.Zk(),
        NX = this._thinInstanceDataStorage.matrixData;
      if (0 === AX.length)
        for (let fX = 0; fX < GX.boundingBox.vectors.length; ++fX) AX.push(GX.boundingBox.vectors[fX].clone());
      fX.m.tG[0].v_(Number.POSITIVE_INFINITY), fX.m.tG[1].v_(Number.NEGATIVE_INFINITY);
      for (let nX = 0; nX < this._thinInstanceDataStorage.instancesCount; ++nX) {
        fX.b.FromArrayToRef(NX, 16 * nX, fX.m.Matrix[0]);
        for (let XX = 0; XX < AX.length; ++XX) fX.r.TransformCoordinatesToRef(AX[XX], fX.m.Matrix[0], fX.m.tG[2]), fX.m.tG[0].minimizeInPlace(fX.m.tG[2]), fX.m.tG[1].maximizeInPlace(fX.m.tG[2])
      }
      GX.reConstruct(fX.m.tG[0], fX.m.tG[1]), this._updateBoundingInfo()
    }, AX.e.prototype._thinInstanceRecreateBuffer = function(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === XX ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, RX)) : "previousMatrix" === XX ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, RX)) : (XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[XX]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[XX] = new oX.i(this.gG(), this._userThinInstanceBuffersStorage.data[XX], XX, !RX, !1, this._userThinInstanceBuffersStorage.strides[XX], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[XX]))
    }, AX.e.prototype._thinInstanceUpdateBufferSize = function(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind);
      const CX = "matrix" === XX;
      if (!CX && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[XX])) return;
      const fX = CX ? 16 : this._userThinInstanceBuffersStorage.strides[XX],
        aX = CX ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[XX];
      let nX = CX ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[XX];
      const AX = (this._thinInstanceDataStorage.instancesCount + RX) * fX;
      let iX = aX;
      for (; iX < AX;) iX *= 2;
      if (!nX || aX != iX) {
        if (nX) {
          const XX = new Float32Array(iX);
          XX.set(nX, 0), nX = XX
        } else nX = new Float32Array(iX);
        CX ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", nX, !1), this._thinInstanceDataStorage.matrixData = nX, this._thinInstanceDataStorage.matrixBufferSize = iX, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", nX, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[XX]?.dispose(), this._userThinInstanceBuffersStorage.data[XX] = nX, this._userThinInstanceBuffersStorage.sizes[XX] = iX, this._userThinInstanceBuffersStorage.vertexBuffers[XX] = new oX.i(this.gG(), nX, XX, !0, !1, fX, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[XX]))
      }
    }, AX.e.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, AX.e.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  42419: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => QX,
      g: () => NX
    });
    var fX, aX, nX, AX, oX = CX(41969),
      iX = CX(41975),
      LX = CX(41994),
      cX = CX(38580),
      dX = CX(38547),
      hX = CX(42184),
      PX = CX(38593),
      GX = CX(41861);
    let NX = (() => {
      var XX;
      let RX, CX, fX, aX, nX, AX, PX, GX, NX, eX = hX.e,
        bX = [],
        QX = [],
        TX = [],
        uX = [],
        jX = [],
        SX = [],
        zX = [],
        WX = [],
        ZX = [],
        JX = [],
        pX = [],
        BX = [],
        VX = [],
        MX = [],
        UX = [],
        FX = [],
        xX = [],
        yX = [];
      return XX = class extends eX {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(RX) {
          this._billboardMode !== RX && (this._billboardMode = RX, this._cache.useBillboardPosition = 0 !== (this._billboardMode & XX.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(XX) {
          this._infiniteDistance !== XX && (this._infiniteDistance = XX)
        }
        constructor(RX) {
          let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(RX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new dX.r(0, 0, 1), this._up = new dX.r(0, 1, 0), this._right = new dX.r(1, 0, 0), this._position = (0, oX.k)(this, bX, dX.r.Zero()), this._rotation = ((0, oX.k)(this, QX), (0, oX.k)(this, TX, dX.r.Zero())), this._rotationQuaternion = ((0, oX.k)(this, uX), (0, oX.k)(this, jX, null)), this._scaling = ((0, oX.k)(this, SX), (0, oX.k)(this, zX, dX.r.One())), this._transformToBoneReferal = ((0, oX.k)(this, WX), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, oX.k)(this, ZX, XX.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, oX.k)(this, JX), (0, oX.k)(this, pX, 1)), this._infiniteDistance = ((0, oX.k)(this, BX), (0, oX.k)(this, VX, !1)), this.ignoreNonUniformScaling = ((0, oX.k)(this, MX), (0, oX.k)(this, UX, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, oX.k)(this, FX), (0, oX.k)(this, xX, !1)), this._poseMatrix = ((0, oX.k)(this, yX), null), this._localMatrix = dX.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = dX.r.Zero(), this._absoluteScaling = dX.r.Zero(), this._absoluteRotationQuaternion = dX.f.Identity(), this._pivotMatrix = dX.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new cX.d, this._nonUniformScaling = !1, CX && this.Bx().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(XX) {
          this._position = XX, this._markAsDirtyInternal()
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
        set rotation(XX) {
          this._rotation = XX, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get qd() {
          return this._scaling
        }
        set qd(XX) {
          this._scaling = XX, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(XX) {
          this._rotationQuaternion = XX, XX && this._rotation.v_(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return dX.r.TransformNormalFromFloatsToRef(0, 0, this.Bx().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return dX.r.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return dX.r.TransformNormalFromFloatsToRef(this.Bx().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(XX) {
          return this._poseMatrix ? (this._poseMatrix.YV(XX), this) : (this._poseMatrix = XX.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = dX.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const RX = this._cache;
          return this._billboardMode === RX.billboardMode && this._billboardMode === XX.BILLBOARDMODE_NONE && (!RX.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const XX = this._cache;
          XX.localMatrixUpdated = !1, XX.billboardMode = -1, XX.infiniteDistance = !1, XX.useBillboardPosition = !1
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
        setPreTransformMatrix(XX) {
          return this.setPivotMatrix(XX, !1)
        }
        setPivotMatrix(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.YV(XX), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = RX, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = dX.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            RX = arguments.length > 1 ? arguments[1] : void 0,
            CX = arguments.length > 2 ? arguments[2] : void 0;
          const fX = this.clone("Clone of " + (this.name || this.id), XX || this.parent, !0);
          fX && CX && CX(this, fX);
          for (const aX of this.getChildTransformNodes(!0)) aX.instantiateHierarchy(fX, RX, CX);
          return fX
        }
        Py() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return XX ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.v_(0), this._rotationQuaternion = this._rotationQuaternion || dX.f.Identity(), XX.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = XX, this._absolutePosition.LXX(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get PoX() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(XX) {
          if (!XX) return this;
          let RX, CX, fX;
          if (void 0 === XX.x) {
            if (arguments.length < 3) return this;
            RX = arguments[0], CX = arguments[1], fX = arguments[2]
          } else RX = XX.x, CX = XX.y, fX = XX.z;
          if (this.parent) {
            const XX = dX.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(XX), dX.r.TransformCoordinatesFromFloatsToRef(RX, CX, fX, XX, this.position)
          } else this.position.x = RX, this.position.y = CX, this.position.z = fX;
          return this._absolutePosition.YV(XX), this
        }
        setPositionWithLocalVector(XX) {
          return this.computeWorldMatrix(), this.position = dX.r.TransformNormal(XX, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const XX = dX.m.Matrix[0];
          return this._localMatrix.invertToRef(XX), dX.r.TransformNormal(this.position, XX)
        }
        locallyTranslate(XX) {
          return this.computeWorldMatrix(!0), this.position = dX.r.TransformCoordinates(XX, this._localMatrix), this
        }
        lookAt(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const AX = XX._LookAtVectorCache,
            oX = 0 === nX ? this.position : this.getAbsolutePosition();
          if (RX.subtractToRef(oX, AX), this.setDirection(AX, CX, fX, aX), 1 === nX && this.parent)
            if (this.rotationQuaternion) {
              const XX = dX.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(XX);
              const RX = dX.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(RX), RX.invert(), XX.multiplyToRef(RX, XX), this.rotationQuaternion.fromRotationMatrix(XX)
            } else {
              const XX = dX.m.Quaternion[0];
              dX.f.FromEulerVectorToRef(this.rotation, XX);
              const RX = dX.m.Matrix[0];
              XX.toRotationMatrix(RX);
              const CX = dX.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(CX), CX.invert(), RX.multiplyToRef(CX, RX), XX.fromRotationMatrix(RX), XX.toEulerAnglesToRef(this.rotation)
            } return this
        }
        sH(XX) {
          const RX = dX.r.Zero();
          return this.getDirectionToRef(XX, RX), RX
        }
        getDirectionToRef(XX, RX) {
          return dX.r.TransformNormalToRef(XX, this.getWorldMatrix(), RX), this
        }
        setDirection(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const aX = -Math.atan2(XX.z, XX.x) + Math.PI / 2,
            nX = Math.sqrt(XX.x * XX.x + XX.z * XX.z),
            AX = -Math.atan2(XX.y, nX);
          return this.rotationQuaternion ? dX.f.RotationYawPitchRollToRef(aX + RX, AX + CX, fX, this.rotationQuaternion) : (this.rotation.x = AX + CX, this.rotation.y = aX + RX, this.rotation.z = fX), this
        }
        setPivotPoint(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.Bx().getRenderId() && this.computeWorldMatrix(!0);
          const CX = this.getWorldMatrix();
          if (1 == RX) {
            const RX = dX.m.Matrix[0];
            CX.invertToRef(RX), XX = dX.r.TransformCoordinates(XX, RX)
          }
          return this.setPivotMatrix(dX.b.Translation(-XX.x, -XX.y, -XX.z), !0)
        }
        getPivotPoint() {
          const XX = dX.r.Zero();
          return this.getPivotPointToRef(XX), XX
        }
        getPivotPointToRef(XX) {
          return XX.x = -this._pivotMatrix.m[12], XX.y = -this._pivotMatrix.m[13], XX.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const XX = dX.r.Zero();
          return this.getAbsolutePivotPointToRef(XX), XX
        }
        getAbsolutePivotPointToRef(XX) {
          return this.getPivotPointToRef(XX), dX.r.TransformCoordinatesToRef(XX, this.getWorldMatrix(), XX), this
        }
        XCX(XX) {
          if (this._isDirty) return this;
          if (this._children)
            for (const RX of this._children) RX.XCX(XX);
          return super.XCX(XX)
        }
        setParent(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!RX && !this.parent) return this;
          const aX = dX.m.Quaternion[0],
            nX = dX.m.tG[0],
            AX = dX.m.tG[1],
            oX = dX.m.Matrix[1];
          dX.b.IdentityToRef(oX);
          const iX = dX.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let LX = this.rotationQuaternion;
          return LX || (LX = XX._TmpRotation, dX.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, LX)), dX.b.ComposeToRef(this.qd, LX, this.position, iX), this.parent && iX.multiplyToRef(this.parent.computeWorldMatrix(!0), iX), RX && (RX.computeWorldMatrix(!0).invertToRef(oX), iX.multiplyToRef(oX, iX)), iX.decompose(AX, aX, nX, CX ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.YV(aX) : aX.toEulerAnglesToRef(this.rotation), this.qd.YV(AX), this.position.YV(nX), this.parent = RX, fX && this.setPivotMatrix(dX.b.Identity()), this
        }
        addChild(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return XX.setParent(this, RX), this
        }
        removeChild(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return XX.parent !== this || XX.setParent(null, RX), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(XX) {
          return this._nonUniformScaling !== XX && (this._nonUniformScaling = XX, !0)
        }
        attachToBone(XX, RX) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = RX, this.parent = XX, XX.getSkeleton().prepare(!0), XX.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = XX ? this._currentParentWhenAttachingToBone : null, this) : (XX && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(RX, CX, fX) {
          let aX;
          if (RX.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.v_(0)), fX && 0 !== fX) {
            if (this.parent) {
              const XX = this.parent.getWorldMatrix(),
                fX = dX.m.Matrix[0];
              XX.invertToRef(fX), RX = dX.r.TransformNormal(RX, fX), XX.determinant() < 0 && (CX *= -1)
            }
            aX = dX.f.RotationAxisToRef(RX, CX, XX._RotationAxisCache), aX.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else aX = dX.f.RotationAxisToRef(RX, CX, XX._RotationAxisCache), this.rotationQuaternion.multiplyToRef(aX, this.rotationQuaternion);
          return this
        }
        rotateAround(XX, RX, CX) {
          RX.normalize(), this.rotationQuaternion || (this.rotationQuaternion = dX.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.v_(0));
          const fX = dX.m.tG[0],
            aX = dX.m.tG[1],
            nX = dX.m.tG[2],
            AX = dX.m.Quaternion[0],
            oX = dX.m.Matrix[0],
            iX = dX.m.Matrix[1],
            LX = dX.m.Matrix[2],
            cX = dX.m.Matrix[3];
          return XX.subtractToRef(this.position, fX), dX.b.TranslationToRef(fX.x, fX.y, fX.z, oX), dX.b.TranslationToRef(-fX.x, -fX.y, -fX.z, iX), dX.b.RotationAxisToRef(RX, CX, LX), iX.multiplyToRef(LX, cX), cX.multiplyToRef(oX, cX), cX.decompose(aX, AX, nX), this.position.addInPlace(nX), AX.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(XX, RX, CX) {
          const fX = XX.scale(RX);
          if (CX && 0 !== CX) this.setAbsolutePosition(this.getAbsolutePosition().add(fX));
          else {
            const XX = this.getPositionExpressedInLocalSpace().add(fX);
            this.setPositionWithLocalVector(XX)
          }
          return this
        }
        addRotation(XX, RX, CX) {
          let fX;
          this.rotationQuaternion ? fX = this.rotationQuaternion : (fX = dX.m.Quaternion[1], dX.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, fX));
          const aX = dX.m.Quaternion[0];
          return dX.f.RotationYawPitchRollToRef(RX, XX, CX, aX), fX.multiplyInPlace(aX), this.rotationQuaternion || fX.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== XX.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const fX = this.Bx().getRenderId();
          if (!this._isDirty && !RX && (this._currentRenderId === fX || this.isSynchronized())) return this._currentRenderId = fX, this._worldMatrix;
          CX = CX || this.Bx().activeCamera, this._updateCache();
          const aX = this._cache;
          aX.pivotMatrixUpdated = !1, aX.billboardMode = this.billboardMode, aX.infiniteDistance = this.infiniteDistance, aX.parent = this._parentNode, this._currentRenderId = fX, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const nX = this._getEffectiveParent(),
            AX = XX._TmpScaling;
          let oX, iX = this._position;
          if (this._infiniteDistance && !this.parent && CX) {
            const RX = CX.getWorldMatrix().m;
            iX = XX._TmpTranslation, iX.LXX(this._position.x + RX[12], this._position.y + RX[13], this._position.z + RX[14])
          }
          if (AX.LXX(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, oX = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(dX.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.LXX(0, 0, 0))
            }
          } else oX = XX._TmpRotation, dX.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, oX);
          if (this._usePivotMatrix) {
            const XX = dX.m.Matrix[1];
            dX.b.ScalingToRef(AX.x, AX.y, AX.z, XX);
            const RX = dX.m.Matrix[0];
            oX.toRotationMatrix(RX), this._pivotMatrix.multiplyToRef(XX, dX.m.Matrix[4]), dX.m.Matrix[4].multiplyToRef(RX, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(iX.x, iX.y, iX.z)
          } else dX.b.ComposeToRef(AX, oX, iX, this._localMatrix);
          if (nX && nX.getWorldMatrix) {
            if (RX && nX.computeWorldMatrix(RX), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const XX = this.parent;
                XX.getSkeleton().prepare(), XX.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), dX.m.Matrix[7])
              } else dX.m.Matrix[7].YV(nX.getWorldMatrix());
              const RX = dX.m.tG[5],
                CX = dX.m.tG[6],
                fX = dX.m.Quaternion[0];
              dX.m.Matrix[7].decompose(CX, fX, RX), dX.b.ScalingToRef(CX.x, CX.y, CX.z, dX.m.Matrix[7]), dX.m.Matrix[7].setTranslation(RX), XX.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(fX, RX), this._localMatrix.setTranslation(RX)), this._localMatrix.multiplyToRef(dX.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const XX = this.parent;
              XX.getSkeleton().prepare(), this._localMatrix.multiplyToRef(XX.getFinalMatrix(), dX.m.Matrix[6]), dX.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(nX.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.YV(this._localMatrix);
          if (CX && this.billboardMode)
            if (aX.useBillboardPosition) {
              const RX = dX.m.tG[0];
              this._worldMatrix.getTranslationToRef(RX);
              const fX = CX.globalPosition;
              this._worldMatrix.invertToRef(dX.m.Matrix[1]);
              const aX = dX.m.tG[1];
              dX.r.TransformCoordinatesToRef(fX, dX.m.Matrix[1], aX), aX.normalize();
              const nX = -Math.atan2(aX.z, aX.x) + Math.PI / 2,
                AX = Math.sqrt(aX.x * aX.x + aX.z * aX.z),
                oX = -Math.atan2(aX.y, AX);
              if (dX.f.RotationYawPitchRollToRef(nX, oX, 0, dX.m.Quaternion[0]), (this.billboardMode & XX.BILLBOARDMODE_ALL) !== XX.BILLBOARDMODE_ALL) {
                const RX = dX.m.tG[1];
                dX.m.Quaternion[0].toEulerAnglesToRef(RX), (this.billboardMode & XX.BILLBOARDMODE_X) !== XX.BILLBOARDMODE_X && (RX.x = 0), (this.billboardMode & XX.BILLBOARDMODE_Y) !== XX.BILLBOARDMODE_Y && (RX.y = 0), (this.billboardMode & XX.BILLBOARDMODE_Z) !== XX.BILLBOARDMODE_Z && (RX.z = 0), dX.b.RotationYawPitchRollToRef(RX.y, RX.x, RX.z, dX.m.Matrix[0])
              } else dX.b.FromQuaternionToRef(dX.m.Quaternion[0], dX.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(dX.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(dX.m.tG[0])
            } else {
              const RX = dX.m.tG[0];
              this._worldMatrix.getTranslationToRef(RX), dX.m.Matrix[1].YV(CX.getViewMatrix());
              const fX = this.Bx().useRightHandedSystem;
              if (fX && dX.m.Matrix[1].multiplyToRef(XX._TmpRHRestore, dX.m.Matrix[1]), dX.m.Matrix[1].setTranslationFromFloats(0, 0, 0), dX.m.Matrix[1].invertToRef(dX.m.Matrix[0]), (this.billboardMode & XX.BILLBOARDMODE_ALL) !== XX.BILLBOARDMODE_ALL) {
                dX.m.Matrix[0].decompose(void 0, dX.m.Quaternion[0], void 0);
                const RX = dX.m.tG[1];
                dX.m.Quaternion[0].toEulerAnglesToRef(RX), (this.billboardMode & XX.BILLBOARDMODE_X) !== XX.BILLBOARDMODE_X && (RX.x = 0), (this.billboardMode & XX.BILLBOARDMODE_Y) !== XX.BILLBOARDMODE_Y && (RX.y = 0), (this.billboardMode & XX.BILLBOARDMODE_Z) !== XX.BILLBOARDMODE_Z && (RX.z = 0), fX && (RX.y += Math.PI), dX.b.RotationYawPitchRollToRef(RX.y, RX.x, RX.z, dX.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(dX.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(dX.m.tG[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : nX && nX._nonUniformScaling ? this._updateNonUniformScalingState(nX._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.LXX(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = dX.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), XX) {
            const XX = this.getChildren();
            for (let RX = 0; RX < XX.length; ++RX) {
              const CX = XX[RX];
              if (CX) {
                CX.computeWorldMatrix();
                const XX = dX.m.Matrix[0];
                CX._localMatrix.multiplyToRef(this._localMatrix, XX);
                const RX = dX.m.Quaternion[0];
                XX.decompose(CX.qd, RX, CX.position), CX.rotationQuaternion ? CX.rotationQuaternion.YV(RX) : RX.toEulerAnglesToRef(CX.rotation)
              }
            }
          }
          this.qd.LXX(1, 1, 1), this.position.LXX(0, 0, 0), this.rotation.LXX(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = dX.f.Identity()), this._worldMatrix = dX.b.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(XX) {
          return this.onAfterWorldMatrixUpdateObservable.add(XX), this
        }
        unregisterAfterWorldMatrixUpdate(XX) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(XX), this
        }
        getPositionInCameraSpace() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return XX || (XX = this.Bx().activeCamera), dX.r.TransformCoordinates(this.getAbsolutePosition(), XX.getViewMatrix())
        }
        getDistanceToCamera() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return XX || (XX = this.Bx().activeCamera), this.getAbsolutePosition().subtract(XX.globalPosition).length()
        }
        clone(RX, CX, fX) {
          const aX = LX.d.Clone((() => new XX(RX, this.Bx())), this);
          if (aX.name = RX, aX.id = RX, CX && (aX.parent = CX), !fX) {
            const XX = this.getDescendants(!0);
            for (let CX = 0; CX < XX.length; CX++) {
              const fX = XX[CX];
              fX.clone && fX.clone(RX + "." + fX.name, aX)
            }
          }
          return aX
        }
        serialize(XX) {
          const RX = LX.d.Serialize(this, XX);
          return RX.type = this.getClassName(), RX.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(RX), RX.localMatrix = this.getPivotMatrix().CaX(), RX.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (RX.Py = !0), LX.d.AppendSerializedAnimations(this, RX), RX.Je = this.serializeAnimationRanges(), RX
        }
        getChildTransformNodes(RX, CX) {
          const fX = [];
          return this._getDescendants(fX, RX, (RX => (!CX || CX(RX)) && RX instanceof XX)), fX
        }
        dispose(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.Bx().stopAnimation(this), this.Bx().removeTransformNode(this), this._parentContainer) {
            const XX = this._parentContainer.transformNodes.indexOf(this);
            XX > -1 && this._parentContainer.transformNodes.splice(XX, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), XX) {
            const XX = this.getChildTransformNodes(!0);
            for (const RX of XX) RX.parent = null, RX.computeWorldMatrix(!0)
          }
          super.dispose(XX, RX)
        }
        normalizeToUnitCube() {
          let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0,
            fX = null,
            aX = null;
          RX && (this.rotationQuaternion ? (aX = this.rotationQuaternion.clone(), this.rotationQuaternion.LXX(0, 0, 0, 1)) : this.rotation && (fX = this.rotation.clone(), this.rotation.LXX(0, 0, 0)));
          const nX = this.getHierarchyBoundingVectors(XX, CX),
            AX = nX.max.subtract(nX.min),
            oX = Math.max(AX.x, AX.y, AX.z);
          if (0 === oX) return this;
          const iX = 1 / oX;
          return this.qd.scaleInPlace(iX), RX && (this.rotationQuaternion && aX ? this.rotationQuaternion.YV(aX) : this.rotation && fX && this.rotation.YV(fX)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(eX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, iX.G)("position")], CX = [(0, iX.G)("rotation")], fX = [(0, iX.z)("rotationQuaternion")], aX = [(0, iX.G)("qd")], nX = [(0, iX.H)("billboardMode")], AX = [(0, iX.H)()], PX = [(0, iX.H)("infiniteDistance")], GX = [(0, iX.H)()], NX = [(0, iX.H)()], (0, oX.j)(null, null, RX, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: XX => "_position" in XX,
            get: XX => XX._position,
            set: (XX, RX) => {
              XX._position = RX
            }
          },
          metadata: LX
        }, bX, QX), (0, oX.j)(null, null, CX, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: XX => "_rotation" in XX,
            get: XX => XX._rotation,
            set: (XX, RX) => {
              XX._rotation = RX
            }
          },
          metadata: LX
        }, TX, uX), (0, oX.j)(null, null, fX, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: XX => "_rotationQuaternion" in XX,
            get: XX => XX._rotationQuaternion,
            set: (XX, RX) => {
              XX._rotationQuaternion = RX
            }
          },
          metadata: LX
        }, jX, SX), (0, oX.j)(null, null, aX, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: XX => "_scaling" in XX,
            get: XX => XX._scaling,
            set: (XX, RX) => {
              XX._scaling = RX
            }
          },
          metadata: LX
        }, zX, WX), (0, oX.j)(null, null, nX, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "_billboardMode" in XX,
            get: XX => XX._billboardMode,
            set: (XX, RX) => {
              XX._billboardMode = RX
            }
          },
          metadata: LX
        }, ZX, JX), (0, oX.j)(null, null, AX, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: XX => "scalingDeterminant" in XX,
            get: XX => XX.scalingDeterminant,
            set: (XX, RX) => {
              XX.scalingDeterminant = RX
            }
          },
          metadata: LX
        }, pX, BX), (0, oX.j)(null, null, PX, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: XX => "_infiniteDistance" in XX,
            get: XX => XX._infiniteDistance,
            set: (XX, RX) => {
              XX._infiniteDistance = RX
            }
          },
          metadata: LX
        }, VX, MX), (0, oX.j)(null, null, GX, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: XX => "ignoreNonUniformScaling" in XX,
            get: XX => XX.ignoreNonUniformScaling,
            set: (XX, RX) => {
              XX.ignoreNonUniformScaling = RX
            }
          },
          metadata: LX
        }, UX, FX), (0, oX.j)(null, null, NX, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: XX => "reIntegrateRotationIntoRotationQuaternion" in XX,
            get: XX => XX.reIntegrateRotationIntoRotationQuaternion,
            set: (XX, RX) => {
              XX.reIntegrateRotationIntoRotationQuaternion = RX
            }
          },
          metadata: LX
        }, xX, yX), LX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LX
        })
      })(), XX.BILLBOARDMODE_NONE = 0, XX.BILLBOARDMODE_X = 1, XX.BILLBOARDMODE_Y = 2, XX.BILLBOARDMODE_Z = 4, XX.BILLBOARDMODE_ALL = 7, XX.BILLBOARDMODE_USE_POSITION = 128, XX.BillboardUseParentOrientation = !1, XX._TmpRotation = dX.f.Zero(), XX._TmpScaling = dX.r.Zero(), XX._TmpTranslation = dX.r.Zero(), XX._TmpRHRestore = dX.b.Scaling(1, 1, -1), XX._LookAtVectorCache = new dX.r(0, 0, 0), XX._RotationAxisCache = new dX.f, XX
    })();

    function eX(XX, RX, CX) {
      const fX = LX.d.Parse((() => new NX(XX.name, RX)), XX, RX, CX);
      if (XX.localMatrix ? fX.setPreTransformMatrix(dX.b.FromArray(XX.localMatrix)) : XX.pivotMatrix && fX.setPivotMatrix(dX.b.FromArray(XX.pivotMatrix)), fX.OW(XX.isEnabled), fX._waitingParsedUniqueId = XX.uniqueId, void 0 !== XX.parentId && (fX._waitingParentId = XX.parentId), void 0 !== XX.parentInstanceIndex && (fX._waitingParentInstanceIndex = XX.parentInstanceIndex), XX.Py && (fX._waitingFreezeWorldMatrix = XX.Py), XX.animations) {
        for (let RX = 0; RX < XX.animations.length; RX++) {
          const CX = XX.animations[RX],
            aX = (0, PX.e)("BABYLON.Animation");
          aX && fX.animations.push(aX.Parse(CX))
        }
        hX.e.ParseAnimationRanges(fX, XX, RX)
      }
      return XX.autoAnimate && RX.beginAnimation(fX, XX.autoAnimateFrom, XX.autoAnimateTo, XX.autoAnimateLoop, XX.autoAnimateSpeed || 1), fX
    }
    let bX = !1;

    function QX() {
      bX || (bX = !0, NX.Parse = eX)
    }(fX = NX.prototype).Iq ?? (fX.Iq = (0, GX.g)("TransformNode", "Iq")), (aX = NX.prototype).applyImpulse ?? (aX.applyImpulse = (0, GX.g)("TransformNode", "applyImpulse")), (nX = NX.prototype).applyAngularImpulse ?? (nX.applyAngularImpulse = (0, GX.g)("TransformNode", "applyAngularImpulse")), (AX = NX.prototype).applyTorque ?? (AX.applyTorque = (0, GX.g)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(NX.prototype, "physicsBody") || Object.defineProperty(NX.prototype, "physicsBody", (0, GX.d)("TransformNode", "physicsBody"))
  },
  42389: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      try {
        const fX = XX.next();
        fX.done ? RX(fX) : fX.value ? fX.value.then((() => {
          fX.value = void 0, RX(fX)
        }), CX) : RX(fX)
      } catch (fX) {
        CX(fX)
      }
    }

    function aX() {
      let XX, RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (CX, aX, nX) => {
        const AX = performance.now();
        void 0 === XX || AX - XX > RX ? (XX = AX, setTimeout((() => {
          fX(CX, aX, nX)
        }), 0)) : fX(CX, aX, nX)
      }
    }

    function nX(XX, RX, CX, fX, aX) {
      const nX = () => {
        let AX;
        const oX = XX => {
          XX.done ? CX(XX.value) : void 0 === AX ? AX = !0 : nX()
        };
        do {
          AX = void 0, aX && aX.aborted ? fX(new Error("Aborted")) : RX(XX, oX, fX), void 0 === AX && (AX = !1)
        } while (AX)
      };
      nX()
    }

    function AX(XX, RX) {
      let CX;
      return nX(XX, fX, (XX => CX = XX), (XX => {
        throw XX
      }), RX), CX
    }
    async function oX(XX, RX, CX) {
      return await new Promise(((fX, aX) => {
        nX(XX, RX, fX, aX, CX)
      }))
    }

    function iX(XX, RX) {
      return function() {
        return AX(XX(...arguments), RX)
      }
    }
    CX.d(RX, {
      b: () => aX,
      d: () => iX,
      f: () => oX,
      i: () => AX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);