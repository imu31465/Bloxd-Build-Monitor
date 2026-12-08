export const id = 321;
export const ids = [321];
export const modules = {
  44764: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => HP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44662),
      SP = RP(40997),
      GP = RP(40968),
      lP = RP(44769),
      wP = RP(42702),
      IP = RP(41014),
      gP = RP(44430),
      jP = RP(42036),
      vP = RP(41681),
      yP = RP(44512),
      zP = RP(44574);
    let pP = (() => {
      var PP;
      let JP, RP, IP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP = lP.e,
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        dP = [],
        KP = [],
        BP = [],
        QP = [],
        CP = [],
        MP = [],
        UP = [],
        tP = [],
        bP = [],
        VP = [],
        EP = [],
        uP = [],
        PJ = [],
        JJ = [],
        RJ = [],
        AJ = [],
        fJ = [];
      return PP = class extends rP {
        get position() {
          return this._position
        }
        set position(PP) {
          this._position = PP
        }
        set upVector(PP) {
          this._upVector = PP
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let JP, RP;
          if (this.mode === PP.PERSPECTIVE_CAMERA) this.fovMode === PP.FOVMODE_VERTICAL_FIXED ? (RP = 2 * this.minZ * Math.tan(this.fov / 2), JP = this.Ky().getAspectRatio(this) * RP) : (JP = 2 * this.minZ * Math.tan(this.fov / 2), RP = JP / this.Ky().getAspectRatio(this));
          else {
            const PP = this.Ky().getRenderWidth() / 2,
              AP = this.Ky().getRenderHeight() / 2;
            JP = (this.orthoRight ?? PP) - (this.orthoLeft ?? -PP), RP = (this.orthoTop ?? AP) - (this.orthoBottom ?? -AP)
          }
          return JP * RP
        }
        set orthoLeft(PP) {
          this._orthoLeft = PP;
          for (const JP of this._rigCameras) JP.orthoLeft = PP
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(PP) {
          this._orthoRight = PP;
          for (const JP of this._rigCameras) JP.orthoRight = PP
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(PP) {
          this._orthoBottom = PP;
          for (const JP of this._rigCameras) JP.orthoBottom = PP
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(PP) {
          this._orthoTop = PP;
          for (const JP of this._rigCameras) JP.orthoTop = PP
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(JP / (2 * PP))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(PP) {
          this._baseInertia = PP
        }
        set mode(PP) {
          this._mode = PP;
          for (const JP of this._rigCameras) JP.mode = PP
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(JP, RP, fP) {
          let lP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, yP.b)(), super(JP, fP, !1), this.inputs = (0, AP.l)(this, XP), this._position = (0, AP.l)(this, oP, GP.s.Zero()), this._upVector = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, GP.s.Up())), this.oblique = ((0, AP.l)(this, FP), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, AP.l)(this, kP, .8), this.projectionPlaneTilt = ((0, AP.l)(this, qP), (0, AP.l)(this, eP, 0)), this.minZ = ((0, AP.l)(this, dP), (0, AP.l)(this, KP, 1)), this.maxZ = ((0, AP.l)(this, BP), (0, AP.l)(this, QP, 1e4)), this._baseInertia = ((0, AP.l)(this, CP), .9), this._mode = PP.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new jP.b(0, 0, 1, 1), this.layerMask = (0, AP.l)(this, MP, 268435455), this.fovMode = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, PP.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, AP.l)(this, bP), (0, AP.l)(this, VP, PP.RIG_MODE_NONE)), this.interaxialDistance = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, void 0)), this.isStereoscopicSideBySide = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, void 0)), this.ignoreCameraMaxZ = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, !1)), this.customRenderTargets = ((0, AP.l)(this, fJ), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new SP.b, this.onProjectionMatrixChangedObservable = new SP.b, this.onAfterCheckInputsObservable = new SP.b, this.onRestoreStateObservable = new SP.b, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new GP.d, this._postProcesses = new Array, this._activeMeshes = new sP.i(256), this._globalPosition = GP.s.Zero(), this._computedViewMatrix = GP.d.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = GP.d.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = GP.g.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.YM().defaultCameraLayerMask, this.YM().addCamera(this), lP && !this.YM().activeCamera && (this.YM().activeCamera = this), this.position = RP, this.renderPassId = this.YM().Ky().createRenderPassId(`Camera ${JP}`)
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
          return "vx"
        }
        toString(PP) {
          let JP = "Name: " + this.name;
          if (JP += ", type: " + this.getClassName(), this.animations)
            for (let RP = 0; RP < this.animations.length; RP++) JP += ", animation[0]: " + this.animations[RP].toString(PP);
          return JP
        }
        applyVerticalCorrection() {
          const PP = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -PP.x : PP.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(PP) {
          return -1 !== this._activeMeshes.indexOf(PP)
        }
        isReady() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (PP)
            for (const JP of this._postProcesses)
              if (JP && !JP.isReady()) return !1;
          return super.isReady(PP)
        }
        _initCache() {
          super._initCache(), this._cache.position = new GP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new GP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(PP) {
          PP || super._updateCache(), this._cache.position.Wk(this.position), this._cache.upVector.Wk(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const JP = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let RP = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === JP;
          if (!RP) return !1;
          const AP = this.Ky();
          return this.mode === PP.PERSPECTIVE_CAMERA ? RP = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === AP.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (RP = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === AP.getRenderWidth() && this._cache.renderHeight === AP.getRenderHeight(), this.oblique && (RP = RP && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), RP
        }
        attachControl(PP, JP) {}
        detachControl(PP) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== PP.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let PP = 0; PP < this._postProcesses.length; PP++)
            if (null !== this._postProcesses[PP]) return this._postProcesses[PP];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const PP = this._getFirstPostProcess();
          PP && PP.markTextureDirty();
          for (let JP = 0, RP = this._rigCameras.length; JP < RP; JP++) {
            const PP = this._rigCameras[JP],
              RP = PP._rigPostProcess;
            if (RP) {
              "pass" === RP.getEffectName() && (PP.isIntermediate = 0 === this._postProcesses.length), PP._postProcesses = this._postProcesses.slice(0).concat(RP), RP.markTextureDirty()
            } else PP._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !PP.isReusable() && this._postProcesses.indexOf(PP) > -1 ? (wP.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == JP || JP < 0 ? this._postProcesses.push(PP) : null === this._postProcesses[JP] ? this._postProcesses[JP] = PP : this._postProcesses.splice(JP, 0, PP), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.LsP(), this._postProcesses.indexOf(PP))
        }
        detachPostProcess(PP) {
          const JP = this._postProcesses.indexOf(PP); - 1 !== JP && (this._postProcesses[JP] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.LsP(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return GP.d.Identity()
        }
        getViewMatrix(PP) {
          return !PP && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.YM().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(PP) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== PP && (this._projectionMatrix = PP)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(JP) {
          if (this._doNotComputeProjectionMatrix || !JP && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const RP = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = RP, this._refreshFrustumPlanes = !0;
          const AP = this.Ky(),
            fP = this.YM(),
            sP = AP.RGP;
          if (this.mode === PP.PERSPECTIVE_CAMERA) {
            let JP;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = AP.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), JP = fP.useRightHandedSystem ? GP.d.PerspectiveFovRHToRef : GP.d.PerspectiveFovLHToRef, JP(this.fov, AP.getAspectRatio(this), sP ? RP : this.minZ, sP ? this.minZ : RP, this._projectionMatrix, this.fovMode === PP.FOVMODE_VERTICAL_FIXED, AP.isNDCHalfZRange, this.projectionPlaneTilt, sP)
          } else {
            const PP = AP.getRenderWidth() / 2,
              JP = AP.getRenderHeight() / 2;
            fP.useRightHandedSystem ? this.oblique ? GP.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -PP, this.orthoRight ?? PP, this.orthoBottom ?? -JP, this.orthoTop ?? JP, sP ? RP : this.minZ, sP ? this.minZ : RP, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, AP.isNDCHalfZRange) : GP.d.OrthoOffCenterRHToRef(this.orthoLeft ?? -PP, this.orthoRight ?? PP, this.orthoBottom ?? -JP, this.orthoTop ?? JP, sP ? RP : this.minZ, sP ? this.minZ : RP, this._projectionMatrix, AP.isNDCHalfZRange) : this.oblique ? GP.d.ObliqueOffCenterLHToRef(this.orthoLeft ?? -PP, this.orthoRight ?? PP, this.orthoBottom ?? -JP, this.orthoTop ?? JP, sP ? RP : this.minZ, sP ? this.minZ : RP, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, AP.isNDCHalfZRange) : GP.d.OrthoOffCenterLHToRef(this.orthoLeft ?? -PP, this.orthoRight ?? PP, this.orthoBottom ?? -JP, this.orthoTop ?? JP, sP ? RP : this.minZ, sP ? this.minZ : RP, this._projectionMatrix, AP.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = AP.getRenderWidth(), this._cache.renderHeight = AP.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(PP) {
          return (this.radius || (this.target ? GP.s.Distance(this.position, this.target) : this.position.length())) + PP
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? vP.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = vP.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), JP && this.rigCameras.length > 0) {
            let JP = !1;
            for (const RP of this.rigCameras) RP._updateFrustumPlanes(), JP = JP || PP.isInFrustum(RP._frustumPlanes);
            return JP
          }
          return PP.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(PP) {
          return this._updateFrustumPlanes(), PP.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, gP.m)("Ray")
        }
        getForwardRayToRef(PP) {
          throw (0, gP.m)("Ray")
        }
        dispose(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.YM().stopAnimation(this), this.YM().removeCamera(this); this._rigCameras.length > 0;) {
            const PP = this._rigCameras.pop();
            PP && PP.dispose()
          }
          if (this._parentContainer) {
            const PP = this._parentContainer.cameras.indexOf(this);
            PP > -1 && this._parentContainer.cameras.splice(PP, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== PP.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let PP = this._postProcesses.length;
            for (; --PP >= 0;) {
              const JP = this._postProcesses[PP];
              JP && JP.dispose(this)
            }
          }
          let AP = this.customRenderTargets.length;
          for (; --AP >= 0;) this.customRenderTargets[AP].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.YM().Ky().releaseRenderPassId(this.renderPassId), super.dispose(JP, RP)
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
        setCameraRigMode(JP, RP) {
          if (this.cameraRigMode !== JP) {
            for (; this._rigCameras.length > 0;) {
              const PP = this._rigCameras.pop();
              PP && PP.dispose()
            }
            if (this.cameraRigMode = JP, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = RP.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== PP.RIG_MODE_NONE) {
              const PP = this.createRigCamera(this.name + "_L", 0);
              PP && (PP._isLeftCamera = !0);
              const JP = this.createRigCamera(this.name + "_R", 1);
              JP && (JP._isRightCamera = !0), PP && JP && (this._rigCameras.push(PP), this._rigCameras.push(JP))
            }
            this._setRigMode(RP), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(PP) {}
        _getVRProjectionMatrix() {
          return GP.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Ky().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(PP, JP) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[PP] = JP, "interaxialDistance" === PP && (this._cameraRigParams.stereoHalfAngle = JP / .0637 * (Math.PI / 180))
        }
        createRigCamera(PP, JP) {
          return null
        }
        _updateRigCameras() {
          for (let PP = 0; PP < this._rigCameras.length; PP++) this._rigCameras[PP].minZ = this.minZ, this._rigCameras[PP].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[PP].fov = this.fov, this._rigCameras[PP].upVector.Wk(this.upVector);
          this.cameraRigMode === PP.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const PP = zP.d.Serialize(this);
          return PP.uniqueId = this.uniqueId, PP.type = this.getClassName(), this.parent && this.parent._serializeAsParent(PP), this.inputs && this.inputs.serialize(PP), zP.d.AppendSerializedAnimations(this, PP), PP.Dp = this.serializeAnimationRanges(), PP.isEnabled = this.isEnabled(), PP
        }
        clone(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const AP = zP.d.Clone(PP.GetConstructorFromName(this.getClassName(), JP, this.YM(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return AP.name = JP, AP.parent = RP, this.onClonedObservable.notifyObservers(AP), AP
        }
        pJP(PP) {
          const JP = GP.s.Zero();
          return this.getDirectionToRef(PP, JP), JP
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(PP, JP) {
          GP.s.TransformNormalToRef(PP, this.getWorldMatrix(), JP)
        }
        static GetConstructorFromName(JP, RP, AP) {
          let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const SP = lP.e.Construct(JP, RP, AP, {
            interaxial_distance: fP,
            isStereoscopicSideBySide: sP
          });
          return SP || (() => PP._CreateDefaultParsedCamera(RP, AP))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let PP = this.YM().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (PP *= -1), PP
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(rP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, fP.D)("position")], RP = [(0, fP.D)("upVector")], IP = [(0, fP.F)()], pP = [(0, fP.F)()], xP = [(0, fP.F)()], LP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.F)()], hP = [(0, fP.F)()], aP = [(0, fP.F)()], YP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], OP = [(0, fP.F)()], (0, AP.j)(PP, null, IP, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: PP => "orthoLeft" in PP,
            get: PP => PP.orthoLeft
          },
          metadata: sP
        }, null, XP), (0, AP.j)(PP, null, pP, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: PP => "orthoRight" in PP,
            get: PP => PP.orthoRight
          },
          metadata: sP
        }, null, XP), (0, AP.j)(PP, null, xP, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: PP => "orthoBottom" in PP,
            get: PP => PP.orthoBottom
          },
          metadata: sP
        }, null, XP), (0, AP.j)(PP, null, LP, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: PP => "orthoTop" in PP,
            get: PP => PP.orthoTop
          },
          metadata: sP
        }, null, XP), (0, AP.j)(PP, null, TP, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: PP => "inertia" in PP,
            get: PP => PP.inertia
          },
          metadata: sP
        }, null, XP), (0, AP.j)(PP, null, hP, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: PP => "mode" in PP,
            get: PP => PP.mode
          },
          metadata: sP
        }, null, XP), (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: PP => "_position" in PP,
            get: PP => PP._position,
            set: (PP, JP) => {
              PP._position = JP
            }
          },
          metadata: sP
        }, oP, NP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: PP => "_upVector" in PP,
            get: PP => PP._upVector,
            set: (PP, JP) => {
              PP._upVector = JP
            }
          },
          metadata: sP
        }, cP, FP), (0, AP.j)(null, null, HP, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: PP => "fov" in PP,
            get: PP => PP.fov,
            set: (PP, JP) => {
              PP.fov = JP
            }
          },
          metadata: sP
        }, kP, qP), (0, AP.j)(null, null, ZP, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: PP => "projectionPlaneTilt" in PP,
            get: PP => PP.projectionPlaneTilt,
            set: (PP, JP) => {
              PP.projectionPlaneTilt = JP
            }
          },
          metadata: sP
        }, eP, dP), (0, AP.j)(null, null, nP, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "minZ" in PP,
            get: PP => PP.minZ,
            set: (PP, JP) => {
              PP.minZ = JP
            }
          },
          metadata: sP
        }, KP, BP), (0, AP.j)(null, null, DP, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "maxZ" in PP,
            get: PP => PP.maxZ,
            set: (PP, JP) => {
              PP.maxZ = JP
            }
          },
          metadata: sP
        }, QP, CP), (0, AP.j)(null, null, aP, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: PP => "layerMask" in PP,
            get: PP => PP.layerMask,
            set: (PP, JP) => {
              PP.layerMask = JP
            }
          },
          metadata: sP
        }, MP, UP), (0, AP.j)(null, null, YP, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "fovMode" in PP,
            get: PP => PP.fovMode,
            set: (PP, JP) => {
              PP.fovMode = JP
            }
          },
          metadata: sP
        }, tP, bP), (0, AP.j)(null, null, iP, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "cameraRigMode" in PP,
            get: PP => PP.cameraRigMode,
            set: (PP, JP) => {
              PP.cameraRigMode = JP
            }
          },
          metadata: sP
        }, VP, EP), (0, AP.j)(null, null, WP, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: PP => "interaxialDistance" in PP,
            get: PP => PP.interaxialDistance,
            set: (PP, JP) => {
              PP.interaxialDistance = JP
            }
          },
          metadata: sP
        }, uP, PJ), (0, AP.j)(null, null, mP, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: PP => "isStereoscopicSideBySide" in PP,
            get: PP => PP.isStereoscopicSideBySide,
            set: (PP, JP) => {
              PP.isStereoscopicSideBySide = JP
            }
          },
          metadata: sP
        }, JJ, RJ), (0, AP.j)(null, null, OP, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "ignoreCameraMaxZ" in PP,
            get: PP => PP.ignoreCameraMaxZ,
            set: (PP, JP) => {
              PP.ignoreCameraMaxZ = JP
            }
          },
          metadata: sP
        }, AJ, fJ), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP._CreateDefaultParsedCamera = (PP, JP) => {
        throw (0, gP.m)("UniversalCamera")
      }, PP.PERSPECTIVE_CAMERA = 0, PP.ORTHOGRAPHIC_CAMERA = 1, PP.FOVMODE_VERTICAL_FIXED = 0, PP.FOVMODE_HORIZONTAL_FIXED = 1, PP.RIG_MODE_NONE = 0, PP.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, PP.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, PP.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, PP.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, PP.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, PP.RIG_MODE_VR = 20, PP.RIG_MODE_CUSTOM = 22, PP.ForceAttachControlToAlwaysPreventDefault = !1, PP
    })();

    function xP(PP, JP) {
      const RP = PP.type,
        AP = pP.GetConstructorFromName(RP, PP.name, JP, PP.interaxial_distance, PP.isStereoscopicSideBySide),
        fP = zP.d.Parse(AP, PP, JP);
      if (void 0 !== PP.parentId && (fP._waitingParentId = PP.parentId), void 0 !== PP.parentInstanceIndex && (fP._waitingParentInstanceIndex = PP.parentInstanceIndex), fP.inputs && (fP.inputs.parse(PP), fP._setupInputs()), PP.upVector && (fP.upVector = GP.s.FromArray(PP.upVector)), fP.setPosition && (fP.position.nAP(0, 0, 0), fP.setPosition(GP.s.FromArray(PP.position))), PP.target && fP.setTarget && fP.setTarget(GP.s.FromArray(PP.target)), PP.cameraRigMode) {
        const JP = PP.interaxial_distance ? {
          interaxialDistance: PP.interaxial_distance
        } : {};
        fP.setCameraRigMode(PP.cameraRigMode, JP)
      }
      if (PP.animations) {
        for (let JP = 0; JP < PP.animations.length; JP++) {
          const RP = PP.animations[JP],
            AP = (0, IP.c)("BABYLON.Animation");
          AP && fP.animations.push(AP.Parse(RP))
        }
        lP.e.ParseAnimationRanges(fP, PP, JP)
      }
      return PP.autoAnimate && JP.beginAnimation(fP, PP.autoAnimateFrom, PP.autoAnimateTo, PP.autoAnimateLoop, PP.autoAnimateSpeed || 1), void 0 !== PP.isEnabled && fP.lD(PP.isEnabled), fP
    }
    let LP = !1;

    function HP() {
      LP || (LP = !0, pP.Parse = xP)
    }
  },
  44779: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP) {
        this._cameraPosition = JP, this._behavior = RP, this.activeInput = !1, this.speed = 1, this.oPP = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new AP.s, this.rotationAccumulatedPixels = new AP.s, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = AP.s.Zero(), this.rotationDeltaCurrentFrame = AP.s.Zero(), this._zoomVelocity = 0, this._panVelocity = new AP.s, this.referenceFrameRate = 60, this._rotationVelocity = new AP.s, this._prevFrameTimeMs = 0, this._scene = PP
      }
      computeCurrentFrameDeltas() {
        const PP = this._scene.Ky().getDeltaTime(),
          JP = this._getEffectiveDeltaMs(PP);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.BRP(0), this.rotationDeltaCurrentFrame.BRP(0), this.zoomDeltaCurrentFrame = 0, void(PP > 0 && (this._prevFrameTimeMs = PP));
        this.panDeltaCurrentFrame.BRP(0), this.rotationDeltaCurrentFrame.BRP(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.nAP(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * JP, this.panDeltaCurrentFrame), this._rotationVelocity.nAP(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.nAP(this._rotationVelocity.x * this.speed * this.rotationXSpeed * JP, this._rotationVelocity.y * this.speed * this.rotationYSpeed * JP, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.oPP * this._zoomSpeedMultiplier) * JP, PP > 0 && (this._prevFrameTimeMs = PP), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.BRP(0), this.rotationAccumulatedPixels.BRP(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.BRP(0), this.rotationAccumulatedPixels.BRP(0)
      }
      resetPanVelocity() {
        this._panVelocity.BRP(0), this.panAccumulatedPixels.BRP(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(PP) {
        const JP = this._scene.Ky().getDeltaTime(),
          RP = this._getEffectiveDeltaMs(JP),
          AP = 1e3 / this.referenceFrameRate;
        return Math.pow(PP, RP / AP)
      }
      getFrameIndependentInputScale(PP) {
        const JP = 1 - PP;
        if (JP <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(PP)) / JP
      }
      _getEffectiveDeltaMs(PP) {
        return PP > 0 ? PP : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(PP, JP, RP) {
        let AP = PP;
        const fP = this._scene.Ky().getDeltaTime(),
          sP = this._getEffectiveDeltaMs(fP);
        if (0 === sP) return AP;
        const SP = this.getFrameIndependentDecay(RP);
        if (AP *= SP, 0 !== JP || this.activeInput) {
          const PP = 1 - RP;
          AP += JP / sP * (PP > 0 ? (1 - SP) / PP : 1)
        } else Math.abs(AP) < 1e-6 && (AP = 0);
        return AP
      }
    }
  },
  44786: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      constructor(PP, JP) {
        this.inputMap = [], this.handlers = PP, this._createDefaultEntries = JP, this.resetInputMap()
      }
      resolveInteraction(PP, JP) {
        for (const RP of this.inputMap)
          if (RP.source === PP && this._entryMatches(RP, JP)) return RP;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(PP, JP, RP) {
        const AP = this.inputMap;
        for (let fP = 0; fP < AP.length; fP++) {
          const sP = AP[fP];
          if (sP.source === PP && sP.interaction === JP && this._entryConditionsMatch(sP, RP)) return sP
        }
      }
      getEntries(PP, JP, RP) {
        const AP = [],
          fP = this.inputMap;
        for (let sP = 0; sP < fP.length; sP++) {
          const SP = fP[sP];
          SP.source === PP && SP.interaction === JP && this._entryConditionsMatch(SP, RP) && AP.push(SP)
        }
        return AP
      }
      addEntry(PP) {
        const JP = this._entrySpecificity(PP);
        let RP = this.inputMap.length;
        for (let AP = 0; AP < this.inputMap.length; AP++)
          if (this._entrySpecificity(this.inputMap[AP]) < JP) {
            RP = AP;
            break
          } this.inputMap.splice(RP, 0, PP)
      }
      setInteraction(PP, JP, RP) {
        const AP = this.resolveInteraction(PP, JP);
        return AP && this._entryCoversAllConditionsOf(AP, JP) ? (AP.interaction = RP, !0) : (this.addEntry({
          source: PP,
          ...JP ?? {},
          interaction: RP
        }), !0)
      }
      _entryCoversAllConditionsOf(PP, JP) {
        if (!JP) return !0;
        const RP = PP;
        for (const AP of Object.keys(JP)) {
          const PP = JP[AP];
          if (void 0 !== PP)
            if ("modifiers" === AP) {
              const JP = RP.modifiers ?? {};
              for (const RP of Object.keys(PP))
                if (void 0 !== PP[RP] && void 0 === JP[RP]) return !1
            } else if (void 0 === RP[AP]) return !1
        }
        return !0
      }
      setInteractions(PP, JP, RP) {
        let AP = 0;
        const fP = this.inputMap;
        for (let sP = 0; sP < fP.length; sP++) {
          const SP = fP[sP];
          SP.source === PP && this._entryMatches(SP, JP) && (SP.interaction = RP, AP++)
        }
        return AP
      }
      _entryMatches(PP, JP) {
        switch (PP.source) {
          case "pointer":
            return (void 0 === PP.button || PP.button === JP?.button) && this._matchModifiers(PP.modifiers, JP?.modifiers);
          case "wheel":
            return this._matchModifiers(PP.modifiers, JP?.modifiers);
          case "touch":
            return void 0 === PP.touchCount || PP.touchCount === JP?.touchCount;
          case "keyboard":
            return (void 0 === PP.key || (Array.isArray(PP.key) ? -1 !== PP.key.indexOf(JP?.key ?? -1) : PP.key === JP?.key)) && this._matchModifiers(PP.modifiers, JP?.modifiers)
        }
      }
      _entryConditionsMatch(PP, JP) {
        if (!JP) return !0;
        switch (PP.source) {
          case "pointer":
            return (!("button" in JP) || PP.button === JP.button) && (!("modifiers" in JP) || this._entryModifiersMatch(PP.modifiers, JP.modifiers));
          case "wheel":
            return !("modifiers" in JP) || this._entryModifiersMatch(PP.modifiers, JP.modifiers);
          case "touch":
            return !("touchCount" in JP) || PP.touchCount === JP.touchCount;
          case "keyboard":
            if ("key" in JP) {
              if (void 0 === PP.key) return void 0 === JP.key;
              if (void 0 === JP.key || (Array.isArray(PP.key) ? -1 === PP.key.indexOf(JP.key) : PP.key !== JP.key)) return !1
            }
            return !("modifiers" in JP) || this._entryModifiersMatch(PP.modifiers, JP.modifiers)
        }
      }
      _entrySpecificity(PP) {
        let JP = 0;
        return "button" in PP && void 0 !== PP.button && JP++, "key" in PP && void 0 !== PP.key && JP++, "touchCount" in PP && void 0 !== PP.touchCount && JP++, "modifiers" in PP && PP.modifiers && JP++, JP
      }
      _matchModifiers(PP, JP) {
        return !PP || (void 0 === PP.ctrl || PP.ctrl === (JP?.ctrl ?? !1)) && ((void 0 === PP.shift || PP.shift === (JP?.shift ?? !1)) && (void 0 === PP.alt || PP.alt === (JP?.alt ?? !1)))
      }
      _entryModifiersMatch(PP, JP) {
        if (!JP) return !PP;
        return void 0 !== JP.ctrl || void 0 !== JP.shift || void 0 !== JP.alt ? (void 0 === JP.ctrl || PP?.ctrl === JP.ctrl) && ((void 0 === JP.shift || PP?.shift === JP.shift) && (void 0 === JP.alt || PP?.alt === JP.alt)) : !PP || void 0 === PP.ctrl && void 0 === PP.shift && void 0 === PP.alt
      }
    }
  },
  44758: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => xP,
      g: () => zP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44764),
      SP = RP(40968),
      GP = RP(40976),
      lP = RP(44771),
      wP = RP(44769),
      IP = RP(44779),
      gP = RP(44786);
    class jP extends IP.d {
      constructor(PP, JP, RP) {
        super(PP, JP, RP), this.input = new gP.d({
          translate: (PP, JP, RP) => {
            this.panAccumulatedPixels.x += PP, this.panAccumulatedPixels.y += JP, this.panAccumulatedPixels.z += RP
          },
          rotate: (PP, JP) => {
            this.rotationAccumulatedPixels.x += PP, this.rotationAccumulatedPixels.y += JP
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
    const vP = SP.d.Zero(),
      yP = SP.g.Identity();
    let zP = (() => {
        var PP;
        let JP, RP, wP, IP, gP = sP.e,
          zP = [],
          pP = [],
          xP = [],
          LP = [],
          HP = [],
          ZP = [],
          nP = [],
          DP = [];
        return PP = class extends gP {
          get inertia() {
            return this._targetInertia
          }
          set inertia(PP) {
            this._targetInertia = PP, this.movement && (this.movement.panInertia = PP, this.movement.rotationInertia = PP)
          }
          constructor(PP, JP, RP) {
            super(PP, JP, RP, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new SP.s(0, 0, 0), this.cameraRotation = new SP.o(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, AP.l)(this, zP, !1), this.rotation = ((0, AP.l)(this, pP), (0, AP.l)(this, xP, void 0)), this.rotationQuaternion = (0, AP.l)(this, LP), this.speed = (0, AP.l)(this, HP, 2), this.noRotationConstraint = ((0, AP.l)(this, ZP), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = GP.e, this._rotationEpsilon = GP.e, this.lockedTarget = (0, AP.l)(this, nP, null), this._currentTarget = ((0, AP.l)(this, DP), SP.s.Zero()), this._initialFocalDistance = 1, this._viewMatrix = SP.d.Zero(), this._cameraTransformMatrix = SP.d.Zero(), this._cameraRotationMatrix = SP.d.Zero(), this._transformedReferencePoint = SP.s.Zero(), this._deferredPositionUpdate = new SP.s, this._deferredRotationQuaternionUpdate = new SP.g, this._deferredRotationUpdate = new SP.s, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = SP.s.Forward(this.YM().useRightHandedSystem), this.rotation = new SP.s(0, this.YM().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new jP(this.YM(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(PP) {
            this.getWorldMatrix();
            const JP = SP.m.Cy[0],
              RP = SP.m.Cy[1];
            return RP.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(RP, JP), JP.scaleInPlace(PP), this.globalPosition.add(JP)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const PP = this.lockedTarget;
              PP.computeWorldMatrix().getTranslationToRef(PP.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.nAP(0, 0, 0), this.cameraRotation.nAP(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new SP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new SP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new SP.g(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(PP) {
            PP || super._updateCache();
            const JP = this._getLockedTargetPosition();
            JP ? this._cache.lockedTarget ? this._cache.lockedTarget.Wk(JP) : this._cache.lockedTarget = JP.clone() : this._cache.lockedTarget = null, this._cache.rotation.Wk(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Wk(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const PP = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(PP) : !PP) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const PP = this.Ky();
            return this.speed * Math.sqrt(PP.getDeltaTime() / (100 * PP.getFps()))
          }
          setTarget(PP) {
            this.upVector.normalize(), this._initialFocalDistance = PP.subtract(this.position).length(), this.position.z === PP.z && (this.position.z += GP.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.YM().useRightHandedSystem ? SP.d.LookAtRHToRef(this.position, PP, SP.s.UpReadOnly, vP) : SP.d.LookAtLHToRef(this.position, PP, SP.s.UpReadOnly, vP), vP.invert();
            const JP = this.rotationQuaternion || yP;
            SP.g.FromRotationMatrixToRef(vP, JP), JP.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(PP) {
            this.setTarget(PP)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(SP.m.Matrix[0]), SP.s.TransformNormalToRef(this.cameraDirection, SP.m.Matrix[0], SP.m.Cy[0]), this._deferredPositionUpdate.addInPlace(SP.m.Cy[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.Wk(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Wk(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const PP = this.movement,
              JP = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            PP.panAccumulatedPixels.addInPlace(this.cameraDirection), PP.rotationAccumulatedPixels.x += this.cameraRotation.x, PP.rotationAccumulatedPixels.y += this.cameraRotation.y, PP.computeCurrentFrameDeltas(), this.cameraDirection.Wk(PP.panDeltaCurrentFrame), this.cameraRotation.set(PP.rotationDeltaCurrentFrame.x, PP.rotationDeltaCurrentFrame.y);
            const RP = this.speed * this._panningEpsilon;
            !JP && Math.abs(this.cameraDirection.x) < RP && Math.abs(this.cameraDirection.y) < RP && Math.abs(this.cameraDirection.z) < RP && (this.cameraDirection.BRP(0), PP.resetPanVelocity());
            const AP = this.invertRotation ? -this.inverseRotationSpeed : 1,
              fP = this._decideIfNeedsToMove(),
              sP = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.Wk(this.rotation), this._deferredPositionUpdate.Wk(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.Wk(this.rotationQuaternion), fP && this._updatePosition(), sP) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * AP, this._deferredRotationUpdate.y += this.cameraRotation.y * AP, !this.noRotationConstraint) {
                const PP = 1.570796;
                this._deferredRotationUpdate.x > PP && (this._deferredRotationUpdate.x = PP), this._deferredRotationUpdate.x < -PP && (this._deferredRotationUpdate.x = -PP)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.Wk(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (SP.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.Wk(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.BRP(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : SP.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return SP.s.TransformNormalToRef(SP.s.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), SP.s.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? lP.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (SP.g.FromEulerVectorToRef(this.rotation, yP), lP.c.Y.rotateByQuaternionToRef(yP, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(PP, JP, RP) {
            if (this.YM().useRightHandedSystem ? SP.d.LookAtRHToRef(PP, JP, RP, this._viewMatrix) : SP.d.LookAtLHToRef(PP, JP, RP, this._viewMatrix), this.parent) {
              const PP = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(PP, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(JP, RP) {
            if (this.cameraRigMode !== sP.e.RIG_MODE_NONE) {
              const RP = new PP(JP, this.position.clone(), this.YM());
              return RP.isRigCamera = !0, RP.rigParent = this, this.cameraRigMode === sP.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new SP.g), RP._cameraRigParams = {}, RP.rotationQuaternion = new SP.g), RP.mode = this.mode, RP.orthoLeft = this.orthoLeft, RP.orthoRight = this.orthoRight, RP.orthoTop = this.orthoTop, RP.orthoBottom = this.orthoBottom, RP
            }
            return null
          }
          _updateRigCameras() {
            const PP = this._rigCameras[0],
              JP = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case sP.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case sP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case sP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case sP.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case sP.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const RP = this.cameraRigMode === sP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  AP = this.cameraRigMode === sP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * RP, PP), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * AP, JP);
                break
              }
              case sP.e.RIG_MODE_VR:
                PP.rotationQuaternion && JP.rotationQuaternion && this.rotationQuaternion ? (PP.rotationQuaternion.Wk(this.rotationQuaternion), JP.rotationQuaternion.Wk(this.rotationQuaternion)) : (PP.rotation.Wk(this.rotation), JP.rotation.Wk(this.rotation)), PP.position.Wk(this.position), JP.position.Wk(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(JP, RP) {
            this.getTarget().subtractToRef(this.position, PP._TargetFocalPoint), PP._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const AP = PP._TargetFocalPoint.addInPlace(this.position);
            SP.d.TranslationToRef(-AP.x, -AP.y, -AP.z, PP._TargetTransformMatrix), PP._TargetTransformMatrix.multiplyToRef(SP.d.RotationAxis(RP.upVector, JP), PP._RigCamTransformMatrix), SP.d.TranslationToRef(AP.x, AP.y, AP.z, PP._TargetTransformMatrix), PP._RigCamTransformMatrix.multiplyToRef(PP._TargetTransformMatrix, PP._RigCamTransformMatrix), SP.s.TransformCoordinatesToRef(this.position, PP._RigCamTransformMatrix, RP.position), RP.setTarget(AP)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(gP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.D)()], wP = [(0, fP.F)()], IP = [(0, fP.t)("lockedTargetId")], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: PP => "updateUpVectorFromRotation" in PP,
              get: PP => PP.updateUpVectorFromRotation,
              set: (PP, JP) => {
                PP.updateUpVectorFromRotation = JP
              }
            },
            metadata: sP
          }, zP, pP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: PP => "rotation" in PP,
              get: PP => PP.rotation,
              set: (PP, JP) => {
                PP.rotation = JP
              }
            },
            metadata: sP
          }, xP, LP), (0, AP.j)(null, null, wP, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: PP => "speed" in PP,
              get: PP => PP.speed,
              set: (PP, JP) => {
                PP.speed = JP
              }
            },
            metadata: sP
          }, HP, ZP), (0, AP.j)(null, null, IP, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: PP => "lockedTarget" in PP,
              get: PP => PP.lockedTarget,
              set: (PP, JP) => {
                PP.lockedTarget = JP
              }
            },
            metadata: sP
          }, nP, DP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP._RigCamTransformMatrix = new SP.d, PP._TargetTransformMatrix = new SP.d, PP._TargetFocalPoint = new SP.s, PP
      })(),
      pP = !1;

    function xP() {
      pP || (pP = !0, wP.e.AddNodeConstructor("TargetCamera", ((PP, JP) => () => new zP(PP, SP.s.Zero(), JP))))
    }
  },
  44503: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(44448);
    let fP = !1;

    function sP() {
      fP || (fP = !0, AP.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, AP.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, AP.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, AP.d.prototype.getAspectRatio = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = PP.viewport;
        return this.getRenderWidth(JP) * RP.width / (this.getRenderHeight(JP) * RP.height)
      }, AP.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, AP.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44588: (PP, JP, RP) => {
    var AP = RP(44448),
      fP = RP(44591);
    let sP = !1;
    sP || (sP = !0, (0, fP.v)(), AP.d.prototype._loadFileAsync = async function(PP, JP, RP) {
      return await new Promise(((AP, fP) => {
        this._loadFile(PP, (PP => {
          AP(PP)
        }), void 0, JP, RP, ((PP, JP) => {
          fP(JP)
        }))
      }))
    })
  },
  44585: (PP, JP, RP) => {
    (0, RP(44512).b)()
  },
  44512: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(44448);
    let fP = !1;

    function sP() {
      fP || (fP = !0, AP.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, AP.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, AP.d.prototype.createRenderPassId = function(PP) {
        const JP = ++AP.d._RenderPassIdCounter;
        return this._renderPassNames[JP] = PP ?? "NONAME", JP
      }, AP.d.prototype.releaseRenderPassId = function(PP) {
        this._renderPassNames[PP] = void 0;
        for (let JP = 0; JP < this.scenes.length; ++JP) {
          const RP = this.scenes[JP];
          for (let JP = 0; JP < RP.meshes.length; ++JP) {
            const AP = RP.meshes[JP];
            if (AP._releaseRenderPassId(PP), AP.wW)
              for (let JP = 0; JP < AP.wW.length; ++JP) {
                AP.wW[JP]._removeDrawWrapper(PP)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(PP)
      })
    }
  },
  44627: (PP, JP, RP) => {
    var AP = RP(44629),
      fP = RP(44448);
    let sP = !1;
    sP || (sP = !0, fP.d.GetCompatibleTextureLoader = AP.e)
  },
  44521: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(44395);
    let fP = !1;

    function sP() {
      fP || (fP = !0, AP.ThinEngine.prototype.setAlphaMode = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[RP] === PP) {
          if (!JP) {
            const JP = 0 === PP;
            this.depthCullingState.depthMask !== JP && (this.depthCullingState.depthMask = JP)
          }
          return
        }
        const AP = 0 === PP;
        this._alphaState.setAlphaBlend(!AP, RP), this._alphaState.setAlphaMode(PP, RP), JP || (this.depthCullingState.depthMask = AP), this._alphaMode[RP] = PP
      })
    }
  },
  44529: (PP, JP, RP) => {
    var AP = RP(44389),
      fP = RP(42702),
      sP = RP(44395),
      SP = RP(44533),
      GP = RP(44489);
    class lP extends SP.b {
      setDepthStencilTexture(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(PP, JP), !PP) return;
        const RP = this._engine,
          AP = this._context,
          fP = PP._hardwareTexture;
        if (fP && PP._autoMSAAManagement && this._MSAAFramebuffer) {
          const JP = RP._currentFramebuffer;
          RP._bindUnboundFramebuffer(this._MSAAFramebuffer), AP.framebufferRenderbuffer(AP.FRAMEBUFFER, (0, GP.b)(PP.format) ? AP.DEPTH_STENCIL_ATTACHMENT : AP.DEPTH_ATTACHMENT, AP.RENDERBUFFER, fP.getMSAARenderBuffer()), RP._bindUnboundFramebuffer(JP)
        }
      }
      constructor(PP, JP, RP, AP, fP) {
        super(PP, JP, RP, AP), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = fP
      }
      _cloneRenderTargetWrapper() {
        let PP;
        return this._colorTextureArray && this._depthStencilTextureArray ? (PP = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), PP.texture.isReady = !0) : PP = super._cloneRenderTargetWrapper(), PP
      }
      _swapRenderTargetWrapper(PP) {
        super._swapRenderTargetWrapper(PP), PP._framebuffer = this._framebuffer, PP._depthStencilBuffer = this._depthStencilBuffer, PP._MSAAFramebuffer = this._MSAAFramebuffer, PP._colorTextureArray = this._colorTextureArray, PP._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const PP = this._engine,
            JP = PP._currentFramebuffer,
            RP = this._context;
          PP._bindUnboundFramebuffer(this._framebuffer), RP.framebufferRenderbuffer(RP.FRAMEBUFFER, RP.DEPTH_STENCIL_ATTACHMENT, RP.RENDERBUFFER, null), RP.framebufferRenderbuffer(RP.FRAMEBUFFER, RP.DEPTH_ATTACHMENT, RP.RENDERBUFFER, null), RP.framebufferRenderbuffer(RP.FRAMEBUFFER, RP.STENCIL_ATTACHMENT, RP.RENDERBUFFER, null), PP._bindUnboundFramebuffer(JP), RP.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(PP, JP, RP, AP, fP, sP)
      }
      shareDepth(PP) {
        super.shareDepth(PP);
        const JP = this._context,
          RP = this._depthStencilBuffer,
          AP = PP._MSAAFramebuffer || PP._framebuffer,
          fP = this._engine;
        PP._depthStencilBuffer && PP._depthStencilBuffer !== RP && JP.deleteRenderbuffer(PP._depthStencilBuffer), PP._depthStencilBuffer = RP;
        const sP = PP._generateStencilBuffer ? JP.DEPTH_STENCIL_ATTACHMENT : JP.DEPTH_ATTACHMENT;
        fP._bindUnboundFramebuffer(AP), JP.framebufferRenderbuffer(JP.FRAMEBUFFER, sP, JP.RENDERBUFFER, RP), fP._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fP = PP._hardwareTexture;
        if (!fP) return;
        const sP = this._framebuffer,
          SP = this._engine,
          GP = SP._currentFramebuffer;
        let lP;
        if (SP._bindUnboundFramebuffer(sP), SP.Zz > 1) {
          const sP = this._context;
          lP = sP["COLOR_ATTACHMENT" + JP], PP.is2DArray || PP.is3D ? (RP = RP ?? this.layerIndices?.[JP] ?? 0, sP.framebufferTextureLayer(sP.FRAMEBUFFER, lP, fP.underlyingResource, AP, RP)) : PP.isCube ? (RP = RP ?? this.faceIndices?.[JP] ?? 0, sP.framebufferTexture2D(sP.FRAMEBUFFER, lP, sP.TEXTURE_CUBE_MAP_POSITIVE_X + RP, fP.underlyingResource, AP)) : sP.framebufferTexture2D(sP.FRAMEBUFFER, lP, sP.TEXTURE_2D, fP.underlyingResource, AP)
        } else {
          const PP = this._context;
          lP = PP["COLOR_ATTACHMENT" + JP + "_WEBGL"];
          const sP = void 0 !== RP ? PP.TEXTURE_CUBE_MAP_POSITIVE_X + RP : PP.TEXTURE_2D;
          PP.framebufferTexture2D(PP.FRAMEBUFFER, lP, sP, fP.underlyingResource, AP)
        }
        if (PP._autoMSAAManagement && this._MSAAFramebuffer) {
          const PP = this._context;
          SP._bindUnboundFramebuffer(this._MSAAFramebuffer), PP.framebufferRenderbuffer(PP.FRAMEBUFFER, lP, PP.RENDERBUFFER, fP.getMSAARenderBuffer())
        }
        SP._bindUnboundFramebuffer(GP)
      }
      setTexture(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(PP, JP, RP), this._bindTextureRenderTarget(PP, JP)
      }
      setLayerAndFaceIndices(PP, JP) {
        if (super.setLayerAndFaceIndices(PP, JP), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const RP = this._attachments?.length ?? this.textures.length;
        for (let AP = 0; AP < RP; AP++) {
          const PP = this.textures[AP];
          PP && (PP.is2DArray || PP.is3D ? this._bindTextureRenderTarget(PP, AP, this.layerIndices[AP]) : PP.isCube ? this._bindTextureRenderTarget(PP, AP, this.faceIndices[AP]) : this._bindTextureRenderTarget(PP, AP))
        }
      }
      setLayerAndFaceIndex() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(PP, JP, RP), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const AP = this.textures[PP];
        AP.is2DArray || AP.is3D ? this._bindTextureRenderTarget(this.textures[PP], PP, this.layerIndices[PP]) : AP.isCube && this._bindTextureRenderTarget(this.textures[PP], PP, this.faceIndices[PP])
      }
      resolveMSAATextures() {
        const PP = this._engine,
          JP = PP._currentFramebuffer;
        PP._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), PP._bindUnboundFramebuffer(JP)
      }
      dispose() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const JP = this._context;
        PP || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (JP.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (JP.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (JP.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(PP)
      }
    }
    let wP = !1;
    wP || (wP = !0, sP.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(PP, JP, RP) {
      const AP = new lP(PP, JP, RP, this, this._gl);
      return this._renderTargetWrapperCache.push(AP), AP
    }, sP.ThinEngine.prototype.createRenderTargetTexture = function(PP, JP) {
      const RP = this._createHardwareRenderTargetWrapper(!1, !1, PP);
      let AP, fP, sP = !0,
        SP = !1,
        GP = !1,
        lP = 1;
      void 0 !== JP && "object" === typeof JP && (sP = JP.generateDepthBuffer ?? !0, SP = !!JP.generateStencilBuffer, GP = !!JP.noColorAttachment, AP = JP.colorAttachment, lP = JP.samples ?? 1, fP = JP.label);
      const wP = AP || (GP ? null : this._createInternalTexture(PP, JP, !0, 5)),
        IP = PP.width || PP,
        gP = PP.height || PP,
        jP = this._currentFramebuffer,
        vP = this._gl,
        yP = vP.createFramebuffer();
      if (this._bindUnboundFramebuffer(yP), RP._depthStencilBuffer = this._setupFramebufferDepthAttachments(SP, sP, IP, gP), !wP || wP.is2DArray || wP.is3D || vP.framebufferTexture2D(vP.FRAMEBUFFER, vP.COLOR_ATTACHMENT0, vP.TEXTURE_2D, wP._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(jP), RP.label = fP ?? "RenderTargetWrapper", RP._framebuffer = yP, RP._generateDepthBuffer = sP, RP._generateStencilBuffer = SP, RP.setTextures(wP), AP) {
        if (RP._samples = AP.samples, AP.samples > 1) {
          const PP = AP._hardwareTexture.getMSAARenderBuffer(0);
          RP._MSAAFramebuffer = vP.createFramebuffer(), this._bindUnboundFramebuffer(RP._MSAAFramebuffer), vP.framebufferRenderbuffer(vP.FRAMEBUFFER, vP.COLOR_ATTACHMENT0, vP.RENDERBUFFER, PP), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(RP, lP);
      return RP
    }, sP.ThinEngine.prototype._createDepthStencilTexture = function(PP, JP, RP) {
      const sP = this._gl,
        SP = PP.layers || 0,
        lP = PP.depth || 0;
      let wP = sP.TEXTURE_2D;
      0 !== SP ? wP = sP.TEXTURE_2D_ARRAY : 0 !== lP && (wP = sP.TEXTURE_3D);
      const IP = new AP.d(this, 12);
      if (IP.label = JP.label, !this._caps.depthTextureExtension) return fP.e.Error("Depth texture is not supported by your browser or hardware."), IP;
      const gP = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...JP
      };
      if (this._bindTextureDirectly(wP, IP, !0), this._setupDepthStencilTexture(IP, PP, 0 !== gP.comparisonFunction && gP.bilinearFiltering, gP.comparisonFunction, gP.samples), void 0 !== gP.depthTextureFormat) {
        if (15 !== gP.depthTextureFormat && 16 !== gP.depthTextureFormat && 17 !== gP.depthTextureFormat && 13 !== gP.depthTextureFormat && 14 !== gP.depthTextureFormat && 18 !== gP.depthTextureFormat) return fP.e.Error(`Depth texture ${gP.depthTextureFormat} format is not supported.`), IP;
        IP.format = gP.depthTextureFormat
      } else IP.format = gP.generateStencil ? 13 : 16;
      const jP = (0, GP.b)(IP.format),
        vP = this._getWebGLTextureTypeFromDepthTextureFormat(IP.format),
        yP = jP ? sP.DEPTH_STENCIL : sP.DEPTH_COMPONENT,
        zP = this._getInternalFormatFromDepthTextureFormat(IP.format, !0, jP);
      return IP.is2DArray ? sP.texImage3D(wP, 0, zP, IP.width, IP.height, SP, 0, yP, vP, null) : IP.is3D ? sP.texImage3D(wP, 0, zP, IP.width, IP.height, lP, 0, yP, vP, null) : sP.texImage2D(wP, 0, zP, IP.width, IP.height, 0, yP, vP, null), this._bindTextureDirectly(wP, null), this._internalTexturesCache.push(IP), RP._depthStencilBuffer && (sP.deleteRenderbuffer(RP._depthStencilBuffer), RP._depthStencilBuffer = null), this._bindUnboundFramebuffer(RP._MSAAFramebuffer ?? RP._framebuffer), RP._generateStencilBuffer = jP, RP._depthStencilTextureWithStencil = jP, RP._depthStencilBuffer = this._setupFramebufferDepthAttachments(RP._generateStencilBuffer, RP._generateDepthBuffer, RP.width, RP.height, RP.samples, IP.format), this._bindUnboundFramebuffer(null), IP
    }, sP.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(PP, JP) {
      if (this.Zz < 2 || !PP) return 1;
      if (PP.samples === JP) return JP;
      const RP = this._gl;
      JP = Math.min(JP, this.getCaps().maxMSAASamples), PP._depthStencilBuffer && (RP.deleteRenderbuffer(PP._depthStencilBuffer), PP._depthStencilBuffer = null), PP._MSAAFramebuffer && (RP.deleteFramebuffer(PP._MSAAFramebuffer), PP._MSAAFramebuffer = null);
      const AP = PP.texture?._hardwareTexture;
      if (AP?.releaseMSAARenderBuffers(), PP.texture && JP > 1 && "function" === typeof RP.renderbufferStorageMultisample) {
        const fP = RP.createFramebuffer();
        if (!fP) throw new Error("Unable to create multi sampled framebuffer");
        PP._MSAAFramebuffer = fP, this._bindUnboundFramebuffer(PP._MSAAFramebuffer);
        const sP = this._createRenderBuffer(PP.texture.width, PP.texture.height, JP, -1, this._getRGBABufferInternalSizedFormat(PP.texture.type, PP.texture.format, PP.texture._useSRGBBuffer), RP.COLOR_ATTACHMENT0, !1);
        if (!sP) throw new Error("Unable to create multi sampled framebuffer");
        AP?.addMSAARenderBuffer(sP)
      }
      this._bindUnboundFramebuffer(PP._MSAAFramebuffer ?? PP._framebuffer), PP.texture && (PP.texture.samples = JP), PP._samples = JP;
      const fP = PP._depthStencilTexture ? PP._depthStencilTexture.format : void 0;
      return PP._depthStencilBuffer = this._setupFramebufferDepthAttachments(PP._generateStencilBuffer, PP._generateDepthBuffer, PP.width, PP.height, JP, fP), this._bindUnboundFramebuffer(null), JP
    }, sP.ThinEngine.prototype._setupDepthStencilTexture = function(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const sP = JP.width ?? JP,
        SP = JP.height ?? JP,
        GP = JP.layers || 0,
        lP = JP.depth || 0;
      PP.baseWidth = sP, PP.baseHeight = SP, PP.width = sP, PP.height = SP, PP.is2DArray = GP > 0, PP.depth = GP || lP, PP.isReady = !0, PP.samples = fP, PP.generateMipMaps = !1, PP.samplingMode = RP ? 2 : 1, PP.type = 0, PP._comparisonFunction = AP;
      const wP = this._gl,
        IP = this._getTextureTarget(PP),
        gP = this._getSamplingParameters(PP.samplingMode, !1);
      wP.texParameteri(IP, wP.TEXTURE_MAG_FILTER, gP.mag), wP.texParameteri(IP, wP.TEXTURE_MIN_FILTER, gP.min), wP.texParameteri(IP, wP.TEXTURE_WRAP_S, wP.CLAMP_TO_EDGE), wP.texParameteri(IP, wP.TEXTURE_WRAP_T, wP.CLAMP_TO_EDGE), this.Zz > 1 && (0 === AP ? (wP.texParameteri(IP, wP.TEXTURE_COMPARE_FUNC, 515), wP.texParameteri(IP, wP.TEXTURE_COMPARE_MODE, wP.NONE)) : (wP.texParameteri(IP, wP.TEXTURE_COMPARE_FUNC, AP), wP.texParameteri(IP, wP.TEXTURE_COMPARE_MODE, wP.COMPARE_REF_TO_TEXTURE)))
    })
  },
  44379: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP.c
    });
    var AP = RP(44381);
    (0, RP(44521).b)();
    var fP = RP(44395);
    let sP = !1;
    ! function() {
      if (sP) return;
      sP = !0;
      const PP = new WeakMap,
        JP = new WeakMap,
        RP = new WeakMap,
        AP = new WeakMap;
      fP.ThinEngine.prototype.getAlphaToCoverage = function() {
        return PP.get(this) ?? !1
      }, fP.ThinEngine.prototype.setAlphaToCoverage = function(RP) {
        (PP.get(this) !== RP || this._gl && JP.get(this) !== this._gl) && (PP.set(this, RP), this._gl && (RP ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), JP.set(this, this._gl)))
      }, Object.defineProperty(fP.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (AP.get(this) !== this._gl && (RP.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), AP.set(this, this._gl)), RP.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var SP = RP(44389),
      GP = RP(42702),
      lP = RP(44483);
    let wP = !1;
    ! function() {
      function PP(PP, JP, RP, AP) {
        let fP, sP = 1;
        1 === AP ? fP = new Float32Array(JP * RP * 4) : 2 === AP ? (fP = new Uint16Array(JP * RP * 4), sP = 15360) : fP = 7 === AP ? new Uint32Array(JP * RP * 4) : new Uint8Array(JP * RP * 4);
        for (let SP = 0; SP < JP; SP++)
          for (let AP = 0; AP < RP; AP++) {
            const RP = 3 * (AP * JP + SP),
              GP = 4 * (AP * JP + SP);
            fP[GP + 0] = PP[RP + 0], fP[GP + 1] = PP[RP + 1], fP[GP + 2] = PP[RP + 2], fP[GP + 3] = sP
          }
        return fP
      }

      function JP(PP) {
        return function(JP, RP, AP, fP, sP, GP, lP, wP) {
          let IP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const jP = PP ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            vP = PP ? 10 : 11,
            yP = new SP.d(this, vP);
          yP.baseWidth = RP, yP.baseHeight = AP, yP.baseDepth = fP, yP.width = RP, yP.height = AP, yP.depth = fP, yP.format = sP, yP.type = gP, yP.generateMipMaps = GP, yP.samplingMode = wP, PP ? yP.is3D = !0 : yP.is2DArray = !0, this._doNotHandleContextLost || (yP._bufferView = JP), PP ? this.updateRawTexture3D(yP, JP, sP, lP, IP, gP) : this.updateRawTexture2DArray(yP, JP, sP, lP, IP, gP), this._bindTextureDirectly(jP, yP, !0);
          const zP = this._getSamplingParameters(wP, GP);
          return this._gl.texParameteri(jP, this._gl.TEXTURE_MAG_FILTER, zP.mag), this._gl.texParameteri(jP, this._gl.TEXTURE_MIN_FILTER, zP.min), GP && this._gl.generateMipmap(jP), this._bindTextureDirectly(jP, null), this._internalTexturesCache.push(yP), yP
        }
      }

      function RP(PP) {
        return function(JP, RP, AP, fP) {
          let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const GP = PP ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            lP = this._getWebGLTextureType(SP),
            wP = this._getInternalFormat(AP),
            IP = this._getRGBABufferInternalSizedFormat(SP, AP);
          this._bindTextureDirectly(GP, JP, !0), this._unpackFlipY(void 0 === fP || !!fP), this._doNotHandleContextLost || (JP._bufferView = RP, JP.format = AP, JP.invertY = fP, JP._compression = sP), JP.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), sP && RP ? this._gl.compressedTexImage3D(GP, 0, this.getCaps().s3tc[sP], JP.width, JP.height, JP.depth, 0, RP) : this._gl.texImage3D(GP, 0, IP, JP.width, JP.height, JP.depth, 0, wP, lP, RP), JP.generateMipMaps && this._gl.generateMipmap(GP), this._bindTextureDirectly(GP, null), JP.isReady = !0
        }
      }
      wP || (wP = !0, fP.ThinEngine.prototype.updateRawTexture = function(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!PP) return;
        const GP = this._getRGBABufferInternalSizedFormat(sP, RP, SP),
          lP = this._getInternalFormat(RP),
          wP = this._getWebGLTextureType(sP);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, PP, !0), this._unpackFlipY(void 0 === AP || !!AP), this._doNotHandleContextLost || (PP._bufferView = JP, PP.format = RP, PP.type = sP, PP.invertY = AP, PP._compression = fP), PP.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), fP && JP ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[fP], PP.width, PP.height, 0, JP) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, GP, PP.width, PP.height, 0, lP, wP, JP), PP.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), PP.isReady = !0
      }, fP.ThinEngine.prototype.createRawTexture = function(PP, JP, RP, AP, fP, sP, GP) {
        let lP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          IP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const gP = new SP.d(this, 3);
        gP.baseWidth = JP, gP.baseHeight = RP, gP.width = JP, gP.height = RP, gP.format = AP, gP.generateMipMaps = fP, gP.samplingMode = GP, gP.invertY = sP, gP._compression = lP, gP.type = wP, gP._useSRGBBuffer = this._getUseSRGBBuffer(IP, !fP), this._doNotHandleContextLost || (gP._bufferView = PP), this.updateRawTexture(gP, PP, AP, sP, lP, wP, gP._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, gP, !0);
        const jP = this._getSamplingParameters(GP, fP);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, jP.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, jP.min), fP && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(gP), gP
      }, fP.ThinEngine.prototype.createRawCubeTexture = function(PP, JP, RP, AP, fP, sP, wP) {
        let IP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const gP = this._gl,
          jP = new SP.d(this, 8);
        jP.isCube = !0, jP.format = RP, jP.type = AP, this._doNotHandleContextLost || (jP._bufferViewArray = PP);
        const vP = this._getWebGLTextureType(AP);
        let yP = this._getInternalFormat(RP);
        yP === gP.RGB && (yP = gP.RGBA), vP !== gP.FLOAT || this._caps.textureFloatLinearFiltering ? vP !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? vP !== gP.FLOAT || this._caps.textureFloatRender ? vP !== gP.HALF_FLOAT || this._caps.colorBufferFloat || (fP = !1, GP.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (fP = !1, GP.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (fP = !1, wP = 1, GP.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (fP = !1, wP = 1, GP.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const zP = JP,
          pP = zP;
        jP.width = zP, jP.height = pP, jP.invertY = sP, jP._compression = IP;
        if (!this.needPOTTextures || (0, lP.k)(jP.width) && (0, lP.k)(jP.height) || (fP = !1), PP) this.updateRawCubeTexture(jP, PP, RP, AP, sP, IP);
        else {
          const PP = this._getRGBABufferInternalSizedFormat(AP),
            JP = 0;
          this._bindTextureDirectly(gP.TEXTURE_CUBE_MAP, jP, !0);
          for (let RP = 0; RP < 6; RP++) IP ? gP.compressedTexImage2D(gP.TEXTURE_CUBE_MAP_POSITIVE_X + RP, JP, this.getCaps().s3tc[IP], jP.width, jP.height, 0, void 0) : gP.texImage2D(gP.TEXTURE_CUBE_MAP_POSITIVE_X + RP, JP, PP, jP.width, jP.height, 0, yP, vP, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, jP, !0), PP && fP && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const xP = this._getSamplingParameters(wP, fP);
        return gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_MAG_FILTER, xP.mag), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_MIN_FILTER, xP.min), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_WRAP_S, gP.CLAMP_TO_EDGE), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_WRAP_T, gP.CLAMP_TO_EDGE), this._bindTextureDirectly(gP.TEXTURE_CUBE_MAP, null), jP.generateMipMaps = fP, jP.samplingMode = wP, jP.isReady = !0, jP
      }, fP.ThinEngine.prototype.updateRawCubeTexture = function(JP, RP, AP, fP, sP) {
        let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        JP._bufferViewArray = RP, JP.format = AP, JP.type = fP, JP.invertY = sP, JP._compression = SP;
        const wP = this._gl,
          IP = this._getWebGLTextureType(fP);
        let gP = this._getInternalFormat(AP);
        const jP = this._getRGBABufferInternalSizedFormat(fP);
        let vP = !1;
        gP === wP.RGB && (gP = wP.RGBA, vP = !0), this._bindTextureDirectly(wP.TEXTURE_CUBE_MAP, JP, !0), this._unpackFlipY(void 0 === sP || !!sP), JP.width % 4 !== 0 && wP.pixelStorei(wP.UNPACK_ALIGNMENT, 1);
        for (let lP = 0; lP < 6; lP++) {
          let AP = RP[lP];
          SP ? wP.compressedTexImage2D(wP.TEXTURE_CUBE_MAP_POSITIVE_X + lP, GP, this.getCaps().s3tc[SP], JP.width, JP.height, 0, AP) : (vP && (AP = PP(AP, JP.width, JP.height, fP)), wP.texImage2D(wP.TEXTURE_CUBE_MAP_POSITIVE_X + lP, GP, jP, JP.width, JP.height, 0, gP, IP, AP))
        }(!this.needPOTTextures || (0, lP.k)(JP.width) && (0, lP.k)(JP.height)) && JP.generateMipMaps && 0 === GP && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), JP.isReady = !0
      }, fP.ThinEngine.prototype.createRawCubeTextureFromUrl = function(JP, RP, AP, fP, sP, SP, GP, lP) {
        let wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          gP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          jP = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const vP = this._gl,
          yP = this.createRawCubeTexture(null, AP, fP, sP, !SP, jP, gP, null);
        RP?.addPendingData(yP), yP.url = JP, yP.isReady = !1, this._internalTexturesCache.push(yP);
        const zP = (PP, JP) => {
            RP?.removePendingData(yP), IP && IP(PP ? PP.status + " " + PP.statusText : "Failed to parse texture data", JP)
          },
          pP = async JP => {
            if (!yP._hardwareTexture) return;
            const AP = GP(JP);
            if (!AP) return;
            const SP = AP instanceof Promise ? await AP : AP,
              IP = yP.width;
            if (lP) {
              const JP = this._getWebGLTextureType(sP);
              let RP = this._getInternalFormat(fP);
              const AP = this._getRGBABufferInternalSizedFormat(sP);
              let GP = !1;
              RP === vP.RGB && (RP = vP.RGBA, GP = !0), this._bindTextureDirectly(vP.TEXTURE_CUBE_MAP, yP, !0), this._unpackFlipY(!1);
              const wP = lP(SP);
              for (let fP = 0; fP < wP.length; fP++) {
                const SP = IP >> fP;
                for (let lP = 0; lP < 6; lP++) {
                  let IP = wP[fP][lP];
                  GP && (IP = PP(IP, SP, SP, sP)), vP.texImage2D(lP, fP, AP, SP, SP, 0, RP, JP, IP)
                }
              }
              this._bindTextureDirectly(vP.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(yP, SP, fP, sP, jP);
            yP.isReady = !0, RP?.removePendingData(yP), yP.onLoadedObservable.notifyObservers(yP), yP.onLoadedObservable.clear(), wP && wP()
          };
        return this._loadFile(JP, (PP => {
          pP(PP).catch((PP => {
            zP(void 0, PP)
          }))
        }), void 0, RP?.offlineProvider, !0, zP), yP
      }, fP.ThinEngine.prototype.createRawTexture2DArray = JP(!1), fP.ThinEngine.prototype.createRawTexture3D = JP(!0), fP.ThinEngine.prototype.updateRawTexture2DArray = RP(!1), fP.ThinEngine.prototype.updateRawTexture3D = RP(!0))
    }();
    var IP = RP(44422);
    let gP = !1;
    gP || (gP = !0, fP.ThinEngine.prototype._readTexturePixelsSync = function(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        SP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        wP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const gP = this._gl;
      if (!gP) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const PP = gP.createFramebuffer();
        if (!PP) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = PP
      }
      gP.bindFramebuffer(gP.FRAMEBUFFER, this._dummyFramebuffer), AP > -1 && (PP.is2DArray || PP.is3D) ? gP.framebufferTextureLayer(gP.FRAMEBUFFER, gP.COLOR_ATTACHMENT0, PP._hardwareTexture?.underlyingResource, fP, AP) : AP > -1 ? gP.framebufferTexture2D(gP.FRAMEBUFFER, gP.COLOR_ATTACHMENT0, gP.TEXTURE_CUBE_MAP_POSITIVE_X + AP, PP._hardwareTexture?.underlyingResource, fP) : gP.framebufferTexture2D(gP.FRAMEBUFFER, gP.COLOR_ATTACHMENT0, gP.TEXTURE_2D, PP._hardwareTexture?.underlyingResource, fP);
      let jP = void 0 !== PP.type ? this._getWebGLTextureType(PP.type) : gP.UNSIGNED_BYTE;
      return GP ? sP || (sP = (0, IP.n)(PP.type, 4 * JP * RP)) : jP === gP.UNSIGNED_BYTE ? (sP || (sP = new Uint8Array(4 * JP * RP)), jP = gP.UNSIGNED_BYTE) : (sP || (sP = new Float32Array(4 * JP * RP)), jP = gP.FLOAT), SP && this.flushFramebuffer(), gP.readPixels(lP, wP, JP, RP, gP.RGBA, jP, sP), gP.bindFramebuffer(gP.FRAMEBUFFER, this._currentFramebuffer), sP
    }, fP.ThinEngine.prototype._readTexturePixels = function(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        SP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        wP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP))
    }), (0, RP(44523).e)();
    let jP = !1;
    jP || (jP = !0, fP.ThinEngine.prototype._createDepthStencilCubeTexture = function(PP, JP) {
      const RP = new SP.d(this, 12);
      if (RP.isCube = !0, 1 === this.Zz) return GP.e.Error("Depth cube texture is not supported by WebGL 1."), RP;
      const AP = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...JP
        },
        fP = this._gl;
      this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, RP, !0), this._setupDepthStencilTexture(RP, PP, AP.bilinearFiltering, AP.comparisonFunction);
      for (let sP = 0; sP < 6; sP++) AP.generateStencil ? fP.texImage2D(fP.TEXTURE_CUBE_MAP_POSITIVE_X + sP, 0, fP.DEPTH24_STENCIL8, PP, PP, 0, fP.DEPTH_STENCIL, fP.UNSIGNED_INT_24_8, null) : fP.texImage2D(fP.TEXTURE_CUBE_MAP_POSITIVE_X + sP, 0, fP.DEPTH_COMPONENT24, PP, PP, 0, fP.DEPTH_COMPONENT, fP.UNSIGNED_INT, null);
      return this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(RP), RP
    }, fP.ThinEngine.prototype._setCubeMapTextureParams = function(PP, JP, RP) {
      const AP = this._gl;
      AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_MAG_FILTER, AP.LINEAR), AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_MIN_FILTER, JP ? AP.LINEAR_MIPMAP_LINEAR : AP.LINEAR), AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_WRAP_S, AP.CLAMP_TO_EDGE), AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_WRAP_T, AP.CLAMP_TO_EDGE), PP.samplingMode = JP ? 3 : 2, JP && this.getCaps().textureMaxLevel && void 0 !== RP && RP > 0 && (AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_MAX_LEVEL, RP), PP._maxLodLevel = RP), this._bindTextureDirectly(AP.TEXTURE_CUBE_MAP, null)
    }, fP.ThinEngine.prototype.createCubeTexture = function(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        SP = arguments.length > 6 ? arguments[6] : void 0,
        wP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        IP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        jP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        vP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        yP = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        zP = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const pP = this._gl;
      return this.createCubeTextureBase(PP, JP, RP, !!AP, fP, sP, SP, wP, IP, gP, jP, vP, (PP => this._bindTextureDirectly(pP.TEXTURE_CUBE_MAP, PP, !0)), ((PP, JP) => {
        const RP = this.needPOTTextures ? (0, lP.i)(JP[0].width, this._caps.maxCubemapTextureSize) : JP[0].width,
          sP = RP,
          wP = [pP.TEXTURE_CUBE_MAP_POSITIVE_X, pP.TEXTURE_CUBE_MAP_POSITIVE_Y, pP.TEXTURE_CUBE_MAP_POSITIVE_Z, pP.TEXTURE_CUBE_MAP_NEGATIVE_X, pP.TEXTURE_CUBE_MAP_NEGATIVE_Y, pP.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(pP.TEXTURE_CUBE_MAP, PP, !0), this._unpackFlipY(!1);
        const IP = SP ? this._getInternalFormat(SP, PP._useSRGBBuffer) : PP._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : pP.RGBA;
        let gP = SP ? this._getInternalFormat(SP) : pP.RGBA;
        PP._useSRGBBuffer && 1 === this.Zz && (gP = IP);
        for (let AP = 0; AP < wP.length; AP++)
          if (JP[AP].width !== RP || JP[AP].height !== sP) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void GP.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = RP, this._workingCanvas.height = sP, this._workingContext.drawImage(JP[AP], 0, 0, JP[AP].width, JP[AP].height, 0, 0, RP, sP), pP.texImage2D(wP[AP], 0, IP, gP, pP.UNSIGNED_BYTE, this._workingCanvas)
          } else pP.texImage2D(wP[AP], 0, IP, gP, pP.UNSIGNED_BYTE, JP[AP]);
        AP || pP.generateMipmap(pP.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(PP, !AP), PP.width = RP, PP.height = sP, PP.isReady = !0, SP && (PP.format = SP), PP.onLoadedObservable.notifyObservers(PP), PP.onLoadedObservable.clear(), fP && fP()
      }), !!yP, zP)
    }, fP.ThinEngine.prototype.generateMipMapsForCubemap = function(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (PP.generateMipMaps) {
        const RP = this._gl;
        this._bindTextureDirectly(RP.TEXTURE_CUBE_MAP, PP, !0), RP.generateMipmap(RP.TEXTURE_CUBE_MAP), JP && this._bindTextureDirectly(RP.TEXTURE_CUBE_MAP, null)
      }
    });
    RP(44529);
    let vP = !1;
    vP || (vP = !0, fP.ThinEngine.prototype.setDepthStencilTexture = function(PP, JP, RP, AP) {
      void 0 !== PP && (JP && (this._boundUniforms[PP] = JP), RP && RP.depthStencilTexture ? this._setTexture(PP, RP, !1, !0, AP) : this._setTexture(PP, null, void 0, void 0, AP))
    });
    let yP = !1;
    yP || (yP = !0, fP.ThinEngine.prototype.createRenderTargetCubeTexture = function(PP, JP) {
      const RP = this._createHardwareRenderTargetWrapper(!1, !0, PP),
        AP = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...JP
        };
      AP.generateStencilBuffer = AP.generateDepthBuffer && AP.generateStencilBuffer, (1 !== AP.type || this._caps.textureFloatLinearFiltering) && (2 !== AP.type || this._caps.textureHalfFloatLinearFiltering) || (AP.samplingMode = 1);
      const fP = this._gl,
        sP = new SP.d(this, 5);
      this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, sP, !0);
      const lP = this._getSamplingParameters(AP.samplingMode, AP.generateMipMaps);
      1 !== AP.type || this._caps.textureFloat || (AP.type = 0, GP.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), fP.texParameteri(fP.TEXTURE_CUBE_MAP, fP.TEXTURE_MAG_FILTER, lP.mag), fP.texParameteri(fP.TEXTURE_CUBE_MAP, fP.TEXTURE_MIN_FILTER, lP.min), fP.texParameteri(fP.TEXTURE_CUBE_MAP, fP.TEXTURE_WRAP_S, fP.CLAMP_TO_EDGE), fP.texParameteri(fP.TEXTURE_CUBE_MAP, fP.TEXTURE_WRAP_T, fP.CLAMP_TO_EDGE);
      for (let SP = 0; SP < 6; SP++) fP.texImage2D(fP.TEXTURE_CUBE_MAP_POSITIVE_X + SP, 0, this._getRGBABufferInternalSizedFormat(AP.type, AP.format), PP, PP, 0, this._getInternalFormat(AP.format), this._getWebGLTextureType(AP.type), null);
      const wP = fP.createFramebuffer();
      return this._bindUnboundFramebuffer(wP), RP._depthStencilBuffer = this._setupFramebufferDepthAttachments(AP.generateStencilBuffer, AP.generateDepthBuffer, PP, PP), AP.generateMipMaps && fP.generateMipmap(fP.TEXTURE_CUBE_MAP), this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), RP._framebuffer = wP, RP._generateDepthBuffer = AP.generateDepthBuffer, RP._generateStencilBuffer = AP.generateStencilBuffer, sP.width = PP, sP.height = PP, sP.isReady = !0, sP.isCube = !0, sP.samples = 1, sP.generateMipMaps = AP.generateMipMaps, sP.samplingMode = AP.samplingMode, sP.type = AP.type, sP.format = AP.format, this._internalTexturesCache.push(sP), RP.setTextures(sP), RP
    });
    var zP = RP(44538),
      pP = RP(44543);
    let xP = !1;
    xP || (xP = !0, fP.ThinEngine.prototype.createPrefilteredCubeTexture = function(PP, JP, AP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        lP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        wP = arguments.length > 6 ? arguments[6] : void 0,
        IP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        gP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        jP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(PP, JP, null, !1, (async PP => {
        if (!PP) return void(sP && sP(null));
        const lP = PP.texture;
        if (gP ? PP.info.sphericalPolynomial && (lP._sphericalPolynomial = PP.info.sphericalPolynomial) : lP._sphericalPolynomial = lP._sphericalPolynomial ?? new zP.f, lP._source = 9, this.getCaps().textureLOD) return void(sP && sP(lP));
        const wP = this._gl,
          IP = PP.width;
        if (!IP) return;
        const {
          DDSTools: jP
        } = await RP.e(668).then((() => RP(57810))), vP = [];
        for (let RP = 0; RP < 3; RP++) {
          const sP = 1 - RP / 2,
            gP = fP,
            yP = Math.log2(IP) * AP + fP,
            zP = gP + (yP - gP) * sP,
            xP = Math.round(Math.min(Math.max(zP, 0), yP)),
            LP = new SP.d(this, 2);
          if (LP.type = lP.type, LP.format = lP.format, LP.width = Math.pow(2, Math.max(Math.log2(IP) - xP, 0)), LP.height = LP.width, LP.isCube = !0, LP._cachedWrapU = 0, LP._cachedWrapV = 0, this._bindTextureDirectly(wP.TEXTURE_CUBE_MAP, LP, !0), LP.samplingMode = 2, wP.texParameteri(wP.TEXTURE_CUBE_MAP, wP.TEXTURE_MAG_FILTER, wP.LINEAR), wP.texParameteri(wP.TEXTURE_CUBE_MAP, wP.TEXTURE_MIN_FILTER, wP.LINEAR), wP.texParameteri(wP.TEXTURE_CUBE_MAP, wP.TEXTURE_WRAP_S, wP.CLAMP_TO_EDGE), wP.texParameteri(wP.TEXTURE_CUBE_MAP, wP.TEXTURE_WRAP_T, wP.CLAMP_TO_EDGE), PP.isDDS) {
            const JP = PP.info,
              RP = PP.data;
            this._unpackFlipY(JP.isCompressed), jP.UploadDDSLevels(this, LP, RP, JP, !0, 6, xP)
          } else GP.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(wP.TEXTURE_CUBE_MAP, null);
          const HP = new pP.e(JP);
          HP._isCube = !0, HP._texture = LP, LP.isReady = !0, vP.push(HP)
        }
        lP._lodTextureHigh = vP[2], lP._lodTextureMid = vP[1], lP._lodTextureLow = vP[0], sP && sP(lP)
      }), lP, wP, IP, gP, AP, fP, null, void 0, !1, jP)
    });
    var LP = RP(44473);
    let HP = !1;
    HP || (HP = !0, fP.ThinEngine.prototype.createUniformBuffer = function(PP, JP) {
      const RP = this._gl.createBuffer();
      if (!RP) throw new Error("Unable to create uniform buffer");
      const AP = new LP.d(RP);
      return this.bindUniformBuffer(AP), PP instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, PP, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(PP), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), AP.references = 1, AP
    }, fP.ThinEngine.prototype.createDynamicUniformBuffer = function(PP, JP) {
      const RP = this._gl.createBuffer();
      if (!RP) throw new Error("Unable to create dynamic uniform buffer");
      const AP = new LP.d(RP);
      return this.bindUniformBuffer(AP), PP instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, PP, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(PP), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), AP.references = 1, AP
    }, fP.ThinEngine.prototype.updateUniformBuffer = function(PP, JP, RP, AP) {
      this.bindUniformBuffer(PP), void 0 === RP && (RP = 0), void 0 === AP ? JP instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, RP, JP) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, RP, new Float32Array(JP)) : JP instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, JP.subarray(RP, RP + AP)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(JP).subarray(RP, RP + AP)), this.bindUniformBuffer(null)
    }, fP.ThinEngine.prototype.bindUniformBuffer = function(PP) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, PP ? PP.underlyingResource : null)
    }, fP.ThinEngine.prototype.bindUniformBufferBase = function(PP, JP, RP) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, JP, PP ? PP.underlyingResource : null)
    }, fP.ThinEngine.prototype.bindUniformBlock = function(PP, JP, RP) {
      const AP = PP.program,
        fP = this._gl.getUniformBlockIndex(AP, JP);
      4294967295 !== fP && this._gl.uniformBlockBinding(AP, fP, RP)
    });
    var ZP = RP(44414),
      nP = RP(44448);
    let DP = !1;
    DP || (DP = !0, nP.d.prototype.displayLoadingUI = function() {
      if (!(0, ZP.i)()) return;
      const PP = this.loadingScreen;
      PP && PP.displayLoadingUI()
    }, nP.d.prototype.hideLoadingUI = function() {
      if (!(0, ZP.i)()) return;
      const PP = this._loadingScreen;
      PP && PP.hideLoadingUI()
    }, Object.defineProperty(nP.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = nP.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(PP) {
        this._loadingScreen = PP
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(nP.d.prototype, "loadingUIText", {
      set: function(PP) {
        this.loadingScreen.loadingUIText = PP
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(nP.d.prototype, "loadingUIBackgroundColor", {
      set: function(PP) {
        this.loadingScreen.loadingUIBackgroundColor = PP
      },
      enumerable: !0,
      configurable: !0
    })), (0, RP(44503).c)();
    let TP = !1;
    TP || (TP = !0, nP.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, nP.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, nP.d.prototype.setDepthFunction = function(PP) {
      this._depthCullingState.depthFunc = PP
    }, nP.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, nP.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, nP.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, nP.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, nP.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, nP.d.prototype.setDepthWrite = function(PP) {
      this._depthCullingState.depthMask = PP
    }, nP.d.prototype.setAlphaConstants = function(PP, JP, RP, AP) {
      this._alphaState.setAlphaBlendConstants(PP, JP, RP, AP)
    }, nP.d.prototype.getAlphaMode = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[PP]
    }, nP.d.prototype.getAlphaEquation = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[PP]
    });
    let hP = !1;
    hP || (hP = !0, nP.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, nP.d.prototype.setStencilBuffer = function(PP) {
      this._stencilState.stencilTest = PP
    }, nP.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, nP.d.prototype.setStencilMask = function(PP) {
      this._stencilState.stencilMask = PP
    }, nP.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, nP.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, nP.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, nP.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, nP.d.prototype.setStencilFunction = function(PP) {
      this._stencilState.stencilFunc = PP
    }, nP.d.prototype.setStencilBackFunction = function(PP) {
      this._stencilState.stencilBackFunc = PP
    }, nP.d.prototype.setStencilFunctionReference = function(PP) {
      this._stencilState.stencilFuncRef = PP
    }, nP.d.prototype.setStencilFunctionMask = function(PP) {
      this._stencilState.stencilFuncMask = PP
    }, nP.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, nP.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, nP.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, nP.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, nP.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, nP.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, nP.d.prototype.setStencilOperationFail = function(PP) {
      this._stencilState.stencilOpStencilFail = PP
    }, nP.d.prototype.setStencilBackOperationFail = function(PP) {
      this._stencilState.stencilBackOpStencilFail = PP
    }, nP.d.prototype.setStencilOperationDepthFail = function(PP) {
      this._stencilState.stencilOpDepthFail = PP
    }, nP.d.prototype.setStencilBackOperationDepthFail = function(PP) {
      this._stencilState.stencilBackOpDepthFail = PP
    }, nP.d.prototype.setStencilOperationPass = function(PP) {
      this._stencilState.stencilOpStencilDepthPass = PP
    }, nP.d.prototype.setStencilBackOperationPass = function(PP) {
      this._stencilState.stencilBackOpStencilDepthPass = PP
    }, nP.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, nP.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    RP(44585);
    let aP = !1;
    aP || (aP = !0, nP.d.prototype.createDepthStencilTexture = function(PP, JP, RP) {
      if (JP.isCube) {
        const RP = PP.width || PP;
        return this._createDepthStencilCubeTexture(RP, JP)
      }
      return this._createDepthStencilTexture(PP, JP, RP)
    });
    RP(44588), RP(44627);
    let YP = !1;
    YP || (YP = !0, fP.ThinEngine.prototype.enableScissor = function(PP, JP, RP, AP) {
      const fP = this._gl;
      fP.enable(fP.SCISSOR_TEST), fP.scissor(PP, JP, RP, AP)
    }, fP.ThinEngine.prototype.disableScissor = function() {
      const PP = this._gl;
      PP.disable(PP.SCISSOR_TEST)
    })
  },
  44381: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => nP
    });
    var AP = RP(44389),
      fP = RP(40988),
      sP = RP(44395),
      SP = RP(44455);
    class GP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new lP(PP)
      }
      sampleFrame() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.e.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const JP = PP - this._lastFrameTimeMs;
            this._rollingFrameTime.add(JP)
          }
          this._lastFrameTimeMs = PP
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
        const PP = this._rollingFrameTime.history(0);
        return 0 === PP ? 0 : 1e3 / PP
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
    class lP {
      constructor(PP) {
        this._samples = new Array(PP), this.reset()
      }
      add(PP) {
        let JP;
        if (this.isSaturated()) {
          const PP = this._samples[this._pos];
          JP = PP - this.average, this.average -= JP / (this._sampleCount - 1), this._m2 -= JP * (PP - this.average)
        } else this._sampleCount++;
        JP = PP - this.average, this.average += JP / this._sampleCount, this._m2 += JP * (PP - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = PP, this._pos++, this._pos %= this._samples.length
      }
      history(PP) {
        if (PP >= this._sampleCount || PP >= this._samples.length) return 0;
        const JP = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(JP - PP)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(PP) {
        const JP = this._samples.length;
        return (PP % JP + JP) % JP
      }
    }
    var wP = RP(44473),
      IP = RP(42702),
      gP = RP(44486),
      jP = RP(44448),
      vP = RP(44414);

    function yP(PP) {
      const JP = function(PP) {
        if (!(0, vP.f)() || !document.body) return null;
        const JP = document.createElement("span");
        JP.textContent = "Hg", JP.style.font = PP;
        const RP = document.createElement("div");
        RP.style.display = "inline-block", RP.style.width = "1px", RP.style.height = "0px", RP.style.verticalAlign = "bottom";
        const AP = document.createElement("div");
        let fP, sP;
        AP.style.whiteSpace = "nowrap", AP.appendChild(JP), AP.appendChild(RP), document.body.appendChild(AP);
        try {
          sP = RP.getBoundingClientRect().top - JP.getBoundingClientRect().top, RP.style.verticalAlign = "baseline", fP = RP.getBoundingClientRect().top - JP.getBoundingClientRect().top
        } finally {
          document.body.removeChild(AP)
        }
        const SP = {
          ascent: fP,
          height: sP,
          descent: sP - fP
        };
        return zP(SP) ? SP : null
      }(PP);
      if (JP) return JP;
      const RP = function(PP) {
        let JP = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? JP = new OffscreenCanvas(64, 64) : (0, vP.f)() && "function" === typeof document.createElement && (JP = document.createElement("canvas"), JP.width = 64, JP.height = 64);
          const RP = JP?.getContext("2d");
          if (!RP) return null;
          RP.font = PP;
          const AP = RP.measureText("Hg"),
            fP = Number(AP.actualBoundingBoxAscent ?? AP.fontBoundingBoxAscent),
            sP = Number(AP.actualBoundingBoxDescent ?? AP.fontBoundingBoxDescent),
            SP = {
              ascent: fP,
              height: fP + sP,
              descent: sP
            };
          return zP(SP) ? SP : null
        } catch {
          return null
        } finally {
          const PP = JP;
          "function" === typeof PP?.dispose && PP.dispose()
        }
      }(PP);
      return RP || function(PP) {
        const JP = Math.max(1, function(PP) {
            const JP = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(PP || ""));
            return JP ? Number(JP[1]) : 16
          }(PP)),
          RP = .8 * JP,
          AP = .2 * JP;
        return {
          ascent: RP,
          height: RP + AP,
          descent: AP
        }
      }(PP)
    }

    function zP(PP) {
      return Number.isFinite(PP.ascent) && Number.isFinite(PP.height) && Number.isFinite(PP.descent) && PP.height > 0
    }

    function pP(PP) {
      if (PP.requestPointerLock) {
        const JP = PP.requestPointerLock();
        JP instanceof Promise ? JP.then((() => {
          PP.focus()
        })).catch((() => {})) : PP.focus()
      }
    }
    var xP = RP(44498),
      LP = RP(44446),
      HP = RP(44503),
      ZP = RP(44512);
    class nP extends sP.ThinEngine {
      static get NpmPackage() {
        return jP.d.NpmPackage
      }
      static get Version() {
        return jP.d.Version
      }
      static get Instances() {
        return fP.b.Instances
      }
      static get LastCreatedEngine() {
        return fP.b.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return fP.b.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(PP) {
        return jP.d.DefaultLoadingScreenFactory(PP)
      }
      get _supportsHardwareTextureRescaling() {
        return !!nP._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, HP.c)(), (0, ZP.b)(), super(PP, JP, RP, AP), this._performanceMonitor = new GP, this._drawCalls = new xP.c, PP && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(PP) {
        super._sharedInit(PP),
          function(PP, JP, RP) {
            PP._onCanvasFocus = () => {
              PP.onCanvasFocusObservable.notifyObservers(PP)
            }, PP._onCanvasBlur = () => {
              PP.onCanvasBlurObservable.notifyObservers(PP)
            }, PP._onCanvasContextMenu = JP => {
              PP.disableContextMenu && JP.preventDefault()
            }, JP.addEventListener("focus", PP._onCanvasFocus), JP.addEventListener("blur", PP._onCanvasBlur), JP.addEventListener("contextmenu", PP._onCanvasContextMenu), PP._onBlur = () => {
              PP.disablePerformanceMonitorInBackground && PP.performanceMonitor.disable(), PP._windowIsBackground = !0
            }, PP._onFocus = () => {
              PP.disablePerformanceMonitorInBackground && PP.performanceMonitor.enable(), PP._windowIsBackground = !1
            }, PP._onCanvasPointerOut = RP => {
              document.elementFromPoint(RP.clientX, RP.clientY) !== JP && PP.onCanvasPointerOutObservable.notifyObservers(RP)
            };
            const AP = PP.getHostWindow();
            AP && "function" === typeof AP.addEventListener && (AP.addEventListener("blur", PP._onBlur), AP.addEventListener("focus", PP._onFocus)), JP.addEventListener("pointerout", PP._onCanvasPointerOut), RP.doNotHandleTouchAction || function(PP) {
              PP && PP.setAttribute && (PP.setAttribute("touch-action", "none"), PP.style.touchAction = "none", PP.style.webkitTapHighlightColor = "transparent")
            }(JP), !jP.d.audioEngine && RP.audioEngine && jP.d.AudioEngineFactory && (jP.d.audioEngine = jP.d.AudioEngineFactory(PP.getRenderingCanvas(), PP.getAudioContext(), PP.getAudioDestination())), (0, vP.f)() && (PP._onFullscreenChange = () => {
              PP.isFullscreen = !!document.fullscreenElement, PP.isFullscreen && PP._pointerLockRequested && JP && pP(JP)
            }, document.addEventListener("fullscreenchange", PP._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", PP._onFullscreenChange, !1), PP._onPointerLockChange = () => {
              PP.isPointerLock = document.pointerLockElement === JP
            }, document.addEventListener("pointerlockchange", PP._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", PP._onPointerLockChange, !1)), PP.enableOfflineSupport = void 0 !== jP.d.OfflineProviderFactory, PP._deterministicLockstep = !!RP.deterministicLockstep, PP._lockstepMaxSteps = RP.lockstepMaxSteps || 0, PP._timeStep = RP.timeStep || 1 / 60
          }(this, PP, this._creationOptions)
      }
      resizeImageBitmap(PP, JP, RP) {
        return function(PP, JP, RP, AP) {
          const fP = PP.createCanvas(RP, AP).getContext("2d");
          if (!fP) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return fP.drawImage(JP, 0, 0), fP.getImageData(0, 0, RP, AP).data
        }(this, PP, JP, RP)
      }
      async _createImageBitmapFromSource(PP, JP) {
        return await async function(PP, JP, RP) {
          return await new Promise(((AP, fP) => {
            const sP = new Image;
            sP.onload = () => {
              sP.decode().then((() => {
                PP.createImageBitmap(sP, RP).then((PP => {
                  AP(PP)
                }))
              }))
            }, sP.onerror = () => {
              fP(`Error loading image ${sP.src}`)
            }, sP.src = JP
          }))
        }(this, PP, JP)
      }
      switchFullscreen(PP) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(PP)
      }
      enterFullscreen(PP) {
        this.isFullscreen || (this._pointerLockRequested = PP, this._renderingCanvas && function(PP) {
          const JP = PP.requestFullscreen || PP.webkitRequestFullscreen;
          JP && JP.call(PP)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const PP = document;
          document.exitFullscreen ? document.exitFullscreen() : PP.webkitCancelFullScreen && PP.webkitCancelFullScreen()
        }()
      }
      setDitheringState(PP) {
        PP ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(PP) {
        PP ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(PP, JP, RP, AP) {
        const fP = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(PP, JP, RP, AP), fP
      }
      scissorClear(PP, JP, RP, AP, fP) {
        this.enableScissor(PP, JP, RP, AP), this.clear(fP, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(PP) {
        const JP = this._gl.getAttachedShaders(PP);
        return JP ? this._gl.getShaderSource(JP[0]) : null
      }
      getFragmentShaderSource(PP) {
        const JP = this._gl.getAttachedShaders(PP);
        return JP ? this._gl.getShaderSource(JP[1]) : null
      }
      set framebufferDimensionsObject(PP) {
        this._framebufferDimensionsObject = PP, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const PP of this.scenes) PP.resetCachedMaterial(), PP._rebuildGeometries();
        for (const PP of this._virtualScenes) PP.resetCachedMaterial(), PP._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(PP) {
        return yP(PP)
      }
      enterPointerlock() {
        this._renderingCanvas && pP(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      mY() {
        this._measureFps(), super.mY()
      }
      _deletePipelineContext(PP) {
        const JP = PP;
        JP && JP.program && JP.transformFeedback && (this.deleteTransformFeedback(JP.transformFeedback), JP.transformFeedback = null), super._deletePipelineContext(PP)
      }
      createShaderProgram(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        fP = fP || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const SP = super.createShaderProgram(PP, JP, RP, AP, fP, sP);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), SP
      }
      _createShaderProgram(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const sP = AP.createProgram();
        if (PP.program = sP, !sP) throw new Error("Unable to create program");
        if (AP.attachShader(sP, JP), AP.attachShader(sP, RP), this.Zz > 1 && fP) {
          const JP = this.createTransformFeedback();
          this.bindTransformFeedback(JP), this.setTranformFeedbackVaryings(sP, fP), PP.transformFeedback = JP
        }
        return AP.linkProgram(sP), this.Zz > 1 && fP && this.bindTransformFeedback(null), PP.context = AP, PP.vertexShader = JP, PP.fragmentShader = RP, PP.isParallelCompiled || this._finalizePipelineContext(PP), sP
      }
      _releaseTexture(PP) {
        super._releaseTexture(PP)
      }
      _releaseRenderTargetWrapper(PP) {
        super._releaseRenderTargetWrapper(PP);
        for (const JP of this.scenes) {
          for (const RP of JP.postProcesses) RP._outputTexture === PP && (RP._outputTexture = null);
          for (const RP of JP.cameras)
            for (const JP of RP._postProcesses) JP && JP._outputTexture === PP && (JP._outputTexture = null)
        }
      }
      _rescaleTexture(PP, JP, RP, AP, fP) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const sP = this.createRenderTargetTexture({
          width: JP.width,
          height: JP.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && nP._RescalePostProcessFactory && (this._rescalePostProcess = nP._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const SP = () => {
              this._rescalePostProcess.onApply = function(JP) {
                JP._bindTexture("textureSampler", PP)
              };
              let SP = RP;
              SP || (SP = this.scenes[this.scenes.length - 1]), SP.postProcessManager.directRender([this._rescalePostProcess], sP, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, JP, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, AP, 0, 0, JP.width, JP.height, 0), this.unBindFramebuffer(sP), sP.dispose(), fP && fP()
            },
            GP = this._rescalePostProcess.getEffect();
          GP ? GP.executeWhenCompiled(SP) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((PP => {
            PP.executeWhenCompiled(SP)
          }))
        }
      }
      wrapWebGLTexture(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const SP = new gP.b(PP, this._gl),
          GP = new AP.d(this, 15, !0);
        return GP._hardwareTexture = SP, GP.baseWidth = fP, GP.baseHeight = sP, GP.width = fP, GP.height = sP, GP.isReady = !0, GP.useMipMaps = JP, this.updateTextureSamplingMode(RP, GP), GP
      }
      updateWrappedWebGLTexture(PP, JP) {
        if (15 !== PP.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const AP of this._renderTargetWrapperCache)
          if (AP.textures?.includes(PP)) {
            if (AP.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (AP._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } PP._hardwareTexture = new gP.b(JP, this._gl), PP.isReady = !0, PP._cachedCoordinatesMode = null, PP._cachedWrapU = null, PP._cachedWrapV = null, PP._cachedWrapR = null, PP._cachedAnisotropicFilteringLevel = null;
        for (const AP in this._boundTexturesCache) this._boundTexturesCache[AP] === PP && (this._boundTexturesCache[AP] = null);
        this.updateTextureSamplingMode(PP.samplingMode, PP);
        const RP = this._gl;
        for (const AP of this._renderTargetWrapperCache) {
          if (AP.texture !== PP) continue;
          const fP = AP,
            sP = AP.samples,
            SP = sP > 1;
          fP._framebuffer && RP.deleteFramebuffer(fP._framebuffer), !SP && fP._depthStencilBuffer && (RP.deleteRenderbuffer(fP._depthStencilBuffer), fP._depthStencilBuffer = null);
          const GP = this._currentFramebuffer,
            lP = RP.createFramebuffer();
          this._bindUnboundFramebuffer(lP), RP.framebufferTexture2D(RP.FRAMEBUFFER, RP.COLOR_ATTACHMENT0, RP.TEXTURE_2D, JP, 0), SP || (fP._depthStencilBuffer = this._setupFramebufferDepthAttachments(AP._generateStencilBuffer, AP._generateDepthBuffer, AP.width, AP.height)), this._bindUnboundFramebuffer(GP), fP._framebuffer = lP, SP && (AP._samples = 1, this.updateRenderTargetTextureSampleCount(fP, sP))
        }
      }
      _uploadImageToTexture(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fP = this._gl,
          sP = this._getWebGLTextureType(PP.type),
          SP = this._getInternalFormat(PP.format),
          GP = this._getRGBABufferInternalSizedFormat(PP.type, SP),
          lP = PP.isCube ? fP.TEXTURE_CUBE_MAP : fP.TEXTURE_2D;
        this._bindTextureDirectly(lP, PP, !0), this._unpackFlipY(PP.invertY);
        let wP = fP.TEXTURE_2D;
        PP.isCube && (wP = fP.TEXTURE_CUBE_MAP_POSITIVE_X + RP), fP.texImage2D(wP, AP, GP, SP, sP, JP), this._bindTextureDirectly(lP, null, !0)
      }
      updateTextureComparisonFunction(PP, JP) {
        if (1 === this.Zz) return void IP.e.Error("WebGL 1 does not support texture comparison.");
        const RP = this._gl;
        PP.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, PP, !0), 0 === JP ? (RP.texParameteri(RP.TEXTURE_CUBE_MAP, RP.TEXTURE_COMPARE_FUNC, 515), RP.texParameteri(RP.TEXTURE_CUBE_MAP, RP.TEXTURE_COMPARE_MODE, RP.NONE)) : (RP.texParameteri(RP.TEXTURE_CUBE_MAP, RP.TEXTURE_COMPARE_FUNC, JP), RP.texParameteri(RP.TEXTURE_CUBE_MAP, RP.TEXTURE_COMPARE_MODE, RP.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, PP, !0), 0 === JP ? (RP.texParameteri(RP.TEXTURE_2D, RP.TEXTURE_COMPARE_FUNC, 515), RP.texParameteri(RP.TEXTURE_2D, RP.TEXTURE_COMPARE_MODE, RP.NONE)) : (RP.texParameteri(RP.TEXTURE_2D, RP.TEXTURE_COMPARE_FUNC, JP), RP.texParameteri(RP.TEXTURE_2D, RP.TEXTURE_COMPARE_MODE, RP.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), PP._comparisonFunction = JP
      }
      createInstancesBuffer(PP) {
        const JP = this._gl.createBuffer();
        if (!JP) throw new Error("Unable to create instance buffer");
        const RP = new wP.d(JP);
        return RP.capacity = PP, this.bindArrayBuffer(RP), this._gl.bufferData(this._gl.ARRAY_BUFFER, PP, this._gl.DYNAMIC_DRAW), RP.references = 1, RP
      }
      deleteInstancesBuffer(PP) {
        this._gl.deleteBuffer(PP)
      }
      async _clientWaitAsync(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const AP = this._gl;
        return await new Promise(((fP, sP) => {
          (0, LP.d)((() => {
            const RP = AP.clientWaitSync(PP, JP, 0);
            if (RP == AP.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return RP != AP.TIMEOUT_EXPIRED
          }), fP, sP, RP)
        }))
      }
      _readPixelsAsync(PP, JP, RP, AP, fP, sP, SP) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const GP = this._gl,
          lP = GP.createBuffer();
        GP.bindBuffer(GP.PIXEL_PACK_BUFFER, lP), GP.bufferData(GP.PIXEL_PACK_BUFFER, SP.byteLength, GP.STREAM_READ), GP.readPixels(PP, JP, RP, AP, fP, sP, 0), GP.bindBuffer(GP.PIXEL_PACK_BUFFER, null);
        const wP = GP.fenceSync(GP.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return wP ? (GP.flush(), this._clientWaitAsync(wP, 0, 10).then((() => (GP.deleteSync(wP), GP.bindBuffer(GP.PIXEL_PACK_BUFFER, lP), GP.getBufferSubData(GP.PIXEL_PACK_BUFFER, 0, SP), GP.bindBuffer(GP.PIXEL_PACK_BUFFER, null), GP.deleteBuffer(lP), SP)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(PP, JP) {
            1 === fP.b.Instances.length && jP.d.audioEngine && (jP.d.audioEngine.dispose(), jP.d.audioEngine = null);
            const RP = PP.getHostWindow();
            RP && "function" === typeof RP.removeEventListener && (RP.removeEventListener("blur", PP._onBlur), RP.removeEventListener("focus", PP._onFocus)), JP && (JP.removeEventListener("focus", PP._onCanvasFocus), JP.removeEventListener("blur", PP._onCanvasBlur), JP.removeEventListener("pointerout", PP._onCanvasPointerOut), JP.removeEventListener("contextmenu", PP._onCanvasContextMenu)), (0, vP.f)() && (document.removeEventListener("fullscreenchange", PP._onFullscreenChange), document.removeEventListener("mozfullscreenchange", PP._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", PP._onFullscreenChange), document.removeEventListener("msfullscreenchange", PP._onFullscreenChange), document.removeEventListener("pointerlockchange", PP._onPointerLockChange), document.removeEventListener("mspointerlockchange", PP._onPointerLockChange), document.removeEventListener("mozpointerlockchange", PP._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", PP._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    nP.ALPHA_DISABLE = 0, nP.ALPHA_ADD = 1, nP.ALPHA_COMBINE = 2, nP.ALPHA_SUBTRACT = 3, nP.ALPHA_MULTIPLY = 4, nP.ALPHA_MAXIMIZED = 5, nP.ALPHA_ONEONE = 6, nP.ALPHA_PREMULTIPLIED = 7, nP.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, nP.ALPHA_INTERPOLATE = 9, nP.ALPHA_SCREENMODE = 10, nP.DELAYLOADSTATE_NONE = 0, nP.DELAYLOADSTATE_LOADED = 1, nP.DELAYLOADSTATE_LOADING = 2, nP.DELAYLOADSTATE_NOTLOADED = 4, nP.NEVER = 512, nP.ALWAYS = 519, nP.LESS = 513, nP.EQUAL = 514, nP.LEQUAL = 515, nP.GREATER = 516, nP.GEQUAL = 518, nP.NOTEQUAL = 517, nP.KEEP = 7680, nP.REPLACE = 7681, nP.INCR = 7682, nP.DECR = 7683, nP.INVERT = 5386, nP.INCR_WRAP = 34055, nP.DECR_WRAP = 34056, nP.TEXTURE_CLAMP_ADDRESSMODE = 0, nP.TEXTURE_WRAP_ADDRESSMODE = 1, nP.TEXTURE_MIRROR_ADDRESSMODE = 2, nP.TEXTUREFORMAT_ALPHA = 0, nP.TEXTUREFORMAT_LUMINANCE = 1, nP.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, nP.TEXTUREFORMAT_RGB = 4, nP.TEXTUREFORMAT_RGBA = 5, nP.TEXTUREFORMAT_RED = 6, nP.TEXTUREFORMAT_R = 6, nP.TEXTUREFORMAT_R16_UNORM = 33322, nP.TEXTUREFORMAT_RG16_UNORM = 33324, nP.TEXTUREFORMAT_RGB16_UNORM = 32852, nP.TEXTUREFORMAT_RGBA16_UNORM = 32859, nP.TEXTUREFORMAT_R16_SNORM = 36760, nP.TEXTUREFORMAT_RG16_SNORM = 36761, nP.TEXTUREFORMAT_RGB16_SNORM = 36762, nP.TEXTUREFORMAT_RGBA16_SNORM = 36763, nP.TEXTUREFORMAT_RG = 7, nP.TEXTUREFORMAT_RED_INTEGER = 8, nP.TEXTUREFORMAT_R_INTEGER = 8, nP.TEXTUREFORMAT_RG_INTEGER = 9, nP.TEXTUREFORMAT_RGB_INTEGER = 10, nP.TEXTUREFORMAT_RGBA_INTEGER = 11, nP.TEXTURETYPE_UNSIGNED_BYTE = 0, nP.TEXTURETYPE_UNSIGNED_INT = 0, nP.TEXTURETYPE_FLOAT = 1, nP.TEXTURETYPE_HALF_FLOAT = 2, nP.TEXTURETYPE_BYTE = 3, nP.TEXTURETYPE_SHORT = 4, nP.TEXTURETYPE_UNSIGNED_SHORT = 5, nP.TEXTURETYPE_INT = 6, nP.TEXTURETYPE_UNSIGNED_INTEGER = 7, nP.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, nP.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, nP.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, nP.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, nP.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, nP.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, nP.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, nP.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, nP.TEXTURE_NEAREST_SAMPLINGMODE = 1, nP.TEXTURE_BILINEAR_SAMPLINGMODE = 2, nP.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, nP.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, nP.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, nP.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, nP.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, nP.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, nP.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, nP.TEXTURE_NEAREST_LINEAR = 7, nP.TEXTURE_NEAREST_NEAREST = 1, nP.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, nP.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, nP.TEXTURE_LINEAR_LINEAR = 2, nP.TEXTURE_LINEAR_NEAREST = 12, nP.TEXTURE_EXPLICIT_MODE = 0, nP.TEXTURE_SPHERICAL_MODE = 1, nP.TEXTURE_PLANAR_MODE = 2, nP.TEXTURE_CUBIC_MODE = 3, nP.TEXTURE_PROJECTION_MODE = 4, nP.TEXTURE_SKYBOX_MODE = 5, nP.TEXTURE_INVCUBIC_MODE = 6, nP.TEXTURE_EQUIRECTANGULAR_MODE = 7, nP.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, nP.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, nP.SCALEMODE_FLOOR = 1, nP.SCALEMODE_NEAREST = 2, nP.SCALEMODE_CEILING = 3
  },
  44533: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(44489);
    class fP {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(PP) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = PP, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, PP && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, AP.b)(PP.format))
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
      getBaseArrayLayer(PP) {
        if (!this._textures) return -1;
        const JP = this._textures[PP],
          RP = this._layerIndices?.[PP] ?? 0,
          AP = this._faceIndices?.[PP] ?? 0;
        return JP.isCube ? 6 * RP + AP : JP.is3D ? 0 : RP
      }
      get samples() {
        return this._samples
      }
      setSamples(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === PP && !RP) return PP;
        const AP = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, PP, JP) : this._engine.updateRenderTargetTextureSampleCount(this, PP);
        return this._samples = PP, AP
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(PP, JP, RP, AP, fP) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = PP, this._isCube = JP, this._size = RP, this._engine = AP, this._depthStencilTexture = null, this.label = fP
      }
      setTextures(PP) {
        Array.isArray(PP) ? this._textures = PP : this._textures = PP ? [PP] : null
      }
      setTexture(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[JP] !== PP && (this._textures[JP] && RP && this._textures[JP].dispose(), this._textures[JP] = PP)
      }
      setLayerAndFaceIndices(PP, JP) {
        this._layerIndices = PP, this._faceIndices = JP
      }
      setLayerAndFaceIndex() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== JP && JP >= 0 && (this._layerIndices[PP] = JP), void 0 !== RP && RP >= 0 && (this._faceIndices[PP] = RP)
      }
      createDepthStencilTexture() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = RP, this._depthStencilTextureLabel = sP, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: JP,
          comparisonFunction: PP,
          generateStencil: RP,
          isCube: this._isCube,
          samples: AP,
          depthTextureFormat: fP,
          label: sP
        }, this), this._depthStencilTexture
      }
      _shareDepth(PP) {
        this.shareDepth(PP)
      }
      shareDepth(PP) {
        this._depthStencilTexture && (PP._depthStencilTexture && PP._depthStencilTexture.dispose(), PP._depthStencilTexture = this._depthStencilTexture, PP._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(PP) {
        this.texture && this.texture._swapAndDie(PP), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let PP = null;
        if (this._isMulti) {
          const JP = this.textures;
          if (JP && JP.length > 0) {
            let RP = !1,
              AP = JP.length,
              fP = -1;
            const sP = JP[JP.length - 1]._source;
            14 !== sP && 12 !== sP || (RP = !0, fP = JP[JP.length - 1].format, AP--);
            const SP = [],
              GP = [],
              lP = [],
              wP = [],
              IP = [],
              gP = [],
              jP = [],
              vP = {};
            for (let PP = 0; PP < AP; ++PP) {
              const RP = JP[PP];
              SP.push(RP.samplingMode), GP.push(RP.type), lP.push(RP.format);
              void 0 !== vP[RP.uniqueId] ? (wP.push(-1), jP.push(0)) : (vP[RP.uniqueId] = PP, RP.is2DArray ? (wP.push(35866), jP.push(RP.depth)) : RP.isCube ? (wP.push(34067), jP.push(0)) : RP.is3D ? (wP.push(32879), jP.push(RP.depth)) : (wP.push(3553), jP.push(0))), this._faceIndices && IP.push(this._faceIndices[PP] ?? 0), this._layerIndices && gP.push(this._layerIndices[PP] ?? 0)
            }
            const yP = {
                samplingModes: SP,
                generateMipMaps: JP[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: RP,
                depthTextureFormat: fP,
                types: GP,
                formats: lP,
                fgP: AP,
                targetTypes: wP,
                faceIndex: IP,
                layerIndex: gP,
                layerCounts: jP,
                label: this.label
              },
              zP = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            PP = this._engine.createMultipleRenderTarget(zP, yP);
            for (let pP = 0; pP < AP; ++pP) {
              if (-1 !== wP[pP]) continue;
              const RP = vP[JP[pP].uniqueId];
              PP.setTexture(PP.textures[RP], pP)
            }
          }
        } else {
          const JP = {};
          if (JP.generateDepthBuffer = this._generateDepthBuffer, JP.generateMipMaps = this.texture?.generateMipMaps ?? !1, JP.generateStencilBuffer = this._generateStencilBuffer, JP.samplingMode = this.texture?.samplingMode, JP.type = this.texture?.type, JP.format = this.texture?.format, JP.noColorAttachment = !this._textures, JP.label = this.label, this.isCube) PP = this._engine.createRenderTargetCubeTexture(this.width, JP);
          else {
            const RP = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            PP = this._engine.createRenderTargetTexture(RP, JP)
          }
          PP.texture && (PP.texture.isReady = !0)
        }
        return PP
      }
      _swapRenderTargetWrapper(PP) {
        if (this._textures && PP._textures)
          for (let JP = 0; JP < this._textures.length; ++JP) this._textures[JP]._swapAndDie(PP._textures[JP], !1), PP._textures[JP].isReady = !0;
        this._depthStencilTexture && PP._depthStencilTexture && (this._depthStencilTexture._swapAndDie(PP._depthStencilTexture), PP._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const PP = this._cloneRenderTargetWrapper();
        if (PP) {
          if (this._depthStencilTexture) {
            const JP = this._depthStencilTexture.samplingMode,
              RP = this._depthStencilTexture.format,
              AP = 2 === JP || 3 === JP || 11 === JP;
            PP.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, AP, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, RP, this._depthStencilTextureLabel)
          }
          this.samples > 1 && PP.setSamples(this.samples), PP._swapRenderTargetWrapper(this), PP.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let PP = 0; PP < this._textures.length; ++PP) this._textures[PP].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  44977: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      static get ForceFullSceneLoadingForIncremental() {
        return AP._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(PP) {
        AP._ForceFullSceneLoadingForIncremental = PP
      }
      static get ShowLoadingScreen() {
        return AP._ShowLoadingScreen
      }
      static set ShowLoadingScreen(PP) {
        AP._ShowLoadingScreen = PP
      }
      static get loggingLevel() {
        return AP._LoggingLevel
      }
      static set loggingLevel(PP) {
        AP._LoggingLevel = PP
      }
      static get CleanBoneMatrixWeights() {
        return AP._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(PP) {
        AP._CleanBoneMatrixWeights = PP
      }
    }
    AP._ForceFullSceneLoadingForIncremental = !1, AP._ShowLoadingScreen = !0, AP._CleanBoneMatrixWeights = !1, AP._LoggingLevel = 0
  },
  44629: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(42702);
    const fP = new Map;

    function sP(PP, JP) {
      (function(PP) {
        return fP.delete(PP)
      })(PP) && AP.e.Warn(`Extension with the name '${PP}' already exists`), fP.set(PP, JP)
    }

    function SP(PP, JP) {
      "image/ktx" !== JP && "image/ktx2" !== JP || (PP = ".ktx"), fP.has(PP) || (PP.endsWith(".ies") && sP(".ies", (async () => await RP.e(671).then((() => RP(57823))).then((PP => new PP._IESTextureLoader)))), PP.endsWith(".dds") && sP(".dds", (async () => await RP.e(669).then((() => RP(57829))).then((PP => new PP._DDSTextureLoader)))), PP.endsWith(".basis") && sP(".basis", (async () => await RP.e(672).then((() => RP(57836))).then((PP => new PP._BasisTextureLoader)))), PP.endsWith(".env") && sP(".env", (async () => await Promise.all([RP.e(673), RP.e(670)]).then((() => RP(57842))).then((PP => new PP._ENVTextureLoader)))), PP.endsWith(".hdr") && sP(".hdr", (async () => await RP.e(674).then((() => RP(57899))).then((PP => new PP._HDRTextureLoader)))), (PP.endsWith(".ktx") || PP.endsWith(".ktx2")) && (sP(".ktx", (async () => await RP.e(675).then((() => RP(57906))).then((PP => new PP._KTXTextureLoader)))), sP(".ktx2", (async () => await RP.e(675).then((() => RP(57906))).then((PP => new PP._KTXTextureLoader))))), PP.endsWith(".tga") && sP(".tga", (async () => await RP.e(676).then((() => RP(57918))).then((PP => new PP._TGATextureLoader)))), PP.endsWith(".exr") && sP(".exr", (async () => await RP.e(677).then((() => RP(57923))).then((PP => new PP._ExrTextureLoader)))));
      const AP = fP.get(PP);
      return AP ? Promise.resolve(AP(JP)) : null
    }
  },
  45002: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => wP
    });
    var AP = RP(44842),
      fP = RP(44578),
      sP = RP(41014);
    class SP extends AP.c {
      get xAP() {
        return this._subMaterials
      }
      set xAP(PP) {
        this._subMaterials = PP, this._hookArray(PP)
      }
      getChildren() {
        return this.xAP
      }
      constructor(PP, JP) {
        super(PP, JP, !0), this._waitingSubMaterialsUniqueIds = [], this.YM().addMultiMaterial(this), this.xAP = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(PP) {
        var JP = this;
        const RP = PP.push;
        PP.push = function() {
          for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
          const SP = RP.apply(PP, fP);
          return JP._markAllSubMeshesAsTexturesDirty(), SP
        };
        const AP = PP.splice;
        PP.splice = (JP, RP) => {
          const fP = AP.call(PP, JP, RP ?? PP.length);
          return this._markAllSubMeshesAsTexturesDirty(), fP
        }
      }
      getSubMaterial(PP) {
        return PP < 0 || PP >= this.xAP.length ? this.YM().defaultMaterial : this.xAP[PP]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.xAP.map((PP => PP ? PP.getActiveTextures() : [])))
      }
      hasTexture(PP) {
        if (super.hasTexture(PP)) return !0;
        for (let JP = 0; JP < this.xAP.length; JP++)
          if (this.xAP[JP]?.hasTexture(PP)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(PP, JP, RP) {
        for (let AP = 0; AP < this.xAP.length; AP++) {
          const fP = this.xAP[AP];
          if (fP) {
            if (fP._storeEffectOnSubMeshes) {
              if (!fP.isReadyForSubMesh(PP, JP, RP)) return !1;
              continue
            }
            if (!fP.isReady(PP)) return !1
          }
        }
        return !0
      }
      clone(PP, JP) {
        const RP = new SP(PP, this.YM());
        for (let AP = 0; AP < this.xAP.length; AP++) {
          let fP;
          const sP = this.xAP[AP];
          fP = JP && sP ? sP.clone(PP + "-" + sP.name) : this.xAP[AP], RP.xAP.push(fP)
        }
        return RP
      }
      serialize() {
        const PP = {};
        PP.name = this.name, PP.id = this.id, PP.uniqueId = this.uniqueId, fP.b && (PP.tags = fP.b.GetTags(this)), PP.materialsUniqueIds = [], PP.materials = [];
        for (let JP = 0; JP < this.xAP.length; JP++) {
          const RP = this.xAP[JP];
          RP ? (PP.materialsUniqueIds.push(RP.uniqueId), PP.materials.push(RP.id)) : (PP.materialsUniqueIds.push(null), PP.materials.push(null))
        }
        return PP
      }
      dispose(PP, JP, RP) {
        const AP = this.YM();
        if (!AP) return;
        if (RP)
          for (let sP = 0; sP < this.xAP.length; sP++) {
            const RP = this.xAP[sP];
            RP && RP.dispose(PP, JP)
          }
        const fP = AP.multiMaterials.indexOf(this);
        fP >= 0 && AP.multiMaterials.splice(fP, 1), super.dispose(PP, JP)
      }
    }
    let GP = !1;

    function lP(PP, JP) {
      const RP = new SP(PP.name, JP);
      if (RP.id = PP.id, RP._loadedUniqueId = PP.uniqueId, fP.b && fP.b.AddTagsTo(RP, PP.tags), PP.materialsUniqueIds) RP._waitingSubMaterialsUniqueIds = PP.materialsUniqueIds;
      else
        for (const AP of PP.materials) RP.xAP.push(JP.getLastMaterialById(AP));
      return RP
    }

    function wP() {
      GP || (GP = !0, SP.ParseMultiMaterial = lP, (0, sP.f)("BABYLON.MultiMaterial", SP))
    }
  },
  44771: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP, fP, sP = RP(40968);
    ! function(PP) {
      PP[PP.LOCAL = 0] = "LOCAL", PP[PP.WORLD = 1] = "WORLD", PP[PP.BONE = 2] = "BONE"
    }(AP || (AP = {}));
    class SP {}
    SP.X = new sP.s(1, 0, 0), SP.Y = new sP.s(0, 1, 0), SP.Z = new sP.s(0, 0, 1),
      function(PP) {
        PP[PP.X = 0] = "X", PP[PP.Y = 1] = "Y", PP[PP.Z = 2] = "Z"
      }(fP || (fP = {}))
  },
  44538: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      f: () => wP
    });
    var AP = RP(40968);
    const fP = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      sP = [() => 1, PP => PP.y, PP => PP.z, PP => PP.x, PP => PP.x * PP.y, PP => PP.y * PP.z, PP => 3 * PP.z * PP.z - 1, PP => PP.x * PP.z, PP => PP.x * PP.x - PP.y * PP.y],
      SP = (PP, JP) => fP[PP] * sP[PP](JP),
      GP = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class lP {
      constructor() {
        this.preScaled = !1, this.l00 = AP.s.Zero(), this.l1_1 = AP.s.Zero(), this.l10 = AP.s.Zero(), this.l11 = AP.s.Zero(), this.l2_2 = AP.s.Zero(), this.l2_1 = AP.s.Zero(), this.l20 = AP.s.Zero(), this.l21 = AP.s.Zero(), this.l22 = AP.s.Zero()
      }
      addLight(PP, JP, RP) {
        AP.m.Cy[0].set(JP.r, JP.g, JP.b);
        const fP = AP.m.Cy[0],
          sP = AP.m.Cy[1];
        fP.scaleToRef(RP, sP), sP.scaleToRef(SP(0, PP), AP.m.Cy[2]), this.l00.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(1, PP), AP.m.Cy[2]), this.l1_1.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(2, PP), AP.m.Cy[2]), this.l10.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(3, PP), AP.m.Cy[2]), this.l11.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(4, PP), AP.m.Cy[2]), this.l2_2.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(5, PP), AP.m.Cy[2]), this.l2_1.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(6, PP), AP.m.Cy[2]), this.l20.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(7, PP), AP.m.Cy[2]), this.l21.addInPlace(AP.m.Cy[2]), sP.scaleToRef(SP(8, PP), AP.m.Cy[2]), this.l22.addInPlace(AP.m.Cy[2])
      }
      scaleInPlace(PP) {
        this.l00.scaleInPlace(PP), this.l1_1.scaleInPlace(PP), this.l10.scaleInPlace(PP), this.l11.scaleInPlace(PP), this.l2_2.scaleInPlace(PP), this.l2_1.scaleInPlace(PP), this.l20.scaleInPlace(PP), this.l21.scaleInPlace(PP), this.l22.scaleInPlace(PP)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(GP[0]), this.l1_1.scaleInPlace(GP[1]), this.l10.scaleInPlace(GP[2]), this.l11.scaleInPlace(GP[3]), this.l2_2.scaleInPlace(GP[4]), this.l2_1.scaleInPlace(GP[5]), this.l20.scaleInPlace(GP[6]), this.l21.scaleInPlace(GP[7]), this.l22.scaleInPlace(GP[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(fP[0]), this.l1_1.scaleInPlace(fP[1]), this.l10.scaleInPlace(fP[2]), this.l11.scaleInPlace(fP[3]), this.l2_2.scaleInPlace(fP[4]), this.l2_1.scaleInPlace(fP[5]), this.l20.scaleInPlace(fP[6]), this.l21.scaleInPlace(fP[7]), this.l22.scaleInPlace(fP[8])
      }
      updateFromArray(PP) {
        return AP.s.FromArrayToRef(PP[0], 0, this.l00), AP.s.FromArrayToRef(PP[1], 0, this.l1_1), AP.s.FromArrayToRef(PP[2], 0, this.l10), AP.s.FromArrayToRef(PP[3], 0, this.l11), AP.s.FromArrayToRef(PP[4], 0, this.l2_2), AP.s.FromArrayToRef(PP[5], 0, this.l2_1), AP.s.FromArrayToRef(PP[6], 0, this.l20), AP.s.FromArrayToRef(PP[7], 0, this.l21), AP.s.FromArrayToRef(PP[8], 0, this.l22), this
      }
      updateFromFloatsArray(PP) {
        return AP.s.FromFloatsToRef(PP[0], PP[1], PP[2], this.l00), AP.s.FromFloatsToRef(PP[3], PP[4], PP[5], this.l1_1), AP.s.FromFloatsToRef(PP[6], PP[7], PP[8], this.l10), AP.s.FromFloatsToRef(PP[9], PP[10], PP[11], this.l11), AP.s.FromFloatsToRef(PP[12], PP[13], PP[14], this.l2_2), AP.s.FromFloatsToRef(PP[15], PP[16], PP[17], this.l2_1), AP.s.FromFloatsToRef(PP[18], PP[19], PP[20], this.l20), AP.s.FromFloatsToRef(PP[21], PP[22], PP[23], this.l21), AP.s.FromFloatsToRef(PP[24], PP[25], PP[26], this.l22), this
      }
      static FromArray(PP) {
        return (new lP).updateFromArray(PP)
      }
      static FromPolynomial(PP) {
        const JP = new lP;
        return JP.l00 = PP.xx.scale(.376127).add(PP.yy.scale(.376127)).add(PP.zz.scale(.376126)), JP.l1_1 = PP.y.scale(.977204), JP.l10 = PP.z.scale(.977204), JP.l11 = PP.x.scale(.977204), JP.l2_2 = PP.xy.scale(1.16538), JP.l2_1 = PP.yz.scale(1.16538), JP.l20 = PP.zz.scale(1.34567).subtract(PP.xx.scale(.672834)).subtract(PP.yy.scale(.672834)), JP.l21 = PP.zx.scale(1.16538), JP.l22 = PP.xx.scale(1.16538).subtract(PP.yy.scale(1.16538)), JP.l1_1.scaleInPlace(-1), JP.l11.scaleInPlace(-1), JP.l2_1.scaleInPlace(-1), JP.l21.scaleInPlace(-1), JP.scaleInPlace(Math.PI), JP
      }
    }
    class wP {
      constructor() {
        this.x = AP.s.Zero(), this.y = AP.s.Zero(), this.z = AP.s.Zero(), this.xx = AP.s.Zero(), this.yy = AP.s.Zero(), this.zz = AP.s.Zero(), this.xy = AP.s.Zero(), this.yz = AP.s.Zero(), this.zx = AP.s.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = lP.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(PP) {
        AP.m.Cy[0].nAP(PP.r, PP.g, PP.b);
        const JP = AP.m.Cy[0];
        this.xx.addInPlace(JP), this.yy.addInPlace(JP), this.zz.addInPlace(JP)
      }
      scaleInPlace(PP) {
        this.x.scaleInPlace(PP), this.y.scaleInPlace(PP), this.z.scaleInPlace(PP), this.xx.scaleInPlace(PP), this.yy.scaleInPlace(PP), this.zz.scaleInPlace(PP), this.yz.scaleInPlace(PP), this.zx.scaleInPlace(PP), this.xy.scaleInPlace(PP)
      }
      updateFromHarmonics(PP) {
        return this._harmonics = PP, this.x.Wk(PP.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Wk(PP.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Wk(PP.l10), this.z.scaleInPlace(1.02333), this.xx.Wk(PP.l00), AP.m.Cy[0].Wk(PP.l20).scaleInPlace(.247708), AP.m.Cy[1].Wk(PP.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).DIP(AP.m.Cy[0]).addInPlace(AP.m.Cy[1]), this.yy.Wk(PP.l00), this.yy.scaleInPlace(.886277).DIP(AP.m.Cy[0]).DIP(AP.m.Cy[1]), this.zz.Wk(PP.l00), AP.m.Cy[0].Wk(PP.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(AP.m.Cy[0]), this.yz.Wk(PP.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.Wk(PP.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.Wk(PP.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(PP) {
        return (new wP).updateFromHarmonics(PP)
      }
      static FromArray(PP) {
        const JP = new wP;
        return AP.s.FromArrayToRef(PP[0], 0, JP.x), AP.s.FromArrayToRef(PP[1], 0, JP.y), AP.s.FromArrayToRef(PP[2], 0, JP.z), AP.s.FromArrayToRef(PP[3], 0, JP.xx), AP.s.FromArrayToRef(PP[4], 0, JP.yy), AP.s.FromArrayToRef(PP[5], 0, JP.zz), AP.s.FromArrayToRef(PP[6], 0, JP.yz), AP.s.FromArrayToRef(PP[7], 0, JP.zx), AP.s.FromArrayToRef(PP[8], 0, JP.xy), JP
      }
    }
  },
  44991: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => rP,
      f: () => oP
    });
    var AP = RP(44547),
      fP = RP(40997),
      sP = RP(40968),
      SP = RP(44680),
      GP = RP(44969),
      lP = RP(44993),
      wP = RP(44677),
      IP = RP(44857),
      gP = RP(44672);
    class jP {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new sP.s(0, 0, 0), this._diffPositionForCollisions = new sP.s(0, 0, 0), this._collisionResponse = !0
      }
    }
    var vP, yP, zP, pP = RP(44430),
      xP = RP(44618),
      LP = RP(44867),
      HP = RP(41088),
      ZP = RP(40976),
      nP = RP(44771),
      DP = RP(42702),
      TP = RP(44553),
      hP = RP(44448),
      aP = RP(41014);

    function YP(PP, JP) {
      return PP - Math.floor(PP / JP) * JP
    }

    function iP(PP, JP, RP) {
      PP instanceof Float32Array ? sP.d.FromArrayToRef(PP, JP, RP) : RP.nAP((0, xP.b)(PP[JP]), (0, xP.b)(PP[JP + 1]), (0, xP.b)(PP[JP + 2]), (0, xP.b)(PP[JP + 3]), (0, xP.b)(PP[JP + 4]), (0, xP.b)(PP[JP + 5]), (0, xP.b)(PP[JP + 6]), (0, xP.b)(PP[JP + 7]), (0, xP.b)(PP[JP + 8]), (0, xP.b)(PP[JP + 9]), (0, xP.b)(PP[JP + 10]), (0, xP.b)(PP[JP + 11]), (0, xP.b)(PP[JP + 12]), (0, xP.b)(PP[JP + 13]), (0, xP.b)(PP[JP + 14]), (0, xP.b)(PP[JP + 15]))
    }

    function WP(PP, JP, RP, AP, fP, GP, lP, wP, IP) {
      const gP = RP.texture,
        jP = gP?.getInternalTexture(),
        vP = jP?._bufferView;
      if (!(vP instanceof Float32Array) && !(vP instanceof Uint16Array)) return DP.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const yP = gP.getSize(),
        zP = function(PP, JP) {
          const RP = PP.y - PP.x + 1,
            AP = JP * PP.w / RP,
            fP = AP < 1 ? 0 : 1,
            sP = RP - fP;
          let SP = YP(AP - Math.floor(AP), 1) * sP;
          return SP = YP(SP + PP.z, sP), Math.floor(SP) + PP.x + fP
        }(AP, RP.time);
      if (!isFinite(zP) || zP < 0 || zP >= yP.height) return DP.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const pP = sP.m.Cy[0],
        xP = sP.m.Matrix[0],
        LP = sP.m.Matrix[1],
        HP = zP * yP.width * 4,
        ZP = JP === SP.k.NormalKind ? sP.s.TransformNormalFromFloatsToRef : sP.s.TransformCoordinatesFromFloatsToRef;
      for (let sP = 0, SP = 0; sP < PP.length; sP += 3, SP += 4) {
        let JP, RP;
        for (xP.reset(), JP = 0; JP < 4 && JP < IP; JP++) RP = GP[SP + JP], RP > 0 && (iP(vP, HP + 16 * Math.floor(fP[SP + JP]), LP), LP.scaleAndAddToRef(RP, xP));
        if (lP && wP)
          for (JP = 0; JP < 4 && JP + 4 < IP; JP++) RP = wP[SP + JP], RP > 0 && (iP(vP, HP + 16 * Math.floor(lP[SP + JP]), LP), LP.scaleAndAddToRef(RP, xP));
        ZP(PP[sP], PP[sP + 1], PP[sP + 2], xP, pP), pP.toArray(PP, sP)
      }
      return !0
    }
    class mP {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = sP.s.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class OP {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new mP, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new jP, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let rP = (() => {
        var PP;
        let JP, jP = lP.g,
          vP = [];
        return PP = class extends jP {
          static get BILLBOARDMODE_NONE() {
            return lP.g.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return lP.g.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return lP.g.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return lP.g.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return lP.g.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return lP.g.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(PP) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = PP
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(PP) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = PP
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(PP) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = PP
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(PP) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = PP
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(PP) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = PP
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(PP) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== PP && (this._internalAbstractMeshDataInfo._morphTargetManager = PP, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(PP) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== PP && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = PP, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(PP) {
            return !!super._updateNonUniformScalingState(PP) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(PP) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = PP
          }
          set Nj(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(PP)
          }
          set onCollisionPositionChange(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(PP)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(PP) {
            if (this._internalAbstractMeshDataInfo._visibility === PP) return;
            const JP = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = PP, (1 === JP && 1 !== PP || 1 !== JP && 1 === PP) && this._markSubMeshesAsDirty((PP => {
              PP.markAsMiscDirty(), PP.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(PP) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = PP
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(PP) {
            this._internalAbstractMeshDataInfo._renderingGroupId = PP
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(PP) {
            if (!Number.isInteger(PP) || PP < 0 || PP > 255 || 0 !== PP && 0 === (63 & PP)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = PP
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(PP) {
            this._setMaterial(PP)
          }
          _setMaterial(PP) {
            this._internalAbstractMeshDataInfo._material !== PP && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = PP, PP && PP.meshMap && (PP.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.wW && (this.resetDrawCache(void 0, null == PP), this._unBindEffect()))
          }
          getMaterialForRenderPass(PP) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[PP]
          }
          setMaterialForRenderPass(PP, JP) {
            this.resetDrawCache(PP), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const RP = this._internalAbstractMeshDataInfo._materialForRenderPass[PP];
            RP?.meshMap?.[this.uniqueId] && (RP.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[PP] = JP, JP && JP.meshMap && (JP.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(PP) {
            this._internalAbstractMeshDataInfo._receiveShadows !== PP && (this._internalAbstractMeshDataInfo._receiveShadows = PP, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(PP) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== PP && (this._internalAbstractMeshDataInfo._hasVertexAlpha = PP, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(PP) {
            this._internalAbstractMeshDataInfo._useVertexColors !== PP && (this._internalAbstractMeshDataInfo._useVertexColors = PP, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(PP) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== PP && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = PP, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(PP) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== PP && (this._internalAbstractMeshDataInfo._numBoneInfluencers = PP, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(PP) {
            this._internalAbstractMeshDataInfo._applyFog !== PP && (this._internalAbstractMeshDataInfo._applyFog = PP, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(PP) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = PP
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(PP) {
            PP !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = PP, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(PP) ? -1 : PP
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = PP
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(PP) ? -1 : PP
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = PP
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(PP) {
            const JP = this._internalAbstractMeshDataInfo._skeleton;
            JP && JP.needInitialSkinMatrix && JP._unregisterMeshWithPoseMatrix(this), PP && PP.needInitialSkinMatrix && PP._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = PP, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(JP) {
            var RP;
            let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(JP, AP, !1), RP = this, this._internalAbstractMeshDataInfo = new OP, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = PP.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new fP.b, this.onCollisionPositionChangeObservable = new fP.b, this.onMaterialChangedObservable = new fP.b, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.sp = PP.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = HP.c.Red(), this.outlineWidth = .02, this.overlayColor = HP.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.Qy = !1, this.Uy = !1, this.actionManager = null, this.ellipsoid = new sP.s(.5, 1, .5), this.ellipsoidOffset = new sP.s(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new HP.g(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                KU: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new fP.b, this._onCollisionPositionChange = function(PP, JP) {
                let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                JP.subtractToRef(RP._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, RP._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), RP._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > hP.d.CollisionsEpsilon && RP.position.addInPlace(RP._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), AP && RP.onCollideObservable.notifyObservers(AP), RP.onCollisionPositionChangeObservable.notifyObservers(RP.position)
              }, AP = this.YM(), this.layerMask = AP.defaultRenderableLayerMask, AP.JGP(this), this._resyncLightSources(), this._uniformBuffer = new gP.b(this.YM().Ky(), void 0, void 0, JP, !this.YM().Ky().isWebGPU), this._buildUniformLayout(), AP.performancePriority) {
              case 2:
                this.Uy = !0;
              case 1:
                this.Qy = !0, this.sp = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(PP) {
            const JP = this._uniformBuffer;
            JP.fAP("world", PP), JP.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), JP.update()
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
          toString(PP) {
            let JP = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            JP += ", # of submeshes: " + (this.wW ? this.wW.length : 0);
            const RP = this._internalAbstractMeshDataInfo._skeleton;
            return RP && (JP += ", skeleton: " + RP.name), PP && (JP += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], JP += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.KU ? "YES" : "NO")), JP
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== lP.g.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(PP) {
            let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (JP || this.actionManager.isRecursive)) {
              if (!PP) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(PP)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(PP, !1) : null
          }
          _releaseRenderPassId(PP) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.wW) {
              for (const PP of this.wW) PP._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const PP of this.YM().lights) PP.isEnabled() && PP.canAffectMesh(this) && this._lightSources.push(PP);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(PP) {
            const JP = PP.isEnabled() && PP.canAffectMesh(this),
              RP = this._lightSources.indexOf(PP);
            let AP = !1;
            if (-1 === RP) {
              if (!JP) return;
              this._lightSources.push(PP)
            } else {
              if (JP) return;
              AP = !0, this._lightSources.splice(RP, 1)
            }
            this._markSubMeshesAsLightDirty(AP)
          }
          _unBindEffect() {
            for (const PP of this.wW) PP.setEffect(null)
          }
          _removeLightSource(PP, JP) {
            const RP = this._lightSources.indexOf(PP); - 1 !== RP && (this._lightSources.splice(RP, 1), this._markSubMeshesAsLightDirty(JP))
          }
          _markSubMeshesAsDirty(PP) {
            if (this.wW)
              for (const JP of this.wW)
                for (let RP = 0; RP < JP._drawWrappers.length; ++RP) {
                  const AP = JP._drawWrappers[RP];
                  AP && AP.defines && AP.defines.markAllAsDirty && PP(AP.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((JP => JP.markAsLightDirty(PP)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((PP => PP.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((PP => PP.markAsMiscDirty()))
          }
          LsP(PP) {
            return this._currentRenderId = Number.MAX_VALUE, super.LsP(PP), this._isDirty = !0, this
          }
          resetDrawCache(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.wW)
              for (const RP of this.wW) RP.resetDrawCache(PP, JP)
          }
          get isBlocked() {
            return !1
          }
          getLOD(PP) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          SGP() {
            return null
          }
          getVerticesData(PP) {
            return null
          }
          setVerticesData(PP, JP, RP, AP) {
            return this
          }
          updateVerticesData(PP, JP, RP, AP) {
            return this
          }
          setIndices(PP, JP) {
            return this
          }
          isVerticesDataPresent(PP) {
            return !1
          }
          yE() {
            return this._masterMesh ? this._masterMesh.yE() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.yE()
          }
          setBoundingInfo(PP) {
            return this._boundingInfo = PP, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(PP, JP, RP) {
            return this._boundingInfo = new IP.c(PP, JP, RP), this._boundingInfo
          }
          normalizeToUnitCube() {
            let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(PP, JP, RP)
          }
          get useBones() {
            return this.skeleton && this.YM().skeletonsEnabled && this.isVerticesDataPresent(SP.k.MatricesIndicesKind) && this.isVerticesDataPresent(SP.k.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(PP) {}
          _activate(PP, JP) {
            return this._renderId = PP, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === lP.g.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get jU() {
            return !1
          }
          get EIP() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(PP, JP, RP) {
            return this.position.addInPlace(this.calcMovePOV(PP, JP, RP)), this
          }
          calcMovePOV(PP, JP, RP) {
            const AP = new sP.d;
            (this.rotationQuaternion ? this.rotationQuaternion : sP.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(AP);
            const fP = sP.s.Zero(),
              SP = this.definedFacingForward ? -1 : 1;
            return sP.s.TransformCoordinatesFromFloatsToRef(PP * SP, JP, RP * SP, AP, fP), fP
          }
          rotatePOV(PP, JP, RP) {
            return this.rotation.addInPlace(this.calcRotatePOV(PP, JP, RP)), this
          }
          calcRotatePOV(PP, JP, RP) {
            const AP = this.definedFacingForward ? 1 : -1;
            return new sP.s(PP * AP, JP, RP * AP)
          }
          _refreshBoundingInfo(PP, JP) {
            if (PP) {
              const RP = (0, LP.g)(PP, 0, this.getTotalVertices(), JP);
              this._boundingInfo ? this._boundingInfo.reConstruct(RP.minimum, RP.maximum) : this._boundingInfo = new IP.c(RP.minimum, RP.maximum)
            }
            if (this.wW)
              for (let RP = 0; RP < this.wW.length; RP++) this.wW[RP].refreshBoundingInfo(PP);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(PP) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(PP.minimum, PP.maximum) : this._boundingInfo = new IP.c(PP.minimum, PP.maximum), this.wW)
              for (let JP = 0; JP < this.wW.length; JP++) this.wW[JP].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(PP, JP, RP, AP, fP, GP, lP) {
            ! function(PP, JP, RP, AP, fP, GP, lP) {
              const wP = sP.m.Cy[0],
                IP = sP.m.Matrix[0],
                gP = sP.m.Matrix[1],
                jP = JP === SP.k.NormalKind ? sP.s.TransformNormalFromFloatsToRef : sP.s.TransformCoordinatesFromFloatsToRef;
              for (let SP = 0, vP = 0; SP < PP.length; SP += 3, vP += 4) {
                let JP, yP;
                for (IP.reset(), JP = 0; JP < 4; JP++) yP = fP[vP + JP], yP > 0 && (sP.d.FromFloat32ArrayToRefScaled(RP, Math.floor(16 * AP[vP + JP]), yP, gP), IP.addToSelf(gP));
                if (GP && lP)
                  for (JP = 0; JP < 4; JP++) yP = lP[vP + JP], yP > 0 && (sP.d.FromFloat32ArrayToRefScaled(RP, Math.floor(16 * GP[vP + JP]), yP, gP), IP.addToSelf(gP));
                jP(PP[SP], PP[SP + 1], PP[SP + 2], IP, wP), wP.toArray(PP, SP)
              }
            }(PP, JP, RP, AP, fP, GP, lP)
          }
          _getData(JP, RP) {
            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SP.k.PositionKind;
            const fP = JP.cache,
              GP = PP => {
                if (fP) {
                  const JP = fP._vertexData || (fP._vertexData = {});
                  return JP[PP] || this.copyVerticesData(PP, JP), JP[PP]
                }
                return this.getVerticesData(PP)
              };
            if (RP || (RP = GP(AP)), !RP) return null;
            fP ? (fP._outputData ? fP._outputData.set(RP) : fP._outputData = new Float32Array(RP), RP = fP._outputData) : (JP.applyMorph && this.morphTargetManager || JP.applySkeleton && this.skeleton || JP.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (RP = RP.slice()), JP.applyMorph && this.morphTargetManager && function(PP, JP, RP) {
              let AP;
              switch (JP) {
                case SP.k.PositionKind:
                  AP = PP => PP.getPositions();
                  break;
                case SP.k.NormalKind:
                  AP = PP => PP.getNormals();
                  break;
                case SP.k.TangentKind:
                  AP = PP => PP.getTangents();
                  break;
                case SP.k.UVKind:
                  AP = PP => PP.getUVs();
                  break;
                case SP.k.UV2Kind:
                  AP = PP => PP.getUV2s();
                  break;
                case SP.k.ColorKind:
                  AP = PP => PP.getColors();
                  break;
                default:
                  return
              }
              for (let fP = 0; fP < PP.length; fP++) {
                let JP = PP[fP];
                for (let sP = 0; sP < RP.numTargets; sP++) {
                  const SP = RP.getTarget(sP),
                    GP = SP.influence;
                  if (0 !== GP) {
                    const RP = AP(SP);
                    RP && (JP += (RP[fP] - PP[fP]) * GP)
                  }
                }
                PP[fP] = JP
              }
            }(RP, AP, this.morphTargetManager);
            const lP = this.bakedVertexAnimationManager;
            let wP = !1;
            if (JP.applyBakedVertexAnimation && lP?.isEnabled) {
              const PP = GP(SP.k.MatricesIndicesKind),
                fP = GP(SP.k.MatricesWeightsKind);
              if (fP && PP) {
                const sP = this.numBoneInfluencers > 4,
                  IP = sP ? GP(SP.k.MatricesIndicesExtraKind) : null,
                  gP = sP ? GP(SP.k.MatricesWeightsExtraKind) : null;
                wP = WP(RP, AP, lP, JP.bakedVertexAnimationSettings ?? lP.animationParameters, PP, fP, IP, gP, this.numBoneInfluencers)
              }
            }
            if (!wP && JP.applySkeleton && this.skeleton) {
              const JP = GP(SP.k.MatricesIndicesKind),
                fP = GP(SP.k.MatricesWeightsKind);
              if (fP && JP) {
                const sP = this.numBoneInfluencers > 4,
                  lP = sP ? GP(SP.k.MatricesIndicesExtraKind) : null,
                  wP = sP ? GP(SP.k.MatricesWeightsExtraKind) : null,
                  IP = this.skeleton.getTransformMatrices(this);
                PP._ApplySkeleton(RP, AP, IP, JP, fP, lP, wP)
              }
            }
            if (!1 !== JP.updatePositionsArray && AP === SP.k.PositionKind) {
              const PP = this._internalAbstractMeshDataInfo._positions || [],
                JP = PP.length;
              if (PP.length = RP.length / 3, JP < PP.length)
                for (let RP = JP; RP < PP.length; RP++) PP[RP] = new sP.s;
              for (let AP = 0, fP = 0; AP < PP.length; AP++, fP += 3) PP[AP].nAP(RP[fP], RP[fP + 1], RP[fP + 2]);
              this._internalAbstractMeshDataInfo._positions = PP
            }
            return RP
          }
          getNormalsData() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: PP,
              applyMorph: JP,
              updatePositionsArray: !1
            }, null, SP.k.NormalKind)
          }
          FPP() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: PP,
              applyMorph: JP,
              updatePositionsArray: !1
            }, RP, SP.k.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new IP.c(sP.s.Zero(), sP.s.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(PP) {
            if (!this.wW) return this;
            const JP = this.wW.length;
            for (let RP = 0; RP < JP; RP++) {
              const AP = this.wW[RP];
              (JP > 1 || !AP.IsGlobal) && AP.updateBoundingInfo(PP)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.Uy || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(PP) {
            return this.yE().isInFrustum(PP, this.cullingStrategy)
          }
          isCompletelyInFrustum(PP) {
            return this.yE().isCompletelyInFrustum(PP)
          }
          CIP(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = arguments.length > 2 ? arguments[2] : void 0;
            const AP = this.yE(),
              fP = PP.yE();
            if (AP.intersects(fP, JP)) return !0;
            if (RP)
              for (const sP of this.getChildMeshes())
                if (sP.CIP(PP, JP, !0)) return !0;
            return !1
          }
          intersectsPoint(PP) {
            return this.yE().intersectsPoint(PP)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(PP) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = PP
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(PP) {
            let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const RP = this.YM().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = RP.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, RP.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, PP, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, JP), this
          }
          _collideForSubMesh(PP, JP, RP) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!PP._lastColliderWorldVertices || !PP._lastColliderTransformMatrix.equals(JP)) {
              PP._lastColliderTransformMatrix = JP.clone(), PP._lastColliderWorldVertices = [], PP._trianglePlanes = [];
              const RP = PP.verticesStart,
                AP = PP.verticesStart + PP.verticesCount;
              for (let fP = RP; fP < AP; fP++) PP._lastColliderWorldVertices.push(sP.s.TransformCoordinates(this._positions[fP], JP))
            }
            return RP._collide(PP._trianglePlanes, PP._lastColliderWorldVertices, this.SGP(), PP.indexStart, PP.indexStart + PP.indexCount, PP.verticesStart, !!PP.ty(), this, this._shouldConvertRHS(), 7 === PP.ty()?.fillMode), this
          }
          _processCollisionsForSubMeshes(PP, JP) {
            const RP = this._scene.getCollidingSubMeshCandidates(this, PP),
              AP = RP.length;
            for (let fP = 0; fP < AP; fP++) {
              const sP = RP.data[fP];
              AP > 1 && !sP._checkCollision(PP) || this._collideForSubMesh(sP, JP, PP)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(PP) {
            if (!this.yE()._checkCollision(PP)) return this;
            const JP = sP.m.Matrix[0],
              RP = sP.m.Matrix[1];
            return sP.d.ScalingToRef(1 / PP._radius.x, 1 / PP._radius.y, 1 / PP._radius.z, JP), this.worldMatrixFromCache.multiplyToRef(JP, RP), this._processCollisionsForSubMeshes(PP, RP), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(PP, JP, RP) {
            let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fP = arguments.length > 4 ? arguments[4] : void 0,
              SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const GP = new wP.d,
              lP = this.getClassName(),
              IP = "InstancedLinesMesh" === lP || "LinesMesh" === lP || "GreasedLineMesh" === lP ? this.intersectionThreshold : 0,
              gP = this.yE();
            if (!this.wW) return GP;
            if (!SP && (!PP.intersectsSphere(gP.iIP, IP) || !PP.intersectsBox(gP.boundingBox, IP))) return GP;
            if (AP) return GP.hit = !SP, GP.pickedMesh = SP ? null : this, GP.distance = SP ? 0 : sP.s.Distance(PP.origin, gP.iIP.center), GP.subMeshId = 0, GP;
            if (!this._generatePointsArray()) return GP;
            let jP = null;
            const vP = this._scene.getIntersectingSubMeshCandidates(this, PP),
              yP = vP.length;
            let zP = !1;
            for (let sP = 0; sP < yP; sP++) {
              const PP = vP.data[sP].ty();
              if (PP && (7 == PP.fillMode || 0 == PP.fillMode || 1 == PP.fillMode || 2 == PP.fillMode || 4 == PP.fillMode)) {
                zP = !0;
                break
              }
            }
            if (!zP) return GP.hit = !0, GP.pickedMesh = this, GP.distance = sP.s.Distance(PP.origin, gP.iIP.center), GP.subMeshId = -1, GP;
            for (let sP = 0; sP < yP; sP++) {
              const AP = vP.data[sP];
              if (yP > 1 && !SP && !AP.canIntersects(PP)) continue;
              const fP = AP.intersects(PP, this._positions, this.SGP(), JP, RP);
              if (fP && (JP || !jP || fP.distance < jP.distance) && (jP = fP, jP.subMeshId = AP._id, jP._internalSubMeshId = sP, JP)) break
            }
            if (jP) {
              const JP = fP ?? this.getWorldMatrix(),
                RP = sP.m.Cy[0],
                AP = sP.m.Cy[1];
              sP.s.TransformCoordinatesToRef(PP.origin, JP, RP), PP.direction.scaleToRef(jP.distance, AP);
              const SP = sP.s.TransformNormal(AP, JP).addInPlace(RP);
              return GP.hit = !0, GP.distance = sP.s.Distance(RP, SP), GP.pickedPoint = SP, GP.pickedMesh = this, GP.bu = jP.bu || 0, GP.bv = jP.bv || 0, GP.subMeshFaceId = jP.faceId, GP.faceId = jP.faceId + vP.data[jP._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), GP.subMeshId = jP.subMeshId, GP
            }
            return GP
          }
          clone(PP, JP, RP) {
            return null
          }
          releaseSubMeshes() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.wW)
              for (; this.wW.length;) this.wW[0].dispose(PP);
            else this.wW = [];
            return this
          }
          dispose(PP) {
            let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const AP = this.YM();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), AP.freeActiveMeshes(), AP.freeRenderingGroups(), AP.renderingManager.maintainStateBetweenFrames && AP.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((PP => PP !== this && PP.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), JP = 0; JP < this._intersectionsInProgress.length; JP++) {
              const PP = this._intersectionsInProgress[JP],
                RP = PP._intersectionsInProgress.indexOf(this);
              PP._intersectionsInProgress.splice(RP, 1)
            }
            this._intersectionsInProgress.length = 0;
            const fP = AP.lights;
            for (const SP of fP) {
              let PP = SP.includedOnlyMeshes.indexOf(this); - 1 !== PP && SP.includedOnlyMeshes.splice(PP, 1), PP = SP.excludedMeshes.indexOf(this), -1 !== PP && SP.excludedMeshes.splice(PP, 1);
              const JP = SP.getShadowGenerators();
              if (JP) {
                const RP = JP.values();
                for (let JP = RP.next(); !0 !== JP.done; JP = RP.next()) {
                  const RP = JP.value.getShadowMap();
                  RP && RP.renderList && (PP = RP.renderList.indexOf(this), -1 !== PP && RP.renderList.splice(PP, 1))
                }
              }
            }
            this.releaseSubMeshes(AP._isDisposing);
            const sP = AP.Ky();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, sP.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), sP.wipeCaches(), AP.GV(this), this._parentContainer) {
              const PP = this._parentContainer.meshes.indexOf(this);
              PP > -1 && this._parentContainer.meshes.splice(PP, 1), this._parentContainer = null
            }
            if (RP && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !PP)
              for (JP = 0; JP < AP.jW.length; JP++) AP.jW[JP].emitter === this && (AP.jW[JP].dispose(), JP--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(PP, RP)
          }
          _initFacetData() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            PP.facetNormals || (PP.facetNormals = []), PP.facetPositions || (PP.facetPositions = []), PP.facetPartitioning || (PP.facetPartitioning = new Array), PP.facetNb = this.SGP().length / 3 | 0, PP.partitioningSubdivisions = PP.partitioningSubdivisions ? PP.partitioningSubdivisions : 10, PP.partitioningBBoxRatio = PP.partitioningBBoxRatio ? PP.partitioningBBoxRatio : 1.01;
            for (let JP = 0; JP < PP.facetNb; JP++) PP.facetNormals[JP] = sP.s.Zero(), PP.facetPositions[JP] = sP.s.Zero();
            return PP.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            PP.facetDataEnabled || this._initFacetData();
            const JP = this.getVerticesData(SP.k.PositionKind),
              RP = this.SGP(),
              AP = this.getVerticesData(SP.k.NormalKind)?.slice(),
              fP = this.yE();
            if (PP.facetDepthSort && !PP.facetDepthSortEnabled) {
              if (PP.facetDepthSortEnabled = !0, RP instanceof Uint16Array) PP.depthSortedIndices = new Uint16Array(RP);
              else if (RP instanceof Uint32Array) PP.depthSortedIndices = new Uint32Array(RP);
              else {
                let JP = !1;
                for (let PP = 0; PP < RP.length; PP++)
                  if (RP[PP] > 65535) {
                    JP = !0;
                    break
                  } PP.depthSortedIndices = JP ? new Uint32Array(RP) : new Uint16Array(RP)
              }
              if (PP.facetDepthSortFunction = function(PP, JP) {
                  return JP.sqDistance - PP.sqDistance
                }, !PP.facetDepthSortFrom) {
                const JP = this.YM().activeCamera;
                PP.facetDepthSortFrom = JP ? JP.position : sP.s.Zero()
              }
              PP.depthSortedFacets = [];
              for (let JP = 0; JP < PP.facetNb; JP++) {
                const RP = {
                  ind: 3 * JP,
                  sqDistance: 0
                };
                PP.depthSortedFacets.push(RP)
              }
              PP.invertedMatrix = sP.d.Identity(), PP.facetDepthSortOrigin = sP.s.Zero()
            }
            PP.bbSize.x = fP.maximum.x - fP.minimum.x > ZP.e ? fP.maximum.x - fP.minimum.x : ZP.e, PP.bbSize.y = fP.maximum.y - fP.minimum.y > ZP.e ? fP.maximum.y - fP.minimum.y : ZP.e, PP.bbSize.z = fP.maximum.z - fP.minimum.z > ZP.e ? fP.maximum.z - fP.minimum.z : ZP.e;
            let lP = PP.bbSize.x > PP.bbSize.y ? PP.bbSize.x : PP.bbSize.y;
            if (lP = lP > PP.bbSize.z ? lP : PP.bbSize.z, PP.subDiv.max = PP.partitioningSubdivisions, PP.subDiv.X = Math.floor(PP.subDiv.max * PP.bbSize.x / lP), PP.subDiv.Y = Math.floor(PP.subDiv.max * PP.bbSize.y / lP), PP.subDiv.Z = Math.floor(PP.subDiv.max * PP.bbSize.z / lP), PP.subDiv.X = PP.subDiv.X < 1 ? 1 : PP.subDiv.X, PP.subDiv.Y = PP.subDiv.Y < 1 ? 1 : PP.subDiv.Y, PP.subDiv.Z = PP.subDiv.Z < 1 ? 1 : PP.subDiv.Z, PP.facetParameters.facetNormals = this.getFacetLocalNormals(), PP.facetParameters.facetPositions = this.getFacetLocalPositions(), PP.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), PP.facetParameters.bInfo = fP, PP.facetParameters.bbSize = PP.bbSize, PP.facetParameters.subDiv = PP.subDiv, PP.facetParameters.ratio = this.partitioningBBoxRatio, PP.facetParameters.depthSort = PP.facetDepthSort, PP.facetDepthSort && PP.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(PP.invertedMatrix), sP.s.TransformCoordinatesToRef(PP.facetDepthSortFrom, PP.invertedMatrix, PP.facetDepthSortOrigin), PP.facetParameters.distanceTo = PP.facetDepthSortOrigin), PP.facetParameters.depthSortedFacets = PP.depthSortedFacets, AP && GP.b.ComputeNormals(JP, RP, AP, PP.facetParameters), PP.facetDepthSort && PP.facetDepthSortEnabled) {
              PP.depthSortedFacets.sort(PP.facetDepthSortFunction);
              const JP = PP.depthSortedIndices.length / 3 | 0;
              for (let AP = 0; AP < JP; AP++) {
                const JP = PP.depthSortedFacets[AP].ind;
                PP.depthSortedIndices[3 * AP] = RP[JP], PP.depthSortedIndices[3 * AP + 1] = RP[JP + 1], PP.depthSortedIndices[3 * AP + 2] = RP[JP + 2]
              }
              this.updateIndices(PP.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            return PP.facetNormals || this.updateFacetData(), PP.facetNormals
          }
          getFacetLocalPositions() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            return PP.facetPositions || this.updateFacetData(), PP.facetPositions
          }
          getFacetLocalPartitioning() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            return PP.facetPartitioning || this.updateFacetData(), PP.facetPartitioning
          }
          getFacetPosition(PP) {
            const JP = sP.s.Zero();
            return this.getFacetPositionToRef(PP, JP), JP
          }
          getFacetPositionToRef(PP, JP) {
            const RP = this.getFacetLocalPositions()[PP],
              AP = this.getWorldMatrix();
            return sP.s.TransformCoordinatesToRef(RP, AP, JP), this
          }
          getFacetNormal(PP) {
            const JP = sP.s.Zero();
            return this.getFacetNormalToRef(PP, JP), JP
          }
          getFacetNormalToRef(PP, JP) {
            const RP = this.getFacetLocalNormals()[PP];
            return sP.s.TransformNormalToRef(RP, this.getWorldMatrix(), JP), this
          }
          getFacetsAtLocalCoordinates(PP, JP, RP) {
            const AP = this.yE(),
              fP = this._internalAbstractMeshDataInfo._facetData,
              sP = Math.floor((PP - AP.minimum.x * fP.partitioningBBoxRatio) * fP.subDiv.X * fP.partitioningBBoxRatio / fP.bbSize.x),
              SP = Math.floor((JP - AP.minimum.y * fP.partitioningBBoxRatio) * fP.subDiv.Y * fP.partitioningBBoxRatio / fP.bbSize.y),
              GP = Math.floor((RP - AP.minimum.z * fP.partitioningBBoxRatio) * fP.subDiv.Z * fP.partitioningBBoxRatio / fP.bbSize.z);
            return sP < 0 || sP > fP.subDiv.max || SP < 0 || SP > fP.subDiv.max || GP < 0 || GP > fP.subDiv.max ? null : fP.facetPartitioning[sP + fP.subDiv.max * SP + fP.subDiv.max * fP.subDiv.max * GP]
          }
          getClosestFacetAtCoordinates(PP, JP, RP, AP) {
            let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const GP = this.getWorldMatrix(),
              lP = sP.m.Matrix[5];
            GP.invertToRef(lP);
            const wP = sP.m.Cy[8];
            sP.s.TransformCoordinatesFromFloatsToRef(PP, JP, RP, lP, wP);
            const IP = this.getClosestFacetAtLocalCoordinates(wP.x, wP.y, wP.z, AP, fP, SP);
            return AP && sP.s.TransformCoordinatesFromFloatsToRef(AP.x, AP.y, AP.z, GP, AP), IP
          }
          getClosestFacetAtLocalCoordinates(PP, JP, RP, AP) {
            let fP, sP, SP, GP, lP, wP, IP, gP, jP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              vP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              yP = null;
            const zP = this.getFacetLocalPositions(),
              pP = this.getFacetLocalNormals(),
              xP = this.getFacetsAtLocalCoordinates(PP, JP, RP);
            if (!xP) return null;
            let LP, HP, ZP, nP, DP = Number.MAX_VALUE;
            for (let TP = 0; TP < xP.length; TP++) HP = xP[TP], ZP = pP[HP], nP = zP[HP], GP = (PP - nP.x) * ZP.x + (JP - nP.y) * ZP.y + (RP - nP.z) * ZP.z, (!jP || jP && vP && GP >= 0 || jP && !vP && GP <= 0) && (GP = ZP.x * nP.x + ZP.y * nP.y + ZP.z * nP.z, lP = -(ZP.x * PP + ZP.y * JP + ZP.z * RP - GP) / (ZP.x * ZP.x + ZP.y * ZP.y + ZP.z * ZP.z), wP = PP + ZP.x * lP, IP = JP + ZP.y * lP, gP = RP + ZP.z * lP, fP = wP - PP, sP = IP - JP, SP = gP - RP, LP = fP * fP + sP * sP + SP * SP, LP < DP && (DP = LP, yP = HP, AP && (AP.x = wP, AP.y = IP, AP.z = gP)));
            return yP
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const PP = this._internalAbstractMeshDataInfo._facetData;
            return PP.facetDataEnabled && (PP.facetDataEnabled = !1, PP.facetPositions = [], PP.facetNormals = [], PP.facetPartitioning = new Array, PP.facetParameters = {}, PP.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(PP, JP) {
            return this
          }
          createNormals(PP) {
            const JP = this.getVerticesData(SP.k.PositionKind),
              RP = this.SGP();
            let AP;
            return AP = this.isVerticesDataPresent(SP.k.NormalKind) ? this.getVerticesData(SP.k.NormalKind) : [], GP.b.ComputeNormals(JP, RP, AP, {
              useRightHandedSystem: this.YM().useRightHandedSystem
            }), this.setVerticesData(SP.k.NormalKind, AP, PP), this
          }
          async optimizeIndicesAsync() {
            const PP = this.SGP();
            if (!PP) return this;
            const {
              OptimizeIndices: JP
            } = await RP.e(713).then((() => RP(58581)));
            return JP(PP), this.setIndices(PP, this.getTotalVertices()), this
          }
          alignWithNormal(PP, JP) {
            JP || (JP = nP.c.Y);
            const RP = sP.m.Cy[0],
              AP = sP.m.Cy[1];
            return sP.s.CrossToRef(JP, PP, AP), sP.s.CrossToRef(PP, AP, RP), this.rotationQuaternion ? sP.g.RotationQuaternionFromAxisToRef(RP, PP, AP, this.rotationQuaternion) : sP.s.RotationFromAxisToRef(RP, PP, AP, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, pP.m)("EdgesRenderer")
          }
          enableEdgesRendering(PP, JP, RP) {
            throw (0, pP.m)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.jW.filter((PP => PP.emitter === this))
          }
        }, (() => {
          const RP = "function" === typeof Symbol && Symbol.metadata ? Object.create(jP[Symbol.metadata] ?? null) : void 0;
          JP = [TP.f.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, AP.j)(PP, null, JP, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: PP => "_ApplySkeleton" in PP,
              get: PP => PP._ApplySkeleton
            },
            metadata: RP
          }, null, vP), RP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RP
          })
        })(), PP.OCCLUSION_TYPE_NONE = ((0, AP.l)(PP, vP), 0), PP.OCCLUSION_TYPE_OPTIMISTIC = 1, PP.OCCLUSION_TYPE_STRICT = 2, PP.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, PP.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, PP.CULLINGSTRATEGY_STANDARD = 0, PP.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, PP.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, PP.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, PP.DefaultIsPickable = !0, PP
      })(),
      XP = !1;

    function oP() {
      XP || (XP = !0, (0, aP.f)("BABYLON.AbstractMesh", rP))
    }(vP = rP.prototype).createOrUpdateSubmeshesOctree ?? (vP.createOrUpdateSubmeshesOctree = (0, pP.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (yP = rP.prototype).getPhysicsImpostor ?? (yP.getPhysicsImpostor = (0, pP.j)("AbstractMesh", "getPhysicsImpostor")), (zP = rP.prototype).setPhysicsLinkWith ?? (zP.setPhysicsLinkWith = (0, pP.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(rP.prototype, "occlusionRetryCount") || Object.defineProperty(rP.prototype, "occlusionRetryCount", (0, pP.h)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(rP.prototype, "occlusionType") || Object.defineProperty(rP.prototype, "occlusionType", (0, pP.h)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(rP.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(rP.prototype, "occlusionQueryAlgorithmType", (0, pP.h)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(rP.prototype, "isOccluded") || Object.defineProperty(rP.prototype, "isOccluded", (0, pP.h)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(rP.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(rP.prototype, "isOcclusionQueryInProgress", (0, pP.h)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(rP.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(rP.prototype, "forceRenderingWhenOccluded", (0, pP.h)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(rP.prototype, "occlusionForRenderPassId") || Object.defineProperty(rP.prototype, "occlusionForRenderPassId", (0, pP.h)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(rP.prototype, "decalMap") || Object.defineProperty(rP.prototype, "decalMap", (0, pP.h)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(rP.prototype, "sE") || Object.defineProperty(rP.prototype, "sE", (0, pP.h)("AbstractMesh", "sE")), Object.getOwnPropertyDescriptor(rP.prototype, "physicsImpostor") || Object.defineProperty(rP.prototype, "physicsImpostor", (0, pP.h)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(rP.prototype, "showBoundingBox") || Object.defineProperty(rP.prototype, "showBoundingBox", (0, pP.h)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(rP.prototype, "edgesRenderer") || Object.defineProperty(rP.prototype, "edgesRenderer", (0, pP.h)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(rP.prototype, "renderOutline") || Object.defineProperty(rP.prototype, "renderOutline", (0, pP.h)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(rP.prototype, "renderOverlay") || Object.defineProperty(rP.prototype, "renderOverlay", (0, pP.h)("AbstractMesh", "renderOverlay"))
  },
  44972: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => xP
    });
    var AP = RP(40968),
      fP = RP(41088),
      sP = RP(44969),
      SP = RP(44680),
      GP = RP(44846),
      lP = RP(44977),
      wP = RP(44857),
      IP = RP(44651),
      gP = RP(42702),
      jP = RP(44578),
      vP = RP(44867),
      yP = RP(40988),
      zP = RP(44984),
      pP = RP(44616);
    class xP {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(PP) {
        this._boundingBias ? this._boundingBias.Wk(PP) : this._boundingBias = PP.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(PP) {
        const JP = new xP(xP.RandomId(), PP.YM());
        return JP.applyToMesh(PP), JP
      }
      get meshes() {
        return this._meshes
      }
      constructor(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new AP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new AP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = JP || yP.b.LastCreatedScene, this._scene && (this.id = PP, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.Ky(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = fP, null !== SP && (this._totalVertices = SP), RP ? this.setAllVerticesData(RP, fP) : null === SP && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), sP && (this.applyToMesh(sP), sP.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      YM() {
        return this._scene
      }
      Ky() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let PP = 0; PP < this._meshes.length; PP++)
          if (!this._meshes[PP].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const PP = new Set;
        for (const JP in this._vertexBuffers) PP.add(this._vertexBuffers[JP].getWrapperBuffer());
        PP.forEach((PP => {
          PP._rebuild()
        }))
      }
      setAllVerticesData(PP, JP) {
        PP.applyToGeometry(this, JP), this._notifyUpdate()
      }
      setVerticesData(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0;
        RP && Array.isArray(JP) && (JP = new Float32Array(JP));
        const fP = new SP.k(this._engine, JP, PP, {
          updatable: RP,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: AP,
          label: "Geometry_" + this.id + "_" + PP
        });
        this.setVerticesBuffer(fP)
      }
      removeVerticesData(PP) {
        this._vertexBuffers[PP] && (this._vertexBuffers[PP].dispose(), delete this._vertexBuffers[PP]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const fP = PP.getKind();
        this._vertexBuffers[fP] && RP && this._vertexBuffers[fP].dispose(), PP._buffer && PP._ownsBuffer && PP._buffer._increaseReferences(), this._vertexBuffers[fP] = PP;
        const sP = this._meshes,
          GP = sP.length;
        if (fP === SP.k.PositionKind) {
          this._totalVertices = JP ?? PP._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : PP.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const RP = this._extend && this._extend.minimum || new AP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            fP = this._extend && this._extend.maximum || new AP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let PP = 0; PP < GP; PP++) {
            const JP = sP[PP];
            JP.buildBoundingInfo(RP, fP), JP._createGlobalSubMesh(JP.isUnIndexed), JP.computeWorldMatrix(!0), JP.synchronizeInstances()
          }
        }
        this._notifyUpdate(fP)
      }
      updateVerticesDataDirectly(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fP = this.getVertexBuffer(PP);
        fP && (fP.updateDirectly(JP, RP, AP), this._notifyUpdate(PP))
      }
      updateVerticesData(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this.getVertexBuffer(PP);
        AP && (AP.update(JP), PP === SP.k.PositionKind && this._updateBoundingInfo(RP, JP), this._notifyUpdate(PP))
      }
      _updateBoundingInfo(PP, JP) {
        if (PP && this._updateExtend(JP), this._resetPointsArrayCache(), PP) {
          const PP = this._meshes;
          for (const JP of PP) {
            JP.hasBoundingInfo ? JP.yE().reConstruct(this._extend.minimum, this._extend.maximum) : JP.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const PP = JP.wW;
            for (const JP of PP) JP.refreshBoundingInfo()
          }
        }
      }
      _bind(PP, JP, RP, AP) {
        if (!PP) return;
        void 0 === JP && (JP = this._indexBuffer);
        const fP = this.getVertexBuffers();
        if (!fP) return;
        if (JP != this._indexBuffer || !this._vertexArrayObjects && !AP) return void this._engine.bindBuffers(fP, JP, PP, RP);
        const sP = AP || this._vertexArrayObjects,
          SP = this._engine;
        sP[PP.key] || (sP[PP.key] = SP.recordVertexArrayObject(fP, JP, PP, RP)), SP.bindVertexArrayObject(sP[PP.key], JP)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(PP, JP, RP) {
        const AP = this.getVertexBuffer(PP);
        return AP ? AP.getFloatData(this._totalVertices, RP || JP && 1 !== this._meshes.length) : null
      }
      copyVerticesData(PP, JP) {
        const RP = this.getVertexBuffer(PP);
        if (!RP) return;
        JP[PP] || (JP[PP] = new Float32Array(this._totalVertices * RP.getSize()));
        const AP = RP.getData();
        AP && (0, pP.i)(AP, RP.getSize(), RP.type, RP.byteOffset, RP.byteStride, RP.normalized, this._totalVertices, JP[PP])
      }
      isVertexBufferUpdatable(PP) {
        const JP = this._vertexBuffers[PP];
        return !!JP && JP.isUpdatable()
      }
      getVertexBuffer(PP) {
        return this.isReady() ? this._vertexBuffers[PP] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(PP) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[PP] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(PP)
      }
      getVerticesDataKinds() {
        const PP = [];
        let JP;
        if (!this._vertexBuffers && this._delayInfo)
          for (JP in this._delayInfo) PP.push(JP);
        else
          for (JP in this._vertexBuffers) PP.push(JP);
        return PP
      }
      updateIndices(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const AP = PP.length !== this._indices.length;
            if (RP || (this._indices = PP.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, PP, JP), AP)
              for (const PP of this._meshes) PP._createGlobalSubMesh(!0)
          } else this.setIndices(PP, null, !0)
      }
      setIndexBuffer(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = PP, this._totalVertices = JP, this._totalIndices = RP, PP.is32Bits = null === AP ? JP > 65535 : AP;
        for (const fP of this._meshes) fP._createGlobalSubMesh(!0), fP.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = PP, this._indexBufferIsUpdatable = RP, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, RP, "Geometry_" + this.id + "_IndexBuffer")), void 0 != JP && (this._totalVertices = JP);
        for (const fP of this._meshes) fP._createGlobalSubMesh(!AP), fP.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      SGP(PP, JP) {
        if (!this.isReady()) return null;
        const RP = this._indices;
        return JP || PP && 1 !== this._meshes.length ? RP.slice() : RP
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        PP && this._vertexArrayObjects && this._vertexArrayObjects[PP.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[PP.key]), delete this._vertexArrayObjects[PP.key])
      }
      releaseForMesh(PP, JP) {
        const RP = this._meshes,
          AP = RP.indexOf(PP); - 1 !== AP && (RP.splice(AP, 1), this._vertexArrayObjects && PP._invalidateInstanceVertexArrayObject(), PP._geometry = null, 0 === RP.length && JP && this.dispose())
      }
      applyToMesh(PP) {
        if (PP._geometry === this) return;
        const JP = PP._geometry;
        JP && JP.releaseForMesh(PP), this._vertexArrayObjects && PP._invalidateInstanceVertexArrayObject();
        const RP = this._meshes;
        PP._geometry = this, PP._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), RP.push(PP), this.isReady() ? this._applyToMesh(PP) : this._boundingInfo && PP.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!PP && (PP = this.getVerticesData(SP.k.PositionKind), !PP)) return;
          this._extend = (0, vP.g)(PP, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(PP) {
        for (const JP in this._vertexBuffers) {
          const RP = this._vertexBuffers[JP];
          RP._buffer.getBuffer() || RP.create(), JP === SP.k.PositionKind && (this._extend || this._updateExtend(), PP.buildBoundingInfo(this._extend.minimum, this._extend.maximum), PP._createGlobalSubMesh(PP.isUnIndexed), PP._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), PP._syncGeometryWithMorphTargetManager(), PP.synchronizeInstances()
      }
      _notifyUpdate(PP) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, PP), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const JP of this._meshes) JP._markSubMeshesAsAttributesDirty()
      }
      load(PP, JP) {
        2 !== this.delayLoadState && (this.isReady() ? JP && JP() : (this.delayLoadState = 2, this._queueLoad(PP, JP)))
      }
      _queueLoad(PP, JP) {
        this.delayLoadingFile && (PP.addPendingData(this), (async () => {
          try {
            const RP = await PP._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void PP.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(RP), this), this.delayLoadState = 1, this._delayInfo = [], PP.removePendingData(this);
            const AP = this._meshes,
              fP = AP.length;
            for (let PP = 0; PP < fP; PP++) this._applyToMesh(AP[PP]);
            JP && JP()
          } catch (RP) {
            PP.removePendingData(this), PP.qm || gP.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${RP}`)
          }
        })())
      }
      toLeftHanded() {
        const PP = this.SGP(!1);
        if (null != PP && PP.length > 0) {
          for (let JP = 0; JP < PP.length; JP += 3) {
            const RP = PP[JP + 0];
            PP[JP + 0] = PP[JP + 2], PP[JP + 2] = RP
          }
          this.setIndices(PP)
        }
        const JP = this.getVerticesData(SP.k.PositionKind, !1);
        if (null != JP && JP.length > 0) {
          for (let PP = 0; PP < JP.length; PP += 3) JP[PP + 2] = -JP[PP + 2];
          this.setVerticesData(SP.k.PositionKind, JP, !1)
        }
        const RP = this.getVerticesData(SP.k.NormalKind, !1);
        if (null != RP && RP.length > 0) {
          for (let PP = 0; PP < RP.length; PP += 3) RP[PP + 2] = -RP[PP + 2];
          this.setVerticesData(SP.k.NormalKind, RP, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const PP = this.getVerticesData(SP.k.PositionKind);
        if (!PP || 0 === PP.length) return !1;
        for (let JP = 3 * this._positionsCache.length, RP = this._positionsCache.length; JP < PP.length; JP += 3, ++RP) this._positionsCache[RP] = AP.s.FromArray(PP, JP);
        for (let JP = 0, RP = 0; JP < PP.length; JP += 3, ++RP) this._positionsCache[RP].set(PP[0 + JP], PP[1 + JP], PP[2 + JP]);
        return this._positionsCache.length = PP.length / 3, this._positions = this._positionsCache, !0
      }
      qm() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const RP in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[RP]);
          this._vertexArrayObjects = {};
          const PP = this._meshes,
            JP = PP.length;
          for (let RP = 0; RP < JP; RP++) PP[RP]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const PP = this._meshes,
          JP = PP.length;
        let RP;
        for (RP = 0; RP < JP; RP++) this.releaseForMesh(PP[RP]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const AP in this._vertexBuffers) this._vertexBuffers[AP].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const PP = this._parentContainer.geometries.indexOf(this);
          PP > -1 && this._parentContainer.geometries.splice(PP, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(PP) {
        const JP = new xP(PP, this._scene),
          RP = this.SGP(void 0, !0);
        RP && JP.setIndices(RP);
        let AP, fP = !1;
        for (AP in this._vertexBuffers) {
          const PP = this.getVertexBuffer(AP),
            RP = PP.getData();
          if (!RP) continue;
          const sP = PP.isUpdatable(),
            GP = PP.getSize(),
            {
              type: lP,
              byteOffset: wP,
              byteStride: IP,
              normalized: gP
            } = PP;
          fP = fP || sP;
          let jP = this._totalVertices;
          if (PP.getIsInstanced()) {
            let PP;
            PP = RP instanceof Array ? 4 * RP.length : RP.byteLength, jP = PP / IP
          }
          const vP = (0, pP.u)(RP, GP, lP, wP, IP, jP, !0),
            yP = new SP.k(this._engine, vP, AP, {
              updatable: sP,
              useBytes: !1,
              stride: GP,
              size: GP,
              offset: 0,
              type: lP,
              normalized: gP,
              takeBufferOwnership: !0,
              instanced: PP.getIsInstanced()
            });
          JP.setVerticesBuffer(yP, jP)
        }
        for (AP in JP._updatable = fP, JP.delayLoadState = this.delayLoadState, JP.delayLoadingFile = this.delayLoadingFile, JP._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) JP._delayInfo = JP._delayInfo || [], JP._delayInfo.push(AP);
        return JP._boundingInfo = new wP.c(this._extend.minimum, this._extend.maximum), JP
      }
      serialize() {
        const PP = {};
        return PP.id = this.id, PP.uniqueId = this.uniqueId, PP.updatable = this._updatable, jP.b && jP.b.HasTags(this) && (PP.tags = jP.b.GetTags(this)), PP
      }
      _toNumberArray(PP) {
        return Array.isArray(PP) ? PP : Array.prototype.slice.call(PP)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const PP in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, PP) && (this._vertexBuffers[PP]._buffer._data = null)
      }
      serializeVerticeData() {
        const PP = this.serialize();
        return this.isVerticesDataPresent(SP.k.PositionKind) && (PP.positions = this._toNumberArray(this.getVerticesData(SP.k.PositionKind)), this.isVertexBufferUpdatable(SP.k.PositionKind) && (PP.positionsUpdatable = !0)), this.isVerticesDataPresent(SP.k.NormalKind) && (PP.normals = this._toNumberArray(this.getVerticesData(SP.k.NormalKind)), this.isVertexBufferUpdatable(SP.k.NormalKind) && (PP.normalsUpdatable = !0)), this.isVerticesDataPresent(SP.k.TangentKind) && (PP.tangents = this._toNumberArray(this.getVerticesData(SP.k.TangentKind)), this.isVertexBufferUpdatable(SP.k.TangentKind) && (PP.tangentsUpdatable = !0)), this.isVerticesDataPresent(SP.k.UVKind) && (PP.uvs = this._toNumberArray(this.getVerticesData(SP.k.UVKind)), this.isVertexBufferUpdatable(SP.k.UVKind) && (PP.uvsUpdatable = !0)), this.isVerticesDataPresent(SP.k.UV2Kind) && (PP.uvs2 = this._toNumberArray(this.getVerticesData(SP.k.UV2Kind)), this.isVertexBufferUpdatable(SP.k.UV2Kind) && (PP.uvs2Updatable = !0)), this.isVerticesDataPresent(SP.k.UV3Kind) && (PP.uvs3 = this._toNumberArray(this.getVerticesData(SP.k.UV3Kind)), this.isVertexBufferUpdatable(SP.k.UV3Kind) && (PP.uvs3Updatable = !0)), this.isVerticesDataPresent(SP.k.UV4Kind) && (PP.uvs4 = this._toNumberArray(this.getVerticesData(SP.k.UV4Kind)), this.isVertexBufferUpdatable(SP.k.UV4Kind) && (PP.uvs4Updatable = !0)), this.isVerticesDataPresent(SP.k.UV5Kind) && (PP.uvs5 = this._toNumberArray(this.getVerticesData(SP.k.UV5Kind)), this.isVertexBufferUpdatable(SP.k.UV5Kind) && (PP.uvs5Updatable = !0)), this.isVerticesDataPresent(SP.k.UV6Kind) && (PP.uvs6 = this._toNumberArray(this.getVerticesData(SP.k.UV6Kind)), this.isVertexBufferUpdatable(SP.k.UV6Kind) && (PP.uvs6Updatable = !0)), this.isVerticesDataPresent(SP.k.ColorKind) && (PP.colors = this._toNumberArray(this.getVerticesData(SP.k.ColorKind)), this.isVertexBufferUpdatable(SP.k.ColorKind) && (PP.colorsUpdatable = !0)), this.isVerticesDataPresent(SP.k.MatricesIndicesKind) && (PP.matricesIndices = this._toNumberArray(this.getVerticesData(SP.k.MatricesIndicesKind)), PP.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(SP.k.MatricesIndicesKind) && (PP.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(SP.k.MatricesWeightsKind) && (PP.matricesWeights = this._toNumberArray(this.getVerticesData(SP.k.MatricesWeightsKind)), this.isVertexBufferUpdatable(SP.k.MatricesWeightsKind) && (PP.matricesWeightsUpdatable = !0)), PP.indices = this._toNumberArray(this.SGP()), PP
      }
      static ExtractFromMesh(PP, JP) {
        const RP = PP._geometry;
        return RP ? RP.copy(JP) : null
      }
      static RandomId() {
        return IP.e.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(PP, JP) {
        for (let RP = 0; RP < JP.geometries.length; RP++)
          if (JP.geometries[RP]._loadedUniqueId === PP) return JP.geometries[RP];
        return null
      }
      static _ImportGeometry(PP, JP) {
        const RP = JP.YM(),
          AP = PP.geometryUniqueId,
          sP = PP.geometryId;
        if (AP || sP) {
          const PP = AP ? this._GetGeometryByLoadedUniqueId(AP, RP) : RP.getGeometryById(sP);
          PP && PP.applyToMesh(JP)
        } else if (PP instanceof ArrayBuffer) {
          const RP = JP._binaryInfo;
          if (RP.positionsAttrDesc && RP.positionsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.positionsAttrDesc.offset, RP.positionsAttrDesc.count);
            JP.setVerticesData(SP.k.PositionKind, AP, !1)
          }
          if (RP.normalsAttrDesc && RP.normalsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.normalsAttrDesc.offset, RP.normalsAttrDesc.count);
            JP.setVerticesData(SP.k.NormalKind, AP, !1)
          }
          if (RP.tangetsAttrDesc && RP.tangetsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.tangetsAttrDesc.offset, RP.tangetsAttrDesc.count);
            JP.setVerticesData(SP.k.TangentKind, AP, !1)
          }
          if (RP.uvsAttrDesc && RP.uvsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvsAttrDesc.offset, RP.uvsAttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UVKind, AP, !1)
          }
          if (RP.uvs2AttrDesc && RP.uvs2AttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvs2AttrDesc.offset, RP.uvs2AttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UV2Kind, AP, !1)
          }
          if (RP.uvs3AttrDesc && RP.uvs3AttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvs3AttrDesc.offset, RP.uvs3AttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UV3Kind, AP, !1)
          }
          if (RP.uvs4AttrDesc && RP.uvs4AttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvs4AttrDesc.offset, RP.uvs4AttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UV4Kind, AP, !1)
          }
          if (RP.uvs5AttrDesc && RP.uvs5AttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvs5AttrDesc.offset, RP.uvs5AttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UV5Kind, AP, !1)
          }
          if (RP.uvs6AttrDesc && RP.uvs6AttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.uvs6AttrDesc.offset, RP.uvs6AttrDesc.count);
            if (zP.d)
              for (let PP = 1; PP < AP.length; PP += 2) AP[PP] = 1 - AP[PP];
            JP.setVerticesData(SP.k.UV6Kind, AP, !1)
          }
          if (RP.colorsAttrDesc && RP.colorsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.colorsAttrDesc.offset, RP.colorsAttrDesc.count);
            JP.setVerticesData(SP.k.ColorKind, AP, !1, RP.colorsAttrDesc.stride)
          }
          if (RP.matricesIndicesAttrDesc && RP.matricesIndicesAttrDesc.count > 0) {
            const AP = new Int32Array(PP, RP.matricesIndicesAttrDesc.offset, RP.matricesIndicesAttrDesc.count),
              fP = [];
            for (let PP = 0; PP < AP.length; PP++) {
              const JP = AP[PP];
              fP.push(255 & JP), fP.push((65280 & JP) >> 8), fP.push((16711680 & JP) >> 16), fP.push(JP >> 24 & 255)
            }
            JP.setVerticesData(SP.k.MatricesIndicesKind, fP, !1)
          }
          if (RP.matricesIndicesExtraAttrDesc && RP.matricesIndicesExtraAttrDesc.count > 0) {
            const AP = new Int32Array(PP, RP.matricesIndicesExtraAttrDesc.offset, RP.matricesIndicesExtraAttrDesc.count),
              fP = [];
            for (let PP = 0; PP < AP.length; PP++) {
              const JP = AP[PP];
              fP.push(255 & JP), fP.push((65280 & JP) >> 8), fP.push((16711680 & JP) >> 16), fP.push(JP >> 24 & 255)
            }
            JP.setVerticesData(SP.k.MatricesIndicesExtraKind, fP, !1)
          }
          if (RP.matricesWeightsAttrDesc && RP.matricesWeightsAttrDesc.count > 0) {
            const AP = new Float32Array(PP, RP.matricesWeightsAttrDesc.offset, RP.matricesWeightsAttrDesc.count);
            JP.setVerticesData(SP.k.MatricesWeightsKind, AP, !1)
          }
          if (RP.indicesAttrDesc && RP.indicesAttrDesc.count > 0) {
            const AP = new Int32Array(PP, RP.indicesAttrDesc.offset, RP.indicesAttrDesc.count);
            JP.setIndices(AP, null)
          }
          if (RP.subMeshesAttrDesc && RP.subMeshesAttrDesc.count > 0) {
            const AP = new Int32Array(PP, RP.subMeshesAttrDesc.offset, 5 * RP.subMeshesAttrDesc.count);
            JP.wW = [];
            for (let PP = 0; PP < RP.subMeshesAttrDesc.count; PP++) {
              const RP = AP[5 * PP + 0],
                fP = AP[5 * PP + 1],
                sP = AP[5 * PP + 2],
                SP = AP[5 * PP + 3],
                lP = AP[5 * PP + 4];
              GP.d.AddToMesh(RP, fP, sP, SP, lP, JP)
            }
          }
        } else if (PP.positions && PP.normals && PP.indices) {
          if (JP.setVerticesData(SP.k.PositionKind, PP.positions, PP.positions._updatable || PP.positionsUpdatable), JP.setVerticesData(SP.k.NormalKind, PP.normals, PP.normals._updatable || PP.normalsUpdatable), PP.tangents && JP.setVerticesData(SP.k.TangentKind, PP.tangents, PP.tangents._updatable || PP.tangentsUpdatable), PP.uvs && JP.setVerticesData(SP.k.UVKind, PP.uvs, PP.uvs._updatable || PP.uvsUpdatable), PP.uvs2 && JP.setVerticesData(SP.k.UV2Kind, PP.uvs2, PP.uvs2._updatable || PP.uvs2Updatable), PP.uvs3 && JP.setVerticesData(SP.k.UV3Kind, PP.uvs3, PP.uvs3._updatable || PP.uvs3Updatable), PP.uvs4 && JP.setVerticesData(SP.k.UV4Kind, PP.uvs4, PP.uvs4._updatable || PP.uvs4Updatable), PP.uvs5 && JP.setVerticesData(SP.k.UV5Kind, PP.uvs5, PP.uvs5._updatable || PP.uvs5Updatable), PP.uvs6 && JP.setVerticesData(SP.k.UV6Kind, PP.uvs6, PP.uvs6._updatable || PP.uvs6Updatable), PP.colors && JP.setVerticesData(SP.k.ColorKind, fP.g.CheckColors4(PP.colors, PP.positions.length / 3), PP.colors._updatable), PP.matricesIndices)
            if (PP.matricesIndices._isExpanded || PP.matricesIndicesExpanded) delete PP.matricesIndices._isExpanded, delete PP.matricesIndicesExpanded, JP.setVerticesData(SP.k.MatricesIndicesKind, PP.matricesIndices, PP.matricesIndices._updatable || PP.matricesIndicesUpdatable);
            else {
              const RP = [];
              for (let JP = 0; JP < PP.matricesIndices.length; JP++) {
                const AP = PP.matricesIndices[JP];
                RP.push(255 & AP), RP.push((65280 & AP) >> 8), RP.push((16711680 & AP) >> 16), RP.push(AP >> 24 & 255)
              }
              JP.setVerticesData(SP.k.MatricesIndicesKind, RP, PP.matricesIndices._updatable || PP.matricesIndicesUpdatable)
            } if (PP.matricesIndicesExtra)
            if (PP.matricesIndicesExtraExpanded || PP.matricesIndicesExtra._isExpanded) delete PP.matricesIndices._isExpanded, delete PP.matricesIndicesExtraExpanded, JP.setVerticesData(SP.k.MatricesIndicesExtraKind, PP.matricesIndicesExtra, PP.matricesIndicesExtra._updatable || PP.matricesIndicesExtraUpdatable);
            else {
              const RP = [];
              for (let JP = 0; JP < PP.matricesIndicesExtra.length; JP++) {
                const AP = PP.matricesIndicesExtra[JP];
                RP.push(255 & AP), RP.push((65280 & AP) >> 8), RP.push((16711680 & AP) >> 16), RP.push(AP >> 24 & 255)
              }
              JP.setVerticesData(SP.k.MatricesIndicesExtraKind, RP, PP.matricesIndicesExtra._updatable || PP.matricesIndicesExtraUpdatable)
            } PP.matricesWeights && (xP._CleanMatricesWeights(PP, JP), JP.setVerticesData(SP.k.MatricesWeightsKind, PP.matricesWeights, PP.matricesWeights._updatable)), PP.matricesWeightsExtra && JP.setVerticesData(SP.k.MatricesWeightsExtraKind, PP.matricesWeightsExtra, PP.matricesWeights._updatable), JP.setIndices(PP.indices, null)
        }
        if (PP.wW) {
          JP.wW = [];
          for (let RP = 0; RP < PP.wW.length; RP++) {
            const AP = PP.wW[RP];
            GP.d.AddToMesh(AP.materialIndex, AP.verticesStart, AP.verticesCount, AP.indexStart, AP.indexCount, JP)
          }
        }
        JP._shouldGenerateFlatShading && (JP.convertToFlatShadedMesh(), JP._shouldGenerateFlatShading = !1), JP.computeWorldMatrix(!0), RP.onMeshImportedObservable.notifyObservers(JP)
      }
      static _CleanMatricesWeights(PP, JP) {
        const RP = .001;
        if (!lP.c.CleanBoneMatrixWeights) return;
        let AP;
        if (!(PP.skeletonId > -1)) return;
        {
          const RP = JP.YM().getLastSkeletonById(PP.skeletonId);
          if (!RP) return;
          AP = RP.bones.length
        }
        const fP = JP.getVerticesData(SP.k.MatricesIndicesKind),
          sP = JP.getVerticesData(SP.k.MatricesIndicesExtraKind),
          GP = PP.matricesWeights,
          wP = PP.matricesWeightsExtra,
          IP = PP.numBoneInfluencer,
          gP = GP.length;
        for (let SP = 0; SP < gP; SP += 4) {
          let PP = 0,
            JP = -1;
          for (let AP = 0; AP < 4; AP++) {
            const fP = GP[SP + AP];
            PP += fP, fP < RP && JP < 0 && (JP = AP)
          }
          if (wP)
            for (let AP = 0; AP < 4; AP++) {
              const fP = wP[SP + AP];
              PP += fP, fP < RP && JP < 0 && (JP = AP + 4)
            }
          if ((JP < 0 || JP > IP - 1) && (JP = IP - 1), PP > RP) {
            const JP = 1 / PP;
            for (let PP = 0; PP < 4; PP++) GP[SP + PP] *= JP;
            if (wP)
              for (let PP = 0; PP < 4; PP++) wP[SP + PP] *= JP
          } else JP >= 4 ? (wP[SP + JP - 4] = 1 - PP, sP[SP + JP - 4] = AP) : (GP[SP + JP] = 1 - PP, fP[SP + JP] = AP)
        }
        JP.setVerticesData(SP.k.MatricesIndicesKind, fP), PP.matricesWeightsExtra && JP.setVerticesData(SP.k.MatricesIndicesExtraKind, sP)
      }
      static Parse(PP, JP, RP) {
        const fP = new xP(PP.id, JP, void 0, PP.updatable);
        return fP._loadedUniqueId = PP.uniqueId, jP.b && jP.b.AddTagsTo(fP, PP.tags), PP.delayLoadingFile ? (fP.delayLoadState = 4, fP.delayLoadingFile = RP + PP.delayLoadingFile, fP._boundingInfo = new wP.c(AP.s.FromArray(PP.boundingBoxMinimum), AP.s.FromArray(PP.boundingBoxMaximum)), fP._delayInfo = [], PP.hasUVs && fP._delayInfo.push(SP.k.UVKind), PP.hasUVs2 && fP._delayInfo.push(SP.k.UV2Kind), PP.hasUVs3 && fP._delayInfo.push(SP.k.UV3Kind), PP.hasUVs4 && fP._delayInfo.push(SP.k.UV4Kind), PP.hasUVs5 && fP._delayInfo.push(SP.k.UV5Kind), PP.hasUVs6 && fP._delayInfo.push(SP.k.UV6Kind), PP.hasColors && fP._delayInfo.push(SP.k.ColorKind), PP.hasMatricesIndices && fP._delayInfo.push(SP.k.MatricesIndicesKind), PP.hasMatricesWeights && fP._delayInfo.push(SP.k.MatricesWeightsKind), fP._delayLoadingFunction = sP.b.ImportVertexData) : sP.b.ImportVertexData(PP, fP), JP.pushGeometry(fP, !0), fP
      }
    }
  },
  45013: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP,
      h: () => yP
    });
    var AP = RP(40968),
      fP = RP(42702),
      sP = RP(44991),
      SP = RP(44955),
      GP = RP(42694),
      lP = RP(44993),
      wP = RP(44680),
      IP = RP(41014);
    class gP extends sP.d {
      constructor(PP, JP) {
        super(PP, JP.YM()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, JP.PAP(this), this._sourceMesh = JP, this._unIndexed = JP._unIndexed, this.position.Wk(JP.position), this.rotation.Wk(JP.rotation), this.rg.Wk(JP.rg), JP.rotationQuaternion && (this.rotationQuaternion = JP.rotationQuaternion.clone()), this.animations = JP.animations.slice();
        for (const RP of JP.getAnimationRanges()) null != RP && this.createAnimationRange(RP.name, RP.from, RP.to);
        if (this.infiniteDistance = JP.infiniteDistance, this.setPivotMatrix(JP.getPivotMatrix()), JP.skeleton || JP.morphTargetManager || !JP.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const PP = JP.yE();
          this.buildBoundingInfo(PP.minimum, PP.maximum)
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
      set receiveShadows(PP) {
        this._sourceMesh?.receiveShadows !== PP && fP.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(PP) {
        this._sourceMesh?.material !== PP && fP.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(PP) {
        this._sourceMesh?.visibility !== PP && fP.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(PP) {
        this._sourceMesh?.skeleton !== PP && fP.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(PP) {
        this._sourceMesh && PP !== this._sourceMesh.renderingGroupId && fP.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(PP) {
        this._sourceMesh && PP !== this._sourceMesh.meshBlendingTag && fP.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get uIP() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(PP) {
        return this._sourceMesh.createInstance(PP)
      }
      isReady() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(PP, !0)
      }
      getVerticesData(PP, JP, RP) {
        return this._sourceMesh.getVerticesData(PP, JP, RP)
      }
      copyVerticesData(PP, JP) {
        this._sourceMesh.copyVerticesData(PP, JP)
      }
      getVertexBuffer(PP, JP) {
        return this._sourceMesh.getVertexBuffer(PP, JP)
      }
      setVerticesData(PP, JP, RP, AP) {
        return this.uIP && this.uIP.setVerticesData(PP, JP, RP, AP), this.uIP
      }
      updateVerticesData(PP, JP, RP, AP) {
        return this.uIP && this.uIP.updateVerticesData(PP, JP, RP, AP), this.uIP
      }
      setIndices(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.uIP && this.uIP.setIndices(PP, JP), this.uIP
      }
      isVerticesDataPresent(PP) {
        return this._sourceMesh.isVerticesDataPresent(PP)
      }
      SGP() {
        return this._sourceMesh.SGP()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let PP, JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.yE().isLocked) return this;
        PP = "object" === typeof JP ? JP : {
          applySkeleton: JP,
          applyMorph: RP
        };
        const AP = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(PP, null, wP.k.PositionKind), AP), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(PP, JP) {
        if (super._activate(PP, JP), this._sourceMesh.wW || fP.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, PP), JP) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== lP.g.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new AP.d);
          const PP = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, AP.m.Cy[7].Wk(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Wk(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Wk(AP.m.Cy[7]), this._currentLOD._masterMesh = PP, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get jU() {
        return !0
      }
      getLOD(PP) {
        if (!PP) return this;
        const JP = this.uIP.getLODLevels();
        if (JP && 0 !== JP.length) {
          const JP = this.yE();
          this._currentLOD = this.uIP.getLOD(PP, JP.iIP)
        } else this._currentLOD = this.uIP;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(PP) {
        return this.uIP._preActivateForIntermediateRendering(PP)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.wW)
          for (let PP = 0; PP < this._sourceMesh.wW.length; PP++) this._sourceMesh.wW[PP].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.yE().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(PP);
        if (GP.b.DeepCopy(this, AP, ["name", "wW", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "uIP", "jU", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "EIP", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "ggP", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), JP && (AP.parent = JP), !RP)
          for (let fP = 0; fP < this.YM().meshes.length; fP++) {
            const PP = this.YM().meshes[fP];
            PP.parent === this && PP.clone(PP.name, AP)
          }
        return AP.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(AP), AP
      }
      dispose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.RAP(this), super.dispose(PP, JP)
      }
      _serializeAsParent(PP) {
        super._serializeAsParent(PP), PP.parentId = this._sourceMesh.uniqueId, PP.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = this.clone("Clone of " + (this.name || this.id), PP || this.parent, !0, JP && JP.newSourcedMesh);
        AP && RP && RP(this, AP);
        for (const fP of this.getChildTransformNodes(!0)) fP.instantiateHierarchy(AP, JP, RP);
        return AP
      }
    }
    let jP = !1;

    function vP(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < JP.length; sP++) {
        const SP = PP[JP[sP]] ?? 0,
          GP = fP + RP[sP];
        SP.toArray ? SP.toArray(AP, GP) : SP.copyToArray ? SP.copyToArray(AP, GP) : AP[GP] = SP
      }
    }

    function yP() {
      jP || (jP = !0, SP.c._instancedMeshFactory = (PP, JP) => {
        const RP = new gP(PP, JP);
        if (JP.sE) {
          RP.sE = {};
          for (const PP in JP.sE) RP.sE[PP] = JP.sE[PP]
        }
        return RP
      }, SP.c.prototype.VV = function(PP, JP) {
        if (!this.sE) {
          this.sE = {};
          for (const PP of this.instances) PP.sE = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.Ky().getCaps().vertexArrayObject ? {} : void 0
        }), this.sE[PP] = null, this._userInstancedBuffersStorage.strides[PP] = JP;
        const RP = this._userInstancedBuffersStorage;
        RP.interleavedKinds = [], RP.interleavedOffsets = [], RP.interleavedRowStride = 0;
        for (const AP in RP.strides) RP.interleavedKinds.push(AP), RP.interleavedOffsets.push(RP.interleavedRowStride), RP.interleavedRowStride += RP.strides[AP];
        RP.interleavedData = new Float32Array(32 * RP.interleavedRowStride);
        for (const AP in RP.interleavedBuffers) RP.interleavedBuffers[AP].buffer.dispose();
        RP.interleavedBuffers = {}, RP.vertexBuffers[PP] = null;
        for (const AP of this.instances) AP.sE[PP] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, SP.c.prototype._processInstancedBuffers = function(PP, JP) {
        const RP = this._userInstancedBuffersStorage,
          AP = RP.interleavedRowStride;
        if (!AP) return;
        const fP = PP ? PP.length : 0,
          sP = (fP + 1) * AP;
        let SP = RP.interleavedData;
        if (SP.length < sP) {
          let PP = SP.length;
          for (; PP < sP;) PP *= 2;
          SP = RP.interleavedData = new Float32Array(PP)
        }
        const GP = RP.interleavedKinds,
          lP = RP.interleavedOffsets;
        let IP = 0;
        JP && (vP(this.sE, GP, lP, SP, IP), IP += AP);
        for (let wP = 0; wP < fP; wP++) vP(PP[wP].sE, GP, lP, SP, IP), IP += AP;
        let gP = "shared",
          jP = RP.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (gP = this._instanceDataStorage.engine.currentRenderPassId, RP.renderPasses || (RP.renderPasses = {}), RP.renderPasses[gP] || (RP.renderPasses[gP] = {}), jP = RP.renderPasses[gP]);
        const yP = RP.interleavedBuffers[gP];
        let zP = !yP || yP.data !== SP;
        for (let wP = 0; !zP && wP < GP.length; wP++) zP = !jP[GP[wP]];
        if (!zP) return void yP.buffer.updateDirectly(SP, 0);
        yP?.buffer.dispose();
        const pP = new wP.c(this.Ky(), SP, !0, AP, !1, !0);
        for (let wP = 0; wP < GP.length; wP++) {
          const PP = GP[wP],
            JP = pP.createVertexBuffer(PP, lP[wP], RP.strides[PP]);
          JP.hashCode += JP.byteOffset * 2 ** 24, jP[PP] = JP
        }
        RP.interleavedBuffers[gP] = {
          buffer: pP,
          data: SP
        }, this._invalidateInstanceVertexArrayObject()
      }, SP.c.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const PP in this._userInstancedBuffersStorage.vertexArrayObjects) this.Ky().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[PP]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, SP.c.prototype._disposeInstanceSpecificData = function() {
        for (const JP in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[JP].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const JP in this.sE) this._userInstancedBuffersStorage.vertexBuffers[JP] && this._userInstancedBuffersStorage.vertexBuffers[JP].dispose();
        const PP = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (PP) {
          for (const JP in PP) PP[JP].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.sE = {}
      }, (0, IP.f)("BABYLON.InstancedMesh", gP))
    }
  },
  44955: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => VP,
      g: () => uP,
      k: () => BP
    });
    var AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP = RP(40997),
      LP = RP(44651),
      HP = RP(44591),
      ZP = RP(42694),
      nP = RP(44578),
      DP = RP(44964),
      TP = RP(44764),
      hP = RP(40968),
      aP = RP(41088),
      YP = RP(44769),
      iP = RP(44680),
      WP = RP(44969),
      mP = RP(44972),
      OP = RP(44991),
      rP = RP(44846),
      XP = RP(44842),
      oP = RP(44926),
      NP = RP(45002),
      cP = RP(44977),
      FP = RP(44574),
      kP = RP(42702),
      qP = RP(41014),
      eP = RP(44430),
      dP = RP(44713);
    class KP {
      constructor(PP, JP) {
        this.distanceOrScreenCoverage = PP, this.mesh = JP
      }
    }
    class BP {}
    class QP {
      constructor() {
        this.batchCache = new MP(this), this.batchCacheReplacementModeInFrozenMode = new MP(this), this.instancesBufferSize = 2048
      }
    }
    class CP {
      constructor() {
        this.renderPasses = {}
      }
    }
    class MP {
      constructor(PP) {
        this.parent = PP, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class UP {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class tP {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const bP = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class VP extends OP.d {
      static _GetDefaultSideOrientation(PP) {
        return PP || VP.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(PP) {
        this._internalMeshDataInfo._useLODScreenCoverage = PP, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(PP) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== PP && (PP && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(iP.k.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(iP.k.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = PP, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new xP.b), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new xP.b), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new xP.b), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new xP.b), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new xP.b), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(PP) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(PP)
      }
      get EIP() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(PP) {
        this._internalMeshDataInfo._forcedInstanceCount = PP
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(PP) {
        this._internalMeshDataInfo._sideOrientation = PP, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === PP || !this._scene.useRightHandedSystem && 0 === PP
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(PP) {
        this.sideOrientation = PP, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(PP) {
        this._internalMeshDataInfo._overrideRenderingFillMode = PP
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(PP) {
        PP && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (PP.sideOrientation = null), this._setMaterial(PP)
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
      set isUnIndexed(PP) {
        this._unIndexed !== PP && (this._unIndexed = PP, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const PP = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return PP ? PP.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const PP = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return PP ? PP.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(PP) {
        this._instanceDataStorage.manualUpdate = PP
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(PP) {
        this._instanceDataStorage.previousManualUpdate = PP
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(PP) {
        this._instanceDataStorage.forceMatrixUpdates = PP
      }
      _copySource(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fP = this.YM();
        if (PP._geometry && PP._geometry.applyToMesh(this), ZP.b.DeepCopy(PP, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "EIP", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "jU", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "ggP", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = PP, fP.useClonedMeshMap && (PP._internalMeshDataInfo.meshMap || (PP._internalMeshDataInfo.meshMap = {}), PP._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = PP._originalBuilderSideOrientation, this._creationDataStorage = PP._creationDataStorage, PP._ranges) {
          const JP = PP._ranges;
          for (const PP in JP) Object.prototype.hasOwnProperty.call(JP, PP) && JP[PP] && this.createAnimationRange(PP, JP[PP].from, JP[PP].to)
        }
        if (PP.metadata && PP.metadata.clone ? this.metadata = PP.metadata.clone() : this.metadata = PP.metadata, this._internalMetadata = PP._internalMetadata, this.meshBlendingTag = PP.meshBlendingTag, nP.b && nP.b.HasTags(PP) && nP.b.AddTagsTo(this, nP.b.GetTags(PP, !0)), this.lD(PP.isEnabled(!1)), this.parent = PP.parent, this.setPivotMatrix(PP.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + PP.id, this.material = PP.material, !JP) {
          const fP = PP.getDescendants(!0);
          for (let PP = 0; PP < fP.length; PP++) {
            const sP = fP[PP];
            sP._isMesh ? (bP.parent = this, bP.doNotCloneChildren = JP, bP.clonePhysicsImpostor = RP, bP.cloneThinInstances = AP, sP.clone(this.name + "." + sP.name, bP)) : sP.clone && sP.clone(this.name + "." + sP.name, this)
          }
        }
        if (PP.morphTargetManager && (this.morphTargetManager = PP.morphTargetManager), (0, eP.d)(fP.getPhysicsEngine)) {
          const JP = fP.getPhysicsEngine();
          if (RP && JP)
            if (1 === JP.getPluginVersion()) {
              const RP = JP.getImpostorForPhysicsObject(PP);
              RP && (this.physicsImpostor = RP.clone(this))
            } else 2 === JP.getPluginVersion() && PP.physicsBody && PP.physicsBody.clone(this)
        }
        for (let sP = 0; sP < fP.jW.length; sP++) {
          const JP = fP.jW[sP];
          JP.emitter === PP && JP.clone(JP.name, this)
        }
        if (this.skeleton = PP.skeleton, AP && (PP._thinInstanceDataStorage.matrixData ? (this.zAP("matrix", new Float32Array(PP._thinInstanceDataStorage.matrixData), 16, !PP._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = PP._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = PP._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = PP._thinInstanceDataStorage.matrixBufferSize, PP._userThinInstanceBuffersStorage)) {
          const JP = PP._userThinInstanceBuffersStorage;
          for (const PP in JP.data) this.zAP(PP, new Float32Array(JP.data[PP]), JP.strides[PP], !JP.vertexBuffers?.[PP]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[PP] = JP.sizes[PP]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(PP) {
        let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sP = arguments.length > 4 ? arguments[4] : void 0,
          SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(PP, RP), this._internalMeshDataInfo = new tP, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new UP, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = VP.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, RP = this.YM(), this._instanceDataStorage = new CP, this._instanceDataStorage.engine = RP.Ky(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new QP), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (PP, JP, RP) => {
          PP && RP && (this._uniformBuffer ? this.transferToEffect(JP) : RP.bindOnlyWorldMatrix(JP))
        };
        let GP = !1;
        if (AP && void 0 === AP._addToSceneRootNodes) {
          const PP = AP;
          JP = PP.parent ?? null, fP = PP.source ?? null, sP = PP.doNotCloneChildren ?? !1, SP = PP.clonePhysicsImpostor ?? !0, GP = PP.cloneThinInstances ?? !1
        } else JP = AP;
        fP && this._copySource(fP, sP, SP, GP), null !== JP && (this.parent = JP), this._instanceDataStorage.hardwareInstancedRendering = this.Ky().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = PP => {
          PP.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new xP.b(this._internalMeshDataInfo._onMeshReadyObserverAdded), fP && fP.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = 0 === this.getTotalVertices() || JP && JP.doNotInstantiate && (!0 === JP.doNotInstantiate || JP.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), PP || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        AP.parent = PP || this.parent, AP.position = this.position.clone(), AP.rg = this.rg.clone(), this.rotationQuaternion ? AP.rotationQuaternion = this.rotationQuaternion.clone() : AP.rotation = this.rotation.clone(), RP && RP(this, AP);
        for (const fP of this.getChildTransformNodes(!0)) "InstancedMesh" === fP.getClassName() && "Mesh" === AP.getClassName() && fP.uIP === this ? fP.instantiateHierarchy(AP, {
          doNotInstantiate: JP && JP.doNotInstantiate || !1,
          newSourcedMesh: AP
        }, RP) : fP.instantiateHierarchy(AP, JP, RP);
        return AP
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(PP) {
        let JP = super.toString(PP);
        if (JP += ", n vertices: " + this.getTotalVertices(), JP += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let RP = 0; RP < this.animations.length; RP++) JP += ", animation[0]: " + this.animations[RP].toString(PP);
        if (PP)
          if (this._geometry) {
            const PP = this.SGP(),
              RP = this.getVerticesData(iP.k.PositionKind);
            RP && PP && (JP += ", flat shading: " + (RP.length / 3 === PP.length ? "YES" : "NO"))
          } else JP += ", flat shading: UNKNOWN";
        return JP
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const PP of this.instances) PP._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const PP = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((JP, RP) => JP.distanceOrScreenCoverage < RP.distanceOrScreenCoverage ? PP : JP.distanceOrScreenCoverage > RP.distanceOrScreenCoverage ? -PP : 0))
      }
      addLODLevel(PP, JP) {
        if (JP && JP._masterMesh) return kP.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const RP = new KP(PP, JP);
        return this._internalMeshDataInfo._LODLevels.push(RP), JP && (JP._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(PP) {
        const JP = this._internalMeshDataInfo;
        for (let RP = 0; RP < JP._LODLevels.length; RP++) {
          const AP = JP._LODLevels[RP];
          if (AP.distanceOrScreenCoverage === PP) return AP.mesh
        }
        return null
      }
      removeLODLevel(PP) {
        const JP = this._internalMeshDataInfo;
        for (let RP = 0; RP < JP._LODLevels.length; RP++) JP._LODLevels[RP].mesh === PP && (JP._LODLevels.splice(RP, 1), PP && (PP._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(PP, JP) {
        const RP = this._internalMeshDataInfo;
        if (!RP._LODLevels || 0 === RP._LODLevels.length) return this;
        const AP = JP || this.yE().iIP,
          fP = PP.mode === TP.e.ORTHOGRAPHIC_CAMERA ? PP.minZ : AP.centerWorld.subtract(PP.globalPosition).length();
        let sP = fP,
          SP = 1;
        if (RP._useLODScreenCoverage) {
          const JP = PP.screenArea;
          let RP = AP.radiusWorld * PP.minZ / fP;
          RP = RP * RP * Math.PI, sP = RP / JP, SP = -1
        }
        if (SP * RP._LODLevels[RP._LODLevels.length - 1].distanceOrScreenCoverage > SP * sP) return this.onLODLevelSelection && this.onLODLevelSelection(sP, this, this), this;
        for (let GP = 0; GP < RP._LODLevels.length; GP++) {
          const PP = RP._LODLevels[GP];
          if (SP * PP.distanceOrScreenCoverage < SP * sP) {
            if (PP.mesh) {
              if (4 === PP.mesh.delayLoadState) return PP.mesh._checkDelayState(), this;
              if (2 === PP.mesh.delayLoadState) return this;
              PP.mesh._preActivate(), PP.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(sP, this, PP.mesh), PP.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(sP, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(PP, JP, RP, AP) {
        if (!this._geometry) return null;
        let fP = AP ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[PP]?.getFloatData(this.instances.length + 1, RP || JP && 1 !== this._geometry.meshes.length);
        return fP || (fP = this._geometry.getVerticesData(PP, JP, RP)), fP
      }
      copyVerticesData(PP, JP) {
        this._geometry && this._geometry.copyVerticesData(PP, JP)
      }
      getVertexBuffer(PP, JP) {
        return this._geometry ? (JP ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[PP]) ?? this._geometry.getVertexBuffer(PP) : null
      }
      isVerticesDataPresent(PP, JP) {
        return this._geometry ? !JP && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[PP] || this._geometry.isVerticesDataPresent(PP) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(PP)
      }
      isVertexBufferUpdatable(PP, JP) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(PP);
        if (!JP) {
          const JP = this._userInstancedBuffersStorage?.vertexBuffers[PP];
          if (JP) return JP.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(PP)
      }
      getVerticesDataKinds(PP) {
        if (!this._geometry) {
          const PP = [];
          if (this._delayInfo)
            for (const JP of this._delayInfo) PP.push(JP);
          return PP
        }
        const JP = this._geometry.getVerticesDataKinds();
        if (!PP && this._userInstancedBuffersStorage)
          for (const RP in this._userInstancedBuffersStorage.vertexBuffers) - 1 === JP.indexOf(RP) && JP.push(RP);
        return JP
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      SGP(PP, JP) {
        return this._geometry ? this._geometry.SGP(PP, JP) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(PP)) return !1;
        if (!this.wW || 0 === this.wW.length) return !0;
        if (!PP) return !0;
        const RP = this.Ky(),
          AP = this.YM(),
          fP = JP || RP.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const sP = this.material || AP.defaultMaterial;
        if (sP)
          if (sP._storeEffectOnSubMeshes)
            for (const GP of this.wW) {
              const PP = GP.ty();
              if (PP)
                if (PP._storeEffectOnSubMeshes) {
                  if (!PP.isReadyForSubMesh(this, GP, fP)) return !1
                } else if (!PP.isReady(this, fP)) return !1
            } else if (!sP.isReady(this, fP)) return !1;
        const SP = RP.currentRenderPassId;
        for (const GP of this.lightSources) {
          const PP = GP.getShadowGenerators();
          if (!PP) continue;
          const JP = PP.values();
          for (let AP = JP.next(); !0 !== AP.done; AP = JP.next()) {
            const PP = AP.value;
            if (PP && (!PP.getShadowMap()?.renderList || PP.getShadowMap()?.renderList && -1 !== PP.getShadowMap()?.renderList?.indexOf(this))) {
              const JP = PP.getShadowMap().renderPassIds ?? [RP.currentRenderPassId];
              for (let AP = 0; AP < JP.length; ++AP) {
                RP.currentRenderPassId = JP[AP];
                for (const JP of this.wW)
                  if (!PP.isReady(JP, fP, JP.ty()?.needAlphaBlendingForMesh(this) ?? !1)) return RP.currentRenderPassId = SP, !1
              }
              RP.currentRenderPassId = SP
            }
          }
        }
        for (const GP of this._internalMeshDataInfo._LODLevels)
          if (GP.mesh && !GP.mesh.isReady(fP)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      Vy() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(PP) {
        this._instanceDataStorage.overridenInstanceCount = PP
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const PP = this._instanceDataStorage.engine.currentRenderPassId;
        let JP = this._instanceDataStorage.renderPasses[PP];
        return JP || (JP = new QP, this._instanceDataStorage.renderPasses[PP] = JP), JP
      }
      _preActivate() {
        const PP = this._internalMeshDataInfo,
          JP = this.YM().getRenderId();
        return PP._preActivateId === JP || (PP._preActivateId = JP, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(PP) {
        const JP = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return JP.visibleInstances && (JP.visibleInstances.intermediateDefaultRenderId = PP), this
      }
      _registerInstanceForRenderId(PP, JP) {
        const RP = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return RP.visibleInstances || (RP.visibleInstances = {
          defaultRenderId: JP,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), RP.visibleInstances[JP] || (void 0 === RP.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete RP.visibleInstances[RP.previousRenderId], RP.previousRenderId = JP, RP.visibleInstances[JP] = new Array), RP.visibleInstances[JP].push(PP), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Uy || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let PP, JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.yE().isLocked) return this;
        PP = "object" === typeof JP ? JP : {
          applySkeleton: JP,
          applyMorph: RP
        };
        const AP = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(PP, null, iP.k.PositionKind), AP), this
      }
      _createGlobalSubMesh(PP) {
        const JP = this.getTotalVertices();
        if (!JP || !this.SGP()) return null;
        if (this.wW && this.wW.length > 0) {
          const RP = this.SGP();
          if (!RP) return null;
          const AP = RP.length;
          let fP = !1;
          if (PP) fP = !0;
          else
            for (const PP of this.wW) {
              if (PP.indexStart + PP.indexCount > AP) {
                fP = !0;
                break
              }
              if (PP.verticesStart + PP.verticesCount > JP) {
                fP = !0;
                break
              }
            }
          if (!fP) return this.wW[0]
        }
        return this.releaseSubMeshes(), new rP.d(0, 0, JP, 0, this.getTotalIndices() || (this.isUnIndexed ? JP : 0), this)
      }
      subdivide(PP) {
        if (PP < 1) return;
        const JP = this.getTotalIndices();
        let RP = JP / PP | 0,
          AP = 0;
        for (; RP % 3 !== 0;) RP++;
        this.releaseSubMeshes();
        for (let fP = 0; fP < PP && !(AP >= JP); fP++) rP.d.CreateFromIndices(0, AP, AP + RP >= JP ? JP - AP : RP, this, void 0, !1), AP += RP;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(PP, JP, RP, AP);
        else {
          const AP = new WP.b;
          AP.set(JP, PP);
          const fP = this.YM();
          new mP.c(mP.c.RandomId(), fP, AP, RP, this)
        }
        return this
      }
      removeVerticesData(PP) {
        this._geometry && this._geometry.removeVerticesData(PP)
      }
      markVerticesDataAsUpdatable(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this.getVertexBuffer(PP);
        RP && RP.isUpdatable() !== JP && this.setVerticesData(PP, this.getVerticesData(PP), JP)
      }
      setVerticesBuffer(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = mP.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(PP, RP, JP), this
      }
      updateVerticesData(PP, JP, RP, AP) {
        return this._geometry ? (AP ? (this.makeGeometryUnique(), this.updateVerticesData(PP, JP, RP, !1)) : this._geometry.updateVerticesData(PP, JP, RP), this) : this
      }
      updateMeshPositions(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this.getVerticesData(iP.k.PositionKind);
        if (!RP) return this;
        if (PP(RP), this.updateVerticesData(iP.k.PositionKind, RP, !1, !1), JP) {
          const PP = this.SGP(),
            JP = this.getVerticesData(iP.k.NormalKind);
          if (!JP) return this;
          WP.b.ComputeNormals(RP, PP, JP), this.updateVerticesData(iP.k.NormalKind, JP, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const PP = this._geometry,
          JP = this._geometry.copy(mP.c.RandomId());
        return PP.releaseForMesh(this, !0), JP.applyToMesh(this), this
      }
      setIndexBuffer(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fP = this._geometry;
        fP || (fP = new mP.c(mP.c.RandomId(), this.YM(), void 0, void 0, this)), fP.setIndexBuffer(PP, JP, RP, AP)
      }
      setIndices(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(PP, JP, RP, AP);
        else {
          const AP = new WP.b;
          AP.indices = PP;
          const fP = this.YM();
          new mP.c(mP.c.RandomId(), fP, AP, RP, this, JP)
        }
        return this
      }
      updateIndices(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(PP, JP, RP), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(PP, JP, RP) {
        let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const fP = this.YM().Ky();
        let sP;
        if (this._unIndexed)
          if (this._getRenderingFillMode(RP) === XP.c.WireFrameFillMode) sP = PP._getLinesIndexBuffer(this.SGP(), fP);
          else sP = null;
        else switch (this._getRenderingFillMode(RP)) {
          case XP.c.PointFillMode:
            sP = null;
            break;
          case XP.c.WireFrameFillMode:
            sP = PP._getLinesIndexBuffer(this.SGP(), fP);
            break;
          default:
          case XP.c.TriangleFillMode:
            sP = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(JP, sP, AP)
      }
      _bindDirect(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(PP), RP && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const PP = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const JP in PP) this._userInstancedBuffersStorage.vertexBuffers[JP] = PP[JP]
          }
          this._geometry._bind(PP, JP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(PP, JP);
        return this
      }
      _draw(PP, JP, RP) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const AP = this.YM().Ky(),
          fP = AP._currentMaterialContext,
          sP = fP && fP.useVertexPulling;
        return this._unIndexed && JP !== XP.c.WireFrameFillMode || JP == XP.c.PointFillMode ? AP.drawArraysType(JP, PP.verticesStart, PP.verticesCount, this.forcedInstanceCount || RP) : JP == XP.c.WireFrameFillMode ? AP.drawElementsType(JP, 0, PP._linesIndexCount, this.forcedInstanceCount || RP) : sP ? AP.drawArraysType(JP, PP.indexStart, PP.indexCount, this.forcedInstanceCount || RP) : AP.drawElementsType(JP, PP.indexStart, PP.indexCount, this.forcedInstanceCount || RP), this
      }
      registerBeforeRender(PP) {
        return this.onBeforeRenderObservable.add(PP), this
      }
      unregisterBeforeRender(PP) {
        return this.onBeforeRenderObservable.removeCallback(PP), this
      }
      registerAfterRender(PP) {
        return this.onAfterRenderObservable.add(PP), this
      }
      unregisterAfterRender(PP) {
        return this.onAfterRenderObservable.removeCallback(PP), this
      }
      _getInstancesRenderList(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (JP) return RP.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[PP] = !1, RP.batchCacheReplacementModeInFrozenMode.renderSelf[PP] = !0, RP.batchCacheReplacementModeInFrozenMode;
          if (RP.previousBatch) return RP.previousBatch
        }
        const AP = this.YM(),
          fP = AP._isInIntermediateRendering(),
          sP = fP ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          SP = RP.batchCache;
        if (SP.mustReturn = !1, SP.renderSelf[PP] = JP || !sP && this.isEnabled() && this.isVisible, SP.visibleInstances[PP] = null, RP.visibleInstances && !JP) {
          const JP = RP.visibleInstances,
            sP = AP.getRenderId(),
            GP = fP ? JP.intermediateDefaultRenderId : JP.defaultRenderId;
          SP.visibleInstances[PP] = JP[sP], !SP.visibleInstances[PP] && GP && (SP.visibleInstances[PP] = JP[GP])
        }
        return SP.hardwareInstancedRendering[PP] = !JP && this._instanceDataStorage.hardwareInstancedRendering && null !== SP.visibleInstances[PP] && void 0 !== SP.visibleInstances[PP], RP.previousBatch = SP, SP
      }
      _updateInstancedBuffers(PP, JP, RP, AP, fP, sP) {
        const SP = JP.visibleInstances[PP._id],
          GP = SP ? SP.length : 0,
          lP = JP.parent,
          wP = this._instanceDataStorage;
        let IP = lP.instancesBuffer,
          gP = lP.instancesPreviousBuffer,
          jP = 0,
          vP = 0;
        const yP = JP.renderSelf[PP._id],
          zP = this._scene.floatingOriginOffset,
          pP = !IP || RP !== lP.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !lP.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || wP.isFrozen && !pP) vP = (yP ? 1 : 0) + GP;
        else {
          const JP = this.getWorldMatrix();
          if (yP) {
            this._scene.needsPreviousWorldMatrices && (wP.masterMeshPreviousWorldMatrix ? (wP.masterMeshPreviousWorldMatrix.copyToArray(lP.instancesPreviousData, jP), wP.masterMeshPreviousWorldMatrix.Wk(JP)) : (wP.masterMeshPreviousWorldMatrix = JP.clone(), wP.masterMeshPreviousWorldMatrix.copyToArray(lP.instancesPreviousData, jP))), JP.copyToArray(lP.instancesData, jP);
            const PP = JP.sGP();
            lP.instancesData[jP + 12] = PP[12] - zP.x, lP.instancesData[jP + 13] = PP[13] - zP.y, lP.instancesData[jP + 14] = PP[14] - zP.z, jP += 16, vP++
          }
          if (SP) {
            if (VP.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && PP.ty()?.needAlphaBlendingForMesh(PP.getRenderingMesh())) {
              const PP = this._scene.activeCamera.globalPosition;
              for (let JP = 0; JP < SP.length; JP++) {
                const RP = SP[JP];
                RP._distanceToCamera = hP.s.Distance(RP.yE().iIP.centerWorld, PP)
              }
              SP.sort(((PP, JP) => PP._distanceToCamera > JP._distanceToCamera ? -1 : PP._distanceToCamera < JP._distanceToCamera ? 1 : 0))
            }
            for (let PP = 0; PP < SP.length; PP++) {
              const JP = SP[PP],
                RP = JP.getWorldMatrix();
              RP.copyToArray(lP.instancesData, jP), this._scene.needsPreviousWorldMatrices && (JP._previousWorldMatrix ? (JP._previousWorldMatrix.copyToArray(lP.instancesPreviousData, jP), JP._previousWorldMatrix.Wk(RP)) : (JP._previousWorldMatrix = RP.clone(), JP._previousWorldMatrix.copyToArray(lP.instancesPreviousData, jP)));
              const AP = RP.sGP();
              lP.instancesData[jP + 12] = AP[12] - zP.x, lP.instancesData[jP + 13] = AP[13] - zP.y, lP.instancesData[jP + 14] = AP[14] - zP.z, jP += 16, vP++
            }
          }
        }
        if (pP) {
          let PP;
          if (IP && IP.dispose(), gP && gP.dispose(), IP = new iP.c(AP, lP.instancesData, !0, 16, !1, !0), lP.instancesBuffer = IP, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.Ky().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) PP = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const JP = this._instanceDataStorage.engine.currentRenderPassId;
            PP = this._userInstancedBuffersStorage.renderPasses[JP], PP || (this._userInstancedBuffersStorage.renderPasses[JP] = PP = {})
          }
          PP.world0 = IP.createVertexBuffer("world0", 0, 4), PP.world1 = IP.createVertexBuffer("world1", 4, 4), PP.world2 = IP.createVertexBuffer("world2", 8, 4), PP.world3 = IP.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (gP = new iP.c(AP, lP.instancesPreviousData, !0, 16, !1, !0), lP.instancesPreviousBuffer = gP, PP.previousWorld0 = gP.createVertexBuffer("previousWorld0", 0, 4), PP.previousWorld1 = gP.createVertexBuffer("previousWorld1", 4, 4), PP.previousWorld2 = gP.createVertexBuffer("previousWorld2", 8, 4), PP.previousWorld3 = gP.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (IP.updateDirectly(lP.instancesData, 0, vP), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || gP.updateDirectly(lP.instancesPreviousData, 0, vP));
        this._processInstancedBuffers(SP, yP), sP && void 0 !== fP && (this.YM()._activeIndices.addCount(PP.indexCount * vP, !1), AP._currentDrawContext && (AP._currentDrawContext.useInstancing = !0), this._bind(PP, sP, fP), this._draw(PP, fP, vP)), !this._scene.needsPreviousWorldMatrices || pP || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || gP.updateDirectly(lP.instancesData, 0, vP)
      }
      _renderWithInstances(PP, JP, RP, AP, fP) {
        const sP = RP.visibleInstances[PP._id],
          SP = sP ? sP.length : 0,
          GP = RP.parent,
          lP = GP.instancesBufferSize,
          wP = 16 * (SP + 1) * 4;
        for (; GP.instancesBufferSize < wP;) GP.instancesBufferSize *= 2;
        return GP.instancesData && lP == GP.instancesBufferSize || (GP.instancesData = new Float32Array(GP.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !GP.instancesPreviousData || lP != GP.instancesBufferSize) && (GP.instancesPreviousData = new Float32Array(GP.instancesBufferSize / 4)), this._updateInstancedBuffers(PP, RP, lP, fP, JP, AP), fP.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(PP, JP, RP, AP) {
        const fP = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.YM()._activeIndices.addCount(PP.indexCount * fP, !1), AP._currentDrawContext && (AP._currentDrawContext.useInstancing = !0), this._bind(PP, RP, JP), this._draw(PP, JP, fP), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, fP) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), AP.unbindInstanceAttributes()
      }
      _processInstancedBuffers(PP, JP) {}
      _processRendering(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = this.YM(),
          wP = lP.Ky();
        if (AP = this._getRenderingFillMode(AP), sP && JP.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(JP, AP, RP, wP), this;
        if (sP) this._renderWithInstances(JP, AP, fP, RP, wP);
        else {
          wP._currentDrawContext && (wP._currentDrawContext.useInstancing = !1);
          let RP = 0;
          fP.renderSelf[JP._id] && (SP && SP(!1, PP.getWorldMatrix(), GP), RP++, this._draw(JP, AP, this._instanceDataStorage.overridenInstanceCount));
          const sP = fP.visibleInstances[JP._id];
          if (sP) {
            const PP = sP.length;
            RP += PP;
            for (let RP = 0; RP < PP; RP++) {
              const PP = sP[RP].getWorldMatrix();
              SP && SP(!0, PP, GP), this._draw(JP, AP)
            }
          }
          lP._activeIndices.addCount(JP.indexCount * RP, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        PP?.instancesBuffer && (JP && PP.instancesBuffer.dispose(), PP.instancesBuffer = null), PP?.instancesPreviousBuffer && (JP && PP.instancesPreviousBuffer.dispose(), PP.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const JP in this._instanceDataStorage.renderPasses) {
          const RP = this._instanceDataStorage.renderPasses[JP];
          this._disposeInstanceDataStorageRenderPass(RP, PP)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, PP), this._userInstancedBuffersStorage) {
          for (const JP in this._userInstancedBuffersStorage.vertexBuffers) {
            const RP = this._userInstancedBuffersStorage.vertexBuffers[JP];
            RP && (PP && RP.dispose(), this._userInstancedBuffersStorage.vertexBuffers[JP] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(PP)
      }
      _releaseRenderPassId(PP) {
        const JP = this._instanceDataStorage.renderPasses[PP];
        if (JP && (this._disposeInstanceDataStorageRenderPass(JP, !0), delete this._instanceDataStorage.renderPasses[PP]), this._userInstancedBuffersStorage?.renderPasses) {
          const JP = this._userInstancedBuffersStorage.renderPasses[PP];
          if (JP)
            for (const PP in JP) JP[PP]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[PP]
        }
        const RP = this._userInstancedBuffersStorage?.interleavedBuffers;
        RP?.[PP] && (RP[PP].buffer.dispose(), delete RP[PP])
      }
      _freeze() {
        if (this.wW) {
          for (let PP = 0; PP < this.wW.length; PP++) this._getInstancesRenderList(PP);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const PP in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[PP].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const sP = this._scene.Ky(),
          SP = sP.currentRenderPassId;
        if (void 0 !== PP && (sP.currentRenderPassId = PP), AP)(!fP || fP && AP.isInFrustum(this._scene._frustumPlanes)) && this.render(AP, !!JP, RP);
        else
          for (let GP = 0; GP < this.wW.length; GP++) {
            const PP = this.wW[GP];
            (!fP || fP && PP.isInFrustum(this._scene._frustumPlanes)) && this.render(PP, !!JP, RP)
          }
        return void 0 !== PP && (sP.currentRenderPassId = SP), this
      }
      directRender() {
        if (!this.wW) return this;
        for (const PP of this.wW) this.render(PP, !1);
        return this
      }
      render(PP, JP, RP) {
        const AP = this.YM(),
          fP = AP.Ky();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const sP = AP.activeCameras?.length ?? 0,
          SP = sP > 1 && AP.activeCamera === AP.activeCameras[0] || sP <= 1,
          GP = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== fP.currentRenderPassId;
        if (SP && this._checkOcclusionQuery(GP) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const lP = this._getInstancesRenderList(PP._id, !!RP);
        if (lP.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let wP = 0,
          IP = null;
        this.ignoreCameraMaxZ && AP.activeCamera && !AP._isInIntermediateRendering() && (wP = AP.activeCamera.maxZ, IP = AP.activeCamera, AP.activeCamera.maxZ = 0, AP.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const gP = PP.getRenderingMesh(),
          jP = lP.hardwareInstancedRendering[PP._id] || gP.hasThinInstances || !!this._userInstancedBuffersStorage && !PP.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          vP = this._instanceDataStorage,
          yP = PP.ty();
        if (!yP) return IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), this;
        if (vP.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === yP) {
          if (yP._storeEffectOnSubMeshes && !PP._drawWrapper?._wasPreviouslyReady || !yP._storeEffectOnSubMeshes && !yP._getDrawWrapper()._wasPreviouslyReady) return IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), this
        } else {
          if (yP._storeEffectOnSubMeshes) {
            if (!yP.isReadyForSubMesh(this, PP, jP)) return IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), this
          } else if (!yP.isReady(this, jP)) return IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = yP
        }
        if (JP) {
          const PP = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === PP.alphaModes.length) fP.setAlphaMode(PP.alphaMode);
          else
            for (let JP = 0; JP < PP.alphaModes.length; JP++) {
              const RP = PP.alphaModes[JP];
              fP.setAlphaMode(void 0 !== RP ? RP : 2, !1, JP)
            }
        }
        let zP;
        zP = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? PP._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const pP = zP?.effect ?? null;
        for (let TP = 0, hP = AP._beforeRenderingMeshStage; TP < hP.length; TP++) {
          hP[TP].action(this, PP, lP, pP)
        }
        if (!zP || !pP) return IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), this;
        const xP = RP || this;
        let LP;
        if (!vP.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const PP = xP._getWorldMatrixDeterminant();
          LP = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), PP < 0 && (LP = LP === XP.c.ClockWiseSideOrientation ? XP.c.CounterClockWiseSideOrientation : XP.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = LP
        }
        const HP = this._internalMeshDataInfo._effectiveMaterial._preBind(zP, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && fP.setDepthWrite(!0);
        const ZP = this._internalMeshDataInfo._effectiveMaterial,
          nP = ZP.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), jP || this._bind(PP, pP, nP, !1);
        const DP = xP.getWorldMatrix();
        ZP._storeEffectOnSubMeshes ? ZP.bindForSubMesh(DP, this, PP) : ZP.bind(DP, this);
        try {
          oP.d._BindAttachmentsForEffect(fP, pP) && (!ZP.backFaceCulling && ZP.separateCullingPass && (fP.setState(!0, ZP.zOffset, !1, !HP, ZP.cullBackFaces, ZP.stencil, ZP.zOffsetUnits), this._processRendering(this, PP, pP, nP, lP, jP, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), fP.setState(!0, ZP.zOffset, !1, HP, ZP.cullBackFaces, ZP.stencil, ZP.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(PP)), this._processRendering(this, PP, pP, nP, lP, jP, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          oP.d._RestoreAttachments(fP)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let TP = 0, hP = AP._afterRenderingMeshStage; TP < hP.length; TP++) {
          hP[TP].action(this, PP, lP, pP)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), IP && (IP.maxZ = wP, AP.updateTransformMatrix(!0)), 2 !== AP.performancePriority || vP.isFrozen || this._freeze(), this
      }
      _renderRunFollower(PP, JP) {
        const RP = this._scene,
          AP = RP._engine;
        if (AP.isWebGPU || PP._mesh !== this || 0 !== this.instances.length || this.render !== VP.prototype.render) return !1;
        const fP = PP.ty();
        if (!fP || fP !== RP._cachedMaterial || void 0 === fP._canBindRunFollower) return !1;
        const sP = PP._drawWrapper,
          SP = sP?.effect;
        if (!SP || SP !== RP._cachedEffect || this.visibility !== RP._cachedVisibility || sP._forceRebindOnNextCall) return !1;
        const GP = this.hasThinInstances;
        if (!GP && this._userInstancedBuffersStorage) return !1;
        if (!sP._wasPreviouslyReady || sP._wasPreviouslyUsingInstances !== GP) return !1;
        const lP = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || RP._isInIntermediateRendering() || 0 !== RP._beforeRenderingMeshStage.length || 0 !== RP._afterRenderingMeshStage.length || lP._onBeforeRenderObservable?.hasObservers() || lP._onBeforeBindObservable?.hasObservers() || lP._onAfterRenderObservable?.hasObservers()) return !1;
        const wP = this.occlusionType;
        if (void 0 !== wP && wP !== OP.d.OCCLUSION_TYPE_NONE || !fP._canBindRunFollower(RP, AP, this, PP, SP)) return !1;
        const IP = this._internalAbstractMeshDataInfo,
          gP = IP._isActiveIntermediate;
        gP ? IP._isActiveIntermediate = !1 : IP._isActive = !1;
        const jP = RP.activeCameras?.length ?? 0;
        (jP > 1 && RP.activeCamera === RP.activeCameras[0] || jP <= 1) && this._checkOcclusionQuery(!1);
        const vP = this._getInstancesRenderList(PP._id);
        if (vP.mustReturn) return !0;
        if (!GP && !vP.renderSelf[PP._id]) return gP ? IP._isActiveIntermediate = !0 : IP._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (lP._effectiveMaterial = fP, JP)
          if (1 === fP.alphaModes.length) AP.setAlphaMode(fP.alphaMode);
          else
            for (let zP = 0; zP < fP.alphaModes.length; zP++) {
              const PP = fP.alphaModes[zP];
              AP.setAlphaMode(void 0 !== PP ? PP : 2, !1, zP)
            }
        if (fP.backFaceCulling || null !== fP.sideOrientation || fP._twoSidedLighting) {
          const PP = this._getWorldMatrixDeterminant();
          let JP = fP._getEffectiveOrientation(this);
          PP < 0 && (JP = JP === XP.c.ClockWiseSideOrientation ? XP.c.CounterClockWiseSideOrientation : XP.c.ClockWiseSideOrientation), lP._effectiveSideOrientation = JP
        }
        fP._preBind(sP, lP._effectiveSideOrientation), fP.forceDepthWrite && AP.setDepthWrite(!0);
        const yP = fP.fillMode;
        return GP || this._bind(PP, SP, yP, !1), fP._bindRunFollower(this.getWorldMatrix(), this, PP, SP), this._processRendering(this, PP, SP, yP, vP, GP, this._onBeforeDraw, fP), fP.unbind(), 2 === RP.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(iP.k.MatricesWeightsKind) && (this.isVerticesDataPresent(iP.k.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const PP = this.getVerticesData(iP.k.MatricesWeightsKind),
          JP = PP.length;
        for (let RP = 0; RP < JP; RP += 4) {
          const JP = PP[RP] + PP[RP + 1] + PP[RP + 2] + PP[RP + 3];
          if (0 === JP) PP[RP] = 1;
          else {
            const AP = 1 / JP;
            PP[RP] *= AP, PP[RP + 1] *= AP, PP[RP + 2] *= AP, PP[RP + 3] *= AP
          }
        }
        this.setVerticesData(iP.k.MatricesWeightsKind, PP)
      }
      _normalizeSkinWeightsAndExtra() {
        const PP = this.getVerticesData(iP.k.MatricesWeightsExtraKind),
          JP = this.getVerticesData(iP.k.MatricesWeightsKind),
          RP = JP.length;
        for (let AP = 0; AP < RP; AP += 4) {
          let RP = JP[AP] + JP[AP + 1] + JP[AP + 2] + JP[AP + 3];
          if (RP += PP[AP] + PP[AP + 1] + PP[AP + 2] + PP[AP + 3], 0 === RP) JP[AP] = 1;
          else {
            const fP = 1 / RP;
            JP[AP] *= fP, JP[AP + 1] *= fP, JP[AP + 2] *= fP, JP[AP + 3] *= fP, PP[AP] *= fP, PP[AP + 1] *= fP, PP[AP + 2] *= fP, PP[AP + 3] *= fP
          }
        }
        this.setVerticesData(iP.k.MatricesWeightsKind, JP), this.setVerticesData(iP.k.MatricesWeightsKind, PP)
      }
      validateSkinning() {
        const PP = this.getVerticesData(iP.k.MatricesWeightsExtraKind),
          JP = this.getVerticesData(iP.k.MatricesWeightsKind);
        if (null === JP || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          xg: "not skinned"
        };
        const RP = JP.length;
        let AP = 0,
          fP = 0,
          sP = 0,
          SP = 0;
        const GP = null === PP ? 4 : 8,
          lP = [];
        for (let vP = 0; vP <= GP; vP++) lP[vP] = 0;
        for (let vP = 0; vP < RP; vP += 4) {
          let RP = JP[vP],
            wP = RP,
            IP = 0 === wP ? 0 : 1;
          for (let fP = 1; fP < GP; fP++) {
            const sP = fP < 4 ? JP[vP + fP] : PP[vP + fP - 4];
            sP > RP && AP++, 0 !== sP && IP++, wP += sP, RP = sP
          }
          if (lP[IP]++, IP > sP && (sP = IP), 0 === wP) fP++;
          else {
            const RP = 1 / wP;
            let AP = 0;
            for (let fP = 0; fP < GP; fP++) AP += fP < 4 ? Math.abs(JP[vP + fP] - JP[vP + fP] * RP) : Math.abs(PP[vP + fP - 4] - PP[vP + fP - 4] * RP);
            AP > .001 && SP++
          }
        }
        const wP = this.skeleton.bones.length,
          IP = this.getVerticesData(iP.k.MatricesIndicesKind),
          gP = this.getVerticesData(iP.k.MatricesIndicesExtraKind);
        let jP = 0;
        for (let vP = 0; vP < RP; vP += 4)
          for (let PP = 0; PP < GP; PP++) {
            const JP = PP < 4 ? IP[vP + PP] : gP[vP + PP - 4];
            (JP >= wP || JP < 0) && jP++
          }
        return {
          skinned: !0,
          valid: 0 === fP && 0 === SP && 0 === jP,
          xg: "Number of Weights = " + RP / 4 + "\nMaximum influences = " + sP + "\nMissing Weights = " + fP + "\nNot Sorted = " + AP + "\nNot Normalized = " + SP + "\nWeightCounts = [" + lP + "]\nNumber of bones = " + wP + "\nBad Bone Indices = " + jP
        }
      }
      _checkDelayState() {
        const PP = this.YM();
        return this._geometry ? this._geometry.load(PP) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(PP)), this
      }
      _queueLoad(PP) {
        PP.addPendingData(this);
        const JP = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const RP = await PP._loadDelayedFileAsync(this.delayLoadingFile, JP, !0);
            RP instanceof ArrayBuffer ? this._delayLoadingFunction(RP, this) : this._delayLoadingFunction(JSON.parse(RP), this);
            for (const PP of this.instances) PP.refreshBoundingInfo(), PP._syncSubMeshes();
            this.delayLoadState = 1, PP.removePendingData(this)
          } catch (RP) {
            PP.removePendingData(this), PP.qm || kP.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${RP}`)
          }
        })(), this
      }
      isInFrustum(PP) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(PP) && (this._checkDelayState(), !0))
      }
      setMaterialById(PP) {
        const JP = this.YM().materials;
        let RP;
        for (RP = JP.length - 1; RP > -1; RP--)
          if (JP[RP].id === PP) return this.material = JP[RP], this;
        const AP = this.YM().multiMaterials;
        for (RP = AP.length - 1; RP > -1; RP--)
          if (AP[RP].id === PP) return this.material = AP[RP], this;
        return this
      }
      getAnimatables() {
        const PP = [];
        return this.material && PP.push(this.material), this.skeleton && PP.push(this.skeleton), PP
      }
      bakeTransformIntoVertices(PP) {
        if (!this.isVerticesDataPresent(iP.k.PositionKind)) return this;
        const JP = this.wW.splice(0);
        this._resetPointsArrayCache();
        let RP = this.getVerticesData(iP.k.PositionKind);
        const AP = hP.s.Zero();
        let fP;
        for (fP = 0; fP < RP.length; fP += 3) hP.s.TransformCoordinatesFromFloatsToRef(RP[fP], RP[fP + 1], RP[fP + 2], PP, AP).toArray(RP, fP);
        if (this.setVerticesData(iP.k.PositionKind, RP, this.getVertexBuffer(iP.k.PositionKind).isUpdatable()), this.isVerticesDataPresent(iP.k.NormalKind)) {
          for (RP = this.getVerticesData(iP.k.NormalKind), fP = 0; fP < RP.length; fP += 3) hP.s.TransformNormalFromFloatsToRef(RP[fP], RP[fP + 1], RP[fP + 2], PP, AP).normalize().toArray(RP, fP);
          this.setVerticesData(iP.k.NormalKind, RP, this.getVertexBuffer(iP.k.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(iP.k.TangentKind)) {
          for (RP = this.getVerticesData(iP.k.TangentKind), fP = 0; fP < RP.length; fP += 4) hP.s.TransformNormalFromFloatsToRef(RP[fP], RP[fP + 1], RP[fP + 2], PP, AP).normalize().toArray(RP, fP);
          this.setVerticesData(iP.k.TangentKind, RP, this.getVertexBuffer(iP.k.TangentKind).isUpdatable())
        }
        return PP.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.wW = JP, this
      }
      bakeCurrentTransformIntoVertices() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(PP), this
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (JP && void 0 === JP._addToSceneRootNodes) {
          const RP = JP;
          return bP.source = this, bP.doNotCloneChildren = RP.doNotCloneChildren, bP.clonePhysicsImpostor = RP.clonePhysicsImpostor, bP.cloneThinInstances = RP.cloneThinInstances, new VP(PP, this.YM(), bP)
        }
        return new VP(PP, this.YM(), JP, this, RP, AP)
      }
      dispose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const RP = this._internalMeshDataInfo;
        if (RP._onBeforeDrawObservable && RP._onBeforeDrawObservable.clear(), RP._onBeforeBindObservable && RP._onBeforeBindObservable.clear(), RP._onBeforeRenderObservable && RP._onBeforeRenderObservable.clear(), RP._onAfterRenderObservable && RP._onAfterRenderObservable.clear(), RP._onBetweenPassObservable && RP._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (RP.meshMap)
            for (const PP in RP.meshMap) {
              const JP = RP.meshMap[PP];
              JP && (JP._internalMeshDataInfo._source = null, RP.meshMap[PP] = void 0)
            }
          RP._source && RP._source._internalMeshDataInfo.meshMap && (RP._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const PP = this.YM().meshes;
          for (const JP of PP) {
            const PP = JP;
            PP._internalMeshDataInfo && PP._internalMeshDataInfo._source && PP._internalMeshDataInfo._source === this && (PP._internalMeshDataInfo._source = null)
          }
        }
        RP._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(PP, JP)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(PP, JP, RP, AP, fP, sP) {
        let SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          GP = arguments.length > 7 ? arguments[7] : void 0;
        const lP = this.YM();
        return (0, HP.q)(PP, (PP => {
          const GP = PP.width,
            lP = PP.height,
            wP = this.Ky().createCanvas(GP, lP).getContext("2d");
          wP.drawImage(PP, 0, 0);
          const IP = wP.getImageData(0, 0, GP, lP).data;
          this.applyDisplacementMapFromBuffer(IP, GP, lP, JP, RP, fP, sP, SP), AP && AP(this)
        }), GP || (() => {}), lP.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(PP, JP, RP, AP, fP, sP, SP) {
        let GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(iP.k.PositionKind) || !this.isVerticesDataPresent(iP.k.NormalKind) || !this.isVerticesDataPresent(iP.k.UVKind)) return kP.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const lP = this.getVerticesData(iP.k.PositionKind, !0, !0),
          wP = this.getVerticesData(iP.k.NormalKind),
          IP = this.getVerticesData(iP.k.UVKind);
        let gP = hP.s.Zero();
        const jP = hP.s.Zero(),
          vP = hP.o.Zero();
        sP = sP || hP.o.Zero(), SP = SP || new hP.o(1, 1);
        for (let yP = 0; yP < lP.length; yP += 3) {
          hP.s.FromArrayToRef(lP, yP, gP), hP.s.FromArrayToRef(wP, yP, jP), hP.o.FromArrayToRef(IP, yP / 3 * 2, vP);
          const GP = 4 * ((Math.abs(vP.x * SP.x + sP.x % 1) * (JP - 1) % JP | 0) + (Math.abs(vP.y * SP.y + sP.y % 1) * (RP - 1) % RP | 0) * JP),
            zP = .3 * (PP[GP] / 255) + .59 * (PP[GP + 1] / 255) + .11 * (PP[GP + 2] / 255);
          jP.normalize(), jP.scaleInPlace(AP + (fP - AP) * zP), gP = gP.add(jP), gP.toArray(lP, yP)
        }
        return WP.b.ComputeNormals(lP, this.SGP(), wP), GP ? (this.setVerticesData(iP.k.PositionKind, lP), this.setVerticesData(iP.k.NormalKind, wP), this.setVerticesData(iP.k.UVKind, IP)) : (this.updateVerticesData(iP.k.PositionKind, lP), this.updateVerticesData(iP.k.NormalKind, wP)), this
      }
      _getFlattenedNormals(PP, JP) {
        const RP = new Float32Array(3 * PP.length);
        let AP = 0;
        const fP = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let sP = 0; sP < PP.length; sP += 3) {
          const SP = hP.s.FromArray(JP, 3 * PP[sP]),
            GP = hP.s.FromArray(JP, 3 * PP[sP + 1]),
            lP = hP.s.FromArray(JP, 3 * PP[sP + 2]),
            wP = SP.subtract(GP),
            IP = lP.subtract(GP),
            gP = hP.s.Normalize(hP.s.Cross(wP, IP));
          fP && gP.scaleInPlace(-1);
          for (let PP = 0; PP < 3; PP++) RP[AP++] = gP.x, RP[AP++] = gP.y, RP[AP++] = gP.z
        }
        return RP
      }
      _convertToUnIndexedMesh() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = this.getVerticesDataKinds().filter((PP => !this.getVertexBuffer(PP)?.getIsInstanced())),
          RP = this.SGP(!1, !0),
          AP = {},
          fP = (PP, JP) => {
            const AP = new Float32Array(RP.length * JP);
            let fP = 0;
            for (let sP = 0; sP < RP.length; sP++)
              for (let SP = 0; SP < JP; SP++) AP[fP++] = PP[RP[sP] * JP + SP];
            return AP
          },
          sP = this.yE(),
          SP = this.geometry ? this.wW.slice(0) : [];
        for (const GP of JP) AP[GP] = this.getVerticesData(GP);
        for (const GP of JP) {
          const JP = this.getVertexBuffer(GP),
            sP = JP.getSize();
          if (PP && GP === iP.k.NormalKind) {
            const PP = this._getFlattenedNormals(RP, AP[iP.k.PositionKind]);
            this.setVerticesData(iP.k.NormalKind, PP, JP.isUpdatable(), sP)
          } else this.setVerticesData(GP, fP(AP[GP], sP), JP.isUpdatable(), sP)
        }
        if (this.morphTargetManager) {
          for (let JP = 0; JP < this.morphTargetManager.numTargets; JP++) {
            const AP = this.morphTargetManager.getTarget(JP),
              sP = AP.getPositions();
            AP.SgP(fP(sP, 3));
            const SP = AP.getNormals();
            SP && AP.setNormals(PP ? this._getFlattenedNormals(RP, sP) : fP(SP, 3));
            const GP = AP.getTangents();
            GP && AP.setTangents(fP(GP, 3));
            const lP = AP.getUVs();
            lP && AP.setUVs(fP(lP, 2));
            const wP = AP.getColors();
            wP && AP.setColors(fP(wP, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let GP = 0; GP < RP.length; GP++) RP[GP] = GP;
        this.setIndices(RP), this._unIndexed = !0, this.releaseSubMeshes();
        for (const GP of SP) {
          const PP = GP.yE();
          rP.d.AddToMesh(GP.materialIndex, GP.indexStart, GP.indexCount, GP.indexStart, GP.indexCount, this).setBoundingInfo(PP)
        }
        return this.setBoundingInfo(sP), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = WP.b.ExtractFromMesh(this);
        let RP;
        if (PP && this.isVerticesDataPresent(iP.k.NormalKind) && JP.normals) {
          for (RP = 0; RP < JP.normals.length; RP++) JP.normals[RP] *= -1;
          this.setVerticesData(iP.k.NormalKind, JP.normals, this.isVertexBufferUpdatable(iP.k.NormalKind))
        }
        if (JP.indices) {
          let PP;
          for (RP = 0; RP < JP.indices.length; RP += 3) PP = JP.indices[RP + 1], JP.indices[RP + 1] = JP.indices[RP + 2], JP.indices[RP + 2] = PP;
          this.setIndices(JP.indices, null, this.isVertexBufferUpdatable(iP.k.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const JP = WP.b.ExtractFromMesh(this),
          RP = JP.indices && !Array.isArray(JP.indices) && Array.from ? Array.from(JP.indices) : JP.indices,
          AP = JP.positions && !Array.isArray(JP.positions) && Array.from ? Array.from(JP.positions) : JP.positions,
          fP = JP.uvs && !Array.isArray(JP.uvs) && Array.from ? Array.from(JP.uvs) : JP.uvs,
          sP = JP.normals && !Array.isArray(JP.normals) && Array.from ? Array.from(JP.normals) : JP.normals;
        if (RP && AP) {
          JP.indices = RP, JP.positions = AP, fP && (JP.uvs = fP), sP && (JP.normals = sP);
          const SP = PP + 1,
            GP = [];
          for (let PP = 0; PP < SP + 1; PP++) GP[PP] = [];
          let lP, wP;
          const IP = new hP.s(0, 0, 0),
            gP = new hP.s(0, 0, 0),
            jP = new hP.o(0, 0),
            vP = [],
            yP = [],
            zP = [];
          let pP, xP, LP, HP = AP.length;
          fP && (xP = fP.length), sP && (LP = sP.length);
          for (let PP = 0; PP < RP.length; PP += 3) {
            yP[0] = RP[PP], yP[1] = RP[PP + 1], yP[2] = RP[PP + 2];
            for (let PP = 0; PP < 3; PP++)
              if (lP = yP[PP], wP = yP[(PP + 1) % 3], void 0 === zP[lP] && void 0 === zP[wP] ? (zP[lP] = [], zP[wP] = []) : (void 0 === zP[lP] && (zP[lP] = []), void 0 === zP[wP] && (zP[wP] = [])), void 0 === zP[lP][wP] && void 0 === zP[wP][lP]) {
                zP[lP][wP] = [], IP.x = (AP[3 * wP] - AP[3 * lP]) / SP, IP.y = (AP[3 * wP + 1] - AP[3 * lP + 1]) / SP, IP.z = (AP[3 * wP + 2] - AP[3 * lP + 2]) / SP, sP && (gP.x = (sP[3 * wP] - sP[3 * lP]) / SP, gP.y = (sP[3 * wP + 1] - sP[3 * lP + 1]) / SP, gP.z = (sP[3 * wP + 2] - sP[3 * lP + 2]) / SP), fP && (jP.x = (fP[2 * wP] - fP[2 * lP]) / SP, jP.y = (fP[2 * wP + 1] - fP[2 * lP + 1]) / SP), zP[lP][wP].push(lP);
                for (let PP = 1; PP < SP; PP++) zP[lP][wP].push(AP.length / 3), AP[HP++] = AP[3 * lP] + PP * IP.x, AP[HP++] = AP[3 * lP + 1] + PP * IP.y, AP[HP++] = AP[3 * lP + 2] + PP * IP.z, sP && (sP[LP++] = sP[3 * lP] + PP * gP.x, sP[LP++] = sP[3 * lP + 1] + PP * gP.y, sP[LP++] = sP[3 * lP + 2] + PP * gP.z), fP && (fP[xP++] = fP[2 * lP] + PP * jP.x, fP[xP++] = fP[2 * lP + 1] + PP * jP.y);
                zP[lP][wP].push(wP), zP[wP][lP] = [], pP = zP[lP][wP].length;
                for (let PP = 0; PP < pP; PP++) zP[wP][lP][PP] = zP[lP][wP][pP - 1 - PP]
              } GP[0][0] = RP[PP], GP[1][0] = zP[RP[PP]][RP[PP + 1]][1], GP[1][1] = zP[RP[PP]][RP[PP + 2]][1];
            for (let JP = 2; JP < SP; JP++) {
              GP[JP][0] = zP[RP[PP]][RP[PP + 1]][JP], GP[JP][JP] = zP[RP[PP]][RP[PP + 2]][JP], IP.x = (AP[3 * GP[JP][JP]] - AP[3 * GP[JP][0]]) / JP, IP.y = (AP[3 * GP[JP][JP] + 1] - AP[3 * GP[JP][0] + 1]) / JP, IP.z = (AP[3 * GP[JP][JP] + 2] - AP[3 * GP[JP][0] + 2]) / JP, sP && (gP.x = (sP[3 * GP[JP][JP]] - sP[3 * GP[JP][0]]) / JP, gP.y = (sP[3 * GP[JP][JP] + 1] - sP[3 * GP[JP][0] + 1]) / JP, gP.z = (sP[3 * GP[JP][JP] + 2] - sP[3 * GP[JP][0] + 2]) / JP), fP && (jP.x = (fP[2 * GP[JP][JP]] - fP[2 * GP[JP][0]]) / JP, jP.y = (fP[2 * GP[JP][JP] + 1] - fP[2 * GP[JP][0] + 1]) / JP);
              for (let PP = 1; PP < JP; PP++) GP[JP][PP] = AP.length / 3, AP[HP++] = AP[3 * GP[JP][0]] + PP * IP.x, AP[HP++] = AP[3 * GP[JP][0] + 1] + PP * IP.y, AP[HP++] = AP[3 * GP[JP][0] + 2] + PP * IP.z, sP && (sP[LP++] = sP[3 * GP[JP][0]] + PP * gP.x, sP[LP++] = sP[3 * GP[JP][0] + 1] + PP * gP.y, sP[LP++] = sP[3 * GP[JP][0] + 2] + PP * gP.z), fP && (fP[xP++] = fP[2 * GP[JP][0]] + PP * jP.x, fP[xP++] = fP[2 * GP[JP][0] + 1] + PP * jP.y)
            }
            GP[SP] = zP[RP[PP + 1]][RP[PP + 2]], vP.push(GP[0][0], GP[1][0], GP[1][1]);
            for (let PP = 1; PP < SP; PP++) {
              let JP;
              for (JP = 0; JP < PP; JP++) vP.push(GP[PP][JP], GP[PP + 1][JP], GP[PP + 1][JP + 1]), vP.push(GP[PP][JP], GP[PP + 1][JP + 1], GP[PP][JP + 1]);
              vP.push(GP[PP][JP], GP[PP + 1][JP], GP[PP + 1][JP + 1])
            }
          }
          JP.indices = vP, JP.applyToMesh(this, this.isVertexBufferUpdatable(iP.k.PositionKind))
        } else kP.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const PP = WP.b.ExtractFromMesh(this),
          JP = PP.uvs,
          RP = PP.indices,
          AP = PP.positions,
          fP = PP.colors,
          sP = PP.matricesIndices,
          SP = PP.matricesWeights,
          GP = PP.matricesIndicesExtra,
          lP = PP.matricesWeightsExtra;
        if (void 0 === RP || void 0 === AP || null === RP || null === AP) kP.e.Warn("VertexData contains empty entries");
        else {
          const wP = [],
            IP = [],
            gP = [],
            jP = [],
            vP = [],
            yP = [],
            zP = [],
            pP = [];
          let xP, LP = 0;
          const HP = {};
          let ZP, nP;
          for (let PP = 0; PP < RP.length; PP += 3) {
            nP = [RP[PP], RP[PP + 1], RP[PP + 2]], xP = [];
            for (let PP = 0; PP < 3; PP++) {
              xP[PP] = "";
              for (let JP = 0; JP < 3; JP++) Math.abs(AP[3 * nP[PP] + JP]) < 1e-8 && (AP[3 * nP[PP] + JP] = 0), xP[PP] += AP[3 * nP[PP] + JP] + "|"
            }
            if (xP[0] != xP[1] && xP[0] != xP[2] && xP[1] != xP[2])
              for (let PP = 0; PP < 3; PP++) {
                if (ZP = HP[xP[PP]], void 0 === ZP) {
                  HP[xP[PP]] = LP, ZP = LP++;
                  for (let JP = 0; JP < 3; JP++) wP.push(AP[3 * nP[PP] + JP]);
                  if (null !== fP && void 0 !== fP)
                    for (let JP = 0; JP < 4; JP++) jP.push(fP[4 * nP[PP] + JP]);
                  if (null !== JP && void 0 !== JP)
                    for (let RP = 0; RP < 2; RP++) gP.push(JP[2 * nP[PP] + RP]);
                  if (null !== sP && void 0 !== sP)
                    for (let JP = 0; JP < 4; JP++) vP.push(sP[4 * nP[PP] + JP]);
                  if (null !== SP && void 0 !== SP)
                    for (let JP = 0; JP < 4; JP++) yP.push(SP[4 * nP[PP] + JP]);
                  if (null !== GP && void 0 !== GP)
                    for (let JP = 0; JP < 4; JP++) zP.push(GP[4 * nP[PP] + JP]);
                  if (null !== lP && void 0 !== lP)
                    for (let JP = 0; JP < 4; JP++) pP.push(lP[4 * nP[PP] + JP])
                }
                IP.push(ZP)
              }
          }
          const DP = [];
          WP.b.ComputeNormals(wP, IP, DP), PP.positions = wP, PP.indices = IP, PP.normals = DP, null !== JP && void 0 !== JP && (PP.uvs = gP), null !== fP && void 0 !== fP && (PP.colors = jP), null !== sP && void 0 !== sP && (PP.matricesIndices = vP), null !== SP && void 0 !== SP && (PP.matricesWeights = yP), null !== GP && void 0 !== GP && (PP.matricesIndicesExtra = zP), null !== SP && void 0 !== SP && (PP.matricesWeightsExtra = pP), PP.applyToMesh(this, this.isVertexBufferUpdatable(iP.k.PositionKind))
        }
      }
      static _instancedMeshFactory(PP, JP) {
        throw (0, eP.m)("InstancedMesh")
      }
      static _PhysicsImpostorParser(PP, JP, RP) {
        throw (0, eP.m)("PhysicsImpostor")
      }
      createInstance(PP) {
        const JP = VP._instancedMeshFactory(PP, this);
        return JP.parent = this.parent, JP
      }
      synchronizeInstances() {
        for (let PP = 0; PP < this.instances.length; PP++) {
          this.instances[PP]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(PP) {
        const JP = this.SGP(),
          RP = this.getVerticesData(iP.k.PositionKind);
        if (!RP || !JP) return this;
        const AP = [];
        for (let sP = 0; sP < RP.length; sP += 3) AP.push(hP.s.FromArray(RP, sP));
        const fP = [];
        return LP.c.SyncAsyncForLoop(AP.length, 40, (PP => {
          const JP = AP.length - 1 - PP,
            RP = AP[JP];
          for (let sP = 0; sP < JP; ++sP) {
            const PP = AP[sP];
            if (RP.equals(PP)) {
              fP[JP] = sP;
              break
            }
          }
        }), (() => {
          for (let PP = 0; PP < JP.length; ++PP) JP[PP] = fP[JP[PP]] || JP[PP];
          const RP = this.wW.slice(0);
          this.setIndices(JP), this.wW = RP, PP && PP(this)
        })), this
      }
      serialize() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        PP.name = this.name, PP.id = this.id, PP.uniqueId = this.uniqueId, PP.type = this.getClassName(), nP.b && nP.b.HasTags(this) && (PP.tags = nP.b.GetTags(this)), PP.position = this.position.sGP(), this.rotationQuaternion ? PP.rotationQuaternion = this.rotationQuaternion.sGP() : this.rotation && (PP.rotation = this.rotation.sGP()), PP.rg = this.rg.sGP(), this._postMultiplyPivotMatrix ? PP.pivotMatrix = this.getPivotMatrix().sGP() : PP.localMatrix = this.getPivotMatrix().sGP(), PP.isEnabled = this.isEnabled(!1), PP.isVisible = this.isVisible, PP.infiniteDistance = this.infiniteDistance, PP.pickable = this.sp, PP.receiveShadows = this.receiveShadows, PP.billboardMode = this.billboardMode, PP.visibility = this.visibility, PP.Qy = this.Qy, PP.checkCollisions = this.checkCollisions, PP.ellipsoid = this.ellipsoid.sGP(), PP.ellipsoidOffset = this.ellipsoidOffset.sGP(), PP.Uy = this.Uy, PP.isBlocker = this.isBlocker, PP.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (PP.KU = !0), this.parent && this.parent._serializeAsParent(PP), PP.isUnIndexed = this.isUnIndexed;
        const JP = this._geometry;
        if (JP && this.wW) {
          PP.geometryUniqueId = JP.uniqueId, PP.geometryId = JP.id, PP.wW = [];
          for (let JP = 0; JP < this.wW.length; JP++) {
            const RP = this.wW[JP];
            PP.wW.push({
              materialIndex: RP.materialIndex,
              verticesStart: RP.verticesStart,
              verticesCount: RP.verticesCount,
              indexStart: RP.indexStart,
              indexCount: RP.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (PP.materialUniqueId = this.material.uniqueId, PP.materialId = this.material.id) : (this.material = null, PP.materialUniqueId = this._scene.defaultMaterial.uniqueId, PP.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (PP.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (PP.skeletonId = this.skeleton.id, PP.skeletonUniqueId = this.skeleton.uniqueId, PP.numBoneInfluencers = this.numBoneInfluencers), this.YM()._getComponent(dP.d.NAME_PHYSICSENGINE)) {
          const JP = this.getPhysicsImpostor?.();
          JP && (PP.physicsMass = JP.getParam("Rg"), PP.physicsFriction = JP.getParam("friction"), PP.physicsRestitution = JP.getParam("Rg"), PP.physicsImpostor = JP.type)
        }
        this.metadata && (PP.metadata = this.metadata), 0 !== this.meshBlendingTag && (PP.meshBlendingTag = this.meshBlendingTag), PP.instances = [];
        for (let RP = 0; RP < this.instances.length; RP++) {
          const JP = this.instances[RP];
          if (JP.doNotSerialize) continue;
          const AP = {
            name: JP.name,
            id: JP.id,
            isEnabled: JP.isEnabled(!1),
            isVisible: JP.isVisible,
            sp: JP.sp,
            checkCollisions: JP.checkCollisions,
            position: JP.position.sGP(),
            rg: JP.rg.sGP()
          };
          if (JP.parent && JP.parent._serializeAsParent(AP), JP.rotationQuaternion ? AP.rotationQuaternion = JP.rotationQuaternion.sGP() : JP.rotation && (AP.rotation = JP.rotation.sGP()), this.YM()._getComponent(dP.d.NAME_PHYSICSENGINE)) {
            const PP = JP.getPhysicsImpostor?.();
            PP && (AP.physicsMass = PP.getParam("Rg"), AP.physicsFriction = PP.getParam("friction"), AP.physicsRestitution = PP.getParam("Rg"), AP.physicsImpostor = PP.type)
          }
          JP.metadata && (AP.metadata = JP.metadata), JP.actionManager && (AP.actions = JP.actionManager.serialize(JP.name)), PP.instances.push(AP), FP.d.AppendSerializedAnimations(JP, AP), AP.Dp = JP.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (PP.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.wsP
          }, this._userThinInstanceBuffersStorage)) {
          const JP = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const PP in this._userThinInstanceBuffersStorage.data) JP.data[PP] = Array.from(this._userThinInstanceBuffersStorage.data[PP]), JP.sizes[PP] = this._userThinInstanceBuffersStorage.sizes[PP], JP.strides[PP] = this._userThinInstanceBuffersStorage.strides[PP];
          PP.thinInstances.userThinInstance = JP
        }
        return FP.d.AppendSerializedAnimations(this, PP), PP.Dp = this.serializeAnimationRanges(), PP.layerMask = this.layerMask, PP.alphaIndex = this.alphaIndex, PP.hasVertexAlpha = this.hasVertexAlpha, PP.overlayAlpha = this.overlayAlpha, PP.overlayColor = this.overlayColor.sGP(), PP.renderOverlay = this.renderOverlay, PP.applyFog = this.applyFog, this.actionManager && (PP.actions = this.actionManager.serialize(this.name)), PP
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const PP = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (PP && PP.vertexCount) {
          if (PP.vertexCount !== this.getTotalVertices()) return kP.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (PP.isUsingTextureForTargets) return;
          for (let JP = 0; JP < PP.numInfluencers; JP++) {
            const RP = PP.getActiveTarget(JP),
              AP = RP.getPositions();
            if (!AP) return void kP.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(iP.k.PositionKind + JP, AP, !1, 3);
            const fP = RP.getNormals();
            fP && this.geometry.setVerticesData(iP.k.NormalKind + JP, fP, !1, 3);
            const sP = RP.getTangents();
            sP && this.geometry.setVerticesData(iP.k.TangentKind + JP, sP, !1, 3);
            const SP = RP.getUVs();
            SP && this.geometry.setVerticesData(iP.k.UVKind + "_" + JP, SP, !1, 2);
            const GP = RP.getUV2s();
            GP && this.geometry.setVerticesData(iP.k.UV2Kind + "_" + JP, GP, !1, 2);
            const lP = RP.getColors();
            lP && this.geometry.setVerticesData(iP.k.ColorKind + JP, lP, !1, 4)
          }
        } else {
          let PP = 0;
          for (; this.geometry.isVerticesDataPresent(iP.k.PositionKind + PP);) this.geometry.removeVerticesData(iP.k.PositionKind + PP), this.geometry.isVerticesDataPresent(iP.k.NormalKind + PP) && this.geometry.removeVerticesData(iP.k.NormalKind + PP), this.geometry.isVerticesDataPresent(iP.k.TangentKind + PP) && this.geometry.removeVerticesData(iP.k.TangentKind + PP), this.geometry.isVerticesDataPresent(iP.k.UVKind + "_" + PP) && this.geometry.removeVerticesData(iP.k.UVKind + "_" + PP), this.geometry.isVerticesDataPresent(iP.k.UV2Kind + "_" + PP) && this.geometry.removeVerticesData(iP.k.UV2Kind + "_" + PP), this.geometry.isVerticesDataPresent(iP.k.ColorKind + PP) && this.geometry.removeVerticesData(iP.k.ColorKind + PP), PP++
        }
      }
      static Parse(PP, JP, RP) {
        let AP, fP = !1;
        if (PP.type && "LinesMesh" === PP.type ? AP = VP._LinesMeshParser(PP, JP) : PP.type && "GroundMesh" === PP.type ? AP = VP._GroundMeshParser(PP, JP) : PP.type && "GoldbergMesh" === PP.type ? AP = VP._GoldbergMeshParser(PP, JP) : PP.type && "GreasedLineMesh" === PP.type ? AP = VP._GreasedLineMeshParser(PP, JP) : PP.type && "TrailMesh" === PP.type ? AP = VP._TrailMeshParser(PP, JP) : PP.type && "GaussianSplattingMesh" === PP.type ? (AP = PP._isCompound ? VP._GaussianSplattingCompoundMeshParser(PP, JP) : VP._GaussianSplattingMeshParser(PP, JP), fP = !0) : PP.type && "GaussianSplattingPartProxyMesh" === PP.type ? (AP = VP._GaussianSplattingPartProxyMeshParser(PP, JP), fP = !0) : AP = new VP(PP.name, JP), AP.id = PP.id, AP._waitingParsedUniqueId = PP.uniqueId, nP.b && nP.b.AddTagsTo(AP, PP.tags), AP.position = hP.s.FromArray(PP.position), void 0 !== PP.metadata && (AP.metadata = PP.metadata), void 0 !== PP.meshBlendingTag && (AP.meshBlendingTag = PP.meshBlendingTag), PP.rotationQuaternion ? AP.rotationQuaternion = hP.g.FromArray(PP.rotationQuaternion) : PP.rotation && (AP.rotation = hP.s.FromArray(PP.rotation)), AP.rg = hP.s.FromArray(PP.rg), PP.localMatrix ? AP.setPreTransformMatrix(hP.d.FromArray(PP.localMatrix)) : PP.pivotMatrix && AP.setPivotMatrix(hP.d.FromArray(PP.pivotMatrix)), AP.lD(PP.isEnabled), AP.isVisible = PP.isVisible, AP.infiniteDistance = PP.infiniteDistance, AP.Qy = !!PP.Qy, AP.showBoundingBox = PP.showBoundingBox, AP.showSubMeshesBoundingBox = PP.showSubMeshesBoundingBox, void 0 !== PP.applyFog && (AP.applyFog = PP.applyFog), void 0 !== PP.pickable && (AP.sp = PP.pickable), void 0 !== PP.alphaIndex && (AP.alphaIndex = PP.alphaIndex), AP.receiveShadows = PP.receiveShadows, void 0 !== PP.billboardMode && (AP.billboardMode = PP.billboardMode), void 0 !== PP.visibility && (AP.visibility = PP.visibility), AP.checkCollisions = PP.checkCollisions, AP.Uy = !!PP.Uy, PP.ellipsoid && (AP.ellipsoid = hP.s.FromArray(PP.ellipsoid)), PP.ellipsoidOffset && (AP.ellipsoidOffset = hP.s.FromArray(PP.ellipsoidOffset)), null != PP.overrideMaterialSideOrientation && (AP.sideOrientation = PP.overrideMaterialSideOrientation), void 0 !== PP.sideOrientation && (AP.sideOrientation = PP.sideOrientation), void 0 !== PP.isBlocker && (AP.isBlocker = PP.isBlocker), AP._shouldGenerateFlatShading = PP.useFlatShading, PP.KU && (AP._waitingData.KU = PP.KU), void 0 !== PP.parentId && (AP._waitingParentId = PP.parentId), void 0 !== PP.parentInstanceIndex && (AP._waitingParentInstanceIndex = PP.parentInstanceIndex), void 0 !== PP.actions && (AP._waitingData.actions = PP.actions), void 0 !== PP.overlayAlpha && (AP.overlayAlpha = PP.overlayAlpha), void 0 !== PP.overlayColor && (AP.overlayColor = aP.c.FromArray(PP.overlayColor)), void 0 !== PP.renderOverlay && (AP.renderOverlay = PP.renderOverlay), AP.isUnIndexed = !!PP.isUnIndexed, AP.hasVertexAlpha = PP.hasVertexAlpha, PP.delayLoadingFile ? (AP.delayLoadState = 4, AP.delayLoadingFile = RP + PP.delayLoadingFile, AP.buildBoundingInfo(hP.s.FromArray(PP.boundingBoxMinimum), hP.s.FromArray(PP.boundingBoxMaximum)), PP._binaryInfo && (AP._binaryInfo = PP._binaryInfo), AP._delayInfo = [], PP.hasUVs && AP._delayInfo.push(iP.k.UVKind), PP.hasUVs2 && AP._delayInfo.push(iP.k.UV2Kind), PP.hasUVs3 && AP._delayInfo.push(iP.k.UV3Kind), PP.hasUVs4 && AP._delayInfo.push(iP.k.UV4Kind), PP.hasUVs5 && AP._delayInfo.push(iP.k.UV5Kind), PP.hasUVs6 && AP._delayInfo.push(iP.k.UV6Kind), PP.hasColors && AP._delayInfo.push(iP.k.ColorKind), PP.hasMatricesIndices && AP._delayInfo.push(iP.k.MatricesIndicesKind), PP.hasMatricesWeights && AP._delayInfo.push(iP.k.MatricesWeightsKind), AP._delayLoadingFunction = mP.c._ImportGeometry, cP.c.ForceFullSceneLoadingForIncremental && AP._checkDelayState()) : fP || mP.c._ImportGeometry(PP, AP), PP.materialUniqueId ? AP._waitingMaterialId = PP.materialUniqueId : PP.materialId && (AP._waitingMaterialId = PP.materialId), PP.morphTargetManagerId > -1 && (AP._waitingMorphTargetManagerId = PP.morphTargetManagerId), void 0 !== PP.skeletonId && null !== PP.skeletonId && (AP.skeleton = JP.getLastSkeletonById(PP.skeletonId), AP._waitingSkeletonId = PP.skeletonId, PP.numBoneInfluencers && (AP.numBoneInfluencers = PP.numBoneInfluencers)), void 0 !== PP.skeletonUniqueId && null !== PP.skeletonUniqueId && (AP._waitingSkeletonUniqueId = PP.skeletonUniqueId), PP.animations) {
          for (let JP = 0; JP < PP.animations.length; JP++) {
            const RP = PP.animations[JP],
              fP = (0, qP.c)("BABYLON.Animation");
            fP && AP.animations.push(fP.Parse(RP))
          }
          YP.e.ParseAnimationRanges(AP, PP, JP)
        }
        if (PP.autoAnimate && JP.beginAnimation(AP, PP.autoAnimateFrom, PP.autoAnimateTo, PP.autoAnimateLoop, PP.autoAnimateSpeed || 1), PP.layerMask && !isNaN(PP.layerMask) ? AP.layerMask = Math.abs(parseInt(PP.layerMask)) : AP.layerMask = 268435455, PP.physicsImpostor && (AP.physicsImpostor = VP._PhysicsImpostorParser(JP, AP, PP)), PP.lodMeshIds && (AP._waitingData.lods = {
            ids: PP.lodMeshIds,
            distances: PP.lodDistances ? PP.lodDistances : null,
            coverages: PP.lodCoverages ? PP.lodCoverages : null
          }), PP.instances)
          for (let sP = 0; sP < PP.instances.length; sP++) {
            const RP = PP.instances[sP],
              fP = AP.createInstance(RP.name);
            if (RP.id && (fP.id = RP.id), nP.b && (RP.tags ? nP.b.AddTagsTo(fP, RP.tags) : nP.b.AddTagsTo(fP, PP.tags)), fP.position = hP.s.FromArray(RP.position), void 0 !== RP.metadata && (fP.metadata = RP.metadata), void 0 !== RP.parentId && (fP._waitingParentId = RP.parentId), void 0 !== RP.parentInstanceIndex && (fP._waitingParentInstanceIndex = RP.parentInstanceIndex), void 0 !== RP.isEnabled && null !== RP.isEnabled && fP.lD(RP.isEnabled), void 0 !== RP.isVisible && null !== RP.isVisible && (fP.isVisible = RP.isVisible), void 0 !== RP.sp && null !== RP.sp && (fP.sp = RP.sp), RP.rotationQuaternion ? fP.rotationQuaternion = hP.g.FromArray(RP.rotationQuaternion) : RP.rotation && (fP.rotation = hP.s.FromArray(RP.rotation)), fP.rg = hP.s.FromArray(RP.rg), void 0 != RP.checkCollisions && null != RP.checkCollisions && (fP.checkCollisions = RP.checkCollisions), void 0 != RP.pickable && null != RP.pickable && (fP.sp = RP.pickable), void 0 != RP.showBoundingBox && null != RP.showBoundingBox && (fP.showBoundingBox = RP.showBoundingBox), void 0 != RP.showSubMeshesBoundingBox && null != RP.showSubMeshesBoundingBox && (fP.showSubMeshesBoundingBox = RP.showSubMeshesBoundingBox), void 0 != RP.alphaIndex && null != RP.showSubMeshesBoundingBox && (fP.alphaIndex = RP.alphaIndex), RP.physicsImpostor && (fP.physicsImpostor = VP._PhysicsImpostorParser(JP, fP, RP)), void 0 !== RP.actions && (fP._waitingData.actions = RP.actions), RP.animations) {
              for (let PP = 0; PP < RP.animations.length; PP++) {
                const JP = RP.animations[PP],
                  AP = (0, qP.c)("BABYLON.Animation");
                AP && fP.animations.push(AP.Parse(JP))
              }
              YP.e.ParseAnimationRanges(fP, RP, JP), RP.autoAnimate && JP.beginAnimation(fP, RP.autoAnimateFrom, RP.autoAnimateTo, RP.autoAnimateLoop, RP.autoAnimateSpeed || 1)
            }
          }
        if (PP.thinInstances) {
          const JP = PP.thinInstances;
          if (AP.wsP = !!JP.enablePicking, JP.matrixData ? (AP.zAP("matrix", new Float32Array(JP.matrixData), 16, !1), AP._thinInstanceDataStorage.matrixBufferSize = JP.matrixBufferSize, AP._thinInstanceDataStorage.instancesCount = JP.instancesCount) : AP._thinInstanceDataStorage.matrixBufferSize = JP.matrixBufferSize, PP.thinInstances.userThinInstance) {
            const JP = PP.thinInstances.userThinInstance;
            for (const PP in JP.data) AP.zAP(PP, new Float32Array(JP.data[PP]), JP.strides[PP], !1), AP._userThinInstanceBuffersStorage.sizes[PP] = JP.sizes[PP]
          }
        }
        return AP
      }
      setPositionsForCPUSkinning() {
        const PP = this._internalMeshDataInfo;
        if (!PP._sourcePositions) {
          const JP = this.getVerticesData(iP.k.PositionKind);
          if (!JP) return PP._sourcePositions;
          PP._sourcePositions = new Float32Array(JP), this.isVertexBufferUpdatable(iP.k.PositionKind) || this.setVerticesData(iP.k.PositionKind, JP, !0)
        }
        return PP._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const PP = this._internalMeshDataInfo;
        if (!PP._sourceNormals) {
          const JP = this.getVerticesData(iP.k.NormalKind);
          if (!JP) return PP._sourceNormals;
          PP._sourceNormals = new Float32Array(JP), this.isVertexBufferUpdatable(iP.k.NormalKind) || this.setVerticesData(iP.k.NormalKind, JP, !0)
        }
        return PP._sourceNormals
      }
      applySkeleton(PP) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.YM().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.YM().getFrameId(), !this.isVerticesDataPresent(iP.k.PositionKind)) return this;
        if (!this.isVerticesDataPresent(iP.k.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(iP.k.MatricesWeightsKind)) return this;
        const JP = this.isVerticesDataPresent(iP.k.NormalKind),
          RP = this._internalMeshDataInfo;
        if (!RP._sourcePositions) {
          const PP = this.wW.slice();
          this.setPositionsForCPUSkinning(), this.wW = PP
        }
        JP && !RP._sourceNormals && this.setNormalsForCPUSkinning();
        let AP = this.getVerticesData(iP.k.PositionKind);
        if (!AP) return this;
        AP instanceof Float32Array || (AP = new Float32Array(AP));
        let fP = this.getVerticesData(iP.k.NormalKind);
        if (JP) {
          if (!fP) return this;
          fP instanceof Float32Array || (fP = new Float32Array(fP))
        }
        const sP = this.getVerticesData(iP.k.MatricesIndicesKind),
          SP = this.getVerticesData(iP.k.MatricesWeightsKind);
        if (!SP || !sP) return this;
        const GP = this.numBoneInfluencers > 4,
          lP = GP ? this.getVerticesData(iP.k.MatricesIndicesExtraKind) : null,
          wP = GP ? this.getVerticesData(iP.k.MatricesWeightsExtraKind) : null,
          IP = PP.getTransformMatrices(this),
          gP = hP.s.Zero(),
          jP = new hP.d,
          vP = new hP.d;
        let yP, zP = 0;
        for (let pP = 0; pP < AP.length; pP += 3, zP += 4) {
          let PP;
          for (yP = 0; yP < 4; yP++) PP = SP[zP + yP], PP > 0 && (hP.d.FromFloat32ArrayToRefScaled(IP, Math.floor(16 * sP[zP + yP]), PP, vP), jP.addToSelf(vP));
          if (GP)
            for (yP = 0; yP < 4; yP++) PP = wP[zP + yP], PP > 0 && (hP.d.FromFloat32ArrayToRefScaled(IP, Math.floor(16 * lP[zP + yP]), PP, vP), jP.addToSelf(vP));
          hP.s.TransformCoordinatesFromFloatsToRef(RP._sourcePositions[pP], RP._sourcePositions[pP + 1], RP._sourcePositions[pP + 2], jP, gP), gP.toArray(AP, pP), JP && (hP.s.TransformNormalFromFloatsToRef(RP._sourceNormals[pP], RP._sourceNormals[pP + 1], RP._sourceNormals[pP + 2], jP, gP), gP.toArray(fP, pP)), jP.reset()
        }
        return this.updateVerticesData(iP.k.PositionKind, AP), JP && this.updateVerticesData(iP.k.NormalKind, fP), this
      }
      static MinMax(PP) {
        let JP = null,
          RP = null;
        for (const AP of PP) {
          const PP = AP.yE().boundingBox;
          JP && RP ? (JP.minimizeInPlace(PP.minimumWorld), RP.maximizeInPlace(PP.maximumWorld)) : (JP = PP.minimumWorld.clone(), RP = PP.maximumWorld.clone())
        }
        return JP && RP ? {
          min: JP,
          max: RP
        } : {
          min: hP.s.Zero(),
          max: hP.s.Zero()
        }
      }
      static Center(PP) {
        const JP = PP instanceof Array ? VP.MinMax(PP) : PP;
        return hP.s.Center(JP.min, JP.max)
      }
      static MergeMeshes(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        return (0, DP.k)(VP._MergeMeshesCoroutine(PP, JP, RP, AP, fP, sP, !1))
      }
      static async MergeMeshesAsync(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, DP.h)(VP._MergeMeshesCoroutine(PP, JP, RP, AP, fP, sP, !0), (0, DP.d)())
      }
      static * _MergeMeshesCoroutine(PP) {
        let JP, RP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          AP = arguments.length > 2 ? arguments[2] : void 0,
          fP = arguments.length > 3 ? arguments[3] : void 0,
          sP = arguments.length > 4 ? arguments[4] : void 0,
          SP = arguments.length > 5 ? arguments[5] : void 0,
          GP = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (PP = PP.filter(Boolean)).length) return null;
        if (!AP) {
          let RP = 0;
          for (JP = 0; JP < PP.length; JP++)
            if (RP += PP[JP].getTotalVertices(), RP >= 65536) return kP.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const lP = PP[0];
        SP && (sP = !1, PP.sort(((PP, JP) => (PP.material?.uniqueId ?? -1) - (JP.material?.uniqueId ?? -1))));
        const wP = new Array,
          IP = new Array,
          gP = new Array,
          jP = PP[0].sideOrientation;
        for (JP = 0; JP < PP.length; JP++) {
          const RP = PP[JP];
          if (RP.jU) return kP.e.Warn("Cannot merge instance meshes."), null;
          if (jP !== RP.sideOrientation) return kP.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (sP || SP) {
            const PP = gP.reduce(((PP, JP) => Math.max(PP, JP.start + JP.count)), 0);
            if (SP)
              if (RP.material) {
                const JP = RP.material;
                if (JP instanceof NP.d) {
                  for (let PP = 0; PP < JP.xAP.length; PP++) wP.indexOf(JP.xAP[PP]) < 0 && wP.push(JP.xAP[PP]);
                  for (let AP = 0; AP < RP.wW.length; AP++) IP.push(wP.indexOf(JP.xAP[RP.wW[AP].materialIndex])), gP.push({
                    start: PP + RP.wW[AP].indexStart,
                    count: RP.wW[AP].indexCount
                  })
                } else {
                  wP.indexOf(JP) < 0 && wP.push(JP);
                  for (let AP = 0; AP < RP.wW.length; AP++) IP.push(wP.indexOf(JP)), gP.push({
                    start: PP + RP.wW[AP].indexStart,
                    count: RP.wW[AP].indexCount
                  })
                }
              } else
                for (let JP = 0; JP < RP.wW.length; JP++) IP.push(0), gP.push({
                  start: PP + RP.wW[JP].indexStart,
                  count: RP.wW[JP].indexCount
                });
            else gP.push({
              start: PP,
              count: RP.getTotalIndices()
            })
          }
        }
        if (SP && gP.length > 1) {
          let PP = 0;
          for (let JP = 1; JP < gP.length; JP++) {
            const RP = gP[PP],
              AP = gP[JP];
            IP[JP] === IP[PP] && RP.start + RP.count === AP.start ? RP.count += AP.count : (PP++, gP[PP] = AP, IP[PP] = IP[JP])
          }
          gP.length = PP + 1, IP.length = PP + 1
        }
        const vP = PP => {
            const JP = PP.computeWorldMatrix(!0);
            return {
              vertexData: WP.b.ExtractFromMesh(PP, !1, !1),
              transform: JP
            }
          },
          {
            vertexData: yP,
            transform: zP
          } = vP(PP[0]);
        GP && (yield);
        const pP = new Array(PP.length - 1);
        for (let DP = 1; DP < PP.length; DP++) pP[DP - 1] = vP(PP[DP]), GP && (yield);
        const xP = yP._mergeCoroutine(zP, pP, AP, GP, !RP);
        let LP = xP.next();
        for (; !LP.done;) GP && (yield), LP = xP.next();
        const HP = LP.value;
        fP || (fP = new VP(lP.name + "_merged", lP.YM()));
        const ZP = HP._applyToCoroutine(fP, void 0, GP);
        let nP = ZP.next();
        for (; !nP.done;) GP && (yield), nP = ZP.next();
        if (fP.checkCollisions = lP.checkCollisions, fP.sideOrientation = lP.sideOrientation, RP)
          for (JP = 0; JP < PP.length; JP++) PP[JP].dispose();
        if (sP || SP) {
          for (fP.releaseSubMeshes(), JP = 0; JP < gP.length;) rP.d.CreateFromIndices(0, gP[JP].start, gP[JP].count, fP, void 0, !1), JP++;
          for (const PP of fP.wW) PP.refreshBoundingInfo();
          fP.computeWorldMatrix(!0)
        }
        if (SP) {
          const PP = new NP.d(lP.name + "_merged", lP.YM());
          PP.xAP = wP;
          for (let JP = 0; JP < fP.wW.length; JP++) fP.wW[JP].materialIndex = IP[JP];
          fP.material = PP
        } else fP.material = lP.material;
        return fP
      }
      PAP(PP) {
        PP._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(PP)
      }
      RAP(PP) {
        const JP = PP._indexInSourceMeshInstanceArray;
        if (-1 != JP) {
          if (JP !== this.instances.length - 1) {
            const PP = this.instances[this.instances.length - 1];
            this.instances[JP] = PP, PP._indexInSourceMeshInstanceArray = JP
          }
          PP._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === XP.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(PP) {
        const JP = this.YM();
        return JP.forcePointsCloud ? XP.c.PointFillMode : JP.forceWireframe ? XP.c.WireFrameFillMode : this.overrideRenderingFillMode ?? PP
      }
      setMaterialByID(PP) {
        return this.setMaterialById(PP)
      }
      static CreateRibbon(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(PP, JP, RP, AP, fP, sP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(PP, JP, RP, AP, fP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(PP, JP, RP, AP, fP, sP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(PP, JP, RP, AP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(PP, JP, RP, AP, fP, sP, SP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(PP, JP, RP, AP, fP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(PP, JP, RP, AP, fP, sP, SP, GP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(PP, JP, RP, AP, fP, sP, SP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(PP, JP, RP, AP, fP, sP, SP, GP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(PP, JP, RP, AP, fP, sP, SP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(PP, JP, RP, AP, fP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(PP, JP, RP, AP, fP, sP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(PP, JP, RP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(PP, JP, RP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(PP, JP, RP, AP, fP, sP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(PP, JP, RP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(PP) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    VP.FRONTSIDE = WP.b.FRONTSIDE, VP.BACKSIDE = WP.b.BACKSIDE, VP.DOUBLESIDE = WP.b.DOUBLESIDE, VP.DEFAULTSIDE = WP.b.DEFAULTSIDE, VP.NO_CAP = 0, VP.CAP_START = 1, VP.CAP_END = 2, VP.CAP_ALL = 3, VP.NO_FLIP = 0, VP.FLIP_TILE = 1, VP.ROTATE_TILE = 2, VP.FLIP_ROW = 3, VP.ROTATE_ROW = 4, VP.FLIP_N_ROTATE_TILE = 5, VP.FLIP_N_ROTATE_ROW = 6, VP.CENTER = 0, VP.LEFT = 1, VP.RIGHT = 2, VP.TOP = 3, VP.BOTTOM = 4, VP.INSTANCEDMESH_SORT_TRANSPARENT = !1, VP._GroundMeshParser = (PP, JP) => {
      throw (0, eP.m)("GroundMesh")
    }, VP._GoldbergMeshParser = (PP, JP) => {
      throw (0, eP.m)("GoldbergMesh")
    }, VP._LinesMeshParser = (PP, JP) => {
      throw (0, eP.m)("LinesMesh")
    }, VP._GreasedLineMeshParser = (PP, JP) => {
      throw (0, eP.m)("GreasedLineMesh")
    }, VP._GreasedLineRibbonMeshParser = (PP, JP) => {
      throw (0, eP.m)("GreasedLineRibbonMesh")
    }, VP._TrailMeshParser = (PP, JP) => {
      throw (0, eP.m)("TrailMesh")
    }, VP._GaussianSplattingMeshParser = (PP, JP) => {
      throw (0, eP.m)("GaussianSplattingMesh")
    }, VP._GaussianSplattingPartProxyMeshParser = (PP, JP) => {
      throw (0, eP.m)("GaussianSplattingPartProxyMesh")
    }, VP._GaussianSplattingCompoundMeshParser = (PP, JP) => {
      throw (0, eP.m)("GaussianSplattingCompoundMesh")
    };
    let EP = !1;

    function uP() {
      EP || (EP = !0, (0, qP.f)("BABYLON.Mesh", VP))
    }(AP = VP.prototype).VV ?? (AP.VV = (0, eP.j)("Mesh", "VV")), (fP = VP.prototype).simplify ?? (fP.simplify = (0, eP.j)("Mesh", "simplify")), (sP = VP.prototype).thinInstanceAdd ?? (sP.thinInstanceAdd = (0, eP.j)("Mesh", "thinInstanceAdd")), (SP = VP.prototype).thinInstanceAddSelf ?? (SP.thinInstanceAddSelf = (0, eP.j)("Mesh", "thinInstanceAddSelf")), (GP = VP.prototype).thinInstanceRegisterAttribute ?? (GP.thinInstanceRegisterAttribute = (0, eP.j)("Mesh", "thinInstanceRegisterAttribute")), (lP = VP.prototype).thinInstanceSetMatrixAt ?? (lP.thinInstanceSetMatrixAt = (0, eP.j)("Mesh", "thinInstanceSetMatrixAt")), (wP = VP.prototype).thinInstanceSetAttributeAt ?? (wP.thinInstanceSetAttributeAt = (0, eP.j)("Mesh", "thinInstanceSetAttributeAt")), (IP = VP.prototype).zAP ?? (IP.zAP = (0, eP.j)("Mesh", "zAP")), (gP = VP.prototype).thinInstanceGetWorldMatrices ?? (gP.thinInstanceGetWorldMatrices = (0, eP.j)("Mesh", "thinInstanceGetWorldMatrices")), (jP = VP.prototype).IAP ?? (jP.IAP = (0, eP.j)("Mesh", "IAP")), (vP = VP.prototype).thinInstancePartialBufferUpdate ?? (vP.thinInstancePartialBufferUpdate = (0, eP.j)("Mesh", "thinInstancePartialBufferUpdate")), (yP = VP.prototype).thinInstanceRefreshBoundingInfo ?? (yP.thinInstanceRefreshBoundingInfo = (0, eP.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (zP = VP.prototype).getEmittedParticleSystems ?? (zP.getEmittedParticleSystems = (0, eP.j)("Mesh", "getEmittedParticleSystems")), (pP = VP.prototype).getHierarchyEmittedParticleSystems ?? (pP.getHierarchyEmittedParticleSystems = (0, eP.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(VP.prototype, "edgesShareWithInstances") || Object.defineProperty(VP.prototype, "edgesShareWithInstances", (0, eP.h)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(VP.prototype, "wsP") || Object.defineProperty(VP.prototype, "wsP", (0, eP.h)("Mesh", "wsP")), Object.getOwnPropertyDescriptor(VP.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(VP.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, eP.h)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(VP.prototype, "bRP") || Object.defineProperty(VP.prototype, "bRP", (0, eP.h)("Mesh", "bRP"))
  },
  44969: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP
    });
    var AP = RP(44547),
      fP = RP(40968),
      sP = RP(44680),
      SP = RP(44430),
      GP = RP(41088),
      lP = RP(42702),
      wP = RP(44553),
      IP = RP(44964),
      gP = RP(44602),
      jP = RP(44846);
    class vP {}
    let yP = (() => {
      var PP;
      let JP, RP, yP, zP, pP = [];
      return PP = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, IP.f)(this._applyToCoroutine.bind(this)), this.uniqueId = PP._UniqueIdGenerator, PP._UniqueIdGenerator++
        }
        set(PP, JP) {
          switch (PP.length || lP.e.Warn(`Setting vertex data kind '${JP}' with an empty array`), JP) {
            case sP.k.PositionKind:
              this.positions = PP;
              break;
            case sP.k.NormalKind:
              this.normals = PP;
              break;
            case sP.k.TangentKind:
              this.tangents = PP;
              break;
            case sP.k.UVKind:
              this.uvs = PP;
              break;
            case sP.k.UV2Kind:
              this.uvs2 = PP;
              break;
            case sP.k.UV3Kind:
              this.uvs3 = PP;
              break;
            case sP.k.UV4Kind:
              this.uvs4 = PP;
              break;
            case sP.k.UV5Kind:
              this.uvs5 = PP;
              break;
            case sP.k.UV6Kind:
              this.uvs6 = PP;
              break;
            case sP.k.ColorKind:
              this.colors = PP;
              break;
            case sP.k.MatricesIndicesKind:
              this.matricesIndices = PP;
              break;
            case sP.k.MatricesWeightsKind:
              this.matricesWeights = PP;
              break;
            case sP.k.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = PP;
              break;
            case sP.k.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = PP
          }
        }
        applyToMesh(PP, JP) {
          return this._applyTo(PP, JP, !1), this
        }
        applyToGeometry(PP, JP) {
          return this._applyTo(PP, JP, !1), this
        }
        updateMesh(PP) {
          return this._update(PP), this
        }
        updateGeometry(PP) {
          return this._update(PP), this
        }* _applyToCoroutine(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (PP.setVerticesData(sP.k.PositionKind, this.positions, JP), RP && (yield)), this.normals && (PP.setVerticesData(sP.k.NormalKind, this.normals, JP), RP && (yield)), this.tangents && (PP.setVerticesData(sP.k.TangentKind, this.tangents, JP), RP && (yield)), this.uvs && (PP.setVerticesData(sP.k.UVKind, this.uvs, JP), RP && (yield)), this.uvs2 && (PP.setVerticesData(sP.k.UV2Kind, this.uvs2, JP), RP && (yield)), this.uvs3 && (PP.setVerticesData(sP.k.UV3Kind, this.uvs3, JP), RP && (yield)), this.uvs4 && (PP.setVerticesData(sP.k.UV4Kind, this.uvs4, JP), RP && (yield)), this.uvs5 && (PP.setVerticesData(sP.k.UV5Kind, this.uvs5, JP), RP && (yield)), this.uvs6 && (PP.setVerticesData(sP.k.UV6Kind, this.uvs6, JP), RP && (yield)), this.colors) {
            const AP = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            PP.setVerticesData(sP.k.ColorKind, this.colors, JP, AP), this.hasVertexAlpha && void 0 !== PP.hasVertexAlpha && (PP.hasVertexAlpha = !0), RP && (yield)
          }
          if (this.matricesIndices && (PP.setVerticesData(sP.k.MatricesIndicesKind, this.matricesIndices, JP), RP && (yield)), this.matricesWeights && (PP.setVerticesData(sP.k.MatricesWeightsKind, this.matricesWeights, JP), RP && (yield)), this.matricesIndicesExtra && (PP.setVerticesData(sP.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, JP), RP && (yield)), this.matricesWeightsExtra && (PP.setVerticesData(sP.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, JP), RP && (yield)), this.indices ? (PP.setIndices(this.indices, null, JP), RP && (yield)) : PP.setIndices([], null), PP.wW && this.materialInfos && this.materialInfos.length > 1) {
            const JP = PP;
            JP.wW = [];
            for (const PP of this.materialInfos) new jP.d(PP.materialIndex, PP.verticesStart, PP.verticesCount, PP.indexStart, PP.indexCount, JP)
          }
          return this
        }
        _update(PP, JP, RP) {
          return this.positions && PP.updateVerticesData(sP.k.PositionKind, this.positions, JP, RP), this.normals && PP.updateVerticesData(sP.k.NormalKind, this.normals, JP, RP), this.tangents && PP.updateVerticesData(sP.k.TangentKind, this.tangents, JP, RP), this.uvs && PP.updateVerticesData(sP.k.UVKind, this.uvs, JP, RP), this.uvs2 && PP.updateVerticesData(sP.k.UV2Kind, this.uvs2, JP, RP), this.uvs3 && PP.updateVerticesData(sP.k.UV3Kind, this.uvs3, JP, RP), this.uvs4 && PP.updateVerticesData(sP.k.UV4Kind, this.uvs4, JP, RP), this.uvs5 && PP.updateVerticesData(sP.k.UV5Kind, this.uvs5, JP, RP), this.uvs6 && PP.updateVerticesData(sP.k.UV6Kind, this.uvs6, JP, RP), this.colors && PP.updateVerticesData(sP.k.ColorKind, this.colors, JP, RP), this.matricesIndices && PP.updateVerticesData(sP.k.MatricesIndicesKind, this.matricesIndices, JP, RP), this.matricesWeights && PP.updateVerticesData(sP.k.MatricesWeightsKind, this.matricesWeights, JP, RP), this.matricesIndicesExtra && PP.updateVerticesData(sP.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, JP, RP), this.matricesWeightsExtra && PP.updateVerticesData(sP.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, JP, RP), this.indices && PP.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length;
          const sP = fP.m.Cy[0],
            SP = fP.m.Cy[1];
          for (let GP = RP; GP < RP + AP; GP += 3) fP.s.FromArrayToRef(PP, GP, sP), fP.s.TransformCoordinatesToRef(sP, JP, SP), PP[GP] = SP.x, PP[GP + 1] = SP.y, PP[GP + 2] = SP.z
        }
        static _TransformVector3Normals(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length;
          const sP = fP.m.Cy[0],
            SP = fP.m.Cy[1];
          for (let GP = RP; GP < RP + AP; GP += 3) fP.s.FromArrayToRef(PP, GP, sP), fP.s.TransformNormalToRef(sP, JP, SP), PP[GP] = SP.x, PP[GP + 1] = SP.y, PP[GP + 2] = SP.z
        }
        static _TransformVector4Normals(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length;
          const sP = fP.m.Vector4[0],
            SP = fP.m.Vector4[1];
          for (let GP = RP; GP < RP + AP; GP += 4) fP.v.FromArrayToRef(PP, GP, sP), fP.v.TransformNormalToRef(sP, JP, SP), PP[GP] = SP.x, PP[GP + 1] = SP.y, PP[GP + 2] = SP.z, PP[GP + 3] = SP.w
        }
        static _FlipFaces(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP.length;
          for (let AP = JP; AP < JP + RP; AP += 3) {
            const JP = PP[AP + 1];
            PP[AP + 1] = PP[AP + 2], PP[AP + 2] = JP
          }
        }
        transform(JP) {
          const RP = JP.determinant() < 0;
          return this.positions && PP._TransformVector3Coordinates(this.positions, JP), this.normals && PP._TransformVector3Normals(this.normals, JP), this.tangents && PP._TransformVector4Normals(this.tangents, JP), RP && this.indices && PP._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const JP = [];
          for (const RP of this.materialInfos) {
            const AP = new PP;
            if (this.positions && (AP.positions = this.positions.slice(3 * RP.verticesStart, 3 * (RP.verticesCount + RP.verticesStart))), this.normals && (AP.normals = this.normals.slice(3 * RP.verticesStart, 3 * (RP.verticesCount + RP.verticesStart))), this.tangents && (AP.tangents = this.tangents.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.colors && (AP.colors = this.colors.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.uvs && (AP.uvs = this.uvs.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.uvs2 && (AP.uvs2 = this.uvs2.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.uvs3 && (AP.uvs3 = this.uvs3.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.uvs4 && (AP.uvs4 = this.uvs4.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.uvs5 && (AP.uvs5 = this.uvs5.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.uvs6 && (AP.uvs6 = this.uvs6.slice(2 * RP.verticesStart, 2 * (RP.verticesCount + RP.verticesStart))), this.matricesIndices && (AP.matricesIndices = this.matricesIndices.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.matricesIndicesExtra && (AP.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.matricesWeights && (AP.matricesWeights = this.matricesWeights.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.matricesWeightsExtra && (AP.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * RP.verticesStart, 4 * (RP.verticesCount + RP.verticesStart))), this.indices) {
              AP.indices = [];
              for (let PP = RP.indexStart; PP < RP.indexStart + RP.indexCount; PP++) AP.indices.push(this.indices[PP] - RP.verticesStart)
            }
            const fP = new vP;
            fP.indexStart = 0, fP.indexCount = AP.indices ? AP.indices.length : 0, fP.materialIndex = RP.materialIndex, fP.verticesStart = 0, fP.verticesCount = (AP.positions ? AP.positions.length : 0) / 3, AP.materialInfos = [fP], JP.push(AP)
          }
          return JP
        }
        merge(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const sP = Array.isArray(PP) ? PP.map((PP => ({
            vertexData: PP
          }))) : [{
            vertexData: PP
          }];
          return (0, IP.k)(this._mergeCoroutine(void 0, sP, JP, !1, RP, AP, fP))
        }* _mergeCoroutine(JP, RP) {
          let AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            fP = arguments.length > 3 ? arguments[3] : void 0,
            SP = arguments.length > 4 ? arguments[4] : void 0,
            GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            lP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let wP = RP.map((PP => PP.vertexData)),
            IP = this;
          if (lP)
            for (const PP of wP) PP && (PP._validate(), !this.normals && PP.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && PP.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && PP.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && PP.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && PP.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && PP.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && PP.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && PP.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && PP.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && PP.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && PP.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && PP.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && PP.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const PP of wP)
            if (PP)
              if (lP) this.normals && !PP.normals && (PP.normals = new Float32Array(PP.positions.length)), this.tangents && !PP.tangents && (PP.tangents = new Float32Array(PP.positions.length / 3 * 4)), this.uvs && !PP.uvs && (PP.uvs = new Float32Array(PP.positions.length / 3 * 2)), this.uvs2 && !PP.uvs2 && (PP.uvs2 = new Float32Array(PP.positions.length / 3 * 2)), this.uvs3 && !PP.uvs3 && (PP.uvs3 = new Float32Array(PP.positions.length / 3 * 2)), this.uvs4 && !PP.uvs4 && (PP.uvs4 = new Float32Array(PP.positions.length / 3 * 2)), this.uvs5 && !PP.uvs5 && (PP.uvs5 = new Float32Array(PP.positions.length / 3 * 2)), this.uvs6 && !PP.uvs6 && (PP.uvs6 = new Float32Array(PP.positions.length / 3 * 2)), this.colors && !PP.colors && (PP.colors = new Float32Array(PP.positions.length / 3 * 4), PP.colors.fill(1)), this.matricesIndices && !PP.matricesIndices && (PP.matricesIndices = new Float32Array(PP.positions.length / 3 * 4)), this.matricesWeights && !PP.matricesWeights && (PP.matricesWeights = new Float32Array(PP.positions.length / 3 * 4)), this.matricesIndicesExtra && !PP.matricesIndicesExtra && (PP.matricesIndicesExtra = new Float32Array(PP.positions.length / 3 * 4)), this.matricesWeightsExtra && !PP.matricesWeightsExtra && (PP.matricesWeightsExtra = new Float32Array(PP.positions.length / 3 * 4));
              else if (PP._validate(), !this.normals !== !PP.normals || !this.tangents !== !PP.tangents || !this.uvs !== !PP.uvs || !this.uvs2 !== !PP.uvs2 || !this.uvs3 !== !PP.uvs3 || !this.uvs4 !== !PP.uvs4 || !this.uvs5 !== !PP.uvs5 || !this.uvs6 !== !PP.uvs6 || !this.colors !== !PP.colors || !this.matricesIndices !== !PP.matricesIndices || !this.matricesWeights !== !PP.matricesWeights || !this.matricesIndicesExtra !== !PP.matricesIndicesExtra || !this.matricesWeightsExtra !== !PP.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (GP) {
            let PP, AP = 0,
              fP = 0;
            const sP = [];
            let SP = null;
            const GP = [];
            for (const RP of this.splitBasedOnMaterialID()) GP.push({
              vertexData: RP,
              transform: JP
            });
            for (const JP of RP)
              if (JP.vertexData)
                for (const PP of JP.vertexData.splitBasedOnMaterialID()) GP.push({
                  vertexData: PP,
                  transform: JP.transform
                });
            GP.sort(((PP, JP) => {
              const RP = PP.vertexData.materialInfos ? PP.vertexData.materialInfos[0].materialIndex : 0,
                AP = JP.vertexData.materialInfos ? JP.vertexData.materialInfos[0].materialIndex : 0;
              return RP > AP ? 1 : RP === AP ? 0 : -1
            }));
            for (const JP of GP) {
              const RP = JP.vertexData;
              if (PP = RP.materialInfos ? RP.materialInfos[0].materialIndex : 0, SP && SP.materialIndex === PP) SP.indexCount += RP.indices.length, SP.verticesCount += RP.positions.length / 3;
              else {
                const JP = new vP;
                JP.materialIndex = PP, JP.indexStart = AP, JP.indexCount = RP.indices.length, JP.verticesStart = fP, JP.verticesCount = RP.positions.length / 3, sP.push(JP), SP = JP
              }
              AP += RP.indices.length, fP += RP.positions.length / 3
            }
            const lP = GP.splice(0, 1)[0];
            IP = lP.vertexData, JP = lP.transform, wP = GP.map((PP => PP.vertexData)), RP = GP, this.materialInfos = sP
          }
          const gP = wP.reduce(((PP, JP) => PP + (JP.indices?.length ?? 0)), IP.indices?.length ?? 0);
          let jP = SP || wP.some((PP => PP.indices === IP.indices)) ? IP.indices?.slice() : IP.indices;
          if (gP > 0) {
            let sP = jP?.length ?? 0;
            if (jP || (jP = new Array(gP)), jP.length !== gP) {
              if (Array.isArray(jP)) jP.length = gP;
              else {
                const PP = AP || jP instanceof Uint32Array ? new Uint32Array(gP) : new Uint16Array(gP);
                PP.set(jP), jP = PP
              }
              JP && JP.determinant() < 0 && PP._FlipFaces(jP, 0, sP)
            }
            let SP = IP.positions ? IP.positions.length / 3 : 0;
            for (const {
                vertexData: JP,
                transform: AP
              }
              of RP)
              if (JP.indices) {
                for (let PP = 0; PP < JP.indices.length; PP++) jP[sP + PP] = JP.indices[PP] + SP;
                AP && AP.determinant() < 0 && PP._FlipFaces(jP, sP, JP.indices.length), SP += JP.positions.length / 3, sP += JP.indices.length, fP && (yield)
              }
          }
          return this.indices = jP, this.positions = PP._MergeElement(sP.k.PositionKind, IP.positions, JP, RP.map((PP => [PP.vertexData.positions, PP.transform]))), fP && (yield), IP.normals && (this.normals = PP._MergeElement(sP.k.NormalKind, IP.normals, JP, RP.map((PP => [PP.vertexData.normals, PP.transform]))), fP && (yield)), IP.tangents && (this.tangents = PP._MergeElement(sP.k.TangentKind, IP.tangents, JP, RP.map((PP => [PP.vertexData.tangents, PP.transform]))), fP && (yield)), IP.uvs && (this.uvs = PP._MergeElement(sP.k.UVKind, IP.uvs, JP, RP.map((PP => [PP.vertexData.uvs, PP.transform]))), fP && (yield)), IP.uvs2 && (this.uvs2 = PP._MergeElement(sP.k.UV2Kind, IP.uvs2, JP, RP.map((PP => [PP.vertexData.uvs2, PP.transform]))), fP && (yield)), IP.uvs3 && (this.uvs3 = PP._MergeElement(sP.k.UV3Kind, IP.uvs3, JP, RP.map((PP => [PP.vertexData.uvs3, PP.transform]))), fP && (yield)), IP.uvs4 && (this.uvs4 = PP._MergeElement(sP.k.UV4Kind, IP.uvs4, JP, RP.map((PP => [PP.vertexData.uvs4, PP.transform]))), fP && (yield)), IP.uvs5 && (this.uvs5 = PP._MergeElement(sP.k.UV5Kind, IP.uvs5, JP, RP.map((PP => [PP.vertexData.uvs5, PP.transform]))), fP && (yield)), IP.uvs6 && (this.uvs6 = PP._MergeElement(sP.k.UV6Kind, IP.uvs6, JP, RP.map((PP => [PP.vertexData.uvs6, PP.transform]))), fP && (yield)), IP.colors && (this.colors = PP._MergeElement(sP.k.ColorKind, IP.colors, JP, RP.map((PP => [PP.vertexData.colors, PP.transform]))), (void 0 !== IP.hasVertexAlpha || RP.some((PP => void 0 !== PP.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = IP.hasVertexAlpha || RP.some((PP => PP.vertexData.hasVertexAlpha))), fP && (yield)), IP.matricesIndices && (this.matricesIndices = PP._MergeElement(sP.k.MatricesIndicesKind, IP.matricesIndices, JP, RP.map((PP => [PP.vertexData.matricesIndices, PP.transform]))), fP && (yield)), IP.matricesWeights && (this.matricesWeights = PP._MergeElement(sP.k.MatricesWeightsKind, IP.matricesWeights, JP, RP.map((PP => [PP.vertexData.matricesWeights, PP.transform]))), fP && (yield)), IP.matricesIndicesExtra && (this.matricesIndicesExtra = PP._MergeElement(sP.k.MatricesIndicesExtraKind, IP.matricesIndicesExtra, JP, RP.map((PP => [PP.vertexData.matricesIndicesExtra, PP.transform]))), fP && (yield)), IP.matricesWeightsExtra && (this.matricesWeightsExtra = PP._MergeElement(sP.k.MatricesWeightsExtraKind, IP.matricesWeightsExtra, JP, RP.map((PP => [PP.vertexData.matricesWeightsExtra, PP.transform])))), this
        }
        static _MergeElement(JP, RP, AP, fP) {
          const SP = fP.filter((PP => null !== PP[0] && void 0 !== PP[0]));
          if (!RP && 0 == SP.length) return RP;
          if (!RP) return this._MergeElement(JP, SP[0][0], SP[0][1], SP.slice(1));
          const GP = SP.reduce(((PP, JP) => PP + JP[0].length), RP.length),
            lP = JP === sP.k.PositionKind ? PP._TransformVector3Coordinates : JP === sP.k.NormalKind ? PP._TransformVector3Normals : JP === sP.k.TangentKind ? PP._TransformVector4Normals : () => {};
          if (RP instanceof Float32Array) {
            const PP = new Float32Array(GP);
            PP.set(RP), AP && lP(PP, AP, 0, RP.length);
            let JP = RP.length;
            for (const [RP, AP] of SP) PP.set(RP, JP), AP && lP(PP, AP, JP, RP.length), JP += RP.length;
            return PP
          } {
            const PP = new Array(GP);
            for (let AP = 0; AP < RP.length; AP++) PP[AP] = RP[AP];
            AP && lP(PP, AP, 0, RP.length);
            let JP = RP.length;
            for (const [RP, AP] of SP) {
              for (let AP = 0; AP < RP.length; AP++) PP[JP + AP] = RP[AP];
              AP && lP(PP, AP, JP, RP.length), JP += RP.length
            }
            return PP
          }
        }
        _validate() {
          if (!this.positions) throw new gP.l("Positions are required", gP.h.MeshInvalidPositionsError);
          const PP = (PP, JP) => {
              const RP = (0, sP.h)(PP);
              if (JP.length % RP !== 0) throw new Error("The " + PP + "s array count must be a multiple of " + RP);
              return JP.length / RP
            },
            JP = PP(sP.k.PositionKind, this.positions),
            RP = (RP, AP) => {
              const fP = PP(RP, AP);
              if (fP !== JP) throw new Error("The " + RP + "s element count (" + fP + ") does not match the positions count (" + JP + ")")
            };
          this.normals && RP(sP.k.NormalKind, this.normals), this.tangents && RP(sP.k.TangentKind, this.tangents), this.uvs && RP(sP.k.UVKind, this.uvs), this.uvs2 && RP(sP.k.UV2Kind, this.uvs2), this.uvs3 && RP(sP.k.UV3Kind, this.uvs3), this.uvs4 && RP(sP.k.UV4Kind, this.uvs4), this.uvs5 && RP(sP.k.UV5Kind, this.uvs5), this.uvs6 && RP(sP.k.UV6Kind, this.uvs6), this.colors && RP(sP.k.ColorKind, this.colors), this.matricesIndices && RP(sP.k.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && RP(sP.k.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && RP(sP.k.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && RP(sP.k.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const JP = this.serialize();
          return PP.Parse(JP)
        }
        serialize() {
          const PP = {};
          if (this.positions && (PP.positions = Array.from(this.positions)), this.normals && (PP.normals = Array.from(this.normals)), this.tangents && (PP.tangents = Array.from(this.tangents)), this.uvs && (PP.uvs = Array.from(this.uvs)), this.uvs2 && (PP.uvs2 = Array.from(this.uvs2)), this.uvs3 && (PP.uvs3 = Array.from(this.uvs3)), this.uvs4 && (PP.uvs4 = Array.from(this.uvs4)), this.uvs5 && (PP.uvs5 = Array.from(this.uvs5)), this.uvs6 && (PP.uvs6 = Array.from(this.uvs6)), this.colors && (PP.colors = Array.from(this.colors), PP.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (PP.matricesIndices = Array.from(this.matricesIndices), PP.matricesIndicesExpanded = !0), this.matricesWeights && (PP.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (PP.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), PP.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (PP.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), PP.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            PP.materialInfos = [];
            for (const JP of this.materialInfos) {
              const RP = {
                indexStart: JP.indexStart,
                indexCount: JP.indexCount,
                materialIndex: JP.materialIndex,
                verticesStart: JP.verticesStart,
                verticesCount: JP.verticesCount
              };
              PP.materialInfos.push(RP)
            }
          }
          return PP
        }
        static ExtractFromMesh(JP, RP, AP) {
          return PP._ExtractFrom(JP, RP, AP)
        }
        static ExtractFromGeometry(JP, RP, AP) {
          return PP._ExtractFrom(JP, RP, AP)
        }
        static _ExtractFrom(JP, RP, AP) {
          const fP = new PP;
          if (JP.isVerticesDataPresent(sP.k.PositionKind) && (fP.positions = JP.getVerticesData(sP.k.PositionKind, RP, AP)), JP.isVerticesDataPresent(sP.k.NormalKind) && (fP.normals = JP.getVerticesData(sP.k.NormalKind, RP, AP)), JP.isVerticesDataPresent(sP.k.TangentKind) && (fP.tangents = JP.getVerticesData(sP.k.TangentKind, RP, AP)), JP.isVerticesDataPresent(sP.k.UVKind) && (fP.uvs = JP.getVerticesData(sP.k.UVKind, RP, AP)), JP.isVerticesDataPresent(sP.k.UV2Kind) && (fP.uvs2 = JP.getVerticesData(sP.k.UV2Kind, RP, AP)), JP.isVerticesDataPresent(sP.k.UV3Kind) && (fP.uvs3 = JP.getVerticesData(sP.k.UV3Kind, RP, AP)), JP.isVerticesDataPresent(sP.k.UV4Kind) && (fP.uvs4 = JP.getVerticesData(sP.k.UV4Kind, RP, AP)), JP.isVerticesDataPresent(sP.k.UV5Kind) && (fP.uvs5 = JP.getVerticesData(sP.k.UV5Kind, RP, AP)), JP.isVerticesDataPresent(sP.k.UV6Kind) && (fP.uvs6 = JP.getVerticesData(sP.k.UV6Kind, RP, AP)), JP.isVerticesDataPresent(sP.k.ColorKind)) {
            const PP = JP.geometry || JP,
              SP = PP.getVertexBuffer(sP.k.ColorKind),
              GP = PP.getVerticesData(sP.k.ColorKind, RP, AP);
            if (3 === SP.getSize()) {
              const PP = new Float32Array(4 * GP.length / 3);
              for (let JP = 0, RP = 0; JP < GP.length; JP += 3, RP += 4) PP[RP] = GP[JP], PP[RP + 1] = GP[JP + 1], PP[RP + 2] = GP[JP + 2], PP[RP + 3] = 1;
              fP.colors = PP
            } else {
              if (4 !== SP.getSize()) throw new Error(`Unexpected number of color components: ${SP.getSize()}`);
              fP.colors = GP
            }
          }
          return JP.isVerticesDataPresent(sP.k.MatricesIndicesKind) && (fP.matricesIndices = JP.getVerticesData(sP.k.MatricesIndicesKind, RP, AP)), JP.isVerticesDataPresent(sP.k.MatricesWeightsKind) && (fP.matricesWeights = JP.getVerticesData(sP.k.MatricesWeightsKind, RP, AP)), JP.isVerticesDataPresent(sP.k.MatricesIndicesExtraKind) && (fP.matricesIndicesExtra = JP.getVerticesData(sP.k.MatricesIndicesExtraKind, RP, AP)), JP.isVerticesDataPresent(sP.k.MatricesWeightsExtraKind) && (fP.matricesWeightsExtra = JP.getVerticesData(sP.k.MatricesWeightsExtraKind, RP, AP)), fP.indices = JP.SGP(RP, AP), fP
        }
        static CreateRibbon(PP) {
          throw (0, SP.m)("ribbonBuilder")
        }
        static CreateBox(PP) {
          throw (0, SP.m)("boxBuilder")
        }
        static CreateTiledBox(PP) {
          throw (0, SP.m)("tiledBoxBuilder")
        }
        static CreateTiledPlane(PP) {
          throw (0, SP.m)("tiledPlaneBuilder")
        }
        static CreateSphere(PP) {
          throw (0, SP.m)("sphereBuilder")
        }
        static CreateCylinder(PP) {
          throw (0, SP.m)("cylinderBuilder")
        }
        static CreateTorus(PP) {
          throw (0, SP.m)("torusBuilder")
        }
        static CreateLineSystem(PP) {
          throw (0, SP.m)("linesBuilder")
        }
        static CreateDashedLines(PP) {
          throw (0, SP.m)("linesBuilder")
        }
        static CreateGround(PP) {
          throw (0, SP.m)("groundBuilder")
        }
        static CreateTiledGround(PP) {
          throw (0, SP.m)("groundBuilder")
        }
        static CreateGroundFromHeightMap(PP) {
          throw (0, SP.m)("groundBuilder")
        }
        static CreatePlane(PP) {
          throw (0, SP.m)("planeBuilder")
        }
        static CreateDisc(PP) {
          throw (0, SP.m)("discBuilder")
        }
        static CreatePolygon(PP, JP, RP, AP, fP, sP, GP) {
          throw (0, SP.m)("polygonBuilder")
        }
        static CreateIcoSphere(PP) {
          throw (0, SP.m)("icoSphereBuilder")
        }
        static CreatePolyhedron(PP) {
          throw (0, SP.m)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || fP.s.Up();
          throw (0, SP.m)("capsuleBuilder")
        }
        static CreateTorusKnot(PP) {
          throw (0, SP.m)("torusKnotBuilder")
        }
        static ComputeNormals(PP, JP, RP, AP) {
          let sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP = !1,
            YP = !1,
            iP = !1,
            WP = !1,
            mP = 1,
            OP = 0,
            rP = null;
          AP && (aP = !!AP.facetNormals, YP = !!AP.facetPositions, iP = !!AP.facetPartitioning, mP = !0 === AP.useRightHandedSystem ? -1 : 1, OP = AP.ratio || 0, WP = !!AP.depthSort, rP = AP.distanceTo, WP && void 0 === rP && (rP = fP.s.Zero()));
          let XP = 0,
            oP = 0,
            NP = 0,
            cP = 0;
          for (iP && AP && AP.bbSize && (XP = AP.subDiv.X * OP / AP.bbSize.x, oP = AP.subDiv.Y * OP / AP.bbSize.y, NP = AP.subDiv.Z * OP / AP.bbSize.z, cP = AP.subDiv.max * AP.subDiv.max, AP.facetPartitioning.length = 0), sP = 0; sP < PP.length; sP++) RP[sP] = 0;
          const FP = JP.length / 3 | 0;
          for (sP = 0; sP < FP; sP++) {
            if (pP = 3 * JP[3 * sP], xP = pP + 1, LP = pP + 2, HP = 3 * JP[3 * sP + 1], ZP = HP + 1, nP = HP + 2, DP = 3 * JP[3 * sP + 2], TP = DP + 1, hP = DP + 2, SP = PP[pP] - PP[HP], GP = PP[xP] - PP[ZP], lP = PP[LP] - PP[nP], wP = PP[DP] - PP[HP], IP = PP[TP] - PP[ZP], gP = PP[hP] - PP[nP], jP = mP * (GP * gP - lP * IP), vP = mP * (lP * wP - SP * gP), yP = mP * (SP * IP - GP * wP), zP = Math.sqrt(jP * jP + vP * vP + yP * yP), zP = 0 === zP ? 1 : zP, jP /= zP, vP /= zP, yP /= zP, aP && AP && (AP.facetNormals[sP].x = jP, AP.facetNormals[sP].y = vP, AP.facetNormals[sP].z = yP), YP && AP && (AP.facetPositions[sP].x = (PP[pP] + PP[HP] + PP[DP]) / 3, AP.facetPositions[sP].y = (PP[xP] + PP[ZP] + PP[TP]) / 3, AP.facetPositions[sP].z = (PP[LP] + PP[nP] + PP[hP]) / 3), iP && AP) {
              const JP = Math.floor((AP.facetPositions[sP].x - AP.bInfo.minimum.x * OP) * XP),
                RP = Math.floor((AP.facetPositions[sP].y - AP.bInfo.minimum.y * OP) * oP),
                fP = Math.floor((AP.facetPositions[sP].z - AP.bInfo.minimum.z * OP) * NP),
                SP = Math.floor((PP[pP] - AP.bInfo.minimum.x * OP) * XP),
                GP = Math.floor((PP[xP] - AP.bInfo.minimum.y * OP) * oP),
                lP = Math.floor((PP[LP] - AP.bInfo.minimum.z * OP) * NP),
                wP = Math.floor((PP[HP] - AP.bInfo.minimum.x * OP) * XP),
                IP = Math.floor((PP[ZP] - AP.bInfo.minimum.y * OP) * oP),
                gP = Math.floor((PP[nP] - AP.bInfo.minimum.z * OP) * NP),
                jP = Math.floor((PP[DP] - AP.bInfo.minimum.x * OP) * XP),
                vP = Math.floor((PP[TP] - AP.bInfo.minimum.y * OP) * oP),
                yP = Math.floor((PP[hP] - AP.bInfo.minimum.z * OP) * NP),
                zP = SP + AP.subDiv.max * GP + cP * lP,
                aP = wP + AP.subDiv.max * IP + cP * gP,
                YP = jP + AP.subDiv.max * vP + cP * yP,
                iP = JP + AP.subDiv.max * RP + cP * fP;
              AP.facetPartitioning[iP] = AP.facetPartitioning[iP] ? AP.facetPartitioning[iP] : [], AP.facetPartitioning[zP] = AP.facetPartitioning[zP] ? AP.facetPartitioning[zP] : [], AP.facetPartitioning[aP] = AP.facetPartitioning[aP] ? AP.facetPartitioning[aP] : [], AP.facetPartitioning[YP] = AP.facetPartitioning[YP] ? AP.facetPartitioning[YP] : [], AP.facetPartitioning[zP].push(sP), aP != zP && AP.facetPartitioning[aP].push(sP), YP != aP && YP != zP && AP.facetPartitioning[YP].push(sP), iP != zP && iP != aP && iP != YP && AP.facetPartitioning[iP].push(sP)
            }
            if (WP && AP && AP.facetPositions) {
              const PP = AP.depthSortedFacets[sP];
              PP.ind = 3 * sP, PP.sqDistance = fP.s.DistanceSquared(AP.facetPositions[sP], rP)
            }
            RP[pP] += jP, RP[xP] += vP, RP[LP] += yP, RP[HP] += jP, RP[ZP] += vP, RP[nP] += yP, RP[DP] += jP, RP[TP] += vP, RP[hP] += yP
          }
          for (sP = 0; sP < RP.length / 3; sP++) jP = RP[3 * sP], vP = RP[3 * sP + 1], yP = RP[3 * sP + 2], zP = Math.sqrt(jP * jP + vP * vP + yP * yP), zP = 0 === zP ? 1 : zP, jP /= zP, vP /= zP, yP /= zP, RP[3 * sP] = jP, RP[3 * sP + 1] = vP, RP[3 * sP + 2] = yP
        }
        static _ComputeSides(JP, RP, AP, sP, SP, GP, lP) {
          const wP = AP.length,
            IP = sP.length;
          let gP, jP;
          switch (JP = JP || PP.DEFAULTSIDE) {
            case PP.FRONTSIDE:
              break;
            case PP.BACKSIDE:
              for (gP = 0; gP < wP; gP += 3) {
                const PP = AP[gP];
                AP[gP] = AP[gP + 2], AP[gP + 2] = PP
              }
              for (jP = 0; jP < IP; jP++) sP[jP] = -sP[jP];
              break;
            case PP.DOUBLESIDE: {
              const PP = RP.length,
                JP = PP / 3;
              for (let AP = 0; AP < PP; AP++) RP[PP + AP] = RP[AP];
              for (gP = 0; gP < wP; gP += 3) AP[gP + wP] = AP[gP + 2] + JP, AP[gP + 1 + wP] = AP[gP + 1] + JP, AP[gP + 2 + wP] = AP[gP] + JP;
              for (jP = 0; jP < IP; jP++) sP[IP + jP] = -sP[jP];
              const vP = SP.length;
              let yP;
              for (yP = 0; yP < vP; yP++) SP[yP + vP] = SP[yP];
              for (GP = GP || new fP.v(0, 0, 1, 1), lP = lP || new fP.v(0, 0, 1, 1), yP = 0, gP = 0; gP < vP / 2; gP++) SP[yP] = GP.x + (GP.z - GP.x) * SP[yP], SP[yP + 1] = GP.y + (GP.w - GP.y) * SP[yP + 1], SP[yP + vP] = lP.x + (lP.z - lP.x) * SP[yP + vP], SP[yP + vP + 1] = lP.y + (lP.w - lP.y) * SP[yP + vP + 1], yP += 2;
              break
            }
          }
        }
        static Parse(JP) {
          const RP = new PP,
            AP = JP.positions;
          AP && RP.set(AP, sP.k.PositionKind);
          const fP = JP.normals;
          fP && RP.set(fP, sP.k.NormalKind);
          const SP = JP.tangents;
          SP && RP.set(SP, sP.k.TangentKind);
          const lP = JP.uvs;
          lP && RP.set(lP, sP.k.UVKind);
          const wP = JP.uvs2;
          wP && RP.set(wP, sP.k.UV2Kind);
          const IP = JP.uvs3;
          IP && RP.set(IP, sP.k.UV3Kind);
          const gP = JP.uvs4;
          gP && RP.set(gP, sP.k.UV4Kind);
          const jP = JP.uvs5;
          jP && RP.set(jP, sP.k.UV5Kind);
          const yP = JP.uvs6;
          yP && RP.set(yP, sP.k.UV6Kind);
          const zP = JP.colors;
          zP && (RP.set(GP.g.CheckColors4(zP, AP.length / 3), sP.k.ColorKind), void 0 !== JP.hasVertexAlpha && (RP.hasVertexAlpha = JP.hasVertexAlpha));
          const pP = JP.matricesIndices;
          pP && RP.set(pP, sP.k.MatricesIndicesKind);
          const xP = JP.matricesWeights;
          xP && RP.set(xP, sP.k.MatricesWeightsKind);
          const LP = JP.indices;
          LP && (RP.indices = LP);
          const HP = JP.materialInfos;
          if (HP) {
            RP.materialInfos = [];
            for (const PP of HP) {
              const JP = new vP;
              JP.indexCount = PP.indexCount, JP.indexStart = PP.indexStart, JP.verticesCount = PP.verticesCount, JP.verticesStart = PP.verticesStart, JP.materialIndex = PP.materialIndex, RP.materialInfos.push(JP)
            }
          }
          return RP
        }
        static ImportVertexData(JP, RP) {
          const AP = PP.Parse(JP);
          RP.setAllVerticesData(AP, JP.updatable)
        }
      }, (() => {
        const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [wP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], RP = [wP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], yP = [wP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], zP = [wP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, AP.j)(PP, null, JP, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: PP => "_TransformVector3Coordinates" in PP,
            get: PP => PP._TransformVector3Coordinates
          },
          metadata: fP
        }, null, pP), (0, AP.j)(PP, null, RP, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: PP => "_TransformVector3Normals" in PP,
            get: PP => PP._TransformVector3Normals
          },
          metadata: fP
        }, null, pP), (0, AP.j)(PP, null, yP, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: PP => "_TransformVector4Normals" in PP,
            get: PP => PP._TransformVector4Normals
          },
          metadata: fP
        }, null, pP), (0, AP.j)(PP, null, zP, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: PP => "_FlipFaces" in PP,
            get: PP => PP._FlipFaces
          },
          metadata: fP
        }, null, pP), fP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fP
        })
      })(), PP.FRONTSIDE = ((0, AP.l)(PP, pP), 0), PP.BACKSIDE = 1, PP.DOUBLESIDE = 2, PP.DEFAULTSIDE = 0, PP._UniqueIdGenerator = 0, PP
    })()
  },
  45029: (PP, JP, RP) => {
    var AP = RP(40968),
      fP = RP(42702),
      sP = RP(44857),
      SP = RP(44955),
      GP = RP(44680);
    const lP = "bakedVertexAnimationSettingsInstanced";

    function wP(PP) {
      const JP = PP.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return JP instanceof Float32Array || JP instanceof Uint16Array
    }

    function IP(PP, JP, RP, AP) {
      RP.BRP(Number.POSITIVE_INFINITY), AP.BRP(Number.NEGATIVE_INFINITY);
      for (let fP = 0; fP < 3 * JP; fP += 3) {
        const JP = PP[fP],
          sP = PP[fP + 1],
          SP = PP[fP + 2];
        JP < RP.x && (RP.x = JP), sP < RP.y && (RP.y = sP), SP < RP.z && (RP.z = SP), JP > AP.x && (AP.x = JP), sP > AP.y && (AP.y = sP), SP > AP.z && (AP.z = SP)
      }
    }

    function gP(PP, JP, RP) {
      RP && (PP.x -= PP.x * RP.x + RP.y, PP.y -= PP.y * RP.x + RP.y, PP.z -= PP.z * RP.x + RP.y, JP.x += JP.x * RP.x + RP.y, JP.y += JP.y * RP.x + RP.y, JP.z += JP.z * RP.x + RP.y)
    }

    function jP(PP, JP, RP, fP, sP) {
      const SP = AP.m.Cy[7],
        GP = AP.m.Cy[8];
      for (let lP = 0; lP < 2; ++lP)
        for (let wP = 0; wP < 2; ++wP)
          for (let IP = 0; IP < 2; ++IP) SP.set(lP ? JP.x : PP.x, wP ? JP.y : PP.y, IP ? JP.z : PP.z), AP.s.TransformCoordinatesToRef(SP, RP, GP), fP.minimizeInPlace(GP), sP.maximizeInPlace(GP)
    }

    function vP(PP, JP, RP, fP, sP) {
      const SP = AP.m.Cy[7];
      for (let GP = 0; GP < 3 * JP; GP += 3) AP.s.TransformCoordinatesFromFloatsToRef(PP[GP], PP[GP + 1], PP[GP + 2], RP, SP), fP.minimizeInPlace(SP), sP.maximizeInPlace(SP)
    }
    let yP = !1;
    yP || (yP = !0, SP.c.prototype.thinInstanceAdd = function(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.YM().Ky().getCaps().instancedArrays) return fP.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(PP) ? PP.length : 1);
      const RP = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(PP))
        for (let AP = 0; AP < PP.length; ++AP) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, PP[AP], AP === PP.length - 1 && JP);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, PP, JP);
      return RP
    }, SP.c.prototype.thinInstanceAddSelf = function() {
      let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(AP.d.IdentityReadOnly, PP)
    }, SP.c.prototype.thinInstanceRegisterAttribute = function(PP, JP) {
      PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), this.removeVerticesData(PP), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[PP] = JP, this._userThinInstanceBuffersStorage.sizes[PP] = JP * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[PP] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[PP]), this._userThinInstanceBuffersStorage.vertexBuffers[PP] = new GP.k(this.Ky(), this._userThinInstanceBuffersStorage.data[PP], PP, !0, !1, JP, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[PP])
    }, SP.c.prototype.thinInstanceSetMatrixAt = function(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || PP >= this._thinInstanceDataStorage.instancesCount) return !1;
      const AP = this._thinInstanceDataStorage.matrixData;
      return JP.copyToArray(AP, 16 * PP), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[PP] = JP), RP && (this.IAP("matrix"), this.Uy || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, SP.c.prototype.thinInstanceSetAttributeAt = function(PP, JP, RP) {
      let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[PP] || JP >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(PP, 0), this._userThinInstanceBuffersStorage.data[PP].set(RP, JP * this._userThinInstanceBuffersStorage.strides[PP]), AP && this.IAP(PP), !0)
    }, Object.defineProperty(SP.c.prototype, "bRP", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(PP) {
        const JP = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        PP <= (JP ? JP.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = PP)
      },
      enumerable: !0,
      configurable: !0
    }), SP.c.prototype._thinInstanceCreateMatrixBuffer = function(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const AP = new GP.c(this.Ky(), JP, !RP, 16, !1, !0);
      for (let fP = 0; fP < 4; fP++) this.setVerticesBuffer(AP.createVertexBuffer(PP + fP, 4 * fP, 4));
      return AP
    }, SP.c.prototype.zAP = function(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (RP = RP || 16, "matrix" === PP) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = JP ? JP.length : 32 * RP, this._thinInstanceDataStorage.matrixData = JP, this._thinInstanceDataStorage.worldMatrices = null, null !== JP ? (this._thinInstanceDataStorage.instancesCount = JP.length / RP, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", JP, AP), this.Uy || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.Uy || this.refreshBoundingInfo());
      else if ("previousMatrix" === PP) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = JP, null !== JP && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", JP, AP));
      else if ("splatIndex" === PP && JP) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = JP.length / RP, this._userThinInstanceBuffersStorage.data[PP] = JP, this._userThinInstanceBuffersStorage.strides[PP] = RP, this._userThinInstanceBuffersStorage.sizes[PP] = JP.length;
        const AP = new GP.c(this.Ky(), JP, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = AP;
        for (let JP = 0; JP < 4; JP++) this.setVerticesBuffer(AP.createVertexBuffer(PP + JP, 4 * JP, 4))
      } else PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), null === JP ? this._userThinInstanceBuffersStorage?.data[PP] && (this.removeVerticesData(PP), delete this._userThinInstanceBuffersStorage.data[PP], delete this._userThinInstanceBuffersStorage.strides[PP], delete this._userThinInstanceBuffersStorage.sizes[PP], delete this._userThinInstanceBuffersStorage.vertexBuffers[PP]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[PP] = JP, this._userThinInstanceBuffersStorage.strides[PP] = RP, this._userThinInstanceBuffersStorage.sizes[PP] = JP.length, this._userThinInstanceBuffersStorage.vertexBuffers[PP] = new GP.k(this.Ky(), JP, PP, !AP, !1, RP, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[PP]))
    }, SP.c.prototype.IAP = function(PP) {
      "matrix" === PP ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(PP), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === PP ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(PP), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === PP ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[PP], 0, this._thinInstanceDataStorage.instancesCount) : (PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[PP] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[PP].isUpdatable() && this._thinInstanceRecreateBuffer(PP), this._userThinInstanceBuffersStorage.vertexBuffers[PP].updateDirectly(this._userThinInstanceBuffersStorage.data[PP], 0)))
    }, SP.c.prototype.thinInstancePartialBufferUpdate = function(PP, JP, RP) {
      if ("matrix" === PP) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof JP ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * RP * Float32Array.BYTES_PER_ELEMENT, 16 * JP), 16 * RP) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(JP, RP));
      else if (PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[PP]) {
        const AP = this._userThinInstanceBuffersStorage.vertexBuffers[PP];
        if ("number" === typeof JP) {
          const AP = new Float32Array(this._userThinInstanceBuffersStorage.data[PP].buffer, this._userThinInstanceBuffersStorage.data[PP].byteOffset + RP * this._userThinInstanceBuffersStorage.strides[PP] * Float32Array.BYTES_PER_ELEMENT, JP * this._userThinInstanceBuffersStorage.strides[PP]);
          this._userThinInstanceBuffersStorage.vertexBuffers[PP].updateDirectly(AP, RP * this._userThinInstanceBuffersStorage.strides[PP])
        } else AP.updateDirectly(JP, RP)
      }
    }, SP.c.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const PP = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let JP = 0; JP < this._thinInstanceDataStorage.instancesCount; ++JP) this._thinInstanceDataStorage.worldMatrices[JP] = AP.d.FromArray(PP, 16 * JP)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, SP.c.prototype.thinInstanceRefreshBoundingInfo = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const SP = this._thinInstanceDataStorage.boundingVectors;
      if (PP || !this.rawBoundingInfo) {
        if (SP.length = 0, fP && function(PP, JP, RP) {
            const fP = PP._userThinInstanceBuffersStorage,
              SP = fP?.data[lP],
              yP = fP?.strides[lP];
            if (!SP || !yP || yP < 4 || !wP(PP)) return !1;
            const zP = PP._thinInstanceDataStorage.matrixData;
            if (!zP) return !1;
            const pP = {},
              xP = AP.m.Vector4[0],
              LP = AP.m.Cy[1],
              HP = AP.m.Cy[2],
              ZP = AP.m.Cy[3],
              nP = AP.m.Cy[4],
              DP = AP.m.Cy[5],
              TP = AP.m.Cy[6],
              hP = AP.m.Matrix[2],
              aP = PP.geometry ? PP.geometry.boundingBias : null,
              YP = PP.getTotalVertices();
            LP.BRP(Number.POSITIVE_INFINITY), HP.BRP(Number.NEGATIVE_INFINITY), ZP.BRP(Number.POSITIVE_INFINITY), nP.BRP(Number.NEGATIVE_INFINITY);
            for (let sP = 0; sP < PP._thinInstanceDataStorage.instancesCount; ++sP) {
              const JP = sP * yP;
              xP.set(SP[JP], SP[JP + 1], SP[JP + 2], SP[JP + 3]);
              const fP = PP._getData({
                applyMorph: RP,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: xP,
                updatePositionsArray: !1,
                cache: pP
              }, null, GP.k.PositionKind);
              if (!fP) return !1;
              IP(fP, YP, DP, TP), gP(DP, TP, aP), LP.minimizeInPlace(DP), HP.maximizeInPlace(TP), AP.d.FromArrayToRef(zP, 16 * sP, hP), aP ? jP(DP, TP, hP, ZP, nP) : vP(fP, YP, hP, ZP, nP)
            }
            return !(!isFinite(LP.x) || !isFinite(ZP.x)) && (PP.yE().reConstruct(ZP, nP), PP.rawBoundingInfo = new sP.c(LP, HP), function(PP, JP) {
              PP.length = 0;
              for (let RP = 0; RP < JP.boundingBox.vectors.length; ++RP) PP.push(JP.boundingBox.vectors[RP].clone())
            }(JP, PP.rawBoundingInfo), PP._updateBoundingInfo(), !0)
          }(this, SP, RP)) return;
        fP && this.bakedVertexAnimationManager?.isEnabled && wP(this) ? this.refreshBoundingInfo({
          applySkeleton: JP,
          applyMorph: RP,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(JP, RP);
        const PP = this.yE();
        this.rawBoundingInfo = new sP.c(PP.minimum, PP.maximum)
      }
      const yP = this.yE(),
        zP = this._thinInstanceDataStorage.matrixData;
      if (0 === SP.length)
        for (let AP = 0; AP < yP.boundingBox.vectors.length; ++AP) SP.push(yP.boundingBox.vectors[AP].clone());
      AP.m.Cy[0].BRP(Number.POSITIVE_INFINITY), AP.m.Cy[1].BRP(Number.NEGATIVE_INFINITY);
      for (let sP = 0; sP < this._thinInstanceDataStorage.instancesCount; ++sP) {
        AP.d.FromArrayToRef(zP, 16 * sP, AP.m.Matrix[0]);
        for (let PP = 0; PP < SP.length; ++PP) AP.s.TransformCoordinatesToRef(SP[PP], AP.m.Matrix[0], AP.m.Cy[2]), AP.m.Cy[0].minimizeInPlace(AP.m.Cy[2]), AP.m.Cy[1].maximizeInPlace(AP.m.Cy[2])
      }
      yP.reConstruct(AP.m.Cy[0], AP.m.Cy[1]), this._updateBoundingInfo()
    }, SP.c.prototype._thinInstanceRecreateBuffer = function(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === PP ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, JP)) : "previousMatrix" === PP ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, JP)) : (PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[PP]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[PP] = new GP.k(this.Ky(), this._userThinInstanceBuffersStorage.data[PP], PP, !JP, !1, this._userThinInstanceBuffersStorage.strides[PP], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[PP]))
    }, SP.c.prototype._thinInstanceUpdateBufferSize = function(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind);
      const RP = "matrix" === PP;
      if (!RP && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[PP])) return;
      const AP = RP ? 16 : this._userThinInstanceBuffersStorage.strides[PP],
        fP = RP ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[PP];
      let sP = RP ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[PP];
      const SP = (this._thinInstanceDataStorage.instancesCount + JP) * AP;
      let lP = fP;
      for (; lP < SP;) lP *= 2;
      if (!sP || fP != lP) {
        if (sP) {
          const PP = new Float32Array(lP);
          PP.set(sP, 0), sP = PP
        } else sP = new Float32Array(lP);
        RP ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", sP, !1), this._thinInstanceDataStorage.matrixData = sP, this._thinInstanceDataStorage.matrixBufferSize = lP, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", sP, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[PP]?.dispose(), this._userThinInstanceBuffersStorage.data[PP] = sP, this._userThinInstanceBuffersStorage.sizes[PP] = lP, this._userThinInstanceBuffersStorage.vertexBuffers[PP] = new GP.k(this.Ky(), sP, PP, !0, !1, AP, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[PP]))
      }
    }, SP.c.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, SP.c.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44993: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => LP,
      g: () => zP
    });
    var AP, fP, sP, SP, GP = RP(44547),
      lP = RP(44553),
      wP = RP(44574),
      IP = RP(40997),
      gP = RP(40968),
      jP = RP(44769),
      vP = RP(41014),
      yP = RP(44430);
    let zP = (() => {
      var PP;
      let JP, RP, AP, fP, sP, SP, vP, yP, zP, pP = jP.e,
        xP = [],
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        aP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [];
      return PP = class extends pP {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(JP) {
          this._billboardMode !== JP && (this._billboardMode = JP, this._cache.useBillboardPosition = 0 !== (this._billboardMode & PP.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(PP) {
          this._infiniteDistance !== PP && (this._infiniteDistance = PP)
        }
        constructor(JP) {
          let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(JP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new gP.s(0, 0, 1), this._up = new gP.s(0, 1, 0), this._right = new gP.s(1, 0, 0), this._position = (0, GP.l)(this, xP, gP.s.Zero()), this._rotation = ((0, GP.l)(this, LP), (0, GP.l)(this, HP, gP.s.Zero())), this._rotationQuaternion = ((0, GP.l)(this, ZP), (0, GP.l)(this, nP, null)), this._scaling = ((0, GP.l)(this, DP), (0, GP.l)(this, TP, gP.s.One())), this._transformToBoneReferal = ((0, GP.l)(this, hP), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, GP.l)(this, aP, PP.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, GP.l)(this, YP), (0, GP.l)(this, iP, 1)), this._infiniteDistance = ((0, GP.l)(this, WP), (0, GP.l)(this, mP, !1)), this.ignoreNonUniformScaling = ((0, GP.l)(this, OP), (0, GP.l)(this, rP, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, GP.l)(this, XP), (0, GP.l)(this, oP, !1)), this._poseMatrix = ((0, GP.l)(this, NP), null), this._localMatrix = gP.d.Zero(), this._usePivotMatrix = !1, this._absolutePosition = gP.s.Zero(), this._absoluteScaling = gP.s.Zero(), this._absoluteRotationQuaternion = gP.g.Identity(), this._pivotMatrix = gP.d.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new IP.b, this._nonUniformScaling = !1, RP && this.YM().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(PP) {
          this._position = PP, this._markAsDirtyInternal()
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
        set rotation(PP) {
          this._rotation = PP, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get rg() {
          return this._scaling
        }
        set rg(PP) {
          this._scaling = PP, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(PP) {
          this._rotationQuaternion = PP, PP && this._rotation.BRP(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return gP.s.TransformNormalFromFloatsToRef(0, 0, this.YM().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return gP.s.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return gP.s.TransformNormalFromFloatsToRef(this.YM().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(PP) {
          return this._poseMatrix ? (this._poseMatrix.Wk(PP), this) : (this._poseMatrix = PP.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = gP.d.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const JP = this._cache;
          return this._billboardMode === JP.billboardMode && this._billboardMode === PP.BILLBOARDMODE_NONE && (!JP.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const PP = this._cache;
          PP.localMatrixUpdated = !1, PP.billboardMode = -1, PP.infiniteDistance = !1, PP.useBillboardPosition = !1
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
        setPreTransformMatrix(PP) {
          return this.setPivotMatrix(PP, !1)
        }
        setPivotMatrix(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.Wk(PP), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = JP, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = gP.d.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            JP = arguments.length > 1 ? arguments[1] : void 0,
            RP = arguments.length > 2 ? arguments[2] : void 0;
          const AP = this.clone("Clone of " + (this.name || this.id), PP || this.parent, !0);
          AP && RP && RP(this, AP);
          for (const fP of this.getChildTransformNodes(!0)) fP.instantiateHierarchy(AP, JP, RP);
          return AP
        }
        KU() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return PP ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.BRP(0), this._rotationQuaternion = this._rotationQuaternion || gP.g.Identity(), PP.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = PP, this._absolutePosition.nAP(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get ggP() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(PP) {
          if (!PP) return this;
          let JP, RP, AP;
          if (void 0 === PP.x) {
            if (arguments.length < 3) return this;
            JP = arguments[0], RP = arguments[1], AP = arguments[2]
          } else JP = PP.x, RP = PP.y, AP = PP.z;
          if (this.parent) {
            const PP = gP.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(PP), gP.s.TransformCoordinatesFromFloatsToRef(JP, RP, AP, PP, this.position)
          } else this.position.x = JP, this.position.y = RP, this.position.z = AP;
          return this._absolutePosition.Wk(PP), this
        }
        setPositionWithLocalVector(PP) {
          return this.computeWorldMatrix(), this.position = gP.s.TransformNormal(PP, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const PP = gP.m.Matrix[0];
          return this._localMatrix.invertToRef(PP), gP.s.TransformNormal(this.position, PP)
        }
        locallyTranslate(PP) {
          return this.computeWorldMatrix(!0), this.position = gP.s.TransformCoordinates(PP, this._localMatrix), this
        }
        lookAt(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const SP = PP._LookAtVectorCache,
            GP = 0 === sP ? this.position : this.getAbsolutePosition();
          if (JP.subtractToRef(GP, SP), this.setDirection(SP, RP, AP, fP), 1 === sP && this.parent)
            if (this.rotationQuaternion) {
              const PP = gP.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(PP);
              const JP = gP.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(JP), JP.invert(), PP.multiplyToRef(JP, PP), this.rotationQuaternion.fromRotationMatrix(PP)
            } else {
              const PP = gP.m.Quaternion[0];
              gP.g.FromEulerVectorToRef(this.rotation, PP);
              const JP = gP.m.Matrix[0];
              PP.toRotationMatrix(JP);
              const RP = gP.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(RP), RP.invert(), JP.multiplyToRef(RP, JP), PP.fromRotationMatrix(JP), PP.toEulerAnglesToRef(this.rotation)
            } return this
        }
        pJP(PP) {
          const JP = gP.s.Zero();
          return this.getDirectionToRef(PP, JP), JP
        }
        getDirectionToRef(PP, JP) {
          return gP.s.TransformNormalToRef(PP, this.getWorldMatrix(), JP), this
        }
        setDirection(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const fP = -Math.atan2(PP.z, PP.x) + Math.PI / 2,
            sP = Math.sqrt(PP.x * PP.x + PP.z * PP.z),
            SP = -Math.atan2(PP.y, sP);
          return this.rotationQuaternion ? gP.g.RotationYawPitchRollToRef(fP + JP, SP + RP, AP, this.rotationQuaternion) : (this.rotation.x = SP + RP, this.rotation.y = fP + JP, this.rotation.z = AP), this
        }
        setPivotPoint(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.YM().getRenderId() && this.computeWorldMatrix(!0);
          const RP = this.getWorldMatrix();
          if (1 == JP) {
            const JP = gP.m.Matrix[0];
            RP.invertToRef(JP), PP = gP.s.TransformCoordinates(PP, JP)
          }
          return this.setPivotMatrix(gP.d.Translation(-PP.x, -PP.y, -PP.z), !0)
        }
        getPivotPoint() {
          const PP = gP.s.Zero();
          return this.getPivotPointToRef(PP), PP
        }
        getPivotPointToRef(PP) {
          return PP.x = -this._pivotMatrix.m[12], PP.y = -this._pivotMatrix.m[13], PP.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const PP = gP.s.Zero();
          return this.getAbsolutePivotPointToRef(PP), PP
        }
        getAbsolutePivotPointToRef(PP) {
          return this.getPivotPointToRef(PP), gP.s.TransformCoordinatesToRef(PP, this.getWorldMatrix(), PP), this
        }
        LsP(PP) {
          if (this._isDirty) return this;
          if (this._children)
            for (const JP of this._children) JP.LsP(PP);
          return super.LsP(PP)
        }
        setParent(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!JP && !this.parent) return this;
          const fP = gP.m.Quaternion[0],
            sP = gP.m.Cy[0],
            SP = gP.m.Cy[1],
            GP = gP.m.Matrix[1];
          gP.d.IdentityToRef(GP);
          const lP = gP.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let wP = this.rotationQuaternion;
          return wP || (wP = PP._TmpRotation, gP.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, wP)), gP.d.ComposeToRef(this.rg, wP, this.position, lP), this.parent && lP.multiplyToRef(this.parent.computeWorldMatrix(!0), lP), JP && (JP.computeWorldMatrix(!0).invertToRef(GP), lP.multiplyToRef(GP, lP)), lP.decompose(SP, fP, sP, RP ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.Wk(fP) : fP.toEulerAnglesToRef(this.rotation), this.rg.Wk(SP), this.position.Wk(sP), this.parent = JP, AP && this.setPivotMatrix(gP.d.Identity()), this
        }
        addChild(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return PP.setParent(this, JP), this
        }
        removeChild(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return PP.parent !== this || PP.setParent(null, JP), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(PP) {
          return this._nonUniformScaling !== PP && (this._nonUniformScaling = PP, !0)
        }
        attachToBone(PP, JP) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = JP, this.parent = PP, PP.getSkeleton().prepare(!0), PP.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = PP ? this._currentParentWhenAttachingToBone : null, this) : (PP && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(JP, RP, AP) {
          let fP;
          if (JP.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.BRP(0)), AP && 0 !== AP) {
            if (this.parent) {
              const PP = this.parent.getWorldMatrix(),
                AP = gP.m.Matrix[0];
              PP.invertToRef(AP), JP = gP.s.TransformNormal(JP, AP), PP.determinant() < 0 && (RP *= -1)
            }
            fP = gP.g.RotationAxisToRef(JP, RP, PP._RotationAxisCache), fP.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else fP = gP.g.RotationAxisToRef(JP, RP, PP._RotationAxisCache), this.rotationQuaternion.multiplyToRef(fP, this.rotationQuaternion);
          return this
        }
        rotateAround(PP, JP, RP) {
          JP.normalize(), this.rotationQuaternion || (this.rotationQuaternion = gP.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.BRP(0));
          const AP = gP.m.Cy[0],
            fP = gP.m.Cy[1],
            sP = gP.m.Cy[2],
            SP = gP.m.Quaternion[0],
            GP = gP.m.Matrix[0],
            lP = gP.m.Matrix[1],
            wP = gP.m.Matrix[2],
            IP = gP.m.Matrix[3];
          return PP.subtractToRef(this.position, AP), gP.d.TranslationToRef(AP.x, AP.y, AP.z, GP), gP.d.TranslationToRef(-AP.x, -AP.y, -AP.z, lP), gP.d.RotationAxisToRef(JP, RP, wP), lP.multiplyToRef(wP, IP), IP.multiplyToRef(GP, IP), IP.decompose(fP, SP, sP), this.position.addInPlace(sP), SP.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(PP, JP, RP) {
          const AP = PP.scale(JP);
          if (RP && 0 !== RP) this.setAbsolutePosition(this.getAbsolutePosition().add(AP));
          else {
            const PP = this.getPositionExpressedInLocalSpace().add(AP);
            this.setPositionWithLocalVector(PP)
          }
          return this
        }
        addRotation(PP, JP, RP) {
          let AP;
          this.rotationQuaternion ? AP = this.rotationQuaternion : (AP = gP.m.Quaternion[1], gP.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, AP));
          const fP = gP.m.Quaternion[0];
          return gP.g.RotationYawPitchRollToRef(JP, PP, RP, fP), AP.multiplyInPlace(fP), this.rotationQuaternion || AP.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== PP.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const AP = this.YM().getRenderId();
          if (!this._isDirty && !JP && (this._currentRenderId === AP || this.isSynchronized())) return this._currentRenderId = AP, this._worldMatrix;
          RP = RP || this.YM().activeCamera, this._updateCache();
          const fP = this._cache;
          fP.pivotMatrixUpdated = !1, fP.billboardMode = this.billboardMode, fP.infiniteDistance = this.infiniteDistance, fP.parent = this._parentNode, this._currentRenderId = AP, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const sP = this._getEffectiveParent(),
            SP = PP._TmpScaling;
          let GP, lP = this._position;
          if (this._infiniteDistance && !this.parent && RP) {
            const JP = RP.getWorldMatrix().m;
            lP = PP._TmpTranslation, lP.nAP(this._position.x + JP[12], this._position.y + JP[13], this._position.z + JP[14])
          }
          if (SP.nAP(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, GP = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(gP.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.nAP(0, 0, 0))
            }
          } else GP = PP._TmpRotation, gP.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, GP);
          if (this._usePivotMatrix) {
            const PP = gP.m.Matrix[1];
            gP.d.ScalingToRef(SP.x, SP.y, SP.z, PP);
            const JP = gP.m.Matrix[0];
            GP.toRotationMatrix(JP), this._pivotMatrix.multiplyToRef(PP, gP.m.Matrix[4]), gP.m.Matrix[4].multiplyToRef(JP, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(lP.x, lP.y, lP.z)
          } else gP.d.ComposeToRef(SP, GP, lP, this._localMatrix);
          if (sP && sP.getWorldMatrix) {
            if (JP && sP.computeWorldMatrix(JP), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const PP = this.parent;
                PP.getSkeleton().prepare(), PP.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), gP.m.Matrix[7])
              } else gP.m.Matrix[7].Wk(sP.getWorldMatrix());
              const JP = gP.m.Cy[5],
                RP = gP.m.Cy[6],
                AP = gP.m.Quaternion[0];
              gP.m.Matrix[7].decompose(RP, AP, JP), gP.d.ScalingToRef(RP.x, RP.y, RP.z, gP.m.Matrix[7]), gP.m.Matrix[7].setTranslation(JP), PP.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(AP, JP), this._localMatrix.setTranslation(JP)), this._localMatrix.multiplyToRef(gP.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const PP = this.parent;
              PP.getSkeleton().prepare(), this._localMatrix.multiplyToRef(PP.getFinalMatrix(), gP.m.Matrix[6]), gP.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(sP.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.Wk(this._localMatrix);
          if (RP && this.billboardMode)
            if (fP.useBillboardPosition) {
              const JP = gP.m.Cy[0];
              this._worldMatrix.getTranslationToRef(JP);
              const AP = RP.globalPosition;
              this._worldMatrix.invertToRef(gP.m.Matrix[1]);
              const fP = gP.m.Cy[1];
              gP.s.TransformCoordinatesToRef(AP, gP.m.Matrix[1], fP), fP.normalize();
              const sP = -Math.atan2(fP.z, fP.x) + Math.PI / 2,
                SP = Math.sqrt(fP.x * fP.x + fP.z * fP.z),
                GP = -Math.atan2(fP.y, SP);
              if (gP.g.RotationYawPitchRollToRef(sP, GP, 0, gP.m.Quaternion[0]), (this.billboardMode & PP.BILLBOARDMODE_ALL) !== PP.BILLBOARDMODE_ALL) {
                const JP = gP.m.Cy[1];
                gP.m.Quaternion[0].toEulerAnglesToRef(JP), (this.billboardMode & PP.BILLBOARDMODE_X) !== PP.BILLBOARDMODE_X && (JP.x = 0), (this.billboardMode & PP.BILLBOARDMODE_Y) !== PP.BILLBOARDMODE_Y && (JP.y = 0), (this.billboardMode & PP.BILLBOARDMODE_Z) !== PP.BILLBOARDMODE_Z && (JP.z = 0), gP.d.RotationYawPitchRollToRef(JP.y, JP.x, JP.z, gP.m.Matrix[0])
              } else gP.d.FromQuaternionToRef(gP.m.Quaternion[0], gP.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(gP.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(gP.m.Cy[0])
            } else {
              const JP = gP.m.Cy[0];
              this._worldMatrix.getTranslationToRef(JP), gP.m.Matrix[1].Wk(RP.getViewMatrix());
              const AP = this.YM().useRightHandedSystem;
              if (AP && gP.m.Matrix[1].multiplyToRef(PP._TmpRHRestore, gP.m.Matrix[1]), gP.m.Matrix[1].setTranslationFromFloats(0, 0, 0), gP.m.Matrix[1].invertToRef(gP.m.Matrix[0]), (this.billboardMode & PP.BILLBOARDMODE_ALL) !== PP.BILLBOARDMODE_ALL) {
                gP.m.Matrix[0].decompose(void 0, gP.m.Quaternion[0], void 0);
                const JP = gP.m.Cy[1];
                gP.m.Quaternion[0].toEulerAnglesToRef(JP), (this.billboardMode & PP.BILLBOARDMODE_X) !== PP.BILLBOARDMODE_X && (JP.x = 0), (this.billboardMode & PP.BILLBOARDMODE_Y) !== PP.BILLBOARDMODE_Y && (JP.y = 0), (this.billboardMode & PP.BILLBOARDMODE_Z) !== PP.BILLBOARDMODE_Z && (JP.z = 0), AP && (JP.y += Math.PI), gP.d.RotationYawPitchRollToRef(JP.y, JP.x, JP.z, gP.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(gP.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(gP.m.Cy[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : sP && sP._nonUniformScaling ? this._updateNonUniformScalingState(sP._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.nAP(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = gP.d.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), PP) {
            const PP = this.getChildren();
            for (let JP = 0; JP < PP.length; ++JP) {
              const RP = PP[JP];
              if (RP) {
                RP.computeWorldMatrix();
                const PP = gP.m.Matrix[0];
                RP._localMatrix.multiplyToRef(this._localMatrix, PP);
                const JP = gP.m.Quaternion[0];
                PP.decompose(RP.rg, JP, RP.position), RP.rotationQuaternion ? RP.rotationQuaternion.Wk(JP) : JP.toEulerAnglesToRef(RP.rotation)
              }
            }
          }
          this.rg.nAP(1, 1, 1), this.position.nAP(0, 0, 0), this.rotation.nAP(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = gP.g.Identity()), this._worldMatrix = gP.d.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(PP) {
          return this.onAfterWorldMatrixUpdateObservable.add(PP), this
        }
        unregisterAfterWorldMatrixUpdate(PP) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(PP), this
        }
        getPositionInCameraSpace() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return PP || (PP = this.YM().activeCamera), gP.s.TransformCoordinates(this.getAbsolutePosition(), PP.getViewMatrix())
        }
        getDistanceToCamera() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return PP || (PP = this.YM().activeCamera), this.getAbsolutePosition().subtract(PP.globalPosition).length()
        }
        clone(JP, RP, AP) {
          const fP = wP.d.Clone((() => new PP(JP, this.YM())), this);
          if (fP.name = JP, fP.id = JP, RP && (fP.parent = RP), !AP) {
            const PP = this.getDescendants(!0);
            for (let RP = 0; RP < PP.length; RP++) {
              const AP = PP[RP];
              AP.clone && AP.clone(JP + "." + AP.name, fP)
            }
          }
          return fP
        }
        serialize(PP) {
          const JP = wP.d.Serialize(this, PP);
          return JP.type = this.getClassName(), JP.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(JP), JP.localMatrix = this.getPivotMatrix().sGP(), JP.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (JP.KU = !0), wP.d.AppendSerializedAnimations(this, JP), JP.Dp = this.serializeAnimationRanges(), JP
        }
        getChildTransformNodes(JP, RP) {
          const AP = [];
          return this._getDescendants(AP, JP, (JP => (!RP || RP(JP)) && JP instanceof PP)), AP
        }
        dispose(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.YM().stopAnimation(this), this.YM().removeTransformNode(this), this._parentContainer) {
            const PP = this._parentContainer.transformNodes.indexOf(this);
            PP > -1 && this._parentContainer.transformNodes.splice(PP, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), PP) {
            const PP = this.getChildTransformNodes(!0);
            for (const JP of PP) JP.parent = null, JP.computeWorldMatrix(!0)
          }
          super.dispose(PP, JP)
        }
        normalizeToUnitCube() {
          let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0,
            AP = null,
            fP = null;
          JP && (this.rotationQuaternion ? (fP = this.rotationQuaternion.clone(), this.rotationQuaternion.nAP(0, 0, 0, 1)) : this.rotation && (AP = this.rotation.clone(), this.rotation.nAP(0, 0, 0)));
          const sP = this.getHierarchyBoundingVectors(PP, RP),
            SP = sP.max.subtract(sP.min),
            GP = Math.max(SP.x, SP.y, SP.z);
          if (0 === GP) return this;
          const lP = 1 / GP;
          return this.rg.scaleInPlace(lP), JP && (this.rotationQuaternion && fP ? this.rotationQuaternion.Wk(fP) : this.rotation && AP && this.rotation.Wk(AP)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const wP = "function" === typeof Symbol && Symbol.metadata ? Object.create(pP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, lP.D)("position")], RP = [(0, lP.D)("rotation")], AP = [(0, lP.x)("rotationQuaternion")], fP = [(0, lP.D)("rg")], sP = [(0, lP.F)("billboardMode")], SP = [(0, lP.F)()], vP = [(0, lP.F)("infiniteDistance")], yP = [(0, lP.F)()], zP = [(0, lP.F)()], (0, GP.j)(null, null, JP, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: PP => "_position" in PP,
            get: PP => PP._position,
            set: (PP, JP) => {
              PP._position = JP
            }
          },
          metadata: wP
        }, xP, LP), (0, GP.j)(null, null, RP, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: PP => "_rotation" in PP,
            get: PP => PP._rotation,
            set: (PP, JP) => {
              PP._rotation = JP
            }
          },
          metadata: wP
        }, HP, ZP), (0, GP.j)(null, null, AP, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: PP => "_rotationQuaternion" in PP,
            get: PP => PP._rotationQuaternion,
            set: (PP, JP) => {
              PP._rotationQuaternion = JP
            }
          },
          metadata: wP
        }, nP, DP), (0, GP.j)(null, null, fP, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: PP => "_scaling" in PP,
            get: PP => PP._scaling,
            set: (PP, JP) => {
              PP._scaling = JP
            }
          },
          metadata: wP
        }, TP, hP), (0, GP.j)(null, null, sP, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "_billboardMode" in PP,
            get: PP => PP._billboardMode,
            set: (PP, JP) => {
              PP._billboardMode = JP
            }
          },
          metadata: wP
        }, aP, YP), (0, GP.j)(null, null, SP, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: PP => "scalingDeterminant" in PP,
            get: PP => PP.scalingDeterminant,
            set: (PP, JP) => {
              PP.scalingDeterminant = JP
            }
          },
          metadata: wP
        }, iP, WP), (0, GP.j)(null, null, vP, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: PP => "_infiniteDistance" in PP,
            get: PP => PP._infiniteDistance,
            set: (PP, JP) => {
              PP._infiniteDistance = JP
            }
          },
          metadata: wP
        }, mP, OP), (0, GP.j)(null, null, yP, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: PP => "ignoreNonUniformScaling" in PP,
            get: PP => PP.ignoreNonUniformScaling,
            set: (PP, JP) => {
              PP.ignoreNonUniformScaling = JP
            }
          },
          metadata: wP
        }, rP, XP), (0, GP.j)(null, null, zP, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: PP => "reIntegrateRotationIntoRotationQuaternion" in PP,
            get: PP => PP.reIntegrateRotationIntoRotationQuaternion,
            set: (PP, JP) => {
              PP.reIntegrateRotationIntoRotationQuaternion = JP
            }
          },
          metadata: wP
        }, oP, NP), wP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wP
        })
      })(), PP.BILLBOARDMODE_NONE = 0, PP.BILLBOARDMODE_X = 1, PP.BILLBOARDMODE_Y = 2, PP.BILLBOARDMODE_Z = 4, PP.BILLBOARDMODE_ALL = 7, PP.BILLBOARDMODE_USE_POSITION = 128, PP.BillboardUseParentOrientation = !1, PP._TmpRotation = gP.g.Zero(), PP._TmpScaling = gP.s.Zero(), PP._TmpTranslation = gP.s.Zero(), PP._TmpRHRestore = gP.d.Scaling(1, 1, -1), PP._LookAtVectorCache = new gP.s(0, 0, 0), PP._RotationAxisCache = new gP.g, PP
    })();

    function pP(PP, JP, RP) {
      const AP = wP.d.Parse((() => new zP(PP.name, JP)), PP, JP, RP);
      if (PP.localMatrix ? AP.setPreTransformMatrix(gP.d.FromArray(PP.localMatrix)) : PP.pivotMatrix && AP.setPivotMatrix(gP.d.FromArray(PP.pivotMatrix)), AP.lD(PP.isEnabled), AP._waitingParsedUniqueId = PP.uniqueId, void 0 !== PP.parentId && (AP._waitingParentId = PP.parentId), void 0 !== PP.parentInstanceIndex && (AP._waitingParentInstanceIndex = PP.parentInstanceIndex), PP.KU && (AP._waitingFreezeWorldMatrix = PP.KU), PP.animations) {
        for (let JP = 0; JP < PP.animations.length; JP++) {
          const RP = PP.animations[JP],
            fP = (0, vP.c)("BABYLON.Animation");
          fP && AP.animations.push(fP.Parse(RP))
        }
        jP.e.ParseAnimationRanges(AP, PP, JP)
      }
      return PP.autoAnimate && JP.beginAnimation(AP, PP.autoAnimateFrom, PP.autoAnimateTo, PP.autoAnimateLoop, PP.autoAnimateSpeed || 1), AP
    }
    let xP = !1;

    function LP() {
      xP || (xP = !0, zP.Parse = pP)
    }(AP = zP.prototype).R7 ?? (AP.R7 = (0, yP.j)("TransformNode", "R7")), (fP = zP.prototype).applyImpulse ?? (fP.applyImpulse = (0, yP.j)("TransformNode", "applyImpulse")), (sP = zP.prototype).applyAngularImpulse ?? (sP.applyAngularImpulse = (0, yP.j)("TransformNode", "applyAngularImpulse")), (SP = zP.prototype).applyTorque ?? (SP.applyTorque = (0, yP.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(zP.prototype, "physicsBody") || Object.defineProperty(zP.prototype, "physicsBody", (0, yP.h)("TransformNode", "physicsBody"))
  },
  44964: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      try {
        const AP = PP.next();
        AP.done ? JP(AP) : AP.value ? AP.value.then((() => {
          AP.value = void 0, JP(AP)
        }), RP) : JP(AP)
      } catch (AP) {
        RP(AP)
      }
    }

    function fP() {
      let PP, JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (RP, fP, sP) => {
        const SP = performance.now();
        void 0 === PP || SP - PP > JP ? (PP = SP, setTimeout((() => {
          AP(RP, fP, sP)
        }), 0)) : AP(RP, fP, sP)
      }
    }

    function sP(PP, JP, RP, AP, fP) {
      const sP = () => {
        let SP;
        const GP = PP => {
          PP.done ? RP(PP.value) : void 0 === SP ? SP = !0 : sP()
        };
        do {
          SP = void 0, fP && fP.aborted ? AP(new Error("Aborted")) : JP(PP, GP, AP), void 0 === SP && (SP = !1)
        } while (SP)
      };
      sP()
    }

    function SP(PP, JP) {
      let RP;
      return sP(PP, AP, (PP => RP = PP), (PP => {
        throw PP
      }), JP), RP
    }
    async function GP(PP, JP, RP) {
      return await new Promise(((AP, fP) => {
        sP(PP, JP, AP, fP, RP)
      }))
    }

    function lP(PP, JP) {
      return function() {
        return SP(PP(...arguments), JP)
      }
    }
    RP.d(JP, {
      d: () => fP,
      f: () => lP,
      h: () => GP,
      k: () => SP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);