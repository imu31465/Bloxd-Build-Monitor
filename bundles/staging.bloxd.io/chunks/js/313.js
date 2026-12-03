export const id = 313;
export const ids = [313];
export const modules = {
  43972: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      f: () => CU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43867),
      pU = FU(40427),
      nU = FU(40401),
      NU = FU(43979),
      dU = FU(42047),
      AU = FU(40440),
      oU = FU(43658),
      WU = FU(41436),
      KU = FU(41077),
      xU = FU(43733),
      LU = FU(43795);
    let eU = (() => {
      var UU;
      let uU, FU, AU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU = NU.b,
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        XU = [],
        RU = [],
        fU = [],
        lU = [],
        OU = [],
        TU = [],
        HU = [],
        mU = [],
        wU = [],
        YU = [],
        VU = [],
        DU = [],
        Uu = [],
        uu = [],
        Fu = [],
        tu = [],
        au = [];
      return UU = class extends SU {
        get position() {
          return this._position
        }
        set position(UU) {
          this._position = UU
        }
        set upVector(UU) {
          this._upVector = UU
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let uU, FU;
          if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (FU = 2 * this.minZ * Math.tan(this.fov / 2), uU = this.uL().getAspectRatio(this) * FU) : (uU = 2 * this.minZ * Math.tan(this.fov / 2), FU = uU / this.uL().getAspectRatio(this));
          else {
            const UU = this.uL().getRenderWidth() / 2,
              tU = this.uL().getRenderHeight() / 2;
            uU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), FU = (this.orthoTop ?? tU) - (this.orthoBottom ?? -tU)
          }
          return uU * FU
        }
        set orthoLeft(UU) {
          this._orthoLeft = UU;
          for (const uU of this._rigCameras) uU.orthoLeft = UU
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(UU) {
          this._orthoRight = UU;
          for (const uU of this._rigCameras) uU.orthoRight = UU
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(UU) {
          this._orthoBottom = UU;
          for (const uU of this._rigCameras) uU.orthoBottom = UU
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(UU) {
          this._orthoTop = UU;
          for (const uU of this._rigCameras) uU.orthoTop = UU
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(uU / (2 * UU))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(UU) {
          this._baseInertia = UU
        }
        set mode(UU) {
          this._mode = UU;
          for (const uU of this._rigCameras) uU.mode = UU
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(uU, FU, aU) {
          let NU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, xU.b)(), super(uU, aU, !1), this.inputs = (0, tU.l)(this, ZU), this._position = (0, tU.l)(this, jU, nU.p.Zero()), this._upVector = ((0, tU.l)(this, QU), (0, tU.l)(this, rU, nU.p.Up())), this.oblique = ((0, tU.l)(this, IU), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, tU.l)(this, kU, .8), this.projectionPlaneTilt = ((0, tU.l)(this, BU), (0, tU.l)(this, MU, 0)), this.minZ = ((0, tU.l)(this, XU), (0, tU.l)(this, RU, 1)), this.maxZ = ((0, tU.l)(this, fU), (0, tU.l)(this, lU, 1e4)), this._baseInertia = ((0, tU.l)(this, OU), .9), this._mode = UU.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new WU.e(0, 0, 1, 1), this.layerMask = (0, tU.l)(this, TU, 268435455), this.fovMode = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, UU.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, tU.l)(this, wU), (0, tU.l)(this, YU, UU.RIG_MODE_NONE)), this.interaxialDistance = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, void 0)), this.isStereoscopicSideBySide = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, void 0)), this.ignoreCameraMaxZ = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, !1)), this.customRenderTargets = ((0, tU.l)(this, au), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new pU.c, this.onProjectionMatrixChangedObservable = new pU.c, this.onAfterCheckInputsObservable = new pU.c, this.onRestoreStateObservable = new pU.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new nU.e, this._postProcesses = new Array, this._activeMeshes = new gU.g(256), this._globalPosition = nU.p.Zero(), this._computedViewMatrix = nU.e.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = nU.e.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = nU.h.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.vY().defaultCameraLayerMask, this.vY().addCamera(this), NU && !this.vY().activeCamera && (this.vY().activeCamera = this), this.position = FU, this.renderPassId = this.vY().uL().createRenderPassId(`Camera ${uU}`)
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
          return "Cb"
        }
        toString(UU) {
          let uU = "Name: " + this.name;
          if (uU += ", type: " + this.getClassName(), this.animations)
            for (let FU = 0; FU < this.animations.length; FU++) uU += ", animation[0]: " + this.animations[FU].toString(UU);
          return uU
        }
        applyVerticalCorrection() {
          const UU = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -UU.x : UU.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(UU) {
          return -1 !== this._activeMeshes.indexOf(UU)
        }
        isReady() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (UU)
            for (const uU of this._postProcesses)
              if (uU && !uU.isReady()) return !1;
          return super.isReady(UU)
        }
        _initCache() {
          super._initCache(), this._cache.position = new nU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new nU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(UU) {
          UU || super._updateCache(), this._cache.position.XM(this.position), this._cache.upVector.XM(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const uU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let FU = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === uU;
          if (!FU) return !1;
          const tU = this.uL();
          return this.mode === UU.PERSPECTIVE_CAMERA ? FU = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === tU.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (FU = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === tU.getRenderWidth() && this._cache.renderHeight === tU.getRenderHeight(), this.oblique && (FU = FU && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), FU
        }
        attachControl(UU, uU) {}
        detachControl(UU) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== UU.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let UU = 0; UU < this._postProcesses.length; UU++)
            if (null !== this._postProcesses[UU]) return this._postProcesses[UU];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const UU = this._getFirstPostProcess();
          UU && UU.markTextureDirty();
          for (let uU = 0, FU = this._rigCameras.length; uU < FU; uU++) {
            const UU = this._rigCameras[uU],
              FU = UU._rigPostProcess;
            if (FU) {
              "pass" === FU.getEffectName() && (UU.isIntermediate = 0 === this._postProcesses.length), UU._postProcesses = this._postProcesses.slice(0).concat(FU), FU.markTextureDirty()
            } else UU._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !UU.isReusable() && this._postProcesses.indexOf(UU) > -1 ? (dU.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == uU || uU < 0 ? this._postProcesses.push(UU) : null === this._postProcesses[uU] ? this._postProcesses[uU] = UU : this._postProcesses.splice(uU, 0, UU), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.SaU(), this._postProcesses.indexOf(UU))
        }
        detachPostProcess(UU) {
          const uU = this._postProcesses.indexOf(UU); - 1 !== uU && (this._postProcesses[uU] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.SaU(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return nU.e.Identity()
        }
        getViewMatrix(UU) {
          return !UU && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.vY().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(UU) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(uU) {
          if (this._doNotComputeProjectionMatrix || !uU && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const FU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = FU, this._refreshFrustumPlanes = !0;
          const tU = this.uL(),
            aU = this.vY(),
            gU = tU.NpU;
          if (this.mode === UU.PERSPECTIVE_CAMERA) {
            let uU;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = tU.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), uU = aU.useRightHandedSystem ? nU.e.PerspectiveFovRHToRef : nU.e.PerspectiveFovLHToRef, uU(this.fov, tU.getAspectRatio(this), gU ? FU : this.minZ, gU ? this.minZ : FU, this._projectionMatrix, this.fovMode === UU.FOVMODE_VERTICAL_FIXED, tU.isNDCHalfZRange, this.projectionPlaneTilt, gU)
          } else {
            const UU = tU.getRenderWidth() / 2,
              uU = tU.getRenderHeight() / 2;
            aU.useRightHandedSystem ? this.oblique ? nU.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -uU, this.orthoTop ?? uU, gU ? FU : this.minZ, gU ? this.minZ : FU, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tU.isNDCHalfZRange) : nU.e.OrthoOffCenterRHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -uU, this.orthoTop ?? uU, gU ? FU : this.minZ, gU ? this.minZ : FU, this._projectionMatrix, tU.isNDCHalfZRange) : this.oblique ? nU.e.ObliqueOffCenterLHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -uU, this.orthoTop ?? uU, gU ? FU : this.minZ, gU ? this.minZ : FU, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tU.isNDCHalfZRange) : nU.e.OrthoOffCenterLHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -uU, this.orthoTop ?? uU, gU ? FU : this.minZ, gU ? this.minZ : FU, this._projectionMatrix, tU.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = tU.getRenderWidth(), this._cache.renderHeight = tU.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(UU) {
          return (this.radius || (this.target ? nU.p.Distance(this.position, this.target) : this.position.length())) + UU
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? KU.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = KU.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), uU && this.rigCameras.length > 0) {
            let uU = !1;
            for (const FU of this.rigCameras) FU._updateFrustumPlanes(), uU = uU || UU.isInFrustum(FU._frustumPlanes);
            return uU
          }
          return UU.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(UU) {
          return this._updateFrustumPlanes(), UU.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, oU.i)("Ray")
        }
        getForwardRayToRef(UU) {
          throw (0, oU.i)("Ray")
        }
        dispose(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.vY().stopAnimation(this), this.vY().removeCamera(this); this._rigCameras.length > 0;) {
            const UU = this._rigCameras.pop();
            UU && UU.dispose()
          }
          if (this._parentContainer) {
            const UU = this._parentContainer.cameras.indexOf(this);
            UU > -1 && this._parentContainer.cameras.splice(UU, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== UU.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let UU = this._postProcesses.length;
            for (; --UU >= 0;) {
              const uU = this._postProcesses[UU];
              uU && uU.dispose(this)
            }
          }
          let tU = this.customRenderTargets.length;
          for (; --tU >= 0;) this.customRenderTargets[tU].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.vY().uL().releaseRenderPassId(this.renderPassId), super.dispose(uU, FU)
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
        setCameraRigMode(uU, FU) {
          if (this.cameraRigMode !== uU) {
            for (; this._rigCameras.length > 0;) {
              const UU = this._rigCameras.pop();
              UU && UU.dispose()
            }
            if (this.cameraRigMode = uU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = FU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RIG_MODE_NONE) {
              const UU = this.createRigCamera(this.name + "_L", 0);
              UU && (UU._isLeftCamera = !0);
              const uU = this.createRigCamera(this.name + "_R", 1);
              uU && (uU._isRightCamera = !0), UU && uU && (this._rigCameras.push(UU), this._rigCameras.push(uU))
            }
            this._setRigMode(FU), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(UU) {}
        _getVRProjectionMatrix() {
          return nU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.uL().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(UU, uU) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[UU] = uU, "interaxialDistance" === UU && (this._cameraRigParams.stereoHalfAngle = uU / .0637 * (Math.PI / 180))
        }
        createRigCamera(UU, uU) {
          return null
        }
        _updateRigCameras() {
          for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.XM(this.upVector);
          this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const UU = LU.b.Serialize(this);
          return UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), this.parent && this.parent._serializeAsParent(UU), this.inputs && this.inputs.serialize(UU), LU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.isEnabled = this.isEnabled(), UU
        }
        clone(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tU = LU.b.Clone(UU.GetConstructorFromName(this.getClassName(), uU, this.vY(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return tU.name = uU, tU.parent = FU, this.onClonedObservable.notifyObservers(tU), tU
        }
        YUU(UU) {
          const uU = nU.p.Zero();
          return this.getDirectionToRef(UU, uU), uU
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(UU, uU) {
          nU.p.TransformNormalToRef(UU, this.getWorldMatrix(), uU)
        }
        static GetConstructorFromName(uU, FU, tU) {
          let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            gU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const pU = NU.b.Construct(uU, FU, tU, {
            interaxial_distance: aU,
            isStereoscopicSideBySide: gU
          });
          return pU || (() => UU._CreateDefaultParsedCamera(FU, tU))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let UU = this.vY().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (UU *= -1), UU
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(SU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, aU.I)("position")], FU = [(0, aU.I)("upVector")], AU = [(0, aU.K)()], eU = [(0, aU.K)()], bU = [(0, aU.K)()], qU = [(0, aU.K)()], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.K)()], PU = [(0, aU.K)()], hU = [(0, aU.K)()], EU = [(0, aU.K)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], JU = [(0, aU.K)()], (0, tU.j)(UU, null, AU, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "orthoLeft" in UU,
            get: UU => UU.orthoLeft
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(UU, null, eU, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "orthoRight" in UU,
            get: UU => UU.orthoRight
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(UU, null, bU, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: UU => "orthoBottom" in UU,
            get: UU => UU.orthoBottom
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(UU, null, qU, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: UU => "orthoTop" in UU,
            get: UU => UU.orthoTop
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(UU, null, GU, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: UU => "inertia" in UU,
            get: UU => UU.inertia
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(UU, null, PU, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: UU => "mode" in UU,
            get: UU => UU.mode
          },
          metadata: gU
        }, null, ZU), (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: UU => "_position" in UU,
            get: UU => UU._position,
            set: (UU, uU) => {
              UU._position = uU
            }
          },
          metadata: gU
        }, jU, QU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: UU => "_upVector" in UU,
            get: UU => UU._upVector,
            set: (UU, uU) => {
              UU._upVector = uU
            }
          },
          metadata: gU
        }, rU, IU), (0, tU.j)(null, null, CU, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: UU => "fov" in UU,
            get: UU => UU.fov,
            set: (UU, uU) => {
              UU.fov = uU
            }
          },
          metadata: gU
        }, kU, BU), (0, tU.j)(null, null, vU, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: UU => "projectionPlaneTilt" in UU,
            get: UU => UU.projectionPlaneTilt,
            set: (UU, uU) => {
              UU.projectionPlaneTilt = uU
            }
          },
          metadata: gU
        }, MU, XU), (0, tU.j)(null, null, iU, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "minZ" in UU,
            get: UU => UU.minZ,
            set: (UU, uU) => {
              UU.minZ = uU
            }
          },
          metadata: gU
        }, RU, fU), (0, tU.j)(null, null, sU, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "maxZ" in UU,
            get: UU => UU.maxZ,
            set: (UU, uU) => {
              UU.maxZ = uU
            }
          },
          metadata: gU
        }, lU, OU), (0, tU.j)(null, null, hU, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: UU => "layerMask" in UU,
            get: UU => UU.layerMask,
            set: (UU, uU) => {
              UU.layerMask = uU
            }
          },
          metadata: gU
        }, TU, HU), (0, tU.j)(null, null, EU, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "fovMode" in UU,
            get: UU => UU.fovMode,
            set: (UU, uU) => {
              UU.fovMode = uU
            }
          },
          metadata: gU
        }, mU, wU), (0, tU.j)(null, null, yU, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "cameraRigMode" in UU,
            get: UU => UU.cameraRigMode,
            set: (UU, uU) => {
              UU.cameraRigMode = uU
            }
          },
          metadata: gU
        }, YU, VU), (0, tU.j)(null, null, cU, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: UU => "interaxialDistance" in UU,
            get: UU => UU.interaxialDistance,
            set: (UU, uU) => {
              UU.interaxialDistance = uU
            }
          },
          metadata: gU
        }, DU, Uu), (0, tU.j)(null, null, zU, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: UU => "isStereoscopicSideBySide" in UU,
            get: UU => UU.isStereoscopicSideBySide,
            set: (UU, uU) => {
              UU.isStereoscopicSideBySide = uU
            }
          },
          metadata: gU
        }, uu, Fu), (0, tU.j)(null, null, JU, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "ignoreCameraMaxZ" in UU,
            get: UU => UU.ignoreCameraMaxZ,
            set: (UU, uU) => {
              UU.ignoreCameraMaxZ = uU
            }
          },
          metadata: gU
        }, tu, au), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU._CreateDefaultParsedCamera = (UU, uU) => {
        throw (0, oU.i)("UniversalCamera")
      }, UU.PERSPECTIVE_CAMERA = 0, UU.ORTHOGRAPHIC_CAMERA = 1, UU.FOVMODE_VERTICAL_FIXED = 0, UU.FOVMODE_HORIZONTAL_FIXED = 1, UU.RIG_MODE_NONE = 0, UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, UU.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, UU.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, UU.RIG_MODE_VR = 20, UU.RIG_MODE_CUSTOM = 22, UU.ForceAttachControlToAlwaysPreventDefault = !1, UU
    })();

    function bU(UU, uU) {
      const FU = UU.type,
        tU = eU.GetConstructorFromName(FU, UU.name, uU, UU.interaxial_distance, UU.isStereoscopicSideBySide),
        aU = LU.b.Parse(tU, UU, uU);
      if (void 0 !== UU.parentId && (aU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (aU._waitingParentInstanceIndex = UU.parentInstanceIndex), aU.inputs && (aU.inputs.parse(UU), aU._setupInputs()), UU.upVector && (aU.upVector = nU.p.FromArray(UU.upVector)), aU.setPosition && (aU.position.lFU(0, 0, 0), aU.setPosition(nU.p.FromArray(UU.position))), UU.target && aU.setTarget && aU.setTarget(nU.p.FromArray(UU.target)), UU.cameraRigMode) {
        const uU = UU.interaxial_distance ? {
          interaxialDistance: UU.interaxial_distance
        } : {};
        aU.setCameraRigMode(UU.cameraRigMode, uU)
      }
      if (UU.animations) {
        for (let uU = 0; uU < UU.animations.length; uU++) {
          const FU = UU.animations[uU],
            tU = (0, AU.c)("BABYLON.Animation");
          tU && aU.animations.push(tU.Parse(FU))
        }
        NU.b.ParseAnimationRanges(aU, UU, uU)
      }
      return UU.autoAnimate && uU.beginAnimation(aU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), void 0 !== UU.isEnabled && aU.QG(UU.isEnabled), aU
    }
    let qU = !1;

    function CU() {
      qU || (qU = !0, eU.Parse = bU)
    }
  },
  43994: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU) {
        this._cameraPosition = uU, this._behavior = FU, this.activeInput = !1, this.speed = 1, this.CUU = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new tU.p, this.rotationAccumulatedPixels = new tU.p, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = tU.p.Zero(), this.rotationDeltaCurrentFrame = tU.p.Zero(), this._zoomVelocity = 0, this._panVelocity = new tU.p, this.referenceFrameRate = 60, this._rotationVelocity = new tU.p, this._prevFrameTimeMs = 0, this._scene = UU
      }
      computeCurrentFrameDeltas() {
        const UU = this._scene.uL().getDeltaTime(),
          uU = this._getEffectiveDeltaMs(UU);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.xFU(0), this.rotationDeltaCurrentFrame.xFU(0), this.zoomDeltaCurrentFrame = 0, void(UU > 0 && (this._prevFrameTimeMs = UU));
        this.panDeltaCurrentFrame.xFU(0), this.rotationDeltaCurrentFrame.xFU(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.lFU(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * uU, this.panDeltaCurrentFrame), this._rotationVelocity.lFU(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.lFU(this._rotationVelocity.x * this.speed * this.rotationXSpeed * uU, this._rotationVelocity.y * this.speed * this.rotationYSpeed * uU, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.CUU * this._zoomSpeedMultiplier) * uU, UU > 0 && (this._prevFrameTimeMs = UU), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.xFU(0), this.rotationAccumulatedPixels.xFU(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.xFU(0), this.rotationAccumulatedPixels.xFU(0)
      }
      resetPanVelocity() {
        this._panVelocity.xFU(0), this.panAccumulatedPixels.xFU(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(UU) {
        const uU = this._scene.uL().getDeltaTime(),
          FU = this._getEffectiveDeltaMs(uU),
          tU = 1e3 / this.referenceFrameRate;
        return Math.pow(UU, FU / tU)
      }
      getFrameIndependentInputScale(UU) {
        const uU = 1 - UU;
        if (uU <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(UU)) / uU
      }
      _getEffectiveDeltaMs(UU) {
        return UU > 0 ? UU : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(UU, uU, FU) {
        let tU = UU;
        const aU = this._scene.uL().getDeltaTime(),
          gU = this._getEffectiveDeltaMs(aU);
        if (0 === gU) return tU;
        const pU = this.getFrameIndependentDecay(FU);
        if (tU *= pU, 0 !== uU || this.activeInput) {
          const UU = 1 - FU;
          tU += uU / gU * (UU > 0 ? (1 - pU) / UU : 1)
        } else Math.abs(tU) < 1e-6 && (tU = 0);
        return tU
      }
    }
  },
  44001: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor(UU, uU) {
        this.inputMap = [], this.handlers = UU, this._createDefaultEntries = uU, this.resetInputMap()
      }
      resolveInteraction(UU, uU) {
        for (const FU of this.inputMap)
          if (FU.source === UU && this._entryMatches(FU, uU)) return FU;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(UU, uU, FU) {
        const tU = this.inputMap;
        for (let aU = 0; aU < tU.length; aU++) {
          const gU = tU[aU];
          if (gU.source === UU && gU.interaction === uU && this._entryConditionsMatch(gU, FU)) return gU
        }
      }
      getEntries(UU, uU, FU) {
        const tU = [],
          aU = this.inputMap;
        for (let gU = 0; gU < aU.length; gU++) {
          const pU = aU[gU];
          pU.source === UU && pU.interaction === uU && this._entryConditionsMatch(pU, FU) && tU.push(pU)
        }
        return tU
      }
      addEntry(UU) {
        const uU = this._entrySpecificity(UU);
        let FU = this.inputMap.length;
        for (let tU = 0; tU < this.inputMap.length; tU++)
          if (this._entrySpecificity(this.inputMap[tU]) < uU) {
            FU = tU;
            break
          } this.inputMap.splice(FU, 0, UU)
      }
      setInteraction(UU, uU, FU) {
        const tU = this.resolveInteraction(UU, uU);
        return tU && this._entryCoversAllConditionsOf(tU, uU) ? (tU.interaction = FU, !0) : (this.addEntry({
          source: UU,
          ...uU ?? {},
          interaction: FU
        }), !0)
      }
      _entryCoversAllConditionsOf(UU, uU) {
        if (!uU) return !0;
        const FU = UU;
        for (const tU of Object.keys(uU)) {
          const UU = uU[tU];
          if (void 0 !== UU)
            if ("modifiers" === tU) {
              const uU = FU.modifiers ?? {};
              for (const FU of Object.keys(UU))
                if (void 0 !== UU[FU] && void 0 === uU[FU]) return !1
            } else if (void 0 === FU[tU]) return !1
        }
        return !0
      }
      setInteractions(UU, uU, FU) {
        let tU = 0;
        const aU = this.inputMap;
        for (let gU = 0; gU < aU.length; gU++) {
          const pU = aU[gU];
          pU.source === UU && this._entryMatches(pU, uU) && (pU.interaction = FU, tU++)
        }
        return tU
      }
      _entryMatches(UU, uU) {
        switch (UU.source) {
          case "pointer":
            return (void 0 === UU.button || UU.button === uU?.button) && this._matchModifiers(UU.modifiers, uU?.modifiers);
          case "wheel":
            return this._matchModifiers(UU.modifiers, uU?.modifiers);
          case "touch":
            return void 0 === UU.touchCount || UU.touchCount === uU?.touchCount;
          case "keyboard":
            return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(uU?.key ?? -1) : UU.key === uU?.key)) && this._matchModifiers(UU.modifiers, uU?.modifiers)
        }
      }
      _entryConditionsMatch(UU, uU) {
        if (!uU) return !0;
        switch (UU.source) {
          case "pointer":
            return (!("button" in uU) || UU.button === uU.button) && (!("modifiers" in uU) || this._entryModifiersMatch(UU.modifiers, uU.modifiers));
          case "wheel":
            return !("modifiers" in uU) || this._entryModifiersMatch(UU.modifiers, uU.modifiers);
          case "touch":
            return !("touchCount" in uU) || UU.touchCount === uU.touchCount;
          case "keyboard":
            if ("key" in uU) {
              if (void 0 === UU.key) return void 0 === uU.key;
              if (void 0 === uU.key || (Array.isArray(UU.key) ? -1 === UU.key.indexOf(uU.key) : UU.key !== uU.key)) return !1
            }
            return !("modifiers" in uU) || this._entryModifiersMatch(UU.modifiers, uU.modifiers)
        }
      }
      _entrySpecificity(UU) {
        let uU = 0;
        return "button" in UU && void 0 !== UU.button && uU++, "key" in UU && void 0 !== UU.key && uU++, "touchCount" in UU && void 0 !== UU.touchCount && uU++, "modifiers" in UU && UU.modifiers && uU++, uU
      }
      _matchModifiers(UU, uU) {
        return !UU || (void 0 === UU.ctrl || UU.ctrl === (uU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (uU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (uU?.alt ?? !1)))
      }
      _entryModifiersMatch(UU, uU) {
        if (!uU) return !UU;
        return void 0 !== uU.ctrl || void 0 !== uU.shift || void 0 !== uU.alt ? (void 0 === uU.ctrl || UU?.ctrl === uU.ctrl) && ((void 0 === uU.shift || UU?.shift === uU.shift) && (void 0 === uU.alt || UU?.alt === uU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && void 0 === UU.alt
      }
    }
  },
  43968: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => bU,
      e: () => LU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43972),
      pU = FU(40401),
      nU = FU(40409),
      NU = FU(43986),
      dU = FU(43979),
      AU = FU(43994),
      oU = FU(44001);
    class WU extends AU.e {
      constructor(UU, uU, FU) {
        super(UU, uU, FU), this.input = new oU.b({
          translate: (UU, uU, FU) => {
            this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += uU, this.panAccumulatedPixels.z += FU
          },
          rotate: (UU, uU) => {
            this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += uU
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
    const KU = pU.e.Zero(),
      xU = pU.h.Identity();
    let LU = (() => {
        var UU;
        let uU, FU, dU, AU, oU = gU.d,
          LU = [],
          eU = [],
          bU = [],
          qU = [],
          CU = [],
          vU = [],
          iU = [],
          sU = [];
        return UU = class extends oU {
          get inertia() {
            return this._targetInertia
          }
          set inertia(UU) {
            this._targetInertia = UU, this.movement && (this.movement.panInertia = UU, this.movement.rotationInertia = UU)
          }
          constructor(UU, uU, FU) {
            super(UU, uU, FU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new pU.p(0, 0, 0), this.cameraRotation = new pU.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, tU.l)(this, LU, !1), this.rotation = ((0, tU.l)(this, eU), (0, tU.l)(this, bU, void 0)), this.rotationQuaternion = (0, tU.l)(this, qU), this.speed = (0, tU.l)(this, CU, 2), this.noRotationConstraint = ((0, tU.l)(this, vU), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = nU.d, this._rotationEpsilon = nU.d, this.lockedTarget = (0, tU.l)(this, iU, null), this._currentTarget = ((0, tU.l)(this, sU), pU.p.Zero()), this._initialFocalDistance = 1, this._viewMatrix = pU.e.Zero(), this._cameraTransformMatrix = pU.e.Zero(), this._cameraRotationMatrix = pU.e.Zero(), this._transformedReferencePoint = pU.p.Zero(), this._deferredPositionUpdate = new pU.p, this._deferredRotationQuaternionUpdate = new pU.h, this._deferredRotationUpdate = new pU.p, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = pU.p.Forward(this.vY().useRightHandedSystem), this.rotation = new pU.p(0, this.vY().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new WU(this.vY(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(UU) {
            this.getWorldMatrix();
            const uU = pU.m.tL[0],
              FU = pU.m.tL[1];
            return FU.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(FU, uU), uU.scaleInPlace(UU), this.globalPosition.add(uU)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const UU = this.lockedTarget;
              UU.computeWorldMatrix().getTranslationToRef(UU.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.lFU(0, 0, 0), this.cameraRotation.lFU(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new pU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new pU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new pU.h(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(UU) {
            UU || super._updateCache();
            const uU = this._getLockedTargetPosition();
            uU ? this._cache.lockedTarget ? this._cache.lockedTarget.XM(uU) : this._cache.lockedTarget = uU.clone() : this._cache.lockedTarget = null, this._cache.rotation.XM(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.XM(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const UU = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(UU) : !UU) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const UU = this.uL();
            return this.speed * Math.sqrt(UU.getDeltaTime() / (100 * UU.getFps()))
          }
          setTarget(UU) {
            this.upVector.normalize(), this._initialFocalDistance = UU.subtract(this.position).length(), this.position.z === UU.z && (this.position.z += nU.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.vY().useRightHandedSystem ? pU.e.LookAtRHToRef(this.position, UU, pU.p.UpReadOnly, KU) : pU.e.LookAtLHToRef(this.position, UU, pU.p.UpReadOnly, KU), KU.invert();
            const uU = this.rotationQuaternion || xU;
            pU.h.FromRotationMatrixToRef(KU, uU), uU.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(UU) {
            this.setTarget(UU)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(pU.m.Matrix[0]), pU.p.TransformNormalToRef(this.cameraDirection, pU.m.Matrix[0], pU.m.tL[0]), this._deferredPositionUpdate.addInPlace(pU.m.tL[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.XM(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.XM(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const UU = this.movement,
              uU = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            UU.panAccumulatedPixels.addInPlace(this.cameraDirection), UU.rotationAccumulatedPixels.x += this.cameraRotation.x, UU.rotationAccumulatedPixels.y += this.cameraRotation.y, UU.computeCurrentFrameDeltas(), this.cameraDirection.XM(UU.panDeltaCurrentFrame), this.cameraRotation.set(UU.rotationDeltaCurrentFrame.x, UU.rotationDeltaCurrentFrame.y);
            const FU = this.speed * this._panningEpsilon;
            !uU && Math.abs(this.cameraDirection.x) < FU && Math.abs(this.cameraDirection.y) < FU && Math.abs(this.cameraDirection.z) < FU && (this.cameraDirection.xFU(0), UU.resetPanVelocity());
            const tU = this.invertRotation ? -this.inverseRotationSpeed : 1,
              aU = this._decideIfNeedsToMove(),
              gU = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.XM(this.rotation), this._deferredPositionUpdate.XM(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.XM(this.rotationQuaternion), aU && this._updatePosition(), gU) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * tU, this._deferredRotationUpdate.y += this.cameraRotation.y * tU, !this.noRotationConstraint) {
                const UU = 1.570796;
                this._deferredRotationUpdate.x > UU && (this._deferredRotationUpdate.x = UU), this._deferredRotationUpdate.x < -UU && (this._deferredRotationUpdate.x = -UU)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.XM(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (pU.h.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.XM(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.xFU(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : pU.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return pU.p.TransformNormalToRef(pU.p.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), pU.p.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? NU.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (pU.h.FromEulerVectorToRef(this.rotation, xU), NU.c.Y.rotateByQuaternionToRef(xU, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(UU, uU, FU) {
            if (this.vY().useRightHandedSystem ? pU.e.LookAtRHToRef(UU, uU, FU, this._viewMatrix) : pU.e.LookAtLHToRef(UU, uU, FU, this._viewMatrix), this.parent) {
              const UU = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(UU, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(uU, FU) {
            if (this.cameraRigMode !== gU.d.RIG_MODE_NONE) {
              const FU = new UU(uU, this.position.clone(), this.vY());
              return FU.isRigCamera = !0, FU.rigParent = this, this.cameraRigMode === gU.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new pU.h), FU._cameraRigParams = {}, FU.rotationQuaternion = new pU.h), FU.mode = this.mode, FU.orthoLeft = this.orthoLeft, FU.orthoRight = this.orthoRight, FU.orthoTop = this.orthoTop, FU.orthoBottom = this.orthoBottom, FU
            }
            return null
          }
          _updateRigCameras() {
            const UU = this._rigCameras[0],
              uU = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case gU.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case gU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case gU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case gU.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case gU.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const FU = this.cameraRigMode === gU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  tU = this.cameraRigMode === gU.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * FU, UU), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * tU, uU);
                break
              }
              case gU.d.RIG_MODE_VR:
                UU.rotationQuaternion && uU.rotationQuaternion && this.rotationQuaternion ? (UU.rotationQuaternion.XM(this.rotationQuaternion), uU.rotationQuaternion.XM(this.rotationQuaternion)) : (UU.rotation.XM(this.rotation), uU.rotation.XM(this.rotation)), UU.position.XM(this.position), uU.position.XM(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(uU, FU) {
            this.getTarget().subtractToRef(this.position, UU._TargetFocalPoint), UU._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const tU = UU._TargetFocalPoint.addInPlace(this.position);
            pU.e.TranslationToRef(-tU.x, -tU.y, -tU.z, UU._TargetTransformMatrix), UU._TargetTransformMatrix.multiplyToRef(pU.e.RotationAxis(FU.upVector, uU), UU._RigCamTransformMatrix), pU.e.TranslationToRef(tU.x, tU.y, tU.z, UU._TargetTransformMatrix), UU._RigCamTransformMatrix.multiplyToRef(UU._TargetTransformMatrix, UU._RigCamTransformMatrix), pU.p.TransformCoordinatesToRef(this.position, UU._RigCamTransformMatrix, FU.position), FU.setTarget(tU)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(oU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.I)()], dU = [(0, aU.K)()], AU = [(0, aU.x)("lockedTargetId")], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: UU => "updateUpVectorFromRotation" in UU,
              get: UU => UU.updateUpVectorFromRotation,
              set: (UU, uU) => {
                UU.updateUpVectorFromRotation = uU
              }
            },
            metadata: gU
          }, LU, eU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: UU => "rotation" in UU,
              get: UU => UU.rotation,
              set: (UU, uU) => {
                UU.rotation = uU
              }
            },
            metadata: gU
          }, bU, qU), (0, tU.j)(null, null, dU, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: UU => "speed" in UU,
              get: UU => UU.speed,
              set: (UU, uU) => {
                UU.speed = uU
              }
            },
            metadata: gU
          }, CU, vU), (0, tU.j)(null, null, AU, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: UU => "lockedTarget" in UU,
              get: UU => UU.lockedTarget,
              set: (UU, uU) => {
                UU.lockedTarget = uU
              }
            },
            metadata: gU
          }, iU, sU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU._RigCamTransformMatrix = new pU.e, UU._TargetTransformMatrix = new pU.e, UU._TargetFocalPoint = new pU.p, UU
      })(),
      eU = !1;

    function bU() {
      eU || (eU = !0, dU.b.AddNodeConstructor("TargetCamera", ((UU, uU) => () => new LU(UU, pU.p.Zero(), uU))))
    }
  },
  43730: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(43673);
    let aU = !1;

    function gU() {
      aU || (aU = !0, tU.b.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, tU.b.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, tU.b.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, tU.b.prototype.getAspectRatio = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = UU.viewport;
        return this.getRenderWidth(uU) * FU.width / (this.getRenderHeight(uU) * FU.height)
      }, tU.b.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, tU.b.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43805: (UU, uU, FU) => {
    var tU = FU(43673),
      aU = FU(43811);
    let gU = !1;
    gU || (gU = !0, (0, aU.t)(), tU.b.prototype._loadFileAsync = async function(UU, uU, FU) {
      return await new Promise(((tU, aU) => {
        this._loadFile(UU, (UU => {
          tU(UU)
        }), void 0, uU, FU, ((UU, uU) => {
          aU(uU)
        }))
      }))
    })
  },
  43799: (UU, uU, FU) => {
    (0, FU(43733).b)()
  },
  43733: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(43673);
    let aU = !1;

    function gU() {
      aU || (aU = !0, tU.b.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, tU.b.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, tU.b.prototype.createRenderPassId = function(UU) {
        const uU = ++tU.b._RenderPassIdCounter;
        return this._renderPassNames[uU] = UU ?? "NONAME", uU
      }, tU.b.prototype.releaseRenderPassId = function(UU) {
        this._renderPassNames[UU] = void 0;
        for (let uU = 0; uU < this.scenes.length; ++uU) {
          const FU = this.scenes[uU];
          for (let uU = 0; uU < FU.meshes.length; ++uU) {
            const tU = FU.meshes[uU];
            if (tU._releaseRenderPassId(UU), tU.LJ)
              for (let uU = 0; uU < tU.LJ.length; ++uU) {
                tU.LJ[uU]._removeDrawWrapper(UU)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(UU)
      })
    }
  },
  43836: (UU, uU, FU) => {
    var tU = FU(43843),
      aU = FU(43673);
    let gU = !1;
    gU || (gU = !0, aU.b.GetCompatibleTextureLoader = tU.d)
  },
  43739: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(43626);
    let aU = !1;

    function gU() {
      aU || (aU = !0, tU.ThinEngine.prototype.setAlphaMode = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[FU] === UU) {
          if (!uU) {
            const uU = 0 === UU;
            this.depthCullingState.depthMask !== uU && (this.depthCullingState.depthMask = uU)
          }
          return
        }
        const tU = 0 === UU;
        this._alphaState.setAlphaBlend(!tU, FU), this._alphaState.setAlphaMode(UU, FU), uU || (this.depthCullingState.depthMask = tU), this._alphaMode[FU] = UU
      })
    }
  },
  43746: (UU, uU, FU) => {
    var tU = FU(43616),
      aU = FU(42047),
      gU = FU(43626),
      pU = FU(43750),
      nU = FU(43714);
    class NU extends pU.b {
      setDepthStencilTexture(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(UU, uU), !UU) return;
        const FU = this._engine,
          tU = this._context,
          aU = UU._hardwareTexture;
        if (aU && UU._autoMSAAManagement && this._MSAAFramebuffer) {
          const uU = FU._currentFramebuffer;
          FU._bindUnboundFramebuffer(this._MSAAFramebuffer), tU.framebufferRenderbuffer(tU.FRAMEBUFFER, (0, nU.d)(UU.format) ? tU.DEPTH_STENCIL_ATTACHMENT : tU.DEPTH_ATTACHMENT, tU.RENDERBUFFER, aU.getMSAARenderBuffer()), FU._bindUnboundFramebuffer(uU)
        }
      }
      constructor(UU, uU, FU, tU, aU) {
        super(UU, uU, FU, tU), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = aU
      }
      _cloneRenderTargetWrapper() {
        let UU;
        return this._colorTextureArray && this._depthStencilTextureArray ? (UU = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), UU.texture.isReady = !0) : UU = super._cloneRenderTargetWrapper(), UU
      }
      _swapRenderTargetWrapper(UU) {
        super._swapRenderTargetWrapper(UU), UU._framebuffer = this._framebuffer, UU._depthStencilBuffer = this._depthStencilBuffer, UU._MSAAFramebuffer = this._MSAAFramebuffer, UU._colorTextureArray = this._colorTextureArray, UU._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const UU = this._engine,
            uU = UU._currentFramebuffer,
            FU = this._context;
          UU._bindUnboundFramebuffer(this._framebuffer), FU.framebufferRenderbuffer(FU.FRAMEBUFFER, FU.DEPTH_STENCIL_ATTACHMENT, FU.RENDERBUFFER, null), FU.framebufferRenderbuffer(FU.FRAMEBUFFER, FU.DEPTH_ATTACHMENT, FU.RENDERBUFFER, null), FU.framebufferRenderbuffer(FU.FRAMEBUFFER, FU.STENCIL_ATTACHMENT, FU.RENDERBUFFER, null), UU._bindUnboundFramebuffer(uU), FU.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(UU, uU, FU, tU, aU, gU)
      }
      shareDepth(UU) {
        super.shareDepth(UU);
        const uU = this._context,
          FU = this._depthStencilBuffer,
          tU = UU._MSAAFramebuffer || UU._framebuffer,
          aU = this._engine;
        UU._depthStencilBuffer && UU._depthStencilBuffer !== FU && uU.deleteRenderbuffer(UU._depthStencilBuffer), UU._depthStencilBuffer = FU;
        const gU = UU._generateStencilBuffer ? uU.DEPTH_STENCIL_ATTACHMENT : uU.DEPTH_ATTACHMENT;
        aU._bindUnboundFramebuffer(tU), uU.framebufferRenderbuffer(uU.FRAMEBUFFER, gU, uU.RENDERBUFFER, FU), aU._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aU = UU._hardwareTexture;
        if (!aU) return;
        const gU = this._framebuffer,
          pU = this._engine,
          nU = pU._currentFramebuffer;
        let NU;
        if (pU._bindUnboundFramebuffer(gU), pU.zL > 1) {
          const gU = this._context;
          NU = gU["COLOR_ATTACHMENT" + uU], UU.is2DArray || UU.is3D ? (FU = FU ?? this.layerIndices?.[uU] ?? 0, gU.framebufferTextureLayer(gU.FRAMEBUFFER, NU, aU.underlyingResource, tU, FU)) : UU.isCube ? (FU = FU ?? this.faceIndices?.[uU] ?? 0, gU.framebufferTexture2D(gU.FRAMEBUFFER, NU, gU.TEXTURE_CUBE_MAP_POSITIVE_X + FU, aU.underlyingResource, tU)) : gU.framebufferTexture2D(gU.FRAMEBUFFER, NU, gU.TEXTURE_2D, aU.underlyingResource, tU)
        } else {
          const UU = this._context;
          NU = UU["COLOR_ATTACHMENT" + uU + "_WEBGL"];
          const gU = void 0 !== FU ? UU.TEXTURE_CUBE_MAP_POSITIVE_X + FU : UU.TEXTURE_2D;
          UU.framebufferTexture2D(UU.FRAMEBUFFER, NU, gU, aU.underlyingResource, tU)
        }
        if (UU._autoMSAAManagement && this._MSAAFramebuffer) {
          const UU = this._context;
          pU._bindUnboundFramebuffer(this._MSAAFramebuffer), UU.framebufferRenderbuffer(UU.FRAMEBUFFER, NU, UU.RENDERBUFFER, aU.getMSAARenderBuffer())
        }
        pU._bindUnboundFramebuffer(nU)
      }
      setTexture(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(UU, uU, FU), this._bindTextureRenderTarget(UU, uU)
      }
      setLayerAndFaceIndices(UU, uU) {
        if (super.setLayerAndFaceIndices(UU, uU), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const FU = this._attachments?.length ?? this.textures.length;
        for (let tU = 0; tU < FU; tU++) {
          const UU = this.textures[tU];
          UU && (UU.is2DArray || UU.is3D ? this._bindTextureRenderTarget(UU, tU, this.layerIndices[tU]) : UU.isCube ? this._bindTextureRenderTarget(UU, tU, this.faceIndices[tU]) : this._bindTextureRenderTarget(UU, tU))
        }
      }
      setLayerAndFaceIndex() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(UU, uU, FU), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const tU = this.textures[UU];
        tU.is2DArray || tU.is3D ? this._bindTextureRenderTarget(this.textures[UU], UU, this.layerIndices[UU]) : tU.isCube && this._bindTextureRenderTarget(this.textures[UU], UU, this.faceIndices[UU])
      }
      resolveMSAATextures() {
        const UU = this._engine,
          uU = UU._currentFramebuffer;
        UU._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), UU._bindUnboundFramebuffer(uU)
      }
      dispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const uU = this._context;
        UU || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (uU.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (uU.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (uU.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(UU)
      }
    }
    let dU = !1;
    dU || (dU = !0, gU.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(UU, uU, FU) {
      const tU = new NU(UU, uU, FU, this, this._gl);
      return this._renderTargetWrapperCache.push(tU), tU
    }, gU.ThinEngine.prototype.createRenderTargetTexture = function(UU, uU) {
      const FU = this._createHardwareRenderTargetWrapper(!1, !1, UU);
      let tU, aU, gU = !0,
        pU = !1,
        nU = !1,
        NU = 1;
      void 0 !== uU && "object" === typeof uU && (gU = uU.generateDepthBuffer ?? !0, pU = !!uU.generateStencilBuffer, nU = !!uU.noColorAttachment, tU = uU.colorAttachment, NU = uU.samples ?? 1, aU = uU.label);
      const dU = tU || (nU ? null : this._createInternalTexture(UU, uU, !0, 5)),
        AU = UU.width || UU,
        oU = UU.height || UU,
        WU = this._currentFramebuffer,
        KU = this._gl,
        xU = KU.createFramebuffer();
      if (this._bindUnboundFramebuffer(xU), FU._depthStencilBuffer = this._setupFramebufferDepthAttachments(pU, gU, AU, oU), !dU || dU.is2DArray || dU.is3D || KU.framebufferTexture2D(KU.FRAMEBUFFER, KU.COLOR_ATTACHMENT0, KU.TEXTURE_2D, dU._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(WU), FU.label = aU ?? "RenderTargetWrapper", FU._framebuffer = xU, FU._generateDepthBuffer = gU, FU._generateStencilBuffer = pU, FU.setTextures(dU), tU) {
        if (FU._samples = tU.samples, tU.samples > 1) {
          const UU = tU._hardwareTexture.getMSAARenderBuffer(0);
          FU._MSAAFramebuffer = KU.createFramebuffer(), this._bindUnboundFramebuffer(FU._MSAAFramebuffer), KU.framebufferRenderbuffer(KU.FRAMEBUFFER, KU.COLOR_ATTACHMENT0, KU.RENDERBUFFER, UU), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(FU, NU);
      return FU
    }, gU.ThinEngine.prototype._createDepthStencilTexture = function(UU, uU, FU) {
      const gU = this._gl,
        pU = UU.layers || 0,
        NU = UU.depth || 0;
      let dU = gU.TEXTURE_2D;
      0 !== pU ? dU = gU.TEXTURE_2D_ARRAY : 0 !== NU && (dU = gU.TEXTURE_3D);
      const AU = new tU.b(this, 12);
      if (AU.label = uU.label, !this._caps.depthTextureExtension) return aU.c.Error("Depth texture is not supported by your browser or hardware."), AU;
      const oU = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...uU
      };
      if (this._bindTextureDirectly(dU, AU, !0), this._setupDepthStencilTexture(AU, UU, 0 !== oU.comparisonFunction && oU.bilinearFiltering, oU.comparisonFunction, oU.samples), void 0 !== oU.depthTextureFormat) {
        if (15 !== oU.depthTextureFormat && 16 !== oU.depthTextureFormat && 17 !== oU.depthTextureFormat && 13 !== oU.depthTextureFormat && 14 !== oU.depthTextureFormat && 18 !== oU.depthTextureFormat) return aU.c.Error(`Depth texture ${oU.depthTextureFormat} format is not supported.`), AU;
        AU.format = oU.depthTextureFormat
      } else AU.format = oU.generateStencil ? 13 : 16;
      const WU = (0, nU.d)(AU.format),
        KU = this._getWebGLTextureTypeFromDepthTextureFormat(AU.format),
        xU = WU ? gU.DEPTH_STENCIL : gU.DEPTH_COMPONENT,
        LU = this._getInternalFormatFromDepthTextureFormat(AU.format, !0, WU);
      return AU.is2DArray ? gU.texImage3D(dU, 0, LU, AU.width, AU.height, pU, 0, xU, KU, null) : AU.is3D ? gU.texImage3D(dU, 0, LU, AU.width, AU.height, NU, 0, xU, KU, null) : gU.texImage2D(dU, 0, LU, AU.width, AU.height, 0, xU, KU, null), this._bindTextureDirectly(dU, null), this._internalTexturesCache.push(AU), FU._depthStencilBuffer && (gU.deleteRenderbuffer(FU._depthStencilBuffer), FU._depthStencilBuffer = null), this._bindUnboundFramebuffer(FU._MSAAFramebuffer ?? FU._framebuffer), FU._generateStencilBuffer = WU, FU._depthStencilTextureWithStencil = WU, FU._depthStencilBuffer = this._setupFramebufferDepthAttachments(FU._generateStencilBuffer, FU._generateDepthBuffer, FU.width, FU.height, FU.samples, AU.format), this._bindUnboundFramebuffer(null), AU
    }, gU.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(UU, uU) {
      if (this.zL < 2 || !UU) return 1;
      if (UU.samples === uU) return uU;
      const FU = this._gl;
      uU = Math.min(uU, this.getCaps().maxMSAASamples), UU._depthStencilBuffer && (FU.deleteRenderbuffer(UU._depthStencilBuffer), UU._depthStencilBuffer = null), UU._MSAAFramebuffer && (FU.deleteFramebuffer(UU._MSAAFramebuffer), UU._MSAAFramebuffer = null);
      const tU = UU.texture?._hardwareTexture;
      if (tU?.releaseMSAARenderBuffers(), UU.texture && uU > 1 && "function" === typeof FU.renderbufferStorageMultisample) {
        const aU = FU.createFramebuffer();
        if (!aU) throw new Error("Unable to create multi sampled framebuffer");
        UU._MSAAFramebuffer = aU, this._bindUnboundFramebuffer(UU._MSAAFramebuffer);
        const gU = this._createRenderBuffer(UU.texture.width, UU.texture.height, uU, -1, this._getRGBABufferInternalSizedFormat(UU.texture.type, UU.texture.format, UU.texture._useSRGBBuffer), FU.COLOR_ATTACHMENT0, !1);
        if (!gU) throw new Error("Unable to create multi sampled framebuffer");
        tU?.addMSAARenderBuffer(gU)
      }
      this._bindUnboundFramebuffer(UU._MSAAFramebuffer ?? UU._framebuffer), UU.texture && (UU.texture.samples = uU), UU._samples = uU;
      const aU = UU._depthStencilTexture ? UU._depthStencilTexture.format : void 0;
      return UU._depthStencilBuffer = this._setupFramebufferDepthAttachments(UU._generateStencilBuffer, UU._generateDepthBuffer, UU.width, UU.height, uU, aU), this._bindUnboundFramebuffer(null), uU
    }, gU.ThinEngine.prototype._setupDepthStencilTexture = function(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const gU = uU.width ?? uU,
        pU = uU.height ?? uU,
        nU = uU.layers || 0,
        NU = uU.depth || 0;
      UU.baseWidth = gU, UU.baseHeight = pU, UU.width = gU, UU.height = pU, UU.is2DArray = nU > 0, UU.depth = nU || NU, UU.isReady = !0, UU.samples = aU, UU.generateMipMaps = !1, UU.samplingMode = FU ? 2 : 1, UU.type = 0, UU._comparisonFunction = tU;
      const dU = this._gl,
        AU = this._getTextureTarget(UU),
        oU = this._getSamplingParameters(UU.samplingMode, !1);
      dU.texParameteri(AU, dU.TEXTURE_MAG_FILTER, oU.mag), dU.texParameteri(AU, dU.TEXTURE_MIN_FILTER, oU.min), dU.texParameteri(AU, dU.TEXTURE_WRAP_S, dU.CLAMP_TO_EDGE), dU.texParameteri(AU, dU.TEXTURE_WRAP_T, dU.CLAMP_TO_EDGE), this.zL > 1 && (0 === tU ? (dU.texParameteri(AU, dU.TEXTURE_COMPARE_FUNC, 515), dU.texParameteri(AU, dU.TEXTURE_COMPARE_MODE, dU.NONE)) : (dU.texParameteri(AU, dU.TEXTURE_COMPARE_FUNC, tU), dU.texParameteri(AU, dU.TEXTURE_COMPARE_MODE, dU.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43605: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU.b
    });
    var tU = FU(43614);
    (0, FU(43739).e)();
    var aU = FU(43626);
    let gU = !1;
    ! function() {
      if (gU) return;
      gU = !0;
      const UU = new WeakMap,
        uU = new WeakMap,
        FU = new WeakMap,
        tU = new WeakMap;
      aU.ThinEngine.prototype.getAlphaToCoverage = function() {
        return UU.get(this) ?? !1
      }, aU.ThinEngine.prototype.setAlphaToCoverage = function(FU) {
        (UU.get(this) !== FU || this._gl && uU.get(this) !== this._gl) && (UU.set(this, FU), this._gl && (FU ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), uU.set(this, this._gl)))
      }, Object.defineProperty(aU.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (tU.get(this) !== this._gl && (FU.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), tU.set(this, this._gl)), FU.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var pU = FU(43616),
      nU = FU(42047),
      NU = FU(43705);
    let dU = !1;
    ! function() {
      function UU(UU, uU, FU, tU) {
        let aU, gU = 1;
        1 === tU ? aU = new Float32Array(uU * FU * 4) : 2 === tU ? (aU = new Uint16Array(uU * FU * 4), gU = 15360) : aU = 7 === tU ? new Uint32Array(uU * FU * 4) : new Uint8Array(uU * FU * 4);
        for (let pU = 0; pU < uU; pU++)
          for (let tU = 0; tU < FU; tU++) {
            const FU = 3 * (tU * uU + pU),
              nU = 4 * (tU * uU + pU);
            aU[nU + 0] = UU[FU + 0], aU[nU + 1] = UU[FU + 1], aU[nU + 2] = UU[FU + 2], aU[nU + 3] = gU
          }
        return aU
      }

      function uU(UU) {
        return function(uU, FU, tU, aU, gU, nU, NU, dU) {
          let AU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            oU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const WU = UU ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            KU = UU ? 10 : 11,
            xU = new pU.b(this, KU);
          xU.baseWidth = FU, xU.baseHeight = tU, xU.baseDepth = aU, xU.width = FU, xU.height = tU, xU.depth = aU, xU.format = gU, xU.type = oU, xU.generateMipMaps = nU, xU.samplingMode = dU, UU ? xU.is3D = !0 : xU.is2DArray = !0, this._doNotHandleContextLost || (xU._bufferView = uU), UU ? this.updateRawTexture3D(xU, uU, gU, NU, AU, oU) : this.updateRawTexture2DArray(xU, uU, gU, NU, AU, oU), this._bindTextureDirectly(WU, xU, !0);
          const LU = this._getSamplingParameters(dU, nU);
          return this._gl.texParameteri(WU, this._gl.TEXTURE_MAG_FILTER, LU.mag), this._gl.texParameteri(WU, this._gl.TEXTURE_MIN_FILTER, LU.min), nU && this._gl.generateMipmap(WU), this._bindTextureDirectly(WU, null), this._internalTexturesCache.push(xU), xU
        }
      }

      function FU(UU) {
        return function(uU, FU, tU, aU) {
          let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const nU = UU ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            NU = this._getWebGLTextureType(pU),
            dU = this._getInternalFormat(tU),
            AU = this._getRGBABufferInternalSizedFormat(pU, tU);
          this._bindTextureDirectly(nU, uU, !0), this._unpackFlipY(void 0 === aU || !!aU), this._doNotHandleContextLost || (uU._bufferView = FU, uU.format = tU, uU.invertY = aU, uU._compression = gU), uU.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), gU && FU ? this._gl.compressedTexImage3D(nU, 0, this.getCaps().s3tc[gU], uU.width, uU.height, uU.depth, 0, FU) : this._gl.texImage3D(nU, 0, AU, uU.width, uU.height, uU.depth, 0, dU, NU, FU), uU.generateMipMaps && this._gl.generateMipmap(nU), this._bindTextureDirectly(nU, null), uU.isReady = !0
        }
      }
      dU || (dU = !0, aU.ThinEngine.prototype.updateRawTexture = function(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!UU) return;
        const nU = this._getRGBABufferInternalSizedFormat(gU, FU, pU),
          NU = this._getInternalFormat(FU),
          dU = this._getWebGLTextureType(gU);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, UU, !0), this._unpackFlipY(void 0 === tU || !!tU), this._doNotHandleContextLost || (UU._bufferView = uU, UU.format = FU, UU.type = gU, UU.invertY = tU, UU._compression = aU), UU.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), aU && uU ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[aU], UU.width, UU.height, 0, uU) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, nU, UU.width, UU.height, 0, NU, dU, uU), UU.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), UU.isReady = !0
      }, aU.ThinEngine.prototype.createRawTexture = function(UU, uU, FU, tU, aU, gU, nU) {
        let NU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          dU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          AU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const oU = new pU.b(this, 3);
        oU.baseWidth = uU, oU.baseHeight = FU, oU.width = uU, oU.height = FU, oU.format = tU, oU.generateMipMaps = aU, oU.samplingMode = nU, oU.invertY = gU, oU._compression = NU, oU.type = dU, oU._useSRGBBuffer = this._getUseSRGBBuffer(AU, !aU), this._doNotHandleContextLost || (oU._bufferView = UU), this.updateRawTexture(oU, UU, tU, gU, NU, dU, oU._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, oU, !0);
        const WU = this._getSamplingParameters(nU, aU);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, WU.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, WU.min), aU && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(oU), oU
      }, aU.ThinEngine.prototype.createRawCubeTexture = function(UU, uU, FU, tU, aU, gU, dU) {
        let AU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const oU = this._gl,
          WU = new pU.b(this, 8);
        WU.isCube = !0, WU.format = FU, WU.type = tU, this._doNotHandleContextLost || (WU._bufferViewArray = UU);
        const KU = this._getWebGLTextureType(tU);
        let xU = this._getInternalFormat(FU);
        xU === oU.RGB && (xU = oU.RGBA), KU !== oU.FLOAT || this._caps.textureFloatLinearFiltering ? KU !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? KU !== oU.FLOAT || this._caps.textureFloatRender ? KU !== oU.HALF_FLOAT || this._caps.colorBufferFloat || (aU = !1, nU.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (aU = !1, nU.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (aU = !1, dU = 1, nU.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (aU = !1, dU = 1, nU.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const LU = uU,
          eU = LU;
        WU.width = LU, WU.height = eU, WU.invertY = gU, WU._compression = AU;
        if (!this.needPOTTextures || (0, NU.g)(WU.width) && (0, NU.g)(WU.height) || (aU = !1), UU) this.updateRawCubeTexture(WU, UU, FU, tU, gU, AU);
        else {
          const UU = this._getRGBABufferInternalSizedFormat(tU),
            uU = 0;
          this._bindTextureDirectly(oU.TEXTURE_CUBE_MAP, WU, !0);
          for (let FU = 0; FU < 6; FU++) AU ? oU.compressedTexImage2D(oU.TEXTURE_CUBE_MAP_POSITIVE_X + FU, uU, this.getCaps().s3tc[AU], WU.width, WU.height, 0, void 0) : oU.texImage2D(oU.TEXTURE_CUBE_MAP_POSITIVE_X + FU, uU, UU, WU.width, WU.height, 0, xU, KU, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, WU, !0), UU && aU && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const bU = this._getSamplingParameters(dU, aU);
        return oU.texParameteri(oU.TEXTURE_CUBE_MAP, oU.TEXTURE_MAG_FILTER, bU.mag), oU.texParameteri(oU.TEXTURE_CUBE_MAP, oU.TEXTURE_MIN_FILTER, bU.min), oU.texParameteri(oU.TEXTURE_CUBE_MAP, oU.TEXTURE_WRAP_S, oU.CLAMP_TO_EDGE), oU.texParameteri(oU.TEXTURE_CUBE_MAP, oU.TEXTURE_WRAP_T, oU.CLAMP_TO_EDGE), this._bindTextureDirectly(oU.TEXTURE_CUBE_MAP, null), WU.generateMipMaps = aU, WU.samplingMode = dU, WU.isReady = !0, WU
      }, aU.ThinEngine.prototype.updateRawCubeTexture = function(uU, FU, tU, aU, gU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        uU._bufferViewArray = FU, uU.format = tU, uU.type = aU, uU.invertY = gU, uU._compression = pU;
        const dU = this._gl,
          AU = this._getWebGLTextureType(aU);
        let oU = this._getInternalFormat(tU);
        const WU = this._getRGBABufferInternalSizedFormat(aU);
        let KU = !1;
        oU === dU.RGB && (oU = dU.RGBA, KU = !0), this._bindTextureDirectly(dU.TEXTURE_CUBE_MAP, uU, !0), this._unpackFlipY(void 0 === gU || !!gU), uU.width % 4 !== 0 && dU.pixelStorei(dU.UNPACK_ALIGNMENT, 1);
        for (let NU = 0; NU < 6; NU++) {
          let tU = FU[NU];
          pU ? dU.compressedTexImage2D(dU.TEXTURE_CUBE_MAP_POSITIVE_X + NU, nU, this.getCaps().s3tc[pU], uU.width, uU.height, 0, tU) : (KU && (tU = UU(tU, uU.width, uU.height, aU)), dU.texImage2D(dU.TEXTURE_CUBE_MAP_POSITIVE_X + NU, nU, WU, uU.width, uU.height, 0, oU, AU, tU))
        }(!this.needPOTTextures || (0, NU.g)(uU.width) && (0, NU.g)(uU.height)) && uU.generateMipMaps && 0 === nU && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), uU.isReady = !0
      }, aU.ThinEngine.prototype.createRawCubeTextureFromUrl = function(uU, FU, tU, aU, gU, pU, nU, NU) {
        let dU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          AU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          oU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          WU = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const KU = this._gl,
          xU = this.createRawCubeTexture(null, tU, aU, gU, !pU, WU, oU, null);
        FU?.addPendingData(xU), xU.url = uU, xU.isReady = !1, this._internalTexturesCache.push(xU);
        const LU = (UU, uU) => {
            FU?.removePendingData(xU), AU && AU(UU ? UU.status + " " + UU.statusText : "Failed to parse texture data", uU)
          },
          eU = async uU => {
            if (!xU._hardwareTexture) return;
            const tU = nU(uU);
            if (!tU) return;
            const pU = tU instanceof Promise ? await tU : tU,
              AU = xU.width;
            if (NU) {
              const uU = this._getWebGLTextureType(gU);
              let FU = this._getInternalFormat(aU);
              const tU = this._getRGBABufferInternalSizedFormat(gU);
              let nU = !1;
              FU === KU.RGB && (FU = KU.RGBA, nU = !0), this._bindTextureDirectly(KU.TEXTURE_CUBE_MAP, xU, !0), this._unpackFlipY(!1);
              const dU = NU(pU);
              for (let aU = 0; aU < dU.length; aU++) {
                const pU = AU >> aU;
                for (let NU = 0; NU < 6; NU++) {
                  let AU = dU[aU][NU];
                  nU && (AU = UU(AU, pU, pU, gU)), KU.texImage2D(NU, aU, tU, pU, pU, 0, FU, uU, AU)
                }
              }
              this._bindTextureDirectly(KU.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(xU, pU, aU, gU, WU);
            xU.isReady = !0, FU?.removePendingData(xU), xU.onLoadedObservable.notifyObservers(xU), xU.onLoadedObservable.clear(), dU && dU()
          };
        return this._loadFile(uU, (UU => {
          eU(UU).catch((UU => {
            LU(void 0, UU)
          }))
        }), void 0, FU?.offlineProvider, !0, LU), xU
      }, aU.ThinEngine.prototype.createRawTexture2DArray = uU(!1), aU.ThinEngine.prototype.createRawTexture3D = uU(!0), aU.ThinEngine.prototype.updateRawTexture2DArray = FU(!1), aU.ThinEngine.prototype.updateRawTexture3D = FU(!0))
    }();
    var AU = FU(43654);
    let oU = !1;
    oU || (oU = !0, aU.ThinEngine.prototype._readTexturePixelsSync = function(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        dU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const oU = this._gl;
      if (!oU) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const UU = oU.createFramebuffer();
        if (!UU) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = UU
      }
      oU.bindFramebuffer(oU.FRAMEBUFFER, this._dummyFramebuffer), tU > -1 && (UU.is2DArray || UU.is3D) ? oU.framebufferTextureLayer(oU.FRAMEBUFFER, oU.COLOR_ATTACHMENT0, UU._hardwareTexture?.underlyingResource, aU, tU) : tU > -1 ? oU.framebufferTexture2D(oU.FRAMEBUFFER, oU.COLOR_ATTACHMENT0, oU.TEXTURE_CUBE_MAP_POSITIVE_X + tU, UU._hardwareTexture?.underlyingResource, aU) : oU.framebufferTexture2D(oU.FRAMEBUFFER, oU.COLOR_ATTACHMENT0, oU.TEXTURE_2D, UU._hardwareTexture?.underlyingResource, aU);
      let WU = void 0 !== UU.type ? this._getWebGLTextureType(UU.type) : oU.UNSIGNED_BYTE;
      return nU ? gU || (gU = (0, AU.n)(UU.type, 4 * uU * FU)) : WU === oU.UNSIGNED_BYTE ? (gU || (gU = new Uint8Array(4 * uU * FU)), WU = oU.UNSIGNED_BYTE) : (gU || (gU = new Float32Array(4 * uU * FU)), WU = oU.FLOAT), pU && this.flushFramebuffer(), oU.readPixels(NU, dU, uU, FU, oU.RGBA, WU, gU), oU.bindFramebuffer(oU.FRAMEBUFFER, this._currentFramebuffer), gU
    }, aU.ThinEngine.prototype._readTexturePixels = function(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        pU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        dU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU))
    }), (0, FU(43744).c)();
    let WU = !1;
    WU || (WU = !0, aU.ThinEngine.prototype._createDepthStencilCubeTexture = function(UU, uU) {
      const FU = new pU.b(this, 12);
      if (FU.isCube = !0, 1 === this.zL) return nU.c.Error("Depth cube texture is not supported by WebGL 1."), FU;
      const tU = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...uU
        },
        aU = this._gl;
      this._bindTextureDirectly(aU.TEXTURE_CUBE_MAP, FU, !0), this._setupDepthStencilTexture(FU, UU, tU.bilinearFiltering, tU.comparisonFunction);
      for (let gU = 0; gU < 6; gU++) tU.generateStencil ? aU.texImage2D(aU.TEXTURE_CUBE_MAP_POSITIVE_X + gU, 0, aU.DEPTH24_STENCIL8, UU, UU, 0, aU.DEPTH_STENCIL, aU.UNSIGNED_INT_24_8, null) : aU.texImage2D(aU.TEXTURE_CUBE_MAP_POSITIVE_X + gU, 0, aU.DEPTH_COMPONENT24, UU, UU, 0, aU.DEPTH_COMPONENT, aU.UNSIGNED_INT, null);
      return this._bindTextureDirectly(aU.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(FU), FU
    }, aU.ThinEngine.prototype._setCubeMapTextureParams = function(UU, uU, FU) {
      const tU = this._gl;
      tU.texParameteri(tU.TEXTURE_CUBE_MAP, tU.TEXTURE_MAG_FILTER, tU.LINEAR), tU.texParameteri(tU.TEXTURE_CUBE_MAP, tU.TEXTURE_MIN_FILTER, uU ? tU.LINEAR_MIPMAP_LINEAR : tU.LINEAR), tU.texParameteri(tU.TEXTURE_CUBE_MAP, tU.TEXTURE_WRAP_S, tU.CLAMP_TO_EDGE), tU.texParameteri(tU.TEXTURE_CUBE_MAP, tU.TEXTURE_WRAP_T, tU.CLAMP_TO_EDGE), UU.samplingMode = uU ? 3 : 2, uU && this.getCaps().textureMaxLevel && void 0 !== FU && FU > 0 && (tU.texParameteri(tU.TEXTURE_CUBE_MAP, tU.TEXTURE_MAX_LEVEL, FU), UU._maxLodLevel = FU), this._bindTextureDirectly(tU.TEXTURE_CUBE_MAP, null)
    }, aU.ThinEngine.prototype.createCubeTexture = function(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        pU = arguments.length > 6 ? arguments[6] : void 0,
        dU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        AU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        oU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        WU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        KU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        xU = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        LU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const eU = this._gl;
      return this.createCubeTextureBase(UU, uU, FU, !!tU, aU, gU, pU, dU, AU, oU, WU, KU, (UU => this._bindTextureDirectly(eU.TEXTURE_CUBE_MAP, UU, !0)), ((UU, uU) => {
        const FU = this.needPOTTextures ? (0, NU.c)(uU[0].width, this._caps.maxCubemapTextureSize) : uU[0].width,
          gU = FU,
          dU = [eU.TEXTURE_CUBE_MAP_POSITIVE_X, eU.TEXTURE_CUBE_MAP_POSITIVE_Y, eU.TEXTURE_CUBE_MAP_POSITIVE_Z, eU.TEXTURE_CUBE_MAP_NEGATIVE_X, eU.TEXTURE_CUBE_MAP_NEGATIVE_Y, eU.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(eU.TEXTURE_CUBE_MAP, UU, !0), this._unpackFlipY(!1);
        const AU = pU ? this._getInternalFormat(pU, UU._useSRGBBuffer) : UU._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : eU.RGBA;
        let oU = pU ? this._getInternalFormat(pU) : eU.RGBA;
        UU._useSRGBBuffer && 1 === this.zL && (oU = AU);
        for (let tU = 0; tU < dU.length; tU++)
          if (uU[tU].width !== FU || uU[tU].height !== gU) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void nU.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = FU, this._workingCanvas.height = gU, this._workingContext.drawImage(uU[tU], 0, 0, uU[tU].width, uU[tU].height, 0, 0, FU, gU), eU.texImage2D(dU[tU], 0, AU, oU, eU.UNSIGNED_BYTE, this._workingCanvas)
          } else eU.texImage2D(dU[tU], 0, AU, oU, eU.UNSIGNED_BYTE, uU[tU]);
        tU || eU.generateMipmap(eU.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(UU, !tU), UU.width = FU, UU.height = gU, UU.isReady = !0, pU && (UU.format = pU), UU.onLoadedObservable.notifyObservers(UU), UU.onLoadedObservable.clear(), aU && aU()
      }), !!xU, LU)
    }, aU.ThinEngine.prototype.generateMipMapsForCubemap = function(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (UU.generateMipMaps) {
        const FU = this._gl;
        this._bindTextureDirectly(FU.TEXTURE_CUBE_MAP, UU, !0), FU.generateMipmap(FU.TEXTURE_CUBE_MAP), uU && this._bindTextureDirectly(FU.TEXTURE_CUBE_MAP, null)
      }
    });
    FU(43746);
    let KU = !1;
    KU || (KU = !0, aU.ThinEngine.prototype.setDepthStencilTexture = function(UU, uU, FU, tU) {
      void 0 !== UU && (uU && (this._boundUniforms[UU] = uU), FU && FU.depthStencilTexture ? this._setTexture(UU, FU, !1, !0, tU) : this._setTexture(UU, null, void 0, void 0, tU))
    });
    let xU = !1;
    xU || (xU = !0, aU.ThinEngine.prototype.createRenderTargetCubeTexture = function(UU, uU) {
      const FU = this._createHardwareRenderTargetWrapper(!1, !0, UU),
        tU = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...uU
        };
      tU.generateStencilBuffer = tU.generateDepthBuffer && tU.generateStencilBuffer, (1 !== tU.type || this._caps.textureFloatLinearFiltering) && (2 !== tU.type || this._caps.textureHalfFloatLinearFiltering) || (tU.samplingMode = 1);
      const aU = this._gl,
        gU = new pU.b(this, 5);
      this._bindTextureDirectly(aU.TEXTURE_CUBE_MAP, gU, !0);
      const NU = this._getSamplingParameters(tU.samplingMode, tU.generateMipMaps);
      1 !== tU.type || this._caps.textureFloat || (tU.type = 0, nU.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), aU.texParameteri(aU.TEXTURE_CUBE_MAP, aU.TEXTURE_MAG_FILTER, NU.mag), aU.texParameteri(aU.TEXTURE_CUBE_MAP, aU.TEXTURE_MIN_FILTER, NU.min), aU.texParameteri(aU.TEXTURE_CUBE_MAP, aU.TEXTURE_WRAP_S, aU.CLAMP_TO_EDGE), aU.texParameteri(aU.TEXTURE_CUBE_MAP, aU.TEXTURE_WRAP_T, aU.CLAMP_TO_EDGE);
      for (let pU = 0; pU < 6; pU++) aU.texImage2D(aU.TEXTURE_CUBE_MAP_POSITIVE_X + pU, 0, this._getRGBABufferInternalSizedFormat(tU.type, tU.format), UU, UU, 0, this._getInternalFormat(tU.format), this._getWebGLTextureType(tU.type), null);
      const dU = aU.createFramebuffer();
      return this._bindUnboundFramebuffer(dU), FU._depthStencilBuffer = this._setupFramebufferDepthAttachments(tU.generateStencilBuffer, tU.generateDepthBuffer, UU, UU), tU.generateMipMaps && aU.generateMipmap(aU.TEXTURE_CUBE_MAP), this._bindTextureDirectly(aU.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), FU._framebuffer = dU, FU._generateDepthBuffer = tU.generateDepthBuffer, FU._generateStencilBuffer = tU.generateStencilBuffer, gU.width = UU, gU.height = UU, gU.isReady = !0, gU.isCube = !0, gU.samples = 1, gU.generateMipMaps = tU.generateMipMaps, gU.samplingMode = tU.samplingMode, gU.type = tU.type, gU.format = tU.format, this._internalTexturesCache.push(gU), FU.setTextures(gU), FU
    });
    var LU = FU(43759),
      eU = FU(43761);
    let bU = !1;
    bU || (bU = !0, aU.ThinEngine.prototype.createPrefilteredCubeTexture = function(UU, uU, tU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        NU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        dU = arguments.length > 6 ? arguments[6] : void 0,
        AU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        oU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        WU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(UU, uU, null, !1, (async UU => {
        if (!UU) return void(gU && gU(null));
        const NU = UU.texture;
        if (oU ? UU.info.sphericalPolynomial && (NU._sphericalPolynomial = UU.info.sphericalPolynomial) : NU._sphericalPolynomial = NU._sphericalPolynomial ?? new LU.e, NU._source = 9, this.getCaps().textureLOD) return void(gU && gU(NU));
        const dU = this._gl,
          AU = UU.width;
        if (!AU) return;
        const {
          DDSTools: WU
        } = await FU.e(659).then((() => FU(56829))), KU = [];
        for (let FU = 0; FU < 3; FU++) {
          const gU = 1 - FU / 2,
            oU = aU,
            xU = Math.log2(AU) * tU + aU,
            LU = oU + (xU - oU) * gU,
            bU = Math.round(Math.min(Math.max(LU, 0), xU)),
            qU = new pU.b(this, 2);
          if (qU.type = NU.type, qU.format = NU.format, qU.width = Math.pow(2, Math.max(Math.log2(AU) - bU, 0)), qU.height = qU.width, qU.isCube = !0, qU._cachedWrapU = 0, qU._cachedWrapV = 0, this._bindTextureDirectly(dU.TEXTURE_CUBE_MAP, qU, !0), qU.samplingMode = 2, dU.texParameteri(dU.TEXTURE_CUBE_MAP, dU.TEXTURE_MAG_FILTER, dU.LINEAR), dU.texParameteri(dU.TEXTURE_CUBE_MAP, dU.TEXTURE_MIN_FILTER, dU.LINEAR), dU.texParameteri(dU.TEXTURE_CUBE_MAP, dU.TEXTURE_WRAP_S, dU.CLAMP_TO_EDGE), dU.texParameteri(dU.TEXTURE_CUBE_MAP, dU.TEXTURE_WRAP_T, dU.CLAMP_TO_EDGE), UU.isDDS) {
            const uU = UU.info,
              FU = UU.data;
            this._unpackFlipY(uU.isCompressed), WU.UploadDDSLevels(this, qU, FU, uU, !0, 6, bU)
          } else nU.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(dU.TEXTURE_CUBE_MAP, null);
          const CU = new eU.e(uU);
          CU._isCube = !0, CU._texture = qU, qU.isReady = !0, KU.push(CU)
        }
        NU._lodTextureHigh = KU[2], NU._lodTextureMid = KU[1], NU._lodTextureLow = KU[0], gU && gU(NU)
      }), NU, dU, AU, oU, tU, aU, null, void 0, !1, WU)
    });
    var qU = FU(43698);
    let CU = !1;
    CU || (CU = !0, aU.ThinEngine.prototype.createUniformBuffer = function(UU, uU) {
      const FU = this._gl.createBuffer();
      if (!FU) throw new Error("Unable to create uniform buffer");
      const tU = new qU.d(FU);
      return this.bindUniformBuffer(tU), UU instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, UU, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(UU), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), tU.references = 1, tU
    }, aU.ThinEngine.prototype.createDynamicUniformBuffer = function(UU, uU) {
      const FU = this._gl.createBuffer();
      if (!FU) throw new Error("Unable to create dynamic uniform buffer");
      const tU = new qU.d(FU);
      return this.bindUniformBuffer(tU), UU instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, UU, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(UU), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), tU.references = 1, tU
    }, aU.ThinEngine.prototype.updateUniformBuffer = function(UU, uU, FU, tU) {
      this.bindUniformBuffer(UU), void 0 === FU && (FU = 0), void 0 === tU ? uU instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, FU, uU) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, FU, new Float32Array(uU)) : uU instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, uU.subarray(FU, FU + tU)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(uU).subarray(FU, FU + tU)), this.bindUniformBuffer(null)
    }, aU.ThinEngine.prototype.bindUniformBuffer = function(UU) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, UU ? UU.underlyingResource : null)
    }, aU.ThinEngine.prototype.bindUniformBufferBase = function(UU, uU, FU) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, uU, UU ? UU.underlyingResource : null)
    }, aU.ThinEngine.prototype.bindUniformBlock = function(UU, uU, FU) {
      const tU = UU.program,
        aU = this._gl.getUniformBlockIndex(tU, uU);
      4294967295 !== aU && this._gl.uniformBlockBinding(tU, aU, FU)
    });
    var vU = FU(43644),
      iU = FU(43673);
    let sU = !1;
    sU || (sU = !0, iU.b.prototype.displayLoadingUI = function() {
      if (!(0, vU.l)()) return;
      const UU = this.loadingScreen;
      UU && UU.displayLoadingUI()
    }, iU.b.prototype.hideLoadingUI = function() {
      if (!(0, vU.l)()) return;
      const UU = this._loadingScreen;
      UU && UU.hideLoadingUI()
    }, Object.defineProperty(iU.b.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = iU.b.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(UU) {
        this._loadingScreen = UU
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(iU.b.prototype, "loadingUIText", {
      set: function(UU) {
        this.loadingScreen.loadingUIText = UU
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(iU.b.prototype, "loadingUIBackgroundColor", {
      set: function(UU) {
        this.loadingScreen.loadingUIBackgroundColor = UU
      },
      enumerable: !0,
      configurable: !0
    })), (0, FU(43730).b)();
    let GU = !1;
    GU || (GU = !0, iU.b.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, iU.b.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, iU.b.prototype.setDepthFunction = function(UU) {
      this._depthCullingState.depthFunc = UU
    }, iU.b.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, iU.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, iU.b.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, iU.b.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, iU.b.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, iU.b.prototype.setDepthWrite = function(UU) {
      this._depthCullingState.depthMask = UU
    }, iU.b.prototype.setAlphaConstants = function(UU, uU, FU, tU) {
      this._alphaState.setAlphaBlendConstants(UU, uU, FU, tU)
    }, iU.b.prototype.getAlphaMode = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[UU]
    }, iU.b.prototype.getAlphaEquation = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[UU]
    });
    let PU = !1;
    PU || (PU = !0, iU.b.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, iU.b.prototype.setStencilBuffer = function(UU) {
      this._stencilState.stencilTest = UU
    }, iU.b.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, iU.b.prototype.setStencilMask = function(UU) {
      this._stencilState.stencilMask = UU
    }, iU.b.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, iU.b.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, iU.b.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, iU.b.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, iU.b.prototype.setStencilFunction = function(UU) {
      this._stencilState.stencilFunc = UU
    }, iU.b.prototype.setStencilBackFunction = function(UU) {
      this._stencilState.stencilBackFunc = UU
    }, iU.b.prototype.setStencilFunctionReference = function(UU) {
      this._stencilState.stencilFuncRef = UU
    }, iU.b.prototype.setStencilFunctionMask = function(UU) {
      this._stencilState.stencilFuncMask = UU
    }, iU.b.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, iU.b.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, iU.b.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, iU.b.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, iU.b.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, iU.b.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, iU.b.prototype.setStencilOperationFail = function(UU) {
      this._stencilState.stencilOpStencilFail = UU
    }, iU.b.prototype.setStencilBackOperationFail = function(UU) {
      this._stencilState.stencilBackOpStencilFail = UU
    }, iU.b.prototype.setStencilOperationDepthFail = function(UU) {
      this._stencilState.stencilOpDepthFail = UU
    }, iU.b.prototype.setStencilBackOperationDepthFail = function(UU) {
      this._stencilState.stencilBackOpDepthFail = UU
    }, iU.b.prototype.setStencilOperationPass = function(UU) {
      this._stencilState.stencilOpStencilDepthPass = UU
    }, iU.b.prototype.setStencilBackOperationPass = function(UU) {
      this._stencilState.stencilBackOpStencilDepthPass = UU
    }, iU.b.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, iU.b.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    FU(43799);
    let hU = !1;
    hU || (hU = !0, iU.b.prototype.createDepthStencilTexture = function(UU, uU, FU) {
      if (uU.isCube) {
        const FU = UU.width || UU;
        return this._createDepthStencilCubeTexture(FU, uU)
      }
      return this._createDepthStencilTexture(UU, uU, FU)
    });
    FU(43805), FU(43836);
    let EU = !1;
    EU || (EU = !0, aU.ThinEngine.prototype.enableScissor = function(UU, uU, FU, tU) {
      const aU = this._gl;
      aU.enable(aU.SCISSOR_TEST), aU.scissor(UU, uU, FU, tU)
    }, aU.ThinEngine.prototype.disableScissor = function() {
      const UU = this._gl;
      UU.disable(UU.SCISSOR_TEST)
    })
  },
  43614: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => iU
    });
    var tU = FU(43616),
      aU = FU(40425),
      gU = FU(43626),
      pU = FU(43681);
    class nU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new NU(UU)
      }
      sampleFrame() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const uU = UU - this._lastFrameTimeMs;
            this._rollingFrameTime.add(uU)
          }
          this._lastFrameTimeMs = UU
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
        const UU = this._rollingFrameTime.history(0);
        return 0 === UU ? 0 : 1e3 / UU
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
    class NU {
      constructor(UU) {
        this._samples = new Array(UU), this.reset()
      }
      add(UU) {
        let uU;
        if (this.isSaturated()) {
          const UU = this._samples[this._pos];
          uU = UU - this.average, this.average -= uU / (this._sampleCount - 1), this._m2 -= uU * (UU - this.average)
        } else this._sampleCount++;
        uU = UU - this.average, this.average += uU / this._sampleCount, this._m2 += uU * (UU - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = UU, this._pos++, this._pos %= this._samples.length
      }
      history(UU) {
        if (UU >= this._sampleCount || UU >= this._samples.length) return 0;
        const uU = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(uU - UU)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(UU) {
        const uU = this._samples.length;
        return (UU % uU + uU) % uU
      }
    }
    var dU = FU(43698),
      AU = FU(42047),
      oU = FU(43708),
      WU = FU(43673),
      KU = FU(43644);

    function xU(UU) {
      const uU = function(UU) {
        if (!(0, KU.f)() || !document.body) return null;
        const uU = document.createElement("span");
        uU.textContent = "Hg", uU.style.font = UU;
        const FU = document.createElement("div");
        FU.style.display = "inline-block", FU.style.width = "1px", FU.style.height = "0px", FU.style.verticalAlign = "bottom";
        const tU = document.createElement("div");
        let aU, gU;
        tU.style.whiteSpace = "nowrap", tU.appendChild(uU), tU.appendChild(FU), document.body.appendChild(tU);
        try {
          gU = FU.getBoundingClientRect().top - uU.getBoundingClientRect().top, FU.style.verticalAlign = "baseline", aU = FU.getBoundingClientRect().top - uU.getBoundingClientRect().top
        } finally {
          document.body.removeChild(tU)
        }
        const pU = {
          ascent: aU,
          height: gU,
          descent: gU - aU
        };
        return LU(pU) ? pU : null
      }(UU);
      if (uU) return uU;
      const FU = function(UU) {
        let uU = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? uU = new OffscreenCanvas(64, 64) : (0, KU.f)() && "function" === typeof document.createElement && (uU = document.createElement("canvas"), uU.width = 64, uU.height = 64);
          const FU = uU?.getContext("2d");
          if (!FU) return null;
          FU.font = UU;
          const tU = FU.measureText("Hg"),
            aU = Number(tU.actualBoundingBoxAscent ?? tU.fontBoundingBoxAscent),
            gU = Number(tU.actualBoundingBoxDescent ?? tU.fontBoundingBoxDescent),
            pU = {
              ascent: aU,
              height: aU + gU,
              descent: gU
            };
          return LU(pU) ? pU : null
        } catch {
          return null
        } finally {
          const UU = uU;
          "function" === typeof UU?.dispose && UU.dispose()
        }
      }(UU);
      return FU || function(UU) {
        const uU = Math.max(1, function(UU) {
            const uU = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(UU || ""));
            return uU ? Number(uU[1]) : 16
          }(UU)),
          FU = .8 * uU,
          tU = .2 * uU;
        return {
          ascent: FU,
          height: FU + tU,
          descent: tU
        }
      }(UU)
    }

    function LU(UU) {
      return Number.isFinite(UU.ascent) && Number.isFinite(UU.height) && Number.isFinite(UU.descent) && UU.height > 0
    }

    function eU(UU) {
      if (UU.requestPointerLock) {
        const uU = UU.requestPointerLock();
        uU instanceof Promise ? uU.then((() => {
          UU.focus()
        })).catch((() => {})) : UU.focus()
      }
    }
    var bU = FU(43721),
      qU = FU(43664),
      CU = FU(43730),
      vU = FU(43733);
    class iU extends gU.ThinEngine {
      static get NpmPackage() {
        return WU.b.NpmPackage
      }
      static get Version() {
        return WU.b.Version
      }
      static get Instances() {
        return aU.e.Instances
      }
      static get LastCreatedEngine() {
        return aU.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return aU.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(UU) {
        return WU.b.DefaultLoadingScreenFactory(UU)
      }
      get _supportsHardwareTextureRescaling() {
        return !!iU._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, CU.b)(), (0, vU.b)(), super(UU, uU, FU, tU), this._performanceMonitor = new nU, this._drawCalls = new bU.d, UU && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(UU) {
        super._sharedInit(UU),
          function(UU, uU, FU) {
            UU._onCanvasFocus = () => {
              UU.onCanvasFocusObservable.notifyObservers(UU)
            }, UU._onCanvasBlur = () => {
              UU.onCanvasBlurObservable.notifyObservers(UU)
            }, UU._onCanvasContextMenu = uU => {
              UU.disableContextMenu && uU.preventDefault()
            }, uU.addEventListener("focus", UU._onCanvasFocus), uU.addEventListener("blur", UU._onCanvasBlur), uU.addEventListener("contextmenu", UU._onCanvasContextMenu), UU._onBlur = () => {
              UU.disablePerformanceMonitorInBackground && UU.performanceMonitor.disable(), UU._windowIsBackground = !0
            }, UU._onFocus = () => {
              UU.disablePerformanceMonitorInBackground && UU.performanceMonitor.enable(), UU._windowIsBackground = !1
            }, UU._onCanvasPointerOut = FU => {
              document.elementFromPoint(FU.clientX, FU.clientY) !== uU && UU.onCanvasPointerOutObservable.notifyObservers(FU)
            };
            const tU = UU.getHostWindow();
            tU && "function" === typeof tU.addEventListener && (tU.addEventListener("blur", UU._onBlur), tU.addEventListener("focus", UU._onFocus)), uU.addEventListener("pointerout", UU._onCanvasPointerOut), FU.doNotHandleTouchAction || function(UU) {
              UU && UU.setAttribute && (UU.setAttribute("touch-action", "none"), UU.style.touchAction = "none", UU.style.webkitTapHighlightColor = "transparent")
            }(uU), !WU.b.audioEngine && FU.audioEngine && WU.b.AudioEngineFactory && (WU.b.audioEngine = WU.b.AudioEngineFactory(UU.getRenderingCanvas(), UU.getAudioContext(), UU.getAudioDestination())), (0, KU.f)() && (UU._onFullscreenChange = () => {
              UU.isFullscreen = !!document.fullscreenElement, UU.isFullscreen && UU._pointerLockRequested && uU && eU(uU)
            }, document.addEventListener("fullscreenchange", UU._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", UU._onFullscreenChange, !1), UU._onPointerLockChange = () => {
              UU.isPointerLock = document.pointerLockElement === uU
            }, document.addEventListener("pointerlockchange", UU._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", UU._onPointerLockChange, !1)), UU.enableOfflineSupport = void 0 !== WU.b.OfflineProviderFactory, UU._deterministicLockstep = !!FU.deterministicLockstep, UU._lockstepMaxSteps = FU.lockstepMaxSteps || 0, UU._timeStep = FU.timeStep || 1 / 60
          }(this, UU, this._creationOptions)
      }
      resizeImageBitmap(UU, uU, FU) {
        return function(UU, uU, FU, tU) {
          const aU = UU.createCanvas(FU, tU).getContext("2d");
          if (!aU) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return aU.drawImage(uU, 0, 0), aU.getImageData(0, 0, FU, tU).data
        }(this, UU, uU, FU)
      }
      async _createImageBitmapFromSource(UU, uU) {
        return await async function(UU, uU, FU) {
          return await new Promise(((tU, aU) => {
            const gU = new Image;
            gU.onload = () => {
              gU.decode().then((() => {
                UU.createImageBitmap(gU, FU).then((UU => {
                  tU(UU)
                }))
              }))
            }, gU.onerror = () => {
              aU(`Error loading image ${gU.src}`)
            }, gU.src = uU
          }))
        }(this, UU, uU)
      }
      switchFullscreen(UU) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(UU)
      }
      enterFullscreen(UU) {
        this.isFullscreen || (this._pointerLockRequested = UU, this._renderingCanvas && function(UU) {
          const uU = UU.requestFullscreen || UU.webkitRequestFullscreen;
          uU && uU.call(UU)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const UU = document;
          document.exitFullscreen ? document.exitFullscreen() : UU.webkitCancelFullScreen && UU.webkitCancelFullScreen()
        }()
      }
      setDitheringState(UU) {
        UU ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(UU) {
        UU ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(UU, uU, FU, tU) {
        const aU = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(UU, uU, FU, tU), aU
      }
      scissorClear(UU, uU, FU, tU, aU) {
        this.enableScissor(UU, uU, FU, tU), this.clear(aU, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(UU) {
        const uU = this._gl.getAttachedShaders(UU);
        return uU ? this._gl.getShaderSource(uU[0]) : null
      }
      getFragmentShaderSource(UU) {
        const uU = this._gl.getAttachedShaders(UU);
        return uU ? this._gl.getShaderSource(uU[1]) : null
      }
      set framebufferDimensionsObject(UU) {
        this._framebufferDimensionsObject = UU, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const UU of this.scenes) UU.resetCachedMaterial(), UU._rebuildGeometries();
        for (const UU of this._virtualScenes) UU.resetCachedMaterial(), UU._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(UU) {
        return xU(UU)
      }
      enterPointerlock() {
        this._renderingCanvas && eU(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      gJ() {
        this._measureFps(), super.gJ()
      }
      _deletePipelineContext(UU) {
        const uU = UU;
        uU && uU.program && uU.transformFeedback && (this.deleteTransformFeedback(uU.transformFeedback), uU.transformFeedback = null), super._deletePipelineContext(UU)
      }
      createShaderProgram(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        aU = aU || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const pU = super.createShaderProgram(UU, uU, FU, tU, aU, gU);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), pU
      }
      _createShaderProgram(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const gU = tU.createProgram();
        if (UU.program = gU, !gU) throw new Error("Unable to create program");
        if (tU.attachShader(gU, uU), tU.attachShader(gU, FU), this.zL > 1 && aU) {
          const uU = this.createTransformFeedback();
          this.bindTransformFeedback(uU), this.setTranformFeedbackVaryings(gU, aU), UU.transformFeedback = uU
        }
        return tU.linkProgram(gU), this.zL > 1 && aU && this.bindTransformFeedback(null), UU.context = tU, UU.vertexShader = uU, UU.fragmentShader = FU, UU.isParallelCompiled || this._finalizePipelineContext(UU), gU
      }
      _releaseTexture(UU) {
        super._releaseTexture(UU)
      }
      _releaseRenderTargetWrapper(UU) {
        super._releaseRenderTargetWrapper(UU);
        for (const uU of this.scenes) {
          for (const FU of uU.postProcesses) FU._outputTexture === UU && (FU._outputTexture = null);
          for (const FU of uU.cameras)
            for (const uU of FU._postProcesses) uU && uU._outputTexture === UU && (uU._outputTexture = null)
        }
      }
      _rescaleTexture(UU, uU, FU, tU, aU) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const gU = this.createRenderTargetTexture({
          width: uU.width,
          height: uU.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && iU._RescalePostProcessFactory && (this._rescalePostProcess = iU._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const pU = () => {
              this._rescalePostProcess.onApply = function(uU) {
                uU._bindTexture("textureSampler", UU)
              };
              let pU = FU;
              pU || (pU = this.scenes[this.scenes.length - 1]), pU.postProcessManager.directRender([this._rescalePostProcess], gU, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, uU, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, tU, 0, 0, uU.width, uU.height, 0), this.unBindFramebuffer(gU), gU.dispose(), aU && aU()
            },
            nU = this._rescalePostProcess.getEffect();
          nU ? nU.executeWhenCompiled(pU) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((UU => {
            UU.executeWhenCompiled(pU)
          }))
        }
      }
      wrapWebGLTexture(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const pU = new oU.e(UU, this._gl),
          nU = new tU.b(this, 15, !0);
        return nU._hardwareTexture = pU, nU.baseWidth = aU, nU.baseHeight = gU, nU.width = aU, nU.height = gU, nU.isReady = !0, nU.useMipMaps = uU, this.updateTextureSamplingMode(FU, nU), nU
      }
      updateWrappedWebGLTexture(UU, uU) {
        if (15 !== UU.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const tU of this._renderTargetWrapperCache)
          if (tU.textures?.includes(UU)) {
            if (tU.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (tU._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } UU._hardwareTexture = new oU.e(uU, this._gl), UU.isReady = !0, UU._cachedCoordinatesMode = null, UU._cachedWrapU = null, UU._cachedWrapV = null, UU._cachedWrapR = null, UU._cachedAnisotropicFilteringLevel = null;
        for (const tU in this._boundTexturesCache) this._boundTexturesCache[tU] === UU && (this._boundTexturesCache[tU] = null);
        this.updateTextureSamplingMode(UU.samplingMode, UU);
        const FU = this._gl;
        for (const tU of this._renderTargetWrapperCache) {
          if (tU.texture !== UU) continue;
          const aU = tU,
            gU = tU.samples,
            pU = gU > 1;
          aU._framebuffer && FU.deleteFramebuffer(aU._framebuffer), !pU && aU._depthStencilBuffer && (FU.deleteRenderbuffer(aU._depthStencilBuffer), aU._depthStencilBuffer = null);
          const nU = this._currentFramebuffer,
            NU = FU.createFramebuffer();
          this._bindUnboundFramebuffer(NU), FU.framebufferTexture2D(FU.FRAMEBUFFER, FU.COLOR_ATTACHMENT0, FU.TEXTURE_2D, uU, 0), pU || (aU._depthStencilBuffer = this._setupFramebufferDepthAttachments(tU._generateStencilBuffer, tU._generateDepthBuffer, tU.width, tU.height)), this._bindUnboundFramebuffer(nU), aU._framebuffer = NU, pU && (tU._samples = 1, this.updateRenderTargetTextureSampleCount(aU, gU))
        }
      }
      _uploadImageToTexture(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aU = this._gl,
          gU = this._getWebGLTextureType(UU.type),
          pU = this._getInternalFormat(UU.format),
          nU = this._getRGBABufferInternalSizedFormat(UU.type, pU),
          NU = UU.isCube ? aU.TEXTURE_CUBE_MAP : aU.TEXTURE_2D;
        this._bindTextureDirectly(NU, UU, !0), this._unpackFlipY(UU.invertY);
        let dU = aU.TEXTURE_2D;
        UU.isCube && (dU = aU.TEXTURE_CUBE_MAP_POSITIVE_X + FU), aU.texImage2D(dU, tU, nU, pU, gU, uU), this._bindTextureDirectly(NU, null, !0)
      }
      updateTextureComparisonFunction(UU, uU) {
        if (1 === this.zL) return void AU.c.Error("WebGL 1 does not support texture comparison.");
        const FU = this._gl;
        UU.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, UU, !0), 0 === uU ? (FU.texParameteri(FU.TEXTURE_CUBE_MAP, FU.TEXTURE_COMPARE_FUNC, 515), FU.texParameteri(FU.TEXTURE_CUBE_MAP, FU.TEXTURE_COMPARE_MODE, FU.NONE)) : (FU.texParameteri(FU.TEXTURE_CUBE_MAP, FU.TEXTURE_COMPARE_FUNC, uU), FU.texParameteri(FU.TEXTURE_CUBE_MAP, FU.TEXTURE_COMPARE_MODE, FU.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, UU, !0), 0 === uU ? (FU.texParameteri(FU.TEXTURE_2D, FU.TEXTURE_COMPARE_FUNC, 515), FU.texParameteri(FU.TEXTURE_2D, FU.TEXTURE_COMPARE_MODE, FU.NONE)) : (FU.texParameteri(FU.TEXTURE_2D, FU.TEXTURE_COMPARE_FUNC, uU), FU.texParameteri(FU.TEXTURE_2D, FU.TEXTURE_COMPARE_MODE, FU.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), UU._comparisonFunction = uU
      }
      createInstancesBuffer(UU) {
        const uU = this._gl.createBuffer();
        if (!uU) throw new Error("Unable to create instance buffer");
        const FU = new dU.d(uU);
        return FU.capacity = UU, this.bindArrayBuffer(FU), this._gl.bufferData(this._gl.ARRAY_BUFFER, UU, this._gl.DYNAMIC_DRAW), FU.references = 1, FU
      }
      deleteInstancesBuffer(UU) {
        this._gl.deleteBuffer(UU)
      }
      async _clientWaitAsync(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const tU = this._gl;
        return await new Promise(((aU, gU) => {
          (0, qU.c)((() => {
            const FU = tU.clientWaitSync(UU, uU, 0);
            if (FU == tU.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return FU != tU.TIMEOUT_EXPIRED
          }), aU, gU, FU)
        }))
      }
      _readPixelsAsync(UU, uU, FU, tU, aU, gU, pU) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const nU = this._gl,
          NU = nU.createBuffer();
        nU.bindBuffer(nU.PIXEL_PACK_BUFFER, NU), nU.bufferData(nU.PIXEL_PACK_BUFFER, pU.byteLength, nU.STREAM_READ), nU.readPixels(UU, uU, FU, tU, aU, gU, 0), nU.bindBuffer(nU.PIXEL_PACK_BUFFER, null);
        const dU = nU.fenceSync(nU.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return dU ? (nU.flush(), this._clientWaitAsync(dU, 0, 10).then((() => (nU.deleteSync(dU), nU.bindBuffer(nU.PIXEL_PACK_BUFFER, NU), nU.getBufferSubData(nU.PIXEL_PACK_BUFFER, 0, pU), nU.bindBuffer(nU.PIXEL_PACK_BUFFER, null), nU.deleteBuffer(NU), pU)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(UU, uU) {
            1 === aU.e.Instances.length && WU.b.audioEngine && (WU.b.audioEngine.dispose(), WU.b.audioEngine = null);
            const FU = UU.getHostWindow();
            FU && "function" === typeof FU.removeEventListener && (FU.removeEventListener("blur", UU._onBlur), FU.removeEventListener("focus", UU._onFocus)), uU && (uU.removeEventListener("focus", UU._onCanvasFocus), uU.removeEventListener("blur", UU._onCanvasBlur), uU.removeEventListener("pointerout", UU._onCanvasPointerOut), uU.removeEventListener("contextmenu", UU._onCanvasContextMenu)), (0, KU.f)() && (document.removeEventListener("fullscreenchange", UU._onFullscreenChange), document.removeEventListener("mozfullscreenchange", UU._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", UU._onFullscreenChange), document.removeEventListener("msfullscreenchange", UU._onFullscreenChange), document.removeEventListener("pointerlockchange", UU._onPointerLockChange), document.removeEventListener("mspointerlockchange", UU._onPointerLockChange), document.removeEventListener("mozpointerlockchange", UU._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", UU._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    iU.ALPHA_DISABLE = 0, iU.ALPHA_ADD = 1, iU.ALPHA_COMBINE = 2, iU.ALPHA_SUBTRACT = 3, iU.ALPHA_MULTIPLY = 4, iU.ALPHA_MAXIMIZED = 5, iU.ALPHA_ONEONE = 6, iU.ALPHA_PREMULTIPLIED = 7, iU.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, iU.ALPHA_INTERPOLATE = 9, iU.ALPHA_SCREENMODE = 10, iU.DELAYLOADSTATE_NONE = 0, iU.DELAYLOADSTATE_LOADED = 1, iU.DELAYLOADSTATE_LOADING = 2, iU.DELAYLOADSTATE_NOTLOADED = 4, iU.NEVER = 512, iU.ALWAYS = 519, iU.LESS = 513, iU.EQUAL = 514, iU.LEQUAL = 515, iU.GREATER = 516, iU.GEQUAL = 518, iU.NOTEQUAL = 517, iU.KEEP = 7680, iU.REPLACE = 7681, iU.INCR = 7682, iU.DECR = 7683, iU.INVERT = 5386, iU.INCR_WRAP = 34055, iU.DECR_WRAP = 34056, iU.TEXTURE_CLAMP_ADDRESSMODE = 0, iU.TEXTURE_WRAP_ADDRESSMODE = 1, iU.TEXTURE_MIRROR_ADDRESSMODE = 2, iU.TEXTUREFORMAT_ALPHA = 0, iU.TEXTUREFORMAT_LUMINANCE = 1, iU.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, iU.TEXTUREFORMAT_RGB = 4, iU.TEXTUREFORMAT_RGBA = 5, iU.TEXTUREFORMAT_RED = 6, iU.TEXTUREFORMAT_R = 6, iU.TEXTUREFORMAT_R16_UNORM = 33322, iU.TEXTUREFORMAT_RG16_UNORM = 33324, iU.TEXTUREFORMAT_RGB16_UNORM = 32852, iU.TEXTUREFORMAT_RGBA16_UNORM = 32859, iU.TEXTUREFORMAT_R16_SNORM = 36760, iU.TEXTUREFORMAT_RG16_SNORM = 36761, iU.TEXTUREFORMAT_RGB16_SNORM = 36762, iU.TEXTUREFORMAT_RGBA16_SNORM = 36763, iU.TEXTUREFORMAT_RG = 7, iU.TEXTUREFORMAT_RED_INTEGER = 8, iU.TEXTUREFORMAT_R_INTEGER = 8, iU.TEXTUREFORMAT_RG_INTEGER = 9, iU.TEXTUREFORMAT_RGB_INTEGER = 10, iU.TEXTUREFORMAT_RGBA_INTEGER = 11, iU.TEXTURETYPE_UNSIGNED_BYTE = 0, iU.TEXTURETYPE_UNSIGNED_INT = 0, iU.TEXTURETYPE_FLOAT = 1, iU.TEXTURETYPE_HALF_FLOAT = 2, iU.TEXTURETYPE_BYTE = 3, iU.TEXTURETYPE_SHORT = 4, iU.TEXTURETYPE_UNSIGNED_SHORT = 5, iU.TEXTURETYPE_INT = 6, iU.TEXTURETYPE_UNSIGNED_INTEGER = 7, iU.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, iU.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, iU.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, iU.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, iU.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, iU.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, iU.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, iU.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, iU.TEXTURE_NEAREST_SAMPLINGMODE = 1, iU.TEXTURE_BILINEAR_SAMPLINGMODE = 2, iU.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, iU.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, iU.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, iU.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, iU.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, iU.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, iU.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, iU.TEXTURE_NEAREST_LINEAR = 7, iU.TEXTURE_NEAREST_NEAREST = 1, iU.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, iU.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, iU.TEXTURE_LINEAR_LINEAR = 2, iU.TEXTURE_LINEAR_NEAREST = 12, iU.TEXTURE_EXPLICIT_MODE = 0, iU.TEXTURE_SPHERICAL_MODE = 1, iU.TEXTURE_PLANAR_MODE = 2, iU.TEXTURE_CUBIC_MODE = 3, iU.TEXTURE_PROJECTION_MODE = 4, iU.TEXTURE_SKYBOX_MODE = 5, iU.TEXTURE_INVCUBIC_MODE = 6, iU.TEXTURE_EQUIRECTANGULAR_MODE = 7, iU.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, iU.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, iU.SCALEMODE_FLOOR = 1, iU.SCALEMODE_NEAREST = 2, iU.SCALEMODE_CEILING = 3
  },
  43750: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(43714);
    class aU {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(UU) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = UU, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, UU && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, tU.d)(UU.format))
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
      getBaseArrayLayer(UU) {
        if (!this._textures) return -1;
        const uU = this._textures[UU],
          FU = this._layerIndices?.[UU] ?? 0,
          tU = this._faceIndices?.[UU] ?? 0;
        return uU.isCube ? 6 * FU + tU : uU.is3D ? 0 : FU
      }
      get samples() {
        return this._samples
      }
      setSamples(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === UU && !FU) return UU;
        const tU = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, UU, uU) : this._engine.updateRenderTargetTextureSampleCount(this, UU);
        return this._samples = UU, tU
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(UU, uU, FU, tU, aU) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = UU, this._isCube = uU, this._size = FU, this._engine = tU, this._depthStencilTexture = null, this.label = aU
      }
      setTextures(UU) {
        Array.isArray(UU) ? this._textures = UU : this._textures = UU ? [UU] : null
      }
      setTexture(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[uU] !== UU && (this._textures[uU] && FU && this._textures[uU].dispose(), this._textures[uU] = UU)
      }
      setLayerAndFaceIndices(UU, uU) {
        this._layerIndices = UU, this._faceIndices = uU
      }
      setLayerAndFaceIndex() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== uU && uU >= 0 && (this._layerIndices[UU] = uU), void 0 !== FU && FU >= 0 && (this._faceIndices[UU] = FU)
      }
      createDepthStencilTexture() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = FU, this._depthStencilTextureLabel = gU, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: uU,
          comparisonFunction: UU,
          generateStencil: FU,
          isCube: this._isCube,
          samples: tU,
          depthTextureFormat: aU,
          label: gU
        }, this), this._depthStencilTexture
      }
      _shareDepth(UU) {
        this.shareDepth(UU)
      }
      shareDepth(UU) {
        this._depthStencilTexture && (UU._depthStencilTexture && UU._depthStencilTexture.dispose(), UU._depthStencilTexture = this._depthStencilTexture, UU._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(UU) {
        this.texture && this.texture._swapAndDie(UU), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let UU = null;
        if (this._isMulti) {
          const uU = this.textures;
          if (uU && uU.length > 0) {
            let FU = !1,
              tU = uU.length,
              aU = -1;
            const gU = uU[uU.length - 1]._source;
            14 !== gU && 12 !== gU || (FU = !0, aU = uU[uU.length - 1].format, tU--);
            const pU = [],
              nU = [],
              NU = [],
              dU = [],
              AU = [],
              oU = [],
              WU = [],
              KU = {};
            for (let UU = 0; UU < tU; ++UU) {
              const FU = uU[UU];
              pU.push(FU.samplingMode), nU.push(FU.type), NU.push(FU.format);
              void 0 !== KU[FU.uniqueId] ? (dU.push(-1), WU.push(0)) : (KU[FU.uniqueId] = UU, FU.is2DArray ? (dU.push(35866), WU.push(FU.depth)) : FU.isCube ? (dU.push(34067), WU.push(0)) : FU.is3D ? (dU.push(32879), WU.push(FU.depth)) : (dU.push(3553), WU.push(0))), this._faceIndices && AU.push(this._faceIndices[UU] ?? 0), this._layerIndices && oU.push(this._layerIndices[UU] ?? 0)
            }
            const xU = {
                samplingModes: pU,
                generateMipMaps: uU[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: FU,
                depthTextureFormat: aU,
                types: nU,
                formats: NU,
                BdU: tU,
                targetTypes: dU,
                faceIndex: AU,
                layerIndex: oU,
                layerCounts: WU,
                label: this.label
              },
              LU = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            UU = this._engine.createMultipleRenderTarget(LU, xU);
            for (let eU = 0; eU < tU; ++eU) {
              if (-1 !== dU[eU]) continue;
              const FU = KU[uU[eU].uniqueId];
              UU.setTexture(UU.textures[FU], eU)
            }
          }
        } else {
          const uU = {};
          if (uU.generateDepthBuffer = this._generateDepthBuffer, uU.generateMipMaps = this.texture?.generateMipMaps ?? !1, uU.generateStencilBuffer = this._generateStencilBuffer, uU.samplingMode = this.texture?.samplingMode, uU.type = this.texture?.type, uU.format = this.texture?.format, uU.noColorAttachment = !this._textures, uU.label = this.label, this.isCube) UU = this._engine.createRenderTargetCubeTexture(this.width, uU);
          else {
            const FU = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            UU = this._engine.createRenderTargetTexture(FU, uU)
          }
          UU.texture && (UU.texture.isReady = !0)
        }
        return UU
      }
      _swapRenderTargetWrapper(UU) {
        if (this._textures && UU._textures)
          for (let uU = 0; uU < this._textures.length; ++uU) this._textures[uU]._swapAndDie(UU._textures[uU], !1), UU._textures[uU].isReady = !0;
        this._depthStencilTexture && UU._depthStencilTexture && (this._depthStencilTexture._swapAndDie(UU._depthStencilTexture), UU._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const UU = this._cloneRenderTargetWrapper();
        if (UU) {
          if (this._depthStencilTexture) {
            const uU = this._depthStencilTexture.samplingMode,
              FU = this._depthStencilTexture.format,
              tU = 2 === uU || 3 === uU || 11 === uU;
            UU.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, tU, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, FU, this._depthStencilTextureLabel)
          }
          this.samples > 1 && UU.setSamples(this.samples), UU._swapRenderTargetWrapper(this), UU.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let UU = 0; UU < this._textures.length; ++UU) this._textures[UU].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  44199: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static get ForceFullSceneLoadingForIncremental() {
        return tU._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(UU) {
        tU._ForceFullSceneLoadingForIncremental = UU
      }
      static get ShowLoadingScreen() {
        return tU._ShowLoadingScreen
      }
      static set ShowLoadingScreen(UU) {
        tU._ShowLoadingScreen = UU
      }
      static get loggingLevel() {
        return tU._LoggingLevel
      }
      static set loggingLevel(UU) {
        tU._LoggingLevel = UU
      }
      static get CleanBoneMatrixWeights() {
        return tU._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(UU) {
        tU._CleanBoneMatrixWeights = UU
      }
    }
    tU._ForceFullSceneLoadingForIncremental = !1, tU._ShowLoadingScreen = !0, tU._CleanBoneMatrixWeights = !1, tU._LoggingLevel = 0
  },
  43843: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(42047);
    const aU = new Map;

    function gU(UU, uU) {
      (function(UU) {
        return aU.delete(UU)
      })(UU) && tU.c.Warn(`Extension with the name '${UU}' already exists`), aU.set(UU, uU)
    }

    function pU(UU, uU) {
      "image/ktx" !== uU && "image/ktx2" !== uU || (UU = ".ktx"), aU.has(UU) || (UU.endsWith(".ies") && gU(".ies", (async () => await FU.e(662).then((() => FU(56842))).then((UU => new UU._IESTextureLoader)))), UU.endsWith(".dds") && gU(".dds", (async () => await FU.e(660).then((() => FU(56845))).then((UU => new UU._DDSTextureLoader)))), UU.endsWith(".basis") && gU(".basis", (async () => await FU.e(663).then((() => FU(56847))).then((UU => new UU._BasisTextureLoader)))), UU.endsWith(".env") && gU(".env", (async () => await Promise.all([FU.e(664), FU.e(661)]).then((() => FU(56855))).then((UU => new UU._ENVTextureLoader)))), UU.endsWith(".hdr") && gU(".hdr", (async () => await FU.e(665).then((() => FU(56895))).then((UU => new UU._HDRTextureLoader)))), (UU.endsWith(".ktx") || UU.endsWith(".ktx2")) && (gU(".ktx", (async () => await FU.e(666).then((() => FU(56904))).then((UU => new UU._KTXTextureLoader)))), gU(".ktx2", (async () => await FU.e(666).then((() => FU(56904))).then((UU => new UU._KTXTextureLoader))))), UU.endsWith(".tga") && gU(".tga", (async () => await FU.e(667).then((() => FU(56912))).then((UU => new UU._TGATextureLoader)))), UU.endsWith(".exr") && gU(".exr", (async () => await FU.e(668).then((() => FU(56920))).then((UU => new UU._ExrTextureLoader)))));
      const tU = aU.get(UU);
      return tU ? Promise.resolve(tU(uU)) : null
    }
  },
  44227: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => dU
    });
    var tU = FU(44063),
      aU = FU(43797),
      gU = FU(40440);
    class pU extends tU.c {
      get BFU() {
        return this._subMaterials
      }
      set BFU(UU) {
        this._subMaterials = UU, this._hookArray(UU)
      }
      getChildren() {
        return this.BFU
      }
      constructor(UU, uU) {
        super(UU, uU, !0), this._waitingSubMaterialsUniqueIds = [], this.vY().addMultiMaterial(this), this.BFU = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(UU) {
        var uU = this;
        const FU = UU.push;
        UU.push = function() {
          for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
          const pU = FU.apply(UU, aU);
          return uU._markAllSubMeshesAsTexturesDirty(), pU
        };
        const tU = UU.splice;
        UU.splice = (uU, FU) => {
          const aU = tU.call(UU, uU, FU ?? UU.length);
          return this._markAllSubMeshesAsTexturesDirty(), aU
        }
      }
      getSubMaterial(UU) {
        return UU < 0 || UU >= this.BFU.length ? this.vY().defaultMaterial : this.BFU[UU]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.BFU.map((UU => UU ? UU.getActiveTextures() : [])))
      }
      hasTexture(UU) {
        if (super.hasTexture(UU)) return !0;
        for (let uU = 0; uU < this.BFU.length; uU++)
          if (this.BFU[uU]?.hasTexture(UU)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(UU, uU, FU) {
        for (let tU = 0; tU < this.BFU.length; tU++) {
          const aU = this.BFU[tU];
          if (aU) {
            if (aU._storeEffectOnSubMeshes) {
              if (!aU.isReadyForSubMesh(UU, uU, FU)) return !1;
              continue
            }
            if (!aU.isReady(UU)) return !1
          }
        }
        return !0
      }
      clone(UU, uU) {
        const FU = new pU(UU, this.vY());
        for (let tU = 0; tU < this.BFU.length; tU++) {
          let aU;
          const gU = this.BFU[tU];
          aU = uU && gU ? gU.clone(UU + "-" + gU.name) : this.BFU[tU], FU.BFU.push(aU)
        }
        return FU
      }
      serialize() {
        const UU = {};
        UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, aU.d && (UU.tags = aU.d.GetTags(this)), UU.materialsUniqueIds = [], UU.materials = [];
        for (let uU = 0; uU < this.BFU.length; uU++) {
          const FU = this.BFU[uU];
          FU ? (UU.materialsUniqueIds.push(FU.uniqueId), UU.materials.push(FU.id)) : (UU.materialsUniqueIds.push(null), UU.materials.push(null))
        }
        return UU
      }
      dispose(UU, uU, FU) {
        const tU = this.vY();
        if (!tU) return;
        if (FU)
          for (let gU = 0; gU < this.BFU.length; gU++) {
            const FU = this.BFU[gU];
            FU && FU.dispose(UU, uU)
          }
        const aU = tU.multiMaterials.indexOf(this);
        aU >= 0 && tU.multiMaterials.splice(aU, 1), super.dispose(UU, uU)
      }
    }
    let nU = !1;

    function NU(UU, uU) {
      const FU = new pU(UU.name, uU);
      if (FU.id = UU.id, FU._loadedUniqueId = UU.uniqueId, aU.d && aU.d.AddTagsTo(FU, UU.tags), UU.materialsUniqueIds) FU._waitingSubMaterialsUniqueIds = UU.materialsUniqueIds;
      else
        for (const tU of UU.materials) FU.BFU.push(uU.getLastMaterialById(tU));
      return FU
    }

    function dU() {
      nU || (nU = !0, pU.ParseMultiMaterial = NU, (0, gU.f)("BABYLON.MultiMaterial", pU))
    }
  },
  43986: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU, aU, gU = FU(40401);
    ! function(UU) {
      UU[UU.LOCAL = 0] = "LOCAL", UU[UU.WORLD = 1] = "WORLD", UU[UU.BONE = 2] = "BONE"
    }(tU || (tU = {}));
    class pU {}
    pU.X = new gU.p(1, 0, 0), pU.Y = new gU.p(0, 1, 0), pU.Z = new gU.p(0, 0, 1),
      function(UU) {
        UU[UU.X = 0] = "X", UU[UU.Y = 1] = "Y", UU[UU.Z = 2] = "Z"
      }(aU || (aU = {}))
  },
  43759: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      e: () => dU
    });
    var tU = FU(40401);
    const aU = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      gU = [() => 1, UU => UU.y, UU => UU.z, UU => UU.x, UU => UU.x * UU.y, UU => UU.y * UU.z, UU => 3 * UU.z * UU.z - 1, UU => UU.x * UU.z, UU => UU.x * UU.x - UU.y * UU.y],
      pU = (UU, uU) => aU[UU] * gU[UU](uU),
      nU = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class NU {
      constructor() {
        this.preScaled = !1, this.l00 = tU.p.Zero(), this.l1_1 = tU.p.Zero(), this.l10 = tU.p.Zero(), this.l11 = tU.p.Zero(), this.l2_2 = tU.p.Zero(), this.l2_1 = tU.p.Zero(), this.l20 = tU.p.Zero(), this.l21 = tU.p.Zero(), this.l22 = tU.p.Zero()
      }
      addLight(UU, uU, FU) {
        tU.m.tL[0].set(uU.r, uU.g, uU.b);
        const aU = tU.m.tL[0],
          gU = tU.m.tL[1];
        aU.scaleToRef(FU, gU), gU.scaleToRef(pU(0, UU), tU.m.tL[2]), this.l00.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(1, UU), tU.m.tL[2]), this.l1_1.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(2, UU), tU.m.tL[2]), this.l10.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(3, UU), tU.m.tL[2]), this.l11.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(4, UU), tU.m.tL[2]), this.l2_2.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(5, UU), tU.m.tL[2]), this.l2_1.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(6, UU), tU.m.tL[2]), this.l20.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(7, UU), tU.m.tL[2]), this.l21.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(8, UU), tU.m.tL[2]), this.l22.addInPlace(tU.m.tL[2])
      }
      scaleInPlace(UU) {
        this.l00.scaleInPlace(UU), this.l1_1.scaleInPlace(UU), this.l10.scaleInPlace(UU), this.l11.scaleInPlace(UU), this.l2_2.scaleInPlace(UU), this.l2_1.scaleInPlace(UU), this.l20.scaleInPlace(UU), this.l21.scaleInPlace(UU), this.l22.scaleInPlace(UU)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(nU[0]), this.l1_1.scaleInPlace(nU[1]), this.l10.scaleInPlace(nU[2]), this.l11.scaleInPlace(nU[3]), this.l2_2.scaleInPlace(nU[4]), this.l2_1.scaleInPlace(nU[5]), this.l20.scaleInPlace(nU[6]), this.l21.scaleInPlace(nU[7]), this.l22.scaleInPlace(nU[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(aU[0]), this.l1_1.scaleInPlace(aU[1]), this.l10.scaleInPlace(aU[2]), this.l11.scaleInPlace(aU[3]), this.l2_2.scaleInPlace(aU[4]), this.l2_1.scaleInPlace(aU[5]), this.l20.scaleInPlace(aU[6]), this.l21.scaleInPlace(aU[7]), this.l22.scaleInPlace(aU[8])
      }
      updateFromArray(UU) {
        return tU.p.FromArrayToRef(UU[0], 0, this.l00), tU.p.FromArrayToRef(UU[1], 0, this.l1_1), tU.p.FromArrayToRef(UU[2], 0, this.l10), tU.p.FromArrayToRef(UU[3], 0, this.l11), tU.p.FromArrayToRef(UU[4], 0, this.l2_2), tU.p.FromArrayToRef(UU[5], 0, this.l2_1), tU.p.FromArrayToRef(UU[6], 0, this.l20), tU.p.FromArrayToRef(UU[7], 0, this.l21), tU.p.FromArrayToRef(UU[8], 0, this.l22), this
      }
      updateFromFloatsArray(UU) {
        return tU.p.FromFloatsToRef(UU[0], UU[1], UU[2], this.l00), tU.p.FromFloatsToRef(UU[3], UU[4], UU[5], this.l1_1), tU.p.FromFloatsToRef(UU[6], UU[7], UU[8], this.l10), tU.p.FromFloatsToRef(UU[9], UU[10], UU[11], this.l11), tU.p.FromFloatsToRef(UU[12], UU[13], UU[14], this.l2_2), tU.p.FromFloatsToRef(UU[15], UU[16], UU[17], this.l2_1), tU.p.FromFloatsToRef(UU[18], UU[19], UU[20], this.l20), tU.p.FromFloatsToRef(UU[21], UU[22], UU[23], this.l21), tU.p.FromFloatsToRef(UU[24], UU[25], UU[26], this.l22), this
      }
      static FromArray(UU) {
        return (new NU).updateFromArray(UU)
      }
      static FromPolynomial(UU) {
        const uU = new NU;
        return uU.l00 = UU.xx.scale(.376127).add(UU.yy.scale(.376127)).add(UU.zz.scale(.376126)), uU.l1_1 = UU.y.scale(.977204), uU.l10 = UU.z.scale(.977204), uU.l11 = UU.x.scale(.977204), uU.l2_2 = UU.xy.scale(1.16538), uU.l2_1 = UU.yz.scale(1.16538), uU.l20 = UU.zz.scale(1.34567).subtract(UU.xx.scale(.672834)).subtract(UU.yy.scale(.672834)), uU.l21 = UU.zx.scale(1.16538), uU.l22 = UU.xx.scale(1.16538).subtract(UU.yy.scale(1.16538)), uU.l1_1.scaleInPlace(-1), uU.l11.scaleInPlace(-1), uU.l2_1.scaleInPlace(-1), uU.l21.scaleInPlace(-1), uU.scaleInPlace(Math.PI), uU
      }
    }
    class dU {
      constructor() {
        this.x = tU.p.Zero(), this.y = tU.p.Zero(), this.z = tU.p.Zero(), this.xx = tU.p.Zero(), this.yy = tU.p.Zero(), this.zz = tU.p.Zero(), this.xy = tU.p.Zero(), this.yz = tU.p.Zero(), this.zx = tU.p.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = NU.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(UU) {
        tU.m.tL[0].lFU(UU.r, UU.g, UU.b);
        const uU = tU.m.tL[0];
        this.xx.addInPlace(uU), this.yy.addInPlace(uU), this.zz.addInPlace(uU)
      }
      scaleInPlace(UU) {
        this.x.scaleInPlace(UU), this.y.scaleInPlace(UU), this.z.scaleInPlace(UU), this.xx.scaleInPlace(UU), this.yy.scaleInPlace(UU), this.zz.scaleInPlace(UU), this.yz.scaleInPlace(UU), this.zx.scaleInPlace(UU), this.xy.scaleInPlace(UU)
      }
      updateFromHarmonics(UU) {
        return this._harmonics = UU, this.x.XM(UU.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.XM(UU.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.XM(UU.l10), this.z.scaleInPlace(1.02333), this.xx.XM(UU.l00), tU.m.tL[0].XM(UU.l20).scaleInPlace(.247708), tU.m.tL[1].XM(UU.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).ddU(tU.m.tL[0]).addInPlace(tU.m.tL[1]), this.yy.XM(UU.l00), this.yy.scaleInPlace(.886277).ddU(tU.m.tL[0]).ddU(tU.m.tL[1]), this.zz.XM(UU.l00), tU.m.tL[0].XM(UU.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(tU.m.tL[0]), this.yz.XM(UU.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.XM(UU.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.XM(UU.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(UU) {
        return (new dU).updateFromHarmonics(UU)
      }
      static FromArray(UU) {
        const uU = new dU;
        return tU.p.FromArrayToRef(UU[0], 0, uU.x), tU.p.FromArrayToRef(UU[1], 0, uU.y), tU.p.FromArrayToRef(UU[2], 0, uU.z), tU.p.FromArrayToRef(UU[3], 0, uU.xx), tU.p.FromArrayToRef(UU[4], 0, uU.yy), tU.p.FromArrayToRef(UU[5], 0, uU.zz), tU.p.FromArrayToRef(UU[6], 0, uU.yz), tU.p.FromArrayToRef(UU[7], 0, uU.zx), tU.p.FromArrayToRef(UU[8], 0, uU.xy), uU
      }
    }
  },
  44211: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => SU,
      g: () => jU
    });
    var tU = FU(43768),
      aU = FU(40427),
      gU = FU(40401),
      pU = FU(43903),
      nU = FU(44188),
      NU = FU(44219),
      dU = FU(43899),
      AU = FU(44078),
      oU = FU(43897);
    class WU {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new gU.p(0, 0, 0), this._diffPositionForCollisions = new gU.p(0, 0, 0), this._collisionResponse = !0
      }
    }
    var KU, xU, LU, eU = FU(43658),
      bU = FU(43832),
      qU = FU(44086),
      CU = FU(40516),
      vU = FU(40409),
      iU = FU(43986),
      sU = FU(42047),
      GU = FU(43775),
      PU = FU(43673),
      hU = FU(40440);

    function EU(UU, uU) {
      return UU - Math.floor(UU / uU) * uU
    }

    function yU(UU, uU, FU) {
      UU instanceof Float32Array ? gU.e.FromArrayToRef(UU, uU, FU) : FU.lFU((0, bU.b)(UU[uU]), (0, bU.b)(UU[uU + 1]), (0, bU.b)(UU[uU + 2]), (0, bU.b)(UU[uU + 3]), (0, bU.b)(UU[uU + 4]), (0, bU.b)(UU[uU + 5]), (0, bU.b)(UU[uU + 6]), (0, bU.b)(UU[uU + 7]), (0, bU.b)(UU[uU + 8]), (0, bU.b)(UU[uU + 9]), (0, bU.b)(UU[uU + 10]), (0, bU.b)(UU[uU + 11]), (0, bU.b)(UU[uU + 12]), (0, bU.b)(UU[uU + 13]), (0, bU.b)(UU[uU + 14]), (0, bU.b)(UU[uU + 15]))
    }

    function cU(UU, uU, FU, tU, aU, nU, NU, dU, AU) {
      const oU = FU.texture,
        WU = oU?.getInternalTexture(),
        KU = WU?._bufferView;
      if (!(KU instanceof Float32Array) && !(KU instanceof Uint16Array)) return sU.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const xU = oU.getSize(),
        LU = function(UU, uU) {
          const FU = UU.y - UU.x + 1,
            tU = uU * UU.w / FU,
            aU = tU < 1 ? 0 : 1,
            gU = FU - aU;
          let pU = EU(tU - Math.floor(tU), 1) * gU;
          return pU = EU(pU + UU.z, gU), Math.floor(pU) + UU.x + aU
        }(tU, FU.time);
      if (!isFinite(LU) || LU < 0 || LU >= xU.height) return sU.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const eU = gU.m.tL[0],
        bU = gU.m.Matrix[0],
        qU = gU.m.Matrix[1],
        CU = LU * xU.width * 4,
        vU = uU === pU.n.NormalKind ? gU.p.TransformNormalFromFloatsToRef : gU.p.TransformCoordinatesFromFloatsToRef;
      for (let gU = 0, pU = 0; gU < UU.length; gU += 3, pU += 4) {
        let uU, FU;
        for (bU.reset(), uU = 0; uU < 4 && uU < AU; uU++) FU = nU[pU + uU], FU > 0 && (yU(KU, CU + 16 * Math.floor(aU[pU + uU]), qU), qU.scaleAndAddToRef(FU, bU));
        if (NU && dU)
          for (uU = 0; uU < 4 && uU + 4 < AU; uU++) FU = dU[pU + uU], FU > 0 && (yU(KU, CU + 16 * Math.floor(NU[pU + uU]), qU), qU.scaleAndAddToRef(FU, bU));
        vU(UU[gU], UU[gU + 1], UU[gU + 2], bU, eU), eU.toArray(UU, gU)
      }
      return !0
    }
    class zU {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = gU.p.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class JU {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new zU, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new WU, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let SU = (() => {
        var UU;
        let uU, WU = NU.e,
          KU = [];
        return UU = class extends WU {
          static get BILLBOARDMODE_NONE() {
            return NU.e.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return NU.e.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return NU.e.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return NU.e.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return NU.e.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return NU.e.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(UU) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = UU
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(UU) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = UU
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(UU) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = UU
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(UU) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = UU
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(UU) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = UU
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(UU) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== UU && (this._internalAbstractMeshDataInfo._morphTargetManager = UU, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(UU) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== UU && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = UU, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(UU) {
            return !!super._updateNonUniformScalingState(UU) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(UU) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = UU
          }
          set TW(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(UU)
          }
          set onCollisionPositionChange(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(UU)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(UU) {
            if (this._internalAbstractMeshDataInfo._visibility === UU) return;
            const uU = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = UU, (1 === uU && 1 !== UU || 1 !== uU && 1 === UU) && this._markSubMeshesAsDirty((UU => {
              UU.markAsMiscDirty(), UU.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(UU) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = UU
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(UU) {
            this._internalAbstractMeshDataInfo._renderingGroupId = UU
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(UU) {
            if (!Number.isInteger(UU) || UU < 0 || UU > 255 || 0 !== UU && 0 === (63 & UU)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = UU
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(UU) {
            this._setMaterial(UU)
          }
          _setMaterial(UU) {
            this._internalAbstractMeshDataInfo._material !== UU && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = UU, UU && UU.meshMap && (UU.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.LJ && (this.resetDrawCache(void 0, null == UU), this._unBindEffect()))
          }
          getMaterialForRenderPass(UU) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[UU]
          }
          setMaterialForRenderPass(UU, uU) {
            this.resetDrawCache(UU), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const FU = this._internalAbstractMeshDataInfo._materialForRenderPass[UU];
            FU?.meshMap?.[this.uniqueId] && (FU.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[UU] = uU, uU && uU.meshMap && (uU.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(UU) {
            this._internalAbstractMeshDataInfo._receiveShadows !== UU && (this._internalAbstractMeshDataInfo._receiveShadows = UU, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(UU) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== UU && (this._internalAbstractMeshDataInfo._hasVertexAlpha = UU, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(UU) {
            this._internalAbstractMeshDataInfo._useVertexColors !== UU && (this._internalAbstractMeshDataInfo._useVertexColors = UU, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(UU) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== UU && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = UU, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(UU) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== UU && (this._internalAbstractMeshDataInfo._numBoneInfluencers = UU, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(UU) {
            this._internalAbstractMeshDataInfo._applyFog !== UU && (this._internalAbstractMeshDataInfo._applyFog = UU, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(UU) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = UU
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(UU) {
            UU !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = UU, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(UU) ? -1 : UU
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = UU
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(UU) ? -1 : UU
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = UU
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(UU) {
            const uU = this._internalAbstractMeshDataInfo._skeleton;
            uU && uU.needInitialSkinMatrix && uU._unregisterMeshWithPoseMatrix(this), UU && UU.needInitialSkinMatrix && UU._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = UU, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(uU) {
            var FU;
            let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(uU, tU, !1), FU = this, this._internalAbstractMeshDataInfo = new JU, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = UU.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new aU.c, this.onCollisionPositionChangeObservable = new aU.c, this.onMaterialChangedObservable = new aU.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.oe = UU.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = CU.c.Red(), this.outlineWidth = .02, this.overlayColor = CU.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.FL = !1, this.gL = !1, this.actionManager = null, this.ellipsoid = new gU.p(.5, 1, .5), this.ellipsoidOffset = new gU.p(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new CU.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                fY: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new aU.c, this._onCollisionPositionChange = function(UU, uU) {
                let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                uU.subtractToRef(FU._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, FU._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), FU._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > PU.b.CollisionsEpsilon && FU.position.addInPlace(FU._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), tU && FU.onCollideObservable.notifyObservers(tU), FU.onCollisionPositionChangeObservable.notifyObservers(FU.position)
              }, tU = this.vY(), this.layerMask = tU.defaultRenderableLayerMask, tU.npU(this), this._resyncLightSources(), this._uniformBuffer = new oU.b(this.vY().uL(), void 0, void 0, uU, !this.vY().uL().isWebGPU), this._buildUniformLayout(), tU.performancePriority) {
              case 2:
                this.gL = !0;
              case 1:
                this.FL = !0, this.oe = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(UU) {
            const uU = this._uniformBuffer;
            uU.cFU("world", UU), uU.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), uU.update()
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
          toString(UU) {
            let uU = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            uU += ", # of submeshes: " + (this.LJ ? this.LJ.length : 0);
            const FU = this._internalAbstractMeshDataInfo._skeleton;
            return FU && (uU += ", skeleton: " + FU.name), UU && (uU += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], uU += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.fY ? "YES" : "NO")), uU
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== NU.e.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(UU) {
            let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (uU || this.actionManager.isRecursive)) {
              if (!UU) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(UU)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(UU, !1) : null
          }
          _releaseRenderPassId(UU) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.LJ) {
              for (const UU of this.LJ) UU._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const UU of this.vY().lights) UU.isEnabled() && UU.canAffectMesh(this) && this._lightSources.push(UU);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(UU) {
            const uU = UU.isEnabled() && UU.canAffectMesh(this),
              FU = this._lightSources.indexOf(UU);
            let tU = !1;
            if (-1 === FU) {
              if (!uU) return;
              this._lightSources.push(UU)
            } else {
              if (uU) return;
              tU = !0, this._lightSources.splice(FU, 1)
            }
            this._markSubMeshesAsLightDirty(tU)
          }
          _unBindEffect() {
            for (const UU of this.LJ) UU.setEffect(null)
          }
          _removeLightSource(UU, uU) {
            const FU = this._lightSources.indexOf(UU); - 1 !== FU && (this._lightSources.splice(FU, 1), this._markSubMeshesAsLightDirty(uU))
          }
          _markSubMeshesAsDirty(UU) {
            if (this.LJ)
              for (const uU of this.LJ)
                for (let FU = 0; FU < uU._drawWrappers.length; ++FU) {
                  const tU = uU._drawWrappers[FU];
                  tU && tU.defines && tU.defines.markAllAsDirty && UU(tU.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((uU => uU.markAsLightDirty(UU)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((UU => UU.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((UU => UU.markAsMiscDirty()))
          }
          SaU(UU) {
            return this._currentRenderId = Number.MAX_VALUE, super.SaU(UU), this._isDirty = !0, this
          }
          resetDrawCache(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.LJ)
              for (const FU of this.LJ) FU.resetDrawCache(UU, uU)
          }
          get isBlocked() {
            return !1
          }
          getLOD(UU) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          WpU() {
            return null
          }
          getVerticesData(UU) {
            return null
          }
          setVerticesData(UU, uU, FU, tU) {
            return this
          }
          updateVerticesData(UU, uU, FU, tU) {
            return this
          }
          setIndices(UU, uU) {
            return this
          }
          isVerticesDataPresent(UU) {
            return !1
          }
          nD() {
            return this._masterMesh ? this._masterMesh.nD() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.nD()
          }
          setBoundingInfo(UU) {
            return this._boundingInfo = UU, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(UU, uU, FU) {
            return this._boundingInfo = new AU.e(UU, uU, FU), this._boundingInfo
          }
          normalizeToUnitCube() {
            let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(UU, uU, FU)
          }
          get useBones() {
            return this.skeleton && this.vY().skeletonsEnabled && this.isVerticesDataPresent(pU.n.MatricesIndicesKind) && this.isVerticesDataPresent(pU.n.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(UU) {}
          _activate(UU, uU) {
            return this._renderId = UU, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === NU.e.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get JY() {
            return !1
          }
          get QdU() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(UU, uU, FU) {
            return this.position.addInPlace(this.calcMovePOV(UU, uU, FU)), this
          }
          calcMovePOV(UU, uU, FU) {
            const tU = new gU.e;
            (this.rotationQuaternion ? this.rotationQuaternion : gU.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(tU);
            const aU = gU.p.Zero(),
              pU = this.definedFacingForward ? -1 : 1;
            return gU.p.TransformCoordinatesFromFloatsToRef(UU * pU, uU, FU * pU, tU, aU), aU
          }
          rotatePOV(UU, uU, FU) {
            return this.rotation.addInPlace(this.calcRotatePOV(UU, uU, FU)), this
          }
          calcRotatePOV(UU, uU, FU) {
            const tU = this.definedFacingForward ? 1 : -1;
            return new gU.p(UU * tU, uU, FU * tU)
          }
          _refreshBoundingInfo(UU, uU) {
            if (UU) {
              const FU = (0, qU.f)(UU, 0, this.getTotalVertices(), uU);
              this._boundingInfo ? this._boundingInfo.reConstruct(FU.minimum, FU.maximum) : this._boundingInfo = new AU.e(FU.minimum, FU.maximum)
            }
            if (this.LJ)
              for (let FU = 0; FU < this.LJ.length; FU++) this.LJ[FU].refreshBoundingInfo(UU);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(UU) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(UU.minimum, UU.maximum) : this._boundingInfo = new AU.e(UU.minimum, UU.maximum), this.LJ)
              for (let uU = 0; uU < this.LJ.length; uU++) this.LJ[uU].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(UU, uU, FU, tU, aU, nU, NU) {
            ! function(UU, uU, FU, tU, aU, nU, NU) {
              const dU = gU.m.tL[0],
                AU = gU.m.Matrix[0],
                oU = gU.m.Matrix[1],
                WU = uU === pU.n.NormalKind ? gU.p.TransformNormalFromFloatsToRef : gU.p.TransformCoordinatesFromFloatsToRef;
              for (let pU = 0, KU = 0; pU < UU.length; pU += 3, KU += 4) {
                let uU, xU;
                for (AU.reset(), uU = 0; uU < 4; uU++) xU = aU[KU + uU], xU > 0 && (gU.e.FromFloat32ArrayToRefScaled(FU, Math.floor(16 * tU[KU + uU]), xU, oU), AU.addToSelf(oU));
                if (nU && NU)
                  for (uU = 0; uU < 4; uU++) xU = NU[KU + uU], xU > 0 && (gU.e.FromFloat32ArrayToRefScaled(FU, Math.floor(16 * nU[KU + uU]), xU, oU), AU.addToSelf(oU));
                WU(UU[pU], UU[pU + 1], UU[pU + 2], AU, dU), dU.toArray(UU, pU)
              }
            }(UU, uU, FU, tU, aU, nU, NU)
          }
          _getData(uU, FU) {
            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.n.PositionKind;
            const aU = uU.cache,
              nU = UU => {
                if (aU) {
                  const uU = aU._vertexData || (aU._vertexData = {});
                  return uU[UU] || this.copyVerticesData(UU, uU), uU[UU]
                }
                return this.getVerticesData(UU)
              };
            if (FU || (FU = nU(tU)), !FU) return null;
            aU ? (aU._outputData ? aU._outputData.set(FU) : aU._outputData = new Float32Array(FU), FU = aU._outputData) : (uU.applyMorph && this.morphTargetManager || uU.applySkeleton && this.skeleton || uU.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (FU = FU.slice()), uU.applyMorph && this.morphTargetManager && function(UU, uU, FU) {
              let tU;
              switch (uU) {
                case pU.n.PositionKind:
                  tU = UU => UU.getPositions();
                  break;
                case pU.n.NormalKind:
                  tU = UU => UU.getNormals();
                  break;
                case pU.n.TangentKind:
                  tU = UU => UU.getTangents();
                  break;
                case pU.n.UVKind:
                  tU = UU => UU.getUVs();
                  break;
                case pU.n.UV2Kind:
                  tU = UU => UU.getUV2s();
                  break;
                case pU.n.ColorKind:
                  tU = UU => UU.getColors();
                  break;
                default:
                  return
              }
              for (let aU = 0; aU < UU.length; aU++) {
                let uU = UU[aU];
                for (let gU = 0; gU < FU.numTargets; gU++) {
                  const pU = FU.getTarget(gU),
                    nU = pU.influence;
                  if (0 !== nU) {
                    const FU = tU(pU);
                    FU && (uU += (FU[aU] - UU[aU]) * nU)
                  }
                }
                UU[aU] = uU
              }
            }(FU, tU, this.morphTargetManager);
            const NU = this.bakedVertexAnimationManager;
            let dU = !1;
            if (uU.applyBakedVertexAnimation && NU?.isEnabled) {
              const UU = nU(pU.n.MatricesIndicesKind),
                aU = nU(pU.n.MatricesWeightsKind);
              if (aU && UU) {
                const gU = this.numBoneInfluencers > 4,
                  AU = gU ? nU(pU.n.MatricesIndicesExtraKind) : null,
                  oU = gU ? nU(pU.n.MatricesWeightsExtraKind) : null;
                dU = cU(FU, tU, NU, uU.bakedVertexAnimationSettings ?? NU.animationParameters, UU, aU, AU, oU, this.numBoneInfluencers)
              }
            }
            if (!dU && uU.applySkeleton && this.skeleton) {
              const uU = nU(pU.n.MatricesIndicesKind),
                aU = nU(pU.n.MatricesWeightsKind);
              if (aU && uU) {
                const gU = this.numBoneInfluencers > 4,
                  NU = gU ? nU(pU.n.MatricesIndicesExtraKind) : null,
                  dU = gU ? nU(pU.n.MatricesWeightsExtraKind) : null,
                  AU = this.skeleton.getTransformMatrices(this);
                UU._ApplySkeleton(FU, tU, AU, uU, aU, NU, dU)
              }
            }
            if (!1 !== uU.updatePositionsArray && tU === pU.n.PositionKind) {
              const UU = this._internalAbstractMeshDataInfo._positions || [],
                uU = UU.length;
              if (UU.length = FU.length / 3, uU < UU.length)
                for (let FU = uU; FU < UU.length; FU++) UU[FU] = new gU.p;
              for (let tU = 0, aU = 0; tU < UU.length; tU++, aU += 3) UU[tU].lFU(FU[aU], FU[aU + 1], FU[aU + 2]);
              this._internalAbstractMeshDataInfo._positions = UU
            }
            return FU
          }
          getNormalsData() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: UU,
              applyMorph: uU,
              updatePositionsArray: !1
            }, null, pU.n.NormalKind)
          }
          sUU() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: UU,
              applyMorph: uU,
              updatePositionsArray: !1
            }, FU, pU.n.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new AU.e(gU.p.Zero(), gU.p.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(UU) {
            if (!this.LJ) return this;
            const uU = this.LJ.length;
            for (let FU = 0; FU < uU; FU++) {
              const tU = this.LJ[FU];
              (uU > 1 || !tU.IsGlobal) && tU.updateBoundingInfo(UU)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.gL || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(UU) {
            return this.nD().isInFrustum(UU, this.cullingStrategy)
          }
          isCompletelyInFrustum(UU) {
            return this.nD().isCompletelyInFrustum(UU)
          }
          JdU(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FU = arguments.length > 2 ? arguments[2] : void 0;
            const tU = this.nD(),
              aU = UU.nD();
            if (tU.intersects(aU, uU)) return !0;
            if (FU)
              for (const gU of this.getChildMeshes())
                if (gU.JdU(UU, uU, !0)) return !0;
            return !1
          }
          intersectsPoint(UU) {
            return this.nD().intersectsPoint(UU)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(UU) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = UU
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(UU) {
            let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const FU = this.vY().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = FU.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, FU.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, UU, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, uU), this
          }
          _collideForSubMesh(UU, uU, FU) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!UU._lastColliderWorldVertices || !UU._lastColliderTransformMatrix.equals(uU)) {
              UU._lastColliderTransformMatrix = uU.clone(), UU._lastColliderWorldVertices = [], UU._trianglePlanes = [];
              const FU = UU.verticesStart,
                tU = UU.verticesStart + UU.verticesCount;
              for (let aU = FU; aU < tU; aU++) UU._lastColliderWorldVertices.push(gU.p.TransformCoordinates(this._positions[aU], uU))
            }
            return FU._collide(UU._trianglePlanes, UU._lastColliderWorldVertices, this.WpU(), UU.indexStart, UU.indexStart + UU.indexCount, UU.verticesStart, !!UU.pL(), this, this._shouldConvertRHS(), 7 === UU.pL()?.fillMode), this
          }
          _processCollisionsForSubMeshes(UU, uU) {
            const FU = this._scene.getCollidingSubMeshCandidates(this, UU),
              tU = FU.length;
            for (let aU = 0; aU < tU; aU++) {
              const gU = FU.data[aU];
              tU > 1 && !gU._checkCollision(UU) || this._collideForSubMesh(gU, uU, UU)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(UU) {
            if (!this.nD()._checkCollision(UU)) return this;
            const uU = gU.m.Matrix[0],
              FU = gU.m.Matrix[1];
            return gU.e.ScalingToRef(1 / UU._radius.x, 1 / UU._radius.y, 1 / UU._radius.z, uU), this.worldMatrixFromCache.multiplyToRef(uU, FU), this._processCollisionsForSubMeshes(UU, FU), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(UU, uU, FU) {
            let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aU = arguments.length > 4 ? arguments[4] : void 0,
              pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const nU = new dU.b,
              NU = this.getClassName(),
              AU = "InstancedLinesMesh" === NU || "LinesMesh" === NU || "GreasedLineMesh" === NU ? this.intersectionThreshold : 0,
              oU = this.nD();
            if (!this.LJ) return nU;
            if (!pU && (!UU.intersectsSphere(oU.KdU, AU) || !UU.intersectsBox(oU.boundingBox, AU))) return nU;
            if (tU) return nU.hit = !pU, nU.pickedMesh = pU ? null : this, nU.distance = pU ? 0 : gU.p.Distance(UU.origin, oU.KdU.center), nU.subMeshId = 0, nU;
            if (!this._generatePointsArray()) return nU;
            let WU = null;
            const KU = this._scene.getIntersectingSubMeshCandidates(this, UU),
              xU = KU.length;
            let LU = !1;
            for (let gU = 0; gU < xU; gU++) {
              const UU = KU.data[gU].pL();
              if (UU && (7 == UU.fillMode || 0 == UU.fillMode || 1 == UU.fillMode || 2 == UU.fillMode || 4 == UU.fillMode)) {
                LU = !0;
                break
              }
            }
            if (!LU) return nU.hit = !0, nU.pickedMesh = this, nU.distance = gU.p.Distance(UU.origin, oU.KdU.center), nU.subMeshId = -1, nU;
            for (let gU = 0; gU < xU; gU++) {
              const tU = KU.data[gU];
              if (xU > 1 && !pU && !tU.canIntersects(UU)) continue;
              const aU = tU.intersects(UU, this._positions, this.WpU(), uU, FU);
              if (aU && (uU || !WU || aU.distance < WU.distance) && (WU = aU, WU.subMeshId = tU._id, WU._internalSubMeshId = gU, uU)) break
            }
            if (WU) {
              const uU = aU ?? this.getWorldMatrix(),
                FU = gU.m.tL[0],
                tU = gU.m.tL[1];
              gU.p.TransformCoordinatesToRef(UU.origin, uU, FU), UU.direction.scaleToRef(WU.distance, tU);
              const pU = gU.p.TransformNormal(tU, uU).addInPlace(FU);
              return nU.hit = !0, nU.distance = gU.p.Distance(FU, pU), nU.pickedPoint = pU, nU.pickedMesh = this, nU.bu = WU.bu || 0, nU.bv = WU.bv || 0, nU.subMeshFaceId = WU.faceId, nU.faceId = WU.faceId + KU.data[WU._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), nU.subMeshId = WU.subMeshId, nU
            }
            return nU
          }
          clone(UU, uU, FU) {
            return null
          }
          releaseSubMeshes() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.LJ)
              for (; this.LJ.length;) this.LJ[0].dispose(UU);
            else this.LJ = [];
            return this
          }
          dispose(UU) {
            let uU, FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const tU = this.vY();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), tU.freeActiveMeshes(), tU.freeRenderingGroups(), tU.renderingManager.maintainStateBetweenFrames && tU.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((UU => UU !== this && UU.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), uU = 0; uU < this._intersectionsInProgress.length; uU++) {
              const UU = this._intersectionsInProgress[uU],
                FU = UU._intersectionsInProgress.indexOf(this);
              UU._intersectionsInProgress.splice(FU, 1)
            }
            this._intersectionsInProgress.length = 0;
            const aU = tU.lights;
            for (const pU of aU) {
              let UU = pU.includedOnlyMeshes.indexOf(this); - 1 !== UU && pU.includedOnlyMeshes.splice(UU, 1), UU = pU.excludedMeshes.indexOf(this), -1 !== UU && pU.excludedMeshes.splice(UU, 1);
              const uU = pU.getShadowGenerators();
              if (uU) {
                const FU = uU.values();
                for (let uU = FU.next(); !0 !== uU.done; uU = FU.next()) {
                  const FU = uU.value.getShadowMap();
                  FU && FU.renderList && (UU = FU.renderList.indexOf(this), -1 !== UU && FU.renderList.splice(UU, 1))
                }
              }
            }
            this.releaseSubMeshes(tU._isDisposing);
            const gU = tU.uL();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, gU.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), gU.wipeCaches(), tU.VY(this), this._parentContainer) {
              const UU = this._parentContainer.meshes.indexOf(this);
              UU > -1 && this._parentContainer.meshes.splice(UU, 1), this._parentContainer = null
            }
            if (FU && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !UU)
              for (uU = 0; uU < tU.bJ.length; uU++) tU.bJ[uU].emitter === this && (tU.bJ[uU].dispose(), uU--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(UU, FU)
          }
          _initFacetData() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            UU.facetNormals || (UU.facetNormals = []), UU.facetPositions || (UU.facetPositions = []), UU.facetPartitioning || (UU.facetPartitioning = new Array), UU.facetNb = this.WpU().length / 3 | 0, UU.partitioningSubdivisions = UU.partitioningSubdivisions ? UU.partitioningSubdivisions : 10, UU.partitioningBBoxRatio = UU.partitioningBBoxRatio ? UU.partitioningBBoxRatio : 1.01;
            for (let uU = 0; uU < UU.facetNb; uU++) UU.facetNormals[uU] = gU.p.Zero(), UU.facetPositions[uU] = gU.p.Zero();
            return UU.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            UU.facetDataEnabled || this._initFacetData();
            const uU = this.getVerticesData(pU.n.PositionKind),
              FU = this.WpU(),
              tU = this.getVerticesData(pU.n.NormalKind)?.slice(),
              aU = this.nD();
            if (UU.facetDepthSort && !UU.facetDepthSortEnabled) {
              if (UU.facetDepthSortEnabled = !0, FU instanceof Uint16Array) UU.depthSortedIndices = new Uint16Array(FU);
              else if (FU instanceof Uint32Array) UU.depthSortedIndices = new Uint32Array(FU);
              else {
                let uU = !1;
                for (let UU = 0; UU < FU.length; UU++)
                  if (FU[UU] > 65535) {
                    uU = !0;
                    break
                  } UU.depthSortedIndices = uU ? new Uint32Array(FU) : new Uint16Array(FU)
              }
              if (UU.facetDepthSortFunction = function(UU, uU) {
                  return uU.sqDistance - UU.sqDistance
                }, !UU.facetDepthSortFrom) {
                const uU = this.vY().activeCamera;
                UU.facetDepthSortFrom = uU ? uU.position : gU.p.Zero()
              }
              UU.depthSortedFacets = [];
              for (let uU = 0; uU < UU.facetNb; uU++) {
                const FU = {
                  ind: 3 * uU,
                  sqDistance: 0
                };
                UU.depthSortedFacets.push(FU)
              }
              UU.invertedMatrix = gU.e.Identity(), UU.facetDepthSortOrigin = gU.p.Zero()
            }
            UU.bbSize.x = aU.maximum.x - aU.minimum.x > vU.d ? aU.maximum.x - aU.minimum.x : vU.d, UU.bbSize.y = aU.maximum.y - aU.minimum.y > vU.d ? aU.maximum.y - aU.minimum.y : vU.d, UU.bbSize.z = aU.maximum.z - aU.minimum.z > vU.d ? aU.maximum.z - aU.minimum.z : vU.d;
            let NU = UU.bbSize.x > UU.bbSize.y ? UU.bbSize.x : UU.bbSize.y;
            if (NU = NU > UU.bbSize.z ? NU : UU.bbSize.z, UU.subDiv.max = UU.partitioningSubdivisions, UU.subDiv.X = Math.floor(UU.subDiv.max * UU.bbSize.x / NU), UU.subDiv.Y = Math.floor(UU.subDiv.max * UU.bbSize.y / NU), UU.subDiv.Z = Math.floor(UU.subDiv.max * UU.bbSize.z / NU), UU.subDiv.X = UU.subDiv.X < 1 ? 1 : UU.subDiv.X, UU.subDiv.Y = UU.subDiv.Y < 1 ? 1 : UU.subDiv.Y, UU.subDiv.Z = UU.subDiv.Z < 1 ? 1 : UU.subDiv.Z, UU.facetParameters.facetNormals = this.getFacetLocalNormals(), UU.facetParameters.facetPositions = this.getFacetLocalPositions(), UU.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), UU.facetParameters.bInfo = aU, UU.facetParameters.bbSize = UU.bbSize, UU.facetParameters.subDiv = UU.subDiv, UU.facetParameters.ratio = this.partitioningBBoxRatio, UU.facetParameters.depthSort = UU.facetDepthSort, UU.facetDepthSort && UU.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(UU.invertedMatrix), gU.p.TransformCoordinatesToRef(UU.facetDepthSortFrom, UU.invertedMatrix, UU.facetDepthSortOrigin), UU.facetParameters.distanceTo = UU.facetDepthSortOrigin), UU.facetParameters.depthSortedFacets = UU.depthSortedFacets, tU && nU.e.ComputeNormals(uU, FU, tU, UU.facetParameters), UU.facetDepthSort && UU.facetDepthSortEnabled) {
              UU.depthSortedFacets.sort(UU.facetDepthSortFunction);
              const uU = UU.depthSortedIndices.length / 3 | 0;
              for (let tU = 0; tU < uU; tU++) {
                const uU = UU.depthSortedFacets[tU].ind;
                UU.depthSortedIndices[3 * tU] = FU[uU], UU.depthSortedIndices[3 * tU + 1] = FU[uU + 1], UU.depthSortedIndices[3 * tU + 2] = FU[uU + 2]
              }
              this.updateIndices(UU.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            return UU.facetNormals || this.updateFacetData(), UU.facetNormals
          }
          getFacetLocalPositions() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            return UU.facetPositions || this.updateFacetData(), UU.facetPositions
          }
          getFacetLocalPartitioning() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            return UU.facetPartitioning || this.updateFacetData(), UU.facetPartitioning
          }
          getFacetPosition(UU) {
            const uU = gU.p.Zero();
            return this.getFacetPositionToRef(UU, uU), uU
          }
          getFacetPositionToRef(UU, uU) {
            const FU = this.getFacetLocalPositions()[UU],
              tU = this.getWorldMatrix();
            return gU.p.TransformCoordinatesToRef(FU, tU, uU), this
          }
          getFacetNormal(UU) {
            const uU = gU.p.Zero();
            return this.getFacetNormalToRef(UU, uU), uU
          }
          getFacetNormalToRef(UU, uU) {
            const FU = this.getFacetLocalNormals()[UU];
            return gU.p.TransformNormalToRef(FU, this.getWorldMatrix(), uU), this
          }
          getFacetsAtLocalCoordinates(UU, uU, FU) {
            const tU = this.nD(),
              aU = this._internalAbstractMeshDataInfo._facetData,
              gU = Math.floor((UU - tU.minimum.x * aU.partitioningBBoxRatio) * aU.subDiv.X * aU.partitioningBBoxRatio / aU.bbSize.x),
              pU = Math.floor((uU - tU.minimum.y * aU.partitioningBBoxRatio) * aU.subDiv.Y * aU.partitioningBBoxRatio / aU.bbSize.y),
              nU = Math.floor((FU - tU.minimum.z * aU.partitioningBBoxRatio) * aU.subDiv.Z * aU.partitioningBBoxRatio / aU.bbSize.z);
            return gU < 0 || gU > aU.subDiv.max || pU < 0 || pU > aU.subDiv.max || nU < 0 || nU > aU.subDiv.max ? null : aU.facetPartitioning[gU + aU.subDiv.max * pU + aU.subDiv.max * aU.subDiv.max * nU]
          }
          getClosestFacetAtCoordinates(UU, uU, FU, tU) {
            let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const nU = this.getWorldMatrix(),
              NU = gU.m.Matrix[5];
            nU.invertToRef(NU);
            const dU = gU.m.tL[8];
            gU.p.TransformCoordinatesFromFloatsToRef(UU, uU, FU, NU, dU);
            const AU = this.getClosestFacetAtLocalCoordinates(dU.x, dU.y, dU.z, tU, aU, pU);
            return tU && gU.p.TransformCoordinatesFromFloatsToRef(tU.x, tU.y, tU.z, nU, tU), AU
          }
          getClosestFacetAtLocalCoordinates(UU, uU, FU, tU) {
            let aU, gU, pU, nU, NU, dU, AU, oU, WU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              KU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              xU = null;
            const LU = this.getFacetLocalPositions(),
              eU = this.getFacetLocalNormals(),
              bU = this.getFacetsAtLocalCoordinates(UU, uU, FU);
            if (!bU) return null;
            let qU, CU, vU, iU, sU = Number.MAX_VALUE;
            for (let GU = 0; GU < bU.length; GU++) CU = bU[GU], vU = eU[CU], iU = LU[CU], nU = (UU - iU.x) * vU.x + (uU - iU.y) * vU.y + (FU - iU.z) * vU.z, (!WU || WU && KU && nU >= 0 || WU && !KU && nU <= 0) && (nU = vU.x * iU.x + vU.y * iU.y + vU.z * iU.z, NU = -(vU.x * UU + vU.y * uU + vU.z * FU - nU) / (vU.x * vU.x + vU.y * vU.y + vU.z * vU.z), dU = UU + vU.x * NU, AU = uU + vU.y * NU, oU = FU + vU.z * NU, aU = dU - UU, gU = AU - uU, pU = oU - FU, qU = aU * aU + gU * gU + pU * pU, qU < sU && (sU = qU, xU = CU, tU && (tU.x = dU, tU.y = AU, tU.z = oU)));
            return xU
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const UU = this._internalAbstractMeshDataInfo._facetData;
            return UU.facetDataEnabled && (UU.facetDataEnabled = !1, UU.facetPositions = [], UU.facetNormals = [], UU.facetPartitioning = new Array, UU.facetParameters = {}, UU.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(UU, uU) {
            return this
          }
          createNormals(UU) {
            const uU = this.getVerticesData(pU.n.PositionKind),
              FU = this.WpU();
            let tU;
            return tU = this.isVerticesDataPresent(pU.n.NormalKind) ? this.getVerticesData(pU.n.NormalKind) : [], nU.e.ComputeNormals(uU, FU, tU, {
              useRightHandedSystem: this.vY().useRightHandedSystem
            }), this.setVerticesData(pU.n.NormalKind, tU, UU), this
          }
          async optimizeIndicesAsync() {
            const UU = this.WpU();
            if (!UU) return this;
            const {
              OptimizeIndices: uU
            } = await FU.e(704).then((() => FU(57627)));
            return uU(UU), this.setIndices(UU, this.getTotalVertices()), this
          }
          alignWithNormal(UU, uU) {
            uU || (uU = iU.c.Y);
            const FU = gU.m.tL[0],
              tU = gU.m.tL[1];
            return gU.p.CrossToRef(uU, UU, tU), gU.p.CrossToRef(UU, tU, FU), this.rotationQuaternion ? gU.h.RotationQuaternionFromAxisToRef(FU, UU, tU, this.rotationQuaternion) : gU.p.RotationFromAxisToRef(FU, UU, tU, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, eU.i)("EdgesRenderer")
          }
          enableEdgesRendering(UU, uU, FU) {
            throw (0, eU.i)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.bJ.filter((UU => UU.emitter === this))
          }
        }, (() => {
          const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(WU[Symbol.metadata] ?? null) : void 0;
          uU = [GU.i.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, tU.j)(UU, null, uU, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: UU => "_ApplySkeleton" in UU,
              get: UU => UU._ApplySkeleton
            },
            metadata: FU
          }, null, KU), FU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FU
          })
        })(), UU.OCCLUSION_TYPE_NONE = ((0, tU.l)(UU, KU), 0), UU.OCCLUSION_TYPE_OPTIMISTIC = 1, UU.OCCLUSION_TYPE_STRICT = 2, UU.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, UU.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, UU.CULLINGSTRATEGY_STANDARD = 0, UU.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, UU.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, UU.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, UU.DefaultIsPickable = !0, UU
      })(),
      ZU = !1;

    function jU() {
      ZU || (ZU = !0, (0, hU.f)("BABYLON.AbstractMesh", SU))
    }(KU = SU.prototype).createOrUpdateSubmeshesOctree ?? (KU.createOrUpdateSubmeshesOctree = (0, eU.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (xU = SU.prototype).getPhysicsImpostor ?? (xU.getPhysicsImpostor = (0, eU.g)("AbstractMesh", "getPhysicsImpostor")), (LU = SU.prototype).setPhysicsLinkWith ?? (LU.setPhysicsLinkWith = (0, eU.g)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(SU.prototype, "occlusionRetryCount") || Object.defineProperty(SU.prototype, "occlusionRetryCount", (0, eU.c)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(SU.prototype, "occlusionType") || Object.defineProperty(SU.prototype, "occlusionType", (0, eU.c)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(SU.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(SU.prototype, "occlusionQueryAlgorithmType", (0, eU.c)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(SU.prototype, "isOccluded") || Object.defineProperty(SU.prototype, "isOccluded", (0, eU.c)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(SU.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(SU.prototype, "isOcclusionQueryInProgress", (0, eU.c)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(SU.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(SU.prototype, "forceRenderingWhenOccluded", (0, eU.c)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(SU.prototype, "occlusionForRenderPassId") || Object.defineProperty(SU.prototype, "occlusionForRenderPassId", (0, eU.c)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(SU.prototype, "decalMap") || Object.defineProperty(SU.prototype, "decalMap", (0, eU.c)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(SU.prototype, "pD") || Object.defineProperty(SU.prototype, "pD", (0, eU.c)("AbstractMesh", "pD")), Object.getOwnPropertyDescriptor(SU.prototype, "physicsImpostor") || Object.defineProperty(SU.prototype, "physicsImpostor", (0, eU.c)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(SU.prototype, "showBoundingBox") || Object.defineProperty(SU.prototype, "showBoundingBox", (0, eU.c)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(SU.prototype, "edgesRenderer") || Object.defineProperty(SU.prototype, "edgesRenderer", (0, eU.c)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(SU.prototype, "renderOutline") || Object.defineProperty(SU.prototype, "renderOutline", (0, eU.c)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(SU.prototype, "renderOverlay") || Object.defineProperty(SU.prototype, "renderOverlay", (0, eU.c)("AbstractMesh", "renderOverlay"))
  },
  44194: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => bU
    });
    var tU = FU(40401),
      aU = FU(40516),
      gU = FU(44188),
      pU = FU(43903),
      nU = FU(44068),
      NU = FU(44199),
      dU = FU(44078),
      AU = FU(43859),
      oU = FU(42047),
      WU = FU(43797),
      KU = FU(44086),
      xU = FU(40425),
      LU = FU(44207),
      eU = FU(43825);
    class bU {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(UU) {
        this._boundingBias ? this._boundingBias.XM(UU) : this._boundingBias = UU.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(UU) {
        const uU = new bU(bU.RandomId(), UU.vY());
        return uU.applyToMesh(UU), uU
      }
      get meshes() {
        return this._meshes
      }
      constructor(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = uU || xU.e.LastCreatedScene, this._scene && (this.id = UU, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.uL(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = aU, null !== pU && (this._totalVertices = pU), FU ? this.setAllVerticesData(FU, aU) : null === pU && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), gU && (this.applyToMesh(gU), gU.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      vY() {
        return this._scene
      }
      uL() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let UU = 0; UU < this._meshes.length; UU++)
          if (!this._meshes[UU].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const UU = new Set;
        for (const uU in this._vertexBuffers) UU.add(this._vertexBuffers[uU].getWrapperBuffer());
        UU.forEach((UU => {
          UU._rebuild()
        }))
      }
      setAllVerticesData(UU, uU) {
        UU.applyToGeometry(this, uU), this._notifyUpdate()
      }
      setVerticesData(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0;
        FU && Array.isArray(uU) && (uU = new Float32Array(uU));
        const aU = new pU.n(this._engine, uU, UU, {
          updatable: FU,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: tU,
          label: "Geometry_" + this.id + "_" + UU
        });
        this.setVerticesBuffer(aU)
      }
      removeVerticesData(UU) {
        this._vertexBuffers[UU] && (this._vertexBuffers[UU].dispose(), delete this._vertexBuffers[UU]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const aU = UU.getKind();
        this._vertexBuffers[aU] && FU && this._vertexBuffers[aU].dispose(), UU._buffer && UU._ownsBuffer && UU._buffer._increaseReferences(), this._vertexBuffers[aU] = UU;
        const gU = this._meshes,
          nU = gU.length;
        if (aU === pU.n.PositionKind) {
          this._totalVertices = uU ?? UU._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : UU.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const FU = this._extend && this._extend.minimum || new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            aU = this._extend && this._extend.maximum || new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let UU = 0; UU < nU; UU++) {
            const uU = gU[UU];
            uU.buildBoundingInfo(FU, aU), uU._createGlobalSubMesh(uU.isUnIndexed), uU.computeWorldMatrix(!0), uU.synchronizeInstances()
          }
        }
        this._notifyUpdate(aU)
      }
      updateVerticesDataDirectly(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aU = this.getVertexBuffer(UU);
        aU && (aU.updateDirectly(uU, FU, tU), this._notifyUpdate(UU))
      }
      updateVerticesData(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this.getVertexBuffer(UU);
        tU && (tU.update(uU), UU === pU.n.PositionKind && this._updateBoundingInfo(FU, uU), this._notifyUpdate(UU))
      }
      _updateBoundingInfo(UU, uU) {
        if (UU && this._updateExtend(uU), this._resetPointsArrayCache(), UU) {
          const UU = this._meshes;
          for (const uU of UU) {
            uU.hasBoundingInfo ? uU.nD().reConstruct(this._extend.minimum, this._extend.maximum) : uU.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const UU = uU.LJ;
            for (const uU of UU) uU.refreshBoundingInfo()
          }
        }
      }
      _bind(UU, uU, FU, tU) {
        if (!UU) return;
        void 0 === uU && (uU = this._indexBuffer);
        const aU = this.getVertexBuffers();
        if (!aU) return;
        if (uU != this._indexBuffer || !this._vertexArrayObjects && !tU) return void this._engine.bindBuffers(aU, uU, UU, FU);
        const gU = tU || this._vertexArrayObjects,
          pU = this._engine;
        gU[UU.key] || (gU[UU.key] = pU.recordVertexArrayObject(aU, uU, UU, FU)), pU.bindVertexArrayObject(gU[UU.key], uU)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(UU, uU, FU) {
        const tU = this.getVertexBuffer(UU);
        return tU ? tU.getFloatData(this._totalVertices, FU || uU && 1 !== this._meshes.length) : null
      }
      copyVerticesData(UU, uU) {
        const FU = this.getVertexBuffer(UU);
        if (!FU) return;
        uU[UU] || (uU[UU] = new Float32Array(this._totalVertices * FU.getSize()));
        const tU = FU.getData();
        tU && (0, eU.g)(tU, FU.getSize(), FU.type, FU.byteOffset, FU.byteStride, FU.normalized, this._totalVertices, uU[UU])
      }
      isVertexBufferUpdatable(UU) {
        const uU = this._vertexBuffers[UU];
        return !!uU && uU.isUpdatable()
      }
      getVertexBuffer(UU) {
        return this.isReady() ? this._vertexBuffers[UU] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(UU) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[UU] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU)
      }
      getVerticesDataKinds() {
        const UU = [];
        let uU;
        if (!this._vertexBuffers && this._delayInfo)
          for (uU in this._delayInfo) UU.push(uU);
        else
          for (uU in this._vertexBuffers) UU.push(uU);
        return UU
      }
      updateIndices(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const tU = UU.length !== this._indices.length;
            if (FU || (this._indices = UU.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, UU, uU), tU)
              for (const UU of this._meshes) UU._createGlobalSubMesh(!0)
          } else this.setIndices(UU, null, !0)
      }
      setIndexBuffer(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = UU, this._totalVertices = uU, this._totalIndices = FU, UU.is32Bits = null === tU ? uU > 65535 : tU;
        for (const aU of this._meshes) aU._createGlobalSubMesh(!0), aU.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = UU, this._indexBufferIsUpdatable = FU, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, FU, "Geometry_" + this.id + "_IndexBuffer")), void 0 != uU && (this._totalVertices = uU);
        for (const aU of this._meshes) aU._createGlobalSubMesh(!tU), aU.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      WpU(UU, uU) {
        if (!this.isReady()) return null;
        const FU = this._indices;
        return uU || UU && 1 !== this._meshes.length ? FU.slice() : FU
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        UU && this._vertexArrayObjects && this._vertexArrayObjects[UU.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[UU.key]), delete this._vertexArrayObjects[UU.key])
      }
      releaseForMesh(UU, uU) {
        const FU = this._meshes,
          tU = FU.indexOf(UU); - 1 !== tU && (FU.splice(tU, 1), this._vertexArrayObjects && UU._invalidateInstanceVertexArrayObject(), UU._geometry = null, 0 === FU.length && uU && this.dispose())
      }
      applyToMesh(UU) {
        if (UU._geometry === this) return;
        const uU = UU._geometry;
        uU && uU.releaseForMesh(UU), this._vertexArrayObjects && UU._invalidateInstanceVertexArrayObject();
        const FU = this._meshes;
        UU._geometry = this, UU._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), FU.push(UU), this.isReady() ? this._applyToMesh(UU) : this._boundingInfo && UU.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!UU && (UU = this.getVerticesData(pU.n.PositionKind), !UU)) return;
          this._extend = (0, KU.f)(UU, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(UU) {
        for (const uU in this._vertexBuffers) {
          const FU = this._vertexBuffers[uU];
          FU._buffer.getBuffer() || FU.create(), uU === pU.n.PositionKind && (this._extend || this._updateExtend(), UU.buildBoundingInfo(this._extend.minimum, this._extend.maximum), UU._createGlobalSubMesh(UU.isUnIndexed), UU._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), UU._syncGeometryWithMorphTargetManager(), UU.synchronizeInstances()
      }
      _notifyUpdate(UU) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, UU), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const uU of this._meshes) uU._markSubMeshesAsAttributesDirty()
      }
      load(UU, uU) {
        2 !== this.delayLoadState && (this.isReady() ? uU && uU() : (this.delayLoadState = 2, this._queueLoad(UU, uU)))
      }
      _queueLoad(UU, uU) {
        this.delayLoadingFile && (UU.addPendingData(this), (async () => {
          try {
            const FU = await UU._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void UU.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(FU), this), this.delayLoadState = 1, this._delayInfo = [], UU.removePendingData(this);
            const tU = this._meshes,
              aU = tU.length;
            for (let UU = 0; UU < aU; UU++) this._applyToMesh(tU[UU]);
            uU && uU()
          } catch (FU) {
            UU.removePendingData(this), UU.uZ || oU.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${FU}`)
          }
        })())
      }
      toLeftHanded() {
        const UU = this.WpU(!1);
        if (null != UU && UU.length > 0) {
          for (let uU = 0; uU < UU.length; uU += 3) {
            const FU = UU[uU + 0];
            UU[uU + 0] = UU[uU + 2], UU[uU + 2] = FU
          }
          this.setIndices(UU)
        }
        const uU = this.getVerticesData(pU.n.PositionKind, !1);
        if (null != uU && uU.length > 0) {
          for (let UU = 0; UU < uU.length; UU += 3) uU[UU + 2] = -uU[UU + 2];
          this.setVerticesData(pU.n.PositionKind, uU, !1)
        }
        const FU = this.getVerticesData(pU.n.NormalKind, !1);
        if (null != FU && FU.length > 0) {
          for (let UU = 0; UU < FU.length; UU += 3) FU[UU + 2] = -FU[UU + 2];
          this.setVerticesData(pU.n.NormalKind, FU, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const UU = this.getVerticesData(pU.n.PositionKind);
        if (!UU || 0 === UU.length) return !1;
        for (let uU = 3 * this._positionsCache.length, FU = this._positionsCache.length; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU] = tU.p.FromArray(UU, uU);
        for (let uU = 0, FU = 0; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU].set(UU[0 + uU], UU[1 + uU], UU[2 + uU]);
        return this._positionsCache.length = UU.length / 3, this._positions = this._positionsCache, !0
      }
      uZ() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const FU in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[FU]);
          this._vertexArrayObjects = {};
          const UU = this._meshes,
            uU = UU.length;
          for (let FU = 0; FU < uU; FU++) UU[FU]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const UU = this._meshes,
          uU = UU.length;
        let FU;
        for (FU = 0; FU < uU; FU++) this.releaseForMesh(UU[FU]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const tU in this._vertexBuffers) this._vertexBuffers[tU].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const UU = this._parentContainer.geometries.indexOf(this);
          UU > -1 && this._parentContainer.geometries.splice(UU, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(UU) {
        const uU = new bU(UU, this._scene),
          FU = this.WpU(void 0, !0);
        FU && uU.setIndices(FU);
        let tU, aU = !1;
        for (tU in this._vertexBuffers) {
          const UU = this.getVertexBuffer(tU),
            FU = UU.getData();
          if (!FU) continue;
          const gU = UU.isUpdatable(),
            nU = UU.getSize(),
            {
              type: NU,
              byteOffset: dU,
              byteStride: AU,
              normalized: oU
            } = UU;
          aU = aU || gU;
          let WU = this._totalVertices;
          if (UU.getIsInstanced()) {
            let UU;
            UU = FU instanceof Array ? 4 * FU.length : FU.byteLength, WU = UU / AU
          }
          const KU = (0, eU.x)(FU, nU, NU, dU, AU, WU, !0),
            xU = new pU.n(this._engine, KU, tU, {
              updatable: gU,
              useBytes: !1,
              stride: nU,
              size: nU,
              offset: 0,
              type: NU,
              normalized: oU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            });
          uU.setVerticesBuffer(xU, WU)
        }
        for (tU in uU._updatable = aU, uU.delayLoadState = this.delayLoadState, uU.delayLoadingFile = this.delayLoadingFile, uU._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) uU._delayInfo = uU._delayInfo || [], uU._delayInfo.push(tU);
        return uU._boundingInfo = new dU.e(this._extend.minimum, this._extend.maximum), uU
      }
      serialize() {
        const UU = {};
        return UU.id = this.id, UU.uniqueId = this.uniqueId, UU.updatable = this._updatable, WU.d && WU.d.HasTags(this) && (UU.tags = WU.d.GetTags(this)), UU
      }
      _toNumberArray(UU) {
        return Array.isArray(UU) ? UU : Array.prototype.slice.call(UU)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const UU in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, UU) && (this._vertexBuffers[UU]._buffer._data = null)
      }
      serializeVerticeData() {
        const UU = this.serialize();
        return this.isVerticesDataPresent(pU.n.PositionKind) && (UU.positions = this._toNumberArray(this.getVerticesData(pU.n.PositionKind)), this.isVertexBufferUpdatable(pU.n.PositionKind) && (UU.positionsUpdatable = !0)), this.isVerticesDataPresent(pU.n.NormalKind) && (UU.normals = this._toNumberArray(this.getVerticesData(pU.n.NormalKind)), this.isVertexBufferUpdatable(pU.n.NormalKind) && (UU.normalsUpdatable = !0)), this.isVerticesDataPresent(pU.n.TangentKind) && (UU.tangents = this._toNumberArray(this.getVerticesData(pU.n.TangentKind)), this.isVertexBufferUpdatable(pU.n.TangentKind) && (UU.tangentsUpdatable = !0)), this.isVerticesDataPresent(pU.n.UVKind) && (UU.uvs = this._toNumberArray(this.getVerticesData(pU.n.UVKind)), this.isVertexBufferUpdatable(pU.n.UVKind) && (UU.uvsUpdatable = !0)), this.isVerticesDataPresent(pU.n.UV2Kind) && (UU.uvs2 = this._toNumberArray(this.getVerticesData(pU.n.UV2Kind)), this.isVertexBufferUpdatable(pU.n.UV2Kind) && (UU.uvs2Updatable = !0)), this.isVerticesDataPresent(pU.n.UV3Kind) && (UU.uvs3 = this._toNumberArray(this.getVerticesData(pU.n.UV3Kind)), this.isVertexBufferUpdatable(pU.n.UV3Kind) && (UU.uvs3Updatable = !0)), this.isVerticesDataPresent(pU.n.UV4Kind) && (UU.uvs4 = this._toNumberArray(this.getVerticesData(pU.n.UV4Kind)), this.isVertexBufferUpdatable(pU.n.UV4Kind) && (UU.uvs4Updatable = !0)), this.isVerticesDataPresent(pU.n.UV5Kind) && (UU.uvs5 = this._toNumberArray(this.getVerticesData(pU.n.UV5Kind)), this.isVertexBufferUpdatable(pU.n.UV5Kind) && (UU.uvs5Updatable = !0)), this.isVerticesDataPresent(pU.n.UV6Kind) && (UU.uvs6 = this._toNumberArray(this.getVerticesData(pU.n.UV6Kind)), this.isVertexBufferUpdatable(pU.n.UV6Kind) && (UU.uvs6Updatable = !0)), this.isVerticesDataPresent(pU.n.ColorKind) && (UU.colors = this._toNumberArray(this.getVerticesData(pU.n.ColorKind)), this.isVertexBufferUpdatable(pU.n.ColorKind) && (UU.colorsUpdatable = !0)), this.isVerticesDataPresent(pU.n.MatricesIndicesKind) && (UU.matricesIndices = this._toNumberArray(this.getVerticesData(pU.n.MatricesIndicesKind)), UU.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(pU.n.MatricesIndicesKind) && (UU.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(pU.n.MatricesWeightsKind) && (UU.matricesWeights = this._toNumberArray(this.getVerticesData(pU.n.MatricesWeightsKind)), this.isVertexBufferUpdatable(pU.n.MatricesWeightsKind) && (UU.matricesWeightsUpdatable = !0)), UU.indices = this._toNumberArray(this.WpU()), UU
      }
      static ExtractFromMesh(UU, uU) {
        const FU = UU._geometry;
        return FU ? FU.copy(uU) : null
      }
      static RandomId() {
        return AU.i.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(UU, uU) {
        for (let FU = 0; FU < uU.geometries.length; FU++)
          if (uU.geometries[FU]._loadedUniqueId === UU) return uU.geometries[FU];
        return null
      }
      static _ImportGeometry(UU, uU) {
        const FU = uU.vY(),
          tU = UU.geometryUniqueId,
          gU = UU.geometryId;
        if (tU || gU) {
          const UU = tU ? this._GetGeometryByLoadedUniqueId(tU, FU) : FU.getGeometryById(gU);
          UU && UU.applyToMesh(uU)
        } else if (UU instanceof ArrayBuffer) {
          const FU = uU._binaryInfo;
          if (FU.positionsAttrDesc && FU.positionsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.positionsAttrDesc.offset, FU.positionsAttrDesc.count);
            uU.setVerticesData(pU.n.PositionKind, tU, !1)
          }
          if (FU.normalsAttrDesc && FU.normalsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.normalsAttrDesc.offset, FU.normalsAttrDesc.count);
            uU.setVerticesData(pU.n.NormalKind, tU, !1)
          }
          if (FU.tangetsAttrDesc && FU.tangetsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.tangetsAttrDesc.offset, FU.tangetsAttrDesc.count);
            uU.setVerticesData(pU.n.TangentKind, tU, !1)
          }
          if (FU.uvsAttrDesc && FU.uvsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvsAttrDesc.offset, FU.uvsAttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UVKind, tU, !1)
          }
          if (FU.uvs2AttrDesc && FU.uvs2AttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvs2AttrDesc.offset, FU.uvs2AttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UV2Kind, tU, !1)
          }
          if (FU.uvs3AttrDesc && FU.uvs3AttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvs3AttrDesc.offset, FU.uvs3AttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UV3Kind, tU, !1)
          }
          if (FU.uvs4AttrDesc && FU.uvs4AttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvs4AttrDesc.offset, FU.uvs4AttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UV4Kind, tU, !1)
          }
          if (FU.uvs5AttrDesc && FU.uvs5AttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvs5AttrDesc.offset, FU.uvs5AttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UV5Kind, tU, !1)
          }
          if (FU.uvs6AttrDesc && FU.uvs6AttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.uvs6AttrDesc.offset, FU.uvs6AttrDesc.count);
            if (LU.d)
              for (let UU = 1; UU < tU.length; UU += 2) tU[UU] = 1 - tU[UU];
            uU.setVerticesData(pU.n.UV6Kind, tU, !1)
          }
          if (FU.colorsAttrDesc && FU.colorsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.colorsAttrDesc.offset, FU.colorsAttrDesc.count);
            uU.setVerticesData(pU.n.ColorKind, tU, !1, FU.colorsAttrDesc.stride)
          }
          if (FU.matricesIndicesAttrDesc && FU.matricesIndicesAttrDesc.count > 0) {
            const tU = new Int32Array(UU, FU.matricesIndicesAttrDesc.offset, FU.matricesIndicesAttrDesc.count),
              aU = [];
            for (let UU = 0; UU < tU.length; UU++) {
              const uU = tU[UU];
              aU.push(255 & uU), aU.push((65280 & uU) >> 8), aU.push((16711680 & uU) >> 16), aU.push(uU >> 24 & 255)
            }
            uU.setVerticesData(pU.n.MatricesIndicesKind, aU, !1)
          }
          if (FU.matricesIndicesExtraAttrDesc && FU.matricesIndicesExtraAttrDesc.count > 0) {
            const tU = new Int32Array(UU, FU.matricesIndicesExtraAttrDesc.offset, FU.matricesIndicesExtraAttrDesc.count),
              aU = [];
            for (let UU = 0; UU < tU.length; UU++) {
              const uU = tU[UU];
              aU.push(255 & uU), aU.push((65280 & uU) >> 8), aU.push((16711680 & uU) >> 16), aU.push(uU >> 24 & 255)
            }
            uU.setVerticesData(pU.n.MatricesIndicesExtraKind, aU, !1)
          }
          if (FU.matricesWeightsAttrDesc && FU.matricesWeightsAttrDesc.count > 0) {
            const tU = new Float32Array(UU, FU.matricesWeightsAttrDesc.offset, FU.matricesWeightsAttrDesc.count);
            uU.setVerticesData(pU.n.MatricesWeightsKind, tU, !1)
          }
          if (FU.indicesAttrDesc && FU.indicesAttrDesc.count > 0) {
            const tU = new Int32Array(UU, FU.indicesAttrDesc.offset, FU.indicesAttrDesc.count);
            uU.setIndices(tU, null)
          }
          if (FU.subMeshesAttrDesc && FU.subMeshesAttrDesc.count > 0) {
            const tU = new Int32Array(UU, FU.subMeshesAttrDesc.offset, 5 * FU.subMeshesAttrDesc.count);
            uU.LJ = [];
            for (let UU = 0; UU < FU.subMeshesAttrDesc.count; UU++) {
              const FU = tU[5 * UU + 0],
                aU = tU[5 * UU + 1],
                gU = tU[5 * UU + 2],
                pU = tU[5 * UU + 3],
                NU = tU[5 * UU + 4];
              nU.e.AddToMesh(FU, aU, gU, pU, NU, uU)
            }
          }
        } else if (UU.positions && UU.normals && UU.indices) {
          if (uU.setVerticesData(pU.n.PositionKind, UU.positions, UU.positions._updatable || UU.positionsUpdatable), uU.setVerticesData(pU.n.NormalKind, UU.normals, UU.normals._updatable || UU.normalsUpdatable), UU.tangents && uU.setVerticesData(pU.n.TangentKind, UU.tangents, UU.tangents._updatable || UU.tangentsUpdatable), UU.uvs && uU.setVerticesData(pU.n.UVKind, UU.uvs, UU.uvs._updatable || UU.uvsUpdatable), UU.uvs2 && uU.setVerticesData(pU.n.UV2Kind, UU.uvs2, UU.uvs2._updatable || UU.uvs2Updatable), UU.uvs3 && uU.setVerticesData(pU.n.UV3Kind, UU.uvs3, UU.uvs3._updatable || UU.uvs3Updatable), UU.uvs4 && uU.setVerticesData(pU.n.UV4Kind, UU.uvs4, UU.uvs4._updatable || UU.uvs4Updatable), UU.uvs5 && uU.setVerticesData(pU.n.UV5Kind, UU.uvs5, UU.uvs5._updatable || UU.uvs5Updatable), UU.uvs6 && uU.setVerticesData(pU.n.UV6Kind, UU.uvs6, UU.uvs6._updatable || UU.uvs6Updatable), UU.colors && uU.setVerticesData(pU.n.ColorKind, aU.e.CheckColors4(UU.colors, UU.positions.length / 3), UU.colors._updatable), UU.matricesIndices)
            if (UU.matricesIndices._isExpanded || UU.matricesIndicesExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExpanded, uU.setVerticesData(pU.n.MatricesIndicesKind, UU.matricesIndices, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable);
            else {
              const FU = [];
              for (let uU = 0; uU < UU.matricesIndices.length; uU++) {
                const tU = UU.matricesIndices[uU];
                FU.push(255 & tU), FU.push((65280 & tU) >> 8), FU.push((16711680 & tU) >> 16), FU.push(tU >> 24 & 255)
              }
              uU.setVerticesData(pU.n.MatricesIndicesKind, FU, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable)
            } if (UU.matricesIndicesExtra)
            if (UU.matricesIndicesExtraExpanded || UU.matricesIndicesExtra._isExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExtraExpanded, uU.setVerticesData(pU.n.MatricesIndicesExtraKind, UU.matricesIndicesExtra, UU.matricesIndicesExtra._updatable || UU.matricesIndicesExtraUpdatable);
            else {
              const FU = [];
              for (let uU = 0; uU < UU.matricesIndicesExtra.length; uU++) {
                const tU = UU.matricesIndicesExtra[uU];
                FU.push(255 & tU), FU.push((65280 & tU) >> 8), FU.push((16711680 & tU) >> 16), FU.push(tU >> 24 & 255)
              }
              uU.setVerticesData(pU.n.MatricesIndicesExtraKind, FU, UU.matricesIndicesExtra._updatable || UU.matricesIndicesExtraUpdatable)
            } UU.matricesWeights && (bU._CleanMatricesWeights(UU, uU), uU.setVerticesData(pU.n.MatricesWeightsKind, UU.matricesWeights, UU.matricesWeights._updatable)), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesWeightsExtraKind, UU.matricesWeightsExtra, UU.matricesWeights._updatable), uU.setIndices(UU.indices, null)
        }
        if (UU.LJ) {
          uU.LJ = [];
          for (let FU = 0; FU < UU.LJ.length; FU++) {
            const tU = UU.LJ[FU];
            nU.e.AddToMesh(tU.materialIndex, tU.verticesStart, tU.verticesCount, tU.indexStart, tU.indexCount, uU)
          }
        }
        uU._shouldGenerateFlatShading && (uU.convertToFlatShadedMesh(), uU._shouldGenerateFlatShading = !1), uU.computeWorldMatrix(!0), FU.onMeshImportedObservable.notifyObservers(uU)
      }
      static _CleanMatricesWeights(UU, uU) {
        const FU = .001;
        if (!NU.c.CleanBoneMatrixWeights) return;
        let tU;
        if (!(UU.skeletonId > -1)) return;
        {
          const FU = uU.vY().getLastSkeletonById(UU.skeletonId);
          if (!FU) return;
          tU = FU.bones.length
        }
        const aU = uU.getVerticesData(pU.n.MatricesIndicesKind),
          gU = uU.getVerticesData(pU.n.MatricesIndicesExtraKind),
          nU = UU.matricesWeights,
          dU = UU.matricesWeightsExtra,
          AU = UU.numBoneInfluencer,
          oU = nU.length;
        for (let pU = 0; pU < oU; pU += 4) {
          let UU = 0,
            uU = -1;
          for (let tU = 0; tU < 4; tU++) {
            const aU = nU[pU + tU];
            UU += aU, aU < FU && uU < 0 && (uU = tU)
          }
          if (dU)
            for (let tU = 0; tU < 4; tU++) {
              const aU = dU[pU + tU];
              UU += aU, aU < FU && uU < 0 && (uU = tU + 4)
            }
          if ((uU < 0 || uU > AU - 1) && (uU = AU - 1), UU > FU) {
            const uU = 1 / UU;
            for (let UU = 0; UU < 4; UU++) nU[pU + UU] *= uU;
            if (dU)
              for (let UU = 0; UU < 4; UU++) dU[pU + UU] *= uU
          } else uU >= 4 ? (dU[pU + uU - 4] = 1 - UU, gU[pU + uU - 4] = tU) : (nU[pU + uU] = 1 - UU, aU[pU + uU] = tU)
        }
        uU.setVerticesData(pU.n.MatricesIndicesKind, aU), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesIndicesExtraKind, gU)
      }
      static Parse(UU, uU, FU) {
        const aU = new bU(UU.id, uU, void 0, UU.updatable);
        return aU._loadedUniqueId = UU.uniqueId, WU.d && WU.d.AddTagsTo(aU, UU.tags), UU.delayLoadingFile ? (aU.delayLoadState = 4, aU.delayLoadingFile = FU + UU.delayLoadingFile, aU._boundingInfo = new dU.e(tU.p.FromArray(UU.boundingBoxMinimum), tU.p.FromArray(UU.boundingBoxMaximum)), aU._delayInfo = [], UU.hasUVs && aU._delayInfo.push(pU.n.UVKind), UU.hasUVs2 && aU._delayInfo.push(pU.n.UV2Kind), UU.hasUVs3 && aU._delayInfo.push(pU.n.UV3Kind), UU.hasUVs4 && aU._delayInfo.push(pU.n.UV4Kind), UU.hasUVs5 && aU._delayInfo.push(pU.n.UV5Kind), UU.hasUVs6 && aU._delayInfo.push(pU.n.UV6Kind), UU.hasColors && aU._delayInfo.push(pU.n.ColorKind), UU.hasMatricesIndices && aU._delayInfo.push(pU.n.MatricesIndicesKind), UU.hasMatricesWeights && aU._delayInfo.push(pU.n.MatricesWeightsKind), aU._delayLoadingFunction = gU.e.ImportVertexData) : gU.e.ImportVertexData(UU, aU), uU.pushGeometry(aU, !0), aU
      }
    }
  },
  44247: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU,
      g: () => xU
    });
    var tU = FU(40401),
      aU = FU(42047),
      gU = FU(44211),
      pU = FU(44183),
      nU = FU(42042),
      NU = FU(44219),
      dU = FU(43903),
      AU = FU(40440);
    class oU extends gU.d {
      constructor(UU, uU) {
        super(UU, uU.vY()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, uU.hFU(this), this._sourceMesh = uU, this._unIndexed = uU._unIndexed, this.position.XM(uU.position), this.rotation.XM(uU.rotation), this.Qo.XM(uU.Qo), uU.rotationQuaternion && (this.rotationQuaternion = uU.rotationQuaternion.clone()), this.animations = uU.animations.slice();
        for (const FU of uU.getAnimationRanges()) null != FU && this.createAnimationRange(FU.name, FU.from, FU.to);
        if (this.infiniteDistance = uU.infiniteDistance, this.setPivotMatrix(uU.getPivotMatrix()), uU.skeleton || uU.morphTargetManager || !uU.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const UU = uU.nD();
          this.buildBoundingInfo(UU.minimum, UU.maximum)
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
      set receiveShadows(UU) {
        this._sourceMesh?.receiveShadows !== UU && aU.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(UU) {
        this._sourceMesh?.material !== UU && aU.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(UU) {
        this._sourceMesh?.visibility !== UU && aU.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(UU) {
        this._sourceMesh?.skeleton !== UU && aU.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(UU) {
        this._sourceMesh && UU !== this._sourceMesh.renderingGroupId && aU.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(UU) {
        this._sourceMesh && UU !== this._sourceMesh.meshBlendingTag && aU.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get rdU() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(UU) {
        return this._sourceMesh.createInstance(UU)
      }
      isReady() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(UU, !0)
      }
      getVerticesData(UU, uU, FU) {
        return this._sourceMesh.getVerticesData(UU, uU, FU)
      }
      copyVerticesData(UU, uU) {
        this._sourceMesh.copyVerticesData(UU, uU)
      }
      getVertexBuffer(UU, uU) {
        return this._sourceMesh.getVertexBuffer(UU, uU)
      }
      setVerticesData(UU, uU, FU, tU) {
        return this.rdU && this.rdU.setVerticesData(UU, uU, FU, tU), this.rdU
      }
      updateVerticesData(UU, uU, FU, tU) {
        return this.rdU && this.rdU.updateVerticesData(UU, uU, FU, tU), this.rdU
      }
      setIndices(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.rdU && this.rdU.setIndices(UU, uU), this.rdU
      }
      isVerticesDataPresent(UU) {
        return this._sourceMesh.isVerticesDataPresent(UU)
      }
      WpU() {
        return this._sourceMesh.WpU()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let UU, uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.nD().isLocked) return this;
        UU = "object" === typeof uU ? uU : {
          applySkeleton: uU,
          applyMorph: FU
        };
        const tU = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(UU, null, dU.n.PositionKind), tU), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(UU, uU) {
        if (super._activate(UU, uU), this._sourceMesh.LJ || aU.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, UU), uU) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== NU.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new tU.e);
          const UU = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, tU.m.tL[7].XM(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.XM(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.XM(tU.m.tL[7]), this._currentLOD._masterMesh = UU, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get JY() {
        return !0
      }
      getLOD(UU) {
        if (!UU) return this;
        const uU = this.rdU.getLODLevels();
        if (uU && 0 !== uU.length) {
          const uU = this.nD();
          this._currentLOD = this.rdU.getLOD(UU, uU.KdU)
        } else this._currentLOD = this.rdU;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(UU) {
        return this.rdU._preActivateForIntermediateRendering(UU)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.LJ)
          for (let UU = 0; UU < this._sourceMesh.LJ.length; UU++) this._sourceMesh.LJ[UU].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.nD().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(UU);
        if (nU.e.DeepCopy(this, tU, ["name", "LJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rdU", "JY", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "QdU", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "OdU", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), uU && (tU.parent = uU), !FU)
          for (let aU = 0; aU < this.vY().meshes.length; aU++) {
            const UU = this.vY().meshes[aU];
            UU.parent === this && UU.clone(UU.name, tU)
          }
        return tU.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(tU), tU
      }
      dispose(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.yFU(this), super.dispose(UU, uU)
      }
      _serializeAsParent(UU) {
        super._serializeAsParent(UU), UU.parentId = this._sourceMesh.uniqueId, UU.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0, uU && uU.newSourcedMesh);
        tU && FU && FU(this, tU);
        for (const aU of this.getChildTransformNodes(!0)) aU.instantiateHierarchy(tU, uU, FU);
        return tU
      }
    }
    let WU = !1;

    function KU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < uU.length; gU++) {
        const pU = UU[uU[gU]] ?? 0,
          nU = aU + FU[gU];
        pU.toArray ? pU.toArray(tU, nU) : pU.copyToArray ? pU.copyToArray(tU, nU) : tU[nU] = pU
      }
    }

    function xU() {
      WU || (WU = !0, pU.e._instancedMeshFactory = (UU, uU) => {
        const FU = new oU(UU, uU);
        if (uU.pD) {
          FU.pD = {};
          for (const UU in uU.pD) FU.pD[UU] = uU.pD[UU]
        }
        return FU
      }, pU.e.prototype.VV = function(UU, uU) {
        if (!this.pD) {
          this.pD = {};
          for (const UU of this.instances) UU.pD = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
        }), this.pD[UU] = null, this._userInstancedBuffersStorage.strides[UU] = uU;
        const FU = this._userInstancedBuffersStorage;
        FU.interleavedKinds = [], FU.interleavedOffsets = [], FU.interleavedRowStride = 0;
        for (const tU in FU.strides) FU.interleavedKinds.push(tU), FU.interleavedOffsets.push(FU.interleavedRowStride), FU.interleavedRowStride += FU.strides[tU];
        FU.interleavedData = new Float32Array(32 * FU.interleavedRowStride);
        for (const tU in FU.interleavedBuffers) FU.interleavedBuffers[tU].buffer.dispose();
        FU.interleavedBuffers = {}, FU.vertexBuffers[UU] = null;
        for (const tU of this.instances) tU.pD[UU] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, pU.e.prototype._processInstancedBuffers = function(UU, uU) {
        const FU = this._userInstancedBuffersStorage,
          tU = FU.interleavedRowStride;
        if (!tU) return;
        const aU = UU ? UU.length : 0,
          gU = (aU + 1) * tU;
        let pU = FU.interleavedData;
        if (pU.length < gU) {
          let UU = pU.length;
          for (; UU < gU;) UU *= 2;
          pU = FU.interleavedData = new Float32Array(UU)
        }
        const nU = FU.interleavedKinds,
          NU = FU.interleavedOffsets;
        let AU = 0;
        uU && (KU(this.pD, nU, NU, pU, AU), AU += tU);
        for (let dU = 0; dU < aU; dU++) KU(UU[dU].pD, nU, NU, pU, AU), AU += tU;
        let oU = "shared",
          WU = FU.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (oU = this._instanceDataStorage.engine.currentRenderPassId, FU.renderPasses || (FU.renderPasses = {}), FU.renderPasses[oU] || (FU.renderPasses[oU] = {}), WU = FU.renderPasses[oU]);
        const xU = FU.interleavedBuffers[oU];
        let LU = !xU || xU.data !== pU;
        for (let dU = 0; !LU && dU < nU.length; dU++) LU = !WU[nU[dU]];
        if (!LU) return void xU.buffer.updateDirectly(pU, 0);
        xU?.buffer.dispose();
        const eU = new dU.d(this.uL(), pU, !0, tU, !1, !0);
        for (let dU = 0; dU < nU.length; dU++) {
          const UU = nU[dU],
            uU = eU.createVertexBuffer(UU, NU[dU], FU.strides[UU]);
          uU.hashCode += uU.byteOffset * 2 ** 24, WU[UU] = uU
        }
        FU.interleavedBuffers[oU] = {
          buffer: eU,
          data: pU
        }, this._invalidateInstanceVertexArrayObject()
      }, pU.e.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const UU in this._userInstancedBuffersStorage.vertexArrayObjects) this.uL().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[UU]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, pU.e.prototype._disposeInstanceSpecificData = function() {
        for (const uU in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[uU].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const uU in this.pD) this._userInstancedBuffersStorage.vertexBuffers[uU] && this._userInstancedBuffersStorage.vertexBuffers[uU].dispose();
        const UU = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (UU) {
          for (const uU in UU) UU[uU].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.pD = {}
      }, (0, AU.f)("BABYLON.InstancedMesh", oU))
    }
  },
  44183: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => YU,
      h: () => DU,
      i: () => fU
    });
    var tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU = FU(40427),
      qU = FU(43859),
      CU = FU(43811),
      vU = FU(42042),
      iU = FU(43797),
      sU = FU(44185),
      GU = FU(43972),
      PU = FU(40401),
      hU = FU(40516),
      EU = FU(43979),
      yU = FU(43903),
      cU = FU(44188),
      zU = FU(44194),
      JU = FU(44211),
      SU = FU(44068),
      ZU = FU(44063),
      jU = FU(44148),
      QU = FU(44227),
      rU = FU(44199),
      IU = FU(43795),
      kU = FU(42047),
      BU = FU(40440),
      MU = FU(43658),
      XU = FU(43929);
    class RU {
      constructor(UU, uU) {
        this.distanceOrScreenCoverage = UU, this.mesh = uU
      }
    }
    class fU {}
    class lU {
      constructor() {
        this.batchCache = new TU(this), this.batchCacheReplacementModeInFrozenMode = new TU(this), this.instancesBufferSize = 2048
      }
    }
    class OU {
      constructor() {
        this.renderPasses = {}
      }
    }
    class TU {
      constructor(UU) {
        this.parent = UU, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class HU {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class mU {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const wU = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class YU extends JU.d {
      static _GetDefaultSideOrientation(UU) {
        return UU || YU.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(UU) {
        this._internalMeshDataInfo._useLODScreenCoverage = UU, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(UU) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== UU && (UU && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(yU.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(yU.n.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = UU, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new bU.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new bU.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new bU.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new bU.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new bU.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(UU) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(UU)
      }
      get QdU() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(UU) {
        this._internalMeshDataInfo._forcedInstanceCount = UU
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(UU) {
        this._internalMeshDataInfo._sideOrientation = UU, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === UU || !this._scene.useRightHandedSystem && 0 === UU
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(UU) {
        this.sideOrientation = UU, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(UU) {
        this._internalMeshDataInfo._overrideRenderingFillMode = UU
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(UU) {
        UU && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (UU.sideOrientation = null), this._setMaterial(UU)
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
      set isUnIndexed(UU) {
        this._unIndexed !== UU && (this._unIndexed = UU, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const UU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return UU ? UU.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const UU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return UU ? UU.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(UU) {
        this._instanceDataStorage.manualUpdate = UU
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(UU) {
        this._instanceDataStorage.previousManualUpdate = UU
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(UU) {
        this._instanceDataStorage.forceMatrixUpdates = UU
      }
      _copySource(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aU = this.vY();
        if (UU._geometry && UU._geometry.applyToMesh(this), vU.e.DeepCopy(UU, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "QdU", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "JY", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "OdU", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = UU, aU.useClonedMeshMap && (UU._internalMeshDataInfo.meshMap || (UU._internalMeshDataInfo.meshMap = {}), UU._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = UU._originalBuilderSideOrientation, this._creationDataStorage = UU._creationDataStorage, UU._ranges) {
          const uU = UU._ranges;
          for (const UU in uU) Object.prototype.hasOwnProperty.call(uU, UU) && uU[UU] && this.createAnimationRange(UU, uU[UU].from, uU[UU].to)
        }
        if (UU.metadata && UU.metadata.clone ? this.metadata = UU.metadata.clone() : this.metadata = UU.metadata, this._internalMetadata = UU._internalMetadata, this.meshBlendingTag = UU.meshBlendingTag, iU.d && iU.d.HasTags(UU) && iU.d.AddTagsTo(this, iU.d.GetTags(UU, !0)), this.QG(UU.isEnabled(!1)), this.parent = UU.parent, this.setPivotMatrix(UU.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + UU.id, this.material = UU.material, !uU) {
          const aU = UU.getDescendants(!0);
          for (let UU = 0; UU < aU.length; UU++) {
            const gU = aU[UU];
            gU._isMesh ? (wU.parent = this, wU.doNotCloneChildren = uU, wU.clonePhysicsImpostor = FU, wU.cloneThinInstances = tU, gU.clone(this.name + "." + gU.name, wU)) : gU.clone && gU.clone(this.name + "." + gU.name, this)
          }
        }
        if (UU.morphTargetManager && (this.morphTargetManager = UU.morphTargetManager), (0, MU.b)(aU.getPhysicsEngine)) {
          const uU = aU.getPhysicsEngine();
          if (FU && uU)
            if (1 === uU.getPluginVersion()) {
              const FU = uU.getImpostorForPhysicsObject(UU);
              FU && (this.physicsImpostor = FU.clone(this))
            } else 2 === uU.getPluginVersion() && UU.physicsBody && UU.physicsBody.clone(this)
        }
        for (let gU = 0; gU < aU.bJ.length; gU++) {
          const uU = aU.bJ[gU];
          uU.emitter === UU && uU.clone(uU.name, this)
        }
        if (this.skeleton = UU.skeleton, tU && (UU._thinInstanceDataStorage.matrixData ? (this.IFU("matrix", new Float32Array(UU._thinInstanceDataStorage.matrixData), 16, !UU._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = UU._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = UU._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = UU._thinInstanceDataStorage.matrixBufferSize, UU._userThinInstanceBuffersStorage)) {
          const uU = UU._userThinInstanceBuffersStorage;
          for (const UU in uU.data) this.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !uU.vertexBuffers?.[UU]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(UU) {
        let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          gU = arguments.length > 4 ? arguments[4] : void 0,
          pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(UU, FU), this._internalMeshDataInfo = new mU, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new HU, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = YU.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, FU = this.vY(), this._instanceDataStorage = new OU, this._instanceDataStorage.engine = FU.uL(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new lU), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (UU, uU, FU) => {
          UU && FU && (this._uniformBuffer ? this.transferToEffect(uU) : FU.bindOnlyWorldMatrix(uU))
        };
        let nU = !1;
        if (tU && void 0 === tU._addToSceneRootNodes) {
          const UU = tU;
          uU = UU.parent ?? null, aU = UU.source ?? null, gU = UU.doNotCloneChildren ?? !1, pU = UU.clonePhysicsImpostor ?? !0, nU = UU.cloneThinInstances ?? !1
        } else uU = tU;
        aU && this._copySource(aU, gU, pU, nU), null !== uU && (this.parent = uU), this._instanceDataStorage.hardwareInstancedRendering = this.uL().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = UU => {
          UU.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new bU.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), aU && aU.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = 0 === this.getTotalVertices() || uU && uU.doNotInstantiate && (!0 === uU.doNotInstantiate || uU.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        tU.parent = UU || this.parent, tU.position = this.position.clone(), tU.Qo = this.Qo.clone(), this.rotationQuaternion ? tU.rotationQuaternion = this.rotationQuaternion.clone() : tU.rotation = this.rotation.clone(), FU && FU(this, tU);
        for (const aU of this.getChildTransformNodes(!0)) "InstancedMesh" === aU.getClassName() && "Mesh" === tU.getClassName() && aU.rdU === this ? aU.instantiateHierarchy(tU, {
          doNotInstantiate: uU && uU.doNotInstantiate || !1,
          newSourcedMesh: tU
        }, FU) : aU.instantiateHierarchy(tU, uU, FU);
        return tU
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(UU) {
        let uU = super.toString(UU);
        if (uU += ", n vertices: " + this.getTotalVertices(), uU += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let FU = 0; FU < this.animations.length; FU++) uU += ", animation[0]: " + this.animations[FU].toString(UU);
        if (UU)
          if (this._geometry) {
            const UU = this.WpU(),
              FU = this.getVerticesData(yU.n.PositionKind);
            FU && UU && (uU += ", flat shading: " + (FU.length / 3 === UU.length ? "YES" : "NO"))
          } else uU += ", flat shading: UNKNOWN";
        return uU
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const UU of this.instances) UU._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const UU = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((uU, FU) => uU.distanceOrScreenCoverage < FU.distanceOrScreenCoverage ? UU : uU.distanceOrScreenCoverage > FU.distanceOrScreenCoverage ? -UU : 0))
      }
      addLODLevel(UU, uU) {
        if (uU && uU._masterMesh) return kU.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const FU = new RU(UU, uU);
        return this._internalMeshDataInfo._LODLevels.push(FU), uU && (uU._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(UU) {
        const uU = this._internalMeshDataInfo;
        for (let FU = 0; FU < uU._LODLevels.length; FU++) {
          const tU = uU._LODLevels[FU];
          if (tU.distanceOrScreenCoverage === UU) return tU.mesh
        }
        return null
      }
      removeLODLevel(UU) {
        const uU = this._internalMeshDataInfo;
        for (let FU = 0; FU < uU._LODLevels.length; FU++) uU._LODLevels[FU].mesh === UU && (uU._LODLevels.splice(FU, 1), UU && (UU._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(UU, uU) {
        const FU = this._internalMeshDataInfo;
        if (!FU._LODLevels || 0 === FU._LODLevels.length) return this;
        const tU = uU || this.nD().KdU,
          aU = UU.mode === GU.d.ORTHOGRAPHIC_CAMERA ? UU.minZ : tU.centerWorld.subtract(UU.globalPosition).length();
        let gU = aU,
          pU = 1;
        if (FU._useLODScreenCoverage) {
          const uU = UU.screenArea;
          let FU = tU.radiusWorld * UU.minZ / aU;
          FU = FU * FU * Math.PI, gU = FU / uU, pU = -1
        }
        if (pU * FU._LODLevels[FU._LODLevels.length - 1].distanceOrScreenCoverage > pU * gU) return this.onLODLevelSelection && this.onLODLevelSelection(gU, this, this), this;
        for (let nU = 0; nU < FU._LODLevels.length; nU++) {
          const UU = FU._LODLevels[nU];
          if (pU * UU.distanceOrScreenCoverage < pU * gU) {
            if (UU.mesh) {
              if (4 === UU.mesh.delayLoadState) return UU.mesh._checkDelayState(), this;
              if (2 === UU.mesh.delayLoadState) return this;
              UU.mesh._preActivate(), UU.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(gU, this, UU.mesh), UU.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(gU, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(UU, uU, FU, tU) {
        if (!this._geometry) return null;
        let aU = tU ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[UU]?.getFloatData(this.instances.length + 1, FU || uU && 1 !== this._geometry.meshes.length);
        return aU || (aU = this._geometry.getVerticesData(UU, uU, FU)), aU
      }
      copyVerticesData(UU, uU) {
        this._geometry && this._geometry.copyVerticesData(UU, uU)
      }
      getVertexBuffer(UU, uU) {
        return this._geometry ? (uU ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[UU]) ?? this._geometry.getVertexBuffer(UU) : null
      }
      isVerticesDataPresent(UU, uU) {
        return this._geometry ? !uU && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[UU] || this._geometry.isVerticesDataPresent(UU) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU)
      }
      isVertexBufferUpdatable(UU, uU) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU);
        if (!uU) {
          const uU = this._userInstancedBuffersStorage?.vertexBuffers[UU];
          if (uU) return uU.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(UU)
      }
      getVerticesDataKinds(UU) {
        if (!this._geometry) {
          const UU = [];
          if (this._delayInfo)
            for (const uU of this._delayInfo) UU.push(uU);
          return UU
        }
        const uU = this._geometry.getVerticesDataKinds();
        if (!UU && this._userInstancedBuffersStorage)
          for (const FU in this._userInstancedBuffersStorage.vertexBuffers) - 1 === uU.indexOf(FU) && uU.push(FU);
        return uU
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      WpU(UU, uU) {
        return this._geometry ? this._geometry.WpU(UU, uU) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(UU)) return !1;
        if (!this.LJ || 0 === this.LJ.length) return !0;
        if (!UU) return !0;
        const FU = this.uL(),
          tU = this.vY(),
          aU = uU || FU.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const gU = this.material || tU.defaultMaterial;
        if (gU)
          if (gU._storeEffectOnSubMeshes)
            for (const nU of this.LJ) {
              const UU = nU.pL();
              if (UU)
                if (UU._storeEffectOnSubMeshes) {
                  if (!UU.isReadyForSubMesh(this, nU, aU)) return !1
                } else if (!UU.isReady(this, aU)) return !1
            } else if (!gU.isReady(this, aU)) return !1;
        const pU = FU.currentRenderPassId;
        for (const nU of this.lightSources) {
          const UU = nU.getShadowGenerators();
          if (!UU) continue;
          const uU = UU.values();
          for (let tU = uU.next(); !0 !== tU.done; tU = uU.next()) {
            const UU = tU.value;
            if (UU && (!UU.getShadowMap()?.renderList || UU.getShadowMap()?.renderList && -1 !== UU.getShadowMap()?.renderList?.indexOf(this))) {
              const uU = UU.getShadowMap().renderPassIds ?? [FU.currentRenderPassId];
              for (let tU = 0; tU < uU.length; ++tU) {
                FU.currentRenderPassId = uU[tU];
                for (const uU of this.LJ)
                  if (!UU.isReady(uU, aU, uU.pL()?.needAlphaBlendingForMesh(this) ?? !1)) return FU.currentRenderPassId = pU, !1
              }
              FU.currentRenderPassId = pU
            }
          }
        }
        for (const nU of this._internalMeshDataInfo._LODLevels)
          if (nU.mesh && !nU.mesh.isReady(aU)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      nL() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(UU) {
        this._instanceDataStorage.overridenInstanceCount = UU
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const UU = this._instanceDataStorage.engine.currentRenderPassId;
        let uU = this._instanceDataStorage.renderPasses[UU];
        return uU || (uU = new lU, this._instanceDataStorage.renderPasses[UU] = uU), uU
      }
      _preActivate() {
        const UU = this._internalMeshDataInfo,
          uU = this.vY().getRenderId();
        return UU._preActivateId === uU || (UU._preActivateId = uU, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(UU) {
        const uU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return uU.visibleInstances && (uU.visibleInstances.intermediateDefaultRenderId = UU), this
      }
      _registerInstanceForRenderId(UU, uU) {
        const FU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return FU.visibleInstances || (FU.visibleInstances = {
          defaultRenderId: uU,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), FU.visibleInstances[uU] || (void 0 === FU.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete FU.visibleInstances[FU.previousRenderId], FU.previousRenderId = uU, FU.visibleInstances[uU] = new Array), FU.visibleInstances[uU].push(UU), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.gL || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let UU, uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.nD().isLocked) return this;
        UU = "object" === typeof uU ? uU : {
          applySkeleton: uU,
          applyMorph: FU
        };
        const tU = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(UU, null, yU.n.PositionKind), tU), this
      }
      _createGlobalSubMesh(UU) {
        const uU = this.getTotalVertices();
        if (!uU || !this.WpU()) return null;
        if (this.LJ && this.LJ.length > 0) {
          const FU = this.WpU();
          if (!FU) return null;
          const tU = FU.length;
          let aU = !1;
          if (UU) aU = !0;
          else
            for (const UU of this.LJ) {
              if (UU.indexStart + UU.indexCount > tU) {
                aU = !0;
                break
              }
              if (UU.verticesStart + UU.verticesCount > uU) {
                aU = !0;
                break
              }
            }
          if (!aU) return this.LJ[0]
        }
        return this.releaseSubMeshes(), new SU.e(0, 0, uU, 0, this.getTotalIndices() || (this.isUnIndexed ? uU : 0), this)
      }
      subdivide(UU) {
        if (UU < 1) return;
        const uU = this.getTotalIndices();
        let FU = uU / UU | 0,
          tU = 0;
        for (; FU % 3 !== 0;) FU++;
        this.releaseSubMeshes();
        for (let aU = 0; aU < UU && !(tU >= uU); aU++) SU.e.CreateFromIndices(0, tU, tU + FU >= uU ? uU - tU : FU, this, void 0, !1), tU += FU;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(UU, uU, FU, tU);
        else {
          const tU = new cU.e;
          tU.set(uU, UU);
          const aU = this.vY();
          new zU.b(zU.b.RandomId(), aU, tU, FU, this)
        }
        return this
      }
      removeVerticesData(UU) {
        this._geometry && this._geometry.removeVerticesData(UU)
      }
      markVerticesDataAsUpdatable(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this.getVertexBuffer(UU);
        FU && FU.isUpdatable() !== uU && this.setVerticesData(UU, this.getVerticesData(UU), uU)
      }
      setVerticesBuffer(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = zU.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(UU, FU, uU), this
      }
      updateVerticesData(UU, uU, FU, tU) {
        return this._geometry ? (tU ? (this.makeGeometryUnique(), this.updateVerticesData(UU, uU, FU, !1)) : this._geometry.updateVerticesData(UU, uU, FU), this) : this
      }
      updateMeshPositions(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this.getVerticesData(yU.n.PositionKind);
        if (!FU) return this;
        if (UU(FU), this.updateVerticesData(yU.n.PositionKind, FU, !1, !1), uU) {
          const UU = this.WpU(),
            uU = this.getVerticesData(yU.n.NormalKind);
          if (!uU) return this;
          cU.e.ComputeNormals(FU, UU, uU), this.updateVerticesData(yU.n.NormalKind, uU, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const UU = this._geometry,
          uU = this._geometry.copy(zU.b.RandomId());
        return UU.releaseForMesh(this, !0), uU.applyToMesh(this), this
      }
      setIndexBuffer(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aU = this._geometry;
        aU || (aU = new zU.b(zU.b.RandomId(), this.vY(), void 0, void 0, this)), aU.setIndexBuffer(UU, uU, FU, tU)
      }
      setIndices(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(UU, uU, FU, tU);
        else {
          const tU = new cU.e;
          tU.indices = UU;
          const aU = this.vY();
          new zU.b(zU.b.RandomId(), aU, tU, FU, this, uU)
        }
        return this
      }
      updateIndices(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(UU, uU, FU), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(UU, uU, FU) {
        let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const aU = this.vY().uL();
        let gU;
        if (this._unIndexed)
          if (this._getRenderingFillMode(FU) === ZU.c.WireFrameFillMode) gU = UU._getLinesIndexBuffer(this.WpU(), aU);
          else gU = null;
        else switch (this._getRenderingFillMode(FU)) {
          case ZU.c.PointFillMode:
            gU = null;
            break;
          case ZU.c.WireFrameFillMode:
            gU = UU._getLinesIndexBuffer(this.WpU(), aU);
            break;
          default:
          case ZU.c.TriangleFillMode:
            gU = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(uU, gU, tU)
      }
      _bindDirect(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(UU), FU && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const UU = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const uU in UU) this._userInstancedBuffersStorage.vertexBuffers[uU] = UU[uU]
          }
          this._geometry._bind(UU, uU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(UU, uU);
        return this
      }
      _draw(UU, uU, FU) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const tU = this.vY().uL(),
          aU = tU._currentMaterialContext,
          gU = aU && aU.useVertexPulling;
        return this._unIndexed && uU !== ZU.c.WireFrameFillMode || uU == ZU.c.PointFillMode ? tU.drawArraysType(uU, UU.verticesStart, UU.verticesCount, this.forcedInstanceCount || FU) : uU == ZU.c.WireFrameFillMode ? tU.drawElementsType(uU, 0, UU._linesIndexCount, this.forcedInstanceCount || FU) : gU ? tU.drawArraysType(uU, UU.indexStart, UU.indexCount, this.forcedInstanceCount || FU) : tU.drawElementsType(uU, UU.indexStart, UU.indexCount, this.forcedInstanceCount || FU), this
      }
      registerBeforeRender(UU) {
        return this.onBeforeRenderObservable.add(UU), this
      }
      unregisterBeforeRender(UU) {
        return this.onBeforeRenderObservable.removeCallback(UU), this
      }
      registerAfterRender(UU) {
        return this.onAfterRenderObservable.add(UU), this
      }
      unregisterAfterRender(UU) {
        return this.onAfterRenderObservable.removeCallback(UU), this
      }
      _getInstancesRenderList(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (uU) return FU.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[UU] = !1, FU.batchCacheReplacementModeInFrozenMode.renderSelf[UU] = !0, FU.batchCacheReplacementModeInFrozenMode;
          if (FU.previousBatch) return FU.previousBatch
        }
        const tU = this.vY(),
          aU = tU._isInIntermediateRendering(),
          gU = aU ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          pU = FU.batchCache;
        if (pU.mustReturn = !1, pU.renderSelf[UU] = uU || !gU && this.isEnabled() && this.isVisible, pU.visibleInstances[UU] = null, FU.visibleInstances && !uU) {
          const uU = FU.visibleInstances,
            gU = tU.getRenderId(),
            nU = aU ? uU.intermediateDefaultRenderId : uU.defaultRenderId;
          pU.visibleInstances[UU] = uU[gU], !pU.visibleInstances[UU] && nU && (pU.visibleInstances[UU] = uU[nU])
        }
        return pU.hardwareInstancedRendering[UU] = !uU && this._instanceDataStorage.hardwareInstancedRendering && null !== pU.visibleInstances[UU] && void 0 !== pU.visibleInstances[UU], FU.previousBatch = pU, pU
      }
      _updateInstancedBuffers(UU, uU, FU, tU, aU, gU) {
        const pU = uU.visibleInstances[UU._id],
          nU = pU ? pU.length : 0,
          NU = uU.parent,
          dU = this._instanceDataStorage;
        let AU = NU.instancesBuffer,
          oU = NU.instancesPreviousBuffer,
          WU = 0,
          KU = 0;
        const xU = uU.renderSelf[UU._id],
          LU = this._scene.floatingOriginOffset,
          eU = !AU || FU !== NU.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !NU.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || dU.isFrozen && !eU) KU = (xU ? 1 : 0) + nU;
        else {
          const uU = this.getWorldMatrix();
          if (xU) {
            this._scene.needsPreviousWorldMatrices && (dU.masterMeshPreviousWorldMatrix ? (dU.masterMeshPreviousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), dU.masterMeshPreviousWorldMatrix.XM(uU)) : (dU.masterMeshPreviousWorldMatrix = uU.clone(), dU.masterMeshPreviousWorldMatrix.copyToArray(NU.instancesPreviousData, WU))), uU.copyToArray(NU.instancesData, WU);
            const UU = uU.opU();
            NU.instancesData[WU + 12] = UU[12] - LU.x, NU.instancesData[WU + 13] = UU[13] - LU.y, NU.instancesData[WU + 14] = UU[14] - LU.z, WU += 16, KU++
          }
          if (pU) {
            if (YU.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && UU.pL()?.needAlphaBlendingForMesh(UU.getRenderingMesh())) {
              const UU = this._scene.activeCamera.globalPosition;
              for (let uU = 0; uU < pU.length; uU++) {
                const FU = pU[uU];
                FU._distanceToCamera = PU.p.Distance(FU.nD().KdU.centerWorld, UU)
              }
              pU.sort(((UU, uU) => UU._distanceToCamera > uU._distanceToCamera ? -1 : UU._distanceToCamera < uU._distanceToCamera ? 1 : 0))
            }
            for (let UU = 0; UU < pU.length; UU++) {
              const uU = pU[UU],
                FU = uU.getWorldMatrix();
              FU.copyToArray(NU.instancesData, WU), this._scene.needsPreviousWorldMatrices && (uU._previousWorldMatrix ? (uU._previousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), uU._previousWorldMatrix.XM(FU)) : (uU._previousWorldMatrix = FU.clone(), uU._previousWorldMatrix.copyToArray(NU.instancesPreviousData, WU)));
              const tU = FU.opU();
              NU.instancesData[WU + 12] = tU[12] - LU.x, NU.instancesData[WU + 13] = tU[13] - LU.y, NU.instancesData[WU + 14] = tU[14] - LU.z, WU += 16, KU++
            }
          }
        }
        if (eU) {
          let UU;
          if (AU && AU.dispose(), oU && oU.dispose(), AU = new yU.d(tU, NU.instancesData, !0, 16, !1, !0), NU.instancesBuffer = AU, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) UU = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const uU = this._instanceDataStorage.engine.currentRenderPassId;
            UU = this._userInstancedBuffersStorage.renderPasses[uU], UU || (this._userInstancedBuffersStorage.renderPasses[uU] = UU = {})
          }
          UU.world0 = AU.createVertexBuffer("world0", 0, 4), UU.world1 = AU.createVertexBuffer("world1", 4, 4), UU.world2 = AU.createVertexBuffer("world2", 8, 4), UU.world3 = AU.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (oU = new yU.d(tU, NU.instancesPreviousData, !0, 16, !1, !0), NU.instancesPreviousBuffer = oU, UU.previousWorld0 = oU.createVertexBuffer("previousWorld0", 0, 4), UU.previousWorld1 = oU.createVertexBuffer("previousWorld1", 4, 4), UU.previousWorld2 = oU.createVertexBuffer("previousWorld2", 8, 4), UU.previousWorld3 = oU.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (AU.updateDirectly(NU.instancesData, 0, KU), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || oU.updateDirectly(NU.instancesPreviousData, 0, KU));
        this._processInstancedBuffers(pU, xU), gU && void 0 !== aU && (this.vY()._activeIndices.addCount(UU.indexCount * KU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, gU, aU), this._draw(UU, aU, KU)), !this._scene.needsPreviousWorldMatrices || eU || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || oU.updateDirectly(NU.instancesData, 0, KU)
      }
      _renderWithInstances(UU, uU, FU, tU, aU) {
        const gU = FU.visibleInstances[UU._id],
          pU = gU ? gU.length : 0,
          nU = FU.parent,
          NU = nU.instancesBufferSize,
          dU = 16 * (pU + 1) * 4;
        for (; nU.instancesBufferSize < dU;) nU.instancesBufferSize *= 2;
        return nU.instancesData && NU == nU.instancesBufferSize || (nU.instancesData = new Float32Array(nU.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !nU.instancesPreviousData || NU != nU.instancesBufferSize) && (nU.instancesPreviousData = new Float32Array(nU.instancesBufferSize / 4)), this._updateInstancedBuffers(UU, FU, NU, aU, uU, tU), aU.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(UU, uU, FU, tU) {
        const aU = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.vY()._activeIndices.addCount(UU.indexCount * aU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, FU, uU), this._draw(UU, uU, aU), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, aU) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), tU.unbindInstanceAttributes()
      }
      _processInstancedBuffers(UU, uU) {}
      _processRendering(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = this.vY(),
          dU = NU.uL();
        if (tU = this._getRenderingFillMode(tU), gU && uU.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(uU, tU, FU, dU), this;
        if (gU) this._renderWithInstances(uU, tU, aU, FU, dU);
        else {
          dU._currentDrawContext && (dU._currentDrawContext.useInstancing = !1);
          let FU = 0;
          aU.renderSelf[uU._id] && (pU && pU(!1, UU.getWorldMatrix(), nU), FU++, this._draw(uU, tU, this._instanceDataStorage.overridenInstanceCount));
          const gU = aU.visibleInstances[uU._id];
          if (gU) {
            const UU = gU.length;
            FU += UU;
            for (let FU = 0; FU < UU; FU++) {
              const UU = gU[FU].getWorldMatrix();
              pU && pU(!0, UU, nU), this._draw(uU, tU)
            }
          }
          NU._activeIndices.addCount(uU.indexCount * FU, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        UU?.instancesBuffer && (uU && UU.instancesBuffer.dispose(), UU.instancesBuffer = null), UU?.instancesPreviousBuffer && (uU && UU.instancesPreviousBuffer.dispose(), UU.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const uU in this._instanceDataStorage.renderPasses) {
          const FU = this._instanceDataStorage.renderPasses[uU];
          this._disposeInstanceDataStorageRenderPass(FU, UU)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, UU), this._userInstancedBuffersStorage) {
          for (const uU in this._userInstancedBuffersStorage.vertexBuffers) {
            const FU = this._userInstancedBuffersStorage.vertexBuffers[uU];
            FU && (UU && FU.dispose(), this._userInstancedBuffersStorage.vertexBuffers[uU] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(UU)
      }
      _releaseRenderPassId(UU) {
        const uU = this._instanceDataStorage.renderPasses[UU];
        if (uU && (this._disposeInstanceDataStorageRenderPass(uU, !0), delete this._instanceDataStorage.renderPasses[UU]), this._userInstancedBuffersStorage?.renderPasses) {
          const uU = this._userInstancedBuffersStorage.renderPasses[UU];
          if (uU)
            for (const UU in uU) uU[UU]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[UU]
        }
        const FU = this._userInstancedBuffersStorage?.interleavedBuffers;
        FU?.[UU] && (FU[UU].buffer.dispose(), delete FU[UU])
      }
      _freeze() {
        if (this.LJ) {
          for (let UU = 0; UU < this.LJ.length; UU++) this._getInstancesRenderList(UU);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const UU in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[UU].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const gU = this._scene.uL(),
          pU = gU.currentRenderPassId;
        if (void 0 !== UU && (gU.currentRenderPassId = UU), tU)(!aU || aU && tU.isInFrustum(this._scene._frustumPlanes)) && this.render(tU, !!uU, FU);
        else
          for (let nU = 0; nU < this.LJ.length; nU++) {
            const UU = this.LJ[nU];
            (!aU || aU && UU.isInFrustum(this._scene._frustumPlanes)) && this.render(UU, !!uU, FU)
          }
        return void 0 !== UU && (gU.currentRenderPassId = pU), this
      }
      directRender() {
        if (!this.LJ) return this;
        for (const UU of this.LJ) this.render(UU, !1);
        return this
      }
      render(UU, uU, FU) {
        const tU = this.vY(),
          aU = tU.uL();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const gU = tU.activeCameras?.length ?? 0,
          pU = gU > 1 && tU.activeCamera === tU.activeCameras[0] || gU <= 1,
          nU = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== aU.currentRenderPassId;
        if (pU && this._checkOcclusionQuery(nU) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const NU = this._getInstancesRenderList(UU._id, !!FU);
        if (NU.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let dU = 0,
          AU = null;
        this.ignoreCameraMaxZ && tU.activeCamera && !tU._isInIntermediateRendering() && (dU = tU.activeCamera.maxZ, AU = tU.activeCamera, tU.activeCamera.maxZ = 0, tU.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const oU = UU.getRenderingMesh(),
          WU = NU.hardwareInstancedRendering[UU._id] || oU.hasThinInstances || !!this._userInstancedBuffersStorage && !UU.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          KU = this._instanceDataStorage,
          xU = UU.pL();
        if (!xU) return AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), this;
        if (KU.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === xU) {
          if (xU._storeEffectOnSubMeshes && !UU._drawWrapper?._wasPreviouslyReady || !xU._storeEffectOnSubMeshes && !xU._getDrawWrapper()._wasPreviouslyReady) return AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), this
        } else {
          if (xU._storeEffectOnSubMeshes) {
            if (!xU.isReadyForSubMesh(this, UU, WU)) return AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), this
          } else if (!xU.isReady(this, WU)) return AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = xU
        }
        if (uU) {
          const UU = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === UU.alphaModes.length) aU.setAlphaMode(UU.alphaMode);
          else
            for (let uU = 0; uU < UU.alphaModes.length; uU++) {
              const FU = UU.alphaModes[uU];
              aU.setAlphaMode(void 0 !== FU ? FU : 2, !1, uU)
            }
        }
        let LU;
        LU = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? UU._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const eU = LU?.effect ?? null;
        for (let GU = 0, PU = tU._beforeRenderingMeshStage; GU < PU.length; GU++) {
          PU[GU].action(this, UU, NU, eU)
        }
        if (!LU || !eU) return AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), this;
        const bU = FU || this;
        let qU;
        if (!KU.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const UU = bU._getWorldMatrixDeterminant();
          qU = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), UU < 0 && (qU = qU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = qU
        }
        const CU = this._internalMeshDataInfo._effectiveMaterial._preBind(LU, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && aU.setDepthWrite(!0);
        const vU = this._internalMeshDataInfo._effectiveMaterial,
          iU = vU.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), WU || this._bind(UU, eU, iU, !1);
        const sU = bU.getWorldMatrix();
        vU._storeEffectOnSubMeshes ? vU.bindForSubMesh(sU, this, UU) : vU.bind(sU, this);
        try {
          jU.d._BindAttachmentsForEffect(aU, eU) && (!vU.backFaceCulling && vU.separateCullingPass && (aU.setState(!0, vU.zOffset, !1, !CU, vU.cullBackFaces, vU.stencil, vU.zOffsetUnits), this._processRendering(this, UU, eU, iU, NU, WU, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), aU.setState(!0, vU.zOffset, !1, CU, vU.cullBackFaces, vU.stencil, vU.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(UU)), this._processRendering(this, UU, eU, iU, NU, WU, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          jU.d._RestoreAttachments(aU)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let GU = 0, PU = tU._afterRenderingMeshStage; GU < PU.length; GU++) {
          PU[GU].action(this, UU, NU, eU)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), AU && (AU.maxZ = dU, tU.updateTransformMatrix(!0)), 2 !== tU.performancePriority || KU.isFrozen || this._freeze(), this
      }
      _renderRunFollower(UU, uU) {
        const FU = this._scene,
          tU = FU._engine;
        if (tU.isWebGPU || UU._mesh !== this || 0 !== this.instances.length || this.render !== YU.prototype.render) return !1;
        const aU = UU.pL();
        if (!aU || aU !== FU._cachedMaterial || void 0 === aU._canBindRunFollower) return !1;
        const gU = UU._drawWrapper,
          pU = gU?.effect;
        if (!pU || pU !== FU._cachedEffect || this.visibility !== FU._cachedVisibility || gU._forceRebindOnNextCall) return !1;
        const nU = this.hasThinInstances;
        if (!nU && this._userInstancedBuffersStorage) return !1;
        if (!gU._wasPreviouslyReady || gU._wasPreviouslyUsingInstances !== nU) return !1;
        const NU = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || FU._isInIntermediateRendering() || 0 !== FU._beforeRenderingMeshStage.length || 0 !== FU._afterRenderingMeshStage.length || NU._onBeforeRenderObservable?.hasObservers() || NU._onBeforeBindObservable?.hasObservers() || NU._onAfterRenderObservable?.hasObservers()) return !1;
        const dU = this.occlusionType;
        if (void 0 !== dU && dU !== JU.d.OCCLUSION_TYPE_NONE || !aU._canBindRunFollower(FU, tU, this, UU, pU)) return !1;
        const AU = this._internalAbstractMeshDataInfo,
          oU = AU._isActiveIntermediate;
        oU ? AU._isActiveIntermediate = !1 : AU._isActive = !1;
        const WU = FU.activeCameras?.length ?? 0;
        (WU > 1 && FU.activeCamera === FU.activeCameras[0] || WU <= 1) && this._checkOcclusionQuery(!1);
        const KU = this._getInstancesRenderList(UU._id);
        if (KU.mustReturn) return !0;
        if (!nU && !KU.renderSelf[UU._id]) return oU ? AU._isActiveIntermediate = !0 : AU._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (NU._effectiveMaterial = aU, uU)
          if (1 === aU.alphaModes.length) tU.setAlphaMode(aU.alphaMode);
          else
            for (let LU = 0; LU < aU.alphaModes.length; LU++) {
              const UU = aU.alphaModes[LU];
              tU.setAlphaMode(void 0 !== UU ? UU : 2, !1, LU)
            }
        if (aU.backFaceCulling || null !== aU.sideOrientation || aU._twoSidedLighting) {
          const UU = this._getWorldMatrixDeterminant();
          let uU = aU._getEffectiveOrientation(this);
          UU < 0 && (uU = uU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), NU._effectiveSideOrientation = uU
        }
        aU._preBind(gU, NU._effectiveSideOrientation), aU.forceDepthWrite && tU.setDepthWrite(!0);
        const xU = aU.fillMode;
        return nU || this._bind(UU, pU, xU, !1), aU._bindRunFollower(this.getWorldMatrix(), this, UU, pU), this._processRendering(this, UU, pU, xU, KU, nU, this._onBeforeDraw, aU), aU.unbind(), 2 === FU.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(yU.n.MatricesWeightsKind) && (this.isVerticesDataPresent(yU.n.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const UU = this.getVerticesData(yU.n.MatricesWeightsKind),
          uU = UU.length;
        for (let FU = 0; FU < uU; FU += 4) {
          const uU = UU[FU] + UU[FU + 1] + UU[FU + 2] + UU[FU + 3];
          if (0 === uU) UU[FU] = 1;
          else {
            const tU = 1 / uU;
            UU[FU] *= tU, UU[FU + 1] *= tU, UU[FU + 2] *= tU, UU[FU + 3] *= tU
          }
        }
        this.setVerticesData(yU.n.MatricesWeightsKind, UU)
      }
      _normalizeSkinWeightsAndExtra() {
        const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
          uU = this.getVerticesData(yU.n.MatricesWeightsKind),
          FU = uU.length;
        for (let tU = 0; tU < FU; tU += 4) {
          let FU = uU[tU] + uU[tU + 1] + uU[tU + 2] + uU[tU + 3];
          if (FU += UU[tU] + UU[tU + 1] + UU[tU + 2] + UU[tU + 3], 0 === FU) uU[tU] = 1;
          else {
            const aU = 1 / FU;
            uU[tU] *= aU, uU[tU + 1] *= aU, uU[tU + 2] *= aU, uU[tU + 3] *= aU, UU[tU] *= aU, UU[tU + 1] *= aU, UU[tU + 2] *= aU, UU[tU + 3] *= aU
          }
        }
        this.setVerticesData(yU.n.MatricesWeightsKind, uU), this.setVerticesData(yU.n.MatricesWeightsKind, UU)
      }
      validateSkinning() {
        const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
          uU = this.getVerticesData(yU.n.MatricesWeightsKind);
        if (null === uU || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          bo: "not skinned"
        };
        const FU = uU.length;
        let tU = 0,
          aU = 0,
          gU = 0,
          pU = 0;
        const nU = null === UU ? 4 : 8,
          NU = [];
        for (let KU = 0; KU <= nU; KU++) NU[KU] = 0;
        for (let KU = 0; KU < FU; KU += 4) {
          let FU = uU[KU],
            dU = FU,
            AU = 0 === dU ? 0 : 1;
          for (let aU = 1; aU < nU; aU++) {
            const gU = aU < 4 ? uU[KU + aU] : UU[KU + aU - 4];
            gU > FU && tU++, 0 !== gU && AU++, dU += gU, FU = gU
          }
          if (NU[AU]++, AU > gU && (gU = AU), 0 === dU) aU++;
          else {
            const FU = 1 / dU;
            let tU = 0;
            for (let aU = 0; aU < nU; aU++) tU += aU < 4 ? Math.abs(uU[KU + aU] - uU[KU + aU] * FU) : Math.abs(UU[KU + aU - 4] - UU[KU + aU - 4] * FU);
            tU > .001 && pU++
          }
        }
        const dU = this.skeleton.bones.length,
          AU = this.getVerticesData(yU.n.MatricesIndicesKind),
          oU = this.getVerticesData(yU.n.MatricesIndicesExtraKind);
        let WU = 0;
        for (let KU = 0; KU < FU; KU += 4)
          for (let UU = 0; UU < nU; UU++) {
            const uU = UU < 4 ? AU[KU + UU] : oU[KU + UU - 4];
            (uU >= dU || uU < 0) && WU++
          }
        return {
          skinned: !0,
          valid: 0 === aU && 0 === pU && 0 === WU,
          bo: "Number of Weights = " + FU / 4 + "\nMaximum influences = " + gU + "\nMissing Weights = " + aU + "\nNot Sorted = " + tU + "\nNot Normalized = " + pU + "\nWeightCounts = [" + NU + "]\nNumber of bones = " + dU + "\nBad Bone Indices = " + WU
        }
      }
      _checkDelayState() {
        const UU = this.vY();
        return this._geometry ? this._geometry.load(UU) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(UU)), this
      }
      _queueLoad(UU) {
        UU.addPendingData(this);
        const uU = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const FU = await UU._loadDelayedFileAsync(this.delayLoadingFile, uU, !0);
            FU instanceof ArrayBuffer ? this._delayLoadingFunction(FU, this) : this._delayLoadingFunction(JSON.parse(FU), this);
            for (const UU of this.instances) UU.refreshBoundingInfo(), UU._syncSubMeshes();
            this.delayLoadState = 1, UU.removePendingData(this)
          } catch (FU) {
            UU.removePendingData(this), UU.uZ || kU.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${FU}`)
          }
        })(), this
      }
      isInFrustum(UU) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(UU) && (this._checkDelayState(), !0))
      }
      setMaterialById(UU) {
        const uU = this.vY().materials;
        let FU;
        for (FU = uU.length - 1; FU > -1; FU--)
          if (uU[FU].id === UU) return this.material = uU[FU], this;
        const tU = this.vY().multiMaterials;
        for (FU = tU.length - 1; FU > -1; FU--)
          if (tU[FU].id === UU) return this.material = tU[FU], this;
        return this
      }
      getAnimatables() {
        const UU = [];
        return this.material && UU.push(this.material), this.skeleton && UU.push(this.skeleton), UU
      }
      bakeTransformIntoVertices(UU) {
        if (!this.isVerticesDataPresent(yU.n.PositionKind)) return this;
        const uU = this.LJ.splice(0);
        this._resetPointsArrayCache();
        let FU = this.getVerticesData(yU.n.PositionKind);
        const tU = PU.p.Zero();
        let aU;
        for (aU = 0; aU < FU.length; aU += 3) PU.p.TransformCoordinatesFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).toArray(FU, aU);
        if (this.setVerticesData(yU.n.PositionKind, FU, this.getVertexBuffer(yU.n.PositionKind).isUpdatable()), this.isVerticesDataPresent(yU.n.NormalKind)) {
          for (FU = this.getVerticesData(yU.n.NormalKind), aU = 0; aU < FU.length; aU += 3) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
          this.setVerticesData(yU.n.NormalKind, FU, this.getVertexBuffer(yU.n.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(yU.n.TangentKind)) {
          for (FU = this.getVerticesData(yU.n.TangentKind), aU = 0; aU < FU.length; aU += 4) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
          this.setVerticesData(yU.n.TangentKind, FU, this.getVertexBuffer(yU.n.TangentKind).isUpdatable())
        }
        return UU.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.LJ = uU, this
      }
      bakeCurrentTransformIntoVertices() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(UU), this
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (uU && void 0 === uU._addToSceneRootNodes) {
          const FU = uU;
          return wU.source = this, wU.doNotCloneChildren = FU.doNotCloneChildren, wU.clonePhysicsImpostor = FU.clonePhysicsImpostor, wU.cloneThinInstances = FU.cloneThinInstances, new YU(UU, this.vY(), wU)
        }
        return new YU(UU, this.vY(), uU, this, FU, tU)
      }
      dispose(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const FU = this._internalMeshDataInfo;
        if (FU._onBeforeDrawObservable && FU._onBeforeDrawObservable.clear(), FU._onBeforeBindObservable && FU._onBeforeBindObservable.clear(), FU._onBeforeRenderObservable && FU._onBeforeRenderObservable.clear(), FU._onAfterRenderObservable && FU._onAfterRenderObservable.clear(), FU._onBetweenPassObservable && FU._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (FU.meshMap)
            for (const UU in FU.meshMap) {
              const uU = FU.meshMap[UU];
              uU && (uU._internalMeshDataInfo._source = null, FU.meshMap[UU] = void 0)
            }
          FU._source && FU._source._internalMeshDataInfo.meshMap && (FU._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const UU = this.vY().meshes;
          for (const uU of UU) {
            const UU = uU;
            UU._internalMeshDataInfo && UU._internalMeshDataInfo._source && UU._internalMeshDataInfo._source === this && (UU._internalMeshDataInfo._source = null)
          }
        }
        FU._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(UU, uU)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(UU, uU, FU, tU, aU, gU) {
        let pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          nU = arguments.length > 7 ? arguments[7] : void 0;
        const NU = this.vY();
        return (0, CU.o)(UU, (UU => {
          const nU = UU.width,
            NU = UU.height,
            dU = this.uL().createCanvas(nU, NU).getContext("2d");
          dU.drawImage(UU, 0, 0);
          const AU = dU.getImageData(0, 0, nU, NU).data;
          this.applyDisplacementMapFromBuffer(AU, nU, NU, uU, FU, aU, gU, pU), tU && tU(this)
        }), nU || (() => {}), NU.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(UU, uU, FU, tU, aU, gU, pU) {
        let nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(yU.n.PositionKind) || !this.isVerticesDataPresent(yU.n.NormalKind) || !this.isVerticesDataPresent(yU.n.UVKind)) return kU.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const NU = this.getVerticesData(yU.n.PositionKind, !0, !0),
          dU = this.getVerticesData(yU.n.NormalKind),
          AU = this.getVerticesData(yU.n.UVKind);
        let oU = PU.p.Zero();
        const WU = PU.p.Zero(),
          KU = PU.n.Zero();
        gU = gU || PU.n.Zero(), pU = pU || new PU.n(1, 1);
        for (let xU = 0; xU < NU.length; xU += 3) {
          PU.p.FromArrayToRef(NU, xU, oU), PU.p.FromArrayToRef(dU, xU, WU), PU.n.FromArrayToRef(AU, xU / 3 * 2, KU);
          const nU = 4 * ((Math.abs(KU.x * pU.x + gU.x % 1) * (uU - 1) % uU | 0) + (Math.abs(KU.y * pU.y + gU.y % 1) * (FU - 1) % FU | 0) * uU),
            LU = .3 * (UU[nU] / 255) + .59 * (UU[nU + 1] / 255) + .11 * (UU[nU + 2] / 255);
          WU.normalize(), WU.scaleInPlace(tU + (aU - tU) * LU), oU = oU.add(WU), oU.toArray(NU, xU)
        }
        return cU.e.ComputeNormals(NU, this.WpU(), dU), nU ? (this.setVerticesData(yU.n.PositionKind, NU), this.setVerticesData(yU.n.NormalKind, dU), this.setVerticesData(yU.n.UVKind, AU)) : (this.updateVerticesData(yU.n.PositionKind, NU), this.updateVerticesData(yU.n.NormalKind, dU)), this
      }
      _getFlattenedNormals(UU, uU) {
        const FU = new Float32Array(3 * UU.length);
        let tU = 0;
        const aU = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let gU = 0; gU < UU.length; gU += 3) {
          const pU = PU.p.FromArray(uU, 3 * UU[gU]),
            nU = PU.p.FromArray(uU, 3 * UU[gU + 1]),
            NU = PU.p.FromArray(uU, 3 * UU[gU + 2]),
            dU = pU.subtract(nU),
            AU = NU.subtract(nU),
            oU = PU.p.Normalize(PU.p.Cross(dU, AU));
          aU && oU.scaleInPlace(-1);
          for (let UU = 0; UU < 3; UU++) FU[tU++] = oU.x, FU[tU++] = oU.y, FU[tU++] = oU.z
        }
        return FU
      }
      _convertToUnIndexedMesh() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = this.getVerticesDataKinds().filter((UU => !this.getVertexBuffer(UU)?.getIsInstanced())),
          FU = this.WpU(!1, !0),
          tU = {},
          aU = (UU, uU) => {
            const tU = new Float32Array(FU.length * uU);
            let aU = 0;
            for (let gU = 0; gU < FU.length; gU++)
              for (let pU = 0; pU < uU; pU++) tU[aU++] = UU[FU[gU] * uU + pU];
            return tU
          },
          gU = this.nD(),
          pU = this.geometry ? this.LJ.slice(0) : [];
        for (const nU of uU) tU[nU] = this.getVerticesData(nU);
        for (const nU of uU) {
          const uU = this.getVertexBuffer(nU),
            gU = uU.getSize();
          if (UU && nU === yU.n.NormalKind) {
            const UU = this._getFlattenedNormals(FU, tU[yU.n.PositionKind]);
            this.setVerticesData(yU.n.NormalKind, UU, uU.isUpdatable(), gU)
          } else this.setVerticesData(nU, aU(tU[nU], gU), uU.isUpdatable(), gU)
        }
        if (this.morphTargetManager) {
          for (let uU = 0; uU < this.morphTargetManager.numTargets; uU++) {
            const tU = this.morphTargetManager.getTarget(uU),
              gU = tU.getPositions();
            tU.MdU(aU(gU, 3));
            const pU = tU.getNormals();
            pU && tU.setNormals(UU ? this._getFlattenedNormals(FU, gU) : aU(pU, 3));
            const nU = tU.getTangents();
            nU && tU.setTangents(aU(nU, 3));
            const NU = tU.getUVs();
            NU && tU.setUVs(aU(NU, 2));
            const dU = tU.getColors();
            dU && tU.setColors(aU(dU, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let nU = 0; nU < FU.length; nU++) FU[nU] = nU;
        this.setIndices(FU), this._unIndexed = !0, this.releaseSubMeshes();
        for (const nU of pU) {
          const UU = nU.nD();
          SU.e.AddToMesh(nU.materialIndex, nU.indexStart, nU.indexCount, nU.indexStart, nU.indexCount, this).setBoundingInfo(UU)
        }
        return this.setBoundingInfo(gU), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = cU.e.ExtractFromMesh(this);
        let FU;
        if (UU && this.isVerticesDataPresent(yU.n.NormalKind) && uU.normals) {
          for (FU = 0; FU < uU.normals.length; FU++) uU.normals[FU] *= -1;
          this.setVerticesData(yU.n.NormalKind, uU.normals, this.isVertexBufferUpdatable(yU.n.NormalKind))
        }
        if (uU.indices) {
          let UU;
          for (FU = 0; FU < uU.indices.length; FU += 3) UU = uU.indices[FU + 1], uU.indices[FU + 1] = uU.indices[FU + 2], uU.indices[FU + 2] = UU;
          this.setIndices(uU.indices, null, this.isVertexBufferUpdatable(yU.n.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const uU = cU.e.ExtractFromMesh(this),
          FU = uU.indices && !Array.isArray(uU.indices) && Array.from ? Array.from(uU.indices) : uU.indices,
          tU = uU.positions && !Array.isArray(uU.positions) && Array.from ? Array.from(uU.positions) : uU.positions,
          aU = uU.uvs && !Array.isArray(uU.uvs) && Array.from ? Array.from(uU.uvs) : uU.uvs,
          gU = uU.normals && !Array.isArray(uU.normals) && Array.from ? Array.from(uU.normals) : uU.normals;
        if (FU && tU) {
          uU.indices = FU, uU.positions = tU, aU && (uU.uvs = aU), gU && (uU.normals = gU);
          const pU = UU + 1,
            nU = [];
          for (let UU = 0; UU < pU + 1; UU++) nU[UU] = [];
          let NU, dU;
          const AU = new PU.p(0, 0, 0),
            oU = new PU.p(0, 0, 0),
            WU = new PU.n(0, 0),
            KU = [],
            xU = [],
            LU = [];
          let eU, bU, qU, CU = tU.length;
          aU && (bU = aU.length), gU && (qU = gU.length);
          for (let UU = 0; UU < FU.length; UU += 3) {
            xU[0] = FU[UU], xU[1] = FU[UU + 1], xU[2] = FU[UU + 2];
            for (let UU = 0; UU < 3; UU++)
              if (NU = xU[UU], dU = xU[(UU + 1) % 3], void 0 === LU[NU] && void 0 === LU[dU] ? (LU[NU] = [], LU[dU] = []) : (void 0 === LU[NU] && (LU[NU] = []), void 0 === LU[dU] && (LU[dU] = [])), void 0 === LU[NU][dU] && void 0 === LU[dU][NU]) {
                LU[NU][dU] = [], AU.x = (tU[3 * dU] - tU[3 * NU]) / pU, AU.y = (tU[3 * dU + 1] - tU[3 * NU + 1]) / pU, AU.z = (tU[3 * dU + 2] - tU[3 * NU + 2]) / pU, gU && (oU.x = (gU[3 * dU] - gU[3 * NU]) / pU, oU.y = (gU[3 * dU + 1] - gU[3 * NU + 1]) / pU, oU.z = (gU[3 * dU + 2] - gU[3 * NU + 2]) / pU), aU && (WU.x = (aU[2 * dU] - aU[2 * NU]) / pU, WU.y = (aU[2 * dU + 1] - aU[2 * NU + 1]) / pU), LU[NU][dU].push(NU);
                for (let UU = 1; UU < pU; UU++) LU[NU][dU].push(tU.length / 3), tU[CU++] = tU[3 * NU] + UU * AU.x, tU[CU++] = tU[3 * NU + 1] + UU * AU.y, tU[CU++] = tU[3 * NU + 2] + UU * AU.z, gU && (gU[qU++] = gU[3 * NU] + UU * oU.x, gU[qU++] = gU[3 * NU + 1] + UU * oU.y, gU[qU++] = gU[3 * NU + 2] + UU * oU.z), aU && (aU[bU++] = aU[2 * NU] + UU * WU.x, aU[bU++] = aU[2 * NU + 1] + UU * WU.y);
                LU[NU][dU].push(dU), LU[dU][NU] = [], eU = LU[NU][dU].length;
                for (let UU = 0; UU < eU; UU++) LU[dU][NU][UU] = LU[NU][dU][eU - 1 - UU]
              } nU[0][0] = FU[UU], nU[1][0] = LU[FU[UU]][FU[UU + 1]][1], nU[1][1] = LU[FU[UU]][FU[UU + 2]][1];
            for (let uU = 2; uU < pU; uU++) {
              nU[uU][0] = LU[FU[UU]][FU[UU + 1]][uU], nU[uU][uU] = LU[FU[UU]][FU[UU + 2]][uU], AU.x = (tU[3 * nU[uU][uU]] - tU[3 * nU[uU][0]]) / uU, AU.y = (tU[3 * nU[uU][uU] + 1] - tU[3 * nU[uU][0] + 1]) / uU, AU.z = (tU[3 * nU[uU][uU] + 2] - tU[3 * nU[uU][0] + 2]) / uU, gU && (oU.x = (gU[3 * nU[uU][uU]] - gU[3 * nU[uU][0]]) / uU, oU.y = (gU[3 * nU[uU][uU] + 1] - gU[3 * nU[uU][0] + 1]) / uU, oU.z = (gU[3 * nU[uU][uU] + 2] - gU[3 * nU[uU][0] + 2]) / uU), aU && (WU.x = (aU[2 * nU[uU][uU]] - aU[2 * nU[uU][0]]) / uU, WU.y = (aU[2 * nU[uU][uU] + 1] - aU[2 * nU[uU][0] + 1]) / uU);
              for (let UU = 1; UU < uU; UU++) nU[uU][UU] = tU.length / 3, tU[CU++] = tU[3 * nU[uU][0]] + UU * AU.x, tU[CU++] = tU[3 * nU[uU][0] + 1] + UU * AU.y, tU[CU++] = tU[3 * nU[uU][0] + 2] + UU * AU.z, gU && (gU[qU++] = gU[3 * nU[uU][0]] + UU * oU.x, gU[qU++] = gU[3 * nU[uU][0] + 1] + UU * oU.y, gU[qU++] = gU[3 * nU[uU][0] + 2] + UU * oU.z), aU && (aU[bU++] = aU[2 * nU[uU][0]] + UU * WU.x, aU[bU++] = aU[2 * nU[uU][0] + 1] + UU * WU.y)
            }
            nU[pU] = LU[FU[UU + 1]][FU[UU + 2]], KU.push(nU[0][0], nU[1][0], nU[1][1]);
            for (let UU = 1; UU < pU; UU++) {
              let uU;
              for (uU = 0; uU < UU; uU++) KU.push(nU[UU][uU], nU[UU + 1][uU], nU[UU + 1][uU + 1]), KU.push(nU[UU][uU], nU[UU + 1][uU + 1], nU[UU][uU + 1]);
              KU.push(nU[UU][uU], nU[UU + 1][uU], nU[UU + 1][uU + 1])
            }
          }
          uU.indices = KU, uU.applyToMesh(this, this.isVertexBufferUpdatable(yU.n.PositionKind))
        } else kU.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const UU = cU.e.ExtractFromMesh(this),
          uU = UU.uvs,
          FU = UU.indices,
          tU = UU.positions,
          aU = UU.colors,
          gU = UU.matricesIndices,
          pU = UU.matricesWeights,
          nU = UU.matricesIndicesExtra,
          NU = UU.matricesWeightsExtra;
        if (void 0 === FU || void 0 === tU || null === FU || null === tU) kU.c.Warn("VertexData contains empty entries");
        else {
          const dU = [],
            AU = [],
            oU = [],
            WU = [],
            KU = [],
            xU = [],
            LU = [],
            eU = [];
          let bU, qU = 0;
          const CU = {};
          let vU, iU;
          for (let UU = 0; UU < FU.length; UU += 3) {
            iU = [FU[UU], FU[UU + 1], FU[UU + 2]], bU = [];
            for (let UU = 0; UU < 3; UU++) {
              bU[UU] = "";
              for (let uU = 0; uU < 3; uU++) Math.abs(tU[3 * iU[UU] + uU]) < 1e-8 && (tU[3 * iU[UU] + uU] = 0), bU[UU] += tU[3 * iU[UU] + uU] + "|"
            }
            if (bU[0] != bU[1] && bU[0] != bU[2] && bU[1] != bU[2])
              for (let UU = 0; UU < 3; UU++) {
                if (vU = CU[bU[UU]], void 0 === vU) {
                  CU[bU[UU]] = qU, vU = qU++;
                  for (let uU = 0; uU < 3; uU++) dU.push(tU[3 * iU[UU] + uU]);
                  if (null !== aU && void 0 !== aU)
                    for (let uU = 0; uU < 4; uU++) WU.push(aU[4 * iU[UU] + uU]);
                  if (null !== uU && void 0 !== uU)
                    for (let FU = 0; FU < 2; FU++) oU.push(uU[2 * iU[UU] + FU]);
                  if (null !== gU && void 0 !== gU)
                    for (let uU = 0; uU < 4; uU++) KU.push(gU[4 * iU[UU] + uU]);
                  if (null !== pU && void 0 !== pU)
                    for (let uU = 0; uU < 4; uU++) xU.push(pU[4 * iU[UU] + uU]);
                  if (null !== nU && void 0 !== nU)
                    for (let uU = 0; uU < 4; uU++) LU.push(nU[4 * iU[UU] + uU]);
                  if (null !== NU && void 0 !== NU)
                    for (let uU = 0; uU < 4; uU++) eU.push(NU[4 * iU[UU] + uU])
                }
                AU.push(vU)
              }
          }
          const sU = [];
          cU.e.ComputeNormals(dU, AU, sU), UU.positions = dU, UU.indices = AU, UU.normals = sU, null !== uU && void 0 !== uU && (UU.uvs = oU), null !== aU && void 0 !== aU && (UU.colors = WU), null !== gU && void 0 !== gU && (UU.matricesIndices = KU), null !== pU && void 0 !== pU && (UU.matricesWeights = xU), null !== nU && void 0 !== nU && (UU.matricesIndicesExtra = LU), null !== pU && void 0 !== pU && (UU.matricesWeightsExtra = eU), UU.applyToMesh(this, this.isVertexBufferUpdatable(yU.n.PositionKind))
        }
      }
      static _instancedMeshFactory(UU, uU) {
        throw (0, MU.i)("InstancedMesh")
      }
      static _PhysicsImpostorParser(UU, uU, FU) {
        throw (0, MU.i)("PhysicsImpostor")
      }
      createInstance(UU) {
        const uU = YU._instancedMeshFactory(UU, this);
        return uU.parent = this.parent, uU
      }
      synchronizeInstances() {
        for (let UU = 0; UU < this.instances.length; UU++) {
          this.instances[UU]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(UU) {
        const uU = this.WpU(),
          FU = this.getVerticesData(yU.n.PositionKind);
        if (!FU || !uU) return this;
        const tU = [];
        for (let gU = 0; gU < FU.length; gU += 3) tU.push(PU.p.FromArray(FU, gU));
        const aU = [];
        return qU.d.SyncAsyncForLoop(tU.length, 40, (UU => {
          const uU = tU.length - 1 - UU,
            FU = tU[uU];
          for (let gU = 0; gU < uU; ++gU) {
            const UU = tU[gU];
            if (FU.equals(UU)) {
              aU[uU] = gU;
              break
            }
          }
        }), (() => {
          for (let UU = 0; UU < uU.length; ++UU) uU[UU] = aU[uU[UU]] || uU[UU];
          const FU = this.LJ.slice(0);
          this.setIndices(uU), this.LJ = FU, UU && UU(this)
        })), this
      }
      serialize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), iU.d && iU.d.HasTags(this) && (UU.tags = iU.d.GetTags(this)), UU.position = this.position.opU(), this.rotationQuaternion ? UU.rotationQuaternion = this.rotationQuaternion.opU() : this.rotation && (UU.rotation = this.rotation.opU()), UU.Qo = this.Qo.opU(), this._postMultiplyPivotMatrix ? UU.pivotMatrix = this.getPivotMatrix().opU() : UU.localMatrix = this.getPivotMatrix().opU(), UU.isEnabled = this.isEnabled(!1), UU.isVisible = this.isVisible, UU.infiniteDistance = this.infiniteDistance, UU.pickable = this.oe, UU.receiveShadows = this.receiveShadows, UU.billboardMode = this.billboardMode, UU.visibility = this.visibility, UU.FL = this.FL, UU.checkCollisions = this.checkCollisions, UU.ellipsoid = this.ellipsoid.opU(), UU.ellipsoidOffset = this.ellipsoidOffset.opU(), UU.gL = this.gL, UU.isBlocker = this.isBlocker, UU.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (UU.fY = !0), this.parent && this.parent._serializeAsParent(UU), UU.isUnIndexed = this.isUnIndexed;
        const uU = this._geometry;
        if (uU && this.LJ) {
          UU.geometryUniqueId = uU.uniqueId, UU.geometryId = uU.id, UU.LJ = [];
          for (let uU = 0; uU < this.LJ.length; uU++) {
            const FU = this.LJ[uU];
            UU.LJ.push({
              materialIndex: FU.materialIndex,
              verticesStart: FU.verticesStart,
              verticesCount: FU.verticesCount,
              indexStart: FU.indexStart,
              indexCount: FU.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (UU.materialUniqueId = this.material.uniqueId, UU.materialId = this.material.id) : (this.material = null, UU.materialUniqueId = this._scene.defaultMaterial.uniqueId, UU.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (UU.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (UU.skeletonId = this.skeleton.id, UU.skeletonUniqueId = this.skeleton.uniqueId, UU.numBoneInfluencers = this.numBoneInfluencers), this.vY()._getComponent(XU.e.NAME_PHYSICSENGINE)) {
          const uU = this.getPhysicsImpostor?.();
          uU && (UU.physicsMass = uU.getParam("YA"), UU.physicsFriction = uU.getParam("friction"), UU.physicsRestitution = uU.getParam("YA"), UU.physicsImpostor = uU.type)
        }
        this.metadata && (UU.metadata = this.metadata), 0 !== this.meshBlendingTag && (UU.meshBlendingTag = this.meshBlendingTag), UU.instances = [];
        for (let FU = 0; FU < this.instances.length; FU++) {
          const uU = this.instances[FU];
          if (uU.doNotSerialize) continue;
          const tU = {
            name: uU.name,
            id: uU.id,
            isEnabled: uU.isEnabled(!1),
            isVisible: uU.isVisible,
            oe: uU.oe,
            checkCollisions: uU.checkCollisions,
            position: uU.position.opU(),
            Qo: uU.Qo.opU()
          };
          if (uU.parent && uU.parent._serializeAsParent(tU), uU.rotationQuaternion ? tU.rotationQuaternion = uU.rotationQuaternion.opU() : uU.rotation && (tU.rotation = uU.rotation.opU()), this.vY()._getComponent(XU.e.NAME_PHYSICSENGINE)) {
            const UU = uU.getPhysicsImpostor?.();
            UU && (tU.physicsMass = UU.getParam("YA"), tU.physicsFriction = UU.getParam("friction"), tU.physicsRestitution = UU.getParam("YA"), tU.physicsImpostor = UU.type)
          }
          uU.metadata && (tU.metadata = uU.metadata), uU.actionManager && (tU.actions = uU.actionManager.serialize(uU.name)), UU.instances.push(tU), IU.b.AppendSerializedAnimations(uU, tU), tU.Ie = uU.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (UU.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.saU
          }, this._userThinInstanceBuffersStorage)) {
          const uU = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const UU in this._userThinInstanceBuffersStorage.data) uU.data[UU] = Array.from(this._userThinInstanceBuffersStorage.data[UU]), uU.sizes[UU] = this._userThinInstanceBuffersStorage.sizes[UU], uU.strides[UU] = this._userThinInstanceBuffersStorage.strides[UU];
          UU.thinInstances.userThinInstance = uU
        }
        return IU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.layerMask = this.layerMask, UU.alphaIndex = this.alphaIndex, UU.hasVertexAlpha = this.hasVertexAlpha, UU.overlayAlpha = this.overlayAlpha, UU.overlayColor = this.overlayColor.opU(), UU.renderOverlay = this.renderOverlay, UU.applyFog = this.applyFog, this.actionManager && (UU.actions = this.actionManager.serialize(this.name)), UU
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const UU = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (UU && UU.vertexCount) {
          if (UU.vertexCount !== this.getTotalVertices()) return kU.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (UU.isUsingTextureForTargets) return;
          for (let uU = 0; uU < UU.numInfluencers; uU++) {
            const FU = UU.getActiveTarget(uU),
              tU = FU.getPositions();
            if (!tU) return void kU.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(yU.n.PositionKind + uU, tU, !1, 3);
            const aU = FU.getNormals();
            aU && this.geometry.setVerticesData(yU.n.NormalKind + uU, aU, !1, 3);
            const gU = FU.getTangents();
            gU && this.geometry.setVerticesData(yU.n.TangentKind + uU, gU, !1, 3);
            const pU = FU.getUVs();
            pU && this.geometry.setVerticesData(yU.n.UVKind + "_" + uU, pU, !1, 2);
            const nU = FU.getUV2s();
            nU && this.geometry.setVerticesData(yU.n.UV2Kind + "_" + uU, nU, !1, 2);
            const NU = FU.getColors();
            NU && this.geometry.setVerticesData(yU.n.ColorKind + uU, NU, !1, 4)
          }
        } else {
          let UU = 0;
          for (; this.geometry.isVerticesDataPresent(yU.n.PositionKind + UU);) this.geometry.removeVerticesData(yU.n.PositionKind + UU), this.geometry.isVerticesDataPresent(yU.n.NormalKind + UU) && this.geometry.removeVerticesData(yU.n.NormalKind + UU), this.geometry.isVerticesDataPresent(yU.n.TangentKind + UU) && this.geometry.removeVerticesData(yU.n.TangentKind + UU), this.geometry.isVerticesDataPresent(yU.n.UVKind + "_" + UU) && this.geometry.removeVerticesData(yU.n.UVKind + "_" + UU), this.geometry.isVerticesDataPresent(yU.n.UV2Kind + "_" + UU) && this.geometry.removeVerticesData(yU.n.UV2Kind + "_" + UU), this.geometry.isVerticesDataPresent(yU.n.ColorKind + UU) && this.geometry.removeVerticesData(yU.n.ColorKind + UU), UU++
        }
      }
      static Parse(UU, uU, FU) {
        let tU, aU = !1;
        if (UU.type && "LinesMesh" === UU.type ? tU = YU._LinesMeshParser(UU, uU) : UU.type && "GroundMesh" === UU.type ? tU = YU._GroundMeshParser(UU, uU) : UU.type && "GoldbergMesh" === UU.type ? tU = YU._GoldbergMeshParser(UU, uU) : UU.type && "GreasedLineMesh" === UU.type ? tU = YU._GreasedLineMeshParser(UU, uU) : UU.type && "TrailMesh" === UU.type ? tU = YU._TrailMeshParser(UU, uU) : UU.type && "GaussianSplattingMesh" === UU.type ? (tU = UU._isCompound ? YU._GaussianSplattingCompoundMeshParser(UU, uU) : YU._GaussianSplattingMeshParser(UU, uU), aU = !0) : UU.type && "GaussianSplattingPartProxyMesh" === UU.type ? (tU = YU._GaussianSplattingPartProxyMeshParser(UU, uU), aU = !0) : tU = new YU(UU.name, uU), tU.id = UU.id, tU._waitingParsedUniqueId = UU.uniqueId, iU.d && iU.d.AddTagsTo(tU, UU.tags), tU.position = PU.p.FromArray(UU.position), void 0 !== UU.metadata && (tU.metadata = UU.metadata), void 0 !== UU.meshBlendingTag && (tU.meshBlendingTag = UU.meshBlendingTag), UU.rotationQuaternion ? tU.rotationQuaternion = PU.h.FromArray(UU.rotationQuaternion) : UU.rotation && (tU.rotation = PU.p.FromArray(UU.rotation)), tU.Qo = PU.p.FromArray(UU.Qo), UU.localMatrix ? tU.setPreTransformMatrix(PU.e.FromArray(UU.localMatrix)) : UU.pivotMatrix && tU.setPivotMatrix(PU.e.FromArray(UU.pivotMatrix)), tU.QG(UU.isEnabled), tU.isVisible = UU.isVisible, tU.infiniteDistance = UU.infiniteDistance, tU.FL = !!UU.FL, tU.showBoundingBox = UU.showBoundingBox, tU.showSubMeshesBoundingBox = UU.showSubMeshesBoundingBox, void 0 !== UU.applyFog && (tU.applyFog = UU.applyFog), void 0 !== UU.pickable && (tU.oe = UU.pickable), void 0 !== UU.alphaIndex && (tU.alphaIndex = UU.alphaIndex), tU.receiveShadows = UU.receiveShadows, void 0 !== UU.billboardMode && (tU.billboardMode = UU.billboardMode), void 0 !== UU.visibility && (tU.visibility = UU.visibility), tU.checkCollisions = UU.checkCollisions, tU.gL = !!UU.gL, UU.ellipsoid && (tU.ellipsoid = PU.p.FromArray(UU.ellipsoid)), UU.ellipsoidOffset && (tU.ellipsoidOffset = PU.p.FromArray(UU.ellipsoidOffset)), null != UU.overrideMaterialSideOrientation && (tU.sideOrientation = UU.overrideMaterialSideOrientation), void 0 !== UU.sideOrientation && (tU.sideOrientation = UU.sideOrientation), void 0 !== UU.isBlocker && (tU.isBlocker = UU.isBlocker), tU._shouldGenerateFlatShading = UU.useFlatShading, UU.fY && (tU._waitingData.fY = UU.fY), void 0 !== UU.parentId && (tU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (tU._waitingParentInstanceIndex = UU.parentInstanceIndex), void 0 !== UU.actions && (tU._waitingData.actions = UU.actions), void 0 !== UU.overlayAlpha && (tU.overlayAlpha = UU.overlayAlpha), void 0 !== UU.overlayColor && (tU.overlayColor = hU.c.FromArray(UU.overlayColor)), void 0 !== UU.renderOverlay && (tU.renderOverlay = UU.renderOverlay), tU.isUnIndexed = !!UU.isUnIndexed, tU.hasVertexAlpha = UU.hasVertexAlpha, UU.delayLoadingFile ? (tU.delayLoadState = 4, tU.delayLoadingFile = FU + UU.delayLoadingFile, tU.buildBoundingInfo(PU.p.FromArray(UU.boundingBoxMinimum), PU.p.FromArray(UU.boundingBoxMaximum)), UU._binaryInfo && (tU._binaryInfo = UU._binaryInfo), tU._delayInfo = [], UU.hasUVs && tU._delayInfo.push(yU.n.UVKind), UU.hasUVs2 && tU._delayInfo.push(yU.n.UV2Kind), UU.hasUVs3 && tU._delayInfo.push(yU.n.UV3Kind), UU.hasUVs4 && tU._delayInfo.push(yU.n.UV4Kind), UU.hasUVs5 && tU._delayInfo.push(yU.n.UV5Kind), UU.hasUVs6 && tU._delayInfo.push(yU.n.UV6Kind), UU.hasColors && tU._delayInfo.push(yU.n.ColorKind), UU.hasMatricesIndices && tU._delayInfo.push(yU.n.MatricesIndicesKind), UU.hasMatricesWeights && tU._delayInfo.push(yU.n.MatricesWeightsKind), tU._delayLoadingFunction = zU.b._ImportGeometry, rU.c.ForceFullSceneLoadingForIncremental && tU._checkDelayState()) : aU || zU.b._ImportGeometry(UU, tU), UU.materialUniqueId ? tU._waitingMaterialId = UU.materialUniqueId : UU.materialId && (tU._waitingMaterialId = UU.materialId), UU.morphTargetManagerId > -1 && (tU._waitingMorphTargetManagerId = UU.morphTargetManagerId), void 0 !== UU.skeletonId && null !== UU.skeletonId && (tU.skeleton = uU.getLastSkeletonById(UU.skeletonId), tU._waitingSkeletonId = UU.skeletonId, UU.numBoneInfluencers && (tU.numBoneInfluencers = UU.numBoneInfluencers)), void 0 !== UU.skeletonUniqueId && null !== UU.skeletonUniqueId && (tU._waitingSkeletonUniqueId = UU.skeletonUniqueId), UU.animations) {
          for (let uU = 0; uU < UU.animations.length; uU++) {
            const FU = UU.animations[uU],
              aU = (0, BU.c)("BABYLON.Animation");
            aU && tU.animations.push(aU.Parse(FU))
          }
          EU.b.ParseAnimationRanges(tU, UU, uU)
        }
        if (UU.autoAnimate && uU.beginAnimation(tU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), UU.layerMask && !isNaN(UU.layerMask) ? tU.layerMask = Math.abs(parseInt(UU.layerMask)) : tU.layerMask = 268435455, UU.physicsImpostor && (tU.physicsImpostor = YU._PhysicsImpostorParser(uU, tU, UU)), UU.lodMeshIds && (tU._waitingData.lods = {
            ids: UU.lodMeshIds,
            distances: UU.lodDistances ? UU.lodDistances : null,
            coverages: UU.lodCoverages ? UU.lodCoverages : null
          }), UU.instances)
          for (let gU = 0; gU < UU.instances.length; gU++) {
            const FU = UU.instances[gU],
              aU = tU.createInstance(FU.name);
            if (FU.id && (aU.id = FU.id), iU.d && (FU.tags ? iU.d.AddTagsTo(aU, FU.tags) : iU.d.AddTagsTo(aU, UU.tags)), aU.position = PU.p.FromArray(FU.position), void 0 !== FU.metadata && (aU.metadata = FU.metadata), void 0 !== FU.parentId && (aU._waitingParentId = FU.parentId), void 0 !== FU.parentInstanceIndex && (aU._waitingParentInstanceIndex = FU.parentInstanceIndex), void 0 !== FU.isEnabled && null !== FU.isEnabled && aU.QG(FU.isEnabled), void 0 !== FU.isVisible && null !== FU.isVisible && (aU.isVisible = FU.isVisible), void 0 !== FU.oe && null !== FU.oe && (aU.oe = FU.oe), FU.rotationQuaternion ? aU.rotationQuaternion = PU.h.FromArray(FU.rotationQuaternion) : FU.rotation && (aU.rotation = PU.p.FromArray(FU.rotation)), aU.Qo = PU.p.FromArray(FU.Qo), void 0 != FU.checkCollisions && null != FU.checkCollisions && (aU.checkCollisions = FU.checkCollisions), void 0 != FU.pickable && null != FU.pickable && (aU.oe = FU.pickable), void 0 != FU.showBoundingBox && null != FU.showBoundingBox && (aU.showBoundingBox = FU.showBoundingBox), void 0 != FU.showSubMeshesBoundingBox && null != FU.showSubMeshesBoundingBox && (aU.showSubMeshesBoundingBox = FU.showSubMeshesBoundingBox), void 0 != FU.alphaIndex && null != FU.showSubMeshesBoundingBox && (aU.alphaIndex = FU.alphaIndex), FU.physicsImpostor && (aU.physicsImpostor = YU._PhysicsImpostorParser(uU, aU, FU)), void 0 !== FU.actions && (aU._waitingData.actions = FU.actions), FU.animations) {
              for (let UU = 0; UU < FU.animations.length; UU++) {
                const uU = FU.animations[UU],
                  tU = (0, BU.c)("BABYLON.Animation");
                tU && aU.animations.push(tU.Parse(uU))
              }
              EU.b.ParseAnimationRanges(aU, FU, uU), FU.autoAnimate && uU.beginAnimation(aU, FU.autoAnimateFrom, FU.autoAnimateTo, FU.autoAnimateLoop, FU.autoAnimateSpeed || 1)
            }
          }
        if (UU.thinInstances) {
          const uU = UU.thinInstances;
          if (tU.saU = !!uU.enablePicking, uU.matrixData ? (tU.IFU("matrix", new Float32Array(uU.matrixData), 16, !1), tU._thinInstanceDataStorage.matrixBufferSize = uU.matrixBufferSize, tU._thinInstanceDataStorage.instancesCount = uU.instancesCount) : tU._thinInstanceDataStorage.matrixBufferSize = uU.matrixBufferSize, UU.thinInstances.userThinInstance) {
            const uU = UU.thinInstances.userThinInstance;
            for (const UU in uU.data) tU.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !1), tU._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
          }
        }
        return tU
      }
      setPositionsForCPUSkinning() {
        const UU = this._internalMeshDataInfo;
        if (!UU._sourcePositions) {
          const uU = this.getVerticesData(yU.n.PositionKind);
          if (!uU) return UU._sourcePositions;
          UU._sourcePositions = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.PositionKind) || this.setVerticesData(yU.n.PositionKind, uU, !0)
        }
        return UU._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const UU = this._internalMeshDataInfo;
        if (!UU._sourceNormals) {
          const uU = this.getVerticesData(yU.n.NormalKind);
          if (!uU) return UU._sourceNormals;
          UU._sourceNormals = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.NormalKind) || this.setVerticesData(yU.n.NormalKind, uU, !0)
        }
        return UU._sourceNormals
      }
      applySkeleton(UU) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.vY().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.vY().getFrameId(), !this.isVerticesDataPresent(yU.n.PositionKind)) return this;
        if (!this.isVerticesDataPresent(yU.n.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(yU.n.MatricesWeightsKind)) return this;
        const uU = this.isVerticesDataPresent(yU.n.NormalKind),
          FU = this._internalMeshDataInfo;
        if (!FU._sourcePositions) {
          const UU = this.LJ.slice();
          this.setPositionsForCPUSkinning(), this.LJ = UU
        }
        uU && !FU._sourceNormals && this.setNormalsForCPUSkinning();
        let tU = this.getVerticesData(yU.n.PositionKind);
        if (!tU) return this;
        tU instanceof Float32Array || (tU = new Float32Array(tU));
        let aU = this.getVerticesData(yU.n.NormalKind);
        if (uU) {
          if (!aU) return this;
          aU instanceof Float32Array || (aU = new Float32Array(aU))
        }
        const gU = this.getVerticesData(yU.n.MatricesIndicesKind),
          pU = this.getVerticesData(yU.n.MatricesWeightsKind);
        if (!pU || !gU) return this;
        const nU = this.numBoneInfluencers > 4,
          NU = nU ? this.getVerticesData(yU.n.MatricesIndicesExtraKind) : null,
          dU = nU ? this.getVerticesData(yU.n.MatricesWeightsExtraKind) : null,
          AU = UU.getTransformMatrices(this),
          oU = PU.p.Zero(),
          WU = new PU.e,
          KU = new PU.e;
        let xU, LU = 0;
        for (let eU = 0; eU < tU.length; eU += 3, LU += 4) {
          let UU;
          for (xU = 0; xU < 4; xU++) UU = pU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * gU[LU + xU]), UU, KU), WU.addToSelf(KU));
          if (nU)
            for (xU = 0; xU < 4; xU++) UU = dU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * NU[LU + xU]), UU, KU), WU.addToSelf(KU));
          PU.p.TransformCoordinatesFromFloatsToRef(FU._sourcePositions[eU], FU._sourcePositions[eU + 1], FU._sourcePositions[eU + 2], WU, oU), oU.toArray(tU, eU), uU && (PU.p.TransformNormalFromFloatsToRef(FU._sourceNormals[eU], FU._sourceNormals[eU + 1], FU._sourceNormals[eU + 2], WU, oU), oU.toArray(aU, eU)), WU.reset()
        }
        return this.updateVerticesData(yU.n.PositionKind, tU), uU && this.updateVerticesData(yU.n.NormalKind, aU), this
      }
      static MinMax(UU) {
        let uU = null,
          FU = null;
        for (const tU of UU) {
          const UU = tU.nD().boundingBox;
          uU && FU ? (uU.minimizeInPlace(UU.minimumWorld), FU.maximizeInPlace(UU.maximumWorld)) : (uU = UU.minimumWorld.clone(), FU = UU.maximumWorld.clone())
        }
        return uU && FU ? {
          min: uU,
          max: FU
        } : {
          min: PU.p.Zero(),
          max: PU.p.Zero()
        }
      }
      static Center(UU) {
        const uU = UU instanceof Array ? YU.MinMax(UU) : UU;
        return PU.p.Center(uU.min, uU.max)
      }
      static MergeMeshes(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        return (0, sU.l)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !1))
      }
      static async MergeMeshesAsync(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, sU.i)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !0), (0, sU.c)())
      }
      static * _MergeMeshesCoroutine(UU) {
        let uU, FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tU = arguments.length > 2 ? arguments[2] : void 0,
          aU = arguments.length > 3 ? arguments[3] : void 0,
          gU = arguments.length > 4 ? arguments[4] : void 0,
          pU = arguments.length > 5 ? arguments[5] : void 0,
          nU = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (UU = UU.filter(Boolean)).length) return null;
        if (!tU) {
          let FU = 0;
          for (uU = 0; uU < UU.length; uU++)
            if (FU += UU[uU].getTotalVertices(), FU >= 65536) return kU.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const NU = UU[0];
        pU && (gU = !1, UU.sort(((UU, uU) => (UU.material?.uniqueId ?? -1) - (uU.material?.uniqueId ?? -1))));
        const dU = new Array,
          AU = new Array,
          oU = new Array,
          WU = UU[0].sideOrientation;
        for (uU = 0; uU < UU.length; uU++) {
          const FU = UU[uU];
          if (FU.JY) return kU.c.Warn("Cannot merge instance meshes."), null;
          if (WU !== FU.sideOrientation) return kU.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (gU || pU) {
            const UU = oU.reduce(((UU, uU) => Math.max(UU, uU.start + uU.count)), 0);
            if (pU)
              if (FU.material) {
                const uU = FU.material;
                if (uU instanceof QU.d) {
                  for (let UU = 0; UU < uU.BFU.length; UU++) dU.indexOf(uU.BFU[UU]) < 0 && dU.push(uU.BFU[UU]);
                  for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU.BFU[FU.LJ[tU].materialIndex])), oU.push({
                    start: UU + FU.LJ[tU].indexStart,
                    count: FU.LJ[tU].indexCount
                  })
                } else {
                  dU.indexOf(uU) < 0 && dU.push(uU);
                  for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU)), oU.push({
                    start: UU + FU.LJ[tU].indexStart,
                    count: FU.LJ[tU].indexCount
                  })
                }
              } else
                for (let uU = 0; uU < FU.LJ.length; uU++) AU.push(0), oU.push({
                  start: UU + FU.LJ[uU].indexStart,
                  count: FU.LJ[uU].indexCount
                });
            else oU.push({
              start: UU,
              count: FU.getTotalIndices()
            })
          }
        }
        if (pU && oU.length > 1) {
          let UU = 0;
          for (let uU = 1; uU < oU.length; uU++) {
            const FU = oU[UU],
              tU = oU[uU];
            AU[uU] === AU[UU] && FU.start + FU.count === tU.start ? FU.count += tU.count : (UU++, oU[UU] = tU, AU[UU] = AU[uU])
          }
          oU.length = UU + 1, AU.length = UU + 1
        }
        const KU = UU => {
            const uU = UU.computeWorldMatrix(!0);
            return {
              vertexData: cU.e.ExtractFromMesh(UU, !1, !1),
              transform: uU
            }
          },
          {
            vertexData: xU,
            transform: LU
          } = KU(UU[0]);
        nU && (yield);
        const eU = new Array(UU.length - 1);
        for (let sU = 1; sU < UU.length; sU++) eU[sU - 1] = KU(UU[sU]), nU && (yield);
        const bU = xU._mergeCoroutine(LU, eU, tU, nU, !FU);
        let qU = bU.next();
        for (; !qU.done;) nU && (yield), qU = bU.next();
        const CU = qU.value;
        aU || (aU = new YU(NU.name + "_merged", NU.vY()));
        const vU = CU._applyToCoroutine(aU, void 0, nU);
        let iU = vU.next();
        for (; !iU.done;) nU && (yield), iU = vU.next();
        if (aU.checkCollisions = NU.checkCollisions, aU.sideOrientation = NU.sideOrientation, FU)
          for (uU = 0; uU < UU.length; uU++) UU[uU].dispose();
        if (gU || pU) {
          for (aU.releaseSubMeshes(), uU = 0; uU < oU.length;) SU.e.CreateFromIndices(0, oU[uU].start, oU[uU].count, aU, void 0, !1), uU++;
          for (const UU of aU.LJ) UU.refreshBoundingInfo();
          aU.computeWorldMatrix(!0)
        }
        if (pU) {
          const UU = new QU.d(NU.name + "_merged", NU.vY());
          UU.BFU = dU;
          for (let uU = 0; uU < aU.LJ.length; uU++) aU.LJ[uU].materialIndex = AU[uU];
          aU.material = UU
        } else aU.material = NU.material;
        return aU
      }
      hFU(UU) {
        UU._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(UU)
      }
      yFU(UU) {
        const uU = UU._indexInSourceMeshInstanceArray;
        if (-1 != uU) {
          if (uU !== this.instances.length - 1) {
            const UU = this.instances[this.instances.length - 1];
            this.instances[uU] = UU, UU._indexInSourceMeshInstanceArray = uU
          }
          UU._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === ZU.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(UU) {
        const uU = this.vY();
        return uU.forcePointsCloud ? ZU.c.PointFillMode : uU.forceWireframe ? ZU.c.WireFrameFillMode : this.overrideRenderingFillMode ?? UU
      }
      setMaterialByID(UU) {
        return this.setMaterialById(UU)
      }
      static CreateRibbon(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(UU, uU, FU, tU, aU, gU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(UU, uU, FU, tU, aU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(UU, uU, FU, tU, aU, gU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(UU, uU, FU, tU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(UU, uU, FU, tU, aU, gU, pU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(UU, uU, FU, tU, aU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(UU, uU, FU, tU, aU, gU, pU, nU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(UU, uU, FU, tU, aU, gU, pU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(UU, uU, FU, tU, aU, gU, pU, nU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(UU, uU, FU, tU, aU, gU, pU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(UU, uU, FU, tU, aU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(UU, uU, FU, tU, aU, gU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(UU, uU, FU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(UU, uU, FU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(UU, uU, FU, tU, aU, gU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(UU, uU, FU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(UU) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    YU.FRONTSIDE = cU.e.FRONTSIDE, YU.BACKSIDE = cU.e.BACKSIDE, YU.DOUBLESIDE = cU.e.DOUBLESIDE, YU.DEFAULTSIDE = cU.e.DEFAULTSIDE, YU.NO_CAP = 0, YU.CAP_START = 1, YU.CAP_END = 2, YU.CAP_ALL = 3, YU.NO_FLIP = 0, YU.FLIP_TILE = 1, YU.ROTATE_TILE = 2, YU.FLIP_ROW = 3, YU.ROTATE_ROW = 4, YU.FLIP_N_ROTATE_TILE = 5, YU.FLIP_N_ROTATE_ROW = 6, YU.CENTER = 0, YU.LEFT = 1, YU.RIGHT = 2, YU.TOP = 3, YU.BOTTOM = 4, YU.INSTANCEDMESH_SORT_TRANSPARENT = !1, YU._GroundMeshParser = (UU, uU) => {
      throw (0, MU.i)("GroundMesh")
    }, YU._GoldbergMeshParser = (UU, uU) => {
      throw (0, MU.i)("GoldbergMesh")
    }, YU._LinesMeshParser = (UU, uU) => {
      throw (0, MU.i)("LinesMesh")
    }, YU._GreasedLineMeshParser = (UU, uU) => {
      throw (0, MU.i)("GreasedLineMesh")
    }, YU._GreasedLineRibbonMeshParser = (UU, uU) => {
      throw (0, MU.i)("GreasedLineRibbonMesh")
    }, YU._TrailMeshParser = (UU, uU) => {
      throw (0, MU.i)("TrailMesh")
    }, YU._GaussianSplattingMeshParser = (UU, uU) => {
      throw (0, MU.i)("GaussianSplattingMesh")
    }, YU._GaussianSplattingPartProxyMeshParser = (UU, uU) => {
      throw (0, MU.i)("GaussianSplattingPartProxyMesh")
    }, YU._GaussianSplattingCompoundMeshParser = (UU, uU) => {
      throw (0, MU.i)("GaussianSplattingCompoundMesh")
    };
    let VU = !1;

    function DU() {
      VU || (VU = !0, (0, BU.f)("BABYLON.Mesh", YU))
    }(tU = YU.prototype).VV ?? (tU.VV = (0, MU.g)("Mesh", "VV")), (aU = YU.prototype).simplify ?? (aU.simplify = (0, MU.g)("Mesh", "simplify")), (gU = YU.prototype).thinInstanceAdd ?? (gU.thinInstanceAdd = (0, MU.g)("Mesh", "thinInstanceAdd")), (pU = YU.prototype).thinInstanceAddSelf ?? (pU.thinInstanceAddSelf = (0, MU.g)("Mesh", "thinInstanceAddSelf")), (nU = YU.prototype).thinInstanceRegisterAttribute ?? (nU.thinInstanceRegisterAttribute = (0, MU.g)("Mesh", "thinInstanceRegisterAttribute")), (NU = YU.prototype).thinInstanceSetMatrixAt ?? (NU.thinInstanceSetMatrixAt = (0, MU.g)("Mesh", "thinInstanceSetMatrixAt")), (dU = YU.prototype).thinInstanceSetAttributeAt ?? (dU.thinInstanceSetAttributeAt = (0, MU.g)("Mesh", "thinInstanceSetAttributeAt")), (AU = YU.prototype).IFU ?? (AU.IFU = (0, MU.g)("Mesh", "IFU")), (oU = YU.prototype).thinInstanceGetWorldMatrices ?? (oU.thinInstanceGetWorldMatrices = (0, MU.g)("Mesh", "thinInstanceGetWorldMatrices")), (WU = YU.prototype).SFU ?? (WU.SFU = (0, MU.g)("Mesh", "SFU")), (KU = YU.prototype).thinInstancePartialBufferUpdate ?? (KU.thinInstancePartialBufferUpdate = (0, MU.g)("Mesh", "thinInstancePartialBufferUpdate")), (xU = YU.prototype).thinInstanceRefreshBoundingInfo ?? (xU.thinInstanceRefreshBoundingInfo = (0, MU.g)("Mesh", "thinInstanceRefreshBoundingInfo")), (LU = YU.prototype).getEmittedParticleSystems ?? (LU.getEmittedParticleSystems = (0, MU.g)("Mesh", "getEmittedParticleSystems")), (eU = YU.prototype).getHierarchyEmittedParticleSystems ?? (eU.getHierarchyEmittedParticleSystems = (0, MU.g)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(YU.prototype, "edgesShareWithInstances") || Object.defineProperty(YU.prototype, "edgesShareWithInstances", (0, MU.c)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(YU.prototype, "saU") || Object.defineProperty(YU.prototype, "saU", (0, MU.c)("Mesh", "saU")), Object.getOwnPropertyDescriptor(YU.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(YU.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, MU.c)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(YU.prototype, "iFU") || Object.defineProperty(YU.prototype, "iFU", (0, MU.c)("Mesh", "iFU"))
  },
  44188: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU
    });
    var tU = FU(43768),
      aU = FU(40401),
      gU = FU(43903),
      pU = FU(43658),
      nU = FU(40516),
      NU = FU(42047),
      dU = FU(43775),
      AU = FU(44185),
      oU = FU(43815),
      WU = FU(44068);
    class KU {}
    let xU = (() => {
      var UU;
      let uU, FU, xU, LU, eU = [];
      return UU = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, AU.g)(this._applyToCoroutine.bind(this)), this.uniqueId = UU._UniqueIdGenerator, UU._UniqueIdGenerator++
        }
        set(UU, uU) {
          switch (UU.length || NU.c.Warn(`Setting vertex data kind '${uU}' with an empty array`), uU) {
            case gU.n.PositionKind:
              this.positions = UU;
              break;
            case gU.n.NormalKind:
              this.normals = UU;
              break;
            case gU.n.TangentKind:
              this.tangents = UU;
              break;
            case gU.n.UVKind:
              this.uvs = UU;
              break;
            case gU.n.UV2Kind:
              this.uvs2 = UU;
              break;
            case gU.n.UV3Kind:
              this.uvs3 = UU;
              break;
            case gU.n.UV4Kind:
              this.uvs4 = UU;
              break;
            case gU.n.UV5Kind:
              this.uvs5 = UU;
              break;
            case gU.n.UV6Kind:
              this.uvs6 = UU;
              break;
            case gU.n.ColorKind:
              this.colors = UU;
              break;
            case gU.n.MatricesIndicesKind:
              this.matricesIndices = UU;
              break;
            case gU.n.MatricesWeightsKind:
              this.matricesWeights = UU;
              break;
            case gU.n.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = UU;
              break;
            case gU.n.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = UU
          }
        }
        applyToMesh(UU, uU) {
          return this._applyTo(UU, uU, !1), this
        }
        applyToGeometry(UU, uU) {
          return this._applyTo(UU, uU, !1), this
        }
        updateMesh(UU) {
          return this._update(UU), this
        }
        updateGeometry(UU) {
          return this._update(UU), this
        }* _applyToCoroutine(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (UU.setVerticesData(gU.n.PositionKind, this.positions, uU), FU && (yield)), this.normals && (UU.setVerticesData(gU.n.NormalKind, this.normals, uU), FU && (yield)), this.tangents && (UU.setVerticesData(gU.n.TangentKind, this.tangents, uU), FU && (yield)), this.uvs && (UU.setVerticesData(gU.n.UVKind, this.uvs, uU), FU && (yield)), this.uvs2 && (UU.setVerticesData(gU.n.UV2Kind, this.uvs2, uU), FU && (yield)), this.uvs3 && (UU.setVerticesData(gU.n.UV3Kind, this.uvs3, uU), FU && (yield)), this.uvs4 && (UU.setVerticesData(gU.n.UV4Kind, this.uvs4, uU), FU && (yield)), this.uvs5 && (UU.setVerticesData(gU.n.UV5Kind, this.uvs5, uU), FU && (yield)), this.uvs6 && (UU.setVerticesData(gU.n.UV6Kind, this.uvs6, uU), FU && (yield)), this.colors) {
            const tU = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            UU.setVerticesData(gU.n.ColorKind, this.colors, uU, tU), this.hasVertexAlpha && void 0 !== UU.hasVertexAlpha && (UU.hasVertexAlpha = !0), FU && (yield)
          }
          if (this.matricesIndices && (UU.setVerticesData(gU.n.MatricesIndicesKind, this.matricesIndices, uU), FU && (yield)), this.matricesWeights && (UU.setVerticesData(gU.n.MatricesWeightsKind, this.matricesWeights, uU), FU && (yield)), this.matricesIndicesExtra && (UU.setVerticesData(gU.n.MatricesIndicesExtraKind, this.matricesIndicesExtra, uU), FU && (yield)), this.matricesWeightsExtra && (UU.setVerticesData(gU.n.MatricesWeightsExtraKind, this.matricesWeightsExtra, uU), FU && (yield)), this.indices ? (UU.setIndices(this.indices, null, uU), FU && (yield)) : UU.setIndices([], null), UU.LJ && this.materialInfos && this.materialInfos.length > 1) {
            const uU = UU;
            uU.LJ = [];
            for (const UU of this.materialInfos) new WU.e(UU.materialIndex, UU.verticesStart, UU.verticesCount, UU.indexStart, UU.indexCount, uU)
          }
          return this
        }
        _update(UU, uU, FU) {
          return this.positions && UU.updateVerticesData(gU.n.PositionKind, this.positions, uU, FU), this.normals && UU.updateVerticesData(gU.n.NormalKind, this.normals, uU, FU), this.tangents && UU.updateVerticesData(gU.n.TangentKind, this.tangents, uU, FU), this.uvs && UU.updateVerticesData(gU.n.UVKind, this.uvs, uU, FU), this.uvs2 && UU.updateVerticesData(gU.n.UV2Kind, this.uvs2, uU, FU), this.uvs3 && UU.updateVerticesData(gU.n.UV3Kind, this.uvs3, uU, FU), this.uvs4 && UU.updateVerticesData(gU.n.UV4Kind, this.uvs4, uU, FU), this.uvs5 && UU.updateVerticesData(gU.n.UV5Kind, this.uvs5, uU, FU), this.uvs6 && UU.updateVerticesData(gU.n.UV6Kind, this.uvs6, uU, FU), this.colors && UU.updateVerticesData(gU.n.ColorKind, this.colors, uU, FU), this.matricesIndices && UU.updateVerticesData(gU.n.MatricesIndicesKind, this.matricesIndices, uU, FU), this.matricesWeights && UU.updateVerticesData(gU.n.MatricesWeightsKind, this.matricesWeights, uU, FU), this.matricesIndicesExtra && UU.updateVerticesData(gU.n.MatricesIndicesExtraKind, this.matricesIndicesExtra, uU, FU), this.matricesWeightsExtra && UU.updateVerticesData(gU.n.MatricesWeightsExtraKind, this.matricesWeightsExtra, uU, FU), this.indices && UU.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          const gU = aU.m.tL[0],
            pU = aU.m.tL[1];
          for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformCoordinatesToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
        }
        static _TransformVector3Normals(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          const gU = aU.m.tL[0],
            pU = aU.m.tL[1];
          for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
        }
        static _TransformVector4Normals(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          const gU = aU.m.Vector4[0],
            pU = aU.m.Vector4[1];
          for (let nU = FU; nU < FU + tU; nU += 4) aU.s.FromArrayToRef(UU, nU, gU), aU.s.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z, UU[nU + 3] = pU.w
        }
        static _FlipFaces(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length;
          for (let tU = uU; tU < uU + FU; tU += 3) {
            const uU = UU[tU + 1];
            UU[tU + 1] = UU[tU + 2], UU[tU + 2] = uU
          }
        }
        transform(uU) {
          const FU = uU.determinant() < 0;
          return this.positions && UU._TransformVector3Coordinates(this.positions, uU), this.normals && UU._TransformVector3Normals(this.normals, uU), this.tangents && UU._TransformVector4Normals(this.tangents, uU), FU && this.indices && UU._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const uU = [];
          for (const FU of this.materialInfos) {
            const tU = new UU;
            if (this.positions && (tU.positions = this.positions.slice(3 * FU.verticesStart, 3 * (FU.verticesCount + FU.verticesStart))), this.normals && (tU.normals = this.normals.slice(3 * FU.verticesStart, 3 * (FU.verticesCount + FU.verticesStart))), this.tangents && (tU.tangents = this.tangents.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.colors && (tU.colors = this.colors.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.uvs && (tU.uvs = this.uvs.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.uvs2 && (tU.uvs2 = this.uvs2.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.uvs3 && (tU.uvs3 = this.uvs3.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.uvs4 && (tU.uvs4 = this.uvs4.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.uvs5 && (tU.uvs5 = this.uvs5.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.uvs6 && (tU.uvs6 = this.uvs6.slice(2 * FU.verticesStart, 2 * (FU.verticesCount + FU.verticesStart))), this.matricesIndices && (tU.matricesIndices = this.matricesIndices.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.matricesIndicesExtra && (tU.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.matricesWeights && (tU.matricesWeights = this.matricesWeights.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.matricesWeightsExtra && (tU.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * FU.verticesStart, 4 * (FU.verticesCount + FU.verticesStart))), this.indices) {
              tU.indices = [];
              for (let UU = FU.indexStart; UU < FU.indexStart + FU.indexCount; UU++) tU.indices.push(this.indices[UU] - FU.verticesStart)
            }
            const aU = new KU;
            aU.indexStart = 0, aU.indexCount = tU.indices ? tU.indices.length : 0, aU.materialIndex = FU.materialIndex, aU.verticesStart = 0, aU.verticesCount = (tU.positions ? tU.positions.length : 0) / 3, tU.materialInfos = [aU], uU.push(tU)
          }
          return uU
        }
        merge(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const gU = Array.isArray(UU) ? UU.map((UU => ({
            vertexData: UU
          }))) : [{
            vertexData: UU
          }];
          return (0, AU.l)(this._mergeCoroutine(void 0, gU, uU, !1, FU, tU, aU))
        }* _mergeCoroutine(uU, FU) {
          let tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            aU = arguments.length > 3 ? arguments[3] : void 0,
            pU = arguments.length > 4 ? arguments[4] : void 0,
            nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            NU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let dU = FU.map((UU => UU.vertexData)),
            AU = this;
          if (NU)
            for (const UU of dU) UU && (UU._validate(), !this.normals && UU.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && UU.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && UU.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && UU.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && UU.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && UU.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && UU.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && UU.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && UU.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && UU.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && UU.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && UU.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && UU.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const UU of dU)
            if (UU)
              if (NU) this.normals && !UU.normals && (UU.normals = new Float32Array(UU.positions.length)), this.tangents && !UU.tangents && (UU.tangents = new Float32Array(UU.positions.length / 3 * 4)), this.uvs && !UU.uvs && (UU.uvs = new Float32Array(UU.positions.length / 3 * 2)), this.uvs2 && !UU.uvs2 && (UU.uvs2 = new Float32Array(UU.positions.length / 3 * 2)), this.uvs3 && !UU.uvs3 && (UU.uvs3 = new Float32Array(UU.positions.length / 3 * 2)), this.uvs4 && !UU.uvs4 && (UU.uvs4 = new Float32Array(UU.positions.length / 3 * 2)), this.uvs5 && !UU.uvs5 && (UU.uvs5 = new Float32Array(UU.positions.length / 3 * 2)), this.uvs6 && !UU.uvs6 && (UU.uvs6 = new Float32Array(UU.positions.length / 3 * 2)), this.colors && !UU.colors && (UU.colors = new Float32Array(UU.positions.length / 3 * 4), UU.colors.fill(1)), this.matricesIndices && !UU.matricesIndices && (UU.matricesIndices = new Float32Array(UU.positions.length / 3 * 4)), this.matricesWeights && !UU.matricesWeights && (UU.matricesWeights = new Float32Array(UU.positions.length / 3 * 4)), this.matricesIndicesExtra && !UU.matricesIndicesExtra && (UU.matricesIndicesExtra = new Float32Array(UU.positions.length / 3 * 4)), this.matricesWeightsExtra && !UU.matricesWeightsExtra && (UU.matricesWeightsExtra = new Float32Array(UU.positions.length / 3 * 4));
              else if (UU._validate(), !this.normals !== !UU.normals || !this.tangents !== !UU.tangents || !this.uvs !== !UU.uvs || !this.uvs2 !== !UU.uvs2 || !this.uvs3 !== !UU.uvs3 || !this.uvs4 !== !UU.uvs4 || !this.uvs5 !== !UU.uvs5 || !this.uvs6 !== !UU.uvs6 || !this.colors !== !UU.colors || !this.matricesIndices !== !UU.matricesIndices || !this.matricesWeights !== !UU.matricesWeights || !this.matricesIndicesExtra !== !UU.matricesIndicesExtra || !this.matricesWeightsExtra !== !UU.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (nU) {
            let UU, tU = 0,
              aU = 0;
            const gU = [];
            let pU = null;
            const nU = [];
            for (const FU of this.splitBasedOnMaterialID()) nU.push({
              vertexData: FU,
              transform: uU
            });
            for (const uU of FU)
              if (uU.vertexData)
                for (const UU of uU.vertexData.splitBasedOnMaterialID()) nU.push({
                  vertexData: UU,
                  transform: uU.transform
                });
            nU.sort(((UU, uU) => {
              const FU = UU.vertexData.materialInfos ? UU.vertexData.materialInfos[0].materialIndex : 0,
                tU = uU.vertexData.materialInfos ? uU.vertexData.materialInfos[0].materialIndex : 0;
              return FU > tU ? 1 : FU === tU ? 0 : -1
            }));
            for (const uU of nU) {
              const FU = uU.vertexData;
              if (UU = FU.materialInfos ? FU.materialInfos[0].materialIndex : 0, pU && pU.materialIndex === UU) pU.indexCount += FU.indices.length, pU.verticesCount += FU.positions.length / 3;
              else {
                const uU = new KU;
                uU.materialIndex = UU, uU.indexStart = tU, uU.indexCount = FU.indices.length, uU.verticesStart = aU, uU.verticesCount = FU.positions.length / 3, gU.push(uU), pU = uU
              }
              tU += FU.indices.length, aU += FU.positions.length / 3
            }
            const NU = nU.splice(0, 1)[0];
            AU = NU.vertexData, uU = NU.transform, dU = nU.map((UU => UU.vertexData)), FU = nU, this.materialInfos = gU
          }
          const oU = dU.reduce(((UU, uU) => UU + (uU.indices?.length ?? 0)), AU.indices?.length ?? 0);
          let WU = pU || dU.some((UU => UU.indices === AU.indices)) ? AU.indices?.slice() : AU.indices;
          if (oU > 0) {
            let gU = WU?.length ?? 0;
            if (WU || (WU = new Array(oU)), WU.length !== oU) {
              if (Array.isArray(WU)) WU.length = oU;
              else {
                const UU = tU || WU instanceof Uint32Array ? new Uint32Array(oU) : new Uint16Array(oU);
                UU.set(WU), WU = UU
              }
              uU && uU.determinant() < 0 && UU._FlipFaces(WU, 0, gU)
            }
            let pU = AU.positions ? AU.positions.length / 3 : 0;
            for (const {
                vertexData: uU,
                transform: tU
              }
              of FU)
              if (uU.indices) {
                for (let UU = 0; UU < uU.indices.length; UU++) WU[gU + UU] = uU.indices[UU] + pU;
                tU && tU.determinant() < 0 && UU._FlipFaces(WU, gU, uU.indices.length), pU += uU.positions.length / 3, gU += uU.indices.length, aU && (yield)
              }
          }
          return this.indices = WU, this.positions = UU._MergeElement(gU.n.PositionKind, AU.positions, uU, FU.map((UU => [UU.vertexData.positions, UU.transform]))), aU && (yield), AU.normals && (this.normals = UU._MergeElement(gU.n.NormalKind, AU.normals, uU, FU.map((UU => [UU.vertexData.normals, UU.transform]))), aU && (yield)), AU.tangents && (this.tangents = UU._MergeElement(gU.n.TangentKind, AU.tangents, uU, FU.map((UU => [UU.vertexData.tangents, UU.transform]))), aU && (yield)), AU.uvs && (this.uvs = UU._MergeElement(gU.n.UVKind, AU.uvs, uU, FU.map((UU => [UU.vertexData.uvs, UU.transform]))), aU && (yield)), AU.uvs2 && (this.uvs2 = UU._MergeElement(gU.n.UV2Kind, AU.uvs2, uU, FU.map((UU => [UU.vertexData.uvs2, UU.transform]))), aU && (yield)), AU.uvs3 && (this.uvs3 = UU._MergeElement(gU.n.UV3Kind, AU.uvs3, uU, FU.map((UU => [UU.vertexData.uvs3, UU.transform]))), aU && (yield)), AU.uvs4 && (this.uvs4 = UU._MergeElement(gU.n.UV4Kind, AU.uvs4, uU, FU.map((UU => [UU.vertexData.uvs4, UU.transform]))), aU && (yield)), AU.uvs5 && (this.uvs5 = UU._MergeElement(gU.n.UV5Kind, AU.uvs5, uU, FU.map((UU => [UU.vertexData.uvs5, UU.transform]))), aU && (yield)), AU.uvs6 && (this.uvs6 = UU._MergeElement(gU.n.UV6Kind, AU.uvs6, uU, FU.map((UU => [UU.vertexData.uvs6, UU.transform]))), aU && (yield)), AU.colors && (this.colors = UU._MergeElement(gU.n.ColorKind, AU.colors, uU, FU.map((UU => [UU.vertexData.colors, UU.transform]))), (void 0 !== AU.hasVertexAlpha || FU.some((UU => void 0 !== UU.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = AU.hasVertexAlpha || FU.some((UU => UU.vertexData.hasVertexAlpha))), aU && (yield)), AU.matricesIndices && (this.matricesIndices = UU._MergeElement(gU.n.MatricesIndicesKind, AU.matricesIndices, uU, FU.map((UU => [UU.vertexData.matricesIndices, UU.transform]))), aU && (yield)), AU.matricesWeights && (this.matricesWeights = UU._MergeElement(gU.n.MatricesWeightsKind, AU.matricesWeights, uU, FU.map((UU => [UU.vertexData.matricesWeights, UU.transform]))), aU && (yield)), AU.matricesIndicesExtra && (this.matricesIndicesExtra = UU._MergeElement(gU.n.MatricesIndicesExtraKind, AU.matricesIndicesExtra, uU, FU.map((UU => [UU.vertexData.matricesIndicesExtra, UU.transform]))), aU && (yield)), AU.matricesWeightsExtra && (this.matricesWeightsExtra = UU._MergeElement(gU.n.MatricesWeightsExtraKind, AU.matricesWeightsExtra, uU, FU.map((UU => [UU.vertexData.matricesWeightsExtra, UU.transform])))), this
        }
        static _MergeElement(uU, FU, tU, aU) {
          const pU = aU.filter((UU => null !== UU[0] && void 0 !== UU[0]));
          if (!FU && 0 == pU.length) return FU;
          if (!FU) return this._MergeElement(uU, pU[0][0], pU[0][1], pU.slice(1));
          const nU = pU.reduce(((UU, uU) => UU + uU[0].length), FU.length),
            NU = uU === gU.n.PositionKind ? UU._TransformVector3Coordinates : uU === gU.n.NormalKind ? UU._TransformVector3Normals : uU === gU.n.TangentKind ? UU._TransformVector4Normals : () => {};
          if (FU instanceof Float32Array) {
            const UU = new Float32Array(nU);
            UU.set(FU), tU && NU(UU, tU, 0, FU.length);
            let uU = FU.length;
            for (const [FU, tU] of pU) UU.set(FU, uU), tU && NU(UU, tU, uU, FU.length), uU += FU.length;
            return UU
          } {
            const UU = new Array(nU);
            for (let tU = 0; tU < FU.length; tU++) UU[tU] = FU[tU];
            tU && NU(UU, tU, 0, FU.length);
            let uU = FU.length;
            for (const [FU, tU] of pU) {
              for (let tU = 0; tU < FU.length; tU++) UU[uU + tU] = FU[tU];
              tU && NU(UU, tU, uU, FU.length), uU += FU.length
            }
            return UU
          }
        }
        _validate() {
          if (!this.positions) throw new oU.f("Positions are required", oU.e.MeshInvalidPositionsError);
          const UU = (UU, uU) => {
              const FU = (0, gU.j)(UU);
              if (uU.length % FU !== 0) throw new Error("The " + UU + "s array count must be a multiple of " + FU);
              return uU.length / FU
            },
            uU = UU(gU.n.PositionKind, this.positions),
            FU = (FU, tU) => {
              const aU = UU(FU, tU);
              if (aU !== uU) throw new Error("The " + FU + "s element count (" + aU + ") does not match the positions count (" + uU + ")")
            };
          this.normals && FU(gU.n.NormalKind, this.normals), this.tangents && FU(gU.n.TangentKind, this.tangents), this.uvs && FU(gU.n.UVKind, this.uvs), this.uvs2 && FU(gU.n.UV2Kind, this.uvs2), this.uvs3 && FU(gU.n.UV3Kind, this.uvs3), this.uvs4 && FU(gU.n.UV4Kind, this.uvs4), this.uvs5 && FU(gU.n.UV5Kind, this.uvs5), this.uvs6 && FU(gU.n.UV6Kind, this.uvs6), this.colors && FU(gU.n.ColorKind, this.colors), this.matricesIndices && FU(gU.n.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && FU(gU.n.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && FU(gU.n.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && FU(gU.n.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const uU = this.serialize();
          return UU.Parse(uU)
        }
        serialize() {
          const UU = {};
          if (this.positions && (UU.positions = Array.from(this.positions)), this.normals && (UU.normals = Array.from(this.normals)), this.tangents && (UU.tangents = Array.from(this.tangents)), this.uvs && (UU.uvs = Array.from(this.uvs)), this.uvs2 && (UU.uvs2 = Array.from(this.uvs2)), this.uvs3 && (UU.uvs3 = Array.from(this.uvs3)), this.uvs4 && (UU.uvs4 = Array.from(this.uvs4)), this.uvs5 && (UU.uvs5 = Array.from(this.uvs5)), this.uvs6 && (UU.uvs6 = Array.from(this.uvs6)), this.colors && (UU.colors = Array.from(this.colors), UU.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (UU.matricesIndices = Array.from(this.matricesIndices), UU.matricesIndicesExpanded = !0), this.matricesWeights && (UU.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (UU.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), UU.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (UU.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), UU.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            UU.materialInfos = [];
            for (const uU of this.materialInfos) {
              const FU = {
                indexStart: uU.indexStart,
                indexCount: uU.indexCount,
                materialIndex: uU.materialIndex,
                verticesStart: uU.verticesStart,
                verticesCount: uU.verticesCount
              };
              UU.materialInfos.push(FU)
            }
          }
          return UU
        }
        static ExtractFromMesh(uU, FU, tU) {
          return UU._ExtractFrom(uU, FU, tU)
        }
        static ExtractFromGeometry(uU, FU, tU) {
          return UU._ExtractFrom(uU, FU, tU)
        }
        static _ExtractFrom(uU, FU, tU) {
          const aU = new UU;
          if (uU.isVerticesDataPresent(gU.n.PositionKind) && (aU.positions = uU.getVerticesData(gU.n.PositionKind, FU, tU)), uU.isVerticesDataPresent(gU.n.NormalKind) && (aU.normals = uU.getVerticesData(gU.n.NormalKind, FU, tU)), uU.isVerticesDataPresent(gU.n.TangentKind) && (aU.tangents = uU.getVerticesData(gU.n.TangentKind, FU, tU)), uU.isVerticesDataPresent(gU.n.UVKind) && (aU.uvs = uU.getVerticesData(gU.n.UVKind, FU, tU)), uU.isVerticesDataPresent(gU.n.UV2Kind) && (aU.uvs2 = uU.getVerticesData(gU.n.UV2Kind, FU, tU)), uU.isVerticesDataPresent(gU.n.UV3Kind) && (aU.uvs3 = uU.getVerticesData(gU.n.UV3Kind, FU, tU)), uU.isVerticesDataPresent(gU.n.UV4Kind) && (aU.uvs4 = uU.getVerticesData(gU.n.UV4Kind, FU, tU)), uU.isVerticesDataPresent(gU.n.UV5Kind) && (aU.uvs5 = uU.getVerticesData(gU.n.UV5Kind, FU, tU)), uU.isVerticesDataPresent(gU.n.UV6Kind) && (aU.uvs6 = uU.getVerticesData(gU.n.UV6Kind, FU, tU)), uU.isVerticesDataPresent(gU.n.ColorKind)) {
            const UU = uU.geometry || uU,
              pU = UU.getVertexBuffer(gU.n.ColorKind),
              nU = UU.getVerticesData(gU.n.ColorKind, FU, tU);
            if (3 === pU.getSize()) {
              const UU = new Float32Array(4 * nU.length / 3);
              for (let uU = 0, FU = 0; uU < nU.length; uU += 3, FU += 4) UU[FU] = nU[uU], UU[FU + 1] = nU[uU + 1], UU[FU + 2] = nU[uU + 2], UU[FU + 3] = 1;
              aU.colors = UU
            } else {
              if (4 !== pU.getSize()) throw new Error(`Unexpected number of color components: ${pU.getSize()}`);
              aU.colors = nU
            }
          }
          return uU.isVerticesDataPresent(gU.n.MatricesIndicesKind) && (aU.matricesIndices = uU.getVerticesData(gU.n.MatricesIndicesKind, FU, tU)), uU.isVerticesDataPresent(gU.n.MatricesWeightsKind) && (aU.matricesWeights = uU.getVerticesData(gU.n.MatricesWeightsKind, FU, tU)), uU.isVerticesDataPresent(gU.n.MatricesIndicesExtraKind) && (aU.matricesIndicesExtra = uU.getVerticesData(gU.n.MatricesIndicesExtraKind, FU, tU)), uU.isVerticesDataPresent(gU.n.MatricesWeightsExtraKind) && (aU.matricesWeightsExtra = uU.getVerticesData(gU.n.MatricesWeightsExtraKind, FU, tU)), aU.indices = uU.WpU(FU, tU), aU
        }
        static CreateRibbon(UU) {
          throw (0, pU.i)("ribbonBuilder")
        }
        static CreateBox(UU) {
          throw (0, pU.i)("boxBuilder")
        }
        static CreateTiledBox(UU) {
          throw (0, pU.i)("tiledBoxBuilder")
        }
        static CreateTiledPlane(UU) {
          throw (0, pU.i)("tiledPlaneBuilder")
        }
        static CreateSphere(UU) {
          throw (0, pU.i)("sphereBuilder")
        }
        static CreateCylinder(UU) {
          throw (0, pU.i)("cylinderBuilder")
        }
        static CreateTorus(UU) {
          throw (0, pU.i)("torusBuilder")
        }
        static CreateLineSystem(UU) {
          throw (0, pU.i)("linesBuilder")
        }
        static CreateDashedLines(UU) {
          throw (0, pU.i)("linesBuilder")
        }
        static CreateGround(UU) {
          throw (0, pU.i)("groundBuilder")
        }
        static CreateTiledGround(UU) {
          throw (0, pU.i)("groundBuilder")
        }
        static CreateGroundFromHeightMap(UU) {
          throw (0, pU.i)("groundBuilder")
        }
        static CreatePlane(UU) {
          throw (0, pU.i)("planeBuilder")
        }
        static CreateDisc(UU) {
          throw (0, pU.i)("discBuilder")
        }
        static CreatePolygon(UU, uU, FU, tU, aU, gU, nU) {
          throw (0, pU.i)("polygonBuilder")
        }
        static CreateIcoSphere(UU) {
          throw (0, pU.i)("icoSphereBuilder")
        }
        static CreatePolyhedron(UU) {
          throw (0, pU.i)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || aU.p.Up();
          throw (0, pU.i)("capsuleBuilder")
        }
        static CreateTorusKnot(UU) {
          throw (0, pU.i)("torusKnotBuilder")
        }
        static ComputeNormals(UU, uU, FU, tU) {
          let gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU = !1,
            EU = !1,
            yU = !1,
            cU = !1,
            zU = 1,
            JU = 0,
            SU = null;
          tU && (hU = !!tU.facetNormals, EU = !!tU.facetPositions, yU = !!tU.facetPartitioning, zU = !0 === tU.useRightHandedSystem ? -1 : 1, JU = tU.ratio || 0, cU = !!tU.depthSort, SU = tU.distanceTo, cU && void 0 === SU && (SU = aU.p.Zero()));
          let ZU = 0,
            jU = 0,
            QU = 0,
            rU = 0;
          for (yU && tU && tU.bbSize && (ZU = tU.subDiv.X * JU / tU.bbSize.x, jU = tU.subDiv.Y * JU / tU.bbSize.y, QU = tU.subDiv.Z * JU / tU.bbSize.z, rU = tU.subDiv.max * tU.subDiv.max, tU.facetPartitioning.length = 0), gU = 0; gU < UU.length; gU++) FU[gU] = 0;
          const IU = uU.length / 3 | 0;
          for (gU = 0; gU < IU; gU++) {
            if (eU = 3 * uU[3 * gU], bU = eU + 1, qU = eU + 2, CU = 3 * uU[3 * gU + 1], vU = CU + 1, iU = CU + 2, sU = 3 * uU[3 * gU + 2], GU = sU + 1, PU = sU + 2, pU = UU[eU] - UU[CU], nU = UU[bU] - UU[vU], NU = UU[qU] - UU[iU], dU = UU[sU] - UU[CU], AU = UU[GU] - UU[vU], oU = UU[PU] - UU[iU], WU = zU * (nU * oU - NU * AU), KU = zU * (NU * dU - pU * oU), xU = zU * (pU * AU - nU * dU), LU = Math.sqrt(WU * WU + KU * KU + xU * xU), LU = 0 === LU ? 1 : LU, WU /= LU, KU /= LU, xU /= LU, hU && tU && (tU.facetNormals[gU].x = WU, tU.facetNormals[gU].y = KU, tU.facetNormals[gU].z = xU), EU && tU && (tU.facetPositions[gU].x = (UU[eU] + UU[CU] + UU[sU]) / 3, tU.facetPositions[gU].y = (UU[bU] + UU[vU] + UU[GU]) / 3, tU.facetPositions[gU].z = (UU[qU] + UU[iU] + UU[PU]) / 3), yU && tU) {
              const uU = Math.floor((tU.facetPositions[gU].x - tU.bInfo.minimum.x * JU) * ZU),
                FU = Math.floor((tU.facetPositions[gU].y - tU.bInfo.minimum.y * JU) * jU),
                aU = Math.floor((tU.facetPositions[gU].z - tU.bInfo.minimum.z * JU) * QU),
                pU = Math.floor((UU[eU] - tU.bInfo.minimum.x * JU) * ZU),
                nU = Math.floor((UU[bU] - tU.bInfo.minimum.y * JU) * jU),
                NU = Math.floor((UU[qU] - tU.bInfo.minimum.z * JU) * QU),
                dU = Math.floor((UU[CU] - tU.bInfo.minimum.x * JU) * ZU),
                AU = Math.floor((UU[vU] - tU.bInfo.minimum.y * JU) * jU),
                oU = Math.floor((UU[iU] - tU.bInfo.minimum.z * JU) * QU),
                WU = Math.floor((UU[sU] - tU.bInfo.minimum.x * JU) * ZU),
                KU = Math.floor((UU[GU] - tU.bInfo.minimum.y * JU) * jU),
                xU = Math.floor((UU[PU] - tU.bInfo.minimum.z * JU) * QU),
                LU = pU + tU.subDiv.max * nU + rU * NU,
                hU = dU + tU.subDiv.max * AU + rU * oU,
                EU = WU + tU.subDiv.max * KU + rU * xU,
                yU = uU + tU.subDiv.max * FU + rU * aU;
              tU.facetPartitioning[yU] = tU.facetPartitioning[yU] ? tU.facetPartitioning[yU] : [], tU.facetPartitioning[LU] = tU.facetPartitioning[LU] ? tU.facetPartitioning[LU] : [], tU.facetPartitioning[hU] = tU.facetPartitioning[hU] ? tU.facetPartitioning[hU] : [], tU.facetPartitioning[EU] = tU.facetPartitioning[EU] ? tU.facetPartitioning[EU] : [], tU.facetPartitioning[LU].push(gU), hU != LU && tU.facetPartitioning[hU].push(gU), EU != hU && EU != LU && tU.facetPartitioning[EU].push(gU), yU != LU && yU != hU && yU != EU && tU.facetPartitioning[yU].push(gU)
            }
            if (cU && tU && tU.facetPositions) {
              const UU = tU.depthSortedFacets[gU];
              UU.ind = 3 * gU, UU.sqDistance = aU.p.DistanceSquared(tU.facetPositions[gU], SU)
            }
            FU[eU] += WU, FU[bU] += KU, FU[qU] += xU, FU[CU] += WU, FU[vU] += KU, FU[iU] += xU, FU[sU] += WU, FU[GU] += KU, FU[PU] += xU
          }
          for (gU = 0; gU < FU.length / 3; gU++) WU = FU[3 * gU], KU = FU[3 * gU + 1], xU = FU[3 * gU + 2], LU = Math.sqrt(WU * WU + KU * KU + xU * xU), LU = 0 === LU ? 1 : LU, WU /= LU, KU /= LU, xU /= LU, FU[3 * gU] = WU, FU[3 * gU + 1] = KU, FU[3 * gU + 2] = xU
        }
        static _ComputeSides(uU, FU, tU, gU, pU, nU, NU) {
          const dU = tU.length,
            AU = gU.length;
          let oU, WU;
          switch (uU = uU || UU.DEFAULTSIDE) {
            case UU.FRONTSIDE:
              break;
            case UU.BACKSIDE:
              for (oU = 0; oU < dU; oU += 3) {
                const UU = tU[oU];
                tU[oU] = tU[oU + 2], tU[oU + 2] = UU
              }
              for (WU = 0; WU < AU; WU++) gU[WU] = -gU[WU];
              break;
            case UU.DOUBLESIDE: {
              const UU = FU.length,
                uU = UU / 3;
              for (let tU = 0; tU < UU; tU++) FU[UU + tU] = FU[tU];
              for (oU = 0; oU < dU; oU += 3) tU[oU + dU] = tU[oU + 2] + uU, tU[oU + 1 + dU] = tU[oU + 1] + uU, tU[oU + 2 + dU] = tU[oU] + uU;
              for (WU = 0; WU < AU; WU++) gU[AU + WU] = -gU[WU];
              const KU = pU.length;
              let xU;
              for (xU = 0; xU < KU; xU++) pU[xU + KU] = pU[xU];
              for (nU = nU || new aU.s(0, 0, 1, 1), NU = NU || new aU.s(0, 0, 1, 1), xU = 0, oU = 0; oU < KU / 2; oU++) pU[xU] = nU.x + (nU.z - nU.x) * pU[xU], pU[xU + 1] = nU.y + (nU.w - nU.y) * pU[xU + 1], pU[xU + KU] = NU.x + (NU.z - NU.x) * pU[xU + KU], pU[xU + KU + 1] = NU.y + (NU.w - NU.y) * pU[xU + KU + 1], xU += 2;
              break
            }
          }
        }
        static Parse(uU) {
          const FU = new UU,
            tU = uU.positions;
          tU && FU.set(tU, gU.n.PositionKind);
          const aU = uU.normals;
          aU && FU.set(aU, gU.n.NormalKind);
          const pU = uU.tangents;
          pU && FU.set(pU, gU.n.TangentKind);
          const NU = uU.uvs;
          NU && FU.set(NU, gU.n.UVKind);
          const dU = uU.uvs2;
          dU && FU.set(dU, gU.n.UV2Kind);
          const AU = uU.uvs3;
          AU && FU.set(AU, gU.n.UV3Kind);
          const oU = uU.uvs4;
          oU && FU.set(oU, gU.n.UV4Kind);
          const WU = uU.uvs5;
          WU && FU.set(WU, gU.n.UV5Kind);
          const xU = uU.uvs6;
          xU && FU.set(xU, gU.n.UV6Kind);
          const LU = uU.colors;
          LU && (FU.set(nU.e.CheckColors4(LU, tU.length / 3), gU.n.ColorKind), void 0 !== uU.hasVertexAlpha && (FU.hasVertexAlpha = uU.hasVertexAlpha));
          const eU = uU.matricesIndices;
          eU && FU.set(eU, gU.n.MatricesIndicesKind);
          const bU = uU.matricesWeights;
          bU && FU.set(bU, gU.n.MatricesWeightsKind);
          const qU = uU.indices;
          qU && (FU.indices = qU);
          const CU = uU.materialInfos;
          if (CU) {
            FU.materialInfos = [];
            for (const UU of CU) {
              const uU = new KU;
              uU.indexCount = UU.indexCount, uU.indexStart = UU.indexStart, uU.verticesCount = UU.verticesCount, uU.verticesStart = UU.verticesStart, uU.materialIndex = UU.materialIndex, FU.materialInfos.push(uU)
            }
          }
          return FU
        }
        static ImportVertexData(uU, FU) {
          const tU = UU.Parse(uU);
          FU.setAllVerticesData(tU, uU.updatable)
        }
      }, (() => {
        const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [dU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], FU = [dU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], xU = [dU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], LU = [dU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tU.j)(UU, null, uU, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: UU => "_TransformVector3Coordinates" in UU,
            get: UU => UU._TransformVector3Coordinates
          },
          metadata: aU
        }, null, eU), (0, tU.j)(UU, null, FU, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: UU => "_TransformVector3Normals" in UU,
            get: UU => UU._TransformVector3Normals
          },
          metadata: aU
        }, null, eU), (0, tU.j)(UU, null, xU, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: UU => "_TransformVector4Normals" in UU,
            get: UU => UU._TransformVector4Normals
          },
          metadata: aU
        }, null, eU), (0, tU.j)(UU, null, LU, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: UU => "_FlipFaces" in UU,
            get: UU => UU._FlipFaces
          },
          metadata: aU
        }, null, eU), aU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aU
        })
      })(), UU.FRONTSIDE = ((0, tU.l)(UU, eU), 0), UU.BACKSIDE = 1, UU.DOUBLESIDE = 2, UU.DEFAULTSIDE = 0, UU._UniqueIdGenerator = 0, UU
    })()
  },
  44266: (UU, uU, FU) => {
    var tU = FU(40401),
      aU = FU(42047),
      gU = FU(44078),
      pU = FU(44183),
      nU = FU(43903);
    const NU = "bakedVertexAnimationSettingsInstanced";

    function dU(UU) {
      const uU = UU.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return uU instanceof Float32Array || uU instanceof Uint16Array
    }

    function AU(UU, uU, FU, tU) {
      FU.xFU(Number.POSITIVE_INFINITY), tU.xFU(Number.NEGATIVE_INFINITY);
      for (let aU = 0; aU < 3 * uU; aU += 3) {
        const uU = UU[aU],
          gU = UU[aU + 1],
          pU = UU[aU + 2];
        uU < FU.x && (FU.x = uU), gU < FU.y && (FU.y = gU), pU < FU.z && (FU.z = pU), uU > tU.x && (tU.x = uU), gU > tU.y && (tU.y = gU), pU > tU.z && (tU.z = pU)
      }
    }

    function oU(UU, uU, FU) {
      FU && (UU.x -= UU.x * FU.x + FU.y, UU.y -= UU.y * FU.x + FU.y, UU.z -= UU.z * FU.x + FU.y, uU.x += uU.x * FU.x + FU.y, uU.y += uU.y * FU.x + FU.y, uU.z += uU.z * FU.x + FU.y)
    }

    function WU(UU, uU, FU, aU, gU) {
      const pU = tU.m.tL[7],
        nU = tU.m.tL[8];
      for (let NU = 0; NU < 2; ++NU)
        for (let dU = 0; dU < 2; ++dU)
          for (let AU = 0; AU < 2; ++AU) pU.set(NU ? uU.x : UU.x, dU ? uU.y : UU.y, AU ? uU.z : UU.z), tU.p.TransformCoordinatesToRef(pU, FU, nU), aU.minimizeInPlace(nU), gU.maximizeInPlace(nU)
    }

    function KU(UU, uU, FU, aU, gU) {
      const pU = tU.m.tL[7];
      for (let nU = 0; nU < 3 * uU; nU += 3) tU.p.TransformCoordinatesFromFloatsToRef(UU[nU], UU[nU + 1], UU[nU + 2], FU, pU), aU.minimizeInPlace(pU), gU.maximizeInPlace(pU)
    }
    let xU = !1;
    xU || (xU = !0, pU.e.prototype.thinInstanceAdd = function(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.vY().uL().getCaps().instancedArrays) return aU.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(UU) ? UU.length : 1);
      const FU = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(UU))
        for (let tU = 0; tU < UU.length; ++tU) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, UU[tU], tU === UU.length - 1 && uU);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, UU, uU);
      return FU
    }, pU.e.prototype.thinInstanceAddSelf = function() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(tU.e.IdentityReadOnly, UU)
    }, pU.e.prototype.thinInstanceRegisterAttribute = function(UU, uU) {
      UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), this.removeVerticesData(UU), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[UU] = uU, this._userThinInstanceBuffersStorage.sizes[UU] = uU * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[UU] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[UU]), this._userThinInstanceBuffersStorage.vertexBuffers[UU] = new nU.n(this.uL(), this._userThinInstanceBuffersStorage.data[UU], UU, !0, !1, uU, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[UU])
    }, pU.e.prototype.thinInstanceSetMatrixAt = function(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || UU >= this._thinInstanceDataStorage.instancesCount) return !1;
      const tU = this._thinInstanceDataStorage.matrixData;
      return uU.copyToArray(tU, 16 * UU), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[UU] = uU), FU && (this.SFU("matrix"), this.gL || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, pU.e.prototype.thinInstanceSetAttributeAt = function(UU, uU, FU) {
      let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[UU] || uU >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(UU, 0), this._userThinInstanceBuffersStorage.data[UU].set(FU, uU * this._userThinInstanceBuffersStorage.strides[UU]), tU && this.SFU(UU), !0)
    }, Object.defineProperty(pU.e.prototype, "iFU", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(UU) {
        const uU = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        UU <= (uU ? uU.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = UU)
      },
      enumerable: !0,
      configurable: !0
    }), pU.e.prototype._thinInstanceCreateMatrixBuffer = function(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tU = new nU.d(this.uL(), uU, !FU, 16, !1, !0);
      for (let aU = 0; aU < 4; aU++) this.setVerticesBuffer(tU.createVertexBuffer(UU + aU, 4 * aU, 4));
      return tU
    }, pU.e.prototype.IFU = function(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (FU = FU || 16, "matrix" === UU) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = uU ? uU.length : 32 * FU, this._thinInstanceDataStorage.matrixData = uU, this._thinInstanceDataStorage.worldMatrices = null, null !== uU ? (this._thinInstanceDataStorage.instancesCount = uU.length / FU, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", uU, tU), this.gL || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.gL || this.refreshBoundingInfo());
      else if ("previousMatrix" === UU) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = uU, null !== uU && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", uU, tU));
      else if ("splatIndex" === UU && uU) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = uU.length / FU, this._userThinInstanceBuffersStorage.data[UU] = uU, this._userThinInstanceBuffersStorage.strides[UU] = FU, this._userThinInstanceBuffersStorage.sizes[UU] = uU.length;
        const tU = new nU.d(this.uL(), uU, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = tU;
        for (let uU = 0; uU < 4; uU++) this.setVerticesBuffer(tU.createVertexBuffer(UU + uU, 4 * uU, 4))
      } else UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), null === uU ? this._userThinInstanceBuffersStorage?.data[UU] && (this.removeVerticesData(UU), delete this._userThinInstanceBuffersStorage.data[UU], delete this._userThinInstanceBuffersStorage.strides[UU], delete this._userThinInstanceBuffersStorage.sizes[UU], delete this._userThinInstanceBuffersStorage.vertexBuffers[UU]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[UU] = uU, this._userThinInstanceBuffersStorage.strides[UU] = FU, this._userThinInstanceBuffersStorage.sizes[UU] = uU.length, this._userThinInstanceBuffersStorage.vertexBuffers[UU] = new nU.n(this.uL(), uU, UU, !tU, !1, FU, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[UU]))
    }, pU.e.prototype.SFU = function(UU) {
      "matrix" === UU ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(UU), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === UU ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(UU), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === UU ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[UU], 0, this._thinInstanceDataStorage.instancesCount) : (UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[UU] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[UU].isUpdatable() && this._thinInstanceRecreateBuffer(UU), this._userThinInstanceBuffersStorage.vertexBuffers[UU].updateDirectly(this._userThinInstanceBuffersStorage.data[UU], 0)))
    }, pU.e.prototype.thinInstancePartialBufferUpdate = function(UU, uU, FU) {
      if ("matrix" === UU) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof uU ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * FU * Float32Array.BYTES_PER_ELEMENT, 16 * uU), 16 * FU) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(uU, FU));
      else if (UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[UU]) {
        const tU = this._userThinInstanceBuffersStorage.vertexBuffers[UU];
        if ("number" === typeof uU) {
          const tU = new Float32Array(this._userThinInstanceBuffersStorage.data[UU].buffer, this._userThinInstanceBuffersStorage.data[UU].byteOffset + FU * this._userThinInstanceBuffersStorage.strides[UU] * Float32Array.BYTES_PER_ELEMENT, uU * this._userThinInstanceBuffersStorage.strides[UU]);
          this._userThinInstanceBuffersStorage.vertexBuffers[UU].updateDirectly(tU, FU * this._userThinInstanceBuffersStorage.strides[UU])
        } else tU.updateDirectly(uU, FU)
      }
    }, pU.e.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const UU = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let uU = 0; uU < this._thinInstanceDataStorage.instancesCount; ++uU) this._thinInstanceDataStorage.worldMatrices[uU] = tU.e.FromArray(UU, 16 * uU)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, pU.e.prototype.thinInstanceRefreshBoundingInfo = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const pU = this._thinInstanceDataStorage.boundingVectors;
      if (UU || !this.rawBoundingInfo) {
        if (pU.length = 0, aU && function(UU, uU, FU) {
            const aU = UU._userThinInstanceBuffersStorage,
              pU = aU?.data[NU],
              xU = aU?.strides[NU];
            if (!pU || !xU || xU < 4 || !dU(UU)) return !1;
            const LU = UU._thinInstanceDataStorage.matrixData;
            if (!LU) return !1;
            const eU = {},
              bU = tU.m.Vector4[0],
              qU = tU.m.tL[1],
              CU = tU.m.tL[2],
              vU = tU.m.tL[3],
              iU = tU.m.tL[4],
              sU = tU.m.tL[5],
              GU = tU.m.tL[6],
              PU = tU.m.Matrix[2],
              hU = UU.geometry ? UU.geometry.boundingBias : null,
              EU = UU.getTotalVertices();
            qU.xFU(Number.POSITIVE_INFINITY), CU.xFU(Number.NEGATIVE_INFINITY), vU.xFU(Number.POSITIVE_INFINITY), iU.xFU(Number.NEGATIVE_INFINITY);
            for (let gU = 0; gU < UU._thinInstanceDataStorage.instancesCount; ++gU) {
              const uU = gU * xU;
              bU.set(pU[uU], pU[uU + 1], pU[uU + 2], pU[uU + 3]);
              const aU = UU._getData({
                applyMorph: FU,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: bU,
                updatePositionsArray: !1,
                cache: eU
              }, null, nU.n.PositionKind);
              if (!aU) return !1;
              AU(aU, EU, sU, GU), oU(sU, GU, hU), qU.minimizeInPlace(sU), CU.maximizeInPlace(GU), tU.e.FromArrayToRef(LU, 16 * gU, PU), hU ? WU(sU, GU, PU, vU, iU) : KU(aU, EU, PU, vU, iU)
            }
            return !(!isFinite(qU.x) || !isFinite(vU.x)) && (UU.nD().reConstruct(vU, iU), UU.rawBoundingInfo = new gU.e(qU, CU), function(UU, uU) {
              UU.length = 0;
              for (let FU = 0; FU < uU.boundingBox.vectors.length; ++FU) UU.push(uU.boundingBox.vectors[FU].clone())
            }(uU, UU.rawBoundingInfo), UU._updateBoundingInfo(), !0)
          }(this, pU, FU)) return;
        aU && this.bakedVertexAnimationManager?.isEnabled && dU(this) ? this.refreshBoundingInfo({
          applySkeleton: uU,
          applyMorph: FU,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(uU, FU);
        const UU = this.nD();
        this.rawBoundingInfo = new gU.e(UU.minimum, UU.maximum)
      }
      const xU = this.nD(),
        LU = this._thinInstanceDataStorage.matrixData;
      if (0 === pU.length)
        for (let tU = 0; tU < xU.boundingBox.vectors.length; ++tU) pU.push(xU.boundingBox.vectors[tU].clone());
      tU.m.tL[0].xFU(Number.POSITIVE_INFINITY), tU.m.tL[1].xFU(Number.NEGATIVE_INFINITY);
      for (let gU = 0; gU < this._thinInstanceDataStorage.instancesCount; ++gU) {
        tU.e.FromArrayToRef(LU, 16 * gU, tU.m.Matrix[0]);
        for (let UU = 0; UU < pU.length; ++UU) tU.p.TransformCoordinatesToRef(pU[UU], tU.m.Matrix[0], tU.m.tL[2]), tU.m.tL[0].minimizeInPlace(tU.m.tL[2]), tU.m.tL[1].maximizeInPlace(tU.m.tL[2])
      }
      xU.reConstruct(tU.m.tL[0], tU.m.tL[1]), this._updateBoundingInfo()
    }, pU.e.prototype._thinInstanceRecreateBuffer = function(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === UU ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, uU)) : "previousMatrix" === UU ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, uU)) : (UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[UU]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[UU] = new nU.n(this.uL(), this._userThinInstanceBuffersStorage.data[UU], UU, !uU, !1, this._userThinInstanceBuffersStorage.strides[UU], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[UU]))
    }, pU.e.prototype._thinInstanceUpdateBufferSize = function(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      UU === nU.n.ColorKind && (UU = nU.n.ColorInstanceKind);
      const FU = "matrix" === UU;
      if (!FU && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[UU])) return;
      const tU = FU ? 16 : this._userThinInstanceBuffersStorage.strides[UU],
        aU = FU ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[UU];
      let gU = FU ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[UU];
      const pU = (this._thinInstanceDataStorage.instancesCount + uU) * tU;
      let NU = aU;
      for (; NU < pU;) NU *= 2;
      if (!gU || aU != NU) {
        if (gU) {
          const UU = new Float32Array(NU);
          UU.set(gU, 0), gU = UU
        } else gU = new Float32Array(NU);
        FU ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", gU, !1), this._thinInstanceDataStorage.matrixData = gU, this._thinInstanceDataStorage.matrixBufferSize = NU, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", gU, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[UU]?.dispose(), this._userThinInstanceBuffersStorage.data[UU] = gU, this._userThinInstanceBuffersStorage.sizes[UU] = NU, this._userThinInstanceBuffersStorage.vertexBuffers[UU] = new nU.n(this.uL(), gU, UU, !0, !1, tU, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[UU]))
      }
    }, pU.e.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, pU.e.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44219: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => qU,
      e: () => LU
    });
    var tU, aU, gU, pU, nU = FU(43768),
      NU = FU(43775),
      dU = FU(43795),
      AU = FU(40427),
      oU = FU(40401),
      WU = FU(43979),
      KU = FU(40440),
      xU = FU(43658);
    let LU = (() => {
      var UU;
      let uU, FU, tU, aU, gU, pU, KU, xU, LU, eU = WU.b,
        bU = [],
        qU = [],
        CU = [],
        vU = [],
        iU = [],
        sU = [],
        GU = [],
        PU = [],
        hU = [],
        EU = [],
        yU = [],
        cU = [],
        zU = [],
        JU = [],
        SU = [],
        ZU = [],
        jU = [],
        QU = [];
      return UU = class extends eU {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(uU) {
          this._billboardMode !== uU && (this._billboardMode = uU, this._cache.useBillboardPosition = 0 !== (this._billboardMode & UU.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(UU) {
          this._infiniteDistance !== UU && (this._infiniteDistance = UU)
        }
        constructor(uU) {
          let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(uU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new oU.p(0, 0, 1), this._up = new oU.p(0, 1, 0), this._right = new oU.p(1, 0, 0), this._position = (0, nU.l)(this, bU, oU.p.Zero()), this._rotation = ((0, nU.l)(this, qU), (0, nU.l)(this, CU, oU.p.Zero())), this._rotationQuaternion = ((0, nU.l)(this, vU), (0, nU.l)(this, iU, null)), this._scaling = ((0, nU.l)(this, sU), (0, nU.l)(this, GU, oU.p.One())), this._transformToBoneReferal = ((0, nU.l)(this, PU), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, nU.l)(this, hU, UU.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, nU.l)(this, EU), (0, nU.l)(this, yU, 1)), this._infiniteDistance = ((0, nU.l)(this, cU), (0, nU.l)(this, zU, !1)), this.ignoreNonUniformScaling = ((0, nU.l)(this, JU), (0, nU.l)(this, SU, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, nU.l)(this, ZU), (0, nU.l)(this, jU, !1)), this._poseMatrix = ((0, nU.l)(this, QU), null), this._localMatrix = oU.e.Zero(), this._usePivotMatrix = !1, this._absolutePosition = oU.p.Zero(), this._absoluteScaling = oU.p.Zero(), this._absoluteRotationQuaternion = oU.h.Identity(), this._pivotMatrix = oU.e.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new AU.c, this._nonUniformScaling = !1, FU && this.vY().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(UU) {
          this._position = UU, this._markAsDirtyInternal()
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
        set rotation(UU) {
          this._rotation = UU, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get Qo() {
          return this._scaling
        }
        set Qo(UU) {
          this._scaling = UU, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(UU) {
          this._rotationQuaternion = UU, UU && this._rotation.xFU(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return oU.p.TransformNormalFromFloatsToRef(0, 0, this.vY().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return oU.p.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return oU.p.TransformNormalFromFloatsToRef(this.vY().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(UU) {
          return this._poseMatrix ? (this._poseMatrix.XM(UU), this) : (this._poseMatrix = UU.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = oU.e.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const uU = this._cache;
          return this._billboardMode === uU.billboardMode && this._billboardMode === UU.BILLBOARDMODE_NONE && (!uU.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const UU = this._cache;
          UU.localMatrixUpdated = !1, UU.billboardMode = -1, UU.infiniteDistance = !1, UU.useBillboardPosition = !1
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
        setPreTransformMatrix(UU) {
          return this.setPivotMatrix(UU, !1)
        }
        setPivotMatrix(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.XM(UU), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = uU, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = oU.e.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            uU = arguments.length > 1 ? arguments[1] : void 0,
            FU = arguments.length > 2 ? arguments[2] : void 0;
          const tU = this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0);
          tU && FU && FU(this, tU);
          for (const aU of this.getChildTransformNodes(!0)) aU.instantiateHierarchy(tU, uU, FU);
          return tU
        }
        fY() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return UU ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.xFU(0), this._rotationQuaternion = this._rotationQuaternion || oU.h.Identity(), UU.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = UU, this._absolutePosition.lFU(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get OdU() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(UU) {
          if (!UU) return this;
          let uU, FU, tU;
          if (void 0 === UU.x) {
            if (arguments.length < 3) return this;
            uU = arguments[0], FU = arguments[1], tU = arguments[2]
          } else uU = UU.x, FU = UU.y, tU = UU.z;
          if (this.parent) {
            const UU = oU.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(UU), oU.p.TransformCoordinatesFromFloatsToRef(uU, FU, tU, UU, this.position)
          } else this.position.x = uU, this.position.y = FU, this.position.z = tU;
          return this._absolutePosition.XM(UU), this
        }
        setPositionWithLocalVector(UU) {
          return this.computeWorldMatrix(), this.position = oU.p.TransformNormal(UU, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const UU = oU.m.Matrix[0];
          return this._localMatrix.invertToRef(UU), oU.p.TransformNormal(this.position, UU)
        }
        locallyTranslate(UU) {
          return this.computeWorldMatrix(!0), this.position = oU.p.TransformCoordinates(UU, this._localMatrix), this
        }
        lookAt(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const pU = UU._LookAtVectorCache,
            nU = 0 === gU ? this.position : this.getAbsolutePosition();
          if (uU.subtractToRef(nU, pU), this.setDirection(pU, FU, tU, aU), 1 === gU && this.parent)
            if (this.rotationQuaternion) {
              const UU = oU.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(UU);
              const uU = oU.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(uU), uU.invert(), UU.multiplyToRef(uU, UU), this.rotationQuaternion.fromRotationMatrix(UU)
            } else {
              const UU = oU.m.Quaternion[0];
              oU.h.FromEulerVectorToRef(this.rotation, UU);
              const uU = oU.m.Matrix[0];
              UU.toRotationMatrix(uU);
              const FU = oU.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(FU), FU.invert(), uU.multiplyToRef(FU, uU), UU.fromRotationMatrix(uU), UU.toEulerAnglesToRef(this.rotation)
            } return this
        }
        YUU(UU) {
          const uU = oU.p.Zero();
          return this.getDirectionToRef(UU, uU), uU
        }
        getDirectionToRef(UU, uU) {
          return oU.p.TransformNormalToRef(UU, this.getWorldMatrix(), uU), this
        }
        setDirection(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const aU = -Math.atan2(UU.z, UU.x) + Math.PI / 2,
            gU = Math.sqrt(UU.x * UU.x + UU.z * UU.z),
            pU = -Math.atan2(UU.y, gU);
          return this.rotationQuaternion ? oU.h.RotationYawPitchRollToRef(aU + uU, pU + FU, tU, this.rotationQuaternion) : (this.rotation.x = pU + FU, this.rotation.y = aU + uU, this.rotation.z = tU), this
        }
        setPivotPoint(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.vY().getRenderId() && this.computeWorldMatrix(!0);
          const FU = this.getWorldMatrix();
          if (1 == uU) {
            const uU = oU.m.Matrix[0];
            FU.invertToRef(uU), UU = oU.p.TransformCoordinates(UU, uU)
          }
          return this.setPivotMatrix(oU.e.Translation(-UU.x, -UU.y, -UU.z), !0)
        }
        getPivotPoint() {
          const UU = oU.p.Zero();
          return this.getPivotPointToRef(UU), UU
        }
        getPivotPointToRef(UU) {
          return UU.x = -this._pivotMatrix.m[12], UU.y = -this._pivotMatrix.m[13], UU.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const UU = oU.p.Zero();
          return this.getAbsolutePivotPointToRef(UU), UU
        }
        getAbsolutePivotPointToRef(UU) {
          return this.getPivotPointToRef(UU), oU.p.TransformCoordinatesToRef(UU, this.getWorldMatrix(), UU), this
        }
        SaU(UU) {
          if (this._isDirty) return this;
          if (this._children)
            for (const uU of this._children) uU.SaU(UU);
          return super.SaU(UU)
        }
        setParent(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!uU && !this.parent) return this;
          const aU = oU.m.Quaternion[0],
            gU = oU.m.tL[0],
            pU = oU.m.tL[1],
            nU = oU.m.Matrix[1];
          oU.e.IdentityToRef(nU);
          const NU = oU.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let dU = this.rotationQuaternion;
          return dU || (dU = UU._TmpRotation, oU.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, dU)), oU.e.ComposeToRef(this.Qo, dU, this.position, NU), this.parent && NU.multiplyToRef(this.parent.computeWorldMatrix(!0), NU), uU && (uU.computeWorldMatrix(!0).invertToRef(nU), NU.multiplyToRef(nU, NU)), NU.decompose(pU, aU, gU, FU ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.XM(aU) : aU.toEulerAnglesToRef(this.rotation), this.Qo.XM(pU), this.position.XM(gU), this.parent = uU, tU && this.setPivotMatrix(oU.e.Identity()), this
        }
        addChild(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return UU.setParent(this, uU), this
        }
        removeChild(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return UU.parent !== this || UU.setParent(null, uU), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(UU) {
          return this._nonUniformScaling !== UU && (this._nonUniformScaling = UU, !0)
        }
        attachToBone(UU, uU) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = uU, this.parent = UU, UU.getSkeleton().prepare(!0), UU.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = UU ? this._currentParentWhenAttachingToBone : null, this) : (UU && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(uU, FU, tU) {
          let aU;
          if (uU.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.xFU(0)), tU && 0 !== tU) {
            if (this.parent) {
              const UU = this.parent.getWorldMatrix(),
                tU = oU.m.Matrix[0];
              UU.invertToRef(tU), uU = oU.p.TransformNormal(uU, tU), UU.determinant() < 0 && (FU *= -1)
            }
            aU = oU.h.RotationAxisToRef(uU, FU, UU._RotationAxisCache), aU.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else aU = oU.h.RotationAxisToRef(uU, FU, UU._RotationAxisCache), this.rotationQuaternion.multiplyToRef(aU, this.rotationQuaternion);
          return this
        }
        rotateAround(UU, uU, FU) {
          uU.normalize(), this.rotationQuaternion || (this.rotationQuaternion = oU.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.xFU(0));
          const tU = oU.m.tL[0],
            aU = oU.m.tL[1],
            gU = oU.m.tL[2],
            pU = oU.m.Quaternion[0],
            nU = oU.m.Matrix[0],
            NU = oU.m.Matrix[1],
            dU = oU.m.Matrix[2],
            AU = oU.m.Matrix[3];
          return UU.subtractToRef(this.position, tU), oU.e.TranslationToRef(tU.x, tU.y, tU.z, nU), oU.e.TranslationToRef(-tU.x, -tU.y, -tU.z, NU), oU.e.RotationAxisToRef(uU, FU, dU), NU.multiplyToRef(dU, AU), AU.multiplyToRef(nU, AU), AU.decompose(aU, pU, gU), this.position.addInPlace(gU), pU.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(UU, uU, FU) {
          const tU = UU.scale(uU);
          if (FU && 0 !== FU) this.setAbsolutePosition(this.getAbsolutePosition().add(tU));
          else {
            const UU = this.getPositionExpressedInLocalSpace().add(tU);
            this.setPositionWithLocalVector(UU)
          }
          return this
        }
        addRotation(UU, uU, FU) {
          let tU;
          this.rotationQuaternion ? tU = this.rotationQuaternion : (tU = oU.m.Quaternion[1], oU.h.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, tU));
          const aU = oU.m.Quaternion[0];
          return oU.h.RotationYawPitchRollToRef(uU, UU, FU, aU), tU.multiplyInPlace(aU), this.rotationQuaternion || tU.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== UU.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const tU = this.vY().getRenderId();
          if (!this._isDirty && !uU && (this._currentRenderId === tU || this.isSynchronized())) return this._currentRenderId = tU, this._worldMatrix;
          FU = FU || this.vY().activeCamera, this._updateCache();
          const aU = this._cache;
          aU.pivotMatrixUpdated = !1, aU.billboardMode = this.billboardMode, aU.infiniteDistance = this.infiniteDistance, aU.parent = this._parentNode, this._currentRenderId = tU, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const gU = this._getEffectiveParent(),
            pU = UU._TmpScaling;
          let nU, NU = this._position;
          if (this._infiniteDistance && !this.parent && FU) {
            const uU = FU.getWorldMatrix().m;
            NU = UU._TmpTranslation, NU.lFU(this._position.x + uU[12], this._position.y + uU[13], this._position.z + uU[14])
          }
          if (pU.lFU(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, nU = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(oU.h.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.lFU(0, 0, 0))
            }
          } else nU = UU._TmpRotation, oU.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, nU);
          if (this._usePivotMatrix) {
            const UU = oU.m.Matrix[1];
            oU.e.ScalingToRef(pU.x, pU.y, pU.z, UU);
            const uU = oU.m.Matrix[0];
            nU.toRotationMatrix(uU), this._pivotMatrix.multiplyToRef(UU, oU.m.Matrix[4]), oU.m.Matrix[4].multiplyToRef(uU, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(NU.x, NU.y, NU.z)
          } else oU.e.ComposeToRef(pU, nU, NU, this._localMatrix);
          if (gU && gU.getWorldMatrix) {
            if (uU && gU.computeWorldMatrix(uU), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const UU = this.parent;
                UU.getSkeleton().prepare(), UU.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), oU.m.Matrix[7])
              } else oU.m.Matrix[7].XM(gU.getWorldMatrix());
              const uU = oU.m.tL[5],
                FU = oU.m.tL[6],
                tU = oU.m.Quaternion[0];
              oU.m.Matrix[7].decompose(FU, tU, uU), oU.e.ScalingToRef(FU.x, FU.y, FU.z, oU.m.Matrix[7]), oU.m.Matrix[7].setTranslation(uU), UU.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(tU, uU), this._localMatrix.setTranslation(uU)), this._localMatrix.multiplyToRef(oU.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const UU = this.parent;
              UU.getSkeleton().prepare(), this._localMatrix.multiplyToRef(UU.getFinalMatrix(), oU.m.Matrix[6]), oU.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(gU.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.XM(this._localMatrix);
          if (FU && this.billboardMode)
            if (aU.useBillboardPosition) {
              const uU = oU.m.tL[0];
              this._worldMatrix.getTranslationToRef(uU);
              const tU = FU.globalPosition;
              this._worldMatrix.invertToRef(oU.m.Matrix[1]);
              const aU = oU.m.tL[1];
              oU.p.TransformCoordinatesToRef(tU, oU.m.Matrix[1], aU), aU.normalize();
              const gU = -Math.atan2(aU.z, aU.x) + Math.PI / 2,
                pU = Math.sqrt(aU.x * aU.x + aU.z * aU.z),
                nU = -Math.atan2(aU.y, pU);
              if (oU.h.RotationYawPitchRollToRef(gU, nU, 0, oU.m.Quaternion[0]), (this.billboardMode & UU.BILLBOARDMODE_ALL) !== UU.BILLBOARDMODE_ALL) {
                const uU = oU.m.tL[1];
                oU.m.Quaternion[0].toEulerAnglesToRef(uU), (this.billboardMode & UU.BILLBOARDMODE_X) !== UU.BILLBOARDMODE_X && (uU.x = 0), (this.billboardMode & UU.BILLBOARDMODE_Y) !== UU.BILLBOARDMODE_Y && (uU.y = 0), (this.billboardMode & UU.BILLBOARDMODE_Z) !== UU.BILLBOARDMODE_Z && (uU.z = 0), oU.e.RotationYawPitchRollToRef(uU.y, uU.x, uU.z, oU.m.Matrix[0])
              } else oU.e.FromQuaternionToRef(oU.m.Quaternion[0], oU.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(oU.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(oU.m.tL[0])
            } else {
              const uU = oU.m.tL[0];
              this._worldMatrix.getTranslationToRef(uU), oU.m.Matrix[1].XM(FU.getViewMatrix());
              const tU = this.vY().useRightHandedSystem;
              if (tU && oU.m.Matrix[1].multiplyToRef(UU._TmpRHRestore, oU.m.Matrix[1]), oU.m.Matrix[1].setTranslationFromFloats(0, 0, 0), oU.m.Matrix[1].invertToRef(oU.m.Matrix[0]), (this.billboardMode & UU.BILLBOARDMODE_ALL) !== UU.BILLBOARDMODE_ALL) {
                oU.m.Matrix[0].decompose(void 0, oU.m.Quaternion[0], void 0);
                const uU = oU.m.tL[1];
                oU.m.Quaternion[0].toEulerAnglesToRef(uU), (this.billboardMode & UU.BILLBOARDMODE_X) !== UU.BILLBOARDMODE_X && (uU.x = 0), (this.billboardMode & UU.BILLBOARDMODE_Y) !== UU.BILLBOARDMODE_Y && (uU.y = 0), (this.billboardMode & UU.BILLBOARDMODE_Z) !== UU.BILLBOARDMODE_Z && (uU.z = 0), tU && (uU.y += Math.PI), oU.e.RotationYawPitchRollToRef(uU.y, uU.x, uU.z, oU.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(oU.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(oU.m.tL[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : gU && gU._nonUniformScaling ? this._updateNonUniformScalingState(gU._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.lFU(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = oU.e.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), UU) {
            const UU = this.getChildren();
            for (let uU = 0; uU < UU.length; ++uU) {
              const FU = UU[uU];
              if (FU) {
                FU.computeWorldMatrix();
                const UU = oU.m.Matrix[0];
                FU._localMatrix.multiplyToRef(this._localMatrix, UU);
                const uU = oU.m.Quaternion[0];
                UU.decompose(FU.Qo, uU, FU.position), FU.rotationQuaternion ? FU.rotationQuaternion.XM(uU) : uU.toEulerAnglesToRef(FU.rotation)
              }
            }
          }
          this.Qo.lFU(1, 1, 1), this.position.lFU(0, 0, 0), this.rotation.lFU(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = oU.h.Identity()), this._worldMatrix = oU.e.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(UU) {
          return this.onAfterWorldMatrixUpdateObservable.add(UU), this
        }
        unregisterAfterWorldMatrixUpdate(UU) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(UU), this
        }
        getPositionInCameraSpace() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return UU || (UU = this.vY().activeCamera), oU.p.TransformCoordinates(this.getAbsolutePosition(), UU.getViewMatrix())
        }
        getDistanceToCamera() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return UU || (UU = this.vY().activeCamera), this.getAbsolutePosition().subtract(UU.globalPosition).length()
        }
        clone(uU, FU, tU) {
          const aU = dU.b.Clone((() => new UU(uU, this.vY())), this);
          if (aU.name = uU, aU.id = uU, FU && (aU.parent = FU), !tU) {
            const UU = this.getDescendants(!0);
            for (let FU = 0; FU < UU.length; FU++) {
              const tU = UU[FU];
              tU.clone && tU.clone(uU + "." + tU.name, aU)
            }
          }
          return aU
        }
        serialize(UU) {
          const uU = dU.b.Serialize(this, UU);
          return uU.type = this.getClassName(), uU.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(uU), uU.localMatrix = this.getPivotMatrix().opU(), uU.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (uU.fY = !0), dU.b.AppendSerializedAnimations(this, uU), uU.Ie = this.serializeAnimationRanges(), uU
        }
        getChildTransformNodes(uU, FU) {
          const tU = [];
          return this._getDescendants(tU, uU, (uU => (!FU || FU(uU)) && uU instanceof UU)), tU
        }
        dispose(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.vY().stopAnimation(this), this.vY().removeTransformNode(this), this._parentContainer) {
            const UU = this._parentContainer.transformNodes.indexOf(this);
            UU > -1 && this._parentContainer.transformNodes.splice(UU, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), UU) {
            const UU = this.getChildTransformNodes(!0);
            for (const uU of UU) uU.parent = null, uU.computeWorldMatrix(!0)
          }
          super.dispose(UU, uU)
        }
        normalizeToUnitCube() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0,
            tU = null,
            aU = null;
          uU && (this.rotationQuaternion ? (aU = this.rotationQuaternion.clone(), this.rotationQuaternion.lFU(0, 0, 0, 1)) : this.rotation && (tU = this.rotation.clone(), this.rotation.lFU(0, 0, 0)));
          const gU = this.getHierarchyBoundingVectors(UU, FU),
            pU = gU.max.subtract(gU.min),
            nU = Math.max(pU.x, pU.y, pU.z);
          if (0 === nU) return this;
          const NU = 1 / nU;
          return this.Qo.scaleInPlace(NU), uU && (this.rotationQuaternion && aU ? this.rotationQuaternion.XM(aU) : this.rotation && tU && this.rotation.XM(tU)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const dU = "function" === typeof Symbol && Symbol.metadata ? Object.create(eU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, NU.I)("position")], FU = [(0, NU.I)("rotation")], tU = [(0, NU.A)("rotationQuaternion")], aU = [(0, NU.I)("Qo")], gU = [(0, NU.K)("billboardMode")], pU = [(0, NU.K)()], KU = [(0, NU.K)("infiniteDistance")], xU = [(0, NU.K)()], LU = [(0, NU.K)()], (0, nU.j)(null, null, uU, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: UU => "_position" in UU,
            get: UU => UU._position,
            set: (UU, uU) => {
              UU._position = uU
            }
          },
          metadata: dU
        }, bU, qU), (0, nU.j)(null, null, FU, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: UU => "_rotation" in UU,
            get: UU => UU._rotation,
            set: (UU, uU) => {
              UU._rotation = uU
            }
          },
          metadata: dU
        }, CU, vU), (0, nU.j)(null, null, tU, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: UU => "_rotationQuaternion" in UU,
            get: UU => UU._rotationQuaternion,
            set: (UU, uU) => {
              UU._rotationQuaternion = uU
            }
          },
          metadata: dU
        }, iU, sU), (0, nU.j)(null, null, aU, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: UU => "_scaling" in UU,
            get: UU => UU._scaling,
            set: (UU, uU) => {
              UU._scaling = uU
            }
          },
          metadata: dU
        }, GU, PU), (0, nU.j)(null, null, gU, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "_billboardMode" in UU,
            get: UU => UU._billboardMode,
            set: (UU, uU) => {
              UU._billboardMode = uU
            }
          },
          metadata: dU
        }, hU, EU), (0, nU.j)(null, null, pU, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: UU => "scalingDeterminant" in UU,
            get: UU => UU.scalingDeterminant,
            set: (UU, uU) => {
              UU.scalingDeterminant = uU
            }
          },
          metadata: dU
        }, yU, cU), (0, nU.j)(null, null, KU, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: UU => "_infiniteDistance" in UU,
            get: UU => UU._infiniteDistance,
            set: (UU, uU) => {
              UU._infiniteDistance = uU
            }
          },
          metadata: dU
        }, zU, JU), (0, nU.j)(null, null, xU, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: UU => "ignoreNonUniformScaling" in UU,
            get: UU => UU.ignoreNonUniformScaling,
            set: (UU, uU) => {
              UU.ignoreNonUniformScaling = uU
            }
          },
          metadata: dU
        }, SU, ZU), (0, nU.j)(null, null, LU, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: UU => "reIntegrateRotationIntoRotationQuaternion" in UU,
            get: UU => UU.reIntegrateRotationIntoRotationQuaternion,
            set: (UU, uU) => {
              UU.reIntegrateRotationIntoRotationQuaternion = uU
            }
          },
          metadata: dU
        }, jU, QU), dU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dU
        })
      })(), UU.BILLBOARDMODE_NONE = 0, UU.BILLBOARDMODE_X = 1, UU.BILLBOARDMODE_Y = 2, UU.BILLBOARDMODE_Z = 4, UU.BILLBOARDMODE_ALL = 7, UU.BILLBOARDMODE_USE_POSITION = 128, UU.BillboardUseParentOrientation = !1, UU._TmpRotation = oU.h.Zero(), UU._TmpScaling = oU.p.Zero(), UU._TmpTranslation = oU.p.Zero(), UU._TmpRHRestore = oU.e.Scaling(1, 1, -1), UU._LookAtVectorCache = new oU.p(0, 0, 0), UU._RotationAxisCache = new oU.h, UU
    })();

    function eU(UU, uU, FU) {
      const tU = dU.b.Parse((() => new LU(UU.name, uU)), UU, uU, FU);
      if (UU.localMatrix ? tU.setPreTransformMatrix(oU.e.FromArray(UU.localMatrix)) : UU.pivotMatrix && tU.setPivotMatrix(oU.e.FromArray(UU.pivotMatrix)), tU.QG(UU.isEnabled), tU._waitingParsedUniqueId = UU.uniqueId, void 0 !== UU.parentId && (tU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (tU._waitingParentInstanceIndex = UU.parentInstanceIndex), UU.fY && (tU._waitingFreezeWorldMatrix = UU.fY), UU.animations) {
        for (let uU = 0; uU < UU.animations.length; uU++) {
          const FU = UU.animations[uU],
            aU = (0, KU.c)("BABYLON.Animation");
          aU && tU.animations.push(aU.Parse(FU))
        }
        WU.b.ParseAnimationRanges(tU, UU, uU)
      }
      return UU.autoAnimate && uU.beginAnimation(tU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), tU
    }
    let bU = !1;

    function qU() {
      bU || (bU = !0, LU.Parse = eU)
    }(tU = LU.prototype).I6 ?? (tU.I6 = (0, xU.g)("TransformNode", "I6")), (aU = LU.prototype).applyImpulse ?? (aU.applyImpulse = (0, xU.g)("TransformNode", "applyImpulse")), (gU = LU.prototype).applyAngularImpulse ?? (gU.applyAngularImpulse = (0, xU.g)("TransformNode", "applyAngularImpulse")), (pU = LU.prototype).applyTorque ?? (pU.applyTorque = (0, xU.g)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(LU.prototype, "physicsBody") || Object.defineProperty(LU.prototype, "physicsBody", (0, xU.c)("TransformNode", "physicsBody"))
  },
  44185: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      try {
        const tU = UU.next();
        tU.done ? uU(tU) : tU.value ? tU.value.then((() => {
          tU.value = void 0, uU(tU)
        }), FU) : uU(tU)
      } catch (tU) {
        FU(tU)
      }
    }

    function aU() {
      let UU, uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (FU, aU, gU) => {
        const pU = performance.now();
        void 0 === UU || pU - UU > uU ? (UU = pU, setTimeout((() => {
          tU(FU, aU, gU)
        }), 0)) : tU(FU, aU, gU)
      }
    }

    function gU(UU, uU, FU, tU, aU) {
      const gU = () => {
        let pU;
        const nU = UU => {
          UU.done ? FU(UU.value) : void 0 === pU ? pU = !0 : gU()
        };
        do {
          pU = void 0, aU && aU.aborted ? tU(new Error("Aborted")) : uU(UU, nU, tU), void 0 === pU && (pU = !1)
        } while (pU)
      };
      gU()
    }

    function pU(UU, uU) {
      let FU;
      return gU(UU, tU, (UU => FU = UU), (UU => {
        throw UU
      }), uU), FU
    }
    async function nU(UU, uU, FU) {
      return await new Promise(((tU, aU) => {
        gU(UU, uU, tU, aU, FU)
      }))
    }

    function NU(UU, uU) {
      return function() {
        return pU(UU(...arguments), uU)
      }
    }
    FU.d(uU, {
      c: () => aU,
      g: () => NU,
      i: () => nU,
      l: () => pU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);