export const id = 313;
export const ids = [313];
export const modules = {
  43853: (II, RI, sI) => {
    sI.d(RI, {
      d: () => XI,
      e: () => kI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43738),
      eI = sI(40266),
      gI = sI(40244),
      MI = sI(43859),
      OI = sI(41907),
      lI = sI(40277),
      AI = sI(43516),
      cI = sI(41269),
      zI = sI(40930),
      JI = sI(43578),
      qI = sI(43645);
    let XI = (() => {
      var II;
      let RI, sI, lI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI = MI.d,
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        tI = [],
        fI = [],
        YI = [],
        UI = [],
        GI = [],
        uI = [],
        NI = [],
        aI = [],
        oI = [],
        PI = [],
        yI = [],
        hI = [],
        IR = [],
        RR = [],
        sR = [],
        WR = [],
        QR = [];
      return II = class extends ZI {
        get position() {
          return this._position
        }
        set position(II) {
          this._position = II
        }
        set upVector(II) {
          this._upVector = II
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let RI, sI;
          if (this.mode === II.PERSPECTIVE_CAMERA) this.fovMode === II.FOVMODE_VERTICAL_FIXED ? (sI = 2 * this.minZ * Math.tan(this.fov / 2), RI = this.iJ().getAspectRatio(this) * sI) : (RI = 2 * this.minZ * Math.tan(this.fov / 2), sI = RI / this.iJ().getAspectRatio(this));
          else {
            const II = this.iJ().getRenderWidth() / 2,
              WI = this.iJ().getRenderHeight() / 2;
            RI = (this.orthoRight ?? II) - (this.orthoLeft ?? -II), sI = (this.orthoTop ?? WI) - (this.orthoBottom ?? -WI)
          }
          return RI * sI
        }
        set orthoLeft(II) {
          this._orthoLeft = II;
          for (const RI of this._rigCameras) RI.orthoLeft = II
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(II) {
          this._orthoRight = II;
          for (const RI of this._rigCameras) RI.orthoRight = II
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(II) {
          this._orthoBottom = II;
          for (const RI of this._rigCameras) RI.orthoBottom = II
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(II) {
          this._orthoTop = II;
          for (const RI of this._rigCameras) RI.orthoTop = II
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(RI / (2 * II))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(II) {
          this._baseInertia = II
        }
        set mode(II) {
          this._mode = II;
          for (const RI of this._rigCameras) RI.mode = II
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(RI, sI, QI) {
          let MI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, JI.e)(), super(RI, QI, !1), this.inputs = (0, WI.l)(this, LI), this._position = (0, WI.l)(this, CI, gI.n.Zero()), this._upVector = ((0, WI.l)(this, FI), (0, WI.l)(this, iI, gI.n.Up())), this.oblique = ((0, WI.l)(this, mI), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, WI.l)(this, VI, .8), this.projectionPlaneTilt = ((0, WI.l)(this, DI), (0, WI.l)(this, BI, 0)), this.minZ = ((0, WI.l)(this, tI), (0, WI.l)(this, fI, 1)), this.maxZ = ((0, WI.l)(this, YI), (0, WI.l)(this, UI, 1e4)), this._baseInertia = ((0, WI.l)(this, GI), .9), this._mode = II.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new cI.d(0, 0, 1, 1), this.layerMask = (0, WI.l)(this, uI, 268435455), this.fovMode = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, II.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, II.RIG_MODE_NONE)), this.interaxialDistance = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, void 0)), this.isStereoscopicSideBySide = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, void 0)), this.ignoreCameraMaxZ = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, !1)), this.customRenderTargets = ((0, WI.l)(this, QR), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new eI.d, this.onProjectionMatrixChangedObservable = new eI.d, this.onAfterCheckInputsObservable = new eI.d, this.onRestoreStateObservable = new eI.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new gI.c, this._postProcesses = new Array, this._activeMeshes = new TI.g(256), this._globalPosition = gI.n.Zero(), this._computedViewMatrix = gI.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = gI.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = gI.d.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.rU().defaultCameraLayerMask, this.rU().addCamera(this), MI && !this.rU().activeCamera && (this.rU().activeCamera = this), this.position = sI, this.renderPassId = this.rU().iJ().createRenderPassId(`Camera ${RI}`)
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
          return "Rw"
        }
        toString(II) {
          let RI = "Name: " + this.name;
          if (RI += ", type: " + this.getClassName(), this.animations)
            for (let sI = 0; sI < this.animations.length; sI++) RI += ", animation[0]: " + this.animations[sI].toString(II);
          return RI
        }
        applyVerticalCorrection() {
          const II = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -II.x : II.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(II) {
          return -1 !== this._activeMeshes.indexOf(II)
        }
        isReady() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (II)
            for (const RI of this._postProcesses)
              if (RI && !RI.isReady()) return !1;
          return super.isReady(II)
        }
        _initCache() {
          super._initCache(), this._cache.position = new gI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(II) {
          II || super._updateCache(), this._cache.position.VV(this.position), this._cache.upVector.VV(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const RI = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let sI = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === RI;
          if (!sI) return !1;
          const WI = this.iJ();
          return this.mode === II.PERSPECTIVE_CAMERA ? sI = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === WI.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (sI = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === WI.getRenderWidth() && this._cache.renderHeight === WI.getRenderHeight(), this.oblique && (sI = sI && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), sI
        }
        attachControl(II, RI) {}
        detachControl(II) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== II.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let II = 0; II < this._postProcesses.length; II++)
            if (null !== this._postProcesses[II]) return this._postProcesses[II];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const II = this._getFirstPostProcess();
          II && II.markTextureDirty();
          for (let RI = 0, sI = this._rigCameras.length; RI < sI; RI++) {
            const II = this._rigCameras[RI],
              sI = II._rigPostProcess;
            if (sI) {
              "pass" === sI.getEffectName() && (II.isIntermediate = 0 === this._postProcesses.length), II._postProcesses = this._postProcesses.slice(0).concat(sI), sI.markTextureDirty()
            } else II._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !II.isReusable() && this._postProcesses.indexOf(II) > -1 ? (OI.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == RI || RI < 0 ? this._postProcesses.push(II) : null === this._postProcesses[RI] ? this._postProcesses[RI] = II : this._postProcesses.splice(RI, 0, II), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.ZQI(), this._postProcesses.indexOf(II))
        }
        detachPostProcess(II) {
          const RI = this._postProcesses.indexOf(II); - 1 !== RI && (this._postProcesses[RI] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.ZQI(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return gI.c.Identity()
        }
        getViewMatrix(II) {
          return !II && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.rU().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(II) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== II && (this._projectionMatrix = II)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(RI) {
          if (this._doNotComputeProjectionMatrix || !RI && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const sI = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = sI, this._refreshFrustumPlanes = !0;
          const WI = this.iJ(),
            QI = this.rU(),
            TI = WI.OeI;
          if (this.mode === II.PERSPECTIVE_CAMERA) {
            let RI;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = WI.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), RI = QI.useRightHandedSystem ? gI.c.PerspectiveFovRHToRef : gI.c.PerspectiveFovLHToRef, RI(this.fov, WI.getAspectRatio(this), TI ? sI : this.minZ, TI ? this.minZ : sI, this._projectionMatrix, this.fovMode === II.FOVMODE_VERTICAL_FIXED, WI.isNDCHalfZRange, this.projectionPlaneTilt, TI)
          } else {
            const II = WI.getRenderWidth() / 2,
              RI = WI.getRenderHeight() / 2;
            QI.useRightHandedSystem ? this.oblique ? gI.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -II, this.orthoRight ?? II, this.orthoBottom ?? -RI, this.orthoTop ?? RI, TI ? sI : this.minZ, TI ? this.minZ : sI, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, WI.isNDCHalfZRange) : gI.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -II, this.orthoRight ?? II, this.orthoBottom ?? -RI, this.orthoTop ?? RI, TI ? sI : this.minZ, TI ? this.minZ : sI, this._projectionMatrix, WI.isNDCHalfZRange) : this.oblique ? gI.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -II, this.orthoRight ?? II, this.orthoBottom ?? -RI, this.orthoTop ?? RI, TI ? sI : this.minZ, TI ? this.minZ : sI, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, WI.isNDCHalfZRange) : gI.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -II, this.orthoRight ?? II, this.orthoBottom ?? -RI, this.orthoTop ?? RI, TI ? sI : this.minZ, TI ? this.minZ : sI, this._projectionMatrix, WI.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = WI.getRenderWidth(), this._cache.renderHeight = WI.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(II) {
          return (this.radius || (this.target ? gI.n.Distance(this.position, this.target) : this.position.length())) + II
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? zI.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = zI.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), RI && this.rigCameras.length > 0) {
            let RI = !1;
            for (const sI of this.rigCameras) sI._updateFrustumPlanes(), RI = RI || II.isInFrustum(sI._frustumPlanes);
            return RI
          }
          return II.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(II) {
          return this._updateFrustumPlanes(), II.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, AI.l)("Ray")
        }
        getForwardRayToRef(II) {
          throw (0, AI.l)("Ray")
        }
        dispose(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.rU().stopAnimation(this), this.rU().removeCamera(this); this._rigCameras.length > 0;) {
            const II = this._rigCameras.pop();
            II && II.dispose()
          }
          if (this._parentContainer) {
            const II = this._parentContainer.cameras.indexOf(this);
            II > -1 && this._parentContainer.cameras.splice(II, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== II.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let II = this._postProcesses.length;
            for (; --II >= 0;) {
              const RI = this._postProcesses[II];
              RI && RI.dispose(this)
            }
          }
          let WI = this.customRenderTargets.length;
          for (; --WI >= 0;) this.customRenderTargets[WI].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.rU().iJ().releaseRenderPassId(this.renderPassId), super.dispose(RI, sI)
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
        setCameraRigMode(RI, sI) {
          if (this.cameraRigMode !== RI) {
            for (; this._rigCameras.length > 0;) {
              const II = this._rigCameras.pop();
              II && II.dispose()
            }
            if (this.cameraRigMode = RI, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = sI.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== II.RIG_MODE_NONE) {
              const II = this.createRigCamera(this.name + "_L", 0);
              II && (II._isLeftCamera = !0);
              const RI = this.createRigCamera(this.name + "_R", 1);
              RI && (RI._isRightCamera = !0), II && RI && (this._rigCameras.push(II), this._rigCameras.push(RI))
            }
            this._setRigMode(sI), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(II) {}
        _getVRProjectionMatrix() {
          return gI.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.iJ().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(II, RI) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[II] = RI, "interaxialDistance" === II && (this._cameraRigParams.stereoHalfAngle = RI / .0637 * (Math.PI / 180))
        }
        createRigCamera(II, RI) {
          return null
        }
        _updateRigCameras() {
          for (let II = 0; II < this._rigCameras.length; II++) this._rigCameras[II].minZ = this.minZ, this._rigCameras[II].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[II].fov = this.fov, this._rigCameras[II].upVector.VV(this.upVector);
          this.cameraRigMode === II.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const II = qI.c.Serialize(this);
          return II.uniqueId = this.uniqueId, II.type = this.getClassName(), this.parent && this.parent._serializeAsParent(II), this.inputs && this.inputs.serialize(II), qI.c.AppendSerializedAnimations(this, II), II.AX = this.serializeAnimationRanges(), II.isEnabled = this.isEnabled(), II
        }
        clone(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const WI = qI.c.Clone(II.GetConstructorFromName(this.getClassName(), RI, this.rU(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return WI.name = RI, WI.parent = sI, this.onClonedObservable.notifyObservers(WI), WI
        }
        oII(II) {
          const RI = gI.n.Zero();
          return this.getDirectionToRef(II, RI), RI
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(II, RI) {
          gI.n.TransformNormalToRef(II, this.getWorldMatrix(), RI)
        }
        static GetConstructorFromName(RI, sI, WI) {
          let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            TI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const eI = MI.d.Construct(RI, sI, WI, {
            interaxial_distance: QI,
            isStereoscopicSideBySide: TI
          });
          return eI || (() => II._CreateDefaultParsedCamera(sI, WI))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let II = this.rU().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (II *= -1), II
        }
      }, (() => {
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, QI.z)("position")], sI = [(0, QI.z)("upVector")], lI = [(0, QI.D)()], XI = [(0, QI.D)()], wI = [(0, QI.D)()], EI = [(0, QI.D)()], kI = [(0, QI.D)()], bI = [(0, QI.D)()], xI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.D)()], pI = [(0, QI.D)()], vI = [(0, QI.D)()], KI = [(0, QI.D)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], nI = [(0, QI.D)()], (0, WI.k)(II, null, lI, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "orthoLeft" in II,
            get: II => II.orthoLeft
          },
          metadata: TI
        }, null, LI), (0, WI.k)(II, null, XI, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: II => "orthoRight" in II,
            get: II => II.orthoRight
          },
          metadata: TI
        }, null, LI), (0, WI.k)(II, null, wI, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: II => "orthoBottom" in II,
            get: II => II.orthoBottom
          },
          metadata: TI
        }, null, LI), (0, WI.k)(II, null, EI, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: II => "orthoTop" in II,
            get: II => II.orthoTop
          },
          metadata: TI
        }, null, LI), (0, WI.k)(II, null, HI, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: II => "inertia" in II,
            get: II => II.inertia
          },
          metadata: TI
        }, null, LI), (0, WI.k)(II, null, pI, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: II => "mode" in II,
            get: II => II.mode
          },
          metadata: TI
        }, null, LI), (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: II => "_position" in II,
            get: II => II._position,
            set: (II, RI) => {
              II._position = RI
            }
          },
          metadata: TI
        }, CI, FI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: II => "_upVector" in II,
            get: II => II._upVector,
            set: (II, RI) => {
              II._upVector = RI
            }
          },
          metadata: TI
        }, iI, mI), (0, WI.k)(null, null, kI, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: II => "fov" in II,
            get: II => II.fov,
            set: (II, RI) => {
              II.fov = RI
            }
          },
          metadata: TI
        }, VI, DI), (0, WI.k)(null, null, bI, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: II => "projectionPlaneTilt" in II,
            get: II => II.projectionPlaneTilt,
            set: (II, RI) => {
              II.projectionPlaneTilt = RI
            }
          },
          metadata: TI
        }, BI, tI), (0, WI.k)(null, null, xI, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: II => "minZ" in II,
            get: II => II.minZ,
            set: (II, RI) => {
              II.minZ = RI
            }
          },
          metadata: TI
        }, fI, YI), (0, WI.k)(null, null, SI, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: II => "maxZ" in II,
            get: II => II.maxZ,
            set: (II, RI) => {
              II.maxZ = RI
            }
          },
          metadata: TI
        }, UI, GI), (0, WI.k)(null, null, vI, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: II => "layerMask" in II,
            get: II => II.layerMask,
            set: (II, RI) => {
              II.layerMask = RI
            }
          },
          metadata: TI
        }, uI, NI), (0, WI.k)(null, null, KI, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: II => "fovMode" in II,
            get: II => II.fovMode,
            set: (II, RI) => {
              II.fovMode = RI
            }
          },
          metadata: TI
        }, aI, oI), (0, WI.k)(null, null, rI, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: II => "cameraRigMode" in II,
            get: II => II.cameraRigMode,
            set: (II, RI) => {
              II.cameraRigMode = RI
            }
          },
          metadata: TI
        }, PI, yI), (0, WI.k)(null, null, dI, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: II => "interaxialDistance" in II,
            get: II => II.interaxialDistance,
            set: (II, RI) => {
              II.interaxialDistance = RI
            }
          },
          metadata: TI
        }, hI, IR), (0, WI.k)(null, null, jI, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: II => "isStereoscopicSideBySide" in II,
            get: II => II.isStereoscopicSideBySide,
            set: (II, RI) => {
              II.isStereoscopicSideBySide = RI
            }
          },
          metadata: TI
        }, RR, sR), (0, WI.k)(null, null, nI, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: II => "ignoreCameraMaxZ" in II,
            get: II => II.ignoreCameraMaxZ,
            set: (II, RI) => {
              II.ignoreCameraMaxZ = RI
            }
          },
          metadata: TI
        }, WR, QR), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II._CreateDefaultParsedCamera = (II, RI) => {
        throw (0, AI.l)("UniversalCamera")
      }, II.PERSPECTIVE_CAMERA = 0, II.ORTHOGRAPHIC_CAMERA = 1, II.FOVMODE_VERTICAL_FIXED = 0, II.FOVMODE_HORIZONTAL_FIXED = 1, II.RIG_MODE_NONE = 0, II.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, II.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, II.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, II.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, II.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, II.RIG_MODE_VR = 20, II.RIG_MODE_CUSTOM = 22, II.ForceAttachControlToAlwaysPreventDefault = !1, II
    })();

    function wI(II, RI) {
      const sI = II.type,
        WI = XI.GetConstructorFromName(sI, II.name, RI, II.interaxial_distance, II.isStereoscopicSideBySide),
        QI = qI.c.Parse(WI, II, RI);
      if (void 0 !== II.parentId && (QI._waitingParentId = II.parentId), void 0 !== II.parentInstanceIndex && (QI._waitingParentInstanceIndex = II.parentInstanceIndex), QI.inputs && (QI.inputs.parse(II), QI._setupInputs()), II.upVector && (QI.upVector = gI.n.FromArray(II.upVector)), QI.setPosition && (QI.position.GsI(0, 0, 0), QI.setPosition(gI.n.FromArray(II.position))), II.target && QI.setTarget && QI.setTarget(gI.n.FromArray(II.target)), II.cameraRigMode) {
        const RI = II.interaxial_distance ? {
          interaxialDistance: II.interaxial_distance
        } : {};
        QI.setCameraRigMode(II.cameraRigMode, RI)
      }
      if (II.animations) {
        for (let RI = 0; RI < II.animations.length; RI++) {
          const sI = II.animations[RI],
            WI = (0, lI.c)("BABYLON.Animation");
          WI && QI.animations.push(WI.Parse(sI))
        }
        MI.d.ParseAnimationRanges(QI, II, RI)
      }
      return II.autoAnimate && RI.beginAnimation(QI, II.autoAnimateFrom, II.autoAnimateTo, II.autoAnimateLoop, II.autoAnimateSpeed || 1), void 0 !== II.isEnabled && QI.lH(II.isEnabled), QI
    }
    let EI = !1;

    function kI() {
      EI || (EI = !0, XI.Parse = wI)
    }
  },
  43870: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI) {
        this._cameraPosition = RI, this._behavior = sI, this.activeInput = !1, this.speed = 1, this.wII = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new WI.n, this.rotationAccumulatedPixels = new WI.n, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = WI.n.Zero(), this.rotationDeltaCurrentFrame = WI.n.Zero(), this._zoomVelocity = 0, this._panVelocity = new WI.n, this.referenceFrameRate = 60, this._rotationVelocity = new WI.n, this._prevFrameTimeMs = 0, this._scene = II
      }
      computeCurrentFrameDeltas() {
        const II = this._scene.iJ().getDeltaTime(),
          RI = this._getEffectiveDeltaMs(II);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.qsI(0), this.rotationDeltaCurrentFrame.qsI(0), this.zoomDeltaCurrentFrame = 0, void(II > 0 && (this._prevFrameTimeMs = II));
        this.panDeltaCurrentFrame.qsI(0), this.rotationDeltaCurrentFrame.qsI(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.GsI(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * RI, this.panDeltaCurrentFrame), this._rotationVelocity.GsI(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.GsI(this._rotationVelocity.x * this.speed * this.rotationXSpeed * RI, this._rotationVelocity.y * this.speed * this.rotationYSpeed * RI, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.wII * this._zoomSpeedMultiplier) * RI, II > 0 && (this._prevFrameTimeMs = II), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.qsI(0), this.rotationAccumulatedPixels.qsI(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.qsI(0), this.rotationAccumulatedPixels.qsI(0)
      }
      resetPanVelocity() {
        this._panVelocity.qsI(0), this.panAccumulatedPixels.qsI(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(II) {
        const RI = this._scene.iJ().getDeltaTime(),
          sI = this._getEffectiveDeltaMs(RI),
          WI = 1e3 / this.referenceFrameRate;
        return Math.pow(II, sI / WI)
      }
      getFrameIndependentInputScale(II) {
        const RI = 1 - II;
        if (RI <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(II)) / RI
      }
      _getEffectiveDeltaMs(II) {
        return II > 0 ? II : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(II, RI, sI) {
        let WI = II;
        const QI = this._scene.iJ().getDeltaTime(),
          TI = this._getEffectiveDeltaMs(QI);
        if (0 === TI) return WI;
        const eI = this.getFrameIndependentDecay(sI);
        if (WI *= eI, 0 !== RI || this.activeInput) {
          const II = 1 - sI;
          WI += RI / TI * (II > 0 ? (1 - eI) / II : 1)
        } else Math.abs(WI) < 1e-6 && (WI = 0);
        return WI
      }
    }
  },
  43873: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II, RI) {
        this.inputMap = [], this.handlers = II, this._createDefaultEntries = RI, this.resetInputMap()
      }
      resolveInteraction(II, RI) {
        for (const sI of this.inputMap)
          if (sI.source === II && this._entryMatches(sI, RI)) return sI;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(II, RI, sI) {
        const WI = this.inputMap;
        for (let QI = 0; QI < WI.length; QI++) {
          const TI = WI[QI];
          if (TI.source === II && TI.interaction === RI && this._entryConditionsMatch(TI, sI)) return TI
        }
      }
      getEntries(II, RI, sI) {
        const WI = [],
          QI = this.inputMap;
        for (let TI = 0; TI < QI.length; TI++) {
          const eI = QI[TI];
          eI.source === II && eI.interaction === RI && this._entryConditionsMatch(eI, sI) && WI.push(eI)
        }
        return WI
      }
      addEntry(II) {
        const RI = this._entrySpecificity(II);
        let sI = this.inputMap.length;
        for (let WI = 0; WI < this.inputMap.length; WI++)
          if (this._entrySpecificity(this.inputMap[WI]) < RI) {
            sI = WI;
            break
          } this.inputMap.splice(sI, 0, II)
      }
      setInteraction(II, RI, sI) {
        const WI = this.resolveInteraction(II, RI);
        return WI && this._entryCoversAllConditionsOf(WI, RI) ? (WI.interaction = sI, !0) : (this.addEntry({
          source: II,
          ...RI ?? {},
          interaction: sI
        }), !0)
      }
      _entryCoversAllConditionsOf(II, RI) {
        if (!RI) return !0;
        const sI = II;
        for (const WI of Object.keys(RI)) {
          const II = RI[WI];
          if (void 0 !== II)
            if ("modifiers" === WI) {
              const RI = sI.modifiers ?? {};
              for (const sI of Object.keys(II))
                if (void 0 !== II[sI] && void 0 === RI[sI]) return !1
            } else if (void 0 === sI[WI]) return !1
        }
        return !0
      }
      setInteractions(II, RI, sI) {
        let WI = 0;
        const QI = this.inputMap;
        for (let TI = 0; TI < QI.length; TI++) {
          const eI = QI[TI];
          eI.source === II && this._entryMatches(eI, RI) && (eI.interaction = sI, WI++)
        }
        return WI
      }
      _entryMatches(II, RI) {
        switch (II.source) {
          case "pointer":
            return (void 0 === II.button || II.button === RI?.button) && this._matchModifiers(II.modifiers, RI?.modifiers);
          case "wheel":
            return this._matchModifiers(II.modifiers, RI?.modifiers);
          case "touch":
            return void 0 === II.touchCount || II.touchCount === RI?.touchCount;
          case "keyboard":
            return (void 0 === II.key || (Array.isArray(II.key) ? -1 !== II.key.indexOf(RI?.key ?? -1) : II.key === RI?.key)) && this._matchModifiers(II.modifiers, RI?.modifiers)
        }
      }
      _entryConditionsMatch(II, RI) {
        if (!RI) return !0;
        switch (II.source) {
          case "pointer":
            return (!("button" in RI) || II.button === RI.button) && (!("modifiers" in RI) || this._entryModifiersMatch(II.modifiers, RI.modifiers));
          case "wheel":
            return !("modifiers" in RI) || this._entryModifiersMatch(II.modifiers, RI.modifiers);
          case "touch":
            return !("touchCount" in RI) || II.touchCount === RI.touchCount;
          case "keyboard":
            if ("key" in RI) {
              if (void 0 === II.key) return void 0 === RI.key;
              if (void 0 === RI.key || (Array.isArray(II.key) ? -1 === II.key.indexOf(RI.key) : II.key !== RI.key)) return !1
            }
            return !("modifiers" in RI) || this._entryModifiersMatch(II.modifiers, RI.modifiers)
        }
      }
      _entrySpecificity(II) {
        let RI = 0;
        return "button" in II && void 0 !== II.button && RI++, "key" in II && void 0 !== II.key && RI++, "touchCount" in II && void 0 !== II.touchCount && RI++, "modifiers" in II && II.modifiers && RI++, RI
      }
      _matchModifiers(II, RI) {
        return !II || (void 0 === II.ctrl || II.ctrl === (RI?.ctrl ?? !1)) && ((void 0 === II.shift || II.shift === (RI?.shift ?? !1)) && (void 0 === II.alt || II.alt === (RI?.alt ?? !1)))
      }
      _entryModifiersMatch(II, RI) {
        if (!RI) return !II;
        return void 0 !== RI.ctrl || void 0 !== RI.shift || void 0 !== RI.alt ? (void 0 === RI.ctrl || II?.ctrl === RI.ctrl) && ((void 0 === RI.shift || II?.shift === RI.shift) && (void 0 === RI.alt || II?.alt === RI.alt)) : !II || void 0 === II.ctrl && void 0 === II.shift && void 0 === II.alt
      }
    }
  },
  43847: (II, RI, sI) => {
    sI.d(RI, {
      b: () => wI,
      c: () => qI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43853),
      eI = sI(40244),
      gI = sI(40249),
      MI = sI(43863),
      OI = sI(43859),
      lI = sI(43870),
      AI = sI(43873);
    class cI extends lI.d {
      constructor(II, RI, sI) {
        super(II, RI, sI), this.input = new AI.b({
          translate: (II, RI, sI) => {
            this.panAccumulatedPixels.x += II, this.panAccumulatedPixels.y += RI, this.panAccumulatedPixels.z += sI
          },
          rotate: (II, RI) => {
            this.rotationAccumulatedPixels.x += II, this.rotationAccumulatedPixels.y += RI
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
    const zI = eI.c.Zero(),
      JI = eI.d.Identity();
    let qI = (() => {
        var II;
        let RI, sI, OI, lI, AI = TI.d,
          qI = [],
          XI = [],
          wI = [],
          EI = [],
          kI = [],
          bI = [],
          xI = [],
          SI = [];
        return II = class extends AI {
          get inertia() {
            return this._targetInertia
          }
          set inertia(II) {
            this._targetInertia = II, this.movement && (this.movement.panInertia = II, this.movement.rotationInertia = II)
          }
          constructor(II, RI, sI) {
            super(II, RI, sI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new eI.n(0, 0, 0), this.cameraRotation = new eI.j(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, WI.l)(this, qI, !1), this.rotation = ((0, WI.l)(this, XI), (0, WI.l)(this, wI, void 0)), this.rotationQuaternion = (0, WI.l)(this, EI), this.speed = (0, WI.l)(this, kI, 2), this.noRotationConstraint = ((0, WI.l)(this, bI), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = gI.c, this._rotationEpsilon = gI.c, this.lockedTarget = (0, WI.l)(this, xI, null), this._currentTarget = ((0, WI.l)(this, SI), eI.n.Zero()), this._initialFocalDistance = 1, this._viewMatrix = eI.c.Zero(), this._cameraTransformMatrix = eI.c.Zero(), this._cameraRotationMatrix = eI.c.Zero(), this._transformedReferencePoint = eI.n.Zero(), this._deferredPositionUpdate = new eI.n, this._deferredRotationQuaternionUpdate = new eI.d, this._deferredRotationUpdate = new eI.n, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = eI.n.Forward(this.rU().useRightHandedSystem), this.rotation = new eI.n(0, this.rU().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new cI(this.rU(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(II) {
            this.getWorldMatrix();
            const RI = eI.i.VJ[0],
              sI = eI.i.VJ[1];
            return sI.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(sI, RI), RI.scaleInPlace(II), this.globalPosition.add(RI)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const II = this.lockedTarget;
              II.computeWorldMatrix().getTranslationToRef(II.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.GsI(0, 0, 0), this.cameraRotation.GsI(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new eI.d(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(II) {
            II || super._updateCache();
            const RI = this._getLockedTargetPosition();
            RI ? this._cache.lockedTarget ? this._cache.lockedTarget.VV(RI) : this._cache.lockedTarget = RI.clone() : this._cache.lockedTarget = null, this._cache.rotation.VV(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.VV(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const II = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(II) : !II) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const II = this.iJ();
            return this.speed * Math.sqrt(II.getDeltaTime() / (100 * II.getFps()))
          }
          setTarget(II) {
            this.upVector.normalize(), this._initialFocalDistance = II.subtract(this.position).length(), this.position.z === II.z && (this.position.z += gI.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.rU().useRightHandedSystem ? eI.c.LookAtRHToRef(this.position, II, eI.n.UpReadOnly, zI) : eI.c.LookAtLHToRef(this.position, II, eI.n.UpReadOnly, zI), zI.invert();
            const RI = this.rotationQuaternion || JI;
            eI.d.FromRotationMatrixToRef(zI, RI), RI.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(II) {
            this.setTarget(II)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(eI.i.Matrix[0]), eI.n.TransformNormalToRef(this.cameraDirection, eI.i.Matrix[0], eI.i.VJ[0]), this._deferredPositionUpdate.addInPlace(eI.i.VJ[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.VV(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.VV(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const II = this.movement,
              RI = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            II.panAccumulatedPixels.addInPlace(this.cameraDirection), II.rotationAccumulatedPixels.x += this.cameraRotation.x, II.rotationAccumulatedPixels.y += this.cameraRotation.y, II.computeCurrentFrameDeltas(), this.cameraDirection.VV(II.panDeltaCurrentFrame), this.cameraRotation.set(II.rotationDeltaCurrentFrame.x, II.rotationDeltaCurrentFrame.y);
            const sI = this.speed * this._panningEpsilon;
            !RI && Math.abs(this.cameraDirection.x) < sI && Math.abs(this.cameraDirection.y) < sI && Math.abs(this.cameraDirection.z) < sI && (this.cameraDirection.qsI(0), II.resetPanVelocity());
            const WI = this.invertRotation ? -this.inverseRotationSpeed : 1,
              QI = this._decideIfNeedsToMove(),
              TI = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.VV(this.rotation), this._deferredPositionUpdate.VV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.VV(this.rotationQuaternion), QI && this._updatePosition(), TI) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * WI, this._deferredRotationUpdate.y += this.cameraRotation.y * WI, !this.noRotationConstraint) {
                const II = 1.570796;
                this._deferredRotationUpdate.x > II && (this._deferredRotationUpdate.x = II), this._deferredRotationUpdate.x < -II && (this._deferredRotationUpdate.x = -II)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.VV(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (eI.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.VV(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.qsI(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : eI.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return eI.n.TransformNormalToRef(eI.n.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), eI.n.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? MI.b.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (eI.d.FromEulerVectorToRef(this.rotation, JI), MI.b.Y.rotateByQuaternionToRef(JI, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(II, RI, sI) {
            if (this.rU().useRightHandedSystem ? eI.c.LookAtRHToRef(II, RI, sI, this._viewMatrix) : eI.c.LookAtLHToRef(II, RI, sI, this._viewMatrix), this.parent) {
              const II = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(II, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(RI, sI) {
            if (this.cameraRigMode !== TI.d.RIG_MODE_NONE) {
              const sI = new II(RI, this.position.clone(), this.rU());
              return sI.isRigCamera = !0, sI.rigParent = this, this.cameraRigMode === TI.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new eI.d), sI._cameraRigParams = {}, sI.rotationQuaternion = new eI.d), sI.mode = this.mode, sI.orthoLeft = this.orthoLeft, sI.orthoRight = this.orthoRight, sI.orthoTop = this.orthoTop, sI.orthoBottom = this.orthoBottom, sI
            }
            return null
          }
          _updateRigCameras() {
            const II = this._rigCameras[0],
              RI = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case TI.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case TI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case TI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case TI.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case TI.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const sI = this.cameraRigMode === TI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  WI = this.cameraRigMode === TI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * sI, II), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * WI, RI);
                break
              }
              case TI.d.RIG_MODE_VR:
                II.rotationQuaternion && RI.rotationQuaternion && this.rotationQuaternion ? (II.rotationQuaternion.VV(this.rotationQuaternion), RI.rotationQuaternion.VV(this.rotationQuaternion)) : (II.rotation.VV(this.rotation), RI.rotation.VV(this.rotation)), II.position.VV(this.position), RI.position.VV(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(RI, sI) {
            this.getTarget().subtractToRef(this.position, II._TargetFocalPoint), II._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const WI = II._TargetFocalPoint.addInPlace(this.position);
            eI.c.TranslationToRef(-WI.x, -WI.y, -WI.z, II._TargetTransformMatrix), II._TargetTransformMatrix.multiplyToRef(eI.c.RotationAxis(sI.upVector, RI), II._RigCamTransformMatrix), eI.c.TranslationToRef(WI.x, WI.y, WI.z, II._TargetTransformMatrix), II._RigCamTransformMatrix.multiplyToRef(II._TargetTransformMatrix, II._RigCamTransformMatrix), eI.n.TransformCoordinatesToRef(this.position, II._RigCamTransformMatrix, sI.position), sI.setTarget(WI)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(AI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.z)()], OI = [(0, QI.D)()], lI = [(0, QI.q)("lockedTargetId")], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: II => "updateUpVectorFromRotation" in II,
              get: II => II.updateUpVectorFromRotation,
              set: (II, RI) => {
                II.updateUpVectorFromRotation = RI
              }
            },
            metadata: TI
          }, qI, XI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: II => "rotation" in II,
              get: II => II.rotation,
              set: (II, RI) => {
                II.rotation = RI
              }
            },
            metadata: TI
          }, wI, EI), (0, WI.k)(null, null, OI, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: II => "speed" in II,
              get: II => II.speed,
              set: (II, RI) => {
                II.speed = RI
              }
            },
            metadata: TI
          }, kI, bI), (0, WI.k)(null, null, lI, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: II => "lockedTarget" in II,
              get: II => II.lockedTarget,
              set: (II, RI) => {
                II.lockedTarget = RI
              }
            },
            metadata: TI
          }, xI, SI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II._RigCamTransformMatrix = new eI.c, II._TargetTransformMatrix = new eI.c, II._TargetFocalPoint = new eI.n, II
      })(),
      XI = !1;

    function wI() {
      XI || (XI = !0, OI.d.AddNodeConstructor("TargetCamera", ((II, RI) => () => new qI(II, eI.n.Zero(), RI))))
    }
  },
  43575: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(43527);
    let QI = !1;

    function TI() {
      QI || (QI = !0, WI.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, WI.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, WI.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, WI.e.prototype.getAspectRatio = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = II.viewport;
        return this.getRenderWidth(RI) * sI.width / (this.getRenderHeight(RI) * sI.height)
      }, WI.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, WI.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43665: (II, RI, sI) => {
    var WI = sI(43527),
      QI = sI(43673);
    let TI = !1;
    TI || (TI = !0, (0, QI.r)(), WI.e.prototype._loadFileAsync = async function(II, RI, sI) {
      return await new Promise(((WI, QI) => {
        this._loadFile(II, (II => {
          WI(II)
        }), void 0, RI, sI, ((II, RI) => {
          QI(RI)
        }))
      }))
    })
  },
  43657: (II, RI, sI) => {
    (0, sI(43578).e)()
  },
  43578: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(43527);
    let QI = !1;

    function TI() {
      QI || (QI = !0, WI.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, WI.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, WI.e.prototype.createRenderPassId = function(II) {
        const RI = ++WI.e._RenderPassIdCounter;
        return this._renderPassNames[RI] = II ?? "NONAME", RI
      }, WI.e.prototype.releaseRenderPassId = function(II) {
        this._renderPassNames[II] = void 0;
        for (let RI = 0; RI < this.scenes.length; ++RI) {
          const sI = this.scenes[RI];
          for (let RI = 0; RI < sI.meshes.length; ++RI) {
            const WI = sI.meshes[RI];
            if (WI._releaseRenderPassId(II), WI.HZ)
              for (let RI = 0; RI < WI.HZ.length; ++RI) {
                WI.HZ[RI]._removeDrawWrapper(II)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(II)
      })
    }
  },
  43698: (II, RI, sI) => {
    var WI = sI(43703),
      QI = sI(43527);
    let TI = !1;
    TI || (TI = !0, QI.e.GetCompatibleTextureLoader = WI.b)
  },
  43581: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(43469);
    let QI = !1;

    function TI() {
      QI || (QI = !0, WI.ThinEngine.prototype.setAlphaMode = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[sI] === II) {
          if (!RI) {
            const RI = 0 === II;
            this.depthCullingState.depthMask !== RI && (this.depthCullingState.depthMask = RI)
          }
          return
        }
        const WI = 0 === II;
        this._alphaState.setAlphaBlend(!WI, sI), this._alphaState.setAlphaMode(II, sI), RI || (this.depthCullingState.depthMask = WI), this._alphaMode[sI] = II
      })
    }
  },
  43599: (II, RI, sI) => {
    var WI = sI(43459),
      QI = sI(41907),
      TI = sI(43469),
      eI = sI(43607),
      gI = sI(43567);
    class MI extends eI.b {
      setDepthStencilTexture(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(II, RI), !II) return;
        const sI = this._engine,
          WI = this._context,
          QI = II._hardwareTexture;
        if (QI && II._autoMSAAManagement && this._MSAAFramebuffer) {
          const RI = sI._currentFramebuffer;
          sI._bindUnboundFramebuffer(this._MSAAFramebuffer), WI.framebufferRenderbuffer(WI.FRAMEBUFFER, (0, gI.b)(II.format) ? WI.DEPTH_STENCIL_ATTACHMENT : WI.DEPTH_ATTACHMENT, WI.RENDERBUFFER, QI.getMSAARenderBuffer()), sI._bindUnboundFramebuffer(RI)
        }
      }
      constructor(II, RI, sI, WI, QI) {
        super(II, RI, sI, WI), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = QI
      }
      _cloneRenderTargetWrapper() {
        let II;
        return this._colorTextureArray && this._depthStencilTextureArray ? (II = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), II.texture.isReady = !0) : II = super._cloneRenderTargetWrapper(), II
      }
      _swapRenderTargetWrapper(II) {
        super._swapRenderTargetWrapper(II), II._framebuffer = this._framebuffer, II._depthStencilBuffer = this._depthStencilBuffer, II._MSAAFramebuffer = this._MSAAFramebuffer, II._colorTextureArray = this._colorTextureArray, II._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const II = this._engine,
            RI = II._currentFramebuffer,
            sI = this._context;
          II._bindUnboundFramebuffer(this._framebuffer), sI.framebufferRenderbuffer(sI.FRAMEBUFFER, sI.DEPTH_STENCIL_ATTACHMENT, sI.RENDERBUFFER, null), sI.framebufferRenderbuffer(sI.FRAMEBUFFER, sI.DEPTH_ATTACHMENT, sI.RENDERBUFFER, null), sI.framebufferRenderbuffer(sI.FRAMEBUFFER, sI.STENCIL_ATTACHMENT, sI.RENDERBUFFER, null), II._bindUnboundFramebuffer(RI), sI.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(II, RI, sI, WI, QI, TI)
      }
      shareDepth(II) {
        super.shareDepth(II);
        const RI = this._context,
          sI = this._depthStencilBuffer,
          WI = II._MSAAFramebuffer || II._framebuffer,
          QI = this._engine;
        II._depthStencilBuffer && II._depthStencilBuffer !== sI && RI.deleteRenderbuffer(II._depthStencilBuffer), II._depthStencilBuffer = sI;
        const TI = II._generateStencilBuffer ? RI.DEPTH_STENCIL_ATTACHMENT : RI.DEPTH_ATTACHMENT;
        QI._bindUnboundFramebuffer(WI), RI.framebufferRenderbuffer(RI.FRAMEBUFFER, TI, RI.RENDERBUFFER, sI), QI._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const QI = II._hardwareTexture;
        if (!QI) return;
        const TI = this._framebuffer,
          eI = this._engine,
          gI = eI._currentFramebuffer;
        let MI;
        if (eI._bindUnboundFramebuffer(TI), eI.cq > 1) {
          const TI = this._context;
          MI = TI["COLOR_ATTACHMENT" + RI], II.is2DArray || II.is3D ? (sI = sI ?? this.layerIndices?.[RI] ?? 0, TI.framebufferTextureLayer(TI.FRAMEBUFFER, MI, QI.underlyingResource, WI, sI)) : II.isCube ? (sI = sI ?? this.faceIndices?.[RI] ?? 0, TI.framebufferTexture2D(TI.FRAMEBUFFER, MI, TI.TEXTURE_CUBE_MAP_POSITIVE_X + sI, QI.underlyingResource, WI)) : TI.framebufferTexture2D(TI.FRAMEBUFFER, MI, TI.TEXTURE_2D, QI.underlyingResource, WI)
        } else {
          const II = this._context;
          MI = II["COLOR_ATTACHMENT" + RI + "_WEBGL"];
          const TI = void 0 !== sI ? II.TEXTURE_CUBE_MAP_POSITIVE_X + sI : II.TEXTURE_2D;
          II.framebufferTexture2D(II.FRAMEBUFFER, MI, TI, QI.underlyingResource, WI)
        }
        if (II._autoMSAAManagement && this._MSAAFramebuffer) {
          const II = this._context;
          eI._bindUnboundFramebuffer(this._MSAAFramebuffer), II.framebufferRenderbuffer(II.FRAMEBUFFER, MI, II.RENDERBUFFER, QI.getMSAARenderBuffer())
        }
        eI._bindUnboundFramebuffer(gI)
      }
      setTexture(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(II, RI, sI), this._bindTextureRenderTarget(II, RI)
      }
      setLayerAndFaceIndices(II, RI) {
        if (super.setLayerAndFaceIndices(II, RI), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const sI = this._attachments?.length ?? this.textures.length;
        for (let WI = 0; WI < sI; WI++) {
          const II = this.textures[WI];
          II && (II.is2DArray || II.is3D ? this._bindTextureRenderTarget(II, WI, this.layerIndices[WI]) : II.isCube ? this._bindTextureRenderTarget(II, WI, this.faceIndices[WI]) : this._bindTextureRenderTarget(II, WI))
        }
      }
      setLayerAndFaceIndex() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(II, RI, sI), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const WI = this.textures[II];
        WI.is2DArray || WI.is3D ? this._bindTextureRenderTarget(this.textures[II], II, this.layerIndices[II]) : WI.isCube && this._bindTextureRenderTarget(this.textures[II], II, this.faceIndices[II])
      }
      resolveMSAATextures() {
        const II = this._engine,
          RI = II._currentFramebuffer;
        II._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), II._bindUnboundFramebuffer(RI)
      }
      dispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const RI = this._context;
        II || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (RI.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (RI.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (RI.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(II)
      }
    }
    let OI = !1;
    OI || (OI = !0, TI.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(II, RI, sI) {
      const WI = new MI(II, RI, sI, this, this._gl);
      return this._renderTargetWrapperCache.push(WI), WI
    }, TI.ThinEngine.prototype.createRenderTargetTexture = function(II, RI) {
      const sI = this._createHardwareRenderTargetWrapper(!1, !1, II);
      let WI, QI, TI = !0,
        eI = !1,
        gI = !1,
        MI = 1;
      void 0 !== RI && "object" === typeof RI && (TI = RI.generateDepthBuffer ?? !0, eI = !!RI.generateStencilBuffer, gI = !!RI.noColorAttachment, WI = RI.colorAttachment, MI = RI.samples ?? 1, QI = RI.label);
      const OI = WI || (gI ? null : this._createInternalTexture(II, RI, !0, 5)),
        lI = II.width || II,
        AI = II.height || II,
        cI = this._currentFramebuffer,
        zI = this._gl,
        JI = zI.createFramebuffer();
      if (this._bindUnboundFramebuffer(JI), sI._depthStencilBuffer = this._setupFramebufferDepthAttachments(eI, TI, lI, AI), !OI || OI.is2DArray || OI.is3D || zI.framebufferTexture2D(zI.FRAMEBUFFER, zI.COLOR_ATTACHMENT0, zI.TEXTURE_2D, OI._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(cI), sI.label = QI ?? "RenderTargetWrapper", sI._framebuffer = JI, sI._generateDepthBuffer = TI, sI._generateStencilBuffer = eI, sI.setTextures(OI), WI) {
        if (sI._samples = WI.samples, WI.samples > 1) {
          const II = WI._hardwareTexture.getMSAARenderBuffer(0);
          sI._MSAAFramebuffer = zI.createFramebuffer(), this._bindUnboundFramebuffer(sI._MSAAFramebuffer), zI.framebufferRenderbuffer(zI.FRAMEBUFFER, zI.COLOR_ATTACHMENT0, zI.RENDERBUFFER, II), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(sI, MI);
      return sI
    }, TI.ThinEngine.prototype._createDepthStencilTexture = function(II, RI, sI) {
      const TI = this._gl,
        eI = II.layers || 0,
        MI = II.depth || 0;
      let OI = TI.TEXTURE_2D;
      0 !== eI ? OI = TI.TEXTURE_2D_ARRAY : 0 !== MI && (OI = TI.TEXTURE_3D);
      const lI = new WI.c(this, 12);
      if (lI.label = RI.label, !this._caps.depthTextureExtension) return QI.c.Error("Depth texture is not supported by your browser or hardware."), lI;
      const AI = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...RI
      };
      if (this._bindTextureDirectly(OI, lI, !0), this._setupDepthStencilTexture(lI, II, 0 !== AI.comparisonFunction && AI.bilinearFiltering, AI.comparisonFunction, AI.samples), void 0 !== AI.depthTextureFormat) {
        if (15 !== AI.depthTextureFormat && 16 !== AI.depthTextureFormat && 17 !== AI.depthTextureFormat && 13 !== AI.depthTextureFormat && 14 !== AI.depthTextureFormat && 18 !== AI.depthTextureFormat) return QI.c.Error(`Depth texture ${AI.depthTextureFormat} format is not supported.`), lI;
        lI.format = AI.depthTextureFormat
      } else lI.format = AI.generateStencil ? 13 : 16;
      const cI = (0, gI.b)(lI.format),
        zI = this._getWebGLTextureTypeFromDepthTextureFormat(lI.format),
        JI = cI ? TI.DEPTH_STENCIL : TI.DEPTH_COMPONENT,
        qI = this._getInternalFormatFromDepthTextureFormat(lI.format, !0, cI);
      return lI.is2DArray ? TI.texImage3D(OI, 0, qI, lI.width, lI.height, eI, 0, JI, zI, null) : lI.is3D ? TI.texImage3D(OI, 0, qI, lI.width, lI.height, MI, 0, JI, zI, null) : TI.texImage2D(OI, 0, qI, lI.width, lI.height, 0, JI, zI, null), this._bindTextureDirectly(OI, null), this._internalTexturesCache.push(lI), sI._depthStencilBuffer && (TI.deleteRenderbuffer(sI._depthStencilBuffer), sI._depthStencilBuffer = null), this._bindUnboundFramebuffer(sI._MSAAFramebuffer ?? sI._framebuffer), sI._generateStencilBuffer = cI, sI._depthStencilTextureWithStencil = cI, sI._depthStencilBuffer = this._setupFramebufferDepthAttachments(sI._generateStencilBuffer, sI._generateDepthBuffer, sI.width, sI.height, sI.samples, lI.format), this._bindUnboundFramebuffer(null), lI
    }, TI.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(II, RI) {
      if (this.cq < 2 || !II) return 1;
      if (II.samples === RI) return RI;
      const sI = this._gl;
      RI = Math.min(RI, this.getCaps().maxMSAASamples), II._depthStencilBuffer && (sI.deleteRenderbuffer(II._depthStencilBuffer), II._depthStencilBuffer = null), II._MSAAFramebuffer && (sI.deleteFramebuffer(II._MSAAFramebuffer), II._MSAAFramebuffer = null);
      const WI = II.texture?._hardwareTexture;
      if (WI?.releaseMSAARenderBuffers(), II.texture && RI > 1 && "function" === typeof sI.renderbufferStorageMultisample) {
        const QI = sI.createFramebuffer();
        if (!QI) throw new Error("Unable to create multi sampled framebuffer");
        II._MSAAFramebuffer = QI, this._bindUnboundFramebuffer(II._MSAAFramebuffer);
        const TI = this._createRenderBuffer(II.texture.width, II.texture.height, RI, -1, this._getRGBABufferInternalSizedFormat(II.texture.type, II.texture.format, II.texture._useSRGBBuffer), sI.COLOR_ATTACHMENT0, !1);
        if (!TI) throw new Error("Unable to create multi sampled framebuffer");
        WI?.addMSAARenderBuffer(TI)
      }
      this._bindUnboundFramebuffer(II._MSAAFramebuffer ?? II._framebuffer), II.texture && (II.texture.samples = RI), II._samples = RI;
      const QI = II._depthStencilTexture ? II._depthStencilTexture.format : void 0;
      return II._depthStencilBuffer = this._setupFramebufferDepthAttachments(II._generateStencilBuffer, II._generateDepthBuffer, II.width, II.height, RI, QI), this._bindUnboundFramebuffer(null), RI
    }, TI.ThinEngine.prototype._setupDepthStencilTexture = function(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const TI = RI.width ?? RI,
        eI = RI.height ?? RI,
        gI = RI.layers || 0,
        MI = RI.depth || 0;
      II.baseWidth = TI, II.baseHeight = eI, II.width = TI, II.height = eI, II.is2DArray = gI > 0, II.depth = gI || MI, II.isReady = !0, II.samples = QI, II.generateMipMaps = !1, II.samplingMode = sI ? 2 : 1, II.type = 0, II._comparisonFunction = WI;
      const OI = this._gl,
        lI = this._getTextureTarget(II),
        AI = this._getSamplingParameters(II.samplingMode, !1);
      OI.texParameteri(lI, OI.TEXTURE_MAG_FILTER, AI.mag), OI.texParameteri(lI, OI.TEXTURE_MIN_FILTER, AI.min), OI.texParameteri(lI, OI.TEXTURE_WRAP_S, OI.CLAMP_TO_EDGE), OI.texParameteri(lI, OI.TEXTURE_WRAP_T, OI.CLAMP_TO_EDGE), this.cq > 1 && (0 === WI ? (OI.texParameteri(lI, OI.TEXTURE_COMPARE_FUNC, 515), OI.texParameteri(lI, OI.TEXTURE_COMPARE_MODE, OI.NONE)) : (OI.texParameteri(lI, OI.TEXTURE_COMPARE_FUNC, WI), OI.texParameteri(lI, OI.TEXTURE_COMPARE_MODE, OI.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43448: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.e
    });
    var WI = sI(43457);
    (0, sI(43581).d)();
    var QI = sI(43469);
    let TI = !1;
    ! function() {
      if (TI) return;
      TI = !0;
      const II = new WeakMap,
        RI = new WeakMap,
        sI = new WeakMap,
        WI = new WeakMap;
      QI.ThinEngine.prototype.getAlphaToCoverage = function() {
        return II.get(this) ?? !1
      }, QI.ThinEngine.prototype.setAlphaToCoverage = function(sI) {
        (II.get(this) !== sI || this._gl && RI.get(this) !== this._gl) && (II.set(this, sI), this._gl && (sI ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), RI.set(this, this._gl)))
      }, Object.defineProperty(QI.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (WI.get(this) !== this._gl && (sI.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), WI.set(this, this._gl)), sI.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var eI = sI(43459),
      gI = sI(41907),
      MI = sI(43554);
    let OI = !1;
    ! function() {
      function II(II, RI, sI, WI) {
        let QI, TI = 1;
        1 === WI ? QI = new Float32Array(RI * sI * 4) : 2 === WI ? (QI = new Uint16Array(RI * sI * 4), TI = 15360) : QI = 7 === WI ? new Uint32Array(RI * sI * 4) : new Uint8Array(RI * sI * 4);
        for (let eI = 0; eI < RI; eI++)
          for (let WI = 0; WI < sI; WI++) {
            const sI = 3 * (WI * RI + eI),
              gI = 4 * (WI * RI + eI);
            QI[gI + 0] = II[sI + 0], QI[gI + 1] = II[sI + 1], QI[gI + 2] = II[sI + 2], QI[gI + 3] = TI
          }
        return QI
      }

      function RI(II) {
        return function(RI, sI, WI, QI, TI, gI, MI, OI) {
          let lI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            AI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const cI = II ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            zI = II ? 10 : 11,
            JI = new eI.c(this, zI);
          JI.baseWidth = sI, JI.baseHeight = WI, JI.baseDepth = QI, JI.width = sI, JI.height = WI, JI.depth = QI, JI.format = TI, JI.type = AI, JI.generateMipMaps = gI, JI.samplingMode = OI, II ? JI.is3D = !0 : JI.is2DArray = !0, this._doNotHandleContextLost || (JI._bufferView = RI), II ? this.updateRawTexture3D(JI, RI, TI, MI, lI, AI) : this.updateRawTexture2DArray(JI, RI, TI, MI, lI, AI), this._bindTextureDirectly(cI, JI, !0);
          const qI = this._getSamplingParameters(OI, gI);
          return this._gl.texParameteri(cI, this._gl.TEXTURE_MAG_FILTER, qI.mag), this._gl.texParameteri(cI, this._gl.TEXTURE_MIN_FILTER, qI.min), gI && this._gl.generateMipmap(cI), this._bindTextureDirectly(cI, null), this._internalTexturesCache.push(JI), JI
        }
      }

      function sI(II) {
        return function(RI, sI, WI, QI) {
          let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const gI = II ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            MI = this._getWebGLTextureType(eI),
            OI = this._getInternalFormat(WI),
            lI = this._getRGBABufferInternalSizedFormat(eI, WI);
          this._bindTextureDirectly(gI, RI, !0), this._unpackFlipY(void 0 === QI || !!QI), this._doNotHandleContextLost || (RI._bufferView = sI, RI.format = WI, RI.invertY = QI, RI._compression = TI), RI.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), TI && sI ? this._gl.compressedTexImage3D(gI, 0, this.getCaps().s3tc[TI], RI.width, RI.height, RI.depth, 0, sI) : this._gl.texImage3D(gI, 0, lI, RI.width, RI.height, RI.depth, 0, OI, MI, sI), RI.generateMipMaps && this._gl.generateMipmap(gI), this._bindTextureDirectly(gI, null), RI.isReady = !0
        }
      }
      OI || (OI = !0, QI.ThinEngine.prototype.updateRawTexture = function(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!II) return;
        const gI = this._getRGBABufferInternalSizedFormat(TI, sI, eI),
          MI = this._getInternalFormat(sI),
          OI = this._getWebGLTextureType(TI);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, II, !0), this._unpackFlipY(void 0 === WI || !!WI), this._doNotHandleContextLost || (II._bufferView = RI, II.format = sI, II.type = TI, II.invertY = WI, II._compression = QI), II.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), QI && RI ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[QI], II.width, II.height, 0, RI) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, gI, II.width, II.height, 0, MI, OI, RI), II.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), II.isReady = !0
      }, QI.ThinEngine.prototype.createRawTexture = function(II, RI, sI, WI, QI, TI, gI) {
        let MI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          OI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          lI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const AI = new eI.c(this, 3);
        AI.baseWidth = RI, AI.baseHeight = sI, AI.width = RI, AI.height = sI, AI.format = WI, AI.generateMipMaps = QI, AI.samplingMode = gI, AI.invertY = TI, AI._compression = MI, AI.type = OI, AI._useSRGBBuffer = this._getUseSRGBBuffer(lI, !QI), this._doNotHandleContextLost || (AI._bufferView = II), this.updateRawTexture(AI, II, WI, TI, MI, OI, AI._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, AI, !0);
        const cI = this._getSamplingParameters(gI, QI);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, cI.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, cI.min), QI && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(AI), AI
      }, QI.ThinEngine.prototype.createRawCubeTexture = function(II, RI, sI, WI, QI, TI, OI) {
        let lI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const AI = this._gl,
          cI = new eI.c(this, 8);
        cI.isCube = !0, cI.format = sI, cI.type = WI, this._doNotHandleContextLost || (cI._bufferViewArray = II);
        const zI = this._getWebGLTextureType(WI);
        let JI = this._getInternalFormat(sI);
        JI === AI.RGB && (JI = AI.RGBA), zI !== AI.FLOAT || this._caps.textureFloatLinearFiltering ? zI !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? zI !== AI.FLOAT || this._caps.textureFloatRender ? zI !== AI.HALF_FLOAT || this._caps.colorBufferFloat || (QI = !1, gI.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (QI = !1, gI.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (QI = !1, OI = 1, gI.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (QI = !1, OI = 1, gI.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const qI = RI,
          XI = qI;
        cI.width = qI, cI.height = XI, cI.invertY = TI, cI._compression = lI;
        if (!this.needPOTTextures || (0, MI.f)(cI.width) && (0, MI.f)(cI.height) || (QI = !1), II) this.updateRawCubeTexture(cI, II, sI, WI, TI, lI);
        else {
          const II = this._getRGBABufferInternalSizedFormat(WI),
            RI = 0;
          this._bindTextureDirectly(AI.TEXTURE_CUBE_MAP, cI, !0);
          for (let sI = 0; sI < 6; sI++) lI ? AI.compressedTexImage2D(AI.TEXTURE_CUBE_MAP_POSITIVE_X + sI, RI, this.getCaps().s3tc[lI], cI.width, cI.height, 0, void 0) : AI.texImage2D(AI.TEXTURE_CUBE_MAP_POSITIVE_X + sI, RI, II, cI.width, cI.height, 0, JI, zI, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, cI, !0), II && QI && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const wI = this._getSamplingParameters(OI, QI);
        return AI.texParameteri(AI.TEXTURE_CUBE_MAP, AI.TEXTURE_MAG_FILTER, wI.mag), AI.texParameteri(AI.TEXTURE_CUBE_MAP, AI.TEXTURE_MIN_FILTER, wI.min), AI.texParameteri(AI.TEXTURE_CUBE_MAP, AI.TEXTURE_WRAP_S, AI.CLAMP_TO_EDGE), AI.texParameteri(AI.TEXTURE_CUBE_MAP, AI.TEXTURE_WRAP_T, AI.CLAMP_TO_EDGE), this._bindTextureDirectly(AI.TEXTURE_CUBE_MAP, null), cI.generateMipMaps = QI, cI.samplingMode = OI, cI.isReady = !0, cI
      }, QI.ThinEngine.prototype.updateRawCubeTexture = function(RI, sI, WI, QI, TI) {
        let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        RI._bufferViewArray = sI, RI.format = WI, RI.type = QI, RI.invertY = TI, RI._compression = eI;
        const OI = this._gl,
          lI = this._getWebGLTextureType(QI);
        let AI = this._getInternalFormat(WI);
        const cI = this._getRGBABufferInternalSizedFormat(QI);
        let zI = !1;
        AI === OI.RGB && (AI = OI.RGBA, zI = !0), this._bindTextureDirectly(OI.TEXTURE_CUBE_MAP, RI, !0), this._unpackFlipY(void 0 === TI || !!TI), RI.width % 4 !== 0 && OI.pixelStorei(OI.UNPACK_ALIGNMENT, 1);
        for (let MI = 0; MI < 6; MI++) {
          let WI = sI[MI];
          eI ? OI.compressedTexImage2D(OI.TEXTURE_CUBE_MAP_POSITIVE_X + MI, gI, this.getCaps().s3tc[eI], RI.width, RI.height, 0, WI) : (zI && (WI = II(WI, RI.width, RI.height, QI)), OI.texImage2D(OI.TEXTURE_CUBE_MAP_POSITIVE_X + MI, gI, cI, RI.width, RI.height, 0, AI, lI, WI))
        }(!this.needPOTTextures || (0, MI.f)(RI.width) && (0, MI.f)(RI.height)) && RI.generateMipMaps && 0 === gI && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), RI.isReady = !0
      }, QI.ThinEngine.prototype.createRawCubeTextureFromUrl = function(RI, sI, WI, QI, TI, eI, gI, MI) {
        let OI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          lI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          AI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          cI = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const zI = this._gl,
          JI = this.createRawCubeTexture(null, WI, QI, TI, !eI, cI, AI, null);
        sI?.addPendingData(JI), JI.url = RI, JI.isReady = !1, this._internalTexturesCache.push(JI);
        const qI = (II, RI) => {
            sI?.removePendingData(JI), lI && lI(II ? II.status + " " + II.statusText : "Failed to parse texture data", RI)
          },
          XI = async RI => {
            if (!JI._hardwareTexture) return;
            const WI = gI(RI);
            if (!WI) return;
            const eI = WI instanceof Promise ? await WI : WI,
              lI = JI.width;
            if (MI) {
              const RI = this._getWebGLTextureType(TI);
              let sI = this._getInternalFormat(QI);
              const WI = this._getRGBABufferInternalSizedFormat(TI);
              let gI = !1;
              sI === zI.RGB && (sI = zI.RGBA, gI = !0), this._bindTextureDirectly(zI.TEXTURE_CUBE_MAP, JI, !0), this._unpackFlipY(!1);
              const OI = MI(eI);
              for (let QI = 0; QI < OI.length; QI++) {
                const eI = lI >> QI;
                for (let MI = 0; MI < 6; MI++) {
                  let lI = OI[QI][MI];
                  gI && (lI = II(lI, eI, eI, TI)), zI.texImage2D(MI, QI, WI, eI, eI, 0, sI, RI, lI)
                }
              }
              this._bindTextureDirectly(zI.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(JI, eI, QI, TI, cI);
            JI.isReady = !0, sI?.removePendingData(JI), JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), OI && OI()
          };
        return this._loadFile(RI, (II => {
          XI(II).catch((II => {
            qI(void 0, II)
          }))
        }), void 0, sI?.offlineProvider, !0, qI), JI
      }, QI.ThinEngine.prototype.createRawTexture2DArray = RI(!1), QI.ThinEngine.prototype.createRawTexture3D = RI(!0), QI.ThinEngine.prototype.updateRawTexture2DArray = sI(!1), QI.ThinEngine.prototype.updateRawTexture3D = sI(!0))
    }();
    var lI = sI(43512);
    let AI = !1;
    AI || (AI = !0, QI.ThinEngine.prototype._readTexturePixelsSync = function(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        eI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        OI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const AI = this._gl;
      if (!AI) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const II = AI.createFramebuffer();
        if (!II) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = II
      }
      AI.bindFramebuffer(AI.FRAMEBUFFER, this._dummyFramebuffer), WI > -1 && (II.is2DArray || II.is3D) ? AI.framebufferTextureLayer(AI.FRAMEBUFFER, AI.COLOR_ATTACHMENT0, II._hardwareTexture?.underlyingResource, QI, WI) : WI > -1 ? AI.framebufferTexture2D(AI.FRAMEBUFFER, AI.COLOR_ATTACHMENT0, AI.TEXTURE_CUBE_MAP_POSITIVE_X + WI, II._hardwareTexture?.underlyingResource, QI) : AI.framebufferTexture2D(AI.FRAMEBUFFER, AI.COLOR_ATTACHMENT0, AI.TEXTURE_2D, II._hardwareTexture?.underlyingResource, QI);
      let cI = void 0 !== II.type ? this._getWebGLTextureType(II.type) : AI.UNSIGNED_BYTE;
      return gI ? TI || (TI = (0, lI.j)(II.type, 4 * RI * sI)) : cI === AI.UNSIGNED_BYTE ? (TI || (TI = new Uint8Array(4 * RI * sI)), cI = AI.UNSIGNED_BYTE) : (TI || (TI = new Float32Array(4 * RI * sI)), cI = AI.FLOAT), eI && this.flushFramebuffer(), AI.readPixels(MI, OI, RI, sI, AI.RGBA, cI, TI), AI.bindFramebuffer(AI.FRAMEBUFFER, this._currentFramebuffer), TI
    }, QI.ThinEngine.prototype._readTexturePixels = function(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        eI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        OI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(II, RI, sI, WI, QI, TI, eI, gI, MI, OI))
    }), (0, sI(43590).d)();
    let cI = !1;
    cI || (cI = !0, QI.ThinEngine.prototype._createDepthStencilCubeTexture = function(II, RI) {
      const sI = new eI.c(this, 12);
      if (sI.isCube = !0, 1 === this.cq) return gI.c.Error("Depth cube texture is not supported by WebGL 1."), sI;
      const WI = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...RI
        },
        QI = this._gl;
      this._bindTextureDirectly(QI.TEXTURE_CUBE_MAP, sI, !0), this._setupDepthStencilTexture(sI, II, WI.bilinearFiltering, WI.comparisonFunction);
      for (let TI = 0; TI < 6; TI++) WI.generateStencil ? QI.texImage2D(QI.TEXTURE_CUBE_MAP_POSITIVE_X + TI, 0, QI.DEPTH24_STENCIL8, II, II, 0, QI.DEPTH_STENCIL, QI.UNSIGNED_INT_24_8, null) : QI.texImage2D(QI.TEXTURE_CUBE_MAP_POSITIVE_X + TI, 0, QI.DEPTH_COMPONENT24, II, II, 0, QI.DEPTH_COMPONENT, QI.UNSIGNED_INT, null);
      return this._bindTextureDirectly(QI.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(sI), sI
    }, QI.ThinEngine.prototype._setCubeMapTextureParams = function(II, RI, sI) {
      const WI = this._gl;
      WI.texParameteri(WI.TEXTURE_CUBE_MAP, WI.TEXTURE_MAG_FILTER, WI.LINEAR), WI.texParameteri(WI.TEXTURE_CUBE_MAP, WI.TEXTURE_MIN_FILTER, RI ? WI.LINEAR_MIPMAP_LINEAR : WI.LINEAR), WI.texParameteri(WI.TEXTURE_CUBE_MAP, WI.TEXTURE_WRAP_S, WI.CLAMP_TO_EDGE), WI.texParameteri(WI.TEXTURE_CUBE_MAP, WI.TEXTURE_WRAP_T, WI.CLAMP_TO_EDGE), II.samplingMode = RI ? 3 : 2, RI && this.getCaps().textureMaxLevel && void 0 !== sI && sI > 0 && (WI.texParameteri(WI.TEXTURE_CUBE_MAP, WI.TEXTURE_MAX_LEVEL, sI), II._maxLodLevel = sI), this._bindTextureDirectly(WI.TEXTURE_CUBE_MAP, null)
    }, QI.ThinEngine.prototype.createCubeTexture = function(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        eI = arguments.length > 6 ? arguments[6] : void 0,
        OI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        lI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        AI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        cI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        zI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        JI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        qI = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const XI = this._gl;
      return this.createCubeTextureBase(II, RI, sI, !!WI, QI, TI, eI, OI, lI, AI, cI, zI, (II => this._bindTextureDirectly(XI.TEXTURE_CUBE_MAP, II, !0)), ((II, RI) => {
        const sI = this.needPOTTextures ? (0, MI.c)(RI[0].width, this._caps.maxCubemapTextureSize) : RI[0].width,
          TI = sI,
          OI = [XI.TEXTURE_CUBE_MAP_POSITIVE_X, XI.TEXTURE_CUBE_MAP_POSITIVE_Y, XI.TEXTURE_CUBE_MAP_POSITIVE_Z, XI.TEXTURE_CUBE_MAP_NEGATIVE_X, XI.TEXTURE_CUBE_MAP_NEGATIVE_Y, XI.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(XI.TEXTURE_CUBE_MAP, II, !0), this._unpackFlipY(!1);
        const lI = eI ? this._getInternalFormat(eI, II._useSRGBBuffer) : II._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : XI.RGBA;
        let AI = eI ? this._getInternalFormat(eI) : XI.RGBA;
        II._useSRGBBuffer && 1 === this.cq && (AI = lI);
        for (let WI = 0; WI < OI.length; WI++)
          if (RI[WI].width !== sI || RI[WI].height !== TI) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void gI.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = sI, this._workingCanvas.height = TI, this._workingContext.drawImage(RI[WI], 0, 0, RI[WI].width, RI[WI].height, 0, 0, sI, TI), XI.texImage2D(OI[WI], 0, lI, AI, XI.UNSIGNED_BYTE, this._workingCanvas)
          } else XI.texImage2D(OI[WI], 0, lI, AI, XI.UNSIGNED_BYTE, RI[WI]);
        WI || XI.generateMipmap(XI.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(II, !WI), II.width = sI, II.height = TI, II.isReady = !0, eI && (II.format = eI), II.onLoadedObservable.notifyObservers(II), II.onLoadedObservable.clear(), QI && QI()
      }), !!JI, qI)
    }, QI.ThinEngine.prototype.generateMipMapsForCubemap = function(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (II.generateMipMaps) {
        const sI = this._gl;
        this._bindTextureDirectly(sI.TEXTURE_CUBE_MAP, II, !0), sI.generateMipmap(sI.TEXTURE_CUBE_MAP), RI && this._bindTextureDirectly(sI.TEXTURE_CUBE_MAP, null)
      }
    });
    sI(43599);
    let zI = !1;
    zI || (zI = !0, QI.ThinEngine.prototype.setDepthStencilTexture = function(II, RI, sI, WI) {
      void 0 !== II && (RI && (this._boundUniforms[II] = RI), sI && sI.depthStencilTexture ? this._setTexture(II, sI, !1, !0, WI) : this._setTexture(II, null, void 0, void 0, WI))
    });
    let JI = !1;
    JI || (JI = !0, QI.ThinEngine.prototype.createRenderTargetCubeTexture = function(II, RI) {
      const sI = this._createHardwareRenderTargetWrapper(!1, !0, II),
        WI = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...RI
        };
      WI.generateStencilBuffer = WI.generateDepthBuffer && WI.generateStencilBuffer, (1 !== WI.type || this._caps.textureFloatLinearFiltering) && (2 !== WI.type || this._caps.textureHalfFloatLinearFiltering) || (WI.samplingMode = 1);
      const QI = this._gl,
        TI = new eI.c(this, 5);
      this._bindTextureDirectly(QI.TEXTURE_CUBE_MAP, TI, !0);
      const MI = this._getSamplingParameters(WI.samplingMode, WI.generateMipMaps);
      1 !== WI.type || this._caps.textureFloat || (WI.type = 0, gI.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), QI.texParameteri(QI.TEXTURE_CUBE_MAP, QI.TEXTURE_MAG_FILTER, MI.mag), QI.texParameteri(QI.TEXTURE_CUBE_MAP, QI.TEXTURE_MIN_FILTER, MI.min), QI.texParameteri(QI.TEXTURE_CUBE_MAP, QI.TEXTURE_WRAP_S, QI.CLAMP_TO_EDGE), QI.texParameteri(QI.TEXTURE_CUBE_MAP, QI.TEXTURE_WRAP_T, QI.CLAMP_TO_EDGE);
      for (let eI = 0; eI < 6; eI++) QI.texImage2D(QI.TEXTURE_CUBE_MAP_POSITIVE_X + eI, 0, this._getRGBABufferInternalSizedFormat(WI.type, WI.format), II, II, 0, this._getInternalFormat(WI.format), this._getWebGLTextureType(WI.type), null);
      const OI = QI.createFramebuffer();
      return this._bindUnboundFramebuffer(OI), sI._depthStencilBuffer = this._setupFramebufferDepthAttachments(WI.generateStencilBuffer, WI.generateDepthBuffer, II, II), WI.generateMipMaps && QI.generateMipmap(QI.TEXTURE_CUBE_MAP), this._bindTextureDirectly(QI.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), sI._framebuffer = OI, sI._generateDepthBuffer = WI.generateDepthBuffer, sI._generateStencilBuffer = WI.generateStencilBuffer, TI.width = II, TI.height = II, TI.isReady = !0, TI.isCube = !0, TI.samples = 1, TI.generateMipMaps = WI.generateMipMaps, TI.samplingMode = WI.samplingMode, TI.type = WI.type, TI.format = WI.format, this._internalTexturesCache.push(TI), sI.setTextures(TI), sI
    });
    var qI = sI(43612),
      XI = sI(43621);
    let wI = !1;
    wI || (wI = !0, QI.ThinEngine.prototype.createPrefilteredCubeTexture = function(II, RI, WI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        OI = arguments.length > 6 ? arguments[6] : void 0,
        lI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        AI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        cI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(II, RI, null, !1, (async II => {
        if (!II) return void(TI && TI(null));
        const MI = II.texture;
        if (AI ? II.info.sphericalPolynomial && (MI._sphericalPolynomial = II.info.sphericalPolynomial) : MI._sphericalPolynomial = MI._sphericalPolynomial ?? new qI.f, MI._source = 9, this.getCaps().textureLOD) return void(TI && TI(MI));
        const OI = this._gl,
          lI = II.width;
        if (!lI) return;
        const {
          DDSTools: cI
        } = await sI.e(659).then((() => sI(56651))), zI = [];
        for (let sI = 0; sI < 3; sI++) {
          const TI = 1 - sI / 2,
            AI = QI,
            JI = Math.log2(lI) * WI + QI,
            qI = AI + (JI - AI) * TI,
            wI = Math.round(Math.min(Math.max(qI, 0), JI)),
            EI = new eI.c(this, 2);
          if (EI.type = MI.type, EI.format = MI.format, EI.width = Math.pow(2, Math.max(Math.log2(lI) - wI, 0)), EI.height = EI.width, EI.isCube = !0, EI._cachedWrapU = 0, EI._cachedWrapV = 0, this._bindTextureDirectly(OI.TEXTURE_CUBE_MAP, EI, !0), EI.samplingMode = 2, OI.texParameteri(OI.TEXTURE_CUBE_MAP, OI.TEXTURE_MAG_FILTER, OI.LINEAR), OI.texParameteri(OI.TEXTURE_CUBE_MAP, OI.TEXTURE_MIN_FILTER, OI.LINEAR), OI.texParameteri(OI.TEXTURE_CUBE_MAP, OI.TEXTURE_WRAP_S, OI.CLAMP_TO_EDGE), OI.texParameteri(OI.TEXTURE_CUBE_MAP, OI.TEXTURE_WRAP_T, OI.CLAMP_TO_EDGE), II.isDDS) {
            const RI = II.info,
              sI = II.data;
            this._unpackFlipY(RI.isCompressed), cI.UploadDDSLevels(this, EI, sI, RI, !0, 6, wI)
          } else gI.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(OI.TEXTURE_CUBE_MAP, null);
          const kI = new XI.b(RI);
          kI._isCube = !0, kI._texture = EI, EI.isReady = !0, zI.push(kI)
        }
        MI._lodTextureHigh = zI[2], MI._lodTextureMid = zI[1], MI._lodTextureLow = zI[0], TI && TI(MI)
      }), MI, OI, lI, AI, WI, QI, null, void 0, !1, cI)
    });
    var EI = sI(43547);
    let kI = !1;
    kI || (kI = !0, QI.ThinEngine.prototype.createUniformBuffer = function(II, RI) {
      const sI = this._gl.createBuffer();
      if (!sI) throw new Error("Unable to create uniform buffer");
      const WI = new EI.e(sI);
      return this.bindUniformBuffer(WI), II instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, II, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(II), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), WI.references = 1, WI
    }, QI.ThinEngine.prototype.createDynamicUniformBuffer = function(II, RI) {
      const sI = this._gl.createBuffer();
      if (!sI) throw new Error("Unable to create dynamic uniform buffer");
      const WI = new EI.e(sI);
      return this.bindUniformBuffer(WI), II instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, II, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(II), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), WI.references = 1, WI
    }, QI.ThinEngine.prototype.updateUniformBuffer = function(II, RI, sI, WI) {
      this.bindUniformBuffer(II), void 0 === sI && (sI = 0), void 0 === WI ? RI instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, sI, RI) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, sI, new Float32Array(RI)) : RI instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, RI.subarray(sI, sI + WI)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(RI).subarray(sI, sI + WI)), this.bindUniformBuffer(null)
    }, QI.ThinEngine.prototype.bindUniformBuffer = function(II) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, II ? II.underlyingResource : null)
    }, QI.ThinEngine.prototype.bindUniformBufferBase = function(II, RI, sI) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, RI, II ? II.underlyingResource : null)
    }, QI.ThinEngine.prototype.bindUniformBlock = function(II, RI, sI) {
      const WI = II.program,
        QI = this._gl.getUniformBlockIndex(WI, RI);
      4294967295 !== QI && this._gl.uniformBlockBinding(WI, QI, sI)
    });
    var bI = sI(43499),
      xI = sI(43527);
    let SI = !1;
    SI || (SI = !0, xI.e.prototype.displayLoadingUI = function() {
      if (!(0, bI.l)()) return;
      const II = this.loadingScreen;
      II && II.displayLoadingUI()
    }, xI.e.prototype.hideLoadingUI = function() {
      if (!(0, bI.l)()) return;
      const II = this._loadingScreen;
      II && II.hideLoadingUI()
    }, Object.defineProperty(xI.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = xI.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(II) {
        this._loadingScreen = II
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(xI.e.prototype, "loadingUIText", {
      set: function(II) {
        this.loadingScreen.loadingUIText = II
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(xI.e.prototype, "loadingUIBackgroundColor", {
      set: function(II) {
        this.loadingScreen.loadingUIBackgroundColor = II
      },
      enumerable: !0,
      configurable: !0
    })), (0, sI(43575).b)();
    let HI = !1;
    HI || (HI = !0, xI.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, xI.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, xI.e.prototype.setDepthFunction = function(II) {
      this._depthCullingState.depthFunc = II
    }, xI.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, xI.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, xI.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, xI.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, xI.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, xI.e.prototype.setDepthWrite = function(II) {
      this._depthCullingState.depthMask = II
    }, xI.e.prototype.setAlphaConstants = function(II, RI, sI, WI) {
      this._alphaState.setAlphaBlendConstants(II, RI, sI, WI)
    }, xI.e.prototype.getAlphaMode = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[II]
    }, xI.e.prototype.getAlphaEquation = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[II]
    });
    let pI = !1;
    pI || (pI = !0, xI.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, xI.e.prototype.setStencilBuffer = function(II) {
      this._stencilState.stencilTest = II
    }, xI.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, xI.e.prototype.setStencilMask = function(II) {
      this._stencilState.stencilMask = II
    }, xI.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, xI.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, xI.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, xI.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, xI.e.prototype.setStencilFunction = function(II) {
      this._stencilState.stencilFunc = II
    }, xI.e.prototype.setStencilBackFunction = function(II) {
      this._stencilState.stencilBackFunc = II
    }, xI.e.prototype.setStencilFunctionReference = function(II) {
      this._stencilState.stencilFuncRef = II
    }, xI.e.prototype.setStencilFunctionMask = function(II) {
      this._stencilState.stencilFuncMask = II
    }, xI.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, xI.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, xI.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, xI.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, xI.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, xI.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, xI.e.prototype.setStencilOperationFail = function(II) {
      this._stencilState.stencilOpStencilFail = II
    }, xI.e.prototype.setStencilBackOperationFail = function(II) {
      this._stencilState.stencilBackOpStencilFail = II
    }, xI.e.prototype.setStencilOperationDepthFail = function(II) {
      this._stencilState.stencilOpDepthFail = II
    }, xI.e.prototype.setStencilBackOperationDepthFail = function(II) {
      this._stencilState.stencilBackOpDepthFail = II
    }, xI.e.prototype.setStencilOperationPass = function(II) {
      this._stencilState.stencilOpStencilDepthPass = II
    }, xI.e.prototype.setStencilBackOperationPass = function(II) {
      this._stencilState.stencilBackOpStencilDepthPass = II
    }, xI.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, xI.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    sI(43657);
    let vI = !1;
    vI || (vI = !0, xI.e.prototype.createDepthStencilTexture = function(II, RI, sI) {
      if (RI.isCube) {
        const sI = II.width || II;
        return this._createDepthStencilCubeTexture(sI, RI)
      }
      return this._createDepthStencilTexture(II, RI, sI)
    });
    sI(43665), sI(43698);
    let KI = !1;
    KI || (KI = !0, QI.ThinEngine.prototype.enableScissor = function(II, RI, sI, WI) {
      const QI = this._gl;
      QI.enable(QI.SCISSOR_TEST), QI.scissor(II, RI, sI, WI)
    }, QI.ThinEngine.prototype.disableScissor = function() {
      const II = this._gl;
      II.disable(II.SCISSOR_TEST)
    })
  },
  43457: (II, RI, sI) => {
    sI.d(RI, {
      e: () => xI
    });
    var WI = sI(43459),
      QI = sI(40261),
      TI = sI(43469),
      eI = sI(43529);
    class gI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new MI(II)
      }
      sampleFrame() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const RI = II - this._lastFrameTimeMs;
            this._rollingFrameTime.add(RI)
          }
          this._lastFrameTimeMs = II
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
        const II = this._rollingFrameTime.history(0);
        return 0 === II ? 0 : 1e3 / II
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
    class MI {
      constructor(II) {
        this._samples = new Array(II), this.reset()
      }
      add(II) {
        let RI;
        if (this.isSaturated()) {
          const II = this._samples[this._pos];
          RI = II - this.average, this.average -= RI / (this._sampleCount - 1), this._m2 -= RI * (II - this.average)
        } else this._sampleCount++;
        RI = II - this.average, this.average += RI / this._sampleCount, this._m2 += RI * (II - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = II, this._pos++, this._pos %= this._samples.length
      }
      history(II) {
        if (II >= this._sampleCount || II >= this._samples.length) return 0;
        const RI = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(RI - II)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(II) {
        const RI = this._samples.length;
        return (II % RI + RI) % RI
      }
    }
    var OI = sI(43547),
      lI = sI(41907),
      AI = sI(43559),
      cI = sI(43527),
      zI = sI(43499);

    function JI(II) {
      const RI = function(II) {
        if (!(0, zI.e)() || !document.body) return null;
        const RI = document.createElement("span");
        RI.textContent = "Hg", RI.style.font = II;
        const sI = document.createElement("div");
        sI.style.display = "inline-block", sI.style.width = "1px", sI.style.height = "0px", sI.style.verticalAlign = "bottom";
        const WI = document.createElement("div");
        let QI, TI;
        WI.style.whiteSpace = "nowrap", WI.appendChild(RI), WI.appendChild(sI), document.body.appendChild(WI);
        try {
          TI = sI.getBoundingClientRect().top - RI.getBoundingClientRect().top, sI.style.verticalAlign = "baseline", QI = sI.getBoundingClientRect().top - RI.getBoundingClientRect().top
        } finally {
          document.body.removeChild(WI)
        }
        const eI = {
          ascent: QI,
          height: TI,
          descent: TI - QI
        };
        return qI(eI) ? eI : null
      }(II);
      if (RI) return RI;
      const sI = function(II) {
        let RI = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? RI = new OffscreenCanvas(64, 64) : (0, zI.e)() && "function" === typeof document.createElement && (RI = document.createElement("canvas"), RI.width = 64, RI.height = 64);
          const sI = RI?.getContext("2d");
          if (!sI) return null;
          sI.font = II;
          const WI = sI.measureText("Hg"),
            QI = Number(WI.actualBoundingBoxAscent ?? WI.fontBoundingBoxAscent),
            TI = Number(WI.actualBoundingBoxDescent ?? WI.fontBoundingBoxDescent),
            eI = {
              ascent: QI,
              height: QI + TI,
              descent: TI
            };
          return qI(eI) ? eI : null
        } catch {
          return null
        } finally {
          const II = RI;
          "function" === typeof II?.dispose && II.dispose()
        }
      }(II);
      return sI || function(II) {
        const RI = Math.max(1, function(II) {
            const RI = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(II || ""));
            return RI ? Number(RI[1]) : 16
          }(II)),
          sI = .8 * RI,
          WI = .2 * RI;
        return {
          ascent: sI,
          height: sI + WI,
          descent: WI
        }
      }(II)
    }

    function qI(II) {
      return Number.isFinite(II.ascent) && Number.isFinite(II.height) && Number.isFinite(II.descent) && II.height > 0
    }

    function XI(II) {
      if (II.requestPointerLock) {
        const RI = II.requestPointerLock();
        RI instanceof Promise ? RI.then((() => {
          II.focus()
        })).catch((() => {})) : II.focus()
      }
    }
    var wI = sI(43569),
      EI = sI(43521),
      kI = sI(43575),
      bI = sI(43578);
    class xI extends TI.ThinEngine {
      static get NpmPackage() {
        return cI.e.NpmPackage
      }
      static get Version() {
        return cI.e.Version
      }
      static get Instances() {
        return QI.e.Instances
      }
      static get LastCreatedEngine() {
        return QI.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return QI.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(II) {
        return cI.e.DefaultLoadingScreenFactory(II)
      }
      get _supportsHardwareTextureRescaling() {
        return !!xI._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, kI.b)(), (0, bI.e)(), super(II, RI, sI, WI), this._performanceMonitor = new gI, this._drawCalls = new wI.d, II && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(II) {
        super._sharedInit(II),
          function(II, RI, sI) {
            II._onCanvasFocus = () => {
              II.onCanvasFocusObservable.notifyObservers(II)
            }, II._onCanvasBlur = () => {
              II.onCanvasBlurObservable.notifyObservers(II)
            }, II._onCanvasContextMenu = RI => {
              II.disableContextMenu && RI.preventDefault()
            }, RI.addEventListener("focus", II._onCanvasFocus), RI.addEventListener("blur", II._onCanvasBlur), RI.addEventListener("contextmenu", II._onCanvasContextMenu), II._onBlur = () => {
              II.disablePerformanceMonitorInBackground && II.performanceMonitor.disable(), II._windowIsBackground = !0
            }, II._onFocus = () => {
              II.disablePerformanceMonitorInBackground && II.performanceMonitor.enable(), II._windowIsBackground = !1
            }, II._onCanvasPointerOut = sI => {
              document.elementFromPoint(sI.clientX, sI.clientY) !== RI && II.onCanvasPointerOutObservable.notifyObservers(sI)
            };
            const WI = II.getHostWindow();
            WI && "function" === typeof WI.addEventListener && (WI.addEventListener("blur", II._onBlur), WI.addEventListener("focus", II._onFocus)), RI.addEventListener("pointerout", II._onCanvasPointerOut), sI.doNotHandleTouchAction || function(II) {
              II && II.setAttribute && (II.setAttribute("touch-action", "none"), II.style.touchAction = "none", II.style.webkitTapHighlightColor = "transparent")
            }(RI), !cI.e.audioEngine && sI.audioEngine && cI.e.AudioEngineFactory && (cI.e.audioEngine = cI.e.AudioEngineFactory(II.getRenderingCanvas(), II.getAudioContext(), II.getAudioDestination())), (0, zI.e)() && (II._onFullscreenChange = () => {
              II.isFullscreen = !!document.fullscreenElement, II.isFullscreen && II._pointerLockRequested && RI && XI(RI)
            }, document.addEventListener("fullscreenchange", II._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", II._onFullscreenChange, !1), II._onPointerLockChange = () => {
              II.isPointerLock = document.pointerLockElement === RI
            }, document.addEventListener("pointerlockchange", II._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", II._onPointerLockChange, !1)), II.enableOfflineSupport = void 0 !== cI.e.OfflineProviderFactory, II._deterministicLockstep = !!sI.deterministicLockstep, II._lockstepMaxSteps = sI.lockstepMaxSteps || 0, II._timeStep = sI.timeStep || 1 / 60
          }(this, II, this._creationOptions)
      }
      resizeImageBitmap(II, RI, sI) {
        return function(II, RI, sI, WI) {
          const QI = II.createCanvas(sI, WI).getContext("2d");
          if (!QI) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return QI.drawImage(RI, 0, 0), QI.getImageData(0, 0, sI, WI).data
        }(this, II, RI, sI)
      }
      async _createImageBitmapFromSource(II, RI) {
        return await async function(II, RI, sI) {
          return await new Promise(((WI, QI) => {
            const TI = new Image;
            TI.onload = () => {
              TI.decode().then((() => {
                II.createImageBitmap(TI, sI).then((II => {
                  WI(II)
                }))
              }))
            }, TI.onerror = () => {
              QI(`Error loading image ${TI.src}`)
            }, TI.src = RI
          }))
        }(this, II, RI)
      }
      switchFullscreen(II) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(II)
      }
      enterFullscreen(II) {
        this.isFullscreen || (this._pointerLockRequested = II, this._renderingCanvas && function(II) {
          const RI = II.requestFullscreen || II.webkitRequestFullscreen;
          RI && RI.call(II)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const II = document;
          document.exitFullscreen ? document.exitFullscreen() : II.webkitCancelFullScreen && II.webkitCancelFullScreen()
        }()
      }
      setDitheringState(II) {
        II ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(II) {
        II ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(II, RI, sI, WI) {
        const QI = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(II, RI, sI, WI), QI
      }
      scissorClear(II, RI, sI, WI, QI) {
        this.enableScissor(II, RI, sI, WI), this.clear(QI, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(II) {
        const RI = this._gl.getAttachedShaders(II);
        return RI ? this._gl.getShaderSource(RI[0]) : null
      }
      getFragmentShaderSource(II) {
        const RI = this._gl.getAttachedShaders(II);
        return RI ? this._gl.getShaderSource(RI[1]) : null
      }
      set framebufferDimensionsObject(II) {
        this._framebufferDimensionsObject = II, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const II of this.scenes) II.resetCachedMaterial(), II._rebuildGeometries();
        for (const II of this._virtualScenes) II.resetCachedMaterial(), II._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(II) {
        return JI(II)
      }
      enterPointerlock() {
        this._renderingCanvas && XI(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      iK() {
        this._measureFps(), super.iK()
      }
      _deletePipelineContext(II) {
        const RI = II;
        RI && RI.program && RI.transformFeedback && (this.deleteTransformFeedback(RI.transformFeedback), RI.transformFeedback = null), super._deletePipelineContext(II)
      }
      createShaderProgram(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        QI = QI || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const eI = super.createShaderProgram(II, RI, sI, WI, QI, TI);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), eI
      }
      _createShaderProgram(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const TI = WI.createProgram();
        if (II.program = TI, !TI) throw new Error("Unable to create program");
        if (WI.attachShader(TI, RI), WI.attachShader(TI, sI), this.cq > 1 && QI) {
          const RI = this.createTransformFeedback();
          this.bindTransformFeedback(RI), this.setTranformFeedbackVaryings(TI, QI), II.transformFeedback = RI
        }
        return WI.linkProgram(TI), this.cq > 1 && QI && this.bindTransformFeedback(null), II.context = WI, II.vertexShader = RI, II.fragmentShader = sI, II.isParallelCompiled || this._finalizePipelineContext(II), TI
      }
      _releaseTexture(II) {
        super._releaseTexture(II)
      }
      _releaseRenderTargetWrapper(II) {
        super._releaseRenderTargetWrapper(II);
        for (const RI of this.scenes) {
          for (const sI of RI.postProcesses) sI._outputTexture === II && (sI._outputTexture = null);
          for (const sI of RI.cameras)
            for (const RI of sI._postProcesses) RI && RI._outputTexture === II && (RI._outputTexture = null)
        }
      }
      _rescaleTexture(II, RI, sI, WI, QI) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const TI = this.createRenderTargetTexture({
          width: RI.width,
          height: RI.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && xI._RescalePostProcessFactory && (this._rescalePostProcess = xI._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const eI = () => {
              this._rescalePostProcess.onApply = function(RI) {
                RI._bindTexture("textureSampler", II)
              };
              let eI = sI;
              eI || (eI = this.scenes[this.scenes.length - 1]), eI.postProcessManager.directRender([this._rescalePostProcess], TI, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, RI, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, WI, 0, 0, RI.width, RI.height, 0), this.unBindFramebuffer(TI), TI.dispose(), QI && QI()
            },
            gI = this._rescalePostProcess.getEffect();
          gI ? gI.executeWhenCompiled(eI) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((II => {
            II.executeWhenCompiled(eI)
          }))
        }
      }
      wrapWebGLTexture(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const eI = new AI.c(II, this._gl),
          gI = new WI.c(this, 15, !0);
        return gI._hardwareTexture = eI, gI.baseWidth = QI, gI.baseHeight = TI, gI.width = QI, gI.height = TI, gI.isReady = !0, gI.useMipMaps = RI, this.updateTextureSamplingMode(sI, gI), gI
      }
      updateWrappedWebGLTexture(II, RI) {
        if (15 !== II.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const WI of this._renderTargetWrapperCache)
          if (WI.textures?.includes(II)) {
            if (WI.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (WI._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } II._hardwareTexture = new AI.c(RI, this._gl), II.isReady = !0, II._cachedCoordinatesMode = null, II._cachedWrapU = null, II._cachedWrapV = null, II._cachedWrapR = null, II._cachedAnisotropicFilteringLevel = null;
        for (const WI in this._boundTexturesCache) this._boundTexturesCache[WI] === II && (this._boundTexturesCache[WI] = null);
        this.updateTextureSamplingMode(II.samplingMode, II);
        const sI = this._gl;
        for (const WI of this._renderTargetWrapperCache) {
          if (WI.texture !== II) continue;
          const QI = WI,
            TI = WI.samples,
            eI = TI > 1;
          QI._framebuffer && sI.deleteFramebuffer(QI._framebuffer), !eI && QI._depthStencilBuffer && (sI.deleteRenderbuffer(QI._depthStencilBuffer), QI._depthStencilBuffer = null);
          const gI = this._currentFramebuffer,
            MI = sI.createFramebuffer();
          this._bindUnboundFramebuffer(MI), sI.framebufferTexture2D(sI.FRAMEBUFFER, sI.COLOR_ATTACHMENT0, sI.TEXTURE_2D, RI, 0), eI || (QI._depthStencilBuffer = this._setupFramebufferDepthAttachments(WI._generateStencilBuffer, WI._generateDepthBuffer, WI.width, WI.height)), this._bindUnboundFramebuffer(gI), QI._framebuffer = MI, eI && (WI._samples = 1, this.updateRenderTargetTextureSampleCount(QI, TI))
        }
      }
      _uploadImageToTexture(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const QI = this._gl,
          TI = this._getWebGLTextureType(II.type),
          eI = this._getInternalFormat(II.format),
          gI = this._getRGBABufferInternalSizedFormat(II.type, eI),
          MI = II.isCube ? QI.TEXTURE_CUBE_MAP : QI.TEXTURE_2D;
        this._bindTextureDirectly(MI, II, !0), this._unpackFlipY(II.invertY);
        let OI = QI.TEXTURE_2D;
        II.isCube && (OI = QI.TEXTURE_CUBE_MAP_POSITIVE_X + sI), QI.texImage2D(OI, WI, gI, eI, TI, RI), this._bindTextureDirectly(MI, null, !0)
      }
      updateTextureComparisonFunction(II, RI) {
        if (1 === this.cq) return void lI.c.Error("WebGL 1 does not support texture comparison.");
        const sI = this._gl;
        II.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, II, !0), 0 === RI ? (sI.texParameteri(sI.TEXTURE_CUBE_MAP, sI.TEXTURE_COMPARE_FUNC, 515), sI.texParameteri(sI.TEXTURE_CUBE_MAP, sI.TEXTURE_COMPARE_MODE, sI.NONE)) : (sI.texParameteri(sI.TEXTURE_CUBE_MAP, sI.TEXTURE_COMPARE_FUNC, RI), sI.texParameteri(sI.TEXTURE_CUBE_MAP, sI.TEXTURE_COMPARE_MODE, sI.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, II, !0), 0 === RI ? (sI.texParameteri(sI.TEXTURE_2D, sI.TEXTURE_COMPARE_FUNC, 515), sI.texParameteri(sI.TEXTURE_2D, sI.TEXTURE_COMPARE_MODE, sI.NONE)) : (sI.texParameteri(sI.TEXTURE_2D, sI.TEXTURE_COMPARE_FUNC, RI), sI.texParameteri(sI.TEXTURE_2D, sI.TEXTURE_COMPARE_MODE, sI.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), II._comparisonFunction = RI
      }
      createInstancesBuffer(II) {
        const RI = this._gl.createBuffer();
        if (!RI) throw new Error("Unable to create instance buffer");
        const sI = new OI.e(RI);
        return sI.capacity = II, this.bindArrayBuffer(sI), this._gl.bufferData(this._gl.ARRAY_BUFFER, II, this._gl.DYNAMIC_DRAW), sI.references = 1, sI
      }
      deleteInstancesBuffer(II) {
        this._gl.deleteBuffer(II)
      }
      async _clientWaitAsync(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const WI = this._gl;
        return await new Promise(((QI, TI) => {
          (0, EI.e)((() => {
            const sI = WI.clientWaitSync(II, RI, 0);
            if (sI == WI.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return sI != WI.TIMEOUT_EXPIRED
          }), QI, TI, sI)
        }))
      }
      _readPixelsAsync(II, RI, sI, WI, QI, TI, eI) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const gI = this._gl,
          MI = gI.createBuffer();
        gI.bindBuffer(gI.PIXEL_PACK_BUFFER, MI), gI.bufferData(gI.PIXEL_PACK_BUFFER, eI.byteLength, gI.STREAM_READ), gI.readPixels(II, RI, sI, WI, QI, TI, 0), gI.bindBuffer(gI.PIXEL_PACK_BUFFER, null);
        const OI = gI.fenceSync(gI.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return OI ? (gI.flush(), this._clientWaitAsync(OI, 0, 10).then((() => (gI.deleteSync(OI), gI.bindBuffer(gI.PIXEL_PACK_BUFFER, MI), gI.getBufferSubData(gI.PIXEL_PACK_BUFFER, 0, eI), gI.bindBuffer(gI.PIXEL_PACK_BUFFER, null), gI.deleteBuffer(MI), eI)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(II, RI) {
            1 === QI.e.Instances.length && cI.e.audioEngine && (cI.e.audioEngine.dispose(), cI.e.audioEngine = null);
            const sI = II.getHostWindow();
            sI && "function" === typeof sI.removeEventListener && (sI.removeEventListener("blur", II._onBlur), sI.removeEventListener("focus", II._onFocus)), RI && (RI.removeEventListener("focus", II._onCanvasFocus), RI.removeEventListener("blur", II._onCanvasBlur), RI.removeEventListener("pointerout", II._onCanvasPointerOut), RI.removeEventListener("contextmenu", II._onCanvasContextMenu)), (0, zI.e)() && (document.removeEventListener("fullscreenchange", II._onFullscreenChange), document.removeEventListener("mozfullscreenchange", II._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", II._onFullscreenChange), document.removeEventListener("msfullscreenchange", II._onFullscreenChange), document.removeEventListener("pointerlockchange", II._onPointerLockChange), document.removeEventListener("mspointerlockchange", II._onPointerLockChange), document.removeEventListener("mozpointerlockchange", II._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", II._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    xI.ALPHA_DISABLE = 0, xI.ALPHA_ADD = 1, xI.ALPHA_COMBINE = 2, xI.ALPHA_SUBTRACT = 3, xI.ALPHA_MULTIPLY = 4, xI.ALPHA_MAXIMIZED = 5, xI.ALPHA_ONEONE = 6, xI.ALPHA_PREMULTIPLIED = 7, xI.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, xI.ALPHA_INTERPOLATE = 9, xI.ALPHA_SCREENMODE = 10, xI.DELAYLOADSTATE_NONE = 0, xI.DELAYLOADSTATE_LOADED = 1, xI.DELAYLOADSTATE_LOADING = 2, xI.DELAYLOADSTATE_NOTLOADED = 4, xI.NEVER = 512, xI.ALWAYS = 519, xI.LESS = 513, xI.EQUAL = 514, xI.LEQUAL = 515, xI.GREATER = 516, xI.GEQUAL = 518, xI.NOTEQUAL = 517, xI.KEEP = 7680, xI.REPLACE = 7681, xI.INCR = 7682, xI.DECR = 7683, xI.INVERT = 5386, xI.INCR_WRAP = 34055, xI.DECR_WRAP = 34056, xI.TEXTURE_CLAMP_ADDRESSMODE = 0, xI.TEXTURE_WRAP_ADDRESSMODE = 1, xI.TEXTURE_MIRROR_ADDRESSMODE = 2, xI.TEXTUREFORMAT_ALPHA = 0, xI.TEXTUREFORMAT_LUMINANCE = 1, xI.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, xI.TEXTUREFORMAT_RGB = 4, xI.TEXTUREFORMAT_RGBA = 5, xI.TEXTUREFORMAT_RED = 6, xI.TEXTUREFORMAT_R = 6, xI.TEXTUREFORMAT_R16_UNORM = 33322, xI.TEXTUREFORMAT_RG16_UNORM = 33324, xI.TEXTUREFORMAT_RGB16_UNORM = 32852, xI.TEXTUREFORMAT_RGBA16_UNORM = 32859, xI.TEXTUREFORMAT_R16_SNORM = 36760, xI.TEXTUREFORMAT_RG16_SNORM = 36761, xI.TEXTUREFORMAT_RGB16_SNORM = 36762, xI.TEXTUREFORMAT_RGBA16_SNORM = 36763, xI.TEXTUREFORMAT_RG = 7, xI.TEXTUREFORMAT_RED_INTEGER = 8, xI.TEXTUREFORMAT_R_INTEGER = 8, xI.TEXTUREFORMAT_RG_INTEGER = 9, xI.TEXTUREFORMAT_RGB_INTEGER = 10, xI.TEXTUREFORMAT_RGBA_INTEGER = 11, xI.TEXTURETYPE_UNSIGNED_BYTE = 0, xI.TEXTURETYPE_UNSIGNED_INT = 0, xI.TEXTURETYPE_FLOAT = 1, xI.TEXTURETYPE_HALF_FLOAT = 2, xI.TEXTURETYPE_BYTE = 3, xI.TEXTURETYPE_SHORT = 4, xI.TEXTURETYPE_UNSIGNED_SHORT = 5, xI.TEXTURETYPE_INT = 6, xI.TEXTURETYPE_UNSIGNED_INTEGER = 7, xI.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, xI.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, xI.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, xI.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, xI.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, xI.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, xI.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, xI.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, xI.TEXTURE_NEAREST_SAMPLINGMODE = 1, xI.TEXTURE_BILINEAR_SAMPLINGMODE = 2, xI.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, xI.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, xI.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, xI.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, xI.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, xI.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, xI.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, xI.TEXTURE_NEAREST_LINEAR = 7, xI.TEXTURE_NEAREST_NEAREST = 1, xI.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, xI.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, xI.TEXTURE_LINEAR_LINEAR = 2, xI.TEXTURE_LINEAR_NEAREST = 12, xI.TEXTURE_EXPLICIT_MODE = 0, xI.TEXTURE_SPHERICAL_MODE = 1, xI.TEXTURE_PLANAR_MODE = 2, xI.TEXTURE_CUBIC_MODE = 3, xI.TEXTURE_PROJECTION_MODE = 4, xI.TEXTURE_SKYBOX_MODE = 5, xI.TEXTURE_INVCUBIC_MODE = 6, xI.TEXTURE_EQUIRECTANGULAR_MODE = 7, xI.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, xI.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, xI.SCALEMODE_FLOOR = 1, xI.SCALEMODE_NEAREST = 2, xI.SCALEMODE_CEILING = 3
  },
  43607: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(43567);
    class QI {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(II) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = II, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, II && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, WI.b)(II.format))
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
      getBaseArrayLayer(II) {
        if (!this._textures) return -1;
        const RI = this._textures[II],
          sI = this._layerIndices?.[II] ?? 0,
          WI = this._faceIndices?.[II] ?? 0;
        return RI.isCube ? 6 * sI + WI : RI.is3D ? 0 : sI
      }
      get samples() {
        return this._samples
      }
      setSamples(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === II && !sI) return II;
        const WI = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, II, RI) : this._engine.updateRenderTargetTextureSampleCount(this, II);
        return this._samples = II, WI
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(II, RI, sI, WI, QI) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = II, this._isCube = RI, this._size = sI, this._engine = WI, this._depthStencilTexture = null, this.label = QI
      }
      setTextures(II) {
        Array.isArray(II) ? this._textures = II : this._textures = II ? [II] : null
      }
      setTexture(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[RI] !== II && (this._textures[RI] && sI && this._textures[RI].dispose(), this._textures[RI] = II)
      }
      setLayerAndFaceIndices(II, RI) {
        this._layerIndices = II, this._faceIndices = RI
      }
      setLayerAndFaceIndex() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== RI && RI >= 0 && (this._layerIndices[II] = RI), void 0 !== sI && sI >= 0 && (this._faceIndices[II] = sI)
      }
      createDepthStencilTexture() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = sI, this._depthStencilTextureLabel = TI, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: RI,
          comparisonFunction: II,
          generateStencil: sI,
          isCube: this._isCube,
          samples: WI,
          depthTextureFormat: QI,
          label: TI
        }, this), this._depthStencilTexture
      }
      _shareDepth(II) {
        this.shareDepth(II)
      }
      shareDepth(II) {
        this._depthStencilTexture && (II._depthStencilTexture && II._depthStencilTexture.dispose(), II._depthStencilTexture = this._depthStencilTexture, II._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(II) {
        this.texture && this.texture._swapAndDie(II), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let II = null;
        if (this._isMulti) {
          const RI = this.textures;
          if (RI && RI.length > 0) {
            let sI = !1,
              WI = RI.length,
              QI = -1;
            const TI = RI[RI.length - 1]._source;
            14 !== TI && 12 !== TI || (sI = !0, QI = RI[RI.length - 1].format, WI--);
            const eI = [],
              gI = [],
              MI = [],
              OI = [],
              lI = [],
              AI = [],
              cI = [],
              zI = {};
            for (let II = 0; II < WI; ++II) {
              const sI = RI[II];
              eI.push(sI.samplingMode), gI.push(sI.type), MI.push(sI.format);
              void 0 !== zI[sI.uniqueId] ? (OI.push(-1), cI.push(0)) : (zI[sI.uniqueId] = II, sI.is2DArray ? (OI.push(35866), cI.push(sI.depth)) : sI.isCube ? (OI.push(34067), cI.push(0)) : sI.is3D ? (OI.push(32879), cI.push(sI.depth)) : (OI.push(3553), cI.push(0))), this._faceIndices && lI.push(this._faceIndices[II] ?? 0), this._layerIndices && AI.push(this._layerIndices[II] ?? 0)
            }
            const JI = {
                samplingModes: eI,
                generateMipMaps: RI[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: sI,
                depthTextureFormat: QI,
                types: gI,
                formats: MI,
                VOI: WI,
                targetTypes: OI,
                faceIndex: lI,
                layerIndex: AI,
                layerCounts: cI,
                label: this.label
              },
              qI = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            II = this._engine.createMultipleRenderTarget(qI, JI);
            for (let XI = 0; XI < WI; ++XI) {
              if (-1 !== OI[XI]) continue;
              const sI = zI[RI[XI].uniqueId];
              II.setTexture(II.textures[sI], XI)
            }
          }
        } else {
          const RI = {};
          if (RI.generateDepthBuffer = this._generateDepthBuffer, RI.generateMipMaps = this.texture?.generateMipMaps ?? !1, RI.generateStencilBuffer = this._generateStencilBuffer, RI.samplingMode = this.texture?.samplingMode, RI.type = this.texture?.type, RI.format = this.texture?.format, RI.noColorAttachment = !this._textures, RI.label = this.label, this.isCube) II = this._engine.createRenderTargetCubeTexture(this.width, RI);
          else {
            const sI = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            II = this._engine.createRenderTargetTexture(sI, RI)
          }
          II.texture && (II.texture.isReady = !0)
        }
        return II
      }
      _swapRenderTargetWrapper(II) {
        if (this._textures && II._textures)
          for (let RI = 0; RI < this._textures.length; ++RI) this._textures[RI]._swapAndDie(II._textures[RI], !1), II._textures[RI].isReady = !0;
        this._depthStencilTexture && II._depthStencilTexture && (this._depthStencilTexture._swapAndDie(II._depthStencilTexture), II._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const II = this._cloneRenderTargetWrapper();
        if (II) {
          if (this._depthStencilTexture) {
            const RI = this._depthStencilTexture.samplingMode,
              sI = this._depthStencilTexture.format,
              WI = 2 === RI || 3 === RI || 11 === RI;
            II.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, WI, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, sI, this._depthStencilTextureLabel)
          }
          this.samples > 1 && II.setSamples(this.samples), II._swapRenderTargetWrapper(this), II.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let II = 0; II < this._textures.length; ++II) this._textures[II].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  44069: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      static get ForceFullSceneLoadingForIncremental() {
        return WI._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(II) {
        WI._ForceFullSceneLoadingForIncremental = II
      }
      static get ShowLoadingScreen() {
        return WI._ShowLoadingScreen
      }
      static set ShowLoadingScreen(II) {
        WI._ShowLoadingScreen = II
      }
      static get loggingLevel() {
        return WI._LoggingLevel
      }
      static set loggingLevel(II) {
        WI._LoggingLevel = II
      }
      static get CleanBoneMatrixWeights() {
        return WI._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(II) {
        WI._CleanBoneMatrixWeights = II
      }
    }
    WI._ForceFullSceneLoadingForIncremental = !1, WI._ShowLoadingScreen = !0, WI._CleanBoneMatrixWeights = !1, WI._LoggingLevel = 0
  },
  43703: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(41907);
    const QI = new Map;

    function TI(II, RI) {
      (function(II) {
        return QI.delete(II)
      })(II) && WI.c.Warn(`Extension with the name '${II}' already exists`), QI.set(II, RI)
    }

    function eI(II, RI) {
      "image/ktx" !== RI && "image/ktx2" !== RI || (II = ".ktx"), QI.has(II) || (II.endsWith(".ies") && TI(".ies", (async () => await sI.e(662).then((() => sI(56660))).then((II => new II._IESTextureLoader)))), II.endsWith(".dds") && TI(".dds", (async () => await sI.e(660).then((() => sI(56667))).then((II => new II._DDSTextureLoader)))), II.endsWith(".basis") && TI(".basis", (async () => await sI.e(663).then((() => sI(56673))).then((II => new II._BasisTextureLoader)))), II.endsWith(".env") && TI(".env", (async () => await Promise.all([sI.e(664), sI.e(661)]).then((() => sI(56676))).then((II => new II._ENVTextureLoader)))), II.endsWith(".hdr") && TI(".hdr", (async () => await sI.e(665).then((() => sI(56728))).then((II => new II._HDRTextureLoader)))), (II.endsWith(".ktx") || II.endsWith(".ktx2")) && (TI(".ktx", (async () => await sI.e(666).then((() => sI(56731))).then((II => new II._KTXTextureLoader)))), TI(".ktx2", (async () => await sI.e(666).then((() => sI(56731))).then((II => new II._KTXTextureLoader))))), II.endsWith(".tga") && TI(".tga", (async () => await sI.e(667).then((() => sI(56744))).then((II => new II._TGATextureLoader)))), II.endsWith(".exr") && TI(".exr", (async () => await sI.e(668).then((() => sI(56749))).then((II => new II._ExrTextureLoader)))));
      const WI = QI.get(II);
      return WI ? Promise.resolve(WI(RI)) : null
    }
  },
  44098: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      f: () => OI
    });
    var WI = sI(43932),
      QI = sI(43652),
      TI = sI(40277);
    class eI extends WI.d {
      get tsI() {
        return this._subMaterials
      }
      set tsI(II) {
        this._subMaterials = II, this._hookArray(II)
      }
      getChildren() {
        return this.tsI
      }
      constructor(II, RI) {
        super(II, RI, !0), this._waitingSubMaterialsUniqueIds = [], this.rU().addMultiMaterial(this), this.tsI = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(II) {
        var RI = this;
        const sI = II.push;
        II.push = function() {
          for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
          const eI = sI.apply(II, QI);
          return RI._markAllSubMeshesAsTexturesDirty(), eI
        };
        const WI = II.splice;
        II.splice = (RI, sI) => {
          const QI = WI.call(II, RI, sI ?? II.length);
          return this._markAllSubMeshesAsTexturesDirty(), QI
        }
      }
      getSubMaterial(II) {
        return II < 0 || II >= this.tsI.length ? this.rU().defaultMaterial : this.tsI[II]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.tsI.map((II => II ? II.getActiveTextures() : [])))
      }
      hasTexture(II) {
        if (super.hasTexture(II)) return !0;
        for (let RI = 0; RI < this.tsI.length; RI++)
          if (this.tsI[RI]?.hasTexture(II)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(II, RI, sI) {
        for (let WI = 0; WI < this.tsI.length; WI++) {
          const QI = this.tsI[WI];
          if (QI) {
            if (QI._storeEffectOnSubMeshes) {
              if (!QI.isReadyForSubMesh(II, RI, sI)) return !1;
              continue
            }
            if (!QI.isReady(II)) return !1
          }
        }
        return !0
      }
      clone(II, RI) {
        const sI = new eI(II, this.rU());
        for (let WI = 0; WI < this.tsI.length; WI++) {
          let QI;
          const TI = this.tsI[WI];
          QI = RI && TI ? TI.clone(II + "-" + TI.name) : this.tsI[WI], sI.tsI.push(QI)
        }
        return sI
      }
      serialize() {
        const II = {};
        II.name = this.name, II.id = this.id, II.uniqueId = this.uniqueId, QI.b && (II.tags = QI.b.GetTags(this)), II.materialsUniqueIds = [], II.materials = [];
        for (let RI = 0; RI < this.tsI.length; RI++) {
          const sI = this.tsI[RI];
          sI ? (II.materialsUniqueIds.push(sI.uniqueId), II.materials.push(sI.id)) : (II.materialsUniqueIds.push(null), II.materials.push(null))
        }
        return II
      }
      dispose(II, RI, sI) {
        const WI = this.rU();
        if (!WI) return;
        if (sI)
          for (let TI = 0; TI < this.tsI.length; TI++) {
            const sI = this.tsI[TI];
            sI && sI.dispose(II, RI)
          }
        const QI = WI.multiMaterials.indexOf(this);
        QI >= 0 && WI.multiMaterials.splice(QI, 1), super.dispose(II, RI)
      }
    }
    let gI = !1;

    function MI(II, RI) {
      const sI = new eI(II.name, RI);
      if (sI.id = II.id, sI._loadedUniqueId = II.uniqueId, QI.b && QI.b.AddTagsTo(sI, II.tags), II.materialsUniqueIds) sI._waitingSubMaterialsUniqueIds = II.materialsUniqueIds;
      else
        for (const WI of II.materials) sI.tsI.push(RI.getLastMaterialById(WI));
      return sI
    }

    function OI() {
      gI || (gI = !0, eI.ParseMultiMaterial = MI, (0, TI.e)("BABYLON.MultiMaterial", eI))
    }
  },
  43863: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI, QI, TI = sI(40244);
    ! function(II) {
      II[II.LOCAL = 0] = "LOCAL", II[II.WORLD = 1] = "WORLD", II[II.BONE = 2] = "BONE"
    }(WI || (WI = {}));
    class eI {}
    eI.X = new TI.n(1, 0, 0), eI.Y = new TI.n(0, 1, 0), eI.Z = new TI.n(0, 0, 1),
      function(II) {
        II[II.X = 0] = "X", II[II.Y = 1] = "Y", II[II.Z = 2] = "Z"
      }(QI || (QI = {}))
  },
  43612: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      f: () => OI
    });
    var WI = sI(40244);
    const QI = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      TI = [() => 1, II => II.y, II => II.z, II => II.x, II => II.x * II.y, II => II.y * II.z, II => 3 * II.z * II.z - 1, II => II.x * II.z, II => II.x * II.x - II.y * II.y],
      eI = (II, RI) => QI[II] * TI[II](RI),
      gI = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class MI {
      constructor() {
        this.preScaled = !1, this.l00 = WI.n.Zero(), this.l1_1 = WI.n.Zero(), this.l10 = WI.n.Zero(), this.l11 = WI.n.Zero(), this.l2_2 = WI.n.Zero(), this.l2_1 = WI.n.Zero(), this.l20 = WI.n.Zero(), this.l21 = WI.n.Zero(), this.l22 = WI.n.Zero()
      }
      addLight(II, RI, sI) {
        WI.i.VJ[0].set(RI.r, RI.g, RI.b);
        const QI = WI.i.VJ[0],
          TI = WI.i.VJ[1];
        QI.scaleToRef(sI, TI), TI.scaleToRef(eI(0, II), WI.i.VJ[2]), this.l00.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(1, II), WI.i.VJ[2]), this.l1_1.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(2, II), WI.i.VJ[2]), this.l10.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(3, II), WI.i.VJ[2]), this.l11.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(4, II), WI.i.VJ[2]), this.l2_2.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(5, II), WI.i.VJ[2]), this.l2_1.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(6, II), WI.i.VJ[2]), this.l20.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(7, II), WI.i.VJ[2]), this.l21.addInPlace(WI.i.VJ[2]), TI.scaleToRef(eI(8, II), WI.i.VJ[2]), this.l22.addInPlace(WI.i.VJ[2])
      }
      scaleInPlace(II) {
        this.l00.scaleInPlace(II), this.l1_1.scaleInPlace(II), this.l10.scaleInPlace(II), this.l11.scaleInPlace(II), this.l2_2.scaleInPlace(II), this.l2_1.scaleInPlace(II), this.l20.scaleInPlace(II), this.l21.scaleInPlace(II), this.l22.scaleInPlace(II)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(gI[0]), this.l1_1.scaleInPlace(gI[1]), this.l10.scaleInPlace(gI[2]), this.l11.scaleInPlace(gI[3]), this.l2_2.scaleInPlace(gI[4]), this.l2_1.scaleInPlace(gI[5]), this.l20.scaleInPlace(gI[6]), this.l21.scaleInPlace(gI[7]), this.l22.scaleInPlace(gI[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(QI[0]), this.l1_1.scaleInPlace(QI[1]), this.l10.scaleInPlace(QI[2]), this.l11.scaleInPlace(QI[3]), this.l2_2.scaleInPlace(QI[4]), this.l2_1.scaleInPlace(QI[5]), this.l20.scaleInPlace(QI[6]), this.l21.scaleInPlace(QI[7]), this.l22.scaleInPlace(QI[8])
      }
      updateFromArray(II) {
        return WI.n.FromArrayToRef(II[0], 0, this.l00), WI.n.FromArrayToRef(II[1], 0, this.l1_1), WI.n.FromArrayToRef(II[2], 0, this.l10), WI.n.FromArrayToRef(II[3], 0, this.l11), WI.n.FromArrayToRef(II[4], 0, this.l2_2), WI.n.FromArrayToRef(II[5], 0, this.l2_1), WI.n.FromArrayToRef(II[6], 0, this.l20), WI.n.FromArrayToRef(II[7], 0, this.l21), WI.n.FromArrayToRef(II[8], 0, this.l22), this
      }
      updateFromFloatsArray(II) {
        return WI.n.FromFloatsToRef(II[0], II[1], II[2], this.l00), WI.n.FromFloatsToRef(II[3], II[4], II[5], this.l1_1), WI.n.FromFloatsToRef(II[6], II[7], II[8], this.l10), WI.n.FromFloatsToRef(II[9], II[10], II[11], this.l11), WI.n.FromFloatsToRef(II[12], II[13], II[14], this.l2_2), WI.n.FromFloatsToRef(II[15], II[16], II[17], this.l2_1), WI.n.FromFloatsToRef(II[18], II[19], II[20], this.l20), WI.n.FromFloatsToRef(II[21], II[22], II[23], this.l21), WI.n.FromFloatsToRef(II[24], II[25], II[26], this.l22), this
      }
      static FromArray(II) {
        return (new MI).updateFromArray(II)
      }
      static FromPolynomial(II) {
        const RI = new MI;
        return RI.l00 = II.xx.scale(.376127).add(II.yy.scale(.376127)).add(II.zz.scale(.376126)), RI.l1_1 = II.y.scale(.977204), RI.l10 = II.z.scale(.977204), RI.l11 = II.x.scale(.977204), RI.l2_2 = II.xy.scale(1.16538), RI.l2_1 = II.yz.scale(1.16538), RI.l20 = II.zz.scale(1.34567).subtract(II.xx.scale(.672834)).subtract(II.yy.scale(.672834)), RI.l21 = II.zx.scale(1.16538), RI.l22 = II.xx.scale(1.16538).subtract(II.yy.scale(1.16538)), RI.l1_1.scaleInPlace(-1), RI.l11.scaleInPlace(-1), RI.l2_1.scaleInPlace(-1), RI.l21.scaleInPlace(-1), RI.scaleInPlace(Math.PI), RI
      }
    }
    class OI {
      constructor() {
        this.x = WI.n.Zero(), this.y = WI.n.Zero(), this.z = WI.n.Zero(), this.xx = WI.n.Zero(), this.yy = WI.n.Zero(), this.zz = WI.n.Zero(), this.xy = WI.n.Zero(), this.yz = WI.n.Zero(), this.zx = WI.n.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = MI.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(II) {
        WI.i.VJ[0].GsI(II.r, II.g, II.b);
        const RI = WI.i.VJ[0];
        this.xx.addInPlace(RI), this.yy.addInPlace(RI), this.zz.addInPlace(RI)
      }
      scaleInPlace(II) {
        this.x.scaleInPlace(II), this.y.scaleInPlace(II), this.z.scaleInPlace(II), this.xx.scaleInPlace(II), this.yy.scaleInPlace(II), this.zz.scaleInPlace(II), this.yz.scaleInPlace(II), this.zx.scaleInPlace(II), this.xy.scaleInPlace(II)
      }
      updateFromHarmonics(II) {
        return this._harmonics = II, this.x.VV(II.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.VV(II.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.VV(II.l10), this.z.scaleInPlace(1.02333), this.xx.VV(II.l00), WI.i.VJ[0].VV(II.l20).scaleInPlace(.247708), WI.i.VJ[1].VV(II.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).MOI(WI.i.VJ[0]).addInPlace(WI.i.VJ[1]), this.yy.VV(II.l00), this.yy.scaleInPlace(.886277).MOI(WI.i.VJ[0]).MOI(WI.i.VJ[1]), this.zz.VV(II.l00), WI.i.VJ[0].VV(II.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(WI.i.VJ[0]), this.yz.VV(II.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.VV(II.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.VV(II.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(II) {
        return (new OI).updateFromHarmonics(II)
      }
      static FromArray(II) {
        const RI = new OI;
        return WI.n.FromArrayToRef(II[0], 0, RI.x), WI.n.FromArrayToRef(II[1], 0, RI.y), WI.n.FromArrayToRef(II[2], 0, RI.z), WI.n.FromArrayToRef(II[3], 0, RI.xx), WI.n.FromArrayToRef(II[4], 0, RI.yy), WI.n.FromArrayToRef(II[5], 0, RI.zz), WI.n.FromArrayToRef(II[6], 0, RI.yz), WI.n.FromArrayToRef(II[7], 0, RI.zx), WI.n.FromArrayToRef(II[8], 0, RI.xy), RI
      }
    }
  },
  44083: (II, RI, sI) => {
    sI.d(RI, {
      b: () => ZI,
      c: () => CI
    });
    var WI = sI(43623),
      QI = sI(40266),
      TI = sI(40244),
      eI = sI(43774),
      gI = sI(44057),
      MI = sI(44092),
      OI = sI(43769),
      lI = sI(43951),
      AI = sI(43763);
    class cI {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new TI.n(0, 0, 0), this._diffPositionForCollisions = new TI.n(0, 0, 0), this._collisionResponse = !0
      }
    }
    var zI, JI, qI, XI = sI(43516),
      wI = sI(43694),
      EI = sI(43959),
      kI = sI(40354),
      bI = sI(40249),
      xI = sI(43863),
      SI = sI(41907),
      HI = sI(43626),
      pI = sI(43527),
      vI = sI(40277);

    function KI(II, RI) {
      return II - Math.floor(II / RI) * RI
    }

    function rI(II, RI, sI) {
      II instanceof Float32Array ? TI.c.FromArrayToRef(II, RI, sI) : sI.GsI((0, wI.d)(II[RI]), (0, wI.d)(II[RI + 1]), (0, wI.d)(II[RI + 2]), (0, wI.d)(II[RI + 3]), (0, wI.d)(II[RI + 4]), (0, wI.d)(II[RI + 5]), (0, wI.d)(II[RI + 6]), (0, wI.d)(II[RI + 7]), (0, wI.d)(II[RI + 8]), (0, wI.d)(II[RI + 9]), (0, wI.d)(II[RI + 10]), (0, wI.d)(II[RI + 11]), (0, wI.d)(II[RI + 12]), (0, wI.d)(II[RI + 13]), (0, wI.d)(II[RI + 14]), (0, wI.d)(II[RI + 15]))
    }

    function dI(II, RI, sI, WI, QI, gI, MI, OI, lI) {
      const AI = sI.texture,
        cI = AI?.getInternalTexture(),
        zI = cI?._bufferView;
      if (!(zI instanceof Float32Array) && !(zI instanceof Uint16Array)) return SI.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const JI = AI.getSize(),
        qI = function(II, RI) {
          const sI = II.y - II.x + 1,
            WI = RI * II.w / sI,
            QI = WI < 1 ? 0 : 1,
            TI = sI - QI;
          let eI = KI(WI - Math.floor(WI), 1) * TI;
          return eI = KI(eI + II.z, TI), Math.floor(eI) + II.x + QI
        }(WI, sI.time);
      if (!isFinite(qI) || qI < 0 || qI >= JI.height) return SI.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const XI = TI.i.VJ[0],
        wI = TI.i.Matrix[0],
        EI = TI.i.Matrix[1],
        kI = qI * JI.width * 4,
        bI = RI === eI.i.NormalKind ? TI.n.TransformNormalFromFloatsToRef : TI.n.TransformCoordinatesFromFloatsToRef;
      for (let TI = 0, eI = 0; TI < II.length; TI += 3, eI += 4) {
        let RI, sI;
        for (wI.reset(), RI = 0; RI < 4 && RI < lI; RI++) sI = gI[eI + RI], sI > 0 && (rI(zI, kI + 16 * Math.floor(QI[eI + RI]), EI), EI.scaleAndAddToRef(sI, wI));
        if (MI && OI)
          for (RI = 0; RI < 4 && RI + 4 < lI; RI++) sI = OI[eI + RI], sI > 0 && (rI(zI, kI + 16 * Math.floor(MI[eI + RI]), EI), EI.scaleAndAddToRef(sI, wI));
        bI(II[TI], II[TI + 1], II[TI + 2], wI, XI), XI.toArray(II, TI)
      }
      return !0
    }
    class jI {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = TI.n.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class nI {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new jI, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new cI, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let ZI = (() => {
        var II;
        let RI, cI = MI.g,
          zI = [];
        return II = class extends cI {
          static get BILLBOARDMODE_NONE() {
            return MI.g.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return MI.g.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return MI.g.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return MI.g.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return MI.g.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return MI.g.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(II) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = II
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(II) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = II
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(II) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = II
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(II) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = II
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(II) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = II
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(II) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== II && (this._internalAbstractMeshDataInfo._morphTargetManager = II, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(II) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== II && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = II, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(II) {
            return !!super._updateNonUniformScalingState(II) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(II) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = II
          }
          set Cc(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(II)
          }
          set onCollisionPositionChange(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(II)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(II) {
            if (this._internalAbstractMeshDataInfo._visibility === II) return;
            const RI = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = II, (1 === RI && 1 !== II || 1 !== RI && 1 === II) && this._markSubMeshesAsDirty((II => {
              II.markAsMiscDirty(), II.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(II) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = II
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(II) {
            this._internalAbstractMeshDataInfo._renderingGroupId = II
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(II) {
            if (!Number.isInteger(II) || II < 0 || II > 255 || 0 !== II && 0 === (63 & II)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = II
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(II) {
            this._setMaterial(II)
          }
          _setMaterial(II) {
            this._internalAbstractMeshDataInfo._material !== II && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = II, II && II.meshMap && (II.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.HZ && (this.resetDrawCache(void 0, null == II), this._unBindEffect()))
          }
          getMaterialForRenderPass(II) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[II]
          }
          setMaterialForRenderPass(II, RI) {
            this.resetDrawCache(II), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const sI = this._internalAbstractMeshDataInfo._materialForRenderPass[II];
            sI?.meshMap?.[this.uniqueId] && (sI.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[II] = RI, RI && RI.meshMap && (RI.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(II) {
            this._internalAbstractMeshDataInfo._receiveShadows !== II && (this._internalAbstractMeshDataInfo._receiveShadows = II, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(II) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== II && (this._internalAbstractMeshDataInfo._hasVertexAlpha = II, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(II) {
            this._internalAbstractMeshDataInfo._useVertexColors !== II && (this._internalAbstractMeshDataInfo._useVertexColors = II, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(II) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== II && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = II, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(II) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== II && (this._internalAbstractMeshDataInfo._numBoneInfluencers = II, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(II) {
            this._internalAbstractMeshDataInfo._applyFog !== II && (this._internalAbstractMeshDataInfo._applyFog = II, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(II) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = II
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(II) {
            II !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = II, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(II) ? -1 : II
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = II
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(II) ? -1 : II
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = II
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(II) {
            const RI = this._internalAbstractMeshDataInfo._skeleton;
            RI && RI.needInitialSkinMatrix && RI._unregisterMeshWithPoseMatrix(this), II && II.needInitialSkinMatrix && II._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = II, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(RI) {
            var sI;
            let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(RI, WI, !1), sI = this, this._internalAbstractMeshDataInfo = new nI, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = II.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new QI.d, this.onCollisionPositionChangeObservable = new QI.d, this.onMaterialChangedObservable = new QI.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.uq = II.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = kI.e.Red(), this.outlineWidth = .02, this.overlayColor = kI.e.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.mJ = !1, this.BJ = !1, this.actionManager = null, this.ellipsoid = new TI.n(.5, 1, .5), this.ellipsoidOffset = new TI.n(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new kI.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                WG: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new QI.d, this._onCollisionPositionChange = function(II, RI) {
                let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                RI.subtractToRef(sI._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, sI._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), sI._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > pI.e.CollisionsEpsilon && sI.position.addInPlace(sI._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), WI && sI.onCollideObservable.notifyObservers(WI), sI.onCollisionPositionChangeObservable.notifyObservers(sI.position)
              }, WI = this.rU(), this.layerMask = WI.defaultRenderableLayerMask, WI.MeI(this), this._resyncLightSources(), this._uniformBuffer = new AI.b(this.rU().iJ(), void 0, void 0, RI, !this.rU().iJ().isWebGPU), this._buildUniformLayout(), WI.performancePriority) {
              case 2:
                this.BJ = !0;
              case 1:
                this.mJ = !0, this.uq = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(II) {
            const RI = this._uniformBuffer;
            RI.nsI("world", II), RI.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), RI.update()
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
          toString(II) {
            let RI = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            RI += ", # of submeshes: " + (this.HZ ? this.HZ.length : 0);
            const sI = this._internalAbstractMeshDataInfo._skeleton;
            return sI && (RI += ", skeleton: " + sI.name), II && (RI += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], RI += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.WG ? "YES" : "NO")), RI
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== MI.g.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(II) {
            let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (RI || this.actionManager.isRecursive)) {
              if (!II) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(II)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(II, !1) : null
          }
          _releaseRenderPassId(II) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.HZ) {
              for (const II of this.HZ) II._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const II of this.rU().lights) II.isEnabled() && II.canAffectMesh(this) && this._lightSources.push(II);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(II) {
            const RI = II.isEnabled() && II.canAffectMesh(this),
              sI = this._lightSources.indexOf(II);
            let WI = !1;
            if (-1 === sI) {
              if (!RI) return;
              this._lightSources.push(II)
            } else {
              if (RI) return;
              WI = !0, this._lightSources.splice(sI, 1)
            }
            this._markSubMeshesAsLightDirty(WI)
          }
          _unBindEffect() {
            for (const II of this.HZ) II.setEffect(null)
          }
          _removeLightSource(II, RI) {
            const sI = this._lightSources.indexOf(II); - 1 !== sI && (this._lightSources.splice(sI, 1), this._markSubMeshesAsLightDirty(RI))
          }
          _markSubMeshesAsDirty(II) {
            if (this.HZ)
              for (const RI of this.HZ)
                for (let sI = 0; sI < RI._drawWrappers.length; ++sI) {
                  const WI = RI._drawWrappers[sI];
                  WI && WI.defines && WI.defines.markAllAsDirty && II(WI.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((RI => RI.markAsLightDirty(II)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((II => II.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((II => II.markAsMiscDirty()))
          }
          ZQI(II) {
            return this._currentRenderId = Number.MAX_VALUE, super.ZQI(II), this._isDirty = !0, this
          }
          resetDrawCache(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.HZ)
              for (const sI of this.HZ) sI.resetDrawCache(II, RI)
          }
          get isBlocked() {
            return !1
          }
          getLOD(II) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          ceI() {
            return null
          }
          getVerticesData(II) {
            return null
          }
          setVerticesData(II, RI, sI, WI) {
            return this
          }
          updateVerticesData(II, RI, sI, WI) {
            return this
          }
          setIndices(II, RI) {
            return this
          }
          isVerticesDataPresent(II) {
            return !1
          }
          kN() {
            return this._masterMesh ? this._masterMesh.kN() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.kN()
          }
          setBoundingInfo(II) {
            return this._boundingInfo = II, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(II, RI, sI) {
            return this._boundingInfo = new lI.e(II, RI, sI), this._boundingInfo
          }
          normalizeToUnitCube() {
            let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(II, RI, sI)
          }
          get useBones() {
            return this.skeleton && this.rU().skeletonsEnabled && this.isVerticesDataPresent(eI.i.MatricesIndicesKind) && this.isVerticesDataPresent(eI.i.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(II) {}
          _activate(II, RI) {
            return this._renderId = II, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === MI.g.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get PU() {
            return !1
          }
          get COI() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(II, RI, sI) {
            return this.position.addInPlace(this.calcMovePOV(II, RI, sI)), this
          }
          calcMovePOV(II, RI, sI) {
            const WI = new TI.c;
            (this.rotationQuaternion ? this.rotationQuaternion : TI.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(WI);
            const QI = TI.n.Zero(),
              eI = this.definedFacingForward ? -1 : 1;
            return TI.n.TransformCoordinatesFromFloatsToRef(II * eI, RI, sI * eI, WI, QI), QI
          }
          rotatePOV(II, RI, sI) {
            return this.rotation.addInPlace(this.calcRotatePOV(II, RI, sI)), this
          }
          calcRotatePOV(II, RI, sI) {
            const WI = this.definedFacingForward ? 1 : -1;
            return new TI.n(II * WI, RI, sI * WI)
          }
          _refreshBoundingInfo(II, RI) {
            if (II) {
              const sI = (0, EI.h)(II, 0, this.getTotalVertices(), RI);
              this._boundingInfo ? this._boundingInfo.reConstruct(sI.minimum, sI.maximum) : this._boundingInfo = new lI.e(sI.minimum, sI.maximum)
            }
            if (this.HZ)
              for (let sI = 0; sI < this.HZ.length; sI++) this.HZ[sI].refreshBoundingInfo(II);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(II) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(II.minimum, II.maximum) : this._boundingInfo = new lI.e(II.minimum, II.maximum), this.HZ)
              for (let RI = 0; RI < this.HZ.length; RI++) this.HZ[RI].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(II, RI, sI, WI, QI, gI, MI) {
            ! function(II, RI, sI, WI, QI, gI, MI) {
              const OI = TI.i.VJ[0],
                lI = TI.i.Matrix[0],
                AI = TI.i.Matrix[1],
                cI = RI === eI.i.NormalKind ? TI.n.TransformNormalFromFloatsToRef : TI.n.TransformCoordinatesFromFloatsToRef;
              for (let eI = 0, zI = 0; eI < II.length; eI += 3, zI += 4) {
                let RI, JI;
                for (lI.reset(), RI = 0; RI < 4; RI++) JI = QI[zI + RI], JI > 0 && (TI.c.FromFloat32ArrayToRefScaled(sI, Math.floor(16 * WI[zI + RI]), JI, AI), lI.addToSelf(AI));
                if (gI && MI)
                  for (RI = 0; RI < 4; RI++) JI = MI[zI + RI], JI > 0 && (TI.c.FromFloat32ArrayToRefScaled(sI, Math.floor(16 * gI[zI + RI]), JI, AI), lI.addToSelf(AI));
                cI(II[eI], II[eI + 1], II[eI + 2], lI, OI), OI.toArray(II, eI)
              }
            }(II, RI, sI, WI, QI, gI, MI)
          }
          _getData(RI, sI) {
            let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eI.i.PositionKind;
            const QI = RI.cache,
              gI = II => {
                if (QI) {
                  const RI = QI._vertexData || (QI._vertexData = {});
                  return RI[II] || this.copyVerticesData(II, RI), RI[II]
                }
                return this.getVerticesData(II)
              };
            if (sI || (sI = gI(WI)), !sI) return null;
            QI ? (QI._outputData ? QI._outputData.set(sI) : QI._outputData = new Float32Array(sI), sI = QI._outputData) : (RI.applyMorph && this.morphTargetManager || RI.applySkeleton && this.skeleton || RI.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (sI = sI.slice()), RI.applyMorph && this.morphTargetManager && function(II, RI, sI) {
              let WI;
              switch (RI) {
                case eI.i.PositionKind:
                  WI = II => II.getPositions();
                  break;
                case eI.i.NormalKind:
                  WI = II => II.getNormals();
                  break;
                case eI.i.TangentKind:
                  WI = II => II.getTangents();
                  break;
                case eI.i.UVKind:
                  WI = II => II.getUVs();
                  break;
                case eI.i.UV2Kind:
                  WI = II => II.getUV2s();
                  break;
                case eI.i.ColorKind:
                  WI = II => II.getColors();
                  break;
                default:
                  return
              }
              for (let QI = 0; QI < II.length; QI++) {
                let RI = II[QI];
                for (let TI = 0; TI < sI.numTargets; TI++) {
                  const eI = sI.getTarget(TI),
                    gI = eI.influence;
                  if (0 !== gI) {
                    const sI = WI(eI);
                    sI && (RI += (sI[QI] - II[QI]) * gI)
                  }
                }
                II[QI] = RI
              }
            }(sI, WI, this.morphTargetManager);
            const MI = this.bakedVertexAnimationManager;
            let OI = !1;
            if (RI.applyBakedVertexAnimation && MI?.isEnabled) {
              const II = gI(eI.i.MatricesIndicesKind),
                QI = gI(eI.i.MatricesWeightsKind);
              if (QI && II) {
                const TI = this.numBoneInfluencers > 4,
                  lI = TI ? gI(eI.i.MatricesIndicesExtraKind) : null,
                  AI = TI ? gI(eI.i.MatricesWeightsExtraKind) : null;
                OI = dI(sI, WI, MI, RI.bakedVertexAnimationSettings ?? MI.animationParameters, II, QI, lI, AI, this.numBoneInfluencers)
              }
            }
            if (!OI && RI.applySkeleton && this.skeleton) {
              const RI = gI(eI.i.MatricesIndicesKind),
                QI = gI(eI.i.MatricesWeightsKind);
              if (QI && RI) {
                const TI = this.numBoneInfluencers > 4,
                  MI = TI ? gI(eI.i.MatricesIndicesExtraKind) : null,
                  OI = TI ? gI(eI.i.MatricesWeightsExtraKind) : null,
                  lI = this.skeleton.getTransformMatrices(this);
                II._ApplySkeleton(sI, WI, lI, RI, QI, MI, OI)
              }
            }
            if (!1 !== RI.updatePositionsArray && WI === eI.i.PositionKind) {
              const II = this._internalAbstractMeshDataInfo._positions || [],
                RI = II.length;
              if (II.length = sI.length / 3, RI < II.length)
                for (let sI = RI; sI < II.length; sI++) II[sI] = new TI.n;
              for (let WI = 0, QI = 0; WI < II.length; WI++, QI += 3) II[WI].GsI(sI[QI], sI[QI + 1], sI[QI + 2]);
              this._internalAbstractMeshDataInfo._positions = II
            }
            return sI
          }
          getNormalsData() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: II,
              applyMorph: RI,
              updatePositionsArray: !1
            }, null, eI.i.NormalKind)
          }
          bII() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: II,
              applyMorph: RI,
              updatePositionsArray: !1
            }, sI, eI.i.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new lI.e(TI.n.Zero(), TI.n.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(II) {
            if (!this.HZ) return this;
            const RI = this.HZ.length;
            for (let sI = 0; sI < RI; sI++) {
              const WI = this.HZ[sI];
              (RI > 1 || !WI.IsGlobal) && WI.updateBoundingInfo(II)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.BJ || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(II) {
            return this.kN().isInFrustum(II, this.cullingStrategy)
          }
          isCompletelyInFrustum(II) {
            return this.kN().isCompletelyInFrustum(II)
          }
          jOI(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = arguments.length > 2 ? arguments[2] : void 0;
            const WI = this.kN(),
              QI = II.kN();
            if (WI.intersects(QI, RI)) return !0;
            if (sI)
              for (const TI of this.getChildMeshes())
                if (TI.jOI(II, RI, !0)) return !0;
            return !1
          }
          intersectsPoint(II) {
            return this.kN().intersectsPoint(II)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(II) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = II
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(II) {
            let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const sI = this.rU().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = sI.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, sI.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, II, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, RI), this
          }
          _collideForSubMesh(II, RI, sI) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!II._lastColliderWorldVertices || !II._lastColliderTransformMatrix.equals(RI)) {
              II._lastColliderTransformMatrix = RI.clone(), II._lastColliderWorldVertices = [], II._trianglePlanes = [];
              const sI = II.verticesStart,
                WI = II.verticesStart + II.verticesCount;
              for (let QI = sI; QI < WI; QI++) II._lastColliderWorldVertices.push(TI.n.TransformCoordinates(this._positions[QI], RI))
            }
            return sI._collide(II._trianglePlanes, II._lastColliderWorldVertices, this.ceI(), II.indexStart, II.indexStart + II.indexCount, II.verticesStart, !!II.tJ(), this, this._shouldConvertRHS(), 7 === II.tJ()?.fillMode), this
          }
          _processCollisionsForSubMeshes(II, RI) {
            const sI = this._scene.getCollidingSubMeshCandidates(this, II),
              WI = sI.length;
            for (let QI = 0; QI < WI; QI++) {
              const TI = sI.data[QI];
              WI > 1 && !TI._checkCollision(II) || this._collideForSubMesh(TI, RI, II)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(II) {
            if (!this.kN()._checkCollision(II)) return this;
            const RI = TI.i.Matrix[0],
              sI = TI.i.Matrix[1];
            return TI.c.ScalingToRef(1 / II._radius.x, 1 / II._radius.y, 1 / II._radius.z, RI), this.worldMatrixFromCache.multiplyToRef(RI, sI), this._processCollisionsForSubMeshes(II, sI), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(II, RI, sI) {
            let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              QI = arguments.length > 4 ? arguments[4] : void 0,
              eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const gI = new OI.c,
              MI = this.getClassName(),
              lI = "InstancedLinesMesh" === MI || "LinesMesh" === MI || "GreasedLineMesh" === MI ? this.intersectionThreshold : 0,
              AI = this.kN();
            if (!this.HZ) return gI;
            if (!eI && (!II.intersectsSphere(AI.zOI, lI) || !II.intersectsBox(AI.boundingBox, lI))) return gI;
            if (WI) return gI.hit = !eI, gI.pickedMesh = eI ? null : this, gI.distance = eI ? 0 : TI.n.Distance(II.origin, AI.zOI.center), gI.subMeshId = 0, gI;
            if (!this._generatePointsArray()) return gI;
            let cI = null;
            const zI = this._scene.getIntersectingSubMeshCandidates(this, II),
              JI = zI.length;
            let qI = !1;
            for (let TI = 0; TI < JI; TI++) {
              const II = zI.data[TI].tJ();
              if (II && (7 == II.fillMode || 0 == II.fillMode || 1 == II.fillMode || 2 == II.fillMode || 4 == II.fillMode)) {
                qI = !0;
                break
              }
            }
            if (!qI) return gI.hit = !0, gI.pickedMesh = this, gI.distance = TI.n.Distance(II.origin, AI.zOI.center), gI.subMeshId = -1, gI;
            for (let TI = 0; TI < JI; TI++) {
              const WI = zI.data[TI];
              if (JI > 1 && !eI && !WI.canIntersects(II)) continue;
              const QI = WI.intersects(II, this._positions, this.ceI(), RI, sI);
              if (QI && (RI || !cI || QI.distance < cI.distance) && (cI = QI, cI.subMeshId = WI._id, cI._internalSubMeshId = TI, RI)) break
            }
            if (cI) {
              const RI = QI ?? this.getWorldMatrix(),
                sI = TI.i.VJ[0],
                WI = TI.i.VJ[1];
              TI.n.TransformCoordinatesToRef(II.origin, RI, sI), II.direction.scaleToRef(cI.distance, WI);
              const eI = TI.n.TransformNormal(WI, RI).addInPlace(sI);
              return gI.hit = !0, gI.distance = TI.n.Distance(sI, eI), gI.pickedPoint = eI, gI.pickedMesh = this, gI.bu = cI.bu || 0, gI.bv = cI.bv || 0, gI.subMeshFaceId = cI.faceId, gI.faceId = cI.faceId + zI.data[cI._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), gI.subMeshId = cI.subMeshId, gI
            }
            return gI
          }
          clone(II, RI, sI) {
            return null
          }
          releaseSubMeshes() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.HZ)
              for (; this.HZ.length;) this.HZ[0].dispose(II);
            else this.HZ = [];
            return this
          }
          dispose(II) {
            let RI, sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const WI = this.rU();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), WI.freeActiveMeshes(), WI.freeRenderingGroups(), WI.renderingManager.maintainStateBetweenFrames && WI.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((II => II !== this && II.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), RI = 0; RI < this._intersectionsInProgress.length; RI++) {
              const II = this._intersectionsInProgress[RI],
                sI = II._intersectionsInProgress.indexOf(this);
              II._intersectionsInProgress.splice(sI, 1)
            }
            this._intersectionsInProgress.length = 0;
            const QI = WI.lights;
            for (const eI of QI) {
              let II = eI.includedOnlyMeshes.indexOf(this); - 1 !== II && eI.includedOnlyMeshes.splice(II, 1), II = eI.excludedMeshes.indexOf(this), -1 !== II && eI.excludedMeshes.splice(II, 1);
              const RI = eI.getShadowGenerators();
              if (RI) {
                const sI = RI.values();
                for (let RI = sI.next(); !0 !== RI.done; RI = sI.next()) {
                  const sI = RI.value.getShadowMap();
                  sI && sI.renderList && (II = sI.renderList.indexOf(this), -1 !== II && sI.renderList.splice(II, 1))
                }
              }
            }
            this.releaseSubMeshes(WI._isDisposing);
            const TI = WI.iJ();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, TI.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), TI.wipeCaches(), WI.lG(this), this._parentContainer) {
              const II = this._parentContainer.meshes.indexOf(this);
              II > -1 && this._parentContainer.meshes.splice(II, 1), this._parentContainer = null
            }
            if (sI && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !II)
              for (RI = 0; RI < WI.uZ.length; RI++) WI.uZ[RI].emitter === this && (WI.uZ[RI].dispose(), RI--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(II, sI)
          }
          _initFacetData() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            II.facetNormals || (II.facetNormals = []), II.facetPositions || (II.facetPositions = []), II.facetPartitioning || (II.facetPartitioning = new Array), II.facetNb = this.ceI().length / 3 | 0, II.partitioningSubdivisions = II.partitioningSubdivisions ? II.partitioningSubdivisions : 10, II.partitioningBBoxRatio = II.partitioningBBoxRatio ? II.partitioningBBoxRatio : 1.01;
            for (let RI = 0; RI < II.facetNb; RI++) II.facetNormals[RI] = TI.n.Zero(), II.facetPositions[RI] = TI.n.Zero();
            return II.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            II.facetDataEnabled || this._initFacetData();
            const RI = this.getVerticesData(eI.i.PositionKind),
              sI = this.ceI(),
              WI = this.getVerticesData(eI.i.NormalKind)?.slice(),
              QI = this.kN();
            if (II.facetDepthSort && !II.facetDepthSortEnabled) {
              if (II.facetDepthSortEnabled = !0, sI instanceof Uint16Array) II.depthSortedIndices = new Uint16Array(sI);
              else if (sI instanceof Uint32Array) II.depthSortedIndices = new Uint32Array(sI);
              else {
                let RI = !1;
                for (let II = 0; II < sI.length; II++)
                  if (sI[II] > 65535) {
                    RI = !0;
                    break
                  } II.depthSortedIndices = RI ? new Uint32Array(sI) : new Uint16Array(sI)
              }
              if (II.facetDepthSortFunction = function(II, RI) {
                  return RI.sqDistance - II.sqDistance
                }, !II.facetDepthSortFrom) {
                const RI = this.rU().activeCamera;
                II.facetDepthSortFrom = RI ? RI.position : TI.n.Zero()
              }
              II.depthSortedFacets = [];
              for (let RI = 0; RI < II.facetNb; RI++) {
                const sI = {
                  ind: 3 * RI,
                  sqDistance: 0
                };
                II.depthSortedFacets.push(sI)
              }
              II.invertedMatrix = TI.c.Identity(), II.facetDepthSortOrigin = TI.n.Zero()
            }
            II.bbSize.x = QI.maximum.x - QI.minimum.x > bI.c ? QI.maximum.x - QI.minimum.x : bI.c, II.bbSize.y = QI.maximum.y - QI.minimum.y > bI.c ? QI.maximum.y - QI.minimum.y : bI.c, II.bbSize.z = QI.maximum.z - QI.minimum.z > bI.c ? QI.maximum.z - QI.minimum.z : bI.c;
            let MI = II.bbSize.x > II.bbSize.y ? II.bbSize.x : II.bbSize.y;
            if (MI = MI > II.bbSize.z ? MI : II.bbSize.z, II.subDiv.max = II.partitioningSubdivisions, II.subDiv.X = Math.floor(II.subDiv.max * II.bbSize.x / MI), II.subDiv.Y = Math.floor(II.subDiv.max * II.bbSize.y / MI), II.subDiv.Z = Math.floor(II.subDiv.max * II.bbSize.z / MI), II.subDiv.X = II.subDiv.X < 1 ? 1 : II.subDiv.X, II.subDiv.Y = II.subDiv.Y < 1 ? 1 : II.subDiv.Y, II.subDiv.Z = II.subDiv.Z < 1 ? 1 : II.subDiv.Z, II.facetParameters.facetNormals = this.getFacetLocalNormals(), II.facetParameters.facetPositions = this.getFacetLocalPositions(), II.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), II.facetParameters.bInfo = QI, II.facetParameters.bbSize = II.bbSize, II.facetParameters.subDiv = II.subDiv, II.facetParameters.ratio = this.partitioningBBoxRatio, II.facetParameters.depthSort = II.facetDepthSort, II.facetDepthSort && II.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(II.invertedMatrix), TI.n.TransformCoordinatesToRef(II.facetDepthSortFrom, II.invertedMatrix, II.facetDepthSortOrigin), II.facetParameters.distanceTo = II.facetDepthSortOrigin), II.facetParameters.depthSortedFacets = II.depthSortedFacets, WI && gI.e.ComputeNormals(RI, sI, WI, II.facetParameters), II.facetDepthSort && II.facetDepthSortEnabled) {
              II.depthSortedFacets.sort(II.facetDepthSortFunction);
              const RI = II.depthSortedIndices.length / 3 | 0;
              for (let WI = 0; WI < RI; WI++) {
                const RI = II.depthSortedFacets[WI].ind;
                II.depthSortedIndices[3 * WI] = sI[RI], II.depthSortedIndices[3 * WI + 1] = sI[RI + 1], II.depthSortedIndices[3 * WI + 2] = sI[RI + 2]
              }
              this.updateIndices(II.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            return II.facetNormals || this.updateFacetData(), II.facetNormals
          }
          getFacetLocalPositions() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            return II.facetPositions || this.updateFacetData(), II.facetPositions
          }
          getFacetLocalPartitioning() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            return II.facetPartitioning || this.updateFacetData(), II.facetPartitioning
          }
          getFacetPosition(II) {
            const RI = TI.n.Zero();
            return this.getFacetPositionToRef(II, RI), RI
          }
          getFacetPositionToRef(II, RI) {
            const sI = this.getFacetLocalPositions()[II],
              WI = this.getWorldMatrix();
            return TI.n.TransformCoordinatesToRef(sI, WI, RI), this
          }
          getFacetNormal(II) {
            const RI = TI.n.Zero();
            return this.getFacetNormalToRef(II, RI), RI
          }
          getFacetNormalToRef(II, RI) {
            const sI = this.getFacetLocalNormals()[II];
            return TI.n.TransformNormalToRef(sI, this.getWorldMatrix(), RI), this
          }
          getFacetsAtLocalCoordinates(II, RI, sI) {
            const WI = this.kN(),
              QI = this._internalAbstractMeshDataInfo._facetData,
              TI = Math.floor((II - WI.minimum.x * QI.partitioningBBoxRatio) * QI.subDiv.X * QI.partitioningBBoxRatio / QI.bbSize.x),
              eI = Math.floor((RI - WI.minimum.y * QI.partitioningBBoxRatio) * QI.subDiv.Y * QI.partitioningBBoxRatio / QI.bbSize.y),
              gI = Math.floor((sI - WI.minimum.z * QI.partitioningBBoxRatio) * QI.subDiv.Z * QI.partitioningBBoxRatio / QI.bbSize.z);
            return TI < 0 || TI > QI.subDiv.max || eI < 0 || eI > QI.subDiv.max || gI < 0 || gI > QI.subDiv.max ? null : QI.facetPartitioning[TI + QI.subDiv.max * eI + QI.subDiv.max * QI.subDiv.max * gI]
          }
          getClosestFacetAtCoordinates(II, RI, sI, WI) {
            let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const gI = this.getWorldMatrix(),
              MI = TI.i.Matrix[5];
            gI.invertToRef(MI);
            const OI = TI.i.VJ[8];
            TI.n.TransformCoordinatesFromFloatsToRef(II, RI, sI, MI, OI);
            const lI = this.getClosestFacetAtLocalCoordinates(OI.x, OI.y, OI.z, WI, QI, eI);
            return WI && TI.n.TransformCoordinatesFromFloatsToRef(WI.x, WI.y, WI.z, gI, WI), lI
          }
          getClosestFacetAtLocalCoordinates(II, RI, sI, WI) {
            let QI, TI, eI, gI, MI, OI, lI, AI, cI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              zI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              JI = null;
            const qI = this.getFacetLocalPositions(),
              XI = this.getFacetLocalNormals(),
              wI = this.getFacetsAtLocalCoordinates(II, RI, sI);
            if (!wI) return null;
            let EI, kI, bI, xI, SI = Number.MAX_VALUE;
            for (let HI = 0; HI < wI.length; HI++) kI = wI[HI], bI = XI[kI], xI = qI[kI], gI = (II - xI.x) * bI.x + (RI - xI.y) * bI.y + (sI - xI.z) * bI.z, (!cI || cI && zI && gI >= 0 || cI && !zI && gI <= 0) && (gI = bI.x * xI.x + bI.y * xI.y + bI.z * xI.z, MI = -(bI.x * II + bI.y * RI + bI.z * sI - gI) / (bI.x * bI.x + bI.y * bI.y + bI.z * bI.z), OI = II + bI.x * MI, lI = RI + bI.y * MI, AI = sI + bI.z * MI, QI = OI - II, TI = lI - RI, eI = AI - sI, EI = QI * QI + TI * TI + eI * eI, EI < SI && (SI = EI, JI = kI, WI && (WI.x = OI, WI.y = lI, WI.z = AI)));
            return JI
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const II = this._internalAbstractMeshDataInfo._facetData;
            return II.facetDataEnabled && (II.facetDataEnabled = !1, II.facetPositions = [], II.facetNormals = [], II.facetPartitioning = new Array, II.facetParameters = {}, II.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(II, RI) {
            return this
          }
          createNormals(II) {
            const RI = this.getVerticesData(eI.i.PositionKind),
              sI = this.ceI();
            let WI;
            return WI = this.isVerticesDataPresent(eI.i.NormalKind) ? this.getVerticesData(eI.i.NormalKind) : [], gI.e.ComputeNormals(RI, sI, WI, {
              useRightHandedSystem: this.rU().useRightHandedSystem
            }), this.setVerticesData(eI.i.NormalKind, WI, II), this
          }
          async optimizeIndicesAsync() {
            const II = this.ceI();
            if (!II) return this;
            const {
              OptimizeIndices: RI
            } = await sI.e(704).then((() => sI(57430)));
            return RI(II), this.setIndices(II, this.getTotalVertices()), this
          }
          alignWithNormal(II, RI) {
            RI || (RI = xI.b.Y);
            const sI = TI.i.VJ[0],
              WI = TI.i.VJ[1];
            return TI.n.CrossToRef(RI, II, WI), TI.n.CrossToRef(II, WI, sI), this.rotationQuaternion ? TI.d.RotationQuaternionFromAxisToRef(sI, II, WI, this.rotationQuaternion) : TI.n.RotationFromAxisToRef(sI, II, WI, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, XI.l)("EdgesRenderer")
          }
          enableEdgesRendering(II, RI, sI) {
            throw (0, XI.l)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.uZ.filter((II => II.emitter === this))
          }
        }, (() => {
          const sI = "function" === typeof Symbol && Symbol.metadata ? Object.create(cI[Symbol.metadata] ?? null) : void 0;
          RI = [HI.f.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, WI.k)(II, null, RI, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: II => "_ApplySkeleton" in II,
              get: II => II._ApplySkeleton
            },
            metadata: sI
          }, null, zI), sI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sI
          })
        })(), II.OCCLUSION_TYPE_NONE = ((0, WI.l)(II, zI), 0), II.OCCLUSION_TYPE_OPTIMISTIC = 1, II.OCCLUSION_TYPE_STRICT = 2, II.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, II.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, II.CULLINGSTRATEGY_STANDARD = 0, II.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, II.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, II.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, II.DefaultIsPickable = !0, II
      })(),
      LI = !1;

    function CI() {
      LI || (LI = !0, (0, vI.e)("BABYLON.AbstractMesh", ZI))
    }(zI = ZI.prototype).createOrUpdateSubmeshesOctree ?? (zI.createOrUpdateSubmeshesOctree = (0, XI.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (JI = ZI.prototype).getPhysicsImpostor ?? (JI.getPhysicsImpostor = (0, XI.h)("AbstractMesh", "getPhysicsImpostor")), (qI = ZI.prototype).setPhysicsLinkWith ?? (qI.setPhysicsLinkWith = (0, XI.h)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(ZI.prototype, "occlusionRetryCount") || Object.defineProperty(ZI.prototype, "occlusionRetryCount", (0, XI.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(ZI.prototype, "occlusionType") || Object.defineProperty(ZI.prototype, "occlusionType", (0, XI.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(ZI.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(ZI.prototype, "occlusionQueryAlgorithmType", (0, XI.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(ZI.prototype, "isOccluded") || Object.defineProperty(ZI.prototype, "isOccluded", (0, XI.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(ZI.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(ZI.prototype, "isOcclusionQueryInProgress", (0, XI.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(ZI.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(ZI.prototype, "forceRenderingWhenOccluded", (0, XI.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(ZI.prototype, "occlusionForRenderPassId") || Object.defineProperty(ZI.prototype, "occlusionForRenderPassId", (0, XI.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(ZI.prototype, "decalMap") || Object.defineProperty(ZI.prototype, "decalMap", (0, XI.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(ZI.prototype, "lN") || Object.defineProperty(ZI.prototype, "lN", (0, XI.g)("AbstractMesh", "lN")), Object.getOwnPropertyDescriptor(ZI.prototype, "physicsImpostor") || Object.defineProperty(ZI.prototype, "physicsImpostor", (0, XI.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(ZI.prototype, "showBoundingBox") || Object.defineProperty(ZI.prototype, "showBoundingBox", (0, XI.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(ZI.prototype, "edgesRenderer") || Object.defineProperty(ZI.prototype, "edgesRenderer", (0, XI.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(ZI.prototype, "renderOutline") || Object.defineProperty(ZI.prototype, "renderOutline", (0, XI.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(ZI.prototype, "renderOverlay") || Object.defineProperty(ZI.prototype, "renderOverlay", (0, XI.g)("AbstractMesh", "renderOverlay"))
  },
  44061: (II, RI, sI) => {
    sI.d(RI, {
      d: () => wI
    });
    var WI = sI(40244),
      QI = sI(40354),
      TI = sI(44057),
      eI = sI(43774),
      gI = sI(43939),
      MI = sI(44069),
      OI = sI(43951),
      lI = sI(43721),
      AI = sI(41907),
      cI = sI(43652),
      zI = sI(43959),
      JI = sI(40261),
      qI = sI(44076),
      XI = sI(43690);
    class wI {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(II) {
        this._boundingBias ? this._boundingBias.VV(II) : this._boundingBias = II.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(II) {
        const RI = new wI(wI.RandomId(), II.rU());
        return RI.applyToMesh(II), RI
      }
      get meshes() {
        return this._meshes
      }
      constructor(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new WI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new WI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = RI || JI.e.LastCreatedScene, this._scene && (this.id = II, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.iJ(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = QI, null !== eI && (this._totalVertices = eI), sI ? this.setAllVerticesData(sI, QI) : null === eI && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), TI && (this.applyToMesh(TI), TI.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      rU() {
        return this._scene
      }
      iJ() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let II = 0; II < this._meshes.length; II++)
          if (!this._meshes[II].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const II = new Set;
        for (const RI in this._vertexBuffers) II.add(this._vertexBuffers[RI].getWrapperBuffer());
        II.forEach((II => {
          II._rebuild()
        }))
      }
      setAllVerticesData(II, RI) {
        II.applyToGeometry(this, RI), this._notifyUpdate()
      }
      setVerticesData(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0;
        sI && Array.isArray(RI) && (RI = new Float32Array(RI));
        const QI = new eI.i(this._engine, RI, II, {
          updatable: sI,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: WI,
          label: "Geometry_" + this.id + "_" + II
        });
        this.setVerticesBuffer(QI)
      }
      removeVerticesData(II) {
        this._vertexBuffers[II] && (this._vertexBuffers[II].dispose(), delete this._vertexBuffers[II]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const QI = II.getKind();
        this._vertexBuffers[QI] && sI && this._vertexBuffers[QI].dispose(), II._buffer && II._ownsBuffer && II._buffer._increaseReferences(), this._vertexBuffers[QI] = II;
        const TI = this._meshes,
          gI = TI.length;
        if (QI === eI.i.PositionKind) {
          this._totalVertices = RI ?? II._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : II.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const sI = this._extend && this._extend.minimum || new WI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            QI = this._extend && this._extend.maximum || new WI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let II = 0; II < gI; II++) {
            const RI = TI[II];
            RI.buildBoundingInfo(sI, QI), RI._createGlobalSubMesh(RI.isUnIndexed), RI.computeWorldMatrix(!0), RI.synchronizeInstances()
          }
        }
        this._notifyUpdate(QI)
      }
      updateVerticesDataDirectly(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const QI = this.getVertexBuffer(II);
        QI && (QI.updateDirectly(RI, sI, WI), this._notifyUpdate(II))
      }
      updateVerticesData(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this.getVertexBuffer(II);
        WI && (WI.update(RI), II === eI.i.PositionKind && this._updateBoundingInfo(sI, RI), this._notifyUpdate(II))
      }
      _updateBoundingInfo(II, RI) {
        if (II && this._updateExtend(RI), this._resetPointsArrayCache(), II) {
          const II = this._meshes;
          for (const RI of II) {
            RI.hasBoundingInfo ? RI.kN().reConstruct(this._extend.minimum, this._extend.maximum) : RI.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const II = RI.HZ;
            for (const RI of II) RI.refreshBoundingInfo()
          }
        }
      }
      _bind(II, RI, sI, WI) {
        if (!II) return;
        void 0 === RI && (RI = this._indexBuffer);
        const QI = this.getVertexBuffers();
        if (!QI) return;
        if (RI != this._indexBuffer || !this._vertexArrayObjects && !WI) return void this._engine.bindBuffers(QI, RI, II, sI);
        const TI = WI || this._vertexArrayObjects,
          eI = this._engine;
        TI[II.key] || (TI[II.key] = eI.recordVertexArrayObject(QI, RI, II, sI)), eI.bindVertexArrayObject(TI[II.key], RI)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(II, RI, sI) {
        const WI = this.getVertexBuffer(II);
        return WI ? WI.getFloatData(this._totalVertices, sI || RI && 1 !== this._meshes.length) : null
      }
      copyVerticesData(II, RI) {
        const sI = this.getVertexBuffer(II);
        if (!sI) return;
        RI[II] || (RI[II] = new Float32Array(this._totalVertices * sI.getSize()));
        const WI = sI.getData();
        WI && (0, XI.d)(WI, sI.getSize(), sI.type, sI.byteOffset, sI.byteStride, sI.normalized, this._totalVertices, RI[II])
      }
      isVertexBufferUpdatable(II) {
        const RI = this._vertexBuffers[II];
        return !!RI && RI.isUpdatable()
      }
      getVertexBuffer(II) {
        return this.isReady() ? this._vertexBuffers[II] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(II) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[II] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(II)
      }
      getVerticesDataKinds() {
        const II = [];
        let RI;
        if (!this._vertexBuffers && this._delayInfo)
          for (RI in this._delayInfo) II.push(RI);
        else
          for (RI in this._vertexBuffers) II.push(RI);
        return II
      }
      updateIndices(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const WI = II.length !== this._indices.length;
            if (sI || (this._indices = II.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, II, RI), WI)
              for (const II of this._meshes) II._createGlobalSubMesh(!0)
          } else this.setIndices(II, null, !0)
      }
      setIndexBuffer(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = II, this._totalVertices = RI, this._totalIndices = sI, II.is32Bits = null === WI ? RI > 65535 : WI;
        for (const QI of this._meshes) QI._createGlobalSubMesh(!0), QI.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = II, this._indexBufferIsUpdatable = sI, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, sI, "Geometry_" + this.id + "_IndexBuffer")), void 0 != RI && (this._totalVertices = RI);
        for (const QI of this._meshes) QI._createGlobalSubMesh(!WI), QI.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      ceI(II, RI) {
        if (!this.isReady()) return null;
        const sI = this._indices;
        return RI || II && 1 !== this._meshes.length ? sI.slice() : sI
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        II && this._vertexArrayObjects && this._vertexArrayObjects[II.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[II.key]), delete this._vertexArrayObjects[II.key])
      }
      releaseForMesh(II, RI) {
        const sI = this._meshes,
          WI = sI.indexOf(II); - 1 !== WI && (sI.splice(WI, 1), this._vertexArrayObjects && II._invalidateInstanceVertexArrayObject(), II._geometry = null, 0 === sI.length && RI && this.dispose())
      }
      applyToMesh(II) {
        if (II._geometry === this) return;
        const RI = II._geometry;
        RI && RI.releaseForMesh(II), this._vertexArrayObjects && II._invalidateInstanceVertexArrayObject();
        const sI = this._meshes;
        II._geometry = this, II._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), sI.push(II), this.isReady() ? this._applyToMesh(II) : this._boundingInfo && II.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!II && (II = this.getVerticesData(eI.i.PositionKind), !II)) return;
          this._extend = (0, zI.h)(II, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(II) {
        for (const RI in this._vertexBuffers) {
          const sI = this._vertexBuffers[RI];
          sI._buffer.getBuffer() || sI.create(), RI === eI.i.PositionKind && (this._extend || this._updateExtend(), II.buildBoundingInfo(this._extend.minimum, this._extend.maximum), II._createGlobalSubMesh(II.isUnIndexed), II._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), II._syncGeometryWithMorphTargetManager(), II.synchronizeInstances()
      }
      _notifyUpdate(II) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, II), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const RI of this._meshes) RI._markSubMeshesAsAttributesDirty()
      }
      load(II, RI) {
        2 !== this.delayLoadState && (this.isReady() ? RI && RI() : (this.delayLoadState = 2, this._queueLoad(II, RI)))
      }
      _queueLoad(II, RI) {
        this.delayLoadingFile && (II.addPendingData(this), (async () => {
          try {
            const sI = await II._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void II.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(sI), this), this.delayLoadState = 1, this._delayInfo = [], II.removePendingData(this);
            const WI = this._meshes,
              QI = WI.length;
            for (let II = 0; II < QI; II++) this._applyToMesh(WI[II]);
            RI && RI()
          } catch (sI) {
            II.removePendingData(this), II.rC || AI.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${sI}`)
          }
        })())
      }
      toLeftHanded() {
        const II = this.ceI(!1);
        if (null != II && II.length > 0) {
          for (let RI = 0; RI < II.length; RI += 3) {
            const sI = II[RI + 0];
            II[RI + 0] = II[RI + 2], II[RI + 2] = sI
          }
          this.setIndices(II)
        }
        const RI = this.getVerticesData(eI.i.PositionKind, !1);
        if (null != RI && RI.length > 0) {
          for (let II = 0; II < RI.length; II += 3) RI[II + 2] = -RI[II + 2];
          this.setVerticesData(eI.i.PositionKind, RI, !1)
        }
        const sI = this.getVerticesData(eI.i.NormalKind, !1);
        if (null != sI && sI.length > 0) {
          for (let II = 0; II < sI.length; II += 3) sI[II + 2] = -sI[II + 2];
          this.setVerticesData(eI.i.NormalKind, sI, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const II = this.getVerticesData(eI.i.PositionKind);
        if (!II || 0 === II.length) return !1;
        for (let RI = 3 * this._positionsCache.length, sI = this._positionsCache.length; RI < II.length; RI += 3, ++sI) this._positionsCache[sI] = WI.n.FromArray(II, RI);
        for (let RI = 0, sI = 0; RI < II.length; RI += 3, ++sI) this._positionsCache[sI].set(II[0 + RI], II[1 + RI], II[2 + RI]);
        return this._positionsCache.length = II.length / 3, this._positions = this._positionsCache, !0
      }
      rC() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const sI in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[sI]);
          this._vertexArrayObjects = {};
          const II = this._meshes,
            RI = II.length;
          for (let sI = 0; sI < RI; sI++) II[sI]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const II = this._meshes,
          RI = II.length;
        let sI;
        for (sI = 0; sI < RI; sI++) this.releaseForMesh(II[sI]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const WI in this._vertexBuffers) this._vertexBuffers[WI].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const II = this._parentContainer.geometries.indexOf(this);
          II > -1 && this._parentContainer.geometries.splice(II, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(II) {
        const RI = new wI(II, this._scene),
          sI = this.ceI(void 0, !0);
        sI && RI.setIndices(sI);
        let WI, QI = !1;
        for (WI in this._vertexBuffers) {
          const II = this.getVertexBuffer(WI),
            sI = II.getData();
          if (!sI) continue;
          const TI = II.isUpdatable(),
            gI = II.getSize(),
            {
              type: MI,
              byteOffset: OI,
              byteStride: lI,
              normalized: AI
            } = II;
          QI = QI || TI;
          let cI = this._totalVertices;
          if (II.getIsInstanced()) {
            let II;
            II = sI instanceof Array ? 4 * sI.length : sI.byteLength, cI = II / lI
          }
          const zI = (0, XI.p)(sI, gI, MI, OI, lI, cI, !0),
            JI = new eI.i(this._engine, zI, WI, {
              updatable: TI,
              useBytes: !1,
              stride: gI,
              size: gI,
              offset: 0,
              type: MI,
              normalized: AI,
              takeBufferOwnership: !0,
              instanced: II.getIsInstanced()
            });
          RI.setVerticesBuffer(JI, cI)
        }
        for (WI in RI._updatable = QI, RI.delayLoadState = this.delayLoadState, RI.delayLoadingFile = this.delayLoadingFile, RI._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) RI._delayInfo = RI._delayInfo || [], RI._delayInfo.push(WI);
        return RI._boundingInfo = new OI.e(this._extend.minimum, this._extend.maximum), RI
      }
      serialize() {
        const II = {};
        return II.id = this.id, II.uniqueId = this.uniqueId, II.updatable = this._updatable, cI.b && cI.b.HasTags(this) && (II.tags = cI.b.GetTags(this)), II
      }
      _toNumberArray(II) {
        return Array.isArray(II) ? II : Array.prototype.slice.call(II)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const II in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, II) && (this._vertexBuffers[II]._buffer._data = null)
      }
      serializeVerticeData() {
        const II = this.serialize();
        return this.isVerticesDataPresent(eI.i.PositionKind) && (II.positions = this._toNumberArray(this.getVerticesData(eI.i.PositionKind)), this.isVertexBufferUpdatable(eI.i.PositionKind) && (II.positionsUpdatable = !0)), this.isVerticesDataPresent(eI.i.NormalKind) && (II.normals = this._toNumberArray(this.getVerticesData(eI.i.NormalKind)), this.isVertexBufferUpdatable(eI.i.NormalKind) && (II.normalsUpdatable = !0)), this.isVerticesDataPresent(eI.i.TangentKind) && (II.tangents = this._toNumberArray(this.getVerticesData(eI.i.TangentKind)), this.isVertexBufferUpdatable(eI.i.TangentKind) && (II.tangentsUpdatable = !0)), this.isVerticesDataPresent(eI.i.UVKind) && (II.uvs = this._toNumberArray(this.getVerticesData(eI.i.UVKind)), this.isVertexBufferUpdatable(eI.i.UVKind) && (II.uvsUpdatable = !0)), this.isVerticesDataPresent(eI.i.UV2Kind) && (II.uvs2 = this._toNumberArray(this.getVerticesData(eI.i.UV2Kind)), this.isVertexBufferUpdatable(eI.i.UV2Kind) && (II.uvs2Updatable = !0)), this.isVerticesDataPresent(eI.i.UV3Kind) && (II.uvs3 = this._toNumberArray(this.getVerticesData(eI.i.UV3Kind)), this.isVertexBufferUpdatable(eI.i.UV3Kind) && (II.uvs3Updatable = !0)), this.isVerticesDataPresent(eI.i.UV4Kind) && (II.uvs4 = this._toNumberArray(this.getVerticesData(eI.i.UV4Kind)), this.isVertexBufferUpdatable(eI.i.UV4Kind) && (II.uvs4Updatable = !0)), this.isVerticesDataPresent(eI.i.UV5Kind) && (II.uvs5 = this._toNumberArray(this.getVerticesData(eI.i.UV5Kind)), this.isVertexBufferUpdatable(eI.i.UV5Kind) && (II.uvs5Updatable = !0)), this.isVerticesDataPresent(eI.i.UV6Kind) && (II.uvs6 = this._toNumberArray(this.getVerticesData(eI.i.UV6Kind)), this.isVertexBufferUpdatable(eI.i.UV6Kind) && (II.uvs6Updatable = !0)), this.isVerticesDataPresent(eI.i.ColorKind) && (II.colors = this._toNumberArray(this.getVerticesData(eI.i.ColorKind)), this.isVertexBufferUpdatable(eI.i.ColorKind) && (II.colorsUpdatable = !0)), this.isVerticesDataPresent(eI.i.MatricesIndicesKind) && (II.matricesIndices = this._toNumberArray(this.getVerticesData(eI.i.MatricesIndicesKind)), II.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(eI.i.MatricesIndicesKind) && (II.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(eI.i.MatricesWeightsKind) && (II.matricesWeights = this._toNumberArray(this.getVerticesData(eI.i.MatricesWeightsKind)), this.isVertexBufferUpdatable(eI.i.MatricesWeightsKind) && (II.matricesWeightsUpdatable = !0)), II.indices = this._toNumberArray(this.ceI()), II
      }
      static ExtractFromMesh(II, RI) {
        const sI = II._geometry;
        return sI ? sI.copy(RI) : null
      }
      static RandomId() {
        return lI.j.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(II, RI) {
        for (let sI = 0; sI < RI.geometries.length; sI++)
          if (RI.geometries[sI]._loadedUniqueId === II) return RI.geometries[sI];
        return null
      }
      static _ImportGeometry(II, RI) {
        const sI = RI.rU(),
          WI = II.geometryUniqueId,
          TI = II.geometryId;
        if (WI || TI) {
          const II = WI ? this._GetGeometryByLoadedUniqueId(WI, sI) : sI.getGeometryById(TI);
          II && II.applyToMesh(RI)
        } else if (II instanceof ArrayBuffer) {
          const sI = RI._binaryInfo;
          if (sI.positionsAttrDesc && sI.positionsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.positionsAttrDesc.offset, sI.positionsAttrDesc.count);
            RI.setVerticesData(eI.i.PositionKind, WI, !1)
          }
          if (sI.normalsAttrDesc && sI.normalsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.normalsAttrDesc.offset, sI.normalsAttrDesc.count);
            RI.setVerticesData(eI.i.NormalKind, WI, !1)
          }
          if (sI.tangetsAttrDesc && sI.tangetsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.tangetsAttrDesc.offset, sI.tangetsAttrDesc.count);
            RI.setVerticesData(eI.i.TangentKind, WI, !1)
          }
          if (sI.uvsAttrDesc && sI.uvsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvsAttrDesc.offset, sI.uvsAttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UVKind, WI, !1)
          }
          if (sI.uvs2AttrDesc && sI.uvs2AttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvs2AttrDesc.offset, sI.uvs2AttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UV2Kind, WI, !1)
          }
          if (sI.uvs3AttrDesc && sI.uvs3AttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvs3AttrDesc.offset, sI.uvs3AttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UV3Kind, WI, !1)
          }
          if (sI.uvs4AttrDesc && sI.uvs4AttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvs4AttrDesc.offset, sI.uvs4AttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UV4Kind, WI, !1)
          }
          if (sI.uvs5AttrDesc && sI.uvs5AttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvs5AttrDesc.offset, sI.uvs5AttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UV5Kind, WI, !1)
          }
          if (sI.uvs6AttrDesc && sI.uvs6AttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.uvs6AttrDesc.offset, sI.uvs6AttrDesc.count);
            if (qI.e)
              for (let II = 1; II < WI.length; II += 2) WI[II] = 1 - WI[II];
            RI.setVerticesData(eI.i.UV6Kind, WI, !1)
          }
          if (sI.colorsAttrDesc && sI.colorsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.colorsAttrDesc.offset, sI.colorsAttrDesc.count);
            RI.setVerticesData(eI.i.ColorKind, WI, !1, sI.colorsAttrDesc.stride)
          }
          if (sI.matricesIndicesAttrDesc && sI.matricesIndicesAttrDesc.count > 0) {
            const WI = new Int32Array(II, sI.matricesIndicesAttrDesc.offset, sI.matricesIndicesAttrDesc.count),
              QI = [];
            for (let II = 0; II < WI.length; II++) {
              const RI = WI[II];
              QI.push(255 & RI), QI.push((65280 & RI) >> 8), QI.push((16711680 & RI) >> 16), QI.push(RI >> 24 & 255)
            }
            RI.setVerticesData(eI.i.MatricesIndicesKind, QI, !1)
          }
          if (sI.matricesIndicesExtraAttrDesc && sI.matricesIndicesExtraAttrDesc.count > 0) {
            const WI = new Int32Array(II, sI.matricesIndicesExtraAttrDesc.offset, sI.matricesIndicesExtraAttrDesc.count),
              QI = [];
            for (let II = 0; II < WI.length; II++) {
              const RI = WI[II];
              QI.push(255 & RI), QI.push((65280 & RI) >> 8), QI.push((16711680 & RI) >> 16), QI.push(RI >> 24 & 255)
            }
            RI.setVerticesData(eI.i.MatricesIndicesExtraKind, QI, !1)
          }
          if (sI.matricesWeightsAttrDesc && sI.matricesWeightsAttrDesc.count > 0) {
            const WI = new Float32Array(II, sI.matricesWeightsAttrDesc.offset, sI.matricesWeightsAttrDesc.count);
            RI.setVerticesData(eI.i.MatricesWeightsKind, WI, !1)
          }
          if (sI.indicesAttrDesc && sI.indicesAttrDesc.count > 0) {
            const WI = new Int32Array(II, sI.indicesAttrDesc.offset, sI.indicesAttrDesc.count);
            RI.setIndices(WI, null)
          }
          if (sI.subMeshesAttrDesc && sI.subMeshesAttrDesc.count > 0) {
            const WI = new Int32Array(II, sI.subMeshesAttrDesc.offset, 5 * sI.subMeshesAttrDesc.count);
            RI.HZ = [];
            for (let II = 0; II < sI.subMeshesAttrDesc.count; II++) {
              const sI = WI[5 * II + 0],
                QI = WI[5 * II + 1],
                TI = WI[5 * II + 2],
                eI = WI[5 * II + 3],
                MI = WI[5 * II + 4];
              gI.b.AddToMesh(sI, QI, TI, eI, MI, RI)
            }
          }
        } else if (II.positions && II.normals && II.indices) {
          if (RI.setVerticesData(eI.i.PositionKind, II.positions, II.positions._updatable || II.positionsUpdatable), RI.setVerticesData(eI.i.NormalKind, II.normals, II.normals._updatable || II.normalsUpdatable), II.tangents && RI.setVerticesData(eI.i.TangentKind, II.tangents, II.tangents._updatable || II.tangentsUpdatable), II.uvs && RI.setVerticesData(eI.i.UVKind, II.uvs, II.uvs._updatable || II.uvsUpdatable), II.uvs2 && RI.setVerticesData(eI.i.UV2Kind, II.uvs2, II.uvs2._updatable || II.uvs2Updatable), II.uvs3 && RI.setVerticesData(eI.i.UV3Kind, II.uvs3, II.uvs3._updatable || II.uvs3Updatable), II.uvs4 && RI.setVerticesData(eI.i.UV4Kind, II.uvs4, II.uvs4._updatable || II.uvs4Updatable), II.uvs5 && RI.setVerticesData(eI.i.UV5Kind, II.uvs5, II.uvs5._updatable || II.uvs5Updatable), II.uvs6 && RI.setVerticesData(eI.i.UV6Kind, II.uvs6, II.uvs6._updatable || II.uvs6Updatable), II.colors && RI.setVerticesData(eI.i.ColorKind, QI.f.CheckColors4(II.colors, II.positions.length / 3), II.colors._updatable), II.matricesIndices)
            if (II.matricesIndices._isExpanded || II.matricesIndicesExpanded) delete II.matricesIndices._isExpanded, delete II.matricesIndicesExpanded, RI.setVerticesData(eI.i.MatricesIndicesKind, II.matricesIndices, II.matricesIndices._updatable || II.matricesIndicesUpdatable);
            else {
              const sI = [];
              for (let RI = 0; RI < II.matricesIndices.length; RI++) {
                const WI = II.matricesIndices[RI];
                sI.push(255 & WI), sI.push((65280 & WI) >> 8), sI.push((16711680 & WI) >> 16), sI.push(WI >> 24 & 255)
              }
              RI.setVerticesData(eI.i.MatricesIndicesKind, sI, II.matricesIndices._updatable || II.matricesIndicesUpdatable)
            } if (II.matricesIndicesExtra)
            if (II.matricesIndicesExtraExpanded || II.matricesIndicesExtra._isExpanded) delete II.matricesIndices._isExpanded, delete II.matricesIndicesExtraExpanded, RI.setVerticesData(eI.i.MatricesIndicesExtraKind, II.matricesIndicesExtra, II.matricesIndicesExtra._updatable || II.matricesIndicesExtraUpdatable);
            else {
              const sI = [];
              for (let RI = 0; RI < II.matricesIndicesExtra.length; RI++) {
                const WI = II.matricesIndicesExtra[RI];
                sI.push(255 & WI), sI.push((65280 & WI) >> 8), sI.push((16711680 & WI) >> 16), sI.push(WI >> 24 & 255)
              }
              RI.setVerticesData(eI.i.MatricesIndicesExtraKind, sI, II.matricesIndicesExtra._updatable || II.matricesIndicesExtraUpdatable)
            } II.matricesWeights && (wI._CleanMatricesWeights(II, RI), RI.setVerticesData(eI.i.MatricesWeightsKind, II.matricesWeights, II.matricesWeights._updatable)), II.matricesWeightsExtra && RI.setVerticesData(eI.i.MatricesWeightsExtraKind, II.matricesWeightsExtra, II.matricesWeights._updatable), RI.setIndices(II.indices, null)
        }
        if (II.HZ) {
          RI.HZ = [];
          for (let sI = 0; sI < II.HZ.length; sI++) {
            const WI = II.HZ[sI];
            gI.b.AddToMesh(WI.materialIndex, WI.verticesStart, WI.verticesCount, WI.indexStart, WI.indexCount, RI)
          }
        }
        RI._shouldGenerateFlatShading && (RI.convertToFlatShadedMesh(), RI._shouldGenerateFlatShading = !1), RI.computeWorldMatrix(!0), sI.onMeshImportedObservable.notifyObservers(RI)
      }
      static _CleanMatricesWeights(II, RI) {
        const sI = .001;
        if (!MI.b.CleanBoneMatrixWeights) return;
        let WI;
        if (!(II.skeletonId > -1)) return;
        {
          const sI = RI.rU().getLastSkeletonById(II.skeletonId);
          if (!sI) return;
          WI = sI.bones.length
        }
        const QI = RI.getVerticesData(eI.i.MatricesIndicesKind),
          TI = RI.getVerticesData(eI.i.MatricesIndicesExtraKind),
          gI = II.matricesWeights,
          OI = II.matricesWeightsExtra,
          lI = II.numBoneInfluencer,
          AI = gI.length;
        for (let eI = 0; eI < AI; eI += 4) {
          let II = 0,
            RI = -1;
          for (let WI = 0; WI < 4; WI++) {
            const QI = gI[eI + WI];
            II += QI, QI < sI && RI < 0 && (RI = WI)
          }
          if (OI)
            for (let WI = 0; WI < 4; WI++) {
              const QI = OI[eI + WI];
              II += QI, QI < sI && RI < 0 && (RI = WI + 4)
            }
          if ((RI < 0 || RI > lI - 1) && (RI = lI - 1), II > sI) {
            const RI = 1 / II;
            for (let II = 0; II < 4; II++) gI[eI + II] *= RI;
            if (OI)
              for (let II = 0; II < 4; II++) OI[eI + II] *= RI
          } else RI >= 4 ? (OI[eI + RI - 4] = 1 - II, TI[eI + RI - 4] = WI) : (gI[eI + RI] = 1 - II, QI[eI + RI] = WI)
        }
        RI.setVerticesData(eI.i.MatricesIndicesKind, QI), II.matricesWeightsExtra && RI.setVerticesData(eI.i.MatricesIndicesExtraKind, TI)
      }
      static Parse(II, RI, sI) {
        const QI = new wI(II.id, RI, void 0, II.updatable);
        return QI._loadedUniqueId = II.uniqueId, cI.b && cI.b.AddTagsTo(QI, II.tags), II.delayLoadingFile ? (QI.delayLoadState = 4, QI.delayLoadingFile = sI + II.delayLoadingFile, QI._boundingInfo = new OI.e(WI.n.FromArray(II.boundingBoxMinimum), WI.n.FromArray(II.boundingBoxMaximum)), QI._delayInfo = [], II.hasUVs && QI._delayInfo.push(eI.i.UVKind), II.hasUVs2 && QI._delayInfo.push(eI.i.UV2Kind), II.hasUVs3 && QI._delayInfo.push(eI.i.UV3Kind), II.hasUVs4 && QI._delayInfo.push(eI.i.UV4Kind), II.hasUVs5 && QI._delayInfo.push(eI.i.UV5Kind), II.hasUVs6 && QI._delayInfo.push(eI.i.UV6Kind), II.hasColors && QI._delayInfo.push(eI.i.ColorKind), II.hasMatricesIndices && QI._delayInfo.push(eI.i.MatricesIndicesKind), II.hasMatricesWeights && QI._delayInfo.push(eI.i.MatricesWeightsKind), QI._delayLoadingFunction = TI.e.ImportVertexData) : TI.e.ImportVertexData(II, QI), RI.pushGeometry(QI, !0), QI
      }
    }
  },
  44112: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => JI
    });
    var WI = sI(40244),
      QI = sI(41907),
      TI = sI(44083),
      eI = sI(44045),
      gI = sI(41901),
      MI = sI(44092),
      OI = sI(43774),
      lI = sI(40277);
    class AI extends TI.b {
      constructor(II, RI) {
        super(II, RI.rU()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, RI.rsI(this), this._sourceMesh = RI, this._unIndexed = RI._unIndexed, this.position.VV(RI.position), this.rotation.VV(RI.rotation), this.KA.VV(RI.KA), RI.rotationQuaternion && (this.rotationQuaternion = RI.rotationQuaternion.clone()), this.animations = RI.animations.slice();
        for (const sI of RI.getAnimationRanges()) null != sI && this.createAnimationRange(sI.name, sI.from, sI.to);
        if (this.infiniteDistance = RI.infiniteDistance, this.setPivotMatrix(RI.getPivotMatrix()), RI.skeleton || RI.morphTargetManager || !RI.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const II = RI.kN();
          this.buildBoundingInfo(II.minimum, II.maximum)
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
      set receiveShadows(II) {
        this._sourceMesh?.receiveShadows !== II && QI.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(II) {
        this._sourceMesh?.material !== II && QI.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(II) {
        this._sourceMesh?.visibility !== II && QI.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(II) {
        this._sourceMesh?.skeleton !== II && QI.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(II) {
        this._sourceMesh && II !== this._sourceMesh.renderingGroupId && QI.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(II) {
        this._sourceMesh && II !== this._sourceMesh.meshBlendingTag && QI.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get FOI() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(II) {
        return this._sourceMesh.createInstance(II)
      }
      isReady() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(II, !0)
      }
      getVerticesData(II, RI, sI) {
        return this._sourceMesh.getVerticesData(II, RI, sI)
      }
      copyVerticesData(II, RI) {
        this._sourceMesh.copyVerticesData(II, RI)
      }
      getVertexBuffer(II, RI) {
        return this._sourceMesh.getVertexBuffer(II, RI)
      }
      setVerticesData(II, RI, sI, WI) {
        return this.FOI && this.FOI.setVerticesData(II, RI, sI, WI), this.FOI
      }
      updateVerticesData(II, RI, sI, WI) {
        return this.FOI && this.FOI.updateVerticesData(II, RI, sI, WI), this.FOI
      }
      setIndices(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.FOI && this.FOI.setIndices(II, RI), this.FOI
      }
      isVerticesDataPresent(II) {
        return this._sourceMesh.isVerticesDataPresent(II)
      }
      ceI() {
        return this._sourceMesh.ceI()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let II, RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.kN().isLocked) return this;
        II = "object" === typeof RI ? RI : {
          applySkeleton: RI,
          applyMorph: sI
        };
        const WI = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(II, null, OI.i.PositionKind), WI), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(II, RI) {
        if (super._activate(II, RI), this._sourceMesh.HZ || QI.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, II), RI) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== MI.g.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new WI.c);
          const II = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, WI.i.VJ[7].VV(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.VV(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.VV(WI.i.VJ[7]), this._currentLOD._masterMesh = II, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get PU() {
        return !0
      }
      getLOD(II) {
        if (!II) return this;
        const RI = this.FOI.getLODLevels();
        if (RI && 0 !== RI.length) {
          const RI = this.kN();
          this._currentLOD = this.FOI.getLOD(II, RI.zOI)
        } else this._currentLOD = this.FOI;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(II) {
        return this.FOI._preActivateForIntermediateRendering(II)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.HZ)
          for (let II = 0; II < this._sourceMesh.HZ.length; II++) this._sourceMesh.HZ[II].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.kN().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(II);
        if (gI.c.DeepCopy(this, WI, ["name", "HZ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "FOI", "PU", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "COI", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "UOI", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), RI && (WI.parent = RI), !sI)
          for (let QI = 0; QI < this.rU().meshes.length; QI++) {
            const II = this.rU().meshes[QI];
            II.parent === this && II.clone(II.name, WI)
          }
        return WI.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(WI), WI
      }
      dispose(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.jsI(this), super.dispose(II, RI)
      }
      _serializeAsParent(II) {
        super._serializeAsParent(II), II.parentId = this._sourceMesh.uniqueId, II.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = this.clone("Clone of " + (this.name || this.id), II || this.parent, !0, RI && RI.newSourcedMesh);
        WI && sI && sI(this, WI);
        for (const QI of this.getChildTransformNodes(!0)) QI.instantiateHierarchy(WI, RI, sI);
        return WI
      }
    }
    let cI = !1;

    function zI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < RI.length; TI++) {
        const eI = II[RI[TI]] ?? 0,
          gI = QI + sI[TI];
        eI.toArray ? eI.toArray(WI, gI) : eI.copyToArray ? eI.copyToArray(WI, gI) : WI[gI] = eI
      }
    }

    function JI() {
      cI || (cI = !0, eI.d._instancedMeshFactory = (II, RI) => {
        const sI = new AI(II, RI);
        if (RI.lN) {
          sI.lN = {};
          for (const II in RI.lN) sI.lN[II] = RI.lN[II]
        }
        return sI
      }, eI.d.prototype.hG = function(II, RI) {
        if (!this.lN) {
          this.lN = {};
          for (const II of this.instances) II.lN = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.iJ().getCaps().vertexArrayObject ? {} : void 0
        }), this.lN[II] = null, this._userInstancedBuffersStorage.strides[II] = RI;
        const sI = this._userInstancedBuffersStorage;
        sI.interleavedKinds = [], sI.interleavedOffsets = [], sI.interleavedRowStride = 0;
        for (const WI in sI.strides) sI.interleavedKinds.push(WI), sI.interleavedOffsets.push(sI.interleavedRowStride), sI.interleavedRowStride += sI.strides[WI];
        sI.interleavedData = new Float32Array(32 * sI.interleavedRowStride);
        for (const WI in sI.interleavedBuffers) sI.interleavedBuffers[WI].buffer.dispose();
        sI.interleavedBuffers = {}, sI.vertexBuffers[II] = null;
        for (const WI of this.instances) WI.lN[II] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, eI.d.prototype._processInstancedBuffers = function(II, RI) {
        const sI = this._userInstancedBuffersStorage,
          WI = sI.interleavedRowStride;
        if (!WI) return;
        const QI = II ? II.length : 0,
          TI = (QI + 1) * WI;
        let eI = sI.interleavedData;
        if (eI.length < TI) {
          let II = eI.length;
          for (; II < TI;) II *= 2;
          eI = sI.interleavedData = new Float32Array(II)
        }
        const gI = sI.interleavedKinds,
          MI = sI.interleavedOffsets;
        let lI = 0;
        RI && (zI(this.lN, gI, MI, eI, lI), lI += WI);
        for (let OI = 0; OI < QI; OI++) zI(II[OI].lN, gI, MI, eI, lI), lI += WI;
        let AI = "shared",
          cI = sI.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (AI = this._instanceDataStorage.engine.currentRenderPassId, sI.renderPasses || (sI.renderPasses = {}), sI.renderPasses[AI] || (sI.renderPasses[AI] = {}), cI = sI.renderPasses[AI]);
        const JI = sI.interleavedBuffers[AI];
        let qI = !JI || JI.data !== eI;
        for (let OI = 0; !qI && OI < gI.length; OI++) qI = !cI[gI[OI]];
        if (!qI) return void JI.buffer.updateDirectly(eI, 0);
        JI?.buffer.dispose();
        const XI = new OI.c(this.iJ(), eI, !0, WI, !1, !0);
        for (let OI = 0; OI < gI.length; OI++) {
          const II = gI[OI],
            RI = XI.createVertexBuffer(II, MI[OI], sI.strides[II]);
          RI.hashCode += RI.byteOffset * 2 ** 24, cI[II] = RI
        }
        sI.interleavedBuffers[AI] = {
          buffer: XI,
          data: eI
        }, this._invalidateInstanceVertexArrayObject()
      }, eI.d.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const II in this._userInstancedBuffersStorage.vertexArrayObjects) this.iJ().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[II]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, eI.d.prototype._disposeInstanceSpecificData = function() {
        for (const RI in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[RI].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const RI in this.lN) this._userInstancedBuffersStorage.vertexBuffers[RI] && this._userInstancedBuffersStorage.vertexBuffers[RI].dispose();
        const II = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (II) {
          for (const RI in II) II[RI].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.lN = {}
      }, (0, lI.e)("BABYLON.InstancedMesh", AI))
    }
  },
  44045: (II, RI, sI) => {
    sI.d(RI, {
      d: () => PI,
      f: () => hI,
      i: () => YI
    });
    var WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI = sI(40266),
      EI = sI(43721),
      kI = sI(43673),
      bI = sI(41901),
      xI = sI(43652),
      SI = sI(44049),
      HI = sI(43853),
      pI = sI(40244),
      vI = sI(40354),
      KI = sI(43859),
      rI = sI(43774),
      dI = sI(44057),
      jI = sI(44061),
      nI = sI(44083),
      ZI = sI(43939),
      LI = sI(43932),
      CI = sI(44025),
      FI = sI(44098),
      iI = sI(44069),
      mI = sI(43645),
      VI = sI(41907),
      DI = sI(40277),
      BI = sI(43516),
      tI = sI(43805);
    class fI {
      constructor(II, RI) {
        this.distanceOrScreenCoverage = II, this.mesh = RI
      }
    }
    class YI {}
    class UI {
      constructor() {
        this.batchCache = new uI(this), this.batchCacheReplacementModeInFrozenMode = new uI(this), this.instancesBufferSize = 2048
      }
    }
    class GI {
      constructor() {
        this.renderPasses = {}
      }
    }
    class uI {
      constructor(II) {
        this.parent = II, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class NI {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class aI {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const oI = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class PI extends nI.b {
      static _GetDefaultSideOrientation(II) {
        return II || PI.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(II) {
        this._internalMeshDataInfo._useLODScreenCoverage = II, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(II) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== II && (II && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(rI.i.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(rI.i.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = II, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new wI.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new wI.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new wI.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new wI.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new wI.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(II) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(II)
      }
      get COI() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(II) {
        this._internalMeshDataInfo._forcedInstanceCount = II
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(II) {
        this._internalMeshDataInfo._sideOrientation = II, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === II || !this._scene.useRightHandedSystem && 0 === II
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(II) {
        this.sideOrientation = II, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(II) {
        this._internalMeshDataInfo._overrideRenderingFillMode = II
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(II) {
        II && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (II.sideOrientation = null), this._setMaterial(II)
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
      set isUnIndexed(II) {
        this._unIndexed !== II && (this._unIndexed = II, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const II = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return II ? II.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const II = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return II ? II.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(II) {
        this._instanceDataStorage.manualUpdate = II
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(II) {
        this._instanceDataStorage.previousManualUpdate = II
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(II) {
        this._instanceDataStorage.forceMatrixUpdates = II
      }
      _copySource(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const QI = this.rU();
        if (II._geometry && II._geometry.applyToMesh(this), bI.c.DeepCopy(II, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "COI", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "PU", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "UOI", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = II, QI.useClonedMeshMap && (II._internalMeshDataInfo.meshMap || (II._internalMeshDataInfo.meshMap = {}), II._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = II._originalBuilderSideOrientation, this._creationDataStorage = II._creationDataStorage, II._ranges) {
          const RI = II._ranges;
          for (const II in RI) Object.prototype.hasOwnProperty.call(RI, II) && RI[II] && this.createAnimationRange(II, RI[II].from, RI[II].to)
        }
        if (II.metadata && II.metadata.clone ? this.metadata = II.metadata.clone() : this.metadata = II.metadata, this._internalMetadata = II._internalMetadata, this.meshBlendingTag = II.meshBlendingTag, xI.b && xI.b.HasTags(II) && xI.b.AddTagsTo(this, xI.b.GetTags(II, !0)), this.lH(II.isEnabled(!1)), this.parent = II.parent, this.setPivotMatrix(II.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + II.id, this.material = II.material, !RI) {
          const QI = II.getDescendants(!0);
          for (let II = 0; II < QI.length; II++) {
            const TI = QI[II];
            TI._isMesh ? (oI.parent = this, oI.doNotCloneChildren = RI, oI.clonePhysicsImpostor = sI, oI.cloneThinInstances = WI, TI.clone(this.name + "." + TI.name, oI)) : TI.clone && TI.clone(this.name + "." + TI.name, this)
          }
        }
        if (II.morphTargetManager && (this.morphTargetManager = II.morphTargetManager), (0, BI.c)(QI.getPhysicsEngine)) {
          const RI = QI.getPhysicsEngine();
          if (sI && RI)
            if (1 === RI.getPluginVersion()) {
              const sI = RI.getImpostorForPhysicsObject(II);
              sI && (this.physicsImpostor = sI.clone(this))
            } else 2 === RI.getPluginVersion() && II.physicsBody && II.physicsBody.clone(this)
        }
        for (let TI = 0; TI < QI.uZ.length; TI++) {
          const RI = QI.uZ[TI];
          RI.emitter === II && RI.clone(RI.name, this)
        }
        if (this.skeleton = II.skeleton, WI && (II._thinInstanceDataStorage.matrixData ? (this.DsI("matrix", new Float32Array(II._thinInstanceDataStorage.matrixData), 16, !II._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = II._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = II._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = II._thinInstanceDataStorage.matrixBufferSize, II._userThinInstanceBuffersStorage)) {
          const RI = II._userThinInstanceBuffersStorage;
          for (const II in RI.data) this.DsI(II, new Float32Array(RI.data[II]), RI.strides[II], !RI.vertexBuffers?.[II]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[II] = RI.sizes[II]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(II) {
        let RI, sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          TI = arguments.length > 4 ? arguments[4] : void 0,
          eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(II, sI), this._internalMeshDataInfo = new aI, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new NI, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = PI.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, sI = this.rU(), this._instanceDataStorage = new GI, this._instanceDataStorage.engine = sI.iJ(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new UI), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (II, RI, sI) => {
          II && sI && (this._uniformBuffer ? this.transferToEffect(RI) : sI.bindOnlyWorldMatrix(RI))
        };
        let gI = !1;
        if (WI && void 0 === WI._addToSceneRootNodes) {
          const II = WI;
          RI = II.parent ?? null, QI = II.source ?? null, TI = II.doNotCloneChildren ?? !1, eI = II.clonePhysicsImpostor ?? !0, gI = II.cloneThinInstances ?? !1
        } else RI = WI;
        QI && this._copySource(QI, TI, eI, gI), null !== RI && (this.parent = RI), this._instanceDataStorage.hardwareInstancedRendering = this.iJ().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = II => {
          II.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new wI.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), QI && QI.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = 0 === this.getTotalVertices() || RI && RI.doNotInstantiate && (!0 === RI.doNotInstantiate || RI.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), II || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        WI.parent = II || this.parent, WI.position = this.position.clone(), WI.KA = this.KA.clone(), this.rotationQuaternion ? WI.rotationQuaternion = this.rotationQuaternion.clone() : WI.rotation = this.rotation.clone(), sI && sI(this, WI);
        for (const QI of this.getChildTransformNodes(!0)) "InstancedMesh" === QI.getClassName() && "Mesh" === WI.getClassName() && QI.FOI === this ? QI.instantiateHierarchy(WI, {
          doNotInstantiate: RI && RI.doNotInstantiate || !1,
          newSourcedMesh: WI
        }, sI) : QI.instantiateHierarchy(WI, RI, sI);
        return WI
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(II) {
        let RI = super.toString(II);
        if (RI += ", n vertices: " + this.getTotalVertices(), RI += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let sI = 0; sI < this.animations.length; sI++) RI += ", animation[0]: " + this.animations[sI].toString(II);
        if (II)
          if (this._geometry) {
            const II = this.ceI(),
              sI = this.getVerticesData(rI.i.PositionKind);
            sI && II && (RI += ", flat shading: " + (sI.length / 3 === II.length ? "YES" : "NO"))
          } else RI += ", flat shading: UNKNOWN";
        return RI
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const II of this.instances) II._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const II = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((RI, sI) => RI.distanceOrScreenCoverage < sI.distanceOrScreenCoverage ? II : RI.distanceOrScreenCoverage > sI.distanceOrScreenCoverage ? -II : 0))
      }
      addLODLevel(II, RI) {
        if (RI && RI._masterMesh) return VI.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const sI = new fI(II, RI);
        return this._internalMeshDataInfo._LODLevels.push(sI), RI && (RI._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(II) {
        const RI = this._internalMeshDataInfo;
        for (let sI = 0; sI < RI._LODLevels.length; sI++) {
          const WI = RI._LODLevels[sI];
          if (WI.distanceOrScreenCoverage === II) return WI.mesh
        }
        return null
      }
      removeLODLevel(II) {
        const RI = this._internalMeshDataInfo;
        for (let sI = 0; sI < RI._LODLevels.length; sI++) RI._LODLevels[sI].mesh === II && (RI._LODLevels.splice(sI, 1), II && (II._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(II, RI) {
        const sI = this._internalMeshDataInfo;
        if (!sI._LODLevels || 0 === sI._LODLevels.length) return this;
        const WI = RI || this.kN().zOI,
          QI = II.mode === HI.d.ORTHOGRAPHIC_CAMERA ? II.minZ : WI.centerWorld.subtract(II.globalPosition).length();
        let TI = QI,
          eI = 1;
        if (sI._useLODScreenCoverage) {
          const RI = II.screenArea;
          let sI = WI.radiusWorld * II.minZ / QI;
          sI = sI * sI * Math.PI, TI = sI / RI, eI = -1
        }
        if (eI * sI._LODLevels[sI._LODLevels.length - 1].distanceOrScreenCoverage > eI * TI) return this.onLODLevelSelection && this.onLODLevelSelection(TI, this, this), this;
        for (let gI = 0; gI < sI._LODLevels.length; gI++) {
          const II = sI._LODLevels[gI];
          if (eI * II.distanceOrScreenCoverage < eI * TI) {
            if (II.mesh) {
              if (4 === II.mesh.delayLoadState) return II.mesh._checkDelayState(), this;
              if (2 === II.mesh.delayLoadState) return this;
              II.mesh._preActivate(), II.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(TI, this, II.mesh), II.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(TI, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(II, RI, sI, WI) {
        if (!this._geometry) return null;
        let QI = WI ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[II]?.getFloatData(this.instances.length + 1, sI || RI && 1 !== this._geometry.meshes.length);
        return QI || (QI = this._geometry.getVerticesData(II, RI, sI)), QI
      }
      copyVerticesData(II, RI) {
        this._geometry && this._geometry.copyVerticesData(II, RI)
      }
      getVertexBuffer(II, RI) {
        return this._geometry ? (RI ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[II]) ?? this._geometry.getVertexBuffer(II) : null
      }
      isVerticesDataPresent(II, RI) {
        return this._geometry ? !RI && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[II] || this._geometry.isVerticesDataPresent(II) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(II)
      }
      isVertexBufferUpdatable(II, RI) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(II);
        if (!RI) {
          const RI = this._userInstancedBuffersStorage?.vertexBuffers[II];
          if (RI) return RI.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(II)
      }
      getVerticesDataKinds(II) {
        if (!this._geometry) {
          const II = [];
          if (this._delayInfo)
            for (const RI of this._delayInfo) II.push(RI);
          return II
        }
        const RI = this._geometry.getVerticesDataKinds();
        if (!II && this._userInstancedBuffersStorage)
          for (const sI in this._userInstancedBuffersStorage.vertexBuffers) - 1 === RI.indexOf(sI) && RI.push(sI);
        return RI
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      ceI(II, RI) {
        return this._geometry ? this._geometry.ceI(II, RI) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(II)) return !1;
        if (!this.HZ || 0 === this.HZ.length) return !0;
        if (!II) return !0;
        const sI = this.iJ(),
          WI = this.rU(),
          QI = RI || sI.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const TI = this.material || WI.defaultMaterial;
        if (TI)
          if (TI._storeEffectOnSubMeshes)
            for (const gI of this.HZ) {
              const II = gI.tJ();
              if (II)
                if (II._storeEffectOnSubMeshes) {
                  if (!II.isReadyForSubMesh(this, gI, QI)) return !1
                } else if (!II.isReady(this, QI)) return !1
            } else if (!TI.isReady(this, QI)) return !1;
        const eI = sI.currentRenderPassId;
        for (const gI of this.lightSources) {
          const II = gI.getShadowGenerators();
          if (!II) continue;
          const RI = II.values();
          for (let WI = RI.next(); !0 !== WI.done; WI = RI.next()) {
            const II = WI.value;
            if (II && (!II.getShadowMap()?.renderList || II.getShadowMap()?.renderList && -1 !== II.getShadowMap()?.renderList?.indexOf(this))) {
              const RI = II.getShadowMap().renderPassIds ?? [sI.currentRenderPassId];
              for (let WI = 0; WI < RI.length; ++WI) {
                sI.currentRenderPassId = RI[WI];
                for (const RI of this.HZ)
                  if (!II.isReady(RI, QI, RI.tJ()?.needAlphaBlendingForMesh(this) ?? !1)) return sI.currentRenderPassId = eI, !1
              }
              sI.currentRenderPassId = eI
            }
          }
        }
        for (const gI of this._internalMeshDataInfo._LODLevels)
          if (gI.mesh && !gI.mesh.isReady(QI)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      fJ() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(II) {
        this._instanceDataStorage.overridenInstanceCount = II
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const II = this._instanceDataStorage.engine.currentRenderPassId;
        let RI = this._instanceDataStorage.renderPasses[II];
        return RI || (RI = new UI, this._instanceDataStorage.renderPasses[II] = RI), RI
      }
      _preActivate() {
        const II = this._internalMeshDataInfo,
          RI = this.rU().getRenderId();
        return II._preActivateId === RI || (II._preActivateId = RI, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(II) {
        const RI = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return RI.visibleInstances && (RI.visibleInstances.intermediateDefaultRenderId = II), this
      }
      _registerInstanceForRenderId(II, RI) {
        const sI = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return sI.visibleInstances || (sI.visibleInstances = {
          defaultRenderId: RI,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), sI.visibleInstances[RI] || (void 0 === sI.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete sI.visibleInstances[sI.previousRenderId], sI.previousRenderId = RI, sI.visibleInstances[RI] = new Array), sI.visibleInstances[RI].push(II), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.BJ || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let II, RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.kN().isLocked) return this;
        II = "object" === typeof RI ? RI : {
          applySkeleton: RI,
          applyMorph: sI
        };
        const WI = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(II, null, rI.i.PositionKind), WI), this
      }
      _createGlobalSubMesh(II) {
        const RI = this.getTotalVertices();
        if (!RI || !this.ceI()) return null;
        if (this.HZ && this.HZ.length > 0) {
          const sI = this.ceI();
          if (!sI) return null;
          const WI = sI.length;
          let QI = !1;
          if (II) QI = !0;
          else
            for (const II of this.HZ) {
              if (II.indexStart + II.indexCount > WI) {
                QI = !0;
                break
              }
              if (II.verticesStart + II.verticesCount > RI) {
                QI = !0;
                break
              }
            }
          if (!QI) return this.HZ[0]
        }
        return this.releaseSubMeshes(), new ZI.b(0, 0, RI, 0, this.getTotalIndices() || (this.isUnIndexed ? RI : 0), this)
      }
      subdivide(II) {
        if (II < 1) return;
        const RI = this.getTotalIndices();
        let sI = RI / II | 0,
          WI = 0;
        for (; sI % 3 !== 0;) sI++;
        this.releaseSubMeshes();
        for (let QI = 0; QI < II && !(WI >= RI); QI++) ZI.b.CreateFromIndices(0, WI, WI + sI >= RI ? RI - WI : sI, this, void 0, !1), WI += sI;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(II, RI, sI, WI);
        else {
          const WI = new dI.e;
          WI.set(RI, II);
          const QI = this.rU();
          new jI.d(jI.d.RandomId(), QI, WI, sI, this)
        }
        return this
      }
      removeVerticesData(II) {
        this._geometry && this._geometry.removeVerticesData(II)
      }
      markVerticesDataAsUpdatable(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this.getVertexBuffer(II);
        sI && sI.isUpdatable() !== RI && this.setVerticesData(II, this.getVerticesData(II), RI)
      }
      setVerticesBuffer(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = jI.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(II, sI, RI), this
      }
      updateVerticesData(II, RI, sI, WI) {
        return this._geometry ? (WI ? (this.makeGeometryUnique(), this.updateVerticesData(II, RI, sI, !1)) : this._geometry.updateVerticesData(II, RI, sI), this) : this
      }
      updateMeshPositions(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this.getVerticesData(rI.i.PositionKind);
        if (!sI) return this;
        if (II(sI), this.updateVerticesData(rI.i.PositionKind, sI, !1, !1), RI) {
          const II = this.ceI(),
            RI = this.getVerticesData(rI.i.NormalKind);
          if (!RI) return this;
          dI.e.ComputeNormals(sI, II, RI), this.updateVerticesData(rI.i.NormalKind, RI, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const II = this._geometry,
          RI = this._geometry.copy(jI.d.RandomId());
        return II.releaseForMesh(this, !0), RI.applyToMesh(this), this
      }
      setIndexBuffer(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          QI = this._geometry;
        QI || (QI = new jI.d(jI.d.RandomId(), this.rU(), void 0, void 0, this)), QI.setIndexBuffer(II, RI, sI, WI)
      }
      setIndices(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(II, RI, sI, WI);
        else {
          const WI = new dI.e;
          WI.indices = II;
          const QI = this.rU();
          new jI.d(jI.d.RandomId(), QI, WI, sI, this, RI)
        }
        return this
      }
      updateIndices(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(II, RI, sI), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(II, RI, sI) {
        let WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const QI = this.rU().iJ();
        let TI;
        if (this._unIndexed)
          if (this._getRenderingFillMode(sI) === LI.d.WireFrameFillMode) TI = II._getLinesIndexBuffer(this.ceI(), QI);
          else TI = null;
        else switch (this._getRenderingFillMode(sI)) {
          case LI.d.PointFillMode:
            TI = null;
            break;
          case LI.d.WireFrameFillMode:
            TI = II._getLinesIndexBuffer(this.ceI(), QI);
            break;
          default:
          case LI.d.TriangleFillMode:
            TI = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(RI, TI, WI)
      }
      _bindDirect(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(II), sI && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const II = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const RI in II) this._userInstancedBuffersStorage.vertexBuffers[RI] = II[RI]
          }
          this._geometry._bind(II, RI, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(II, RI);
        return this
      }
      _draw(II, RI, sI) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const WI = this.rU().iJ(),
          QI = WI._currentMaterialContext,
          TI = QI && QI.useVertexPulling;
        return this._unIndexed && RI !== LI.d.WireFrameFillMode || RI == LI.d.PointFillMode ? WI.drawArraysType(RI, II.verticesStart, II.verticesCount, this.forcedInstanceCount || sI) : RI == LI.d.WireFrameFillMode ? WI.drawElementsType(RI, 0, II._linesIndexCount, this.forcedInstanceCount || sI) : TI ? WI.drawArraysType(RI, II.indexStart, II.indexCount, this.forcedInstanceCount || sI) : WI.drawElementsType(RI, II.indexStart, II.indexCount, this.forcedInstanceCount || sI), this
      }
      registerBeforeRender(II) {
        return this.onBeforeRenderObservable.add(II), this
      }
      unregisterBeforeRender(II) {
        return this.onBeforeRenderObservable.removeCallback(II), this
      }
      registerAfterRender(II) {
        return this.onAfterRenderObservable.add(II), this
      }
      unregisterAfterRender(II) {
        return this.onAfterRenderObservable.removeCallback(II), this
      }
      _getInstancesRenderList(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (RI) return sI.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[II] = !1, sI.batchCacheReplacementModeInFrozenMode.renderSelf[II] = !0, sI.batchCacheReplacementModeInFrozenMode;
          if (sI.previousBatch) return sI.previousBatch
        }
        const WI = this.rU(),
          QI = WI._isInIntermediateRendering(),
          TI = QI ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          eI = sI.batchCache;
        if (eI.mustReturn = !1, eI.renderSelf[II] = RI || !TI && this.isEnabled() && this.isVisible, eI.visibleInstances[II] = null, sI.visibleInstances && !RI) {
          const RI = sI.visibleInstances,
            TI = WI.getRenderId(),
            gI = QI ? RI.intermediateDefaultRenderId : RI.defaultRenderId;
          eI.visibleInstances[II] = RI[TI], !eI.visibleInstances[II] && gI && (eI.visibleInstances[II] = RI[gI])
        }
        return eI.hardwareInstancedRendering[II] = !RI && this._instanceDataStorage.hardwareInstancedRendering && null !== eI.visibleInstances[II] && void 0 !== eI.visibleInstances[II], sI.previousBatch = eI, eI
      }
      _updateInstancedBuffers(II, RI, sI, WI, QI, TI) {
        const eI = RI.visibleInstances[II._id],
          gI = eI ? eI.length : 0,
          MI = RI.parent,
          OI = this._instanceDataStorage;
        let lI = MI.instancesBuffer,
          AI = MI.instancesPreviousBuffer,
          cI = 0,
          zI = 0;
        const JI = RI.renderSelf[II._id],
          qI = this._scene.floatingOriginOffset,
          XI = !lI || sI !== MI.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !MI.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || OI.isFrozen && !XI) zI = (JI ? 1 : 0) + gI;
        else {
          const RI = this.getWorldMatrix();
          if (JI) {
            this._scene.needsPreviousWorldMatrices && (OI.masterMeshPreviousWorldMatrix ? (OI.masterMeshPreviousWorldMatrix.copyToArray(MI.instancesPreviousData, cI), OI.masterMeshPreviousWorldMatrix.VV(RI)) : (OI.masterMeshPreviousWorldMatrix = RI.clone(), OI.masterMeshPreviousWorldMatrix.copyToArray(MI.instancesPreviousData, cI))), RI.copyToArray(MI.instancesData, cI);
            const II = RI.AeI();
            MI.instancesData[cI + 12] = II[12] - qI.x, MI.instancesData[cI + 13] = II[13] - qI.y, MI.instancesData[cI + 14] = II[14] - qI.z, cI += 16, zI++
          }
          if (eI) {
            if (PI.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && II.tJ()?.needAlphaBlendingForMesh(II.getRenderingMesh())) {
              const II = this._scene.activeCamera.globalPosition;
              for (let RI = 0; RI < eI.length; RI++) {
                const sI = eI[RI];
                sI._distanceToCamera = pI.n.Distance(sI.kN().zOI.centerWorld, II)
              }
              eI.sort(((II, RI) => II._distanceToCamera > RI._distanceToCamera ? -1 : II._distanceToCamera < RI._distanceToCamera ? 1 : 0))
            }
            for (let II = 0; II < eI.length; II++) {
              const RI = eI[II],
                sI = RI.getWorldMatrix();
              sI.copyToArray(MI.instancesData, cI), this._scene.needsPreviousWorldMatrices && (RI._previousWorldMatrix ? (RI._previousWorldMatrix.copyToArray(MI.instancesPreviousData, cI), RI._previousWorldMatrix.VV(sI)) : (RI._previousWorldMatrix = sI.clone(), RI._previousWorldMatrix.copyToArray(MI.instancesPreviousData, cI)));
              const WI = sI.AeI();
              MI.instancesData[cI + 12] = WI[12] - qI.x, MI.instancesData[cI + 13] = WI[13] - qI.y, MI.instancesData[cI + 14] = WI[14] - qI.z, cI += 16, zI++
            }
          }
        }
        if (XI) {
          let II;
          if (lI && lI.dispose(), AI && AI.dispose(), lI = new rI.c(WI, MI.instancesData, !0, 16, !1, !0), MI.instancesBuffer = lI, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.iJ().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) II = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const RI = this._instanceDataStorage.engine.currentRenderPassId;
            II = this._userInstancedBuffersStorage.renderPasses[RI], II || (this._userInstancedBuffersStorage.renderPasses[RI] = II = {})
          }
          II.world0 = lI.createVertexBuffer("world0", 0, 4), II.world1 = lI.createVertexBuffer("world1", 4, 4), II.world2 = lI.createVertexBuffer("world2", 8, 4), II.world3 = lI.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (AI = new rI.c(WI, MI.instancesPreviousData, !0, 16, !1, !0), MI.instancesPreviousBuffer = AI, II.previousWorld0 = AI.createVertexBuffer("previousWorld0", 0, 4), II.previousWorld1 = AI.createVertexBuffer("previousWorld1", 4, 4), II.previousWorld2 = AI.createVertexBuffer("previousWorld2", 8, 4), II.previousWorld3 = AI.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (lI.updateDirectly(MI.instancesData, 0, zI), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || AI.updateDirectly(MI.instancesPreviousData, 0, zI));
        this._processInstancedBuffers(eI, JI), TI && void 0 !== QI && (this.rU()._activeIndices.addCount(II.indexCount * zI, !1), WI._currentDrawContext && (WI._currentDrawContext.useInstancing = !0), this._bind(II, TI, QI), this._draw(II, QI, zI)), !this._scene.needsPreviousWorldMatrices || XI || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || AI.updateDirectly(MI.instancesData, 0, zI)
      }
      _renderWithInstances(II, RI, sI, WI, QI) {
        const TI = sI.visibleInstances[II._id],
          eI = TI ? TI.length : 0,
          gI = sI.parent,
          MI = gI.instancesBufferSize,
          OI = 16 * (eI + 1) * 4;
        for (; gI.instancesBufferSize < OI;) gI.instancesBufferSize *= 2;
        return gI.instancesData && MI == gI.instancesBufferSize || (gI.instancesData = new Float32Array(gI.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !gI.instancesPreviousData || MI != gI.instancesBufferSize) && (gI.instancesPreviousData = new Float32Array(gI.instancesBufferSize / 4)), this._updateInstancedBuffers(II, sI, MI, QI, RI, WI), QI.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(II, RI, sI, WI) {
        const QI = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.rU()._activeIndices.addCount(II.indexCount * QI, !1), WI._currentDrawContext && (WI._currentDrawContext.useInstancing = !0), this._bind(II, sI, RI), this._draw(II, RI, QI), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, QI) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), WI.unbindInstanceAttributes()
      }
      _processInstancedBuffers(II, RI) {}
      _processRendering(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = this.rU(),
          OI = MI.iJ();
        if (WI = this._getRenderingFillMode(WI), TI && RI.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(RI, WI, sI, OI), this;
        if (TI) this._renderWithInstances(RI, WI, QI, sI, OI);
        else {
          OI._currentDrawContext && (OI._currentDrawContext.useInstancing = !1);
          let sI = 0;
          QI.renderSelf[RI._id] && (eI && eI(!1, II.getWorldMatrix(), gI), sI++, this._draw(RI, WI, this._instanceDataStorage.overridenInstanceCount));
          const TI = QI.visibleInstances[RI._id];
          if (TI) {
            const II = TI.length;
            sI += II;
            for (let sI = 0; sI < II; sI++) {
              const II = TI[sI].getWorldMatrix();
              eI && eI(!0, II, gI), this._draw(RI, WI)
            }
          }
          MI._activeIndices.addCount(RI.indexCount * sI, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        II?.instancesBuffer && (RI && II.instancesBuffer.dispose(), II.instancesBuffer = null), II?.instancesPreviousBuffer && (RI && II.instancesPreviousBuffer.dispose(), II.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RI in this._instanceDataStorage.renderPasses) {
          const sI = this._instanceDataStorage.renderPasses[RI];
          this._disposeInstanceDataStorageRenderPass(sI, II)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, II), this._userInstancedBuffersStorage) {
          for (const RI in this._userInstancedBuffersStorage.vertexBuffers) {
            const sI = this._userInstancedBuffersStorage.vertexBuffers[RI];
            sI && (II && sI.dispose(), this._userInstancedBuffersStorage.vertexBuffers[RI] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(II)
      }
      _releaseRenderPassId(II) {
        const RI = this._instanceDataStorage.renderPasses[II];
        if (RI && (this._disposeInstanceDataStorageRenderPass(RI, !0), delete this._instanceDataStorage.renderPasses[II]), this._userInstancedBuffersStorage?.renderPasses) {
          const RI = this._userInstancedBuffersStorage.renderPasses[II];
          if (RI)
            for (const II in RI) RI[II]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[II]
        }
        const sI = this._userInstancedBuffersStorage?.interleavedBuffers;
        sI?.[II] && (sI[II].buffer.dispose(), delete sI[II])
      }
      _freeze() {
        if (this.HZ) {
          for (let II = 0; II < this.HZ.length; II++) this._getInstancesRenderList(II);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const II in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[II].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const TI = this._scene.iJ(),
          eI = TI.currentRenderPassId;
        if (void 0 !== II && (TI.currentRenderPassId = II), WI)(!QI || QI && WI.isInFrustum(this._scene._frustumPlanes)) && this.render(WI, !!RI, sI);
        else
          for (let gI = 0; gI < this.HZ.length; gI++) {
            const II = this.HZ[gI];
            (!QI || QI && II.isInFrustum(this._scene._frustumPlanes)) && this.render(II, !!RI, sI)
          }
        return void 0 !== II && (TI.currentRenderPassId = eI), this
      }
      directRender() {
        if (!this.HZ) return this;
        for (const II of this.HZ) this.render(II, !1);
        return this
      }
      render(II, RI, sI) {
        const WI = this.rU(),
          QI = WI.iJ();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const TI = WI.activeCameras?.length ?? 0,
          eI = TI > 1 && WI.activeCamera === WI.activeCameras[0] || TI <= 1,
          gI = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== QI.currentRenderPassId;
        if (eI && this._checkOcclusionQuery(gI) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const MI = this._getInstancesRenderList(II._id, !!sI);
        if (MI.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let OI = 0,
          lI = null;
        this.ignoreCameraMaxZ && WI.activeCamera && !WI._isInIntermediateRendering() && (OI = WI.activeCamera.maxZ, lI = WI.activeCamera, WI.activeCamera.maxZ = 0, WI.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const AI = II.getRenderingMesh(),
          cI = MI.hardwareInstancedRendering[II._id] || AI.hasThinInstances || !!this._userInstancedBuffersStorage && !II.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          zI = this._instanceDataStorage,
          JI = II.tJ();
        if (!JI) return lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), this;
        if (zI.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === JI) {
          if (JI._storeEffectOnSubMeshes && !II._drawWrapper?._wasPreviouslyReady || !JI._storeEffectOnSubMeshes && !JI._getDrawWrapper()._wasPreviouslyReady) return lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), this
        } else {
          if (JI._storeEffectOnSubMeshes) {
            if (!JI.isReadyForSubMesh(this, II, cI)) return lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), this
          } else if (!JI.isReady(this, cI)) return lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = JI
        }
        if (RI) {
          const II = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === II.alphaModes.length) QI.setAlphaMode(II.alphaMode);
          else
            for (let RI = 0; RI < II.alphaModes.length; RI++) {
              const sI = II.alphaModes[RI];
              QI.setAlphaMode(void 0 !== sI ? sI : 2, !1, RI)
            }
        }
        let qI;
        qI = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? II._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const XI = qI?.effect ?? null;
        for (let HI = 0, pI = WI._beforeRenderingMeshStage; HI < pI.length; HI++) {
          pI[HI].action(this, II, MI, XI)
        }
        if (!qI || !XI) return lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), this;
        const wI = sI || this;
        let EI;
        if (!zI.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const II = wI._getWorldMatrixDeterminant();
          EI = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), II < 0 && (EI = EI === LI.d.ClockWiseSideOrientation ? LI.d.CounterClockWiseSideOrientation : LI.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = EI
        }
        const kI = this._internalMeshDataInfo._effectiveMaterial._preBind(qI, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && QI.setDepthWrite(!0);
        const bI = this._internalMeshDataInfo._effectiveMaterial,
          xI = bI.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), cI || this._bind(II, XI, xI, !1);
        const SI = wI.getWorldMatrix();
        bI._storeEffectOnSubMeshes ? bI.bindForSubMesh(SI, this, II) : bI.bind(SI, this);
        try {
          CI.c._BindAttachmentsForEffect(QI, XI) && (!bI.backFaceCulling && bI.separateCullingPass && (QI.setState(!0, bI.zOffset, !1, !kI, bI.cullBackFaces, bI.stencil, bI.zOffsetUnits), this._processRendering(this, II, XI, xI, MI, cI, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), QI.setState(!0, bI.zOffset, !1, kI, bI.cullBackFaces, bI.stencil, bI.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(II)), this._processRendering(this, II, XI, xI, MI, cI, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          CI.c._RestoreAttachments(QI)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let HI = 0, pI = WI._afterRenderingMeshStage; HI < pI.length; HI++) {
          pI[HI].action(this, II, MI, XI)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), lI && (lI.maxZ = OI, WI.updateTransformMatrix(!0)), 2 !== WI.performancePriority || zI.isFrozen || this._freeze(), this
      }
      _renderRunFollower(II, RI) {
        const sI = this._scene,
          WI = sI._engine;
        if (WI.isWebGPU || II._mesh !== this || 0 !== this.instances.length || this.render !== PI.prototype.render) return !1;
        const QI = II.tJ();
        if (!QI || QI !== sI._cachedMaterial || void 0 === QI._canBindRunFollower) return !1;
        const TI = II._drawWrapper,
          eI = TI?.effect;
        if (!eI || eI !== sI._cachedEffect || this.visibility !== sI._cachedVisibility || TI._forceRebindOnNextCall) return !1;
        const gI = this.hasThinInstances;
        if (!gI && this._userInstancedBuffersStorage) return !1;
        if (!TI._wasPreviouslyReady || TI._wasPreviouslyUsingInstances !== gI) return !1;
        const MI = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || sI._isInIntermediateRendering() || 0 !== sI._beforeRenderingMeshStage.length || 0 !== sI._afterRenderingMeshStage.length || MI._onBeforeRenderObservable?.hasObservers() || MI._onBeforeBindObservable?.hasObservers() || MI._onAfterRenderObservable?.hasObservers()) return !1;
        const OI = this.occlusionType;
        if (void 0 !== OI && OI !== nI.b.OCCLUSION_TYPE_NONE || !QI._canBindRunFollower(sI, WI, this, II, eI)) return !1;
        const lI = this._internalAbstractMeshDataInfo,
          AI = lI._isActiveIntermediate;
        AI ? lI._isActiveIntermediate = !1 : lI._isActive = !1;
        const cI = sI.activeCameras?.length ?? 0;
        (cI > 1 && sI.activeCamera === sI.activeCameras[0] || cI <= 1) && this._checkOcclusionQuery(!1);
        const zI = this._getInstancesRenderList(II._id);
        if (zI.mustReturn) return !0;
        if (!gI && !zI.renderSelf[II._id]) return AI ? lI._isActiveIntermediate = !0 : lI._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (MI._effectiveMaterial = QI, RI)
          if (1 === QI.alphaModes.length) WI.setAlphaMode(QI.alphaMode);
          else
            for (let qI = 0; qI < QI.alphaModes.length; qI++) {
              const II = QI.alphaModes[qI];
              WI.setAlphaMode(void 0 !== II ? II : 2, !1, qI)
            }
        if (QI.backFaceCulling || null !== QI.sideOrientation || QI._twoSidedLighting) {
          const II = this._getWorldMatrixDeterminant();
          let RI = QI._getEffectiveOrientation(this);
          II < 0 && (RI = RI === LI.d.ClockWiseSideOrientation ? LI.d.CounterClockWiseSideOrientation : LI.d.ClockWiseSideOrientation), MI._effectiveSideOrientation = RI
        }
        QI._preBind(TI, MI._effectiveSideOrientation), QI.forceDepthWrite && WI.setDepthWrite(!0);
        const JI = QI.fillMode;
        return gI || this._bind(II, eI, JI, !1), QI._bindRunFollower(this.getWorldMatrix(), this, II, eI), this._processRendering(this, II, eI, JI, zI, gI, this._onBeforeDraw, QI), QI.unbind(), 2 === sI.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(rI.i.MatricesWeightsKind) && (this.isVerticesDataPresent(rI.i.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const II = this.getVerticesData(rI.i.MatricesWeightsKind),
          RI = II.length;
        for (let sI = 0; sI < RI; sI += 4) {
          const RI = II[sI] + II[sI + 1] + II[sI + 2] + II[sI + 3];
          if (0 === RI) II[sI] = 1;
          else {
            const WI = 1 / RI;
            II[sI] *= WI, II[sI + 1] *= WI, II[sI + 2] *= WI, II[sI + 3] *= WI
          }
        }
        this.setVerticesData(rI.i.MatricesWeightsKind, II)
      }
      _normalizeSkinWeightsAndExtra() {
        const II = this.getVerticesData(rI.i.MatricesWeightsExtraKind),
          RI = this.getVerticesData(rI.i.MatricesWeightsKind),
          sI = RI.length;
        for (let WI = 0; WI < sI; WI += 4) {
          let sI = RI[WI] + RI[WI + 1] + RI[WI + 2] + RI[WI + 3];
          if (sI += II[WI] + II[WI + 1] + II[WI + 2] + II[WI + 3], 0 === sI) RI[WI] = 1;
          else {
            const QI = 1 / sI;
            RI[WI] *= QI, RI[WI + 1] *= QI, RI[WI + 2] *= QI, RI[WI + 3] *= QI, II[WI] *= QI, II[WI + 1] *= QI, II[WI + 2] *= QI, II[WI + 3] *= QI
          }
        }
        this.setVerticesData(rI.i.MatricesWeightsKind, RI), this.setVerticesData(rI.i.MatricesWeightsKind, II)
      }
      validateSkinning() {
        const II = this.getVerticesData(rI.i.MatricesWeightsExtraKind),
          RI = this.getVerticesData(rI.i.MatricesWeightsKind);
        if (null === RI || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          cA: "not skinned"
        };
        const sI = RI.length;
        let WI = 0,
          QI = 0,
          TI = 0,
          eI = 0;
        const gI = null === II ? 4 : 8,
          MI = [];
        for (let zI = 0; zI <= gI; zI++) MI[zI] = 0;
        for (let zI = 0; zI < sI; zI += 4) {
          let sI = RI[zI],
            OI = sI,
            lI = 0 === OI ? 0 : 1;
          for (let QI = 1; QI < gI; QI++) {
            const TI = QI < 4 ? RI[zI + QI] : II[zI + QI - 4];
            TI > sI && WI++, 0 !== TI && lI++, OI += TI, sI = TI
          }
          if (MI[lI]++, lI > TI && (TI = lI), 0 === OI) QI++;
          else {
            const sI = 1 / OI;
            let WI = 0;
            for (let QI = 0; QI < gI; QI++) WI += QI < 4 ? Math.abs(RI[zI + QI] - RI[zI + QI] * sI) : Math.abs(II[zI + QI - 4] - II[zI + QI - 4] * sI);
            WI > .001 && eI++
          }
        }
        const OI = this.skeleton.bones.length,
          lI = this.getVerticesData(rI.i.MatricesIndicesKind),
          AI = this.getVerticesData(rI.i.MatricesIndicesExtraKind);
        let cI = 0;
        for (let zI = 0; zI < sI; zI += 4)
          for (let II = 0; II < gI; II++) {
            const RI = II < 4 ? lI[zI + II] : AI[zI + II - 4];
            (RI >= OI || RI < 0) && cI++
          }
        return {
          skinned: !0,
          valid: 0 === QI && 0 === eI && 0 === cI,
          cA: "Number of Weights = " + sI / 4 + "\nMaximum influences = " + TI + "\nMissing Weights = " + QI + "\nNot Sorted = " + WI + "\nNot Normalized = " + eI + "\nWeightCounts = [" + MI + "]\nNumber of bones = " + OI + "\nBad Bone Indices = " + cI
        }
      }
      _checkDelayState() {
        const II = this.rU();
        return this._geometry ? this._geometry.load(II) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(II)), this
      }
      _queueLoad(II) {
        II.addPendingData(this);
        const RI = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const sI = await II._loadDelayedFileAsync(this.delayLoadingFile, RI, !0);
            sI instanceof ArrayBuffer ? this._delayLoadingFunction(sI, this) : this._delayLoadingFunction(JSON.parse(sI), this);
            for (const II of this.instances) II.refreshBoundingInfo(), II._syncSubMeshes();
            this.delayLoadState = 1, II.removePendingData(this)
          } catch (sI) {
            II.removePendingData(this), II.rC || VI.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${sI}`)
          }
        })(), this
      }
      isInFrustum(II) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(II) && (this._checkDelayState(), !0))
      }
      setMaterialById(II) {
        const RI = this.rU().materials;
        let sI;
        for (sI = RI.length - 1; sI > -1; sI--)
          if (RI[sI].id === II) return this.material = RI[sI], this;
        const WI = this.rU().multiMaterials;
        for (sI = WI.length - 1; sI > -1; sI--)
          if (WI[sI].id === II) return this.material = WI[sI], this;
        return this
      }
      getAnimatables() {
        const II = [];
        return this.material && II.push(this.material), this.skeleton && II.push(this.skeleton), II
      }
      bakeTransformIntoVertices(II) {
        if (!this.isVerticesDataPresent(rI.i.PositionKind)) return this;
        const RI = this.HZ.splice(0);
        this._resetPointsArrayCache();
        let sI = this.getVerticesData(rI.i.PositionKind);
        const WI = pI.n.Zero();
        let QI;
        for (QI = 0; QI < sI.length; QI += 3) pI.n.TransformCoordinatesFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).toArray(sI, QI);
        if (this.setVerticesData(rI.i.PositionKind, sI, this.getVertexBuffer(rI.i.PositionKind).isUpdatable()), this.isVerticesDataPresent(rI.i.NormalKind)) {
          for (sI = this.getVerticesData(rI.i.NormalKind), QI = 0; QI < sI.length; QI += 3) pI.n.TransformNormalFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).normalize().toArray(sI, QI);
          this.setVerticesData(rI.i.NormalKind, sI, this.getVertexBuffer(rI.i.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(rI.i.TangentKind)) {
          for (sI = this.getVerticesData(rI.i.TangentKind), QI = 0; QI < sI.length; QI += 4) pI.n.TransformNormalFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).normalize().toArray(sI, QI);
          this.setVerticesData(rI.i.TangentKind, sI, this.getVertexBuffer(rI.i.TangentKind).isUpdatable())
        }
        return II.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.HZ = RI, this
      }
      bakeCurrentTransformIntoVertices() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(II), this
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (RI && void 0 === RI._addToSceneRootNodes) {
          const sI = RI;
          return oI.source = this, oI.doNotCloneChildren = sI.doNotCloneChildren, oI.clonePhysicsImpostor = sI.clonePhysicsImpostor, oI.cloneThinInstances = sI.cloneThinInstances, new PI(II, this.rU(), oI)
        }
        return new PI(II, this.rU(), RI, this, sI, WI)
      }
      dispose(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const sI = this._internalMeshDataInfo;
        if (sI._onBeforeDrawObservable && sI._onBeforeDrawObservable.clear(), sI._onBeforeBindObservable && sI._onBeforeBindObservable.clear(), sI._onBeforeRenderObservable && sI._onBeforeRenderObservable.clear(), sI._onAfterRenderObservable && sI._onAfterRenderObservable.clear(), sI._onBetweenPassObservable && sI._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (sI.meshMap)
            for (const II in sI.meshMap) {
              const RI = sI.meshMap[II];
              RI && (RI._internalMeshDataInfo._source = null, sI.meshMap[II] = void 0)
            }
          sI._source && sI._source._internalMeshDataInfo.meshMap && (sI._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const II = this.rU().meshes;
          for (const RI of II) {
            const II = RI;
            II._internalMeshDataInfo && II._internalMeshDataInfo._source && II._internalMeshDataInfo._source === this && (II._internalMeshDataInfo._source = null)
          }
        }
        sI._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(II, RI)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(II, RI, sI, WI, QI, TI) {
        let eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          gI = arguments.length > 7 ? arguments[7] : void 0;
        const MI = this.rU();
        return (0, kI.l)(II, (II => {
          const gI = II.width,
            MI = II.height,
            OI = this.iJ().createCanvas(gI, MI).getContext("2d");
          OI.drawImage(II, 0, 0);
          const lI = OI.getImageData(0, 0, gI, MI).data;
          this.applyDisplacementMapFromBuffer(lI, gI, MI, RI, sI, QI, TI, eI), WI && WI(this)
        }), gI || (() => {}), MI.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(II, RI, sI, WI, QI, TI, eI) {
        let gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(rI.i.PositionKind) || !this.isVerticesDataPresent(rI.i.NormalKind) || !this.isVerticesDataPresent(rI.i.UVKind)) return VI.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const MI = this.getVerticesData(rI.i.PositionKind, !0, !0),
          OI = this.getVerticesData(rI.i.NormalKind),
          lI = this.getVerticesData(rI.i.UVKind);
        let AI = pI.n.Zero();
        const cI = pI.n.Zero(),
          zI = pI.j.Zero();
        TI = TI || pI.j.Zero(), eI = eI || new pI.j(1, 1);
        for (let JI = 0; JI < MI.length; JI += 3) {
          pI.n.FromArrayToRef(MI, JI, AI), pI.n.FromArrayToRef(OI, JI, cI), pI.j.FromArrayToRef(lI, JI / 3 * 2, zI);
          const gI = 4 * ((Math.abs(zI.x * eI.x + TI.x % 1) * (RI - 1) % RI | 0) + (Math.abs(zI.y * eI.y + TI.y % 1) * (sI - 1) % sI | 0) * RI),
            qI = .3 * (II[gI] / 255) + .59 * (II[gI + 1] / 255) + .11 * (II[gI + 2] / 255);
          cI.normalize(), cI.scaleInPlace(WI + (QI - WI) * qI), AI = AI.add(cI), AI.toArray(MI, JI)
        }
        return dI.e.ComputeNormals(MI, this.ceI(), OI), gI ? (this.setVerticesData(rI.i.PositionKind, MI), this.setVerticesData(rI.i.NormalKind, OI), this.setVerticesData(rI.i.UVKind, lI)) : (this.updateVerticesData(rI.i.PositionKind, MI), this.updateVerticesData(rI.i.NormalKind, OI)), this
      }
      _getFlattenedNormals(II, RI) {
        const sI = new Float32Array(3 * II.length);
        let WI = 0;
        const QI = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let TI = 0; TI < II.length; TI += 3) {
          const eI = pI.n.FromArray(RI, 3 * II[TI]),
            gI = pI.n.FromArray(RI, 3 * II[TI + 1]),
            MI = pI.n.FromArray(RI, 3 * II[TI + 2]),
            OI = eI.subtract(gI),
            lI = MI.subtract(gI),
            AI = pI.n.Normalize(pI.n.Cross(OI, lI));
          QI && AI.scaleInPlace(-1);
          for (let II = 0; II < 3; II++) sI[WI++] = AI.x, sI[WI++] = AI.y, sI[WI++] = AI.z
        }
        return sI
      }
      _convertToUnIndexedMesh() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = this.getVerticesDataKinds().filter((II => !this.getVertexBuffer(II)?.getIsInstanced())),
          sI = this.ceI(!1, !0),
          WI = {},
          QI = (II, RI) => {
            const WI = new Float32Array(sI.length * RI);
            let QI = 0;
            for (let TI = 0; TI < sI.length; TI++)
              for (let eI = 0; eI < RI; eI++) WI[QI++] = II[sI[TI] * RI + eI];
            return WI
          },
          TI = this.kN(),
          eI = this.geometry ? this.HZ.slice(0) : [];
        for (const gI of RI) WI[gI] = this.getVerticesData(gI);
        for (const gI of RI) {
          const RI = this.getVertexBuffer(gI),
            TI = RI.getSize();
          if (II && gI === rI.i.NormalKind) {
            const II = this._getFlattenedNormals(sI, WI[rI.i.PositionKind]);
            this.setVerticesData(rI.i.NormalKind, II, RI.isUpdatable(), TI)
          } else this.setVerticesData(gI, QI(WI[gI], TI), RI.isUpdatable(), TI)
        }
        if (this.morphTargetManager) {
          for (let RI = 0; RI < this.morphTargetManager.numTargets; RI++) {
            const WI = this.morphTargetManager.getTarget(RI),
              TI = WI.getPositions();
            WI.DOI(QI(TI, 3));
            const eI = WI.getNormals();
            eI && WI.setNormals(II ? this._getFlattenedNormals(sI, TI) : QI(eI, 3));
            const gI = WI.getTangents();
            gI && WI.setTangents(QI(gI, 3));
            const MI = WI.getUVs();
            MI && WI.setUVs(QI(MI, 2));
            const OI = WI.getColors();
            OI && WI.setColors(QI(OI, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let gI = 0; gI < sI.length; gI++) sI[gI] = gI;
        this.setIndices(sI), this._unIndexed = !0, this.releaseSubMeshes();
        for (const gI of eI) {
          const II = gI.kN();
          ZI.b.AddToMesh(gI.materialIndex, gI.indexStart, gI.indexCount, gI.indexStart, gI.indexCount, this).setBoundingInfo(II)
        }
        return this.setBoundingInfo(TI), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = dI.e.ExtractFromMesh(this);
        let sI;
        if (II && this.isVerticesDataPresent(rI.i.NormalKind) && RI.normals) {
          for (sI = 0; sI < RI.normals.length; sI++) RI.normals[sI] *= -1;
          this.setVerticesData(rI.i.NormalKind, RI.normals, this.isVertexBufferUpdatable(rI.i.NormalKind))
        }
        if (RI.indices) {
          let II;
          for (sI = 0; sI < RI.indices.length; sI += 3) II = RI.indices[sI + 1], RI.indices[sI + 1] = RI.indices[sI + 2], RI.indices[sI + 2] = II;
          this.setIndices(RI.indices, null, this.isVertexBufferUpdatable(rI.i.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const RI = dI.e.ExtractFromMesh(this),
          sI = RI.indices && !Array.isArray(RI.indices) && Array.from ? Array.from(RI.indices) : RI.indices,
          WI = RI.positions && !Array.isArray(RI.positions) && Array.from ? Array.from(RI.positions) : RI.positions,
          QI = RI.uvs && !Array.isArray(RI.uvs) && Array.from ? Array.from(RI.uvs) : RI.uvs,
          TI = RI.normals && !Array.isArray(RI.normals) && Array.from ? Array.from(RI.normals) : RI.normals;
        if (sI && WI) {
          RI.indices = sI, RI.positions = WI, QI && (RI.uvs = QI), TI && (RI.normals = TI);
          const eI = II + 1,
            gI = [];
          for (let II = 0; II < eI + 1; II++) gI[II] = [];
          let MI, OI;
          const lI = new pI.n(0, 0, 0),
            AI = new pI.n(0, 0, 0),
            cI = new pI.j(0, 0),
            zI = [],
            JI = [],
            qI = [];
          let XI, wI, EI, kI = WI.length;
          QI && (wI = QI.length), TI && (EI = TI.length);
          for (let II = 0; II < sI.length; II += 3) {
            JI[0] = sI[II], JI[1] = sI[II + 1], JI[2] = sI[II + 2];
            for (let II = 0; II < 3; II++)
              if (MI = JI[II], OI = JI[(II + 1) % 3], void 0 === qI[MI] && void 0 === qI[OI] ? (qI[MI] = [], qI[OI] = []) : (void 0 === qI[MI] && (qI[MI] = []), void 0 === qI[OI] && (qI[OI] = [])), void 0 === qI[MI][OI] && void 0 === qI[OI][MI]) {
                qI[MI][OI] = [], lI.x = (WI[3 * OI] - WI[3 * MI]) / eI, lI.y = (WI[3 * OI + 1] - WI[3 * MI + 1]) / eI, lI.z = (WI[3 * OI + 2] - WI[3 * MI + 2]) / eI, TI && (AI.x = (TI[3 * OI] - TI[3 * MI]) / eI, AI.y = (TI[3 * OI + 1] - TI[3 * MI + 1]) / eI, AI.z = (TI[3 * OI + 2] - TI[3 * MI + 2]) / eI), QI && (cI.x = (QI[2 * OI] - QI[2 * MI]) / eI, cI.y = (QI[2 * OI + 1] - QI[2 * MI + 1]) / eI), qI[MI][OI].push(MI);
                for (let II = 1; II < eI; II++) qI[MI][OI].push(WI.length / 3), WI[kI++] = WI[3 * MI] + II * lI.x, WI[kI++] = WI[3 * MI + 1] + II * lI.y, WI[kI++] = WI[3 * MI + 2] + II * lI.z, TI && (TI[EI++] = TI[3 * MI] + II * AI.x, TI[EI++] = TI[3 * MI + 1] + II * AI.y, TI[EI++] = TI[3 * MI + 2] + II * AI.z), QI && (QI[wI++] = QI[2 * MI] + II * cI.x, QI[wI++] = QI[2 * MI + 1] + II * cI.y);
                qI[MI][OI].push(OI), qI[OI][MI] = [], XI = qI[MI][OI].length;
                for (let II = 0; II < XI; II++) qI[OI][MI][II] = qI[MI][OI][XI - 1 - II]
              } gI[0][0] = sI[II], gI[1][0] = qI[sI[II]][sI[II + 1]][1], gI[1][1] = qI[sI[II]][sI[II + 2]][1];
            for (let RI = 2; RI < eI; RI++) {
              gI[RI][0] = qI[sI[II]][sI[II + 1]][RI], gI[RI][RI] = qI[sI[II]][sI[II + 2]][RI], lI.x = (WI[3 * gI[RI][RI]] - WI[3 * gI[RI][0]]) / RI, lI.y = (WI[3 * gI[RI][RI] + 1] - WI[3 * gI[RI][0] + 1]) / RI, lI.z = (WI[3 * gI[RI][RI] + 2] - WI[3 * gI[RI][0] + 2]) / RI, TI && (AI.x = (TI[3 * gI[RI][RI]] - TI[3 * gI[RI][0]]) / RI, AI.y = (TI[3 * gI[RI][RI] + 1] - TI[3 * gI[RI][0] + 1]) / RI, AI.z = (TI[3 * gI[RI][RI] + 2] - TI[3 * gI[RI][0] + 2]) / RI), QI && (cI.x = (QI[2 * gI[RI][RI]] - QI[2 * gI[RI][0]]) / RI, cI.y = (QI[2 * gI[RI][RI] + 1] - QI[2 * gI[RI][0] + 1]) / RI);
              for (let II = 1; II < RI; II++) gI[RI][II] = WI.length / 3, WI[kI++] = WI[3 * gI[RI][0]] + II * lI.x, WI[kI++] = WI[3 * gI[RI][0] + 1] + II * lI.y, WI[kI++] = WI[3 * gI[RI][0] + 2] + II * lI.z, TI && (TI[EI++] = TI[3 * gI[RI][0]] + II * AI.x, TI[EI++] = TI[3 * gI[RI][0] + 1] + II * AI.y, TI[EI++] = TI[3 * gI[RI][0] + 2] + II * AI.z), QI && (QI[wI++] = QI[2 * gI[RI][0]] + II * cI.x, QI[wI++] = QI[2 * gI[RI][0] + 1] + II * cI.y)
            }
            gI[eI] = qI[sI[II + 1]][sI[II + 2]], zI.push(gI[0][0], gI[1][0], gI[1][1]);
            for (let II = 1; II < eI; II++) {
              let RI;
              for (RI = 0; RI < II; RI++) zI.push(gI[II][RI], gI[II + 1][RI], gI[II + 1][RI + 1]), zI.push(gI[II][RI], gI[II + 1][RI + 1], gI[II][RI + 1]);
              zI.push(gI[II][RI], gI[II + 1][RI], gI[II + 1][RI + 1])
            }
          }
          RI.indices = zI, RI.applyToMesh(this, this.isVertexBufferUpdatable(rI.i.PositionKind))
        } else VI.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const II = dI.e.ExtractFromMesh(this),
          RI = II.uvs,
          sI = II.indices,
          WI = II.positions,
          QI = II.colors,
          TI = II.matricesIndices,
          eI = II.matricesWeights,
          gI = II.matricesIndicesExtra,
          MI = II.matricesWeightsExtra;
        if (void 0 === sI || void 0 === WI || null === sI || null === WI) VI.c.Warn("VertexData contains empty entries");
        else {
          const OI = [],
            lI = [],
            AI = [],
            cI = [],
            zI = [],
            JI = [],
            qI = [],
            XI = [];
          let wI, EI = 0;
          const kI = {};
          let bI, xI;
          for (let II = 0; II < sI.length; II += 3) {
            xI = [sI[II], sI[II + 1], sI[II + 2]], wI = [];
            for (let II = 0; II < 3; II++) {
              wI[II] = "";
              for (let RI = 0; RI < 3; RI++) Math.abs(WI[3 * xI[II] + RI]) < 1e-8 && (WI[3 * xI[II] + RI] = 0), wI[II] += WI[3 * xI[II] + RI] + "|"
            }
            if (wI[0] != wI[1] && wI[0] != wI[2] && wI[1] != wI[2])
              for (let II = 0; II < 3; II++) {
                if (bI = kI[wI[II]], void 0 === bI) {
                  kI[wI[II]] = EI, bI = EI++;
                  for (let RI = 0; RI < 3; RI++) OI.push(WI[3 * xI[II] + RI]);
                  if (null !== QI && void 0 !== QI)
                    for (let RI = 0; RI < 4; RI++) cI.push(QI[4 * xI[II] + RI]);
                  if (null !== RI && void 0 !== RI)
                    for (let sI = 0; sI < 2; sI++) AI.push(RI[2 * xI[II] + sI]);
                  if (null !== TI && void 0 !== TI)
                    for (let RI = 0; RI < 4; RI++) zI.push(TI[4 * xI[II] + RI]);
                  if (null !== eI && void 0 !== eI)
                    for (let RI = 0; RI < 4; RI++) JI.push(eI[4 * xI[II] + RI]);
                  if (null !== gI && void 0 !== gI)
                    for (let RI = 0; RI < 4; RI++) qI.push(gI[4 * xI[II] + RI]);
                  if (null !== MI && void 0 !== MI)
                    for (let RI = 0; RI < 4; RI++) XI.push(MI[4 * xI[II] + RI])
                }
                lI.push(bI)
              }
          }
          const SI = [];
          dI.e.ComputeNormals(OI, lI, SI), II.positions = OI, II.indices = lI, II.normals = SI, null !== RI && void 0 !== RI && (II.uvs = AI), null !== QI && void 0 !== QI && (II.colors = cI), null !== TI && void 0 !== TI && (II.matricesIndices = zI), null !== eI && void 0 !== eI && (II.matricesWeights = JI), null !== gI && void 0 !== gI && (II.matricesIndicesExtra = qI), null !== eI && void 0 !== eI && (II.matricesWeightsExtra = XI), II.applyToMesh(this, this.isVertexBufferUpdatable(rI.i.PositionKind))
        }
      }
      static _instancedMeshFactory(II, RI) {
        throw (0, BI.l)("InstancedMesh")
      }
      static _PhysicsImpostorParser(II, RI, sI) {
        throw (0, BI.l)("PhysicsImpostor")
      }
      createInstance(II) {
        const RI = PI._instancedMeshFactory(II, this);
        return RI.parent = this.parent, RI
      }
      synchronizeInstances() {
        for (let II = 0; II < this.instances.length; II++) {
          this.instances[II]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(II) {
        const RI = this.ceI(),
          sI = this.getVerticesData(rI.i.PositionKind);
        if (!sI || !RI) return this;
        const WI = [];
        for (let TI = 0; TI < sI.length; TI += 3) WI.push(pI.n.FromArray(sI, TI));
        const QI = [];
        return EI.c.SyncAsyncForLoop(WI.length, 40, (II => {
          const RI = WI.length - 1 - II,
            sI = WI[RI];
          for (let TI = 0; TI < RI; ++TI) {
            const II = WI[TI];
            if (sI.equals(II)) {
              QI[RI] = TI;
              break
            }
          }
        }), (() => {
          for (let II = 0; II < RI.length; ++II) RI[II] = QI[RI[II]] || RI[II];
          const sI = this.HZ.slice(0);
          this.setIndices(RI), this.HZ = sI, II && II(this)
        })), this
      }
      serialize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        II.name = this.name, II.id = this.id, II.uniqueId = this.uniqueId, II.type = this.getClassName(), xI.b && xI.b.HasTags(this) && (II.tags = xI.b.GetTags(this)), II.position = this.position.AeI(), this.rotationQuaternion ? II.rotationQuaternion = this.rotationQuaternion.AeI() : this.rotation && (II.rotation = this.rotation.AeI()), II.KA = this.KA.AeI(), this._postMultiplyPivotMatrix ? II.pivotMatrix = this.getPivotMatrix().AeI() : II.localMatrix = this.getPivotMatrix().AeI(), II.isEnabled = this.isEnabled(!1), II.isVisible = this.isVisible, II.infiniteDistance = this.infiniteDistance, II.pickable = this.uq, II.receiveShadows = this.receiveShadows, II.billboardMode = this.billboardMode, II.visibility = this.visibility, II.mJ = this.mJ, II.checkCollisions = this.checkCollisions, II.ellipsoid = this.ellipsoid.AeI(), II.ellipsoidOffset = this.ellipsoidOffset.AeI(), II.BJ = this.BJ, II.isBlocker = this.isBlocker, II.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (II.WG = !0), this.parent && this.parent._serializeAsParent(II), II.isUnIndexed = this.isUnIndexed;
        const RI = this._geometry;
        if (RI && this.HZ) {
          II.geometryUniqueId = RI.uniqueId, II.geometryId = RI.id, II.HZ = [];
          for (let RI = 0; RI < this.HZ.length; RI++) {
            const sI = this.HZ[RI];
            II.HZ.push({
              materialIndex: sI.materialIndex,
              verticesStart: sI.verticesStart,
              verticesCount: sI.verticesCount,
              indexStart: sI.indexStart,
              indexCount: sI.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (II.materialUniqueId = this.material.uniqueId, II.materialId = this.material.id) : (this.material = null, II.materialUniqueId = this._scene.defaultMaterial.uniqueId, II.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (II.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (II.skeletonId = this.skeleton.id, II.skeletonUniqueId = this.skeleton.uniqueId, II.numBoneInfluencers = this.numBoneInfluencers), this.rU()._getComponent(tI.e.NAME_PHYSICSENGINE)) {
          const RI = this.getPhysicsImpostor?.();
          RI && (II.physicsMass = RI.getParam("yl"), II.physicsFriction = RI.getParam("friction"), II.physicsRestitution = RI.getParam("yl"), II.physicsImpostor = RI.type)
        }
        this.metadata && (II.metadata = this.metadata), 0 !== this.meshBlendingTag && (II.meshBlendingTag = this.meshBlendingTag), II.instances = [];
        for (let sI = 0; sI < this.instances.length; sI++) {
          const RI = this.instances[sI];
          if (RI.doNotSerialize) continue;
          const WI = {
            name: RI.name,
            id: RI.id,
            isEnabled: RI.isEnabled(!1),
            isVisible: RI.isVisible,
            uq: RI.uq,
            checkCollisions: RI.checkCollisions,
            position: RI.position.AeI(),
            KA: RI.KA.AeI()
          };
          if (RI.parent && RI.parent._serializeAsParent(WI), RI.rotationQuaternion ? WI.rotationQuaternion = RI.rotationQuaternion.AeI() : RI.rotation && (WI.rotation = RI.rotation.AeI()), this.rU()._getComponent(tI.e.NAME_PHYSICSENGINE)) {
            const II = RI.getPhysicsImpostor?.();
            II && (WI.physicsMass = II.getParam("yl"), WI.physicsFriction = II.getParam("friction"), WI.physicsRestitution = II.getParam("yl"), WI.physicsImpostor = II.type)
          }
          RI.metadata && (WI.metadata = RI.metadata), RI.actionManager && (WI.actions = RI.actionManager.serialize(RI.name)), II.instances.push(WI), mI.c.AppendSerializedAnimations(RI, WI), WI.AX = RI.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (II.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.xQI
          }, this._userThinInstanceBuffersStorage)) {
          const RI = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const II in this._userThinInstanceBuffersStorage.data) RI.data[II] = Array.from(this._userThinInstanceBuffersStorage.data[II]), RI.sizes[II] = this._userThinInstanceBuffersStorage.sizes[II], RI.strides[II] = this._userThinInstanceBuffersStorage.strides[II];
          II.thinInstances.userThinInstance = RI
        }
        return mI.c.AppendSerializedAnimations(this, II), II.AX = this.serializeAnimationRanges(), II.layerMask = this.layerMask, II.alphaIndex = this.alphaIndex, II.hasVertexAlpha = this.hasVertexAlpha, II.overlayAlpha = this.overlayAlpha, II.overlayColor = this.overlayColor.AeI(), II.renderOverlay = this.renderOverlay, II.applyFog = this.applyFog, this.actionManager && (II.actions = this.actionManager.serialize(this.name)), II
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const II = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (II && II.vertexCount) {
          if (II.vertexCount !== this.getTotalVertices()) return VI.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (II.isUsingTextureForTargets) return;
          for (let RI = 0; RI < II.numInfluencers; RI++) {
            const sI = II.getActiveTarget(RI),
              WI = sI.getPositions();
            if (!WI) return void VI.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(rI.i.PositionKind + RI, WI, !1, 3);
            const QI = sI.getNormals();
            QI && this.geometry.setVerticesData(rI.i.NormalKind + RI, QI, !1, 3);
            const TI = sI.getTangents();
            TI && this.geometry.setVerticesData(rI.i.TangentKind + RI, TI, !1, 3);
            const eI = sI.getUVs();
            eI && this.geometry.setVerticesData(rI.i.UVKind + "_" + RI, eI, !1, 2);
            const gI = sI.getUV2s();
            gI && this.geometry.setVerticesData(rI.i.UV2Kind + "_" + RI, gI, !1, 2);
            const MI = sI.getColors();
            MI && this.geometry.setVerticesData(rI.i.ColorKind + RI, MI, !1, 4)
          }
        } else {
          let II = 0;
          for (; this.geometry.isVerticesDataPresent(rI.i.PositionKind + II);) this.geometry.removeVerticesData(rI.i.PositionKind + II), this.geometry.isVerticesDataPresent(rI.i.NormalKind + II) && this.geometry.removeVerticesData(rI.i.NormalKind + II), this.geometry.isVerticesDataPresent(rI.i.TangentKind + II) && this.geometry.removeVerticesData(rI.i.TangentKind + II), this.geometry.isVerticesDataPresent(rI.i.UVKind + "_" + II) && this.geometry.removeVerticesData(rI.i.UVKind + "_" + II), this.geometry.isVerticesDataPresent(rI.i.UV2Kind + "_" + II) && this.geometry.removeVerticesData(rI.i.UV2Kind + "_" + II), this.geometry.isVerticesDataPresent(rI.i.ColorKind + II) && this.geometry.removeVerticesData(rI.i.ColorKind + II), II++
        }
      }
      static Parse(II, RI, sI) {
        let WI, QI = !1;
        if (II.type && "LinesMesh" === II.type ? WI = PI._LinesMeshParser(II, RI) : II.type && "GroundMesh" === II.type ? WI = PI._GroundMeshParser(II, RI) : II.type && "GoldbergMesh" === II.type ? WI = PI._GoldbergMeshParser(II, RI) : II.type && "GreasedLineMesh" === II.type ? WI = PI._GreasedLineMeshParser(II, RI) : II.type && "TrailMesh" === II.type ? WI = PI._TrailMeshParser(II, RI) : II.type && "GaussianSplattingMesh" === II.type ? (WI = II._isCompound ? PI._GaussianSplattingCompoundMeshParser(II, RI) : PI._GaussianSplattingMeshParser(II, RI), QI = !0) : II.type && "GaussianSplattingPartProxyMesh" === II.type ? (WI = PI._GaussianSplattingPartProxyMeshParser(II, RI), QI = !0) : WI = new PI(II.name, RI), WI.id = II.id, WI._waitingParsedUniqueId = II.uniqueId, xI.b && xI.b.AddTagsTo(WI, II.tags), WI.position = pI.n.FromArray(II.position), void 0 !== II.metadata && (WI.metadata = II.metadata), void 0 !== II.meshBlendingTag && (WI.meshBlendingTag = II.meshBlendingTag), II.rotationQuaternion ? WI.rotationQuaternion = pI.d.FromArray(II.rotationQuaternion) : II.rotation && (WI.rotation = pI.n.FromArray(II.rotation)), WI.KA = pI.n.FromArray(II.KA), II.localMatrix ? WI.setPreTransformMatrix(pI.c.FromArray(II.localMatrix)) : II.pivotMatrix && WI.setPivotMatrix(pI.c.FromArray(II.pivotMatrix)), WI.lH(II.isEnabled), WI.isVisible = II.isVisible, WI.infiniteDistance = II.infiniteDistance, WI.mJ = !!II.mJ, WI.showBoundingBox = II.showBoundingBox, WI.showSubMeshesBoundingBox = II.showSubMeshesBoundingBox, void 0 !== II.applyFog && (WI.applyFog = II.applyFog), void 0 !== II.pickable && (WI.uq = II.pickable), void 0 !== II.alphaIndex && (WI.alphaIndex = II.alphaIndex), WI.receiveShadows = II.receiveShadows, void 0 !== II.billboardMode && (WI.billboardMode = II.billboardMode), void 0 !== II.visibility && (WI.visibility = II.visibility), WI.checkCollisions = II.checkCollisions, WI.BJ = !!II.BJ, II.ellipsoid && (WI.ellipsoid = pI.n.FromArray(II.ellipsoid)), II.ellipsoidOffset && (WI.ellipsoidOffset = pI.n.FromArray(II.ellipsoidOffset)), null != II.overrideMaterialSideOrientation && (WI.sideOrientation = II.overrideMaterialSideOrientation), void 0 !== II.sideOrientation && (WI.sideOrientation = II.sideOrientation), void 0 !== II.isBlocker && (WI.isBlocker = II.isBlocker), WI._shouldGenerateFlatShading = II.useFlatShading, II.WG && (WI._waitingData.WG = II.WG), void 0 !== II.parentId && (WI._waitingParentId = II.parentId), void 0 !== II.parentInstanceIndex && (WI._waitingParentInstanceIndex = II.parentInstanceIndex), void 0 !== II.actions && (WI._waitingData.actions = II.actions), void 0 !== II.overlayAlpha && (WI.overlayAlpha = II.overlayAlpha), void 0 !== II.overlayColor && (WI.overlayColor = vI.e.FromArray(II.overlayColor)), void 0 !== II.renderOverlay && (WI.renderOverlay = II.renderOverlay), WI.isUnIndexed = !!II.isUnIndexed, WI.hasVertexAlpha = II.hasVertexAlpha, II.delayLoadingFile ? (WI.delayLoadState = 4, WI.delayLoadingFile = sI + II.delayLoadingFile, WI.buildBoundingInfo(pI.n.FromArray(II.boundingBoxMinimum), pI.n.FromArray(II.boundingBoxMaximum)), II._binaryInfo && (WI._binaryInfo = II._binaryInfo), WI._delayInfo = [], II.hasUVs && WI._delayInfo.push(rI.i.UVKind), II.hasUVs2 && WI._delayInfo.push(rI.i.UV2Kind), II.hasUVs3 && WI._delayInfo.push(rI.i.UV3Kind), II.hasUVs4 && WI._delayInfo.push(rI.i.UV4Kind), II.hasUVs5 && WI._delayInfo.push(rI.i.UV5Kind), II.hasUVs6 && WI._delayInfo.push(rI.i.UV6Kind), II.hasColors && WI._delayInfo.push(rI.i.ColorKind), II.hasMatricesIndices && WI._delayInfo.push(rI.i.MatricesIndicesKind), II.hasMatricesWeights && WI._delayInfo.push(rI.i.MatricesWeightsKind), WI._delayLoadingFunction = jI.d._ImportGeometry, iI.b.ForceFullSceneLoadingForIncremental && WI._checkDelayState()) : QI || jI.d._ImportGeometry(II, WI), II.materialUniqueId ? WI._waitingMaterialId = II.materialUniqueId : II.materialId && (WI._waitingMaterialId = II.materialId), II.morphTargetManagerId > -1 && (WI._waitingMorphTargetManagerId = II.morphTargetManagerId), void 0 !== II.skeletonId && null !== II.skeletonId && (WI.skeleton = RI.getLastSkeletonById(II.skeletonId), WI._waitingSkeletonId = II.skeletonId, II.numBoneInfluencers && (WI.numBoneInfluencers = II.numBoneInfluencers)), void 0 !== II.skeletonUniqueId && null !== II.skeletonUniqueId && (WI._waitingSkeletonUniqueId = II.skeletonUniqueId), II.animations) {
          for (let RI = 0; RI < II.animations.length; RI++) {
            const sI = II.animations[RI],
              QI = (0, DI.c)("BABYLON.Animation");
            QI && WI.animations.push(QI.Parse(sI))
          }
          KI.d.ParseAnimationRanges(WI, II, RI)
        }
        if (II.autoAnimate && RI.beginAnimation(WI, II.autoAnimateFrom, II.autoAnimateTo, II.autoAnimateLoop, II.autoAnimateSpeed || 1), II.layerMask && !isNaN(II.layerMask) ? WI.layerMask = Math.abs(parseInt(II.layerMask)) : WI.layerMask = 268435455, II.physicsImpostor && (WI.physicsImpostor = PI._PhysicsImpostorParser(RI, WI, II)), II.lodMeshIds && (WI._waitingData.lods = {
            ids: II.lodMeshIds,
            distances: II.lodDistances ? II.lodDistances : null,
            coverages: II.lodCoverages ? II.lodCoverages : null
          }), II.instances)
          for (let TI = 0; TI < II.instances.length; TI++) {
            const sI = II.instances[TI],
              QI = WI.createInstance(sI.name);
            if (sI.id && (QI.id = sI.id), xI.b && (sI.tags ? xI.b.AddTagsTo(QI, sI.tags) : xI.b.AddTagsTo(QI, II.tags)), QI.position = pI.n.FromArray(sI.position), void 0 !== sI.metadata && (QI.metadata = sI.metadata), void 0 !== sI.parentId && (QI._waitingParentId = sI.parentId), void 0 !== sI.parentInstanceIndex && (QI._waitingParentInstanceIndex = sI.parentInstanceIndex), void 0 !== sI.isEnabled && null !== sI.isEnabled && QI.lH(sI.isEnabled), void 0 !== sI.isVisible && null !== sI.isVisible && (QI.isVisible = sI.isVisible), void 0 !== sI.uq && null !== sI.uq && (QI.uq = sI.uq), sI.rotationQuaternion ? QI.rotationQuaternion = pI.d.FromArray(sI.rotationQuaternion) : sI.rotation && (QI.rotation = pI.n.FromArray(sI.rotation)), QI.KA = pI.n.FromArray(sI.KA), void 0 != sI.checkCollisions && null != sI.checkCollisions && (QI.checkCollisions = sI.checkCollisions), void 0 != sI.pickable && null != sI.pickable && (QI.uq = sI.pickable), void 0 != sI.showBoundingBox && null != sI.showBoundingBox && (QI.showBoundingBox = sI.showBoundingBox), void 0 != sI.showSubMeshesBoundingBox && null != sI.showSubMeshesBoundingBox && (QI.showSubMeshesBoundingBox = sI.showSubMeshesBoundingBox), void 0 != sI.alphaIndex && null != sI.showSubMeshesBoundingBox && (QI.alphaIndex = sI.alphaIndex), sI.physicsImpostor && (QI.physicsImpostor = PI._PhysicsImpostorParser(RI, QI, sI)), void 0 !== sI.actions && (QI._waitingData.actions = sI.actions), sI.animations) {
              for (let II = 0; II < sI.animations.length; II++) {
                const RI = sI.animations[II],
                  WI = (0, DI.c)("BABYLON.Animation");
                WI && QI.animations.push(WI.Parse(RI))
              }
              KI.d.ParseAnimationRanges(QI, sI, RI), sI.autoAnimate && RI.beginAnimation(QI, sI.autoAnimateFrom, sI.autoAnimateTo, sI.autoAnimateLoop, sI.autoAnimateSpeed || 1)
            }
          }
        if (II.thinInstances) {
          const RI = II.thinInstances;
          if (WI.xQI = !!RI.enablePicking, RI.matrixData ? (WI.DsI("matrix", new Float32Array(RI.matrixData), 16, !1), WI._thinInstanceDataStorage.matrixBufferSize = RI.matrixBufferSize, WI._thinInstanceDataStorage.instancesCount = RI.instancesCount) : WI._thinInstanceDataStorage.matrixBufferSize = RI.matrixBufferSize, II.thinInstances.userThinInstance) {
            const RI = II.thinInstances.userThinInstance;
            for (const II in RI.data) WI.DsI(II, new Float32Array(RI.data[II]), RI.strides[II], !1), WI._userThinInstanceBuffersStorage.sizes[II] = RI.sizes[II]
          }
        }
        return WI
      }
      setPositionsForCPUSkinning() {
        const II = this._internalMeshDataInfo;
        if (!II._sourcePositions) {
          const RI = this.getVerticesData(rI.i.PositionKind);
          if (!RI) return II._sourcePositions;
          II._sourcePositions = new Float32Array(RI), this.isVertexBufferUpdatable(rI.i.PositionKind) || this.setVerticesData(rI.i.PositionKind, RI, !0)
        }
        return II._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const II = this._internalMeshDataInfo;
        if (!II._sourceNormals) {
          const RI = this.getVerticesData(rI.i.NormalKind);
          if (!RI) return II._sourceNormals;
          II._sourceNormals = new Float32Array(RI), this.isVertexBufferUpdatable(rI.i.NormalKind) || this.setVerticesData(rI.i.NormalKind, RI, !0)
        }
        return II._sourceNormals
      }
      applySkeleton(II) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.rU().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.rU().getFrameId(), !this.isVerticesDataPresent(rI.i.PositionKind)) return this;
        if (!this.isVerticesDataPresent(rI.i.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(rI.i.MatricesWeightsKind)) return this;
        const RI = this.isVerticesDataPresent(rI.i.NormalKind),
          sI = this._internalMeshDataInfo;
        if (!sI._sourcePositions) {
          const II = this.HZ.slice();
          this.setPositionsForCPUSkinning(), this.HZ = II
        }
        RI && !sI._sourceNormals && this.setNormalsForCPUSkinning();
        let WI = this.getVerticesData(rI.i.PositionKind);
        if (!WI) return this;
        WI instanceof Float32Array || (WI = new Float32Array(WI));
        let QI = this.getVerticesData(rI.i.NormalKind);
        if (RI) {
          if (!QI) return this;
          QI instanceof Float32Array || (QI = new Float32Array(QI))
        }
        const TI = this.getVerticesData(rI.i.MatricesIndicesKind),
          eI = this.getVerticesData(rI.i.MatricesWeightsKind);
        if (!eI || !TI) return this;
        const gI = this.numBoneInfluencers > 4,
          MI = gI ? this.getVerticesData(rI.i.MatricesIndicesExtraKind) : null,
          OI = gI ? this.getVerticesData(rI.i.MatricesWeightsExtraKind) : null,
          lI = II.getTransformMatrices(this),
          AI = pI.n.Zero(),
          cI = new pI.c,
          zI = new pI.c;
        let JI, qI = 0;
        for (let XI = 0; XI < WI.length; XI += 3, qI += 4) {
          let II;
          for (JI = 0; JI < 4; JI++) II = eI[qI + JI], II > 0 && (pI.c.FromFloat32ArrayToRefScaled(lI, Math.floor(16 * TI[qI + JI]), II, zI), cI.addToSelf(zI));
          if (gI)
            for (JI = 0; JI < 4; JI++) II = OI[qI + JI], II > 0 && (pI.c.FromFloat32ArrayToRefScaled(lI, Math.floor(16 * MI[qI + JI]), II, zI), cI.addToSelf(zI));
          pI.n.TransformCoordinatesFromFloatsToRef(sI._sourcePositions[XI], sI._sourcePositions[XI + 1], sI._sourcePositions[XI + 2], cI, AI), AI.toArray(WI, XI), RI && (pI.n.TransformNormalFromFloatsToRef(sI._sourceNormals[XI], sI._sourceNormals[XI + 1], sI._sourceNormals[XI + 2], cI, AI), AI.toArray(QI, XI)), cI.reset()
        }
        return this.updateVerticesData(rI.i.PositionKind, WI), RI && this.updateVerticesData(rI.i.NormalKind, QI), this
      }
      static MinMax(II) {
        let RI = null,
          sI = null;
        for (const WI of II) {
          const II = WI.kN().boundingBox;
          RI && sI ? (RI.minimizeInPlace(II.minimumWorld), sI.maximizeInPlace(II.maximumWorld)) : (RI = II.minimumWorld.clone(), sI = II.maximumWorld.clone())
        }
        return RI && sI ? {
          min: RI,
          max: sI
        } : {
          min: pI.n.Zero(),
          max: pI.n.Zero()
        }
      }
      static Center(II) {
        const RI = II instanceof Array ? PI.MinMax(II) : II;
        return pI.n.Center(RI.min, RI.max)
      }
      static MergeMeshes(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        return (0, SI.g)(PI._MergeMeshesCoroutine(II, RI, sI, WI, QI, TI, !1))
      }
      static async MergeMeshesAsync(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, SI.f)(PI._MergeMeshesCoroutine(II, RI, sI, WI, QI, TI, !0), (0, SI.d)())
      }
      static * _MergeMeshesCoroutine(II) {
        let RI, sI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          WI = arguments.length > 2 ? arguments[2] : void 0,
          QI = arguments.length > 3 ? arguments[3] : void 0,
          TI = arguments.length > 4 ? arguments[4] : void 0,
          eI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (II = II.filter(Boolean)).length) return null;
        if (!WI) {
          let sI = 0;
          for (RI = 0; RI < II.length; RI++)
            if (sI += II[RI].getTotalVertices(), sI >= 65536) return VI.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const MI = II[0];
        eI && (TI = !1, II.sort(((II, RI) => (II.material?.uniqueId ?? -1) - (RI.material?.uniqueId ?? -1))));
        const OI = new Array,
          lI = new Array,
          AI = new Array,
          cI = II[0].sideOrientation;
        for (RI = 0; RI < II.length; RI++) {
          const sI = II[RI];
          if (sI.PU) return VI.c.Warn("Cannot merge instance meshes."), null;
          if (cI !== sI.sideOrientation) return VI.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (TI || eI) {
            const II = AI.reduce(((II, RI) => Math.max(II, RI.start + RI.count)), 0);
            if (eI)
              if (sI.material) {
                const RI = sI.material;
                if (RI instanceof FI.b) {
                  for (let II = 0; II < RI.tsI.length; II++) OI.indexOf(RI.tsI[II]) < 0 && OI.push(RI.tsI[II]);
                  for (let WI = 0; WI < sI.HZ.length; WI++) lI.push(OI.indexOf(RI.tsI[sI.HZ[WI].materialIndex])), AI.push({
                    start: II + sI.HZ[WI].indexStart,
                    count: sI.HZ[WI].indexCount
                  })
                } else {
                  OI.indexOf(RI) < 0 && OI.push(RI);
                  for (let WI = 0; WI < sI.HZ.length; WI++) lI.push(OI.indexOf(RI)), AI.push({
                    start: II + sI.HZ[WI].indexStart,
                    count: sI.HZ[WI].indexCount
                  })
                }
              } else
                for (let RI = 0; RI < sI.HZ.length; RI++) lI.push(0), AI.push({
                  start: II + sI.HZ[RI].indexStart,
                  count: sI.HZ[RI].indexCount
                });
            else AI.push({
              start: II,
              count: sI.getTotalIndices()
            })
          }
        }
        if (eI && AI.length > 1) {
          let II = 0;
          for (let RI = 1; RI < AI.length; RI++) {
            const sI = AI[II],
              WI = AI[RI];
            lI[RI] === lI[II] && sI.start + sI.count === WI.start ? sI.count += WI.count : (II++, AI[II] = WI, lI[II] = lI[RI])
          }
          AI.length = II + 1, lI.length = II + 1
        }
        const zI = II => {
            const RI = II.computeWorldMatrix(!0);
            return {
              vertexData: dI.e.ExtractFromMesh(II, !1, !1),
              transform: RI
            }
          },
          {
            vertexData: JI,
            transform: qI
          } = zI(II[0]);
        gI && (yield);
        const XI = new Array(II.length - 1);
        for (let SI = 1; SI < II.length; SI++) XI[SI - 1] = zI(II[SI]), gI && (yield);
        const wI = JI._mergeCoroutine(qI, XI, WI, gI, !sI);
        let EI = wI.next();
        for (; !EI.done;) gI && (yield), EI = wI.next();
        const kI = EI.value;
        QI || (QI = new PI(MI.name + "_merged", MI.rU()));
        const bI = kI._applyToCoroutine(QI, void 0, gI);
        let xI = bI.next();
        for (; !xI.done;) gI && (yield), xI = bI.next();
        if (QI.checkCollisions = MI.checkCollisions, QI.sideOrientation = MI.sideOrientation, sI)
          for (RI = 0; RI < II.length; RI++) II[RI].dispose();
        if (TI || eI) {
          for (QI.releaseSubMeshes(), RI = 0; RI < AI.length;) ZI.b.CreateFromIndices(0, AI[RI].start, AI[RI].count, QI, void 0, !1), RI++;
          for (const II of QI.HZ) II.refreshBoundingInfo();
          QI.computeWorldMatrix(!0)
        }
        if (eI) {
          const II = new FI.b(MI.name + "_merged", MI.rU());
          II.tsI = OI;
          for (let RI = 0; RI < QI.HZ.length; RI++) QI.HZ[RI].materialIndex = lI[RI];
          QI.material = II
        } else QI.material = MI.material;
        return QI
      }
      rsI(II) {
        II._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(II)
      }
      jsI(II) {
        const RI = II._indexInSourceMeshInstanceArray;
        if (-1 != RI) {
          if (RI !== this.instances.length - 1) {
            const II = this.instances[this.instances.length - 1];
            this.instances[RI] = II, II._indexInSourceMeshInstanceArray = RI
          }
          II._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === LI.d.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(II) {
        const RI = this.rU();
        return RI.forcePointsCloud ? LI.d.PointFillMode : RI.forceWireframe ? LI.d.WireFrameFillMode : this.overrideRenderingFillMode ?? II
      }
      setMaterialByID(II) {
        return this.setMaterialById(II)
      }
      static CreateRibbon(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(II, RI, sI, WI, QI, TI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(II, RI, sI, WI, QI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(II, RI, sI, WI, QI, TI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(II, RI, sI, WI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(II, RI, sI, WI, QI, TI, eI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(II, RI, sI, WI, QI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(II, RI, sI, WI, QI, TI, eI, gI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(II, RI, sI, WI, QI, TI, eI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(II, RI, sI, WI, QI, TI, eI, gI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(II, RI, sI, WI, QI, TI, eI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(II, RI, sI, WI, QI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(II, RI, sI, WI, QI, TI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(II, RI, sI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(II, RI, sI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(II, RI, sI, WI, QI, TI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(II, RI, sI) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(II) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    PI.FRONTSIDE = dI.e.FRONTSIDE, PI.BACKSIDE = dI.e.BACKSIDE, PI.DOUBLESIDE = dI.e.DOUBLESIDE, PI.DEFAULTSIDE = dI.e.DEFAULTSIDE, PI.NO_CAP = 0, PI.CAP_START = 1, PI.CAP_END = 2, PI.CAP_ALL = 3, PI.NO_FLIP = 0, PI.FLIP_TILE = 1, PI.ROTATE_TILE = 2, PI.FLIP_ROW = 3, PI.ROTATE_ROW = 4, PI.FLIP_N_ROTATE_TILE = 5, PI.FLIP_N_ROTATE_ROW = 6, PI.CENTER = 0, PI.LEFT = 1, PI.RIGHT = 2, PI.TOP = 3, PI.BOTTOM = 4, PI.INSTANCEDMESH_SORT_TRANSPARENT = !1, PI._GroundMeshParser = (II, RI) => {
      throw (0, BI.l)("GroundMesh")
    }, PI._GoldbergMeshParser = (II, RI) => {
      throw (0, BI.l)("GoldbergMesh")
    }, PI._LinesMeshParser = (II, RI) => {
      throw (0, BI.l)("LinesMesh")
    }, PI._GreasedLineMeshParser = (II, RI) => {
      throw (0, BI.l)("GreasedLineMesh")
    }, PI._GreasedLineRibbonMeshParser = (II, RI) => {
      throw (0, BI.l)("GreasedLineRibbonMesh")
    }, PI._TrailMeshParser = (II, RI) => {
      throw (0, BI.l)("TrailMesh")
    }, PI._GaussianSplattingMeshParser = (II, RI) => {
      throw (0, BI.l)("GaussianSplattingMesh")
    }, PI._GaussianSplattingPartProxyMeshParser = (II, RI) => {
      throw (0, BI.l)("GaussianSplattingPartProxyMesh")
    }, PI._GaussianSplattingCompoundMeshParser = (II, RI) => {
      throw (0, BI.l)("GaussianSplattingCompoundMesh")
    };
    let yI = !1;

    function hI() {
      yI || (yI = !0, (0, DI.e)("BABYLON.Mesh", PI))
    }(WI = PI.prototype).hG ?? (WI.hG = (0, BI.h)("Mesh", "hG")), (QI = PI.prototype).simplify ?? (QI.simplify = (0, BI.h)("Mesh", "simplify")), (TI = PI.prototype).thinInstanceAdd ?? (TI.thinInstanceAdd = (0, BI.h)("Mesh", "thinInstanceAdd")), (eI = PI.prototype).thinInstanceAddSelf ?? (eI.thinInstanceAddSelf = (0, BI.h)("Mesh", "thinInstanceAddSelf")), (gI = PI.prototype).thinInstanceRegisterAttribute ?? (gI.thinInstanceRegisterAttribute = (0, BI.h)("Mesh", "thinInstanceRegisterAttribute")), (MI = PI.prototype).thinInstanceSetMatrixAt ?? (MI.thinInstanceSetMatrixAt = (0, BI.h)("Mesh", "thinInstanceSetMatrixAt")), (OI = PI.prototype).thinInstanceSetAttributeAt ?? (OI.thinInstanceSetAttributeAt = (0, BI.h)("Mesh", "thinInstanceSetAttributeAt")), (lI = PI.prototype).DsI ?? (lI.DsI = (0, BI.h)("Mesh", "DsI")), (AI = PI.prototype).thinInstanceGetWorldMatrices ?? (AI.thinInstanceGetWorldMatrices = (0, BI.h)("Mesh", "thinInstanceGetWorldMatrices")), (cI = PI.prototype).CsI ?? (cI.CsI = (0, BI.h)("Mesh", "CsI")), (zI = PI.prototype).thinInstancePartialBufferUpdate ?? (zI.thinInstancePartialBufferUpdate = (0, BI.h)("Mesh", "thinInstancePartialBufferUpdate")), (JI = PI.prototype).thinInstanceRefreshBoundingInfo ?? (JI.thinInstanceRefreshBoundingInfo = (0, BI.h)("Mesh", "thinInstanceRefreshBoundingInfo")), (qI = PI.prototype).getEmittedParticleSystems ?? (qI.getEmittedParticleSystems = (0, BI.h)("Mesh", "getEmittedParticleSystems")), (XI = PI.prototype).getHierarchyEmittedParticleSystems ?? (XI.getHierarchyEmittedParticleSystems = (0, BI.h)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(PI.prototype, "edgesShareWithInstances") || Object.defineProperty(PI.prototype, "edgesShareWithInstances", (0, BI.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(PI.prototype, "xQI") || Object.defineProperty(PI.prototype, "xQI", (0, BI.g)("Mesh", "xQI")), Object.getOwnPropertyDescriptor(PI.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(PI.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, BI.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(PI.prototype, "SsI") || Object.defineProperty(PI.prototype, "SsI", (0, BI.g)("Mesh", "SsI"))
  },
  44057: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI
    });
    var WI = sI(43623),
      QI = sI(40244),
      TI = sI(43774),
      eI = sI(43516),
      gI = sI(40354),
      MI = sI(41907),
      OI = sI(43626),
      lI = sI(44049),
      AI = sI(43682),
      cI = sI(43939);
    class zI {}
    let JI = (() => {
      var II;
      let RI, sI, JI, qI, XI = [];
      return II = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, lI.e)(this._applyToCoroutine.bind(this)), this.uniqueId = II._UniqueIdGenerator, II._UniqueIdGenerator++
        }
        set(II, RI) {
          switch (II.length || MI.c.Warn(`Setting vertex data kind '${RI}' with an empty array`), RI) {
            case TI.i.PositionKind:
              this.positions = II;
              break;
            case TI.i.NormalKind:
              this.normals = II;
              break;
            case TI.i.TangentKind:
              this.tangents = II;
              break;
            case TI.i.UVKind:
              this.uvs = II;
              break;
            case TI.i.UV2Kind:
              this.uvs2 = II;
              break;
            case TI.i.UV3Kind:
              this.uvs3 = II;
              break;
            case TI.i.UV4Kind:
              this.uvs4 = II;
              break;
            case TI.i.UV5Kind:
              this.uvs5 = II;
              break;
            case TI.i.UV6Kind:
              this.uvs6 = II;
              break;
            case TI.i.ColorKind:
              this.colors = II;
              break;
            case TI.i.MatricesIndicesKind:
              this.matricesIndices = II;
              break;
            case TI.i.MatricesWeightsKind:
              this.matricesWeights = II;
              break;
            case TI.i.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = II;
              break;
            case TI.i.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = II
          }
        }
        applyToMesh(II, RI) {
          return this._applyTo(II, RI, !1), this
        }
        applyToGeometry(II, RI) {
          return this._applyTo(II, RI, !1), this
        }
        updateMesh(II) {
          return this._update(II), this
        }
        updateGeometry(II) {
          return this._update(II), this
        }* _applyToCoroutine(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (II.setVerticesData(TI.i.PositionKind, this.positions, RI), sI && (yield)), this.normals && (II.setVerticesData(TI.i.NormalKind, this.normals, RI), sI && (yield)), this.tangents && (II.setVerticesData(TI.i.TangentKind, this.tangents, RI), sI && (yield)), this.uvs && (II.setVerticesData(TI.i.UVKind, this.uvs, RI), sI && (yield)), this.uvs2 && (II.setVerticesData(TI.i.UV2Kind, this.uvs2, RI), sI && (yield)), this.uvs3 && (II.setVerticesData(TI.i.UV3Kind, this.uvs3, RI), sI && (yield)), this.uvs4 && (II.setVerticesData(TI.i.UV4Kind, this.uvs4, RI), sI && (yield)), this.uvs5 && (II.setVerticesData(TI.i.UV5Kind, this.uvs5, RI), sI && (yield)), this.uvs6 && (II.setVerticesData(TI.i.UV6Kind, this.uvs6, RI), sI && (yield)), this.colors) {
            const WI = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            II.setVerticesData(TI.i.ColorKind, this.colors, RI, WI), this.hasVertexAlpha && void 0 !== II.hasVertexAlpha && (II.hasVertexAlpha = !0), sI && (yield)
          }
          if (this.matricesIndices && (II.setVerticesData(TI.i.MatricesIndicesKind, this.matricesIndices, RI), sI && (yield)), this.matricesWeights && (II.setVerticesData(TI.i.MatricesWeightsKind, this.matricesWeights, RI), sI && (yield)), this.matricesIndicesExtra && (II.setVerticesData(TI.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, RI), sI && (yield)), this.matricesWeightsExtra && (II.setVerticesData(TI.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, RI), sI && (yield)), this.indices ? (II.setIndices(this.indices, null, RI), sI && (yield)) : II.setIndices([], null), II.HZ && this.materialInfos && this.materialInfos.length > 1) {
            const RI = II;
            RI.HZ = [];
            for (const II of this.materialInfos) new cI.b(II.materialIndex, II.verticesStart, II.verticesCount, II.indexStart, II.indexCount, RI)
          }
          return this
        }
        _update(II, RI, sI) {
          return this.positions && II.updateVerticesData(TI.i.PositionKind, this.positions, RI, sI), this.normals && II.updateVerticesData(TI.i.NormalKind, this.normals, RI, sI), this.tangents && II.updateVerticesData(TI.i.TangentKind, this.tangents, RI, sI), this.uvs && II.updateVerticesData(TI.i.UVKind, this.uvs, RI, sI), this.uvs2 && II.updateVerticesData(TI.i.UV2Kind, this.uvs2, RI, sI), this.uvs3 && II.updateVerticesData(TI.i.UV3Kind, this.uvs3, RI, sI), this.uvs4 && II.updateVerticesData(TI.i.UV4Kind, this.uvs4, RI, sI), this.uvs5 && II.updateVerticesData(TI.i.UV5Kind, this.uvs5, RI, sI), this.uvs6 && II.updateVerticesData(TI.i.UV6Kind, this.uvs6, RI, sI), this.colors && II.updateVerticesData(TI.i.ColorKind, this.colors, RI, sI), this.matricesIndices && II.updateVerticesData(TI.i.MatricesIndicesKind, this.matricesIndices, RI, sI), this.matricesWeights && II.updateVerticesData(TI.i.MatricesWeightsKind, this.matricesWeights, RI, sI), this.matricesIndicesExtra && II.updateVerticesData(TI.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, RI, sI), this.matricesWeightsExtra && II.updateVerticesData(TI.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, RI, sI), this.indices && II.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length;
          const TI = QI.i.VJ[0],
            eI = QI.i.VJ[1];
          for (let gI = sI; gI < sI + WI; gI += 3) QI.n.FromArrayToRef(II, gI, TI), QI.n.TransformCoordinatesToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z
        }
        static _TransformVector3Normals(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length;
          const TI = QI.i.VJ[0],
            eI = QI.i.VJ[1];
          for (let gI = sI; gI < sI + WI; gI += 3) QI.n.FromArrayToRef(II, gI, TI), QI.n.TransformNormalToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z
        }
        static _TransformVector4Normals(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length;
          const TI = QI.i.Vector4[0],
            eI = QI.i.Vector4[1];
          for (let gI = sI; gI < sI + WI; gI += 4) QI.r.FromArrayToRef(II, gI, TI), QI.r.TransformNormalToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z, II[gI + 3] = eI.w
        }
        static _FlipFaces(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length;
          for (let WI = RI; WI < RI + sI; WI += 3) {
            const RI = II[WI + 1];
            II[WI + 1] = II[WI + 2], II[WI + 2] = RI
          }
        }
        transform(RI) {
          const sI = RI.determinant() < 0;
          return this.positions && II._TransformVector3Coordinates(this.positions, RI), this.normals && II._TransformVector3Normals(this.normals, RI), this.tangents && II._TransformVector4Normals(this.tangents, RI), sI && this.indices && II._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const RI = [];
          for (const sI of this.materialInfos) {
            const WI = new II;
            if (this.positions && (WI.positions = this.positions.slice(3 * sI.verticesStart, 3 * (sI.verticesCount + sI.verticesStart))), this.normals && (WI.normals = this.normals.slice(3 * sI.verticesStart, 3 * (sI.verticesCount + sI.verticesStart))), this.tangents && (WI.tangents = this.tangents.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.colors && (WI.colors = this.colors.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.uvs && (WI.uvs = this.uvs.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.uvs2 && (WI.uvs2 = this.uvs2.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.uvs3 && (WI.uvs3 = this.uvs3.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.uvs4 && (WI.uvs4 = this.uvs4.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.uvs5 && (WI.uvs5 = this.uvs5.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.uvs6 && (WI.uvs6 = this.uvs6.slice(2 * sI.verticesStart, 2 * (sI.verticesCount + sI.verticesStart))), this.matricesIndices && (WI.matricesIndices = this.matricesIndices.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.matricesIndicesExtra && (WI.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.matricesWeights && (WI.matricesWeights = this.matricesWeights.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.matricesWeightsExtra && (WI.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * sI.verticesStart, 4 * (sI.verticesCount + sI.verticesStart))), this.indices) {
              WI.indices = [];
              for (let II = sI.indexStart; II < sI.indexStart + sI.indexCount; II++) WI.indices.push(this.indices[II] - sI.verticesStart)
            }
            const QI = new zI;
            QI.indexStart = 0, QI.indexCount = WI.indices ? WI.indices.length : 0, QI.materialIndex = sI.materialIndex, QI.verticesStart = 0, QI.verticesCount = (WI.positions ? WI.positions.length : 0) / 3, WI.materialInfos = [QI], RI.push(WI)
          }
          return RI
        }
        merge(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const TI = Array.isArray(II) ? II.map((II => ({
            vertexData: II
          }))) : [{
            vertexData: II
          }];
          return (0, lI.g)(this._mergeCoroutine(void 0, TI, RI, !1, sI, WI, QI))
        }* _mergeCoroutine(RI, sI) {
          let WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            QI = arguments.length > 3 ? arguments[3] : void 0,
            eI = arguments.length > 4 ? arguments[4] : void 0,
            gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            MI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let OI = sI.map((II => II.vertexData)),
            lI = this;
          if (MI)
            for (const II of OI) II && (II._validate(), !this.normals && II.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && II.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && II.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && II.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && II.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && II.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && II.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && II.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && II.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && II.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && II.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && II.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && II.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const II of OI)
            if (II)
              if (MI) this.normals && !II.normals && (II.normals = new Float32Array(II.positions.length)), this.tangents && !II.tangents && (II.tangents = new Float32Array(II.positions.length / 3 * 4)), this.uvs && !II.uvs && (II.uvs = new Float32Array(II.positions.length / 3 * 2)), this.uvs2 && !II.uvs2 && (II.uvs2 = new Float32Array(II.positions.length / 3 * 2)), this.uvs3 && !II.uvs3 && (II.uvs3 = new Float32Array(II.positions.length / 3 * 2)), this.uvs4 && !II.uvs4 && (II.uvs4 = new Float32Array(II.positions.length / 3 * 2)), this.uvs5 && !II.uvs5 && (II.uvs5 = new Float32Array(II.positions.length / 3 * 2)), this.uvs6 && !II.uvs6 && (II.uvs6 = new Float32Array(II.positions.length / 3 * 2)), this.colors && !II.colors && (II.colors = new Float32Array(II.positions.length / 3 * 4), II.colors.fill(1)), this.matricesIndices && !II.matricesIndices && (II.matricesIndices = new Float32Array(II.positions.length / 3 * 4)), this.matricesWeights && !II.matricesWeights && (II.matricesWeights = new Float32Array(II.positions.length / 3 * 4)), this.matricesIndicesExtra && !II.matricesIndicesExtra && (II.matricesIndicesExtra = new Float32Array(II.positions.length / 3 * 4)), this.matricesWeightsExtra && !II.matricesWeightsExtra && (II.matricesWeightsExtra = new Float32Array(II.positions.length / 3 * 4));
              else if (II._validate(), !this.normals !== !II.normals || !this.tangents !== !II.tangents || !this.uvs !== !II.uvs || !this.uvs2 !== !II.uvs2 || !this.uvs3 !== !II.uvs3 || !this.uvs4 !== !II.uvs4 || !this.uvs5 !== !II.uvs5 || !this.uvs6 !== !II.uvs6 || !this.colors !== !II.colors || !this.matricesIndices !== !II.matricesIndices || !this.matricesWeights !== !II.matricesWeights || !this.matricesIndicesExtra !== !II.matricesIndicesExtra || !this.matricesWeightsExtra !== !II.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (gI) {
            let II, WI = 0,
              QI = 0;
            const TI = [];
            let eI = null;
            const gI = [];
            for (const sI of this.splitBasedOnMaterialID()) gI.push({
              vertexData: sI,
              transform: RI
            });
            for (const RI of sI)
              if (RI.vertexData)
                for (const II of RI.vertexData.splitBasedOnMaterialID()) gI.push({
                  vertexData: II,
                  transform: RI.transform
                });
            gI.sort(((II, RI) => {
              const sI = II.vertexData.materialInfos ? II.vertexData.materialInfos[0].materialIndex : 0,
                WI = RI.vertexData.materialInfos ? RI.vertexData.materialInfos[0].materialIndex : 0;
              return sI > WI ? 1 : sI === WI ? 0 : -1
            }));
            for (const RI of gI) {
              const sI = RI.vertexData;
              if (II = sI.materialInfos ? sI.materialInfos[0].materialIndex : 0, eI && eI.materialIndex === II) eI.indexCount += sI.indices.length, eI.verticesCount += sI.positions.length / 3;
              else {
                const RI = new zI;
                RI.materialIndex = II, RI.indexStart = WI, RI.indexCount = sI.indices.length, RI.verticesStart = QI, RI.verticesCount = sI.positions.length / 3, TI.push(RI), eI = RI
              }
              WI += sI.indices.length, QI += sI.positions.length / 3
            }
            const MI = gI.splice(0, 1)[0];
            lI = MI.vertexData, RI = MI.transform, OI = gI.map((II => II.vertexData)), sI = gI, this.materialInfos = TI
          }
          const AI = OI.reduce(((II, RI) => II + (RI.indices?.length ?? 0)), lI.indices?.length ?? 0);
          let cI = eI || OI.some((II => II.indices === lI.indices)) ? lI.indices?.slice() : lI.indices;
          if (AI > 0) {
            let TI = cI?.length ?? 0;
            if (cI || (cI = new Array(AI)), cI.length !== AI) {
              if (Array.isArray(cI)) cI.length = AI;
              else {
                const II = WI || cI instanceof Uint32Array ? new Uint32Array(AI) : new Uint16Array(AI);
                II.set(cI), cI = II
              }
              RI && RI.determinant() < 0 && II._FlipFaces(cI, 0, TI)
            }
            let eI = lI.positions ? lI.positions.length / 3 : 0;
            for (const {
                vertexData: RI,
                transform: WI
              }
              of sI)
              if (RI.indices) {
                for (let II = 0; II < RI.indices.length; II++) cI[TI + II] = RI.indices[II] + eI;
                WI && WI.determinant() < 0 && II._FlipFaces(cI, TI, RI.indices.length), eI += RI.positions.length / 3, TI += RI.indices.length, QI && (yield)
              }
          }
          return this.indices = cI, this.positions = II._MergeElement(TI.i.PositionKind, lI.positions, RI, sI.map((II => [II.vertexData.positions, II.transform]))), QI && (yield), lI.normals && (this.normals = II._MergeElement(TI.i.NormalKind, lI.normals, RI, sI.map((II => [II.vertexData.normals, II.transform]))), QI && (yield)), lI.tangents && (this.tangents = II._MergeElement(TI.i.TangentKind, lI.tangents, RI, sI.map((II => [II.vertexData.tangents, II.transform]))), QI && (yield)), lI.uvs && (this.uvs = II._MergeElement(TI.i.UVKind, lI.uvs, RI, sI.map((II => [II.vertexData.uvs, II.transform]))), QI && (yield)), lI.uvs2 && (this.uvs2 = II._MergeElement(TI.i.UV2Kind, lI.uvs2, RI, sI.map((II => [II.vertexData.uvs2, II.transform]))), QI && (yield)), lI.uvs3 && (this.uvs3 = II._MergeElement(TI.i.UV3Kind, lI.uvs3, RI, sI.map((II => [II.vertexData.uvs3, II.transform]))), QI && (yield)), lI.uvs4 && (this.uvs4 = II._MergeElement(TI.i.UV4Kind, lI.uvs4, RI, sI.map((II => [II.vertexData.uvs4, II.transform]))), QI && (yield)), lI.uvs5 && (this.uvs5 = II._MergeElement(TI.i.UV5Kind, lI.uvs5, RI, sI.map((II => [II.vertexData.uvs5, II.transform]))), QI && (yield)), lI.uvs6 && (this.uvs6 = II._MergeElement(TI.i.UV6Kind, lI.uvs6, RI, sI.map((II => [II.vertexData.uvs6, II.transform]))), QI && (yield)), lI.colors && (this.colors = II._MergeElement(TI.i.ColorKind, lI.colors, RI, sI.map((II => [II.vertexData.colors, II.transform]))), (void 0 !== lI.hasVertexAlpha || sI.some((II => void 0 !== II.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = lI.hasVertexAlpha || sI.some((II => II.vertexData.hasVertexAlpha))), QI && (yield)), lI.matricesIndices && (this.matricesIndices = II._MergeElement(TI.i.MatricesIndicesKind, lI.matricesIndices, RI, sI.map((II => [II.vertexData.matricesIndices, II.transform]))), QI && (yield)), lI.matricesWeights && (this.matricesWeights = II._MergeElement(TI.i.MatricesWeightsKind, lI.matricesWeights, RI, sI.map((II => [II.vertexData.matricesWeights, II.transform]))), QI && (yield)), lI.matricesIndicesExtra && (this.matricesIndicesExtra = II._MergeElement(TI.i.MatricesIndicesExtraKind, lI.matricesIndicesExtra, RI, sI.map((II => [II.vertexData.matricesIndicesExtra, II.transform]))), QI && (yield)), lI.matricesWeightsExtra && (this.matricesWeightsExtra = II._MergeElement(TI.i.MatricesWeightsExtraKind, lI.matricesWeightsExtra, RI, sI.map((II => [II.vertexData.matricesWeightsExtra, II.transform])))), this
        }
        static _MergeElement(RI, sI, WI, QI) {
          const eI = QI.filter((II => null !== II[0] && void 0 !== II[0]));
          if (!sI && 0 == eI.length) return sI;
          if (!sI) return this._MergeElement(RI, eI[0][0], eI[0][1], eI.slice(1));
          const gI = eI.reduce(((II, RI) => II + RI[0].length), sI.length),
            MI = RI === TI.i.PositionKind ? II._TransformVector3Coordinates : RI === TI.i.NormalKind ? II._TransformVector3Normals : RI === TI.i.TangentKind ? II._TransformVector4Normals : () => {};
          if (sI instanceof Float32Array) {
            const II = new Float32Array(gI);
            II.set(sI), WI && MI(II, WI, 0, sI.length);
            let RI = sI.length;
            for (const [sI, WI] of eI) II.set(sI, RI), WI && MI(II, WI, RI, sI.length), RI += sI.length;
            return II
          } {
            const II = new Array(gI);
            for (let WI = 0; WI < sI.length; WI++) II[WI] = sI[WI];
            WI && MI(II, WI, 0, sI.length);
            let RI = sI.length;
            for (const [sI, WI] of eI) {
              for (let WI = 0; WI < sI.length; WI++) II[RI + WI] = sI[WI];
              WI && MI(II, WI, RI, sI.length), RI += sI.length
            }
            return II
          }
        }
        _validate() {
          if (!this.positions) throw new AI.d("Positions are required", AI.c.MeshInvalidPositionsError);
          const II = (II, RI) => {
              const sI = (0, TI.f)(II);
              if (RI.length % sI !== 0) throw new Error("The " + II + "s array count must be a multiple of " + sI);
              return RI.length / sI
            },
            RI = II(TI.i.PositionKind, this.positions),
            sI = (sI, WI) => {
              const QI = II(sI, WI);
              if (QI !== RI) throw new Error("The " + sI + "s element count (" + QI + ") does not match the positions count (" + RI + ")")
            };
          this.normals && sI(TI.i.NormalKind, this.normals), this.tangents && sI(TI.i.TangentKind, this.tangents), this.uvs && sI(TI.i.UVKind, this.uvs), this.uvs2 && sI(TI.i.UV2Kind, this.uvs2), this.uvs3 && sI(TI.i.UV3Kind, this.uvs3), this.uvs4 && sI(TI.i.UV4Kind, this.uvs4), this.uvs5 && sI(TI.i.UV5Kind, this.uvs5), this.uvs6 && sI(TI.i.UV6Kind, this.uvs6), this.colors && sI(TI.i.ColorKind, this.colors), this.matricesIndices && sI(TI.i.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && sI(TI.i.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && sI(TI.i.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && sI(TI.i.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const RI = this.serialize();
          return II.Parse(RI)
        }
        serialize() {
          const II = {};
          if (this.positions && (II.positions = Array.from(this.positions)), this.normals && (II.normals = Array.from(this.normals)), this.tangents && (II.tangents = Array.from(this.tangents)), this.uvs && (II.uvs = Array.from(this.uvs)), this.uvs2 && (II.uvs2 = Array.from(this.uvs2)), this.uvs3 && (II.uvs3 = Array.from(this.uvs3)), this.uvs4 && (II.uvs4 = Array.from(this.uvs4)), this.uvs5 && (II.uvs5 = Array.from(this.uvs5)), this.uvs6 && (II.uvs6 = Array.from(this.uvs6)), this.colors && (II.colors = Array.from(this.colors), II.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (II.matricesIndices = Array.from(this.matricesIndices), II.matricesIndicesExpanded = !0), this.matricesWeights && (II.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (II.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), II.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (II.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), II.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            II.materialInfos = [];
            for (const RI of this.materialInfos) {
              const sI = {
                indexStart: RI.indexStart,
                indexCount: RI.indexCount,
                materialIndex: RI.materialIndex,
                verticesStart: RI.verticesStart,
                verticesCount: RI.verticesCount
              };
              II.materialInfos.push(sI)
            }
          }
          return II
        }
        static ExtractFromMesh(RI, sI, WI) {
          return II._ExtractFrom(RI, sI, WI)
        }
        static ExtractFromGeometry(RI, sI, WI) {
          return II._ExtractFrom(RI, sI, WI)
        }
        static _ExtractFrom(RI, sI, WI) {
          const QI = new II;
          if (RI.isVerticesDataPresent(TI.i.PositionKind) && (QI.positions = RI.getVerticesData(TI.i.PositionKind, sI, WI)), RI.isVerticesDataPresent(TI.i.NormalKind) && (QI.normals = RI.getVerticesData(TI.i.NormalKind, sI, WI)), RI.isVerticesDataPresent(TI.i.TangentKind) && (QI.tangents = RI.getVerticesData(TI.i.TangentKind, sI, WI)), RI.isVerticesDataPresent(TI.i.UVKind) && (QI.uvs = RI.getVerticesData(TI.i.UVKind, sI, WI)), RI.isVerticesDataPresent(TI.i.UV2Kind) && (QI.uvs2 = RI.getVerticesData(TI.i.UV2Kind, sI, WI)), RI.isVerticesDataPresent(TI.i.UV3Kind) && (QI.uvs3 = RI.getVerticesData(TI.i.UV3Kind, sI, WI)), RI.isVerticesDataPresent(TI.i.UV4Kind) && (QI.uvs4 = RI.getVerticesData(TI.i.UV4Kind, sI, WI)), RI.isVerticesDataPresent(TI.i.UV5Kind) && (QI.uvs5 = RI.getVerticesData(TI.i.UV5Kind, sI, WI)), RI.isVerticesDataPresent(TI.i.UV6Kind) && (QI.uvs6 = RI.getVerticesData(TI.i.UV6Kind, sI, WI)), RI.isVerticesDataPresent(TI.i.ColorKind)) {
            const II = RI.geometry || RI,
              eI = II.getVertexBuffer(TI.i.ColorKind),
              gI = II.getVerticesData(TI.i.ColorKind, sI, WI);
            if (3 === eI.getSize()) {
              const II = new Float32Array(4 * gI.length / 3);
              for (let RI = 0, sI = 0; RI < gI.length; RI += 3, sI += 4) II[sI] = gI[RI], II[sI + 1] = gI[RI + 1], II[sI + 2] = gI[RI + 2], II[sI + 3] = 1;
              QI.colors = II
            } else {
              if (4 !== eI.getSize()) throw new Error(`Unexpected number of color components: ${eI.getSize()}`);
              QI.colors = gI
            }
          }
          return RI.isVerticesDataPresent(TI.i.MatricesIndicesKind) && (QI.matricesIndices = RI.getVerticesData(TI.i.MatricesIndicesKind, sI, WI)), RI.isVerticesDataPresent(TI.i.MatricesWeightsKind) && (QI.matricesWeights = RI.getVerticesData(TI.i.MatricesWeightsKind, sI, WI)), RI.isVerticesDataPresent(TI.i.MatricesIndicesExtraKind) && (QI.matricesIndicesExtra = RI.getVerticesData(TI.i.MatricesIndicesExtraKind, sI, WI)), RI.isVerticesDataPresent(TI.i.MatricesWeightsExtraKind) && (QI.matricesWeightsExtra = RI.getVerticesData(TI.i.MatricesWeightsExtraKind, sI, WI)), QI.indices = RI.ceI(sI, WI), QI
        }
        static CreateRibbon(II) {
          throw (0, eI.l)("ribbonBuilder")
        }
        static CreateBox(II) {
          throw (0, eI.l)("boxBuilder")
        }
        static CreateTiledBox(II) {
          throw (0, eI.l)("tiledBoxBuilder")
        }
        static CreateTiledPlane(II) {
          throw (0, eI.l)("tiledPlaneBuilder")
        }
        static CreateSphere(II) {
          throw (0, eI.l)("sphereBuilder")
        }
        static CreateCylinder(II) {
          throw (0, eI.l)("cylinderBuilder")
        }
        static CreateTorus(II) {
          throw (0, eI.l)("torusBuilder")
        }
        static CreateLineSystem(II) {
          throw (0, eI.l)("linesBuilder")
        }
        static CreateDashedLines(II) {
          throw (0, eI.l)("linesBuilder")
        }
        static CreateGround(II) {
          throw (0, eI.l)("groundBuilder")
        }
        static CreateTiledGround(II) {
          throw (0, eI.l)("groundBuilder")
        }
        static CreateGroundFromHeightMap(II) {
          throw (0, eI.l)("groundBuilder")
        }
        static CreatePlane(II) {
          throw (0, eI.l)("planeBuilder")
        }
        static CreateDisc(II) {
          throw (0, eI.l)("discBuilder")
        }
        static CreatePolygon(II, RI, sI, WI, QI, TI, gI) {
          throw (0, eI.l)("polygonBuilder")
        }
        static CreateIcoSphere(II) {
          throw (0, eI.l)("icoSphereBuilder")
        }
        static CreatePolyhedron(II) {
          throw (0, eI.l)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || QI.n.Up();
          throw (0, eI.l)("capsuleBuilder")
        }
        static CreateTorusKnot(II) {
          throw (0, eI.l)("torusKnotBuilder")
        }
        static ComputeNormals(II, RI, sI, WI) {
          let TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI = !1,
            KI = !1,
            rI = !1,
            dI = !1,
            jI = 1,
            nI = 0,
            ZI = null;
          WI && (vI = !!WI.facetNormals, KI = !!WI.facetPositions, rI = !!WI.facetPartitioning, jI = !0 === WI.useRightHandedSystem ? -1 : 1, nI = WI.ratio || 0, dI = !!WI.depthSort, ZI = WI.distanceTo, dI && void 0 === ZI && (ZI = QI.n.Zero()));
          let LI = 0,
            CI = 0,
            FI = 0,
            iI = 0;
          for (rI && WI && WI.bbSize && (LI = WI.subDiv.X * nI / WI.bbSize.x, CI = WI.subDiv.Y * nI / WI.bbSize.y, FI = WI.subDiv.Z * nI / WI.bbSize.z, iI = WI.subDiv.max * WI.subDiv.max, WI.facetPartitioning.length = 0), TI = 0; TI < II.length; TI++) sI[TI] = 0;
          const mI = RI.length / 3 | 0;
          for (TI = 0; TI < mI; TI++) {
            if (XI = 3 * RI[3 * TI], wI = XI + 1, EI = XI + 2, kI = 3 * RI[3 * TI + 1], bI = kI + 1, xI = kI + 2, SI = 3 * RI[3 * TI + 2], HI = SI + 1, pI = SI + 2, eI = II[XI] - II[kI], gI = II[wI] - II[bI], MI = II[EI] - II[xI], OI = II[SI] - II[kI], lI = II[HI] - II[bI], AI = II[pI] - II[xI], cI = jI * (gI * AI - MI * lI), zI = jI * (MI * OI - eI * AI), JI = jI * (eI * lI - gI * OI), qI = Math.sqrt(cI * cI + zI * zI + JI * JI), qI = 0 === qI ? 1 : qI, cI /= qI, zI /= qI, JI /= qI, vI && WI && (WI.facetNormals[TI].x = cI, WI.facetNormals[TI].y = zI, WI.facetNormals[TI].z = JI), KI && WI && (WI.facetPositions[TI].x = (II[XI] + II[kI] + II[SI]) / 3, WI.facetPositions[TI].y = (II[wI] + II[bI] + II[HI]) / 3, WI.facetPositions[TI].z = (II[EI] + II[xI] + II[pI]) / 3), rI && WI) {
              const RI = Math.floor((WI.facetPositions[TI].x - WI.bInfo.minimum.x * nI) * LI),
                sI = Math.floor((WI.facetPositions[TI].y - WI.bInfo.minimum.y * nI) * CI),
                QI = Math.floor((WI.facetPositions[TI].z - WI.bInfo.minimum.z * nI) * FI),
                eI = Math.floor((II[XI] - WI.bInfo.minimum.x * nI) * LI),
                gI = Math.floor((II[wI] - WI.bInfo.minimum.y * nI) * CI),
                MI = Math.floor((II[EI] - WI.bInfo.minimum.z * nI) * FI),
                OI = Math.floor((II[kI] - WI.bInfo.minimum.x * nI) * LI),
                lI = Math.floor((II[bI] - WI.bInfo.minimum.y * nI) * CI),
                AI = Math.floor((II[xI] - WI.bInfo.minimum.z * nI) * FI),
                cI = Math.floor((II[SI] - WI.bInfo.minimum.x * nI) * LI),
                zI = Math.floor((II[HI] - WI.bInfo.minimum.y * nI) * CI),
                JI = Math.floor((II[pI] - WI.bInfo.minimum.z * nI) * FI),
                qI = eI + WI.subDiv.max * gI + iI * MI,
                vI = OI + WI.subDiv.max * lI + iI * AI,
                KI = cI + WI.subDiv.max * zI + iI * JI,
                rI = RI + WI.subDiv.max * sI + iI * QI;
              WI.facetPartitioning[rI] = WI.facetPartitioning[rI] ? WI.facetPartitioning[rI] : [], WI.facetPartitioning[qI] = WI.facetPartitioning[qI] ? WI.facetPartitioning[qI] : [], WI.facetPartitioning[vI] = WI.facetPartitioning[vI] ? WI.facetPartitioning[vI] : [], WI.facetPartitioning[KI] = WI.facetPartitioning[KI] ? WI.facetPartitioning[KI] : [], WI.facetPartitioning[qI].push(TI), vI != qI && WI.facetPartitioning[vI].push(TI), KI != vI && KI != qI && WI.facetPartitioning[KI].push(TI), rI != qI && rI != vI && rI != KI && WI.facetPartitioning[rI].push(TI)
            }
            if (dI && WI && WI.facetPositions) {
              const II = WI.depthSortedFacets[TI];
              II.ind = 3 * TI, II.sqDistance = QI.n.DistanceSquared(WI.facetPositions[TI], ZI)
            }
            sI[XI] += cI, sI[wI] += zI, sI[EI] += JI, sI[kI] += cI, sI[bI] += zI, sI[xI] += JI, sI[SI] += cI, sI[HI] += zI, sI[pI] += JI
          }
          for (TI = 0; TI < sI.length / 3; TI++) cI = sI[3 * TI], zI = sI[3 * TI + 1], JI = sI[3 * TI + 2], qI = Math.sqrt(cI * cI + zI * zI + JI * JI), qI = 0 === qI ? 1 : qI, cI /= qI, zI /= qI, JI /= qI, sI[3 * TI] = cI, sI[3 * TI + 1] = zI, sI[3 * TI + 2] = JI
        }
        static _ComputeSides(RI, sI, WI, TI, eI, gI, MI) {
          const OI = WI.length,
            lI = TI.length;
          let AI, cI;
          switch (RI = RI || II.DEFAULTSIDE) {
            case II.FRONTSIDE:
              break;
            case II.BACKSIDE:
              for (AI = 0; AI < OI; AI += 3) {
                const II = WI[AI];
                WI[AI] = WI[AI + 2], WI[AI + 2] = II
              }
              for (cI = 0; cI < lI; cI++) TI[cI] = -TI[cI];
              break;
            case II.DOUBLESIDE: {
              const II = sI.length,
                RI = II / 3;
              for (let WI = 0; WI < II; WI++) sI[II + WI] = sI[WI];
              for (AI = 0; AI < OI; AI += 3) WI[AI + OI] = WI[AI + 2] + RI, WI[AI + 1 + OI] = WI[AI + 1] + RI, WI[AI + 2 + OI] = WI[AI] + RI;
              for (cI = 0; cI < lI; cI++) TI[lI + cI] = -TI[cI];
              const zI = eI.length;
              let JI;
              for (JI = 0; JI < zI; JI++) eI[JI + zI] = eI[JI];
              for (gI = gI || new QI.r(0, 0, 1, 1), MI = MI || new QI.r(0, 0, 1, 1), JI = 0, AI = 0; AI < zI / 2; AI++) eI[JI] = gI.x + (gI.z - gI.x) * eI[JI], eI[JI + 1] = gI.y + (gI.w - gI.y) * eI[JI + 1], eI[JI + zI] = MI.x + (MI.z - MI.x) * eI[JI + zI], eI[JI + zI + 1] = MI.y + (MI.w - MI.y) * eI[JI + zI + 1], JI += 2;
              break
            }
          }
        }
        static Parse(RI) {
          const sI = new II,
            WI = RI.positions;
          WI && sI.set(WI, TI.i.PositionKind);
          const QI = RI.normals;
          QI && sI.set(QI, TI.i.NormalKind);
          const eI = RI.tangents;
          eI && sI.set(eI, TI.i.TangentKind);
          const MI = RI.uvs;
          MI && sI.set(MI, TI.i.UVKind);
          const OI = RI.uvs2;
          OI && sI.set(OI, TI.i.UV2Kind);
          const lI = RI.uvs3;
          lI && sI.set(lI, TI.i.UV3Kind);
          const AI = RI.uvs4;
          AI && sI.set(AI, TI.i.UV4Kind);
          const cI = RI.uvs5;
          cI && sI.set(cI, TI.i.UV5Kind);
          const JI = RI.uvs6;
          JI && sI.set(JI, TI.i.UV6Kind);
          const qI = RI.colors;
          qI && (sI.set(gI.f.CheckColors4(qI, WI.length / 3), TI.i.ColorKind), void 0 !== RI.hasVertexAlpha && (sI.hasVertexAlpha = RI.hasVertexAlpha));
          const XI = RI.matricesIndices;
          XI && sI.set(XI, TI.i.MatricesIndicesKind);
          const wI = RI.matricesWeights;
          wI && sI.set(wI, TI.i.MatricesWeightsKind);
          const EI = RI.indices;
          EI && (sI.indices = EI);
          const kI = RI.materialInfos;
          if (kI) {
            sI.materialInfos = [];
            for (const II of kI) {
              const RI = new zI;
              RI.indexCount = II.indexCount, RI.indexStart = II.indexStart, RI.verticesCount = II.verticesCount, RI.verticesStart = II.verticesStart, RI.materialIndex = II.materialIndex, sI.materialInfos.push(RI)
            }
          }
          return sI
        }
        static ImportVertexData(RI, sI) {
          const WI = II.Parse(RI);
          sI.setAllVerticesData(WI, RI.updatable)
        }
      }, (() => {
        const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [OI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], sI = [OI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], JI = [OI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], qI = [OI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, WI.k)(II, null, RI, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: II => "_TransformVector3Coordinates" in II,
            get: II => II._TransformVector3Coordinates
          },
          metadata: QI
        }, null, XI), (0, WI.k)(II, null, sI, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: II => "_TransformVector3Normals" in II,
            get: II => II._TransformVector3Normals
          },
          metadata: QI
        }, null, XI), (0, WI.k)(II, null, JI, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: II => "_TransformVector4Normals" in II,
            get: II => II._TransformVector4Normals
          },
          metadata: QI
        }, null, XI), (0, WI.k)(II, null, qI, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: II => "_FlipFaces" in II,
            get: II => II._FlipFaces
          },
          metadata: QI
        }, null, XI), QI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: QI
        })
      })(), II.FRONTSIDE = ((0, WI.l)(II, XI), 0), II.BACKSIDE = 1, II.DOUBLESIDE = 2, II.DEFAULTSIDE = 0, II._UniqueIdGenerator = 0, II
    })()
  },
  44127: (II, RI, sI) => {
    var WI = sI(40244),
      QI = sI(41907),
      TI = sI(43951),
      eI = sI(44045),
      gI = sI(43774);
    const MI = "bakedVertexAnimationSettingsInstanced";

    function OI(II) {
      const RI = II.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return RI instanceof Float32Array || RI instanceof Uint16Array
    }

    function lI(II, RI, sI, WI) {
      sI.qsI(Number.POSITIVE_INFINITY), WI.qsI(Number.NEGATIVE_INFINITY);
      for (let QI = 0; QI < 3 * RI; QI += 3) {
        const RI = II[QI],
          TI = II[QI + 1],
          eI = II[QI + 2];
        RI < sI.x && (sI.x = RI), TI < sI.y && (sI.y = TI), eI < sI.z && (sI.z = eI), RI > WI.x && (WI.x = RI), TI > WI.y && (WI.y = TI), eI > WI.z && (WI.z = eI)
      }
    }

    function AI(II, RI, sI) {
      sI && (II.x -= II.x * sI.x + sI.y, II.y -= II.y * sI.x + sI.y, II.z -= II.z * sI.x + sI.y, RI.x += RI.x * sI.x + sI.y, RI.y += RI.y * sI.x + sI.y, RI.z += RI.z * sI.x + sI.y)
    }

    function cI(II, RI, sI, QI, TI) {
      const eI = WI.i.VJ[7],
        gI = WI.i.VJ[8];
      for (let MI = 0; MI < 2; ++MI)
        for (let OI = 0; OI < 2; ++OI)
          for (let lI = 0; lI < 2; ++lI) eI.set(MI ? RI.x : II.x, OI ? RI.y : II.y, lI ? RI.z : II.z), WI.n.TransformCoordinatesToRef(eI, sI, gI), QI.minimizeInPlace(gI), TI.maximizeInPlace(gI)
    }

    function zI(II, RI, sI, QI, TI) {
      const eI = WI.i.VJ[7];
      for (let gI = 0; gI < 3 * RI; gI += 3) WI.n.TransformCoordinatesFromFloatsToRef(II[gI], II[gI + 1], II[gI + 2], sI, eI), QI.minimizeInPlace(eI), TI.maximizeInPlace(eI)
    }
    let JI = !1;
    JI || (JI = !0, eI.d.prototype.thinInstanceAdd = function(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.rU().iJ().getCaps().instancedArrays) return QI.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(II) ? II.length : 1);
      const sI = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(II))
        for (let WI = 0; WI < II.length; ++WI) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, II[WI], WI === II.length - 1 && RI);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, II, RI);
      return sI
    }, eI.d.prototype.thinInstanceAddSelf = function() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(WI.c.IdentityReadOnly, II)
    }, eI.d.prototype.thinInstanceRegisterAttribute = function(II, RI) {
      II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), this.removeVerticesData(II), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[II] = RI, this._userThinInstanceBuffersStorage.sizes[II] = RI * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[II] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[II]), this._userThinInstanceBuffersStorage.vertexBuffers[II] = new gI.i(this.iJ(), this._userThinInstanceBuffersStorage.data[II], II, !0, !1, RI, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[II])
    }, eI.d.prototype.thinInstanceSetMatrixAt = function(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || II >= this._thinInstanceDataStorage.instancesCount) return !1;
      const WI = this._thinInstanceDataStorage.matrixData;
      return RI.copyToArray(WI, 16 * II), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[II] = RI), sI && (this.CsI("matrix"), this.BJ || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, eI.d.prototype.thinInstanceSetAttributeAt = function(II, RI, sI) {
      let WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[II] || RI >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(II, 0), this._userThinInstanceBuffersStorage.data[II].set(sI, RI * this._userThinInstanceBuffersStorage.strides[II]), WI && this.CsI(II), !0)
    }, Object.defineProperty(eI.d.prototype, "SsI", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(II) {
        const RI = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        II <= (RI ? RI.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = II)
      },
      enumerable: !0,
      configurable: !0
    }), eI.d.prototype._thinInstanceCreateMatrixBuffer = function(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const WI = new gI.c(this.iJ(), RI, !sI, 16, !1, !0);
      for (let QI = 0; QI < 4; QI++) this.setVerticesBuffer(WI.createVertexBuffer(II + QI, 4 * QI, 4));
      return WI
    }, eI.d.prototype.DsI = function(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (sI = sI || 16, "matrix" === II) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = RI ? RI.length : 32 * sI, this._thinInstanceDataStorage.matrixData = RI, this._thinInstanceDataStorage.worldMatrices = null, null !== RI ? (this._thinInstanceDataStorage.instancesCount = RI.length / sI, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", RI, WI), this.BJ || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.BJ || this.refreshBoundingInfo());
      else if ("previousMatrix" === II) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = RI, null !== RI && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", RI, WI));
      else if ("splatIndex" === II && RI) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = RI.length / sI, this._userThinInstanceBuffersStorage.data[II] = RI, this._userThinInstanceBuffersStorage.strides[II] = sI, this._userThinInstanceBuffersStorage.sizes[II] = RI.length;
        const WI = new gI.c(this.iJ(), RI, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = WI;
        for (let RI = 0; RI < 4; RI++) this.setVerticesBuffer(WI.createVertexBuffer(II + RI, 4 * RI, 4))
      } else II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), null === RI ? this._userThinInstanceBuffersStorage?.data[II] && (this.removeVerticesData(II), delete this._userThinInstanceBuffersStorage.data[II], delete this._userThinInstanceBuffersStorage.strides[II], delete this._userThinInstanceBuffersStorage.sizes[II], delete this._userThinInstanceBuffersStorage.vertexBuffers[II]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[II] = RI, this._userThinInstanceBuffersStorage.strides[II] = sI, this._userThinInstanceBuffersStorage.sizes[II] = RI.length, this._userThinInstanceBuffersStorage.vertexBuffers[II] = new gI.i(this.iJ(), RI, II, !WI, !1, sI, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[II]))
    }, eI.d.prototype.CsI = function(II) {
      "matrix" === II ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(II), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === II ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(II), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === II ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[II], 0, this._thinInstanceDataStorage.instancesCount) : (II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[II] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[II].isUpdatable() && this._thinInstanceRecreateBuffer(II), this._userThinInstanceBuffersStorage.vertexBuffers[II].updateDirectly(this._userThinInstanceBuffersStorage.data[II], 0)))
    }, eI.d.prototype.thinInstancePartialBufferUpdate = function(II, RI, sI) {
      if ("matrix" === II) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof RI ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * sI * Float32Array.BYTES_PER_ELEMENT, 16 * RI), 16 * sI) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(RI, sI));
      else if (II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[II]) {
        const WI = this._userThinInstanceBuffersStorage.vertexBuffers[II];
        if ("number" === typeof RI) {
          const WI = new Float32Array(this._userThinInstanceBuffersStorage.data[II].buffer, this._userThinInstanceBuffersStorage.data[II].byteOffset + sI * this._userThinInstanceBuffersStorage.strides[II] * Float32Array.BYTES_PER_ELEMENT, RI * this._userThinInstanceBuffersStorage.strides[II]);
          this._userThinInstanceBuffersStorage.vertexBuffers[II].updateDirectly(WI, sI * this._userThinInstanceBuffersStorage.strides[II])
        } else WI.updateDirectly(RI, sI)
      }
    }, eI.d.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const II = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let RI = 0; RI < this._thinInstanceDataStorage.instancesCount; ++RI) this._thinInstanceDataStorage.worldMatrices[RI] = WI.c.FromArray(II, 16 * RI)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, eI.d.prototype.thinInstanceRefreshBoundingInfo = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const eI = this._thinInstanceDataStorage.boundingVectors;
      if (II || !this.rawBoundingInfo) {
        if (eI.length = 0, QI && function(II, RI, sI) {
            const QI = II._userThinInstanceBuffersStorage,
              eI = QI?.data[MI],
              JI = QI?.strides[MI];
            if (!eI || !JI || JI < 4 || !OI(II)) return !1;
            const qI = II._thinInstanceDataStorage.matrixData;
            if (!qI) return !1;
            const XI = {},
              wI = WI.i.Vector4[0],
              EI = WI.i.VJ[1],
              kI = WI.i.VJ[2],
              bI = WI.i.VJ[3],
              xI = WI.i.VJ[4],
              SI = WI.i.VJ[5],
              HI = WI.i.VJ[6],
              pI = WI.i.Matrix[2],
              vI = II.geometry ? II.geometry.boundingBias : null,
              KI = II.getTotalVertices();
            EI.qsI(Number.POSITIVE_INFINITY), kI.qsI(Number.NEGATIVE_INFINITY), bI.qsI(Number.POSITIVE_INFINITY), xI.qsI(Number.NEGATIVE_INFINITY);
            for (let TI = 0; TI < II._thinInstanceDataStorage.instancesCount; ++TI) {
              const RI = TI * JI;
              wI.set(eI[RI], eI[RI + 1], eI[RI + 2], eI[RI + 3]);
              const QI = II._getData({
                applyMorph: sI,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: wI,
                updatePositionsArray: !1,
                cache: XI
              }, null, gI.i.PositionKind);
              if (!QI) return !1;
              lI(QI, KI, SI, HI), AI(SI, HI, vI), EI.minimizeInPlace(SI), kI.maximizeInPlace(HI), WI.c.FromArrayToRef(qI, 16 * TI, pI), vI ? cI(SI, HI, pI, bI, xI) : zI(QI, KI, pI, bI, xI)
            }
            return !(!isFinite(EI.x) || !isFinite(bI.x)) && (II.kN().reConstruct(bI, xI), II.rawBoundingInfo = new TI.e(EI, kI), function(II, RI) {
              II.length = 0;
              for (let sI = 0; sI < RI.boundingBox.vectors.length; ++sI) II.push(RI.boundingBox.vectors[sI].clone())
            }(RI, II.rawBoundingInfo), II._updateBoundingInfo(), !0)
          }(this, eI, sI)) return;
        QI && this.bakedVertexAnimationManager?.isEnabled && OI(this) ? this.refreshBoundingInfo({
          applySkeleton: RI,
          applyMorph: sI,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(RI, sI);
        const II = this.kN();
        this.rawBoundingInfo = new TI.e(II.minimum, II.maximum)
      }
      const JI = this.kN(),
        qI = this._thinInstanceDataStorage.matrixData;
      if (0 === eI.length)
        for (let WI = 0; WI < JI.boundingBox.vectors.length; ++WI) eI.push(JI.boundingBox.vectors[WI].clone());
      WI.i.VJ[0].qsI(Number.POSITIVE_INFINITY), WI.i.VJ[1].qsI(Number.NEGATIVE_INFINITY);
      for (let TI = 0; TI < this._thinInstanceDataStorage.instancesCount; ++TI) {
        WI.c.FromArrayToRef(qI, 16 * TI, WI.i.Matrix[0]);
        for (let II = 0; II < eI.length; ++II) WI.n.TransformCoordinatesToRef(eI[II], WI.i.Matrix[0], WI.i.VJ[2]), WI.i.VJ[0].minimizeInPlace(WI.i.VJ[2]), WI.i.VJ[1].maximizeInPlace(WI.i.VJ[2])
      }
      JI.reConstruct(WI.i.VJ[0], WI.i.VJ[1]), this._updateBoundingInfo()
    }, eI.d.prototype._thinInstanceRecreateBuffer = function(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === II ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, RI)) : "previousMatrix" === II ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, RI)) : (II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[II]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[II] = new gI.i(this.iJ(), this._userThinInstanceBuffersStorage.data[II], II, !RI, !1, this._userThinInstanceBuffersStorage.strides[II], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[II]))
    }, eI.d.prototype._thinInstanceUpdateBufferSize = function(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      II === gI.i.ColorKind && (II = gI.i.ColorInstanceKind);
      const sI = "matrix" === II;
      if (!sI && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[II])) return;
      const WI = sI ? 16 : this._userThinInstanceBuffersStorage.strides[II],
        QI = sI ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[II];
      let TI = sI ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[II];
      const eI = (this._thinInstanceDataStorage.instancesCount + RI) * WI;
      let MI = QI;
      for (; MI < eI;) MI *= 2;
      if (!TI || QI != MI) {
        if (TI) {
          const II = new Float32Array(MI);
          II.set(TI, 0), TI = II
        } else TI = new Float32Array(MI);
        sI ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", TI, !1), this._thinInstanceDataStorage.matrixData = TI, this._thinInstanceDataStorage.matrixBufferSize = MI, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", TI, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[II]?.dispose(), this._userThinInstanceBuffersStorage.data[II] = TI, this._userThinInstanceBuffersStorage.sizes[II] = MI, this._userThinInstanceBuffersStorage.vertexBuffers[II] = new gI.i(this.iJ(), TI, II, !0, !1, WI, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[II]))
      }
    }, eI.d.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, eI.d.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44092: (II, RI, sI) => {
    sI.d(RI, {
      c: () => EI,
      g: () => qI
    });
    var WI, QI, TI, eI, gI = sI(43623),
      MI = sI(43626),
      OI = sI(43645),
      lI = sI(40266),
      AI = sI(40244),
      cI = sI(43859),
      zI = sI(40277),
      JI = sI(43516);
    let qI = (() => {
      var II;
      let RI, sI, WI, QI, TI, eI, zI, JI, qI, XI = cI.d,
        wI = [],
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        vI = [],
        KI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [];
      return II = class extends XI {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(RI) {
          this._billboardMode !== RI && (this._billboardMode = RI, this._cache.useBillboardPosition = 0 !== (this._billboardMode & II.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(II) {
          this._infiniteDistance !== II && (this._infiniteDistance = II)
        }
        constructor(RI) {
          let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(RI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new AI.n(0, 0, 1), this._up = new AI.n(0, 1, 0), this._right = new AI.n(1, 0, 0), this._position = (0, gI.l)(this, wI, AI.n.Zero()), this._rotation = ((0, gI.l)(this, EI), (0, gI.l)(this, kI, AI.n.Zero())), this._rotationQuaternion = ((0, gI.l)(this, bI), (0, gI.l)(this, xI, null)), this._scaling = ((0, gI.l)(this, SI), (0, gI.l)(this, HI, AI.n.One())), this._transformToBoneReferal = ((0, gI.l)(this, pI), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, gI.l)(this, vI, II.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, gI.l)(this, KI), (0, gI.l)(this, rI, 1)), this._infiniteDistance = ((0, gI.l)(this, dI), (0, gI.l)(this, jI, !1)), this.ignoreNonUniformScaling = ((0, gI.l)(this, nI), (0, gI.l)(this, ZI, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, gI.l)(this, LI), (0, gI.l)(this, CI, !1)), this._poseMatrix = ((0, gI.l)(this, FI), null), this._localMatrix = AI.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = AI.n.Zero(), this._absoluteScaling = AI.n.Zero(), this._absoluteRotationQuaternion = AI.d.Identity(), this._pivotMatrix = AI.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new lI.d, this._nonUniformScaling = !1, sI && this.rU().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(II) {
          this._position = II, this._markAsDirtyInternal()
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
        set rotation(II) {
          this._rotation = II, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get KA() {
          return this._scaling
        }
        set KA(II) {
          this._scaling = II, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(II) {
          this._rotationQuaternion = II, II && this._rotation.qsI(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return AI.n.TransformNormalFromFloatsToRef(0, 0, this.rU().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return AI.n.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return AI.n.TransformNormalFromFloatsToRef(this.rU().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(II) {
          return this._poseMatrix ? (this._poseMatrix.VV(II), this) : (this._poseMatrix = II.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = AI.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const RI = this._cache;
          return this._billboardMode === RI.billboardMode && this._billboardMode === II.BILLBOARDMODE_NONE && (!RI.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const II = this._cache;
          II.localMatrixUpdated = !1, II.billboardMode = -1, II.infiniteDistance = !1, II.useBillboardPosition = !1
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
        setPreTransformMatrix(II) {
          return this.setPivotMatrix(II, !1)
        }
        setPivotMatrix(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.VV(II), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = RI, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = AI.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            RI = arguments.length > 1 ? arguments[1] : void 0,
            sI = arguments.length > 2 ? arguments[2] : void 0;
          const WI = this.clone("Clone of " + (this.name || this.id), II || this.parent, !0);
          WI && sI && sI(this, WI);
          for (const QI of this.getChildTransformNodes(!0)) QI.instantiateHierarchy(WI, RI, sI);
          return WI
        }
        WG() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return II ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.qsI(0), this._rotationQuaternion = this._rotationQuaternion || AI.d.Identity(), II.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = II, this._absolutePosition.GsI(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get UOI() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(II) {
          if (!II) return this;
          let RI, sI, WI;
          if (void 0 === II.x) {
            if (arguments.length < 3) return this;
            RI = arguments[0], sI = arguments[1], WI = arguments[2]
          } else RI = II.x, sI = II.y, WI = II.z;
          if (this.parent) {
            const II = AI.i.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(II), AI.n.TransformCoordinatesFromFloatsToRef(RI, sI, WI, II, this.position)
          } else this.position.x = RI, this.position.y = sI, this.position.z = WI;
          return this._absolutePosition.VV(II), this
        }
        setPositionWithLocalVector(II) {
          return this.computeWorldMatrix(), this.position = AI.n.TransformNormal(II, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const II = AI.i.Matrix[0];
          return this._localMatrix.invertToRef(II), AI.n.TransformNormal(this.position, II)
        }
        locallyTranslate(II) {
          return this.computeWorldMatrix(!0), this.position = AI.n.TransformCoordinates(II, this._localMatrix), this
        }
        lookAt(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const eI = II._LookAtVectorCache,
            gI = 0 === TI ? this.position : this.getAbsolutePosition();
          if (RI.subtractToRef(gI, eI), this.setDirection(eI, sI, WI, QI), 1 === TI && this.parent)
            if (this.rotationQuaternion) {
              const II = AI.i.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(II);
              const RI = AI.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(RI), RI.invert(), II.multiplyToRef(RI, II), this.rotationQuaternion.fromRotationMatrix(II)
            } else {
              const II = AI.i.Quaternion[0];
              AI.d.FromEulerVectorToRef(this.rotation, II);
              const RI = AI.i.Matrix[0];
              II.toRotationMatrix(RI);
              const sI = AI.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(sI), sI.invert(), RI.multiplyToRef(sI, RI), II.fromRotationMatrix(RI), II.toEulerAnglesToRef(this.rotation)
            } return this
        }
        oII(II) {
          const RI = AI.n.Zero();
          return this.getDirectionToRef(II, RI), RI
        }
        getDirectionToRef(II, RI) {
          return AI.n.TransformNormalToRef(II, this.getWorldMatrix(), RI), this
        }
        setDirection(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const QI = -Math.atan2(II.z, II.x) + Math.PI / 2,
            TI = Math.sqrt(II.x * II.x + II.z * II.z),
            eI = -Math.atan2(II.y, TI);
          return this.rotationQuaternion ? AI.d.RotationYawPitchRollToRef(QI + RI, eI + sI, WI, this.rotationQuaternion) : (this.rotation.x = eI + sI, this.rotation.y = QI + RI, this.rotation.z = WI), this
        }
        setPivotPoint(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.rU().getRenderId() && this.computeWorldMatrix(!0);
          const sI = this.getWorldMatrix();
          if (1 == RI) {
            const RI = AI.i.Matrix[0];
            sI.invertToRef(RI), II = AI.n.TransformCoordinates(II, RI)
          }
          return this.setPivotMatrix(AI.c.Translation(-II.x, -II.y, -II.z), !0)
        }
        getPivotPoint() {
          const II = AI.n.Zero();
          return this.getPivotPointToRef(II), II
        }
        getPivotPointToRef(II) {
          return II.x = -this._pivotMatrix.m[12], II.y = -this._pivotMatrix.m[13], II.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const II = AI.n.Zero();
          return this.getAbsolutePivotPointToRef(II), II
        }
        getAbsolutePivotPointToRef(II) {
          return this.getPivotPointToRef(II), AI.n.TransformCoordinatesToRef(II, this.getWorldMatrix(), II), this
        }
        ZQI(II) {
          if (this._isDirty) return this;
          if (this._children)
            for (const RI of this._children) RI.ZQI(II);
          return super.ZQI(II)
        }
        setParent(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!RI && !this.parent) return this;
          const QI = AI.i.Quaternion[0],
            TI = AI.i.VJ[0],
            eI = AI.i.VJ[1],
            gI = AI.i.Matrix[1];
          AI.c.IdentityToRef(gI);
          const MI = AI.i.Matrix[0];
          this.computeWorldMatrix(!0);
          let OI = this.rotationQuaternion;
          return OI || (OI = II._TmpRotation, AI.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, OI)), AI.c.ComposeToRef(this.KA, OI, this.position, MI), this.parent && MI.multiplyToRef(this.parent.computeWorldMatrix(!0), MI), RI && (RI.computeWorldMatrix(!0).invertToRef(gI), MI.multiplyToRef(gI, MI)), MI.decompose(eI, QI, TI, sI ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.VV(QI) : QI.toEulerAnglesToRef(this.rotation), this.KA.VV(eI), this.position.VV(TI), this.parent = RI, WI && this.setPivotMatrix(AI.c.Identity()), this
        }
        addChild(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return II.setParent(this, RI), this
        }
        removeChild(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return II.parent !== this || II.setParent(null, RI), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(II) {
          return this._nonUniformScaling !== II && (this._nonUniformScaling = II, !0)
        }
        attachToBone(II, RI) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = RI, this.parent = II, II.getSkeleton().prepare(!0), II.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = II ? this._currentParentWhenAttachingToBone : null, this) : (II && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(RI, sI, WI) {
          let QI;
          if (RI.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.qsI(0)), WI && 0 !== WI) {
            if (this.parent) {
              const II = this.parent.getWorldMatrix(),
                WI = AI.i.Matrix[0];
              II.invertToRef(WI), RI = AI.n.TransformNormal(RI, WI), II.determinant() < 0 && (sI *= -1)
            }
            QI = AI.d.RotationAxisToRef(RI, sI, II._RotationAxisCache), QI.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else QI = AI.d.RotationAxisToRef(RI, sI, II._RotationAxisCache), this.rotationQuaternion.multiplyToRef(QI, this.rotationQuaternion);
          return this
        }
        rotateAround(II, RI, sI) {
          RI.normalize(), this.rotationQuaternion || (this.rotationQuaternion = AI.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.qsI(0));
          const WI = AI.i.VJ[0],
            QI = AI.i.VJ[1],
            TI = AI.i.VJ[2],
            eI = AI.i.Quaternion[0],
            gI = AI.i.Matrix[0],
            MI = AI.i.Matrix[1],
            OI = AI.i.Matrix[2],
            lI = AI.i.Matrix[3];
          return II.subtractToRef(this.position, WI), AI.c.TranslationToRef(WI.x, WI.y, WI.z, gI), AI.c.TranslationToRef(-WI.x, -WI.y, -WI.z, MI), AI.c.RotationAxisToRef(RI, sI, OI), MI.multiplyToRef(OI, lI), lI.multiplyToRef(gI, lI), lI.decompose(QI, eI, TI), this.position.addInPlace(TI), eI.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(II, RI, sI) {
          const WI = II.scale(RI);
          if (sI && 0 !== sI) this.setAbsolutePosition(this.getAbsolutePosition().add(WI));
          else {
            const II = this.getPositionExpressedInLocalSpace().add(WI);
            this.setPositionWithLocalVector(II)
          }
          return this
        }
        addRotation(II, RI, sI) {
          let WI;
          this.rotationQuaternion ? WI = this.rotationQuaternion : (WI = AI.i.Quaternion[1], AI.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, WI));
          const QI = AI.i.Quaternion[0];
          return AI.d.RotationYawPitchRollToRef(RI, II, sI, QI), WI.multiplyInPlace(QI), this.rotationQuaternion || WI.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== II.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const WI = this.rU().getRenderId();
          if (!this._isDirty && !RI && (this._currentRenderId === WI || this.isSynchronized())) return this._currentRenderId = WI, this._worldMatrix;
          sI = sI || this.rU().activeCamera, this._updateCache();
          const QI = this._cache;
          QI.pivotMatrixUpdated = !1, QI.billboardMode = this.billboardMode, QI.infiniteDistance = this.infiniteDistance, QI.parent = this._parentNode, this._currentRenderId = WI, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const TI = this._getEffectiveParent(),
            eI = II._TmpScaling;
          let gI, MI = this._position;
          if (this._infiniteDistance && !this.parent && sI) {
            const RI = sI.getWorldMatrix().m;
            MI = II._TmpTranslation, MI.GsI(this._position.x + RI[12], this._position.y + RI[13], this._position.z + RI[14])
          }
          if (eI.GsI(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, gI = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(AI.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.GsI(0, 0, 0))
            }
          } else gI = II._TmpRotation, AI.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, gI);
          if (this._usePivotMatrix) {
            const II = AI.i.Matrix[1];
            AI.c.ScalingToRef(eI.x, eI.y, eI.z, II);
            const RI = AI.i.Matrix[0];
            gI.toRotationMatrix(RI), this._pivotMatrix.multiplyToRef(II, AI.i.Matrix[4]), AI.i.Matrix[4].multiplyToRef(RI, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(MI.x, MI.y, MI.z)
          } else AI.c.ComposeToRef(eI, gI, MI, this._localMatrix);
          if (TI && TI.getWorldMatrix) {
            if (RI && TI.computeWorldMatrix(RI), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const II = this.parent;
                II.getSkeleton().prepare(), II.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), AI.i.Matrix[7])
              } else AI.i.Matrix[7].VV(TI.getWorldMatrix());
              const RI = AI.i.VJ[5],
                sI = AI.i.VJ[6],
                WI = AI.i.Quaternion[0];
              AI.i.Matrix[7].decompose(sI, WI, RI), AI.c.ScalingToRef(sI.x, sI.y, sI.z, AI.i.Matrix[7]), AI.i.Matrix[7].setTranslation(RI), II.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(WI, RI), this._localMatrix.setTranslation(RI)), this._localMatrix.multiplyToRef(AI.i.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const II = this.parent;
              II.getSkeleton().prepare(), this._localMatrix.multiplyToRef(II.getFinalMatrix(), AI.i.Matrix[6]), AI.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(TI.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.VV(this._localMatrix);
          if (sI && this.billboardMode)
            if (QI.useBillboardPosition) {
              const RI = AI.i.VJ[0];
              this._worldMatrix.getTranslationToRef(RI);
              const WI = sI.globalPosition;
              this._worldMatrix.invertToRef(AI.i.Matrix[1]);
              const QI = AI.i.VJ[1];
              AI.n.TransformCoordinatesToRef(WI, AI.i.Matrix[1], QI), QI.normalize();
              const TI = -Math.atan2(QI.z, QI.x) + Math.PI / 2,
                eI = Math.sqrt(QI.x * QI.x + QI.z * QI.z),
                gI = -Math.atan2(QI.y, eI);
              if (AI.d.RotationYawPitchRollToRef(TI, gI, 0, AI.i.Quaternion[0]), (this.billboardMode & II.BILLBOARDMODE_ALL) !== II.BILLBOARDMODE_ALL) {
                const RI = AI.i.VJ[1];
                AI.i.Quaternion[0].toEulerAnglesToRef(RI), (this.billboardMode & II.BILLBOARDMODE_X) !== II.BILLBOARDMODE_X && (RI.x = 0), (this.billboardMode & II.BILLBOARDMODE_Y) !== II.BILLBOARDMODE_Y && (RI.y = 0), (this.billboardMode & II.BILLBOARDMODE_Z) !== II.BILLBOARDMODE_Z && (RI.z = 0), AI.c.RotationYawPitchRollToRef(RI.y, RI.x, RI.z, AI.i.Matrix[0])
              } else AI.c.FromQuaternionToRef(AI.i.Quaternion[0], AI.i.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(AI.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(AI.i.VJ[0])
            } else {
              const RI = AI.i.VJ[0];
              this._worldMatrix.getTranslationToRef(RI), AI.i.Matrix[1].VV(sI.getViewMatrix());
              const WI = this.rU().useRightHandedSystem;
              if (WI && AI.i.Matrix[1].multiplyToRef(II._TmpRHRestore, AI.i.Matrix[1]), AI.i.Matrix[1].setTranslationFromFloats(0, 0, 0), AI.i.Matrix[1].invertToRef(AI.i.Matrix[0]), (this.billboardMode & II.BILLBOARDMODE_ALL) !== II.BILLBOARDMODE_ALL) {
                AI.i.Matrix[0].decompose(void 0, AI.i.Quaternion[0], void 0);
                const RI = AI.i.VJ[1];
                AI.i.Quaternion[0].toEulerAnglesToRef(RI), (this.billboardMode & II.BILLBOARDMODE_X) !== II.BILLBOARDMODE_X && (RI.x = 0), (this.billboardMode & II.BILLBOARDMODE_Y) !== II.BILLBOARDMODE_Y && (RI.y = 0), (this.billboardMode & II.BILLBOARDMODE_Z) !== II.BILLBOARDMODE_Z && (RI.z = 0), WI && (RI.y += Math.PI), AI.c.RotationYawPitchRollToRef(RI.y, RI.x, RI.z, AI.i.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(AI.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(AI.i.VJ[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : TI && TI._nonUniformScaling ? this._updateNonUniformScalingState(TI._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.GsI(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = AI.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), II) {
            const II = this.getChildren();
            for (let RI = 0; RI < II.length; ++RI) {
              const sI = II[RI];
              if (sI) {
                sI.computeWorldMatrix();
                const II = AI.i.Matrix[0];
                sI._localMatrix.multiplyToRef(this._localMatrix, II);
                const RI = AI.i.Quaternion[0];
                II.decompose(sI.KA, RI, sI.position), sI.rotationQuaternion ? sI.rotationQuaternion.VV(RI) : RI.toEulerAnglesToRef(sI.rotation)
              }
            }
          }
          this.KA.GsI(1, 1, 1), this.position.GsI(0, 0, 0), this.rotation.GsI(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = AI.d.Identity()), this._worldMatrix = AI.c.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(II) {
          return this.onAfterWorldMatrixUpdateObservable.add(II), this
        }
        unregisterAfterWorldMatrixUpdate(II) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(II), this
        }
        getPositionInCameraSpace() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return II || (II = this.rU().activeCamera), AI.n.TransformCoordinates(this.getAbsolutePosition(), II.getViewMatrix())
        }
        getDistanceToCamera() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return II || (II = this.rU().activeCamera), this.getAbsolutePosition().subtract(II.globalPosition).length()
        }
        clone(RI, sI, WI) {
          const QI = OI.c.Clone((() => new II(RI, this.rU())), this);
          if (QI.name = RI, QI.id = RI, sI && (QI.parent = sI), !WI) {
            const II = this.getDescendants(!0);
            for (let sI = 0; sI < II.length; sI++) {
              const WI = II[sI];
              WI.clone && WI.clone(RI + "." + WI.name, QI)
            }
          }
          return QI
        }
        serialize(II) {
          const RI = OI.c.Serialize(this, II);
          return RI.type = this.getClassName(), RI.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(RI), RI.localMatrix = this.getPivotMatrix().AeI(), RI.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (RI.WG = !0), OI.c.AppendSerializedAnimations(this, RI), RI.AX = this.serializeAnimationRanges(), RI
        }
        getChildTransformNodes(RI, sI) {
          const WI = [];
          return this._getDescendants(WI, RI, (RI => (!sI || sI(RI)) && RI instanceof II)), WI
        }
        dispose(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.rU().stopAnimation(this), this.rU().removeTransformNode(this), this._parentContainer) {
            const II = this._parentContainer.transformNodes.indexOf(this);
            II > -1 && this._parentContainer.transformNodes.splice(II, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), II) {
            const II = this.getChildTransformNodes(!0);
            for (const RI of II) RI.parent = null, RI.computeWorldMatrix(!0)
          }
          super.dispose(II, RI)
        }
        normalizeToUnitCube() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0,
            WI = null,
            QI = null;
          RI && (this.rotationQuaternion ? (QI = this.rotationQuaternion.clone(), this.rotationQuaternion.GsI(0, 0, 0, 1)) : this.rotation && (WI = this.rotation.clone(), this.rotation.GsI(0, 0, 0)));
          const TI = this.getHierarchyBoundingVectors(II, sI),
            eI = TI.max.subtract(TI.min),
            gI = Math.max(eI.x, eI.y, eI.z);
          if (0 === gI) return this;
          const MI = 1 / gI;
          return this.KA.scaleInPlace(MI), RI && (this.rotationQuaternion && QI ? this.rotationQuaternion.VV(QI) : this.rotation && WI && this.rotation.VV(WI)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const OI = "function" === typeof Symbol && Symbol.metadata ? Object.create(XI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, MI.z)("position")], sI = [(0, MI.z)("rotation")], WI = [(0, MI.r)("rotationQuaternion")], QI = [(0, MI.z)("KA")], TI = [(0, MI.D)("billboardMode")], eI = [(0, MI.D)()], zI = [(0, MI.D)("infiniteDistance")], JI = [(0, MI.D)()], qI = [(0, MI.D)()], (0, gI.k)(null, null, RI, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: II => "_position" in II,
            get: II => II._position,
            set: (II, RI) => {
              II._position = RI
            }
          },
          metadata: OI
        }, wI, EI), (0, gI.k)(null, null, sI, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: II => "_rotation" in II,
            get: II => II._rotation,
            set: (II, RI) => {
              II._rotation = RI
            }
          },
          metadata: OI
        }, kI, bI), (0, gI.k)(null, null, WI, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: II => "_rotationQuaternion" in II,
            get: II => II._rotationQuaternion,
            set: (II, RI) => {
              II._rotationQuaternion = RI
            }
          },
          metadata: OI
        }, xI, SI), (0, gI.k)(null, null, QI, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: II => "_scaling" in II,
            get: II => II._scaling,
            set: (II, RI) => {
              II._scaling = RI
            }
          },
          metadata: OI
        }, HI, pI), (0, gI.k)(null, null, TI, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: II => "_billboardMode" in II,
            get: II => II._billboardMode,
            set: (II, RI) => {
              II._billboardMode = RI
            }
          },
          metadata: OI
        }, vI, KI), (0, gI.k)(null, null, eI, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: II => "scalingDeterminant" in II,
            get: II => II.scalingDeterminant,
            set: (II, RI) => {
              II.scalingDeterminant = RI
            }
          },
          metadata: OI
        }, rI, dI), (0, gI.k)(null, null, zI, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: II => "_infiniteDistance" in II,
            get: II => II._infiniteDistance,
            set: (II, RI) => {
              II._infiniteDistance = RI
            }
          },
          metadata: OI
        }, jI, nI), (0, gI.k)(null, null, JI, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: II => "ignoreNonUniformScaling" in II,
            get: II => II.ignoreNonUniformScaling,
            set: (II, RI) => {
              II.ignoreNonUniformScaling = RI
            }
          },
          metadata: OI
        }, ZI, LI), (0, gI.k)(null, null, qI, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: II => "reIntegrateRotationIntoRotationQuaternion" in II,
            get: II => II.reIntegrateRotationIntoRotationQuaternion,
            set: (II, RI) => {
              II.reIntegrateRotationIntoRotationQuaternion = RI
            }
          },
          metadata: OI
        }, CI, FI), OI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OI
        })
      })(), II.BILLBOARDMODE_NONE = 0, II.BILLBOARDMODE_X = 1, II.BILLBOARDMODE_Y = 2, II.BILLBOARDMODE_Z = 4, II.BILLBOARDMODE_ALL = 7, II.BILLBOARDMODE_USE_POSITION = 128, II.BillboardUseParentOrientation = !1, II._TmpRotation = AI.d.Zero(), II._TmpScaling = AI.n.Zero(), II._TmpTranslation = AI.n.Zero(), II._TmpRHRestore = AI.c.Scaling(1, 1, -1), II._LookAtVectorCache = new AI.n(0, 0, 0), II._RotationAxisCache = new AI.d, II
    })();

    function XI(II, RI, sI) {
      const WI = OI.c.Parse((() => new qI(II.name, RI)), II, RI, sI);
      if (II.localMatrix ? WI.setPreTransformMatrix(AI.c.FromArray(II.localMatrix)) : II.pivotMatrix && WI.setPivotMatrix(AI.c.FromArray(II.pivotMatrix)), WI.lH(II.isEnabled), WI._waitingParsedUniqueId = II.uniqueId, void 0 !== II.parentId && (WI._waitingParentId = II.parentId), void 0 !== II.parentInstanceIndex && (WI._waitingParentInstanceIndex = II.parentInstanceIndex), II.WG && (WI._waitingFreezeWorldMatrix = II.WG), II.animations) {
        for (let RI = 0; RI < II.animations.length; RI++) {
          const sI = II.animations[RI],
            QI = (0, zI.c)("BABYLON.Animation");
          QI && WI.animations.push(QI.Parse(sI))
        }
        cI.d.ParseAnimationRanges(WI, II, RI)
      }
      return II.autoAnimate && RI.beginAnimation(WI, II.autoAnimateFrom, II.autoAnimateTo, II.autoAnimateLoop, II.autoAnimateSpeed || 1), WI
    }
    let wI = !1;

    function EI() {
      wI || (wI = !0, qI.Parse = XI)
    }(WI = qI.prototype).Y5 ?? (WI.Y5 = (0, JI.h)("TransformNode", "Y5")), (QI = qI.prototype).applyImpulse ?? (QI.applyImpulse = (0, JI.h)("TransformNode", "applyImpulse")), (TI = qI.prototype).applyAngularImpulse ?? (TI.applyAngularImpulse = (0, JI.h)("TransformNode", "applyAngularImpulse")), (eI = qI.prototype).applyTorque ?? (eI.applyTorque = (0, JI.h)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(qI.prototype, "physicsBody") || Object.defineProperty(qI.prototype, "physicsBody", (0, JI.g)("TransformNode", "physicsBody"))
  },
  44049: (II, RI, sI) => {
    function WI(II, RI, sI) {
      try {
        const WI = II.next();
        WI.done ? RI(WI) : WI.value ? WI.value.then((() => {
          WI.value = void 0, RI(WI)
        }), sI) : RI(WI)
      } catch (WI) {
        sI(WI)
      }
    }

    function QI() {
      let II, RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (sI, QI, TI) => {
        const eI = performance.now();
        void 0 === II || eI - II > RI ? (II = eI, setTimeout((() => {
          WI(sI, QI, TI)
        }), 0)) : WI(sI, QI, TI)
      }
    }

    function TI(II, RI, sI, WI, QI) {
      const TI = () => {
        let eI;
        const gI = II => {
          II.done ? sI(II.value) : void 0 === eI ? eI = !0 : TI()
        };
        do {
          eI = void 0, QI && QI.aborted ? WI(new Error("Aborted")) : RI(II, gI, WI), void 0 === eI && (eI = !1)
        } while (eI)
      };
      TI()
    }

    function eI(II, RI) {
      let sI;
      return TI(II, WI, (II => sI = II), (II => {
        throw II
      }), RI), sI
    }
    async function gI(II, RI, sI) {
      return await new Promise(((WI, QI) => {
        TI(II, RI, WI, QI, sI)
      }))
    }

    function MI(II, RI) {
      return function() {
        return eI(II(...arguments), RI)
      }
    }
    sI.d(RI, {
      d: () => QI,
      e: () => MI,
      f: () => gI,
      g: () => eI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);