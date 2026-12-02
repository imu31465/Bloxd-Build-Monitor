export const id = 302;
export const ids = [302];
export const modules = {
  43544: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => wV,
      g: () => sV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43448),
      IV = PV(39997),
      SV = PV(39969),
      gV = PV(43549),
      jV = PV(41666),
      ZV = PV(40011),
      cV = PV(43221),
      bV = PV(40991),
      kV = PV(40643),
      LV = PV(43296),
      TV = PV(43358);
    let wV = (() => {
      var VV;
      let XV, PV, ZV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV = gV.e,
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        hV = [],
        qV = [],
        GV = [],
        JV = [],
        NV = [],
        RV = [],
        MV = [],
        AV = [],
        yV = [],
        xV = [],
        HV = [],
        mV = [],
        VX = [],
        XX = [],
        PX = [],
        tX = [],
        pX = [];
      return VV = class extends aV {
        get position() {
          return this._position
        }
        set position(VV) {
          this._position = VV
        }
        set upVector(VV) {
          this._upVector = VV
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let XV, PV;
          if (this.mode === VV.PERSPECTIVE_CAMERA) this.fovMode === VV.FOVMODE_VERTICAL_FIXED ? (PV = 2 * this.minZ * Math.tan(this.fov / 2), XV = this.QL().getAspectRatio(this) * PV) : (XV = 2 * this.minZ * Math.tan(this.fov / 2), PV = XV / this.QL().getAspectRatio(this));
          else {
            const VV = this.QL().getRenderWidth() / 2,
              tV = this.QL().getRenderHeight() / 2;
            XV = (this.orthoRight ?? VV) - (this.orthoLeft ?? -VV), PV = (this.orthoTop ?? tV) - (this.orthoBottom ?? -tV)
          }
          return XV * PV
        }
        set orthoLeft(VV) {
          this._orthoLeft = VV;
          for (const XV of this._rigCameras) XV.orthoLeft = VV
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(VV) {
          this._orthoRight = VV;
          for (const XV of this._rigCameras) XV.orthoRight = VV
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(VV) {
          this._orthoBottom = VV;
          for (const XV of this._rigCameras) XV.orthoBottom = VV
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(VV) {
          this._orthoTop = VV;
          for (const XV of this._rigCameras) XV.orthoTop = VV
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(XV / (2 * VV))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(VV) {
          this._baseInertia = VV
        }
        set mode(VV) {
          this._mode = VV;
          for (const XV of this._rigCameras) XV.mode = VV
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(XV, PV, pV) {
          let gV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, LV.c)(), super(XV, pV, !1), this.inputs = (0, tV.k)(this, iV), this._position = (0, tV.k)(this, zV, SV.o.Zero()), this._upVector = ((0, tV.k)(this, uV), (0, tV.k)(this, vV, SV.o.Up())), this.oblique = ((0, tV.k)(this, DV), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, tV.k)(this, BV, .8), this.projectionPlaneTilt = ((0, tV.k)(this, QV), (0, tV.k)(this, oV, 0)), this.minZ = ((0, tV.k)(this, hV), (0, tV.k)(this, qV, 1)), this.maxZ = ((0, tV.k)(this, GV), (0, tV.k)(this, JV, 1e4)), this._baseInertia = ((0, tV.k)(this, NV), .9), this._mode = VV.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new bV.b(0, 0, 1, 1), this.layerMask = (0, tV.k)(this, RV, 268435455), this.fovMode = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, VV.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, tV.k)(this, yV), (0, tV.k)(this, xV, VV.RIG_MODE_NONE)), this.interaxialDistance = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, void 0)), this.isStereoscopicSideBySide = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, void 0)), this.ignoreCameraMaxZ = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, !1)), this.customRenderTargets = ((0, tV.k)(this, pX), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new IV.b, this.onProjectionMatrixChangedObservable = new IV.b, this.onAfterCheckInputsObservable = new IV.b, this.onRestoreStateObservable = new IV.b, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new SV.b, this._postProcesses = new Array, this._activeMeshes = new fV.f(256), this._globalPosition = SV.o.Zero(), this._computedViewMatrix = SV.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = SV.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = SV.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.xJ().defaultCameraLayerMask, this.xJ().addCamera(this), gV && !this.xJ().activeCamera && (this.xJ().activeCamera = this), this.position = PV, this.renderPassId = this.xJ().QL().createRenderPassId(`Camera ${XV}`)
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
          return "gn"
        }
        toString(VV) {
          let XV = "Name: " + this.name;
          if (XV += ", type: " + this.getClassName(), this.animations)
            for (let PV = 0; PV < this.animations.length; PV++) XV += ", animation[0]: " + this.animations[PV].toString(VV);
          return XV
        }
        applyVerticalCorrection() {
          const VV = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -VV.x : VV.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(VV) {
          return -1 !== this._activeMeshes.indexOf(VV)
        }
        isReady() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (VV)
            for (const XV of this._postProcesses)
              if (XV && !XV.isReady()) return !1;
          return super.isReady(VV)
        }
        _initCache() {
          super._initCache(), this._cache.position = new SV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new SV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(VV) {
          VV || super._updateCache(), this._cache.position.oB(this.position), this._cache.upVector.oB(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const XV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let PV = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === XV;
          if (!PV) return !1;
          const tV = this.QL();
          return this.mode === VV.PERSPECTIVE_CAMERA ? PV = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === tV.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (PV = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === tV.getRenderWidth() && this._cache.renderHeight === tV.getRenderHeight(), this.oblique && (PV = PV && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), PV
        }
        attachControl(VV, XV) {}
        detachControl(VV) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== VV.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let VV = 0; VV < this._postProcesses.length; VV++)
            if (null !== this._postProcesses[VV]) return this._postProcesses[VV];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const VV = this._getFirstPostProcess();
          VV && VV.markTextureDirty();
          for (let XV = 0, PV = this._rigCameras.length; XV < PV; XV++) {
            const VV = this._rigCameras[XV],
              PV = VV._rigPostProcess;
            if (PV) {
              "pass" === PV.getEffectName() && (VV.isIntermediate = 0 === this._postProcesses.length), VV._postProcesses = this._postProcesses.slice(0).concat(PV), PV.markTextureDirty()
            } else VV._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !VV.isReusable() && this._postProcesses.indexOf(VV) > -1 ? (jV.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == XV || XV < 0 ? this._postProcesses.push(VV) : null === this._postProcesses[XV] ? this._postProcesses[XV] = VV : this._postProcesses.splice(XV, 0, VV), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.NtV(), this._postProcesses.indexOf(VV))
        }
        detachPostProcess(VV) {
          const XV = this._postProcesses.indexOf(VV); - 1 !== XV && (this._postProcesses[XV] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.NtV(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return SV.b.Identity()
        }
        getViewMatrix(VV) {
          return !VV && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.xJ().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(VV) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== VV && (this._projectionMatrix = VV)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(XV) {
          if (this._doNotComputeProjectionMatrix || !XV && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const PV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = PV, this._refreshFrustumPlanes = !0;
          const tV = this.QL(),
            pV = this.xJ(),
            fV = tV.UfV;
          if (this.mode === VV.PERSPECTIVE_CAMERA) {
            let XV;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = tV.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), XV = pV.useRightHandedSystem ? SV.b.PerspectiveFovRHToRef : SV.b.PerspectiveFovLHToRef, XV(this.fov, tV.getAspectRatio(this), fV ? PV : this.minZ, fV ? this.minZ : PV, this._projectionMatrix, this.fovMode === VV.FOVMODE_VERTICAL_FIXED, tV.isNDCHalfZRange, this.projectionPlaneTilt, fV)
          } else {
            const VV = tV.getRenderWidth() / 2,
              XV = tV.getRenderHeight() / 2;
            pV.useRightHandedSystem ? this.oblique ? SV.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -XV, this.orthoTop ?? XV, fV ? PV : this.minZ, fV ? this.minZ : PV, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tV.isNDCHalfZRange) : SV.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -XV, this.orthoTop ?? XV, fV ? PV : this.minZ, fV ? this.minZ : PV, this._projectionMatrix, tV.isNDCHalfZRange) : this.oblique ? SV.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -XV, this.orthoTop ?? XV, fV ? PV : this.minZ, fV ? this.minZ : PV, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tV.isNDCHalfZRange) : SV.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -XV, this.orthoTop ?? XV, fV ? PV : this.minZ, fV ? this.minZ : PV, this._projectionMatrix, tV.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = tV.getRenderWidth(), this._cache.renderHeight = tV.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(VV) {
          return (this.radius || (this.target ? SV.o.Distance(this.position, this.target) : this.position.length())) + VV
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? kV.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = kV.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), XV && this.rigCameras.length > 0) {
            let XV = !1;
            for (const PV of this.rigCameras) PV._updateFrustumPlanes(), XV = XV || VV.isInFrustum(PV._frustumPlanes);
            return XV
          }
          return VV.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(VV) {
          return this._updateFrustumPlanes(), VV.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, cV.l)("Ray")
        }
        getForwardRayToRef(VV) {
          throw (0, cV.l)("Ray")
        }
        dispose(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.xJ().stopAnimation(this), this.xJ().removeCamera(this); this._rigCameras.length > 0;) {
            const VV = this._rigCameras.pop();
            VV && VV.dispose()
          }
          if (this._parentContainer) {
            const VV = this._parentContainer.cameras.indexOf(this);
            VV > -1 && this._parentContainer.cameras.splice(VV, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== VV.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let VV = this._postProcesses.length;
            for (; --VV >= 0;) {
              const XV = this._postProcesses[VV];
              XV && XV.dispose(this)
            }
          }
          let tV = this.customRenderTargets.length;
          for (; --tV >= 0;) this.customRenderTargets[tV].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.xJ().QL().releaseRenderPassId(this.renderPassId), super.dispose(XV, PV)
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
        setCameraRigMode(XV, PV) {
          if (this.cameraRigMode !== XV) {
            for (; this._rigCameras.length > 0;) {
              const VV = this._rigCameras.pop();
              VV && VV.dispose()
            }
            if (this.cameraRigMode = XV, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = PV.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== VV.RIG_MODE_NONE) {
              const VV = this.createRigCamera(this.name + "_L", 0);
              VV && (VV._isLeftCamera = !0);
              const XV = this.createRigCamera(this.name + "_R", 1);
              XV && (XV._isRightCamera = !0), VV && XV && (this._rigCameras.push(VV), this._rigCameras.push(XV))
            }
            this._setRigMode(PV), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(VV) {}
        _getVRProjectionMatrix() {
          return SV.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.QL().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(VV, XV) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[VV] = XV, "interaxialDistance" === VV && (this._cameraRigParams.stereoHalfAngle = XV / .0637 * (Math.PI / 180))
        }
        createRigCamera(VV, XV) {
          return null
        }
        _updateRigCameras() {
          for (let VV = 0; VV < this._rigCameras.length; VV++) this._rigCameras[VV].minZ = this.minZ, this._rigCameras[VV].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[VV].fov = this.fov, this._rigCameras[VV].upVector.oB(this.upVector);
          this.cameraRigMode === VV.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const VV = TV.b.Serialize(this);
          return VV.uniqueId = this.uniqueId, VV.type = this.getClassName(), this.parent && this.parent._serializeAsParent(VV), this.inputs && this.inputs.serialize(VV), TV.b.AppendSerializedAnimations(this, VV), VV.Lw = this.serializeAnimationRanges(), VV.isEnabled = this.isEnabled(), VV
        }
        clone(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tV = TV.b.Clone(VV.GetConstructorFromName(this.getClassName(), XV, this.xJ(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return tV.name = XV, tV.parent = PV, this.onClonedObservable.notifyObservers(tV), tV
        }
        SVV(VV) {
          const XV = SV.o.Zero();
          return this.getDirectionToRef(VV, XV), XV
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(VV, XV) {
          SV.o.TransformNormalToRef(VV, this.getWorldMatrix(), XV)
        }
        static GetConstructorFromName(XV, PV, tV) {
          let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const IV = gV.e.Construct(XV, PV, tV, {
            interaxial_distance: pV,
            isStereoscopicSideBySide: fV
          });
          return IV || (() => VV._CreateDefaultParsedCamera(PV, tV))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let VV = this.xJ().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (VV *= -1), VV
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(aV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, pV.G)("position")], PV = [(0, pV.G)("upVector")], ZV = [(0, pV.K)()], wV = [(0, pV.K)()], nV = [(0, pV.K)()], eV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.K)()], EV = [(0, pV.K)()], OV = [(0, pV.K)()], FV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], dV = [(0, pV.K)()], (0, tV.j)(VV, null, ZV, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: VV => "orthoLeft" in VV,
            get: VV => VV.orthoLeft
          },
          metadata: fV
        }, null, iV), (0, tV.j)(VV, null, wV, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: VV => "orthoRight" in VV,
            get: VV => VV.orthoRight
          },
          metadata: fV
        }, null, iV), (0, tV.j)(VV, null, nV, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: VV => "orthoBottom" in VV,
            get: VV => VV.orthoBottom
          },
          metadata: fV
        }, null, iV), (0, tV.j)(VV, null, eV, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: VV => "orthoTop" in VV,
            get: VV => VV.orthoTop
          },
          metadata: fV
        }, null, iV), (0, tV.j)(VV, null, lV, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: VV => "inertia" in VV,
            get: VV => VV.inertia
          },
          metadata: fV
        }, null, iV), (0, tV.j)(VV, null, EV, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: VV => "mode" in VV,
            get: VV => VV.mode
          },
          metadata: fV
        }, null, iV), (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: VV => "_position" in VV,
            get: VV => VV._position,
            set: (VV, XV) => {
              VV._position = XV
            }
          },
          metadata: fV
        }, zV, uV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: VV => "_upVector" in VV,
            get: VV => VV._upVector,
            set: (VV, XV) => {
              VV._upVector = XV
            }
          },
          metadata: fV
        }, vV, DV), (0, tV.j)(null, null, sV, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: VV => "fov" in VV,
            get: VV => VV.fov,
            set: (VV, XV) => {
              VV.fov = XV
            }
          },
          metadata: fV
        }, BV, QV), (0, tV.j)(null, null, YV, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: VV => "projectionPlaneTilt" in VV,
            get: VV => VV.projectionPlaneTilt,
            set: (VV, XV) => {
              VV.projectionPlaneTilt = XV
            }
          },
          metadata: fV
        }, oV, hV), (0, tV.j)(null, null, UV, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: VV => "minZ" in VV,
            get: VV => VV.minZ,
            set: (VV, XV) => {
              VV.minZ = XV
            }
          },
          metadata: fV
        }, qV, GV), (0, tV.j)(null, null, CV, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: VV => "maxZ" in VV,
            get: VV => VV.maxZ,
            set: (VV, XV) => {
              VV.maxZ = XV
            }
          },
          metadata: fV
        }, JV, NV), (0, tV.j)(null, null, OV, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: VV => "layerMask" in VV,
            get: VV => VV.layerMask,
            set: (VV, XV) => {
              VV.layerMask = XV
            }
          },
          metadata: fV
        }, RV, MV), (0, tV.j)(null, null, FV, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "fovMode" in VV,
            get: VV => VV.fovMode,
            set: (VV, XV) => {
              VV.fovMode = XV
            }
          },
          metadata: fV
        }, AV, yV), (0, tV.j)(null, null, KV, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "cameraRigMode" in VV,
            get: VV => VV.cameraRigMode,
            set: (VV, XV) => {
              VV.cameraRigMode = XV
            }
          },
          metadata: fV
        }, xV, HV), (0, tV.j)(null, null, rV, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: VV => "interaxialDistance" in VV,
            get: VV => VV.interaxialDistance,
            set: (VV, XV) => {
              VV.interaxialDistance = XV
            }
          },
          metadata: fV
        }, mV, VX), (0, tV.j)(null, null, WV, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: VV => "isStereoscopicSideBySide" in VV,
            get: VV => VV.isStereoscopicSideBySide,
            set: (VV, XV) => {
              VV.isStereoscopicSideBySide = XV
            }
          },
          metadata: fV
        }, XX, PX), (0, tV.j)(null, null, dV, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: VV => "ignoreCameraMaxZ" in VV,
            get: VV => VV.ignoreCameraMaxZ,
            set: (VV, XV) => {
              VV.ignoreCameraMaxZ = XV
            }
          },
          metadata: fV
        }, tX, pX), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV._CreateDefaultParsedCamera = (VV, XV) => {
        throw (0, cV.l)("UniversalCamera")
      }, VV.PERSPECTIVE_CAMERA = 0, VV.ORTHOGRAPHIC_CAMERA = 1, VV.FOVMODE_VERTICAL_FIXED = 0, VV.FOVMODE_HORIZONTAL_FIXED = 1, VV.RIG_MODE_NONE = 0, VV.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, VV.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, VV.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, VV.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, VV.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, VV.RIG_MODE_VR = 20, VV.RIG_MODE_CUSTOM = 22, VV.ForceAttachControlToAlwaysPreventDefault = !1, VV
    })();

    function nV(VV, XV) {
      const PV = VV.type,
        tV = wV.GetConstructorFromName(PV, VV.name, XV, VV.interaxial_distance, VV.isStereoscopicSideBySide),
        pV = TV.b.Parse(tV, VV, XV);
      if (void 0 !== VV.parentId && (pV._waitingParentId = VV.parentId), void 0 !== VV.parentInstanceIndex && (pV._waitingParentInstanceIndex = VV.parentInstanceIndex), pV.inputs && (pV.inputs.parse(VV), pV._setupInputs()), VV.upVector && (pV.upVector = SV.o.FromArray(VV.upVector)), pV.setPosition && (pV.position.IPV(0, 0, 0), pV.setPosition(SV.o.FromArray(VV.position))), VV.target && pV.setTarget && pV.setTarget(SV.o.FromArray(VV.target)), VV.cameraRigMode) {
        const XV = VV.interaxial_distance ? {
          interaxialDistance: VV.interaxial_distance
        } : {};
        pV.setCameraRigMode(VV.cameraRigMode, XV)
      }
      if (VV.animations) {
        for (let XV = 0; XV < VV.animations.length; XV++) {
          const PV = VV.animations[XV],
            tV = (0, ZV.d)("BABYLON.Animation");
          tV && pV.animations.push(tV.Parse(PV))
        }
        gV.e.ParseAnimationRanges(pV, VV, XV)
      }
      return VV.autoAnimate && XV.beginAnimation(pV, VV.autoAnimateFrom, VV.autoAnimateTo, VV.autoAnimateLoop, VV.autoAnimateSpeed || 1), void 0 !== VV.isEnabled && pV.bC(VV.isEnabled), pV
    }
    let eV = !1;

    function sV() {
      eV || (eV = !0, wV.Parse = nV)
    }
  },
  43560: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV) {
        this._cameraPosition = XV, this._behavior = PV, this.activeInput = !1, this.speed = 1, this.B5 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new tV.o, this.rotationAccumulatedPixels = new tV.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = tV.o.Zero(), this.rotationDeltaCurrentFrame = tV.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new tV.o, this.referenceFrameRate = 60, this._rotationVelocity = new tV.o, this._prevFrameTimeMs = 0, this._scene = VV
      }
      computeCurrentFrameDeltas() {
        const VV = this._scene.QL().getDeltaTime(),
          XV = this._getEffectiveDeltaMs(VV);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.KXV(0), this.rotationDeltaCurrentFrame.KXV(0), this.zoomDeltaCurrentFrame = 0, void(VV > 0 && (this._prevFrameTimeMs = VV));
        this.panDeltaCurrentFrame.KXV(0), this.rotationDeltaCurrentFrame.KXV(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.IPV(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * XV, this.panDeltaCurrentFrame), this._rotationVelocity.IPV(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.IPV(this._rotationVelocity.x * this.speed * this.rotationXSpeed * XV, this._rotationVelocity.y * this.speed * this.rotationYSpeed * XV, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.B5 * this._zoomSpeedMultiplier) * XV, VV > 0 && (this._prevFrameTimeMs = VV), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.KXV(0), this.rotationAccumulatedPixels.KXV(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.KXV(0), this.rotationAccumulatedPixels.KXV(0)
      }
      resetPanVelocity() {
        this._panVelocity.KXV(0), this.panAccumulatedPixels.KXV(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(VV) {
        const XV = this._scene.QL().getDeltaTime(),
          PV = this._getEffectiveDeltaMs(XV),
          tV = 1e3 / this.referenceFrameRate;
        return Math.pow(VV, PV / tV)
      }
      getFrameIndependentInputScale(VV) {
        const XV = 1 - VV;
        if (XV <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(VV)) / XV
      }
      _getEffectiveDeltaMs(VV) {
        return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(VV, XV, PV) {
        let tV = VV;
        const pV = this._scene.QL().getDeltaTime(),
          fV = this._getEffectiveDeltaMs(pV);
        if (0 === fV) return tV;
        const IV = this.getFrameIndependentDecay(PV);
        if (tV *= IV, 0 !== XV || this.activeInput) {
          const VV = 1 - PV;
          tV += XV / fV * (VV > 0 ? (1 - IV) / VV : 1)
        } else Math.abs(tV) < 1e-6 && (tV = 0);
        return tV
      }
    }
  },
  43563: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV, XV) {
        this.inputMap = [], this.handlers = VV, this._createDefaultEntries = XV, this.resetInputMap()
      }
      resolveInteraction(VV, XV) {
        for (const PV of this.inputMap)
          if (PV.source === VV && this._entryMatches(PV, XV)) return PV;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(VV, XV, PV) {
        const tV = this.inputMap;
        for (let pV = 0; pV < tV.length; pV++) {
          const fV = tV[pV];
          if (fV.source === VV && fV.interaction === XV && this._entryConditionsMatch(fV, PV)) return fV
        }
      }
      getEntries(VV, XV, PV) {
        const tV = [],
          pV = this.inputMap;
        for (let fV = 0; fV < pV.length; fV++) {
          const IV = pV[fV];
          IV.source === VV && IV.interaction === XV && this._entryConditionsMatch(IV, PV) && tV.push(IV)
        }
        return tV
      }
      addEntry(VV) {
        const XV = this._entrySpecificity(VV);
        let PV = this.inputMap.length;
        for (let tV = 0; tV < this.inputMap.length; tV++)
          if (this._entrySpecificity(this.inputMap[tV]) < XV) {
            PV = tV;
            break
          } this.inputMap.splice(PV, 0, VV)
      }
      setInteraction(VV, XV, PV) {
        const tV = this.resolveInteraction(VV, XV);
        return tV && this._entryCoversAllConditionsOf(tV, XV) ? (tV.interaction = PV, !0) : (this.addEntry({
          source: VV,
          ...XV ?? {},
          interaction: PV
        }), !0)
      }
      _entryCoversAllConditionsOf(VV, XV) {
        if (!XV) return !0;
        const PV = VV;
        for (const tV of Object.keys(XV)) {
          const VV = XV[tV];
          if (void 0 !== VV)
            if ("modifiers" === tV) {
              const XV = PV.modifiers ?? {};
              for (const PV of Object.keys(VV))
                if (void 0 !== VV[PV] && void 0 === XV[PV]) return !1
            } else if (void 0 === PV[tV]) return !1
        }
        return !0
      }
      setInteractions(VV, XV, PV) {
        let tV = 0;
        const pV = this.inputMap;
        for (let fV = 0; fV < pV.length; fV++) {
          const IV = pV[fV];
          IV.source === VV && this._entryMatches(IV, XV) && (IV.interaction = PV, tV++)
        }
        return tV
      }
      _entryMatches(VV, XV) {
        switch (VV.source) {
          case "pointer":
            return (void 0 === VV.button || VV.button === XV?.button) && this._matchModifiers(VV.modifiers, XV?.modifiers);
          case "wheel":
            return this._matchModifiers(VV.modifiers, XV?.modifiers);
          case "touch":
            return void 0 === VV.touchCount || VV.touchCount === XV?.touchCount;
          case "keyboard":
            return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(XV?.key ?? -1) : VV.key === XV?.key)) && this._matchModifiers(VV.modifiers, XV?.modifiers)
        }
      }
      _entryConditionsMatch(VV, XV) {
        if (!XV) return !0;
        switch (VV.source) {
          case "pointer":
            return (!("button" in XV) || VV.button === XV.button) && (!("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers));
          case "wheel":
            return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers);
          case "touch":
            return !("touchCount" in XV) || VV.touchCount === XV.touchCount;
          case "keyboard":
            if ("key" in XV) {
              if (void 0 === VV.key) return void 0 === XV.key;
              if (void 0 === XV.key || (Array.isArray(VV.key) ? -1 === VV.key.indexOf(XV.key) : VV.key !== XV.key)) return !1
            }
            return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers)
        }
      }
      _entrySpecificity(VV) {
        let XV = 0;
        return "button" in VV && void 0 !== VV.button && XV++, "key" in VV && void 0 !== VV.key && XV++, "touchCount" in VV && void 0 !== VV.touchCount && XV++, "modifiers" in VV && VV.modifiers && XV++, XV
      }
      _matchModifiers(VV, XV) {
        return !VV || (void 0 === VV.ctrl || VV.ctrl === (XV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (XV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (XV?.alt ?? !1)))
      }
      _entryModifiersMatch(VV, XV) {
        if (!XV) return !VV;
        return void 0 !== XV.ctrl || void 0 !== XV.shift || void 0 !== XV.alt ? (void 0 === XV.ctrl || VV?.ctrl === XV.ctrl) && ((void 0 === XV.shift || VV?.shift === XV.shift) && (void 0 === XV.alt || VV?.alt === XV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && void 0 === VV.alt
      }
    }
  },
  43542: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => nV,
      h: () => TV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43544),
      IV = PV(39969),
      SV = PV(39975),
      gV = PV(43552),
      jV = PV(43549),
      ZV = PV(43560),
      cV = PV(43563);
    class bV extends ZV.b {
      constructor(VV, XV, PV) {
        super(VV, XV, PV), this.input = new cV.c({
          translate: (VV, XV, PV) => {
            this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += XV, this.panAccumulatedPixels.z += PV
          },
          rotate: (VV, XV) => {
            this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += XV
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
    const kV = IV.b.Zero(),
      LV = IV.f.Identity();
    let TV = (() => {
        var VV;
        let XV, PV, jV, ZV, cV = fV.e,
          TV = [],
          wV = [],
          nV = [],
          eV = [],
          sV = [],
          YV = [],
          UV = [],
          CV = [];
        return VV = class extends cV {
          get inertia() {
            return this._targetInertia
          }
          set inertia(VV) {
            this._targetInertia = VV, this.movement && (this.movement.panInertia = VV, this.movement.rotationInertia = VV)
          }
          constructor(VV, XV, PV) {
            super(VV, XV, PV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new IV.o(0, 0, 0), this.cameraRotation = new IV.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, tV.k)(this, TV, !1), this.rotation = ((0, tV.k)(this, wV), (0, tV.k)(this, nV, void 0)), this.rotationQuaternion = (0, tV.k)(this, eV), this.speed = (0, tV.k)(this, sV, 2), this.noRotationConstraint = ((0, tV.k)(this, YV), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = SV.e, this._rotationEpsilon = SV.e, this.lockedTarget = (0, tV.k)(this, UV, null), this._currentTarget = ((0, tV.k)(this, CV), IV.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = IV.b.Zero(), this._cameraTransformMatrix = IV.b.Zero(), this._cameraRotationMatrix = IV.b.Zero(), this._transformedReferencePoint = IV.o.Zero(), this._deferredPositionUpdate = new IV.o, this._deferredRotationQuaternionUpdate = new IV.f, this._deferredRotationUpdate = new IV.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = IV.o.Forward(this.xJ().useRightHandedSystem), this.rotation = new IV.o(0, this.xJ().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new bV(this.xJ(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(VV) {
            this.getWorldMatrix();
            const XV = IV.l.hL[0],
              PV = IV.l.hL[1];
            return PV.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(PV, XV), XV.scaleInPlace(VV), this.globalPosition.add(XV)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const VV = this.lockedTarget;
              VV.computeWorldMatrix().getTranslationToRef(VV.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.IPV(0, 0, 0), this.cameraRotation.IPV(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new IV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new IV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new IV.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(VV) {
            VV || super._updateCache();
            const XV = this._getLockedTargetPosition();
            XV ? this._cache.lockedTarget ? this._cache.lockedTarget.oB(XV) : this._cache.lockedTarget = XV.clone() : this._cache.lockedTarget = null, this._cache.rotation.oB(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.oB(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const VV = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(VV) : !VV) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const VV = this.QL();
            return this.speed * Math.sqrt(VV.getDeltaTime() / (100 * VV.getFps()))
          }
          setTarget(VV) {
            this.upVector.normalize(), this._initialFocalDistance = VV.subtract(this.position).length(), this.position.z === VV.z && (this.position.z += SV.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.xJ().useRightHandedSystem ? IV.b.LookAtRHToRef(this.position, VV, IV.o.UpReadOnly, kV) : IV.b.LookAtLHToRef(this.position, VV, IV.o.UpReadOnly, kV), kV.invert();
            const XV = this.rotationQuaternion || LV;
            IV.f.FromRotationMatrixToRef(kV, XV), XV.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(VV) {
            this.setTarget(VV)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(IV.l.Matrix[0]), IV.o.TransformNormalToRef(this.cameraDirection, IV.l.Matrix[0], IV.l.hL[0]), this._deferredPositionUpdate.addInPlace(IV.l.hL[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.oB(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.oB(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const VV = this.movement,
              XV = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            VV.panAccumulatedPixels.addInPlace(this.cameraDirection), VV.rotationAccumulatedPixels.x += this.cameraRotation.x, VV.rotationAccumulatedPixels.y += this.cameraRotation.y, VV.computeCurrentFrameDeltas(), this.cameraDirection.oB(VV.panDeltaCurrentFrame), this.cameraRotation.set(VV.rotationDeltaCurrentFrame.x, VV.rotationDeltaCurrentFrame.y);
            const PV = this.speed * this._panningEpsilon;
            !XV && Math.abs(this.cameraDirection.x) < PV && Math.abs(this.cameraDirection.y) < PV && Math.abs(this.cameraDirection.z) < PV && (this.cameraDirection.KXV(0), VV.resetPanVelocity());
            const tV = this.invertRotation ? -this.inverseRotationSpeed : 1,
              pV = this._decideIfNeedsToMove(),
              fV = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.oB(this.rotation), this._deferredPositionUpdate.oB(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.oB(this.rotationQuaternion), pV && this._updatePosition(), fV) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * tV, this._deferredRotationUpdate.y += this.cameraRotation.y * tV, !this.noRotationConstraint) {
                const VV = 1.570796;
                this._deferredRotationUpdate.x > VV && (this._deferredRotationUpdate.x = VV), this._deferredRotationUpdate.x < -VV && (this._deferredRotationUpdate.x = -VV)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.oB(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (IV.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.oB(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.KXV(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : IV.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return IV.o.TransformNormalToRef(IV.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), IV.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? gV.b.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (IV.f.FromEulerVectorToRef(this.rotation, LV), gV.b.Y.rotateByQuaternionToRef(LV, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(VV, XV, PV) {
            if (this.xJ().useRightHandedSystem ? IV.b.LookAtRHToRef(VV, XV, PV, this._viewMatrix) : IV.b.LookAtLHToRef(VV, XV, PV, this._viewMatrix), this.parent) {
              const VV = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(VV, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(XV, PV) {
            if (this.cameraRigMode !== fV.e.RIG_MODE_NONE) {
              const PV = new VV(XV, this.position.clone(), this.xJ());
              return PV.isRigCamera = !0, PV.rigParent = this, this.cameraRigMode === fV.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new IV.f), PV._cameraRigParams = {}, PV.rotationQuaternion = new IV.f), PV.mode = this.mode, PV.orthoLeft = this.orthoLeft, PV.orthoRight = this.orthoRight, PV.orthoTop = this.orthoTop, PV.orthoBottom = this.orthoBottom, PV
            }
            return null
          }
          _updateRigCameras() {
            const VV = this._rigCameras[0],
              XV = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case fV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case fV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case fV.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const PV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  tV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * PV, VV), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * tV, XV);
                break
              }
              case fV.e.RIG_MODE_VR:
                VV.rotationQuaternion && XV.rotationQuaternion && this.rotationQuaternion ? (VV.rotationQuaternion.oB(this.rotationQuaternion), XV.rotationQuaternion.oB(this.rotationQuaternion)) : (VV.rotation.oB(this.rotation), XV.rotation.oB(this.rotation)), VV.position.oB(this.position), XV.position.oB(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(XV, PV) {
            this.getTarget().subtractToRef(this.position, VV._TargetFocalPoint), VV._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const tV = VV._TargetFocalPoint.addInPlace(this.position);
            IV.b.TranslationToRef(-tV.x, -tV.y, -tV.z, VV._TargetTransformMatrix), VV._TargetTransformMatrix.multiplyToRef(IV.b.RotationAxis(PV.upVector, XV), VV._RigCamTransformMatrix), IV.b.TranslationToRef(tV.x, tV.y, tV.z, VV._TargetTransformMatrix), VV._RigCamTransformMatrix.multiplyToRef(VV._TargetTransformMatrix, VV._RigCamTransformMatrix), IV.o.TransformCoordinatesToRef(this.position, VV._RigCamTransformMatrix, PV.position), PV.setTarget(tV)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(cV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.G)()], jV = [(0, pV.K)()], ZV = [(0, pV.z)("lockedTargetId")], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: VV => "updateUpVectorFromRotation" in VV,
              get: VV => VV.updateUpVectorFromRotation,
              set: (VV, XV) => {
                VV.updateUpVectorFromRotation = XV
              }
            },
            metadata: fV
          }, TV, wV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: VV => "rotation" in VV,
              get: VV => VV.rotation,
              set: (VV, XV) => {
                VV.rotation = XV
              }
            },
            metadata: fV
          }, nV, eV), (0, tV.j)(null, null, jV, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: VV => "speed" in VV,
              get: VV => VV.speed,
              set: (VV, XV) => {
                VV.speed = XV
              }
            },
            metadata: fV
          }, sV, YV), (0, tV.j)(null, null, ZV, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: VV => "lockedTarget" in VV,
              get: VV => VV.lockedTarget,
              set: (VV, XV) => {
                VV.lockedTarget = XV
              }
            },
            metadata: fV
          }, UV, CV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV._RigCamTransformMatrix = new IV.b, VV._TargetTransformMatrix = new IV.b, VV._TargetFocalPoint = new IV.o, VV
      })(),
      wV = !1;

    function nV() {
      wV || (wV = !0, jV.e.AddNodeConstructor("TargetCamera", ((VV, XV) => () => new TV(VV, IV.o.Zero(), XV))))
    }
  },
  43291: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(43238);
    let pV = !1;

    function fV() {
      pV || (pV = !0, tV.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, tV.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, tV.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, tV.d.prototype.getAspectRatio = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = VV.viewport;
        return this.getRenderWidth(XV) * PV.width / (this.getRenderHeight(XV) * PV.height)
      }, tV.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, tV.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43372: (VV, XV, PV) => {
    var tV = PV(43238),
      pV = PV(43377);
    let fV = !1;
    fV || (fV = !0, (0, pV.s)(), tV.d.prototype._loadFileAsync = async function(VV, XV, PV) {
      return await new Promise(((tV, pV) => {
        this._loadFile(VV, (VV => {
          tV(VV)
        }), void 0, XV, PV, ((VV, XV) => {
          pV(XV)
        }))
      }))
    })
  },
  43366: (VV, XV, PV) => {
    (0, PV(43296).c)()
  },
  43296: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(43238);
    let pV = !1;

    function fV() {
      pV || (pV = !0, tV.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, tV.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, tV.d.prototype.createRenderPassId = function(VV) {
        const XV = ++tV.d._RenderPassIdCounter;
        return this._renderPassNames[XV] = VV ?? "NONAME", XV
      }, tV.d.prototype.releaseRenderPassId = function(VV) {
        this._renderPassNames[VV] = void 0;
        for (let XV = 0; XV < this.scenes.length; ++XV) {
          const PV = this.scenes[XV];
          for (let XV = 0; XV < PV.meshes.length; ++XV) {
            const tV = PV.meshes[XV];
            if (tV._releaseRenderPassId(VV), tV.YF)
              for (let XV = 0; XV < tV.YF.length; ++XV) {
                tV.YF[XV]._removeDrawWrapper(VV)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(VV)
      })
    }
  },
  43418: (VV, XV, PV) => {
    var tV = PV(43426),
      pV = PV(43238);
    let fV = !1;
    fV || (fV = !0, pV.d.GetCompatibleTextureLoader = tV.c)
  },
  43298: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(43178);
    let pV = !1;

    function fV() {
      pV || (pV = !0, tV.ThinEngine.prototype.setAlphaMode = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[PV] === VV) {
          if (!XV) {
            const XV = 0 === VV;
            this.depthCullingState.depthMask !== XV && (this.depthCullingState.depthMask = XV)
          }
          return
        }
        const tV = 0 === VV;
        this._alphaState.setAlphaBlend(!tV, PV), this._alphaState.setAlphaMode(VV, PV), XV || (this.depthCullingState.depthMask = tV), this._alphaMode[PV] = VV
      })
    }
  },
  43309: (VV, XV, PV) => {
    var tV = PV(43171),
      pV = PV(41666),
      fV = PV(43178),
      IV = PV(43311),
      SV = PV(43282);
    class gV extends IV.e {
      setDepthStencilTexture(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(VV, XV), !VV) return;
        const PV = this._engine,
          tV = this._context,
          pV = VV._hardwareTexture;
        if (pV && VV._autoMSAAManagement && this._MSAAFramebuffer) {
          const XV = PV._currentFramebuffer;
          PV._bindUnboundFramebuffer(this._MSAAFramebuffer), tV.framebufferRenderbuffer(tV.FRAMEBUFFER, (0, SV.d)(VV.format) ? tV.DEPTH_STENCIL_ATTACHMENT : tV.DEPTH_ATTACHMENT, tV.RENDERBUFFER, pV.getMSAARenderBuffer()), PV._bindUnboundFramebuffer(XV)
        }
      }
      constructor(VV, XV, PV, tV, pV) {
        super(VV, XV, PV, tV), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = pV
      }
      _cloneRenderTargetWrapper() {
        let VV;
        return this._colorTextureArray && this._depthStencilTextureArray ? (VV = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), VV.texture.isReady = !0) : VV = super._cloneRenderTargetWrapper(), VV
      }
      _swapRenderTargetWrapper(VV) {
        super._swapRenderTargetWrapper(VV), VV._framebuffer = this._framebuffer, VV._depthStencilBuffer = this._depthStencilBuffer, VV._MSAAFramebuffer = this._MSAAFramebuffer, VV._colorTextureArray = this._colorTextureArray, VV._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const VV = this._engine,
            XV = VV._currentFramebuffer,
            PV = this._context;
          VV._bindUnboundFramebuffer(this._framebuffer), PV.framebufferRenderbuffer(PV.FRAMEBUFFER, PV.DEPTH_STENCIL_ATTACHMENT, PV.RENDERBUFFER, null), PV.framebufferRenderbuffer(PV.FRAMEBUFFER, PV.DEPTH_ATTACHMENT, PV.RENDERBUFFER, null), PV.framebufferRenderbuffer(PV.FRAMEBUFFER, PV.STENCIL_ATTACHMENT, PV.RENDERBUFFER, null), VV._bindUnboundFramebuffer(XV), PV.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(VV, XV, PV, tV, pV, fV)
      }
      shareDepth(VV) {
        super.shareDepth(VV);
        const XV = this._context,
          PV = this._depthStencilBuffer,
          tV = VV._MSAAFramebuffer || VV._framebuffer,
          pV = this._engine;
        VV._depthStencilBuffer && VV._depthStencilBuffer !== PV && XV.deleteRenderbuffer(VV._depthStencilBuffer), VV._depthStencilBuffer = PV;
        const fV = VV._generateStencilBuffer ? XV.DEPTH_STENCIL_ATTACHMENT : XV.DEPTH_ATTACHMENT;
        pV._bindUnboundFramebuffer(tV), XV.framebufferRenderbuffer(XV.FRAMEBUFFER, fV, XV.RENDERBUFFER, PV), pV._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const pV = VV._hardwareTexture;
        if (!pV) return;
        const fV = this._framebuffer,
          IV = this._engine,
          SV = IV._currentFramebuffer;
        let gV;
        if (IV._bindUnboundFramebuffer(fV), IV.LT > 1) {
          const fV = this._context;
          gV = fV["COLOR_ATTACHMENT" + XV], VV.is2DArray || VV.is3D ? (PV = PV ?? this.layerIndices?.[XV] ?? 0, fV.framebufferTextureLayer(fV.FRAMEBUFFER, gV, pV.underlyingResource, tV, PV)) : VV.isCube ? (PV = PV ?? this.faceIndices?.[XV] ?? 0, fV.framebufferTexture2D(fV.FRAMEBUFFER, gV, fV.TEXTURE_CUBE_MAP_POSITIVE_X + PV, pV.underlyingResource, tV)) : fV.framebufferTexture2D(fV.FRAMEBUFFER, gV, fV.TEXTURE_2D, pV.underlyingResource, tV)
        } else {
          const VV = this._context;
          gV = VV["COLOR_ATTACHMENT" + XV + "_WEBGL"];
          const fV = void 0 !== PV ? VV.TEXTURE_CUBE_MAP_POSITIVE_X + PV : VV.TEXTURE_2D;
          VV.framebufferTexture2D(VV.FRAMEBUFFER, gV, fV, pV.underlyingResource, tV)
        }
        if (VV._autoMSAAManagement && this._MSAAFramebuffer) {
          const VV = this._context;
          IV._bindUnboundFramebuffer(this._MSAAFramebuffer), VV.framebufferRenderbuffer(VV.FRAMEBUFFER, gV, VV.RENDERBUFFER, pV.getMSAARenderBuffer())
        }
        IV._bindUnboundFramebuffer(SV)
      }
      setTexture(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(VV, XV, PV), this._bindTextureRenderTarget(VV, XV)
      }
      setLayerAndFaceIndices(VV, XV) {
        if (super.setLayerAndFaceIndices(VV, XV), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const PV = this._attachments?.length ?? this.textures.length;
        for (let tV = 0; tV < PV; tV++) {
          const VV = this.textures[tV];
          VV && (VV.is2DArray || VV.is3D ? this._bindTextureRenderTarget(VV, tV, this.layerIndices[tV]) : VV.isCube ? this._bindTextureRenderTarget(VV, tV, this.faceIndices[tV]) : this._bindTextureRenderTarget(VV, tV))
        }
      }
      setLayerAndFaceIndex() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(VV, XV, PV), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const tV = this.textures[VV];
        tV.is2DArray || tV.is3D ? this._bindTextureRenderTarget(this.textures[VV], VV, this.layerIndices[VV]) : tV.isCube && this._bindTextureRenderTarget(this.textures[VV], VV, this.faceIndices[VV])
      }
      resolveMSAATextures() {
        const VV = this._engine,
          XV = VV._currentFramebuffer;
        VV._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), VV._bindUnboundFramebuffer(XV)
      }
      dispose() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const XV = this._context;
        VV || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (XV.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (XV.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (XV.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(VV)
      }
    }
    let jV = !1;
    jV || (jV = !0, fV.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(VV, XV, PV) {
      const tV = new gV(VV, XV, PV, this, this._gl);
      return this._renderTargetWrapperCache.push(tV), tV
    }, fV.ThinEngine.prototype.createRenderTargetTexture = function(VV, XV) {
      const PV = this._createHardwareRenderTargetWrapper(!1, !1, VV);
      let tV, pV, fV = !0,
        IV = !1,
        SV = !1,
        gV = 1;
      void 0 !== XV && "object" === typeof XV && (fV = XV.generateDepthBuffer ?? !0, IV = !!XV.generateStencilBuffer, SV = !!XV.noColorAttachment, tV = XV.colorAttachment, gV = XV.samples ?? 1, pV = XV.label);
      const jV = tV || (SV ? null : this._createInternalTexture(VV, XV, !0, 5)),
        ZV = VV.width || VV,
        cV = VV.height || VV,
        bV = this._currentFramebuffer,
        kV = this._gl,
        LV = kV.createFramebuffer();
      if (this._bindUnboundFramebuffer(LV), PV._depthStencilBuffer = this._setupFramebufferDepthAttachments(IV, fV, ZV, cV), !jV || jV.is2DArray || jV.is3D || kV.framebufferTexture2D(kV.FRAMEBUFFER, kV.COLOR_ATTACHMENT0, kV.TEXTURE_2D, jV._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(bV), PV.label = pV ?? "RenderTargetWrapper", PV._framebuffer = LV, PV._generateDepthBuffer = fV, PV._generateStencilBuffer = IV, PV.setTextures(jV), tV) {
        if (PV._samples = tV.samples, tV.samples > 1) {
          const VV = tV._hardwareTexture.getMSAARenderBuffer(0);
          PV._MSAAFramebuffer = kV.createFramebuffer(), this._bindUnboundFramebuffer(PV._MSAAFramebuffer), kV.framebufferRenderbuffer(kV.FRAMEBUFFER, kV.COLOR_ATTACHMENT0, kV.RENDERBUFFER, VV), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(PV, gV);
      return PV
    }, fV.ThinEngine.prototype._createDepthStencilTexture = function(VV, XV, PV) {
      const fV = this._gl,
        IV = VV.layers || 0,
        gV = VV.depth || 0;
      let jV = fV.TEXTURE_2D;
      0 !== IV ? jV = fV.TEXTURE_2D_ARRAY : 0 !== gV && (jV = fV.TEXTURE_3D);
      const ZV = new tV.e(this, 12);
      if (ZV.label = XV.label, !this._caps.depthTextureExtension) return pV.d.Error("Depth texture is not supported by your browser or hardware."), ZV;
      const cV = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...XV
      };
      if (this._bindTextureDirectly(jV, ZV, !0), this._setupDepthStencilTexture(ZV, VV, 0 !== cV.comparisonFunction && cV.bilinearFiltering, cV.comparisonFunction, cV.samples), void 0 !== cV.depthTextureFormat) {
        if (15 !== cV.depthTextureFormat && 16 !== cV.depthTextureFormat && 17 !== cV.depthTextureFormat && 13 !== cV.depthTextureFormat && 14 !== cV.depthTextureFormat && 18 !== cV.depthTextureFormat) return pV.d.Error(`Depth texture ${cV.depthTextureFormat} format is not supported.`), ZV;
        ZV.format = cV.depthTextureFormat
      } else ZV.format = cV.generateStencil ? 13 : 16;
      const bV = (0, SV.d)(ZV.format),
        kV = this._getWebGLTextureTypeFromDepthTextureFormat(ZV.format),
        LV = bV ? fV.DEPTH_STENCIL : fV.DEPTH_COMPONENT,
        TV = this._getInternalFormatFromDepthTextureFormat(ZV.format, !0, bV);
      return ZV.is2DArray ? fV.texImage3D(jV, 0, TV, ZV.width, ZV.height, IV, 0, LV, kV, null) : ZV.is3D ? fV.texImage3D(jV, 0, TV, ZV.width, ZV.height, gV, 0, LV, kV, null) : fV.texImage2D(jV, 0, TV, ZV.width, ZV.height, 0, LV, kV, null), this._bindTextureDirectly(jV, null), this._internalTexturesCache.push(ZV), PV._depthStencilBuffer && (fV.deleteRenderbuffer(PV._depthStencilBuffer), PV._depthStencilBuffer = null), this._bindUnboundFramebuffer(PV._MSAAFramebuffer ?? PV._framebuffer), PV._generateStencilBuffer = bV, PV._depthStencilTextureWithStencil = bV, PV._depthStencilBuffer = this._setupFramebufferDepthAttachments(PV._generateStencilBuffer, PV._generateDepthBuffer, PV.width, PV.height, PV.samples, ZV.format), this._bindUnboundFramebuffer(null), ZV
    }, fV.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(VV, XV) {
      if (this.LT < 2 || !VV) return 1;
      if (VV.samples === XV) return XV;
      const PV = this._gl;
      XV = Math.min(XV, this.getCaps().maxMSAASamples), VV._depthStencilBuffer && (PV.deleteRenderbuffer(VV._depthStencilBuffer), VV._depthStencilBuffer = null), VV._MSAAFramebuffer && (PV.deleteFramebuffer(VV._MSAAFramebuffer), VV._MSAAFramebuffer = null);
      const tV = VV.texture?._hardwareTexture;
      if (tV?.releaseMSAARenderBuffers(), VV.texture && XV > 1 && "function" === typeof PV.renderbufferStorageMultisample) {
        const pV = PV.createFramebuffer();
        if (!pV) throw new Error("Unable to create multi sampled framebuffer");
        VV._MSAAFramebuffer = pV, this._bindUnboundFramebuffer(VV._MSAAFramebuffer);
        const fV = this._createRenderBuffer(VV.texture.width, VV.texture.height, XV, -1, this._getRGBABufferInternalSizedFormat(VV.texture.type, VV.texture.format, VV.texture._useSRGBBuffer), PV.COLOR_ATTACHMENT0, !1);
        if (!fV) throw new Error("Unable to create multi sampled framebuffer");
        tV?.addMSAARenderBuffer(fV)
      }
      this._bindUnboundFramebuffer(VV._MSAAFramebuffer ?? VV._framebuffer), VV.texture && (VV.texture.samples = XV), VV._samples = XV;
      const pV = VV._depthStencilTexture ? VV._depthStencilTexture.format : void 0;
      return VV._depthStencilBuffer = this._setupFramebufferDepthAttachments(VV._generateStencilBuffer, VV._generateDepthBuffer, VV.width, VV.height, XV, pV), this._bindUnboundFramebuffer(null), XV
    }, fV.ThinEngine.prototype._setupDepthStencilTexture = function(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const fV = XV.width ?? XV,
        IV = XV.height ?? XV,
        SV = XV.layers || 0,
        gV = XV.depth || 0;
      VV.baseWidth = fV, VV.baseHeight = IV, VV.width = fV, VV.height = IV, VV.is2DArray = SV > 0, VV.depth = SV || gV, VV.isReady = !0, VV.samples = pV, VV.generateMipMaps = !1, VV.samplingMode = PV ? 2 : 1, VV.type = 0, VV._comparisonFunction = tV;
      const jV = this._gl,
        ZV = this._getTextureTarget(VV),
        cV = this._getSamplingParameters(VV.samplingMode, !1);
      jV.texParameteri(ZV, jV.TEXTURE_MAG_FILTER, cV.mag), jV.texParameteri(ZV, jV.TEXTURE_MIN_FILTER, cV.min), jV.texParameteri(ZV, jV.TEXTURE_WRAP_S, jV.CLAMP_TO_EDGE), jV.texParameteri(ZV, jV.TEXTURE_WRAP_T, jV.CLAMP_TO_EDGE), this.LT > 1 && (0 === tV ? (jV.texParameteri(ZV, jV.TEXTURE_COMPARE_FUNC, 515), jV.texParameteri(ZV, jV.TEXTURE_COMPARE_MODE, jV.NONE)) : (jV.texParameteri(ZV, jV.TEXTURE_COMPARE_FUNC, tV), jV.texParameteri(ZV, jV.TEXTURE_COMPARE_MODE, jV.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43156: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV.d
    });
    var tV = PV(43165);
    (0, PV(43298).d)();
    var pV = PV(43178);
    let fV = !1;
    ! function() {
      if (fV) return;
      fV = !0;
      const VV = new WeakMap,
        XV = new WeakMap,
        PV = new WeakMap,
        tV = new WeakMap;
      pV.ThinEngine.prototype.getAlphaToCoverage = function() {
        return VV.get(this) ?? !1
      }, pV.ThinEngine.prototype.setAlphaToCoverage = function(PV) {
        (VV.get(this) !== PV || this._gl && XV.get(this) !== this._gl) && (VV.set(this, PV), this._gl && (PV ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), XV.set(this, this._gl)))
      }, Object.defineProperty(pV.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (tV.get(this) !== this._gl && (PV.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), tV.set(this, this._gl)), PV.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var IV = PV(43171),
      SV = PV(41666),
      gV = PV(43274);
    let jV = !1;
    ! function() {
      function VV(VV, XV, PV, tV) {
        let pV, fV = 1;
        1 === tV ? pV = new Float32Array(XV * PV * 4) : 2 === tV ? (pV = new Uint16Array(XV * PV * 4), fV = 15360) : pV = 7 === tV ? new Uint32Array(XV * PV * 4) : new Uint8Array(XV * PV * 4);
        for (let IV = 0; IV < XV; IV++)
          for (let tV = 0; tV < PV; tV++) {
            const PV = 3 * (tV * XV + IV),
              SV = 4 * (tV * XV + IV);
            pV[SV + 0] = VV[PV + 0], pV[SV + 1] = VV[PV + 1], pV[SV + 2] = VV[PV + 2], pV[SV + 3] = fV
          }
        return pV
      }

      function XV(VV) {
        return function(XV, PV, tV, pV, fV, SV, gV, jV) {
          let ZV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            cV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const bV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            kV = VV ? 10 : 11,
            LV = new IV.e(this, kV);
          LV.baseWidth = PV, LV.baseHeight = tV, LV.baseDepth = pV, LV.width = PV, LV.height = tV, LV.depth = pV, LV.format = fV, LV.type = cV, LV.generateMipMaps = SV, LV.samplingMode = jV, VV ? LV.is3D = !0 : LV.is2DArray = !0, this._doNotHandleContextLost || (LV._bufferView = XV), VV ? this.updateRawTexture3D(LV, XV, fV, gV, ZV, cV) : this.updateRawTexture2DArray(LV, XV, fV, gV, ZV, cV), this._bindTextureDirectly(bV, LV, !0);
          const TV = this._getSamplingParameters(jV, SV);
          return this._gl.texParameteri(bV, this._gl.TEXTURE_MAG_FILTER, TV.mag), this._gl.texParameteri(bV, this._gl.TEXTURE_MIN_FILTER, TV.min), SV && this._gl.generateMipmap(bV), this._bindTextureDirectly(bV, null), this._internalTexturesCache.push(LV), LV
        }
      }

      function PV(VV) {
        return function(XV, PV, tV, pV) {
          let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const SV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            gV = this._getWebGLTextureType(IV),
            jV = this._getInternalFormat(tV),
            ZV = this._getRGBABufferInternalSizedFormat(IV, tV);
          this._bindTextureDirectly(SV, XV, !0), this._unpackFlipY(void 0 === pV || !!pV), this._doNotHandleContextLost || (XV._bufferView = PV, XV.format = tV, XV.invertY = pV, XV._compression = fV), XV.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), fV && PV ? this._gl.compressedTexImage3D(SV, 0, this.getCaps().s3tc[fV], XV.width, XV.height, XV.depth, 0, PV) : this._gl.texImage3D(SV, 0, ZV, XV.width, XV.height, XV.depth, 0, jV, gV, PV), XV.generateMipMaps && this._gl.generateMipmap(SV), this._bindTextureDirectly(SV, null), XV.isReady = !0
        }
      }
      jV || (jV = !0, pV.ThinEngine.prototype.updateRawTexture = function(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!VV) return;
        const SV = this._getRGBABufferInternalSizedFormat(fV, PV, IV),
          gV = this._getInternalFormat(PV),
          jV = this._getWebGLTextureType(fV);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, VV, !0), this._unpackFlipY(void 0 === tV || !!tV), this._doNotHandleContextLost || (VV._bufferView = XV, VV.format = PV, VV.type = fV, VV.invertY = tV, VV._compression = pV), VV.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), pV && XV ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[pV], VV.width, VV.height, 0, XV) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, SV, VV.width, VV.height, 0, gV, jV, XV), VV.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), VV.isReady = !0
      }, pV.ThinEngine.prototype.createRawTexture = function(VV, XV, PV, tV, pV, fV, SV) {
        let gV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          ZV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const cV = new IV.e(this, 3);
        cV.baseWidth = XV, cV.baseHeight = PV, cV.width = XV, cV.height = PV, cV.format = tV, cV.generateMipMaps = pV, cV.samplingMode = SV, cV.invertY = fV, cV._compression = gV, cV.type = jV, cV._useSRGBBuffer = this._getUseSRGBBuffer(ZV, !pV), this._doNotHandleContextLost || (cV._bufferView = VV), this.updateRawTexture(cV, VV, tV, fV, gV, jV, cV._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, cV, !0);
        const bV = this._getSamplingParameters(SV, pV);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, bV.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, bV.min), pV && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(cV), cV
      }, pV.ThinEngine.prototype.createRawCubeTexture = function(VV, XV, PV, tV, pV, fV, jV) {
        let ZV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const cV = this._gl,
          bV = new IV.e(this, 8);
        bV.isCube = !0, bV.format = PV, bV.type = tV, this._doNotHandleContextLost || (bV._bufferViewArray = VV);
        const kV = this._getWebGLTextureType(tV);
        let LV = this._getInternalFormat(PV);
        LV === cV.RGB && (LV = cV.RGBA), kV !== cV.FLOAT || this._caps.textureFloatLinearFiltering ? kV !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? kV !== cV.FLOAT || this._caps.textureFloatRender ? kV !== cV.HALF_FLOAT || this._caps.colorBufferFloat || (pV = !1, SV.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (pV = !1, SV.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (pV = !1, jV = 1, SV.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (pV = !1, jV = 1, SV.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const TV = XV,
          wV = TV;
        bV.width = TV, bV.height = wV, bV.invertY = fV, bV._compression = ZV;
        if (!this.needPOTTextures || (0, gV.d)(bV.width) && (0, gV.d)(bV.height) || (pV = !1), VV) this.updateRawCubeTexture(bV, VV, PV, tV, fV, ZV);
        else {
          const VV = this._getRGBABufferInternalSizedFormat(tV),
            XV = 0;
          this._bindTextureDirectly(cV.TEXTURE_CUBE_MAP, bV, !0);
          for (let PV = 0; PV < 6; PV++) ZV ? cV.compressedTexImage2D(cV.TEXTURE_CUBE_MAP_POSITIVE_X + PV, XV, this.getCaps().s3tc[ZV], bV.width, bV.height, 0, void 0) : cV.texImage2D(cV.TEXTURE_CUBE_MAP_POSITIVE_X + PV, XV, VV, bV.width, bV.height, 0, LV, kV, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, bV, !0), VV && pV && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const nV = this._getSamplingParameters(jV, pV);
        return cV.texParameteri(cV.TEXTURE_CUBE_MAP, cV.TEXTURE_MAG_FILTER, nV.mag), cV.texParameteri(cV.TEXTURE_CUBE_MAP, cV.TEXTURE_MIN_FILTER, nV.min), cV.texParameteri(cV.TEXTURE_CUBE_MAP, cV.TEXTURE_WRAP_S, cV.CLAMP_TO_EDGE), cV.texParameteri(cV.TEXTURE_CUBE_MAP, cV.TEXTURE_WRAP_T, cV.CLAMP_TO_EDGE), this._bindTextureDirectly(cV.TEXTURE_CUBE_MAP, null), bV.generateMipMaps = pV, bV.samplingMode = jV, bV.isReady = !0, bV
      }, pV.ThinEngine.prototype.updateRawCubeTexture = function(XV, PV, tV, pV, fV) {
        let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        XV._bufferViewArray = PV, XV.format = tV, XV.type = pV, XV.invertY = fV, XV._compression = IV;
        const jV = this._gl,
          ZV = this._getWebGLTextureType(pV);
        let cV = this._getInternalFormat(tV);
        const bV = this._getRGBABufferInternalSizedFormat(pV);
        let kV = !1;
        cV === jV.RGB && (cV = jV.RGBA, kV = !0), this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, XV, !0), this._unpackFlipY(void 0 === fV || !!fV), XV.width % 4 !== 0 && jV.pixelStorei(jV.UNPACK_ALIGNMENT, 1);
        for (let gV = 0; gV < 6; gV++) {
          let tV = PV[gV];
          IV ? jV.compressedTexImage2D(jV.TEXTURE_CUBE_MAP_POSITIVE_X + gV, SV, this.getCaps().s3tc[IV], XV.width, XV.height, 0, tV) : (kV && (tV = VV(tV, XV.width, XV.height, pV)), jV.texImage2D(jV.TEXTURE_CUBE_MAP_POSITIVE_X + gV, SV, bV, XV.width, XV.height, 0, cV, ZV, tV))
        }(!this.needPOTTextures || (0, gV.d)(XV.width) && (0, gV.d)(XV.height)) && XV.generateMipMaps && 0 === SV && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), XV.isReady = !0
      }, pV.ThinEngine.prototype.createRawCubeTextureFromUrl = function(XV, PV, tV, pV, fV, IV, SV, gV) {
        let jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          cV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          bV = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const kV = this._gl,
          LV = this.createRawCubeTexture(null, tV, pV, fV, !IV, bV, cV, null);
        PV?.addPendingData(LV), LV.url = XV, LV.isReady = !1, this._internalTexturesCache.push(LV);
        const TV = (VV, XV) => {
            PV?.removePendingData(LV), ZV && ZV(VV ? VV.status + " " + VV.statusText : "Failed to parse texture data", XV)
          },
          wV = async XV => {
            if (!LV._hardwareTexture) return;
            const tV = SV(XV);
            if (!tV) return;
            const IV = tV instanceof Promise ? await tV : tV,
              ZV = LV.width;
            if (gV) {
              const XV = this._getWebGLTextureType(fV);
              let PV = this._getInternalFormat(pV);
              const tV = this._getRGBABufferInternalSizedFormat(fV);
              let SV = !1;
              PV === kV.RGB && (PV = kV.RGBA, SV = !0), this._bindTextureDirectly(kV.TEXTURE_CUBE_MAP, LV, !0), this._unpackFlipY(!1);
              const jV = gV(IV);
              for (let pV = 0; pV < jV.length; pV++) {
                const IV = ZV >> pV;
                for (let gV = 0; gV < 6; gV++) {
                  let ZV = jV[pV][gV];
                  SV && (ZV = VV(ZV, IV, IV, fV)), kV.texImage2D(gV, pV, tV, IV, IV, 0, PV, XV, ZV)
                }
              }
              this._bindTextureDirectly(kV.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(LV, IV, pV, fV, bV);
            LV.isReady = !0, PV?.removePendingData(LV), LV.onLoadedObservable.notifyObservers(LV), LV.onLoadedObservable.clear(), jV && jV()
          };
        return this._loadFile(XV, (VV => {
          wV(VV).catch((VV => {
            TV(void 0, VV)
          }))
        }), void 0, PV?.offlineProvider, !0, TV), LV
      }, pV.ThinEngine.prototype.createRawTexture2DArray = XV(!1), pV.ThinEngine.prototype.createRawTexture3D = XV(!0), pV.ThinEngine.prototype.updateRawTexture2DArray = PV(!1), pV.ThinEngine.prototype.updateRawTexture3D = PV(!0))
    }();
    var ZV = PV(43212);
    let cV = !1;
    cV || (cV = !0, pV.ThinEngine.prototype._readTexturePixelsSync = function(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        jV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const cV = this._gl;
      if (!cV) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const VV = cV.createFramebuffer();
        if (!VV) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = VV
      }
      cV.bindFramebuffer(cV.FRAMEBUFFER, this._dummyFramebuffer), tV > -1 && (VV.is2DArray || VV.is3D) ? cV.framebufferTextureLayer(cV.FRAMEBUFFER, cV.COLOR_ATTACHMENT0, VV._hardwareTexture?.underlyingResource, pV, tV) : tV > -1 ? cV.framebufferTexture2D(cV.FRAMEBUFFER, cV.COLOR_ATTACHMENT0, cV.TEXTURE_CUBE_MAP_POSITIVE_X + tV, VV._hardwareTexture?.underlyingResource, pV) : cV.framebufferTexture2D(cV.FRAMEBUFFER, cV.COLOR_ATTACHMENT0, cV.TEXTURE_2D, VV._hardwareTexture?.underlyingResource, pV);
      let bV = void 0 !== VV.type ? this._getWebGLTextureType(VV.type) : cV.UNSIGNED_BYTE;
      return SV ? fV || (fV = (0, ZV.m)(VV.type, 4 * XV * PV)) : bV === cV.UNSIGNED_BYTE ? (fV || (fV = new Uint8Array(4 * XV * PV)), bV = cV.UNSIGNED_BYTE) : (fV || (fV = new Float32Array(4 * XV * PV)), bV = cV.FLOAT), IV && this.flushFramebuffer(), cV.readPixels(gV, jV, XV, PV, cV.RGBA, bV, fV), cV.bindFramebuffer(cV.FRAMEBUFFER, this._currentFramebuffer), fV
    }, pV.ThinEngine.prototype._readTexturePixels = function(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        jV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV))
    }), (0, PV(43305).d)();
    let bV = !1;
    bV || (bV = !0, pV.ThinEngine.prototype._createDepthStencilCubeTexture = function(VV, XV) {
      const PV = new IV.e(this, 12);
      if (PV.isCube = !0, 1 === this.LT) return SV.d.Error("Depth cube texture is not supported by WebGL 1."), PV;
      const tV = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...XV
        },
        pV = this._gl;
      this._bindTextureDirectly(pV.TEXTURE_CUBE_MAP, PV, !0), this._setupDepthStencilTexture(PV, VV, tV.bilinearFiltering, tV.comparisonFunction);
      for (let fV = 0; fV < 6; fV++) tV.generateStencil ? pV.texImage2D(pV.TEXTURE_CUBE_MAP_POSITIVE_X + fV, 0, pV.DEPTH24_STENCIL8, VV, VV, 0, pV.DEPTH_STENCIL, pV.UNSIGNED_INT_24_8, null) : pV.texImage2D(pV.TEXTURE_CUBE_MAP_POSITIVE_X + fV, 0, pV.DEPTH_COMPONENT24, VV, VV, 0, pV.DEPTH_COMPONENT, pV.UNSIGNED_INT, null);
      return this._bindTextureDirectly(pV.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(PV), PV
    }, pV.ThinEngine.prototype._setCubeMapTextureParams = function(VV, XV, PV) {
      const tV = this._gl;
      tV.texParameteri(tV.TEXTURE_CUBE_MAP, tV.TEXTURE_MAG_FILTER, tV.LINEAR), tV.texParameteri(tV.TEXTURE_CUBE_MAP, tV.TEXTURE_MIN_FILTER, XV ? tV.LINEAR_MIPMAP_LINEAR : tV.LINEAR), tV.texParameteri(tV.TEXTURE_CUBE_MAP, tV.TEXTURE_WRAP_S, tV.CLAMP_TO_EDGE), tV.texParameteri(tV.TEXTURE_CUBE_MAP, tV.TEXTURE_WRAP_T, tV.CLAMP_TO_EDGE), VV.samplingMode = XV ? 3 : 2, XV && this.getCaps().textureMaxLevel && void 0 !== PV && PV > 0 && (tV.texParameteri(tV.TEXTURE_CUBE_MAP, tV.TEXTURE_MAX_LEVEL, PV), VV._maxLodLevel = PV), this._bindTextureDirectly(tV.TEXTURE_CUBE_MAP, null)
    }, pV.ThinEngine.prototype.createCubeTexture = function(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        IV = arguments.length > 6 ? arguments[6] : void 0,
        jV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        ZV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        cV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        bV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        kV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        LV = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        TV = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const wV = this._gl;
      return this.createCubeTextureBase(VV, XV, PV, !!tV, pV, fV, IV, jV, ZV, cV, bV, kV, (VV => this._bindTextureDirectly(wV.TEXTURE_CUBE_MAP, VV, !0)), ((VV, XV) => {
        const PV = this.needPOTTextures ? (0, gV.c)(XV[0].width, this._caps.maxCubemapTextureSize) : XV[0].width,
          fV = PV,
          jV = [wV.TEXTURE_CUBE_MAP_POSITIVE_X, wV.TEXTURE_CUBE_MAP_POSITIVE_Y, wV.TEXTURE_CUBE_MAP_POSITIVE_Z, wV.TEXTURE_CUBE_MAP_NEGATIVE_X, wV.TEXTURE_CUBE_MAP_NEGATIVE_Y, wV.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(wV.TEXTURE_CUBE_MAP, VV, !0), this._unpackFlipY(!1);
        const ZV = IV ? this._getInternalFormat(IV, VV._useSRGBBuffer) : VV._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : wV.RGBA;
        let cV = IV ? this._getInternalFormat(IV) : wV.RGBA;
        VV._useSRGBBuffer && 1 === this.LT && (cV = ZV);
        for (let tV = 0; tV < jV.length; tV++)
          if (XV[tV].width !== PV || XV[tV].height !== fV) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void SV.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = PV, this._workingCanvas.height = fV, this._workingContext.drawImage(XV[tV], 0, 0, XV[tV].width, XV[tV].height, 0, 0, PV, fV), wV.texImage2D(jV[tV], 0, ZV, cV, wV.UNSIGNED_BYTE, this._workingCanvas)
          } else wV.texImage2D(jV[tV], 0, ZV, cV, wV.UNSIGNED_BYTE, XV[tV]);
        tV || wV.generateMipmap(wV.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(VV, !tV), VV.width = PV, VV.height = fV, VV.isReady = !0, IV && (VV.format = IV), VV.onLoadedObservable.notifyObservers(VV), VV.onLoadedObservable.clear(), pV && pV()
      }), !!LV, TV)
    }, pV.ThinEngine.prototype.generateMipMapsForCubemap = function(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (VV.generateMipMaps) {
        const PV = this._gl;
        this._bindTextureDirectly(PV.TEXTURE_CUBE_MAP, VV, !0), PV.generateMipmap(PV.TEXTURE_CUBE_MAP), XV && this._bindTextureDirectly(PV.TEXTURE_CUBE_MAP, null)
      }
    });
    PV(43309);
    let kV = !1;
    kV || (kV = !0, pV.ThinEngine.prototype.setDepthStencilTexture = function(VV, XV, PV, tV) {
      void 0 !== VV && (XV && (this._boundUniforms[VV] = XV), PV && PV.depthStencilTexture ? this._setTexture(VV, PV, !1, !0, tV) : this._setTexture(VV, null, void 0, void 0, tV))
    });
    let LV = !1;
    LV || (LV = !0, pV.ThinEngine.prototype.createRenderTargetCubeTexture = function(VV, XV) {
      const PV = this._createHardwareRenderTargetWrapper(!1, !0, VV),
        tV = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...XV
        };
      tV.generateStencilBuffer = tV.generateDepthBuffer && tV.generateStencilBuffer, (1 !== tV.type || this._caps.textureFloatLinearFiltering) && (2 !== tV.type || this._caps.textureHalfFloatLinearFiltering) || (tV.samplingMode = 1);
      const pV = this._gl,
        fV = new IV.e(this, 5);
      this._bindTextureDirectly(pV.TEXTURE_CUBE_MAP, fV, !0);
      const gV = this._getSamplingParameters(tV.samplingMode, tV.generateMipMaps);
      1 !== tV.type || this._caps.textureFloat || (tV.type = 0, SV.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), pV.texParameteri(pV.TEXTURE_CUBE_MAP, pV.TEXTURE_MAG_FILTER, gV.mag), pV.texParameteri(pV.TEXTURE_CUBE_MAP, pV.TEXTURE_MIN_FILTER, gV.min), pV.texParameteri(pV.TEXTURE_CUBE_MAP, pV.TEXTURE_WRAP_S, pV.CLAMP_TO_EDGE), pV.texParameteri(pV.TEXTURE_CUBE_MAP, pV.TEXTURE_WRAP_T, pV.CLAMP_TO_EDGE);
      for (let IV = 0; IV < 6; IV++) pV.texImage2D(pV.TEXTURE_CUBE_MAP_POSITIVE_X + IV, 0, this._getRGBABufferInternalSizedFormat(tV.type, tV.format), VV, VV, 0, this._getInternalFormat(tV.format), this._getWebGLTextureType(tV.type), null);
      const jV = pV.createFramebuffer();
      return this._bindUnboundFramebuffer(jV), PV._depthStencilBuffer = this._setupFramebufferDepthAttachments(tV.generateStencilBuffer, tV.generateDepthBuffer, VV, VV), tV.generateMipMaps && pV.generateMipmap(pV.TEXTURE_CUBE_MAP), this._bindTextureDirectly(pV.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), PV._framebuffer = jV, PV._generateDepthBuffer = tV.generateDepthBuffer, PV._generateStencilBuffer = tV.generateStencilBuffer, fV.width = VV, fV.height = VV, fV.isReady = !0, fV.isCube = !0, fV.samples = 1, fV.generateMipMaps = tV.generateMipMaps, fV.samplingMode = tV.samplingMode, fV.type = tV.type, fV.format = tV.format, this._internalTexturesCache.push(fV), PV.setTextures(fV), PV
    });
    var TV = PV(43320),
      wV = PV(43328);
    let nV = !1;
    nV || (nV = !0, pV.ThinEngine.prototype.createPrefilteredCubeTexture = function(VV, XV, tV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        gV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        jV = arguments.length > 6 ? arguments[6] : void 0,
        ZV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        cV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        bV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(VV, XV, null, !1, (async VV => {
        if (!VV) return void(fV && fV(null));
        const gV = VV.texture;
        if (cV ? VV.info.sphericalPolynomial && (gV._sphericalPolynomial = VV.info.sphericalPolynomial) : gV._sphericalPolynomial = gV._sphericalPolynomial ?? new TV.f, gV._source = 9, this.getCaps().textureLOD) return void(fV && fV(gV));
        const jV = this._gl,
          ZV = VV.width;
        if (!ZV) return;
        const {
          DDSTools: bV
        } = await PV.e(642).then((() => PV(55517))), kV = [];
        for (let PV = 0; PV < 3; PV++) {
          const fV = 1 - PV / 2,
            cV = pV,
            LV = Math.log2(ZV) * tV + pV,
            TV = cV + (LV - cV) * fV,
            nV = Math.round(Math.min(Math.max(TV, 0), LV)),
            eV = new IV.e(this, 2);
          if (eV.type = gV.type, eV.format = gV.format, eV.width = Math.pow(2, Math.max(Math.log2(ZV) - nV, 0)), eV.height = eV.width, eV.isCube = !0, eV._cachedWrapU = 0, eV._cachedWrapV = 0, this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, eV, !0), eV.samplingMode = 2, jV.texParameteri(jV.TEXTURE_CUBE_MAP, jV.TEXTURE_MAG_FILTER, jV.LINEAR), jV.texParameteri(jV.TEXTURE_CUBE_MAP, jV.TEXTURE_MIN_FILTER, jV.LINEAR), jV.texParameteri(jV.TEXTURE_CUBE_MAP, jV.TEXTURE_WRAP_S, jV.CLAMP_TO_EDGE), jV.texParameteri(jV.TEXTURE_CUBE_MAP, jV.TEXTURE_WRAP_T, jV.CLAMP_TO_EDGE), VV.isDDS) {
            const XV = VV.info,
              PV = VV.data;
            this._unpackFlipY(XV.isCompressed), bV.UploadDDSLevels(this, eV, PV, XV, !0, 6, nV)
          } else SV.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, null);
          const sV = new wV.b(XV);
          sV._isCube = !0, sV._texture = eV, eV.isReady = !0, kV.push(sV)
        }
        gV._lodTextureHigh = kV[2], gV._lodTextureMid = kV[1], gV._lodTextureLow = kV[0], fV && fV(gV)
      }), gV, jV, ZV, cV, tV, pV, null, void 0, !1, bV)
    });
    var eV = PV(43260);
    let sV = !1;
    sV || (sV = !0, pV.ThinEngine.prototype.createUniformBuffer = function(VV, XV) {
      const PV = this._gl.createBuffer();
      if (!PV) throw new Error("Unable to create uniform buffer");
      const tV = new eV.c(PV);
      return this.bindUniformBuffer(tV), VV instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, VV, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(VV), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), tV.references = 1, tV
    }, pV.ThinEngine.prototype.createDynamicUniformBuffer = function(VV, XV) {
      const PV = this._gl.createBuffer();
      if (!PV) throw new Error("Unable to create dynamic uniform buffer");
      const tV = new eV.c(PV);
      return this.bindUniformBuffer(tV), VV instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, VV, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(VV), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), tV.references = 1, tV
    }, pV.ThinEngine.prototype.updateUniformBuffer = function(VV, XV, PV, tV) {
      this.bindUniformBuffer(VV), void 0 === PV && (PV = 0), void 0 === tV ? XV instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, PV, XV) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, PV, new Float32Array(XV)) : XV instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, XV.subarray(PV, PV + tV)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(XV).subarray(PV, PV + tV)), this.bindUniformBuffer(null)
    }, pV.ThinEngine.prototype.bindUniformBuffer = function(VV) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, VV ? VV.underlyingResource : null)
    }, pV.ThinEngine.prototype.bindUniformBufferBase = function(VV, XV, PV) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, XV, VV ? VV.underlyingResource : null)
    }, pV.ThinEngine.prototype.bindUniformBlock = function(VV, XV, PV) {
      const tV = VV.program,
        pV = this._gl.getUniformBlockIndex(tV, XV);
      4294967295 !== pV && this._gl.uniformBlockBinding(tV, pV, PV)
    });
    var YV = PV(43203),
      UV = PV(43238);
    let CV = !1;
    CV || (CV = !0, UV.d.prototype.displayLoadingUI = function() {
      if (!(0, YV.k)()) return;
      const VV = this.loadingScreen;
      VV && VV.displayLoadingUI()
    }, UV.d.prototype.hideLoadingUI = function() {
      if (!(0, YV.k)()) return;
      const VV = this._loadingScreen;
      VV && VV.hideLoadingUI()
    }, Object.defineProperty(UV.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = UV.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(VV) {
        this._loadingScreen = VV
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(UV.d.prototype, "loadingUIText", {
      set: function(VV) {
        this.loadingScreen.loadingUIText = VV
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(UV.d.prototype, "loadingUIBackgroundColor", {
      set: function(VV) {
        this.loadingScreen.loadingUIBackgroundColor = VV
      },
      enumerable: !0,
      configurable: !0
    })), (0, PV(43291).d)();
    let lV = !1;
    lV || (lV = !0, UV.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, UV.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, UV.d.prototype.setDepthFunction = function(VV) {
      this._depthCullingState.depthFunc = VV
    }, UV.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, UV.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, UV.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, UV.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, UV.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, UV.d.prototype.setDepthWrite = function(VV) {
      this._depthCullingState.depthMask = VV
    }, UV.d.prototype.setAlphaConstants = function(VV, XV, PV, tV) {
      this._alphaState.setAlphaBlendConstants(VV, XV, PV, tV)
    }, UV.d.prototype.getAlphaMode = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[VV]
    }, UV.d.prototype.getAlphaEquation = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[VV]
    });
    let EV = !1;
    EV || (EV = !0, UV.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, UV.d.prototype.setStencilBuffer = function(VV) {
      this._stencilState.stencilTest = VV
    }, UV.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, UV.d.prototype.setStencilMask = function(VV) {
      this._stencilState.stencilMask = VV
    }, UV.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, UV.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, UV.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, UV.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, UV.d.prototype.setStencilFunction = function(VV) {
      this._stencilState.stencilFunc = VV
    }, UV.d.prototype.setStencilBackFunction = function(VV) {
      this._stencilState.stencilBackFunc = VV
    }, UV.d.prototype.setStencilFunctionReference = function(VV) {
      this._stencilState.stencilFuncRef = VV
    }, UV.d.prototype.setStencilFunctionMask = function(VV) {
      this._stencilState.stencilFuncMask = VV
    }, UV.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, UV.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, UV.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, UV.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, UV.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, UV.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, UV.d.prototype.setStencilOperationFail = function(VV) {
      this._stencilState.stencilOpStencilFail = VV
    }, UV.d.prototype.setStencilBackOperationFail = function(VV) {
      this._stencilState.stencilBackOpStencilFail = VV
    }, UV.d.prototype.setStencilOperationDepthFail = function(VV) {
      this._stencilState.stencilOpDepthFail = VV
    }, UV.d.prototype.setStencilBackOperationDepthFail = function(VV) {
      this._stencilState.stencilBackOpDepthFail = VV
    }, UV.d.prototype.setStencilOperationPass = function(VV) {
      this._stencilState.stencilOpStencilDepthPass = VV
    }, UV.d.prototype.setStencilBackOperationPass = function(VV) {
      this._stencilState.stencilBackOpStencilDepthPass = VV
    }, UV.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, UV.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    PV(43366);
    let OV = !1;
    OV || (OV = !0, UV.d.prototype.createDepthStencilTexture = function(VV, XV, PV) {
      if (XV.isCube) {
        const PV = VV.width || VV;
        return this._createDepthStencilCubeTexture(PV, XV)
      }
      return this._createDepthStencilTexture(VV, XV, PV)
    });
    PV(43372), PV(43418);
    let FV = !1;
    FV || (FV = !0, pV.ThinEngine.prototype.enableScissor = function(VV, XV, PV, tV) {
      const pV = this._gl;
      pV.enable(pV.SCISSOR_TEST), pV.scissor(VV, XV, PV, tV)
    }, pV.ThinEngine.prototype.disableScissor = function() {
      const VV = this._gl;
      VV.disable(VV.SCISSOR_TEST)
    })
  },
  43165: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => UV
    });
    var tV = PV(43171),
      pV = PV(39991),
      fV = PV(43178),
      IV = PV(43247);
    class SV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new gV(VV)
      }
      sampleFrame() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const XV = VV - this._lastFrameTimeMs;
            this._rollingFrameTime.add(XV)
          }
          this._lastFrameTimeMs = VV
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
        const VV = this._rollingFrameTime.history(0);
        return 0 === VV ? 0 : 1e3 / VV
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
    class gV {
      constructor(VV) {
        this._samples = new Array(VV), this.reset()
      }
      add(VV) {
        let XV;
        if (this.isSaturated()) {
          const VV = this._samples[this._pos];
          XV = VV - this.average, this.average -= XV / (this._sampleCount - 1), this._m2 -= XV * (VV - this.average)
        } else this._sampleCount++;
        XV = VV - this.average, this.average += XV / this._sampleCount, this._m2 += XV * (VV - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = VV, this._pos++, this._pos %= this._samples.length
      }
      history(VV) {
        if (VV >= this._sampleCount || VV >= this._samples.length) return 0;
        const XV = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(XV - VV)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(VV) {
        const XV = this._samples.length;
        return (VV % XV + XV) % XV
      }
    }
    var jV = PV(43260),
      ZV = PV(41666),
      cV = PV(43280),
      bV = PV(43238),
      kV = PV(43203);

    function LV(VV) {
      const XV = function(VV) {
        if (!(0, kV.f)() || !document.body) return null;
        const XV = document.createElement("span");
        XV.textContent = "Hg", XV.style.font = VV;
        const PV = document.createElement("div");
        PV.style.display = "inline-block", PV.style.width = "1px", PV.style.height = "0px", PV.style.verticalAlign = "bottom";
        const tV = document.createElement("div");
        let pV, fV;
        tV.style.whiteSpace = "nowrap", tV.appendChild(XV), tV.appendChild(PV), document.body.appendChild(tV);
        try {
          fV = PV.getBoundingClientRect().top - XV.getBoundingClientRect().top, PV.style.verticalAlign = "baseline", pV = PV.getBoundingClientRect().top - XV.getBoundingClientRect().top
        } finally {
          document.body.removeChild(tV)
        }
        const IV = {
          ascent: pV,
          height: fV,
          descent: fV - pV
        };
        return TV(IV) ? IV : null
      }(VV);
      if (XV) return XV;
      const PV = function(VV) {
        let XV = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? XV = new OffscreenCanvas(64, 64) : (0, kV.f)() && "function" === typeof document.createElement && (XV = document.createElement("canvas"), XV.width = 64, XV.height = 64);
          const PV = XV?.getContext("2d");
          if (!PV) return null;
          PV.font = VV;
          const tV = PV.measureText("Hg"),
            pV = Number(tV.actualBoundingBoxAscent ?? tV.fontBoundingBoxAscent),
            fV = Number(tV.actualBoundingBoxDescent ?? tV.fontBoundingBoxDescent),
            IV = {
              ascent: pV,
              height: pV + fV,
              descent: fV
            };
          return TV(IV) ? IV : null
        } catch {
          return null
        } finally {
          const VV = XV;
          "function" === typeof VV?.dispose && VV.dispose()
        }
      }(VV);
      return PV || function(VV) {
        const XV = Math.max(1, function(VV) {
            const XV = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(VV || ""));
            return XV ? Number(XV[1]) : 16
          }(VV)),
          PV = .8 * XV,
          tV = .2 * XV;
        return {
          ascent: PV,
          height: PV + tV,
          descent: tV
        }
      }(VV)
    }

    function TV(VV) {
      return Number.isFinite(VV.ascent) && Number.isFinite(VV.height) && Number.isFinite(VV.descent) && VV.height > 0
    }

    function wV(VV) {
      if (VV.requestPointerLock) {
        const XV = VV.requestPointerLock();
        XV instanceof Promise ? XV.then((() => {
          VV.focus()
        })).catch((() => {})) : VV.focus()
      }
    }
    var nV = PV(43289),
      eV = PV(43232),
      sV = PV(43291),
      YV = PV(43296);
    class UV extends fV.ThinEngine {
      static get NpmPackage() {
        return bV.d.NpmPackage
      }
      static get Version() {
        return bV.d.Version
      }
      static get Instances() {
        return pV.c.Instances
      }
      static get LastCreatedEngine() {
        return pV.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return pV.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(VV) {
        return bV.d.DefaultLoadingScreenFactory(VV)
      }
      get _supportsHardwareTextureRescaling() {
        return !!UV._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, sV.d)(), (0, YV.c)(), super(VV, XV, PV, tV), this._performanceMonitor = new SV, this._drawCalls = new nV.d, VV && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(VV) {
        super._sharedInit(VV),
          function(VV, XV, PV) {
            VV._onCanvasFocus = () => {
              VV.onCanvasFocusObservable.notifyObservers(VV)
            }, VV._onCanvasBlur = () => {
              VV.onCanvasBlurObservable.notifyObservers(VV)
            }, VV._onCanvasContextMenu = XV => {
              VV.disableContextMenu && XV.preventDefault()
            }, XV.addEventListener("focus", VV._onCanvasFocus), XV.addEventListener("blur", VV._onCanvasBlur), XV.addEventListener("contextmenu", VV._onCanvasContextMenu), VV._onBlur = () => {
              VV.disablePerformanceMonitorInBackground && VV.performanceMonitor.disable(), VV._windowIsBackground = !0
            }, VV._onFocus = () => {
              VV.disablePerformanceMonitorInBackground && VV.performanceMonitor.enable(), VV._windowIsBackground = !1
            }, VV._onCanvasPointerOut = PV => {
              document.elementFromPoint(PV.clientX, PV.clientY) !== XV && VV.onCanvasPointerOutObservable.notifyObservers(PV)
            };
            const tV = VV.getHostWindow();
            tV && "function" === typeof tV.addEventListener && (tV.addEventListener("blur", VV._onBlur), tV.addEventListener("focus", VV._onFocus)), XV.addEventListener("pointerout", VV._onCanvasPointerOut), PV.doNotHandleTouchAction || function(VV) {
              VV && VV.setAttribute && (VV.setAttribute("touch-action", "none"), VV.style.touchAction = "none", VV.style.webkitTapHighlightColor = "transparent")
            }(XV), !bV.d.audioEngine && PV.audioEngine && bV.d.AudioEngineFactory && (bV.d.audioEngine = bV.d.AudioEngineFactory(VV.getRenderingCanvas(), VV.getAudioContext(), VV.getAudioDestination())), (0, kV.f)() && (VV._onFullscreenChange = () => {
              VV.isFullscreen = !!document.fullscreenElement, VV.isFullscreen && VV._pointerLockRequested && XV && wV(XV)
            }, document.addEventListener("fullscreenchange", VV._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", VV._onFullscreenChange, !1), VV._onPointerLockChange = () => {
              VV.isPointerLock = document.pointerLockElement === XV
            }, document.addEventListener("pointerlockchange", VV._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", VV._onPointerLockChange, !1)), VV.enableOfflineSupport = void 0 !== bV.d.OfflineProviderFactory, VV._deterministicLockstep = !!PV.deterministicLockstep, VV._lockstepMaxSteps = PV.lockstepMaxSteps || 0, VV._timeStep = PV.timeStep || 1 / 60
          }(this, VV, this._creationOptions)
      }
      resizeImageBitmap(VV, XV, PV) {
        return function(VV, XV, PV, tV) {
          const pV = VV.createCanvas(PV, tV).getContext("2d");
          if (!pV) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return pV.drawImage(XV, 0, 0), pV.getImageData(0, 0, PV, tV).data
        }(this, VV, XV, PV)
      }
      async _createImageBitmapFromSource(VV, XV) {
        return await async function(VV, XV, PV) {
          return await new Promise(((tV, pV) => {
            const fV = new Image;
            fV.onload = () => {
              fV.decode().then((() => {
                VV.createImageBitmap(fV, PV).then((VV => {
                  tV(VV)
                }))
              }))
            }, fV.onerror = () => {
              pV(`Error loading image ${fV.src}`)
            }, fV.src = XV
          }))
        }(this, VV, XV)
      }
      switchFullscreen(VV) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(VV)
      }
      enterFullscreen(VV) {
        this.isFullscreen || (this._pointerLockRequested = VV, this._renderingCanvas && function(VV) {
          const XV = VV.requestFullscreen || VV.webkitRequestFullscreen;
          XV && XV.call(VV)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const VV = document;
          document.exitFullscreen ? document.exitFullscreen() : VV.webkitCancelFullScreen && VV.webkitCancelFullScreen()
        }()
      }
      setDitheringState(VV) {
        VV ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(VV) {
        VV ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(VV, XV, PV, tV) {
        const pV = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(VV, XV, PV, tV), pV
      }
      scissorClear(VV, XV, PV, tV, pV) {
        this.enableScissor(VV, XV, PV, tV), this.clear(pV, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(VV) {
        const XV = this._gl.getAttachedShaders(VV);
        return XV ? this._gl.getShaderSource(XV[0]) : null
      }
      getFragmentShaderSource(VV) {
        const XV = this._gl.getAttachedShaders(VV);
        return XV ? this._gl.getShaderSource(XV[1]) : null
      }
      set framebufferDimensionsObject(VV) {
        this._framebufferDimensionsObject = VV, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const VV of this.scenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
        for (const VV of this._virtualScenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(VV) {
        return LV(VV)
      }
      enterPointerlock() {
        this._renderingCanvas && wV(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      LO() {
        this._measureFps(), super.LO()
      }
      _deletePipelineContext(VV) {
        const XV = VV;
        XV && XV.program && XV.transformFeedback && (this.deleteTransformFeedback(XV.transformFeedback), XV.transformFeedback = null), super._deletePipelineContext(VV)
      }
      createShaderProgram(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        pV = pV || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const IV = super.createShaderProgram(VV, XV, PV, tV, pV, fV);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), IV
      }
      _createShaderProgram(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const fV = tV.createProgram();
        if (VV.program = fV, !fV) throw new Error("Unable to create program");
        if (tV.attachShader(fV, XV), tV.attachShader(fV, PV), this.LT > 1 && pV) {
          const XV = this.createTransformFeedback();
          this.bindTransformFeedback(XV), this.setTranformFeedbackVaryings(fV, pV), VV.transformFeedback = XV
        }
        return tV.linkProgram(fV), this.LT > 1 && pV && this.bindTransformFeedback(null), VV.context = tV, VV.vertexShader = XV, VV.fragmentShader = PV, VV.isParallelCompiled || this._finalizePipelineContext(VV), fV
      }
      _releaseTexture(VV) {
        super._releaseTexture(VV)
      }
      _releaseRenderTargetWrapper(VV) {
        super._releaseRenderTargetWrapper(VV);
        for (const XV of this.scenes) {
          for (const PV of XV.postProcesses) PV._outputTexture === VV && (PV._outputTexture = null);
          for (const PV of XV.cameras)
            for (const XV of PV._postProcesses) XV && XV._outputTexture === VV && (XV._outputTexture = null)
        }
      }
      _rescaleTexture(VV, XV, PV, tV, pV) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const fV = this.createRenderTargetTexture({
          width: XV.width,
          height: XV.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && UV._RescalePostProcessFactory && (this._rescalePostProcess = UV._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const IV = () => {
              this._rescalePostProcess.onApply = function(XV) {
                XV._bindTexture("textureSampler", VV)
              };
              let IV = PV;
              IV || (IV = this.scenes[this.scenes.length - 1]), IV.postProcessManager.directRender([this._rescalePostProcess], fV, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, XV, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, tV, 0, 0, XV.width, XV.height, 0), this.unBindFramebuffer(fV), fV.dispose(), pV && pV()
            },
            SV = this._rescalePostProcess.getEffect();
          SV ? SV.executeWhenCompiled(IV) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((VV => {
            VV.executeWhenCompiled(IV)
          }))
        }
      }
      wrapWebGLTexture(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const IV = new cV.e(VV, this._gl),
          SV = new tV.e(this, 15, !0);
        return SV._hardwareTexture = IV, SV.baseWidth = pV, SV.baseHeight = fV, SV.width = pV, SV.height = fV, SV.isReady = !0, SV.useMipMaps = XV, this.updateTextureSamplingMode(PV, SV), SV
      }
      updateWrappedWebGLTexture(VV, XV) {
        if (15 !== VV.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const tV of this._renderTargetWrapperCache)
          if (tV.textures?.includes(VV)) {
            if (tV.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (tV._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } VV._hardwareTexture = new cV.e(XV, this._gl), VV.isReady = !0, VV._cachedCoordinatesMode = null, VV._cachedWrapU = null, VV._cachedWrapV = null, VV._cachedWrapR = null, VV._cachedAnisotropicFilteringLevel = null;
        for (const tV in this._boundTexturesCache) this._boundTexturesCache[tV] === VV && (this._boundTexturesCache[tV] = null);
        this.updateTextureSamplingMode(VV.samplingMode, VV);
        const PV = this._gl;
        for (const tV of this._renderTargetWrapperCache) {
          if (tV.texture !== VV) continue;
          const pV = tV,
            fV = tV.samples,
            IV = fV > 1;
          pV._framebuffer && PV.deleteFramebuffer(pV._framebuffer), !IV && pV._depthStencilBuffer && (PV.deleteRenderbuffer(pV._depthStencilBuffer), pV._depthStencilBuffer = null);
          const SV = this._currentFramebuffer,
            gV = PV.createFramebuffer();
          this._bindUnboundFramebuffer(gV), PV.framebufferTexture2D(PV.FRAMEBUFFER, PV.COLOR_ATTACHMENT0, PV.TEXTURE_2D, XV, 0), IV || (pV._depthStencilBuffer = this._setupFramebufferDepthAttachments(tV._generateStencilBuffer, tV._generateDepthBuffer, tV.width, tV.height)), this._bindUnboundFramebuffer(SV), pV._framebuffer = gV, IV && (tV._samples = 1, this.updateRenderTargetTextureSampleCount(pV, fV))
        }
      }
      _uploadImageToTexture(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const pV = this._gl,
          fV = this._getWebGLTextureType(VV.type),
          IV = this._getInternalFormat(VV.format),
          SV = this._getRGBABufferInternalSizedFormat(VV.type, IV),
          gV = VV.isCube ? pV.TEXTURE_CUBE_MAP : pV.TEXTURE_2D;
        this._bindTextureDirectly(gV, VV, !0), this._unpackFlipY(VV.invertY);
        let jV = pV.TEXTURE_2D;
        VV.isCube && (jV = pV.TEXTURE_CUBE_MAP_POSITIVE_X + PV), pV.texImage2D(jV, tV, SV, IV, fV, XV), this._bindTextureDirectly(gV, null, !0)
      }
      updateTextureComparisonFunction(VV, XV) {
        if (1 === this.LT) return void ZV.d.Error("WebGL 1 does not support texture comparison.");
        const PV = this._gl;
        VV.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, VV, !0), 0 === XV ? (PV.texParameteri(PV.TEXTURE_CUBE_MAP, PV.TEXTURE_COMPARE_FUNC, 515), PV.texParameteri(PV.TEXTURE_CUBE_MAP, PV.TEXTURE_COMPARE_MODE, PV.NONE)) : (PV.texParameteri(PV.TEXTURE_CUBE_MAP, PV.TEXTURE_COMPARE_FUNC, XV), PV.texParameteri(PV.TEXTURE_CUBE_MAP, PV.TEXTURE_COMPARE_MODE, PV.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, VV, !0), 0 === XV ? (PV.texParameteri(PV.TEXTURE_2D, PV.TEXTURE_COMPARE_FUNC, 515), PV.texParameteri(PV.TEXTURE_2D, PV.TEXTURE_COMPARE_MODE, PV.NONE)) : (PV.texParameteri(PV.TEXTURE_2D, PV.TEXTURE_COMPARE_FUNC, XV), PV.texParameteri(PV.TEXTURE_2D, PV.TEXTURE_COMPARE_MODE, PV.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), VV._comparisonFunction = XV
      }
      createInstancesBuffer(VV) {
        const XV = this._gl.createBuffer();
        if (!XV) throw new Error("Unable to create instance buffer");
        const PV = new jV.c(XV);
        return PV.yc = VV, this.bindArrayBuffer(PV), this._gl.bufferData(this._gl.ARRAY_BUFFER, VV, this._gl.DYNAMIC_DRAW), PV.references = 1, PV
      }
      deleteInstancesBuffer(VV) {
        this._gl.deleteBuffer(VV)
      }
      async _clientWaitAsync(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const tV = this._gl;
        return await new Promise(((pV, fV) => {
          (0, eV.f)((() => {
            const PV = tV.clientWaitSync(VV, XV, 0);
            if (PV == tV.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return PV != tV.TIMEOUT_EXPIRED
          }), pV, fV, PV)
        }))
      }
      _readPixelsAsync(VV, XV, PV, tV, pV, fV, IV) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const SV = this._gl,
          gV = SV.createBuffer();
        SV.bindBuffer(SV.PIXEL_PACK_BUFFER, gV), SV.bufferData(SV.PIXEL_PACK_BUFFER, IV.byteLength, SV.STREAM_READ), SV.readPixels(VV, XV, PV, tV, pV, fV, 0), SV.bindBuffer(SV.PIXEL_PACK_BUFFER, null);
        const jV = SV.fenceSync(SV.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return jV ? (SV.flush(), this._clientWaitAsync(jV, 0, 10).then((() => (SV.deleteSync(jV), SV.bindBuffer(SV.PIXEL_PACK_BUFFER, gV), SV.getBufferSubData(SV.PIXEL_PACK_BUFFER, 0, IV), SV.bindBuffer(SV.PIXEL_PACK_BUFFER, null), SV.deleteBuffer(gV), IV)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(VV, XV) {
            1 === pV.c.Instances.length && bV.d.audioEngine && (bV.d.audioEngine.dispose(), bV.d.audioEngine = null);
            const PV = VV.getHostWindow();
            PV && "function" === typeof PV.removeEventListener && (PV.removeEventListener("blur", VV._onBlur), PV.removeEventListener("focus", VV._onFocus)), XV && (XV.removeEventListener("focus", VV._onCanvasFocus), XV.removeEventListener("blur", VV._onCanvasBlur), XV.removeEventListener("pointerout", VV._onCanvasPointerOut), XV.removeEventListener("contextmenu", VV._onCanvasContextMenu)), (0, kV.f)() && (document.removeEventListener("fullscreenchange", VV._onFullscreenChange), document.removeEventListener("mozfullscreenchange", VV._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", VV._onFullscreenChange), document.removeEventListener("msfullscreenchange", VV._onFullscreenChange), document.removeEventListener("pointerlockchange", VV._onPointerLockChange), document.removeEventListener("mspointerlockchange", VV._onPointerLockChange), document.removeEventListener("mozpointerlockchange", VV._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", VV._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    UV.ALPHA_DISABLE = 0, UV.ALPHA_ADD = 1, UV.ALPHA_COMBINE = 2, UV.ALPHA_SUBTRACT = 3, UV.ALPHA_MULTIPLY = 4, UV.ALPHA_MAXIMIZED = 5, UV.ALPHA_ONEONE = 6, UV.ALPHA_PREMULTIPLIED = 7, UV.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, UV.ALPHA_INTERPOLATE = 9, UV.ALPHA_SCREENMODE = 10, UV.DELAYLOADSTATE_NONE = 0, UV.DELAYLOADSTATE_LOADED = 1, UV.DELAYLOADSTATE_LOADING = 2, UV.DELAYLOADSTATE_NOTLOADED = 4, UV.NEVER = 512, UV.ALWAYS = 519, UV.LESS = 513, UV.EQUAL = 514, UV.LEQUAL = 515, UV.GREATER = 516, UV.GEQUAL = 518, UV.NOTEQUAL = 517, UV.KEEP = 7680, UV.REPLACE = 7681, UV.INCR = 7682, UV.DECR = 7683, UV.INVERT = 5386, UV.INCR_WRAP = 34055, UV.DECR_WRAP = 34056, UV.TEXTURE_CLAMP_ADDRESSMODE = 0, UV.TEXTURE_WRAP_ADDRESSMODE = 1, UV.TEXTURE_MIRROR_ADDRESSMODE = 2, UV.TEXTUREFORMAT_ALPHA = 0, UV.TEXTUREFORMAT_LUMINANCE = 1, UV.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, UV.TEXTUREFORMAT_RGB = 4, UV.TEXTUREFORMAT_RGBA = 5, UV.TEXTUREFORMAT_RED = 6, UV.TEXTUREFORMAT_R = 6, UV.TEXTUREFORMAT_R16_UNORM = 33322, UV.TEXTUREFORMAT_RG16_UNORM = 33324, UV.TEXTUREFORMAT_RGB16_UNORM = 32852, UV.TEXTUREFORMAT_RGBA16_UNORM = 32859, UV.TEXTUREFORMAT_R16_SNORM = 36760, UV.TEXTUREFORMAT_RG16_SNORM = 36761, UV.TEXTUREFORMAT_RGB16_SNORM = 36762, UV.TEXTUREFORMAT_RGBA16_SNORM = 36763, UV.TEXTUREFORMAT_RG = 7, UV.TEXTUREFORMAT_RED_INTEGER = 8, UV.TEXTUREFORMAT_R_INTEGER = 8, UV.TEXTUREFORMAT_RG_INTEGER = 9, UV.TEXTUREFORMAT_RGB_INTEGER = 10, UV.TEXTUREFORMAT_RGBA_INTEGER = 11, UV.TEXTURETYPE_UNSIGNED_BYTE = 0, UV.TEXTURETYPE_UNSIGNED_INT = 0, UV.TEXTURETYPE_FLOAT = 1, UV.TEXTURETYPE_HALF_FLOAT = 2, UV.TEXTURETYPE_BYTE = 3, UV.TEXTURETYPE_SHORT = 4, UV.TEXTURETYPE_UNSIGNED_SHORT = 5, UV.TEXTURETYPE_INT = 6, UV.TEXTURETYPE_UNSIGNED_INTEGER = 7, UV.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, UV.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, UV.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, UV.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, UV.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, UV.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, UV.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, UV.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, UV.TEXTURE_NEAREST_SAMPLINGMODE = 1, UV.TEXTURE_BILINEAR_SAMPLINGMODE = 2, UV.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, UV.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, UV.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, UV.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, UV.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, UV.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, UV.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, UV.TEXTURE_NEAREST_LINEAR = 7, UV.TEXTURE_NEAREST_NEAREST = 1, UV.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, UV.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, UV.TEXTURE_LINEAR_LINEAR = 2, UV.TEXTURE_LINEAR_NEAREST = 12, UV.TEXTURE_EXPLICIT_MODE = 0, UV.TEXTURE_SPHERICAL_MODE = 1, UV.TEXTURE_PLANAR_MODE = 2, UV.TEXTURE_CUBIC_MODE = 3, UV.TEXTURE_PROJECTION_MODE = 4, UV.TEXTURE_SKYBOX_MODE = 5, UV.TEXTURE_INVCUBIC_MODE = 6, UV.TEXTURE_EQUIRECTANGULAR_MODE = 7, UV.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, UV.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, UV.SCALEMODE_FLOOR = 1, UV.SCALEMODE_NEAREST = 2, UV.SCALEMODE_CEILING = 3
  },
  43311: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV
    });
    var tV = PV(43282);
    class pV {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(VV) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = VV, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, VV && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, tV.d)(VV.format))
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
      getBaseArrayLayer(VV) {
        if (!this._textures) return -1;
        const XV = this._textures[VV],
          PV = this._layerIndices?.[VV] ?? 0,
          tV = this._faceIndices?.[VV] ?? 0;
        return XV.isCube ? 6 * PV + tV : XV.is3D ? 0 : PV
      }
      get samples() {
        return this._samples
      }
      setSamples(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === VV && !PV) return VV;
        const tV = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, VV, XV) : this._engine.updateRenderTargetTextureSampleCount(this, VV);
        return this._samples = VV, tV
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(VV, XV, PV, tV, pV) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = VV, this._isCube = XV, this._size = PV, this._engine = tV, this._depthStencilTexture = null, this.label = pV
      }
      setTextures(VV) {
        Array.isArray(VV) ? this._textures = VV : this._textures = VV ? [VV] : null
      }
      setTexture(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[XV] !== VV && (this._textures[XV] && PV && this._textures[XV].dispose(), this._textures[XV] = VV)
      }
      setLayerAndFaceIndices(VV, XV) {
        this._layerIndices = VV, this._faceIndices = XV
      }
      setLayerAndFaceIndex() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== XV && XV >= 0 && (this._layerIndices[VV] = XV), void 0 !== PV && PV >= 0 && (this._faceIndices[VV] = PV)
      }
      createDepthStencilTexture() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = PV, this._depthStencilTextureLabel = fV, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: XV,
          comparisonFunction: VV,
          generateStencil: PV,
          isCube: this._isCube,
          samples: tV,
          depthTextureFormat: pV,
          label: fV
        }, this), this._depthStencilTexture
      }
      _shareDepth(VV) {
        this.shareDepth(VV)
      }
      shareDepth(VV) {
        this._depthStencilTexture && (VV._depthStencilTexture && VV._depthStencilTexture.dispose(), VV._depthStencilTexture = this._depthStencilTexture, VV._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(VV) {
        this.texture && this.texture._swapAndDie(VV), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let VV = null;
        if (this._isMulti) {
          const XV = this.textures;
          if (XV && XV.length > 0) {
            let PV = !1,
              tV = XV.length,
              pV = -1;
            const fV = XV[XV.length - 1]._source;
            14 !== fV && 12 !== fV || (PV = !0, pV = XV[XV.length - 1].format, tV--);
            const IV = [],
              SV = [],
              gV = [],
              jV = [],
              ZV = [],
              cV = [],
              bV = [],
              kV = {};
            for (let VV = 0; VV < tV; ++VV) {
              const PV = XV[VV];
              IV.push(PV.samplingMode), SV.push(PV.type), gV.push(PV.format);
              void 0 !== kV[PV.uniqueId] ? (jV.push(-1), bV.push(0)) : (kV[PV.uniqueId] = VV, PV.is2DArray ? (jV.push(35866), bV.push(PV.depth)) : PV.isCube ? (jV.push(34067), bV.push(0)) : PV.is3D ? (jV.push(32879), bV.push(PV.depth)) : (jV.push(3553), bV.push(0))), this._faceIndices && ZV.push(this._faceIndices[VV] ?? 0), this._layerIndices && cV.push(this._layerIndices[VV] ?? 0)
            }
            const LV = {
                samplingModes: IV,
                generateMipMaps: XV[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: PV,
                depthTextureFormat: pV,
                types: SV,
                formats: gV,
                xgV: tV,
                targetTypes: jV,
                faceIndex: ZV,
                layerIndex: cV,
                layerCounts: bV,
                label: this.label
              },
              TV = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            VV = this._engine.createMultipleRenderTarget(TV, LV);
            for (let wV = 0; wV < tV; ++wV) {
              if (-1 !== jV[wV]) continue;
              const PV = kV[XV[wV].uniqueId];
              VV.setTexture(VV.textures[PV], wV)
            }
          }
        } else {
          const XV = {};
          if (XV.generateDepthBuffer = this._generateDepthBuffer, XV.generateMipMaps = this.texture?.generateMipMaps ?? !1, XV.generateStencilBuffer = this._generateStencilBuffer, XV.samplingMode = this.texture?.samplingMode, XV.type = this.texture?.type, XV.format = this.texture?.format, XV.noColorAttachment = !this._textures, XV.label = this.label, this.isCube) VV = this._engine.createRenderTargetCubeTexture(this.width, XV);
          else {
            const PV = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            VV = this._engine.createRenderTargetTexture(PV, XV)
          }
          VV.texture && (VV.texture.isReady = !0)
        }
        return VV
      }
      _swapRenderTargetWrapper(VV) {
        if (this._textures && VV._textures)
          for (let XV = 0; XV < this._textures.length; ++XV) this._textures[XV]._swapAndDie(VV._textures[XV], !1), VV._textures[XV].isReady = !0;
        this._depthStencilTexture && VV._depthStencilTexture && (this._depthStencilTexture._swapAndDie(VV._depthStencilTexture), VV._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const VV = this._cloneRenderTargetWrapper();
        if (VV) {
          if (this._depthStencilTexture) {
            const XV = this._depthStencilTexture.samplingMode,
              PV = this._depthStencilTexture.format,
              tV = 2 === XV || 3 === XV || 11 === XV;
            VV.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, tV, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, PV, this._depthStencilTextureLabel)
          }
          this.samples > 1 && VV.setSamples(this.samples), VV._swapRenderTargetWrapper(this), VV.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let VV = 0; VV < this._textures.length; ++VV) this._textures[VV].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  43743: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      static get ForceFullSceneLoadingForIncremental() {
        return tV._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(VV) {
        tV._ForceFullSceneLoadingForIncremental = VV
      }
      static get ShowLoadingScreen() {
        return tV._ShowLoadingScreen
      }
      static set ShowLoadingScreen(VV) {
        tV._ShowLoadingScreen = VV
      }
      static get loggingLevel() {
        return tV._LoggingLevel
      }
      static set loggingLevel(VV) {
        tV._LoggingLevel = VV
      }
      static get CleanBoneMatrixWeights() {
        return tV._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(VV) {
        tV._CleanBoneMatrixWeights = VV
      }
    }
    tV._ForceFullSceneLoadingForIncremental = !1, tV._ShowLoadingScreen = !0, tV._CleanBoneMatrixWeights = !1, tV._LoggingLevel = 0
  },
  43426: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(41666);
    const pV = new Map;

    function fV(VV, XV) {
      (function(VV) {
        return pV.delete(VV)
      })(VV) && tV.d.Warn(`Extension with the name '${VV}' already exists`), pV.set(VV, XV)
    }

    function IV(VV, XV) {
      "image/ktx" !== XV && "image/ktx2" !== XV || (VV = ".ktx"), pV.has(VV) || (VV.endsWith(".ies") && fV(".ies", (async () => await PV.e(645).then((() => PV(55524))).then((VV => new VV._IESTextureLoader)))), VV.endsWith(".dds") && fV(".dds", (async () => await PV.e(643).then((() => PV(55530))).then((VV => new VV._DDSTextureLoader)))), VV.endsWith(".basis") && fV(".basis", (async () => await PV.e(646).then((() => PV(55539))).then((VV => new VV._BasisTextureLoader)))), VV.endsWith(".env") && fV(".env", (async () => await Promise.all([PV.e(647), PV.e(644)]).then((() => PV(55547))).then((VV => new VV._ENVTextureLoader)))), VV.endsWith(".hdr") && fV(".hdr", (async () => await PV.e(648).then((() => PV(55596))).then((VV => new VV._HDRTextureLoader)))), (VV.endsWith(".ktx") || VV.endsWith(".ktx2")) && (fV(".ktx", (async () => await PV.e(649).then((() => PV(55598))).then((VV => new VV._KTXTextureLoader)))), fV(".ktx2", (async () => await PV.e(649).then((() => PV(55598))).then((VV => new VV._KTXTextureLoader))))), VV.endsWith(".tga") && fV(".tga", (async () => await PV.e(650).then((() => PV(55612))).then((VV => new VV._TGATextureLoader)))), VV.endsWith(".exr") && fV(".exr", (async () => await PV.e(651).then((() => PV(55621))).then((VV => new VV._ExrTextureLoader)))));
      const tV = pV.get(VV);
      return tV ? Promise.resolve(tV(XV)) : null
    }
  },
  43762: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      g: () => jV
    });
    var tV = PV(43615),
      pV = PV(43363),
      fV = PV(40011);
    class IV extends tV.e {
      get PPV() {
        return this._subMaterials
      }
      set PPV(VV) {
        this._subMaterials = VV, this._hookArray(VV)
      }
      getChildren() {
        return this.PPV
      }
      constructor(VV, XV) {
        super(VV, XV, !0), this._waitingSubMaterialsUniqueIds = [], this.xJ().addMultiMaterial(this), this.PPV = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(VV) {
        var XV = this;
        const PV = VV.push;
        VV.push = function() {
          for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
          const IV = PV.apply(VV, pV);
          return XV._markAllSubMeshesAsTexturesDirty(), IV
        };
        const tV = VV.splice;
        VV.splice = (XV, PV) => {
          const pV = tV.call(VV, XV, PV ?? VV.length);
          return this._markAllSubMeshesAsTexturesDirty(), pV
        }
      }
      getSubMaterial(VV) {
        return VV < 0 || VV >= this.PPV.length ? this.xJ().defaultMaterial : this.PPV[VV]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.PPV.map((VV => VV ? VV.getActiveTextures() : [])))
      }
      hasTexture(VV) {
        if (super.hasTexture(VV)) return !0;
        for (let XV = 0; XV < this.PPV.length; XV++)
          if (this.PPV[XV]?.hasTexture(VV)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(VV, XV, PV) {
        for (let tV = 0; tV < this.PPV.length; tV++) {
          const pV = this.PPV[tV];
          if (pV) {
            if (pV._storeEffectOnSubMeshes) {
              if (!pV.isReadyForSubMesh(VV, XV, PV)) return !1;
              continue
            }
            if (!pV.isReady(VV)) return !1
          }
        }
        return !0
      }
      clone(VV, XV) {
        const PV = new IV(VV, this.xJ());
        for (let tV = 0; tV < this.PPV.length; tV++) {
          let pV;
          const fV = this.PPV[tV];
          pV = XV && fV ? fV.clone(VV + "-" + fV.name) : this.PPV[tV], PV.PPV.push(pV)
        }
        return PV
      }
      serialize() {
        const VV = {};
        VV.name = this.name, VV.id = this.id, VV.uniqueId = this.uniqueId, pV.b && (VV.tags = pV.b.GetTags(this)), VV.materialsUniqueIds = [], VV.materials = [];
        for (let XV = 0; XV < this.PPV.length; XV++) {
          const PV = this.PPV[XV];
          PV ? (VV.materialsUniqueIds.push(PV.uniqueId), VV.materials.push(PV.id)) : (VV.materialsUniqueIds.push(null), VV.materials.push(null))
        }
        return VV
      }
      dispose(VV, XV, PV) {
        const tV = this.xJ();
        if (!tV) return;
        if (PV)
          for (let fV = 0; fV < this.PPV.length; fV++) {
            const PV = this.PPV[fV];
            PV && PV.dispose(VV, XV)
          }
        const pV = tV.multiMaterials.indexOf(this);
        pV >= 0 && tV.multiMaterials.splice(pV, 1), super.dispose(VV, XV)
      }
    }
    let SV = !1;

    function gV(VV, XV) {
      const PV = new IV(VV.name, XV);
      if (PV.id = VV.id, PV._loadedUniqueId = VV.uniqueId, pV.b && pV.b.AddTagsTo(PV, VV.tags), VV.materialsUniqueIds) PV._waitingSubMaterialsUniqueIds = VV.materialsUniqueIds;
      else
        for (const tV of VV.materials) PV.PPV.push(XV.getLastMaterialById(tV));
      return PV
    }

    function jV() {
      SV || (SV = !0, IV.ParseMultiMaterial = gV, (0, fV.g)("BABYLON.MultiMaterial", IV))
    }
  },
  43552: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV, pV, fV = PV(39969);
    ! function(VV) {
      VV[VV.LOCAL = 0] = "LOCAL", VV[VV.WORLD = 1] = "WORLD", VV[VV.BONE = 2] = "BONE"
    }(tV || (tV = {}));
    class IV {}
    IV.X = new fV.o(1, 0, 0), IV.Y = new fV.o(0, 1, 0), IV.Z = new fV.o(0, 0, 1),
      function(VV) {
        VV[VV.X = 0] = "X", VV[VV.Y = 1] = "Y", VV[VV.Z = 2] = "Z"
      }(pV || (pV = {}))
  },
  43320: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => jV
    });
    var tV = PV(39969);
    const pV = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      fV = [() => 1, VV => VV.y, VV => VV.z, VV => VV.x, VV => VV.x * VV.y, VV => VV.y * VV.z, VV => 3 * VV.z * VV.z - 1, VV => VV.x * VV.z, VV => VV.x * VV.x - VV.y * VV.y],
      IV = (VV, XV) => pV[VV] * fV[VV](XV),
      SV = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class gV {
      constructor() {
        this.preScaled = !1, this.l00 = tV.o.Zero(), this.l1_1 = tV.o.Zero(), this.l10 = tV.o.Zero(), this.l11 = tV.o.Zero(), this.l2_2 = tV.o.Zero(), this.l2_1 = tV.o.Zero(), this.l20 = tV.o.Zero(), this.l21 = tV.o.Zero(), this.l22 = tV.o.Zero()
      }
      addLight(VV, XV, PV) {
        tV.l.hL[0].set(XV.r, XV.g, XV.b);
        const pV = tV.l.hL[0],
          fV = tV.l.hL[1];
        pV.scaleToRef(PV, fV), fV.scaleToRef(IV(0, VV), tV.l.hL[2]), this.l00.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(1, VV), tV.l.hL[2]), this.l1_1.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(2, VV), tV.l.hL[2]), this.l10.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(3, VV), tV.l.hL[2]), this.l11.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(4, VV), tV.l.hL[2]), this.l2_2.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(5, VV), tV.l.hL[2]), this.l2_1.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(6, VV), tV.l.hL[2]), this.l20.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(7, VV), tV.l.hL[2]), this.l21.addInPlace(tV.l.hL[2]), fV.scaleToRef(IV(8, VV), tV.l.hL[2]), this.l22.addInPlace(tV.l.hL[2])
      }
      scaleInPlace(VV) {
        this.l00.scaleInPlace(VV), this.l1_1.scaleInPlace(VV), this.l10.scaleInPlace(VV), this.l11.scaleInPlace(VV), this.l2_2.scaleInPlace(VV), this.l2_1.scaleInPlace(VV), this.l20.scaleInPlace(VV), this.l21.scaleInPlace(VV), this.l22.scaleInPlace(VV)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(SV[0]), this.l1_1.scaleInPlace(SV[1]), this.l10.scaleInPlace(SV[2]), this.l11.scaleInPlace(SV[3]), this.l2_2.scaleInPlace(SV[4]), this.l2_1.scaleInPlace(SV[5]), this.l20.scaleInPlace(SV[6]), this.l21.scaleInPlace(SV[7]), this.l22.scaleInPlace(SV[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(pV[0]), this.l1_1.scaleInPlace(pV[1]), this.l10.scaleInPlace(pV[2]), this.l11.scaleInPlace(pV[3]), this.l2_2.scaleInPlace(pV[4]), this.l2_1.scaleInPlace(pV[5]), this.l20.scaleInPlace(pV[6]), this.l21.scaleInPlace(pV[7]), this.l22.scaleInPlace(pV[8])
      }
      updateFromArray(VV) {
        return tV.o.FromArrayToRef(VV[0], 0, this.l00), tV.o.FromArrayToRef(VV[1], 0, this.l1_1), tV.o.FromArrayToRef(VV[2], 0, this.l10), tV.o.FromArrayToRef(VV[3], 0, this.l11), tV.o.FromArrayToRef(VV[4], 0, this.l2_2), tV.o.FromArrayToRef(VV[5], 0, this.l2_1), tV.o.FromArrayToRef(VV[6], 0, this.l20), tV.o.FromArrayToRef(VV[7], 0, this.l21), tV.o.FromArrayToRef(VV[8], 0, this.l22), this
      }
      updateFromFloatsArray(VV) {
        return tV.o.FromFloatsToRef(VV[0], VV[1], VV[2], this.l00), tV.o.FromFloatsToRef(VV[3], VV[4], VV[5], this.l1_1), tV.o.FromFloatsToRef(VV[6], VV[7], VV[8], this.l10), tV.o.FromFloatsToRef(VV[9], VV[10], VV[11], this.l11), tV.o.FromFloatsToRef(VV[12], VV[13], VV[14], this.l2_2), tV.o.FromFloatsToRef(VV[15], VV[16], VV[17], this.l2_1), tV.o.FromFloatsToRef(VV[18], VV[19], VV[20], this.l20), tV.o.FromFloatsToRef(VV[21], VV[22], VV[23], this.l21), tV.o.FromFloatsToRef(VV[24], VV[25], VV[26], this.l22), this
      }
      static FromArray(VV) {
        return (new gV).updateFromArray(VV)
      }
      static FromPolynomial(VV) {
        const XV = new gV;
        return XV.l00 = VV.xx.scale(.376127).add(VV.yy.scale(.376127)).add(VV.zz.scale(.376126)), XV.l1_1 = VV.y.scale(.977204), XV.l10 = VV.z.scale(.977204), XV.l11 = VV.x.scale(.977204), XV.l2_2 = VV.xy.scale(1.16538), XV.l2_1 = VV.yz.scale(1.16538), XV.l20 = VV.zz.scale(1.34567).subtract(VV.xx.scale(.672834)).subtract(VV.yy.scale(.672834)), XV.l21 = VV.zx.scale(1.16538), XV.l22 = VV.xx.scale(1.16538).subtract(VV.yy.scale(1.16538)), XV.l1_1.scaleInPlace(-1), XV.l11.scaleInPlace(-1), XV.l2_1.scaleInPlace(-1), XV.l21.scaleInPlace(-1), XV.scaleInPlace(Math.PI), XV
      }
    }
    class jV {
      constructor() {
        this.x = tV.o.Zero(), this.y = tV.o.Zero(), this.z = tV.o.Zero(), this.xx = tV.o.Zero(), this.yy = tV.o.Zero(), this.zz = tV.o.Zero(), this.xy = tV.o.Zero(), this.yz = tV.o.Zero(), this.zx = tV.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = gV.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(VV) {
        tV.l.hL[0].IPV(VV.r, VV.g, VV.b);
        const XV = tV.l.hL[0];
        this.xx.addInPlace(XV), this.yy.addInPlace(XV), this.zz.addInPlace(XV)
      }
      scaleInPlace(VV) {
        this.x.scaleInPlace(VV), this.y.scaleInPlace(VV), this.z.scaleInPlace(VV), this.xx.scaleInPlace(VV), this.yy.scaleInPlace(VV), this.zz.scaleInPlace(VV), this.yz.scaleInPlace(VV), this.zx.scaleInPlace(VV), this.xy.scaleInPlace(VV)
      }
      updateFromHarmonics(VV) {
        return this._harmonics = VV, this.x.oB(VV.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.oB(VV.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.oB(VV.l10), this.z.scaleInPlace(1.02333), this.xx.oB(VV.l00), tV.l.hL[0].oB(VV.l20).scaleInPlace(.247708), tV.l.hL[1].oB(VV.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).UgV(tV.l.hL[0]).addInPlace(tV.l.hL[1]), this.yy.oB(VV.l00), this.yy.scaleInPlace(.886277).UgV(tV.l.hL[0]).UgV(tV.l.hL[1]), this.zz.oB(VV.l00), tV.l.hL[0].oB(VV.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(tV.l.hL[0]), this.yz.oB(VV.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.oB(VV.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.oB(VV.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(VV) {
        return (new jV).updateFromHarmonics(VV)
      }
      static FromArray(VV) {
        const XV = new jV;
        return tV.o.FromArrayToRef(VV[0], 0, XV.x), tV.o.FromArrayToRef(VV[1], 0, XV.y), tV.o.FromArrayToRef(VV[2], 0, XV.z), tV.o.FromArrayToRef(VV[3], 0, XV.xx), tV.o.FromArrayToRef(VV[4], 0, XV.yy), tV.o.FromArrayToRef(VV[5], 0, XV.zz), tV.o.FromArrayToRef(VV[6], 0, XV.yz), tV.o.FromArrayToRef(VV[7], 0, XV.zx), tV.o.FromArrayToRef(VV[8], 0, XV.xy), XV
      }
    }
  },
  43757: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => aV,
      d: () => zV
    });
    var tV = PV(43335),
      pV = PV(39997),
      fV = PV(39969),
      IV = PV(43483),
      SV = PV(43730),
      gV = PV(43759),
      jV = PV(43476),
      ZV = PV(43635),
      cV = PV(43472);
    class bV {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new fV.o(0, 0, 0), this._diffPositionForCollisions = new fV.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var kV, LV, TV, wV = PV(43221),
      nV = PV(43410),
      eV = PV(43643),
      sV = PV(40089),
      YV = PV(39975),
      UV = PV(43552),
      CV = PV(41666),
      lV = PV(43343),
      EV = PV(43238),
      OV = PV(40011);

    function FV(VV, XV) {
      return VV - Math.floor(VV / XV) * XV
    }

    function KV(VV, XV, PV) {
      VV instanceof Float32Array ? fV.b.FromArrayToRef(VV, XV, PV) : PV.IPV((0, nV.e)(VV[XV]), (0, nV.e)(VV[XV + 1]), (0, nV.e)(VV[XV + 2]), (0, nV.e)(VV[XV + 3]), (0, nV.e)(VV[XV + 4]), (0, nV.e)(VV[XV + 5]), (0, nV.e)(VV[XV + 6]), (0, nV.e)(VV[XV + 7]), (0, nV.e)(VV[XV + 8]), (0, nV.e)(VV[XV + 9]), (0, nV.e)(VV[XV + 10]), (0, nV.e)(VV[XV + 11]), (0, nV.e)(VV[XV + 12]), (0, nV.e)(VV[XV + 13]), (0, nV.e)(VV[XV + 14]), (0, nV.e)(VV[XV + 15]))
    }

    function rV(VV, XV, PV, tV, pV, SV, gV, jV, ZV) {
      const cV = PV.texture,
        bV = cV?.getInternalTexture(),
        kV = bV?._bufferView;
      if (!(kV instanceof Float32Array) && !(kV instanceof Uint16Array)) return CV.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const LV = cV.getSize(),
        TV = function(VV, XV) {
          const PV = VV.y - VV.x + 1,
            tV = XV * VV.w / PV,
            pV = tV < 1 ? 0 : 1,
            fV = PV - pV;
          let IV = FV(tV - Math.floor(tV), 1) * fV;
          return IV = FV(IV + VV.z, fV), Math.floor(IV) + VV.x + pV
        }(tV, PV.time);
      if (!isFinite(TV) || TV < 0 || TV >= LV.height) return CV.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const wV = fV.l.hL[0],
        nV = fV.l.Matrix[0],
        eV = fV.l.Matrix[1],
        sV = TV * LV.width * 4,
        YV = XV === IV.k.NormalKind ? fV.o.TransformNormalFromFloatsToRef : fV.o.TransformCoordinatesFromFloatsToRef;
      for (let fV = 0, IV = 0; fV < VV.length; fV += 3, IV += 4) {
        let XV, PV;
        for (nV.reset(), XV = 0; XV < 4 && XV < ZV; XV++) PV = SV[IV + XV], PV > 0 && (KV(kV, sV + 16 * Math.floor(pV[IV + XV]), eV), eV.scaleAndAddToRef(PV, nV));
        if (gV && jV)
          for (XV = 0; XV < 4 && XV + 4 < ZV; XV++) PV = jV[IV + XV], PV > 0 && (KV(kV, sV + 16 * Math.floor(gV[IV + XV]), eV), eV.scaleAndAddToRef(PV, nV));
        YV(VV[fV], VV[fV + 1], VV[fV + 2], nV, wV), wV.toArray(VV, fV)
      }
      return !0
    }
    class WV {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = fV.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class dV {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new WV, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new bV, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let aV = (() => {
        var VV;
        let XV, bV = gV.d,
          kV = [];
        return VV = class extends bV {
          static get BILLBOARDMODE_NONE() {
            return gV.d.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return gV.d.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return gV.d.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return gV.d.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return gV.d.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return gV.d.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(VV) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = VV
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(VV) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = VV
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(VV) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = VV
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(VV) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = VV
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(VV) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = VV
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(VV) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== VV && (this._internalAbstractMeshDataInfo._morphTargetManager = VV, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(VV) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== VV && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = VV, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(VV) {
            return !!super._updateNonUniformScalingState(VV) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(VV) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = VV
          }
          set ub(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(VV)
          }
          set onCollisionPositionChange(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(VV)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(VV) {
            if (this._internalAbstractMeshDataInfo._visibility === VV) return;
            const XV = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = VV, (1 === XV && 1 !== VV || 1 !== XV && 1 === VV) && this._markSubMeshesAsDirty((VV => {
              VV.markAsMiscDirty(), VV.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(VV) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = VV
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(VV) {
            this._internalAbstractMeshDataInfo._renderingGroupId = VV
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(VV) {
            if (!Number.isInteger(VV) || VV < 0 || VV > 255 || 0 !== VV && 0 === (63 & VV)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = VV
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(VV) {
            this._setMaterial(VV)
          }
          _setMaterial(VV) {
            this._internalAbstractMeshDataInfo._material !== VV && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = VV, VV && VV.meshMap && (VV.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.YF && (this.resetDrawCache(void 0, null == VV), this._unBindEffect()))
          }
          getMaterialForRenderPass(VV) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[VV]
          }
          setMaterialForRenderPass(VV, XV) {
            this.resetDrawCache(VV), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const PV = this._internalAbstractMeshDataInfo._materialForRenderPass[VV];
            PV?.meshMap?.[this.uniqueId] && (PV.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[VV] = XV, XV && XV.meshMap && (XV.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(VV) {
            this._internalAbstractMeshDataInfo._receiveShadows !== VV && (this._internalAbstractMeshDataInfo._receiveShadows = VV, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(VV) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== VV && (this._internalAbstractMeshDataInfo._hasVertexAlpha = VV, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(VV) {
            this._internalAbstractMeshDataInfo._useVertexColors !== VV && (this._internalAbstractMeshDataInfo._useVertexColors = VV, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(VV) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== VV && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = VV, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(VV) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== VV && (this._internalAbstractMeshDataInfo._numBoneInfluencers = VV, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(VV) {
            this._internalAbstractMeshDataInfo._applyFog !== VV && (this._internalAbstractMeshDataInfo._applyFog = VV, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(VV) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = VV
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(VV) {
            VV !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = VV, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(VV) ? -1 : VV
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = VV
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(VV) ? -1 : VV
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = VV
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(VV) {
            const XV = this._internalAbstractMeshDataInfo._skeleton;
            XV && XV.needInitialSkinMatrix && XV._unregisterMeshWithPoseMatrix(this), VV && VV.needInitialSkinMatrix && VV._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = VV, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(XV) {
            var PV;
            let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(XV, tV, !1), PV = this, this._internalAbstractMeshDataInfo = new dV, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = VV.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new pV.b, this.onCollisionPositionChangeObservable = new pV.b, this.onMaterialChangedObservable = new pV.b, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.AT = VV.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = sV.d.Red(), this.outlineWidth = .02, this.overlayColor = sV.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.oL = !1, this.JL = !1, this.actionManager = null, this.ellipsoid = new fV.o(.5, 1, .5), this.ellipsoidOffset = new fV.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new sV.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                kN: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new pV.b, this._onCollisionPositionChange = function(VV, XV) {
                let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                XV.subtractToRef(PV._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, PV._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), PV._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > EV.d.CollisionsEpsilon && PV.position.addInPlace(PV._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), tV && PV.onCollideObservable.notifyObservers(tV), PV.onCollisionPositionChangeObservable.notifyObservers(PV.position)
              }, tV = this.xJ(), this.layerMask = tV.defaultRenderableLayerMask, tV.YfV(this), this._resyncLightSources(), this._uniformBuffer = new cV.e(this.xJ().QL(), void 0, void 0, XV, !this.xJ().QL().isWebGPU), this._buildUniformLayout(), tV.performancePriority) {
              case 2:
                this.JL = !0;
              case 1:
                this.oL = !0, this.AT = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(VV) {
            const XV = this._uniformBuffer;
            XV.JXV("world", VV), XV.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), XV.update()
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
          toString(VV) {
            let XV = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            XV += ", # of submeshes: " + (this.YF ? this.YF.length : 0);
            const PV = this._internalAbstractMeshDataInfo._skeleton;
            return PV && (XV += ", skeleton: " + PV.name), VV && (XV += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], XV += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.kN ? "YES" : "NO")), XV
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== gV.d.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(VV) {
            let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (XV || this.actionManager.isRecursive)) {
              if (!VV) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(VV)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(VV, !1) : null
          }
          _releaseRenderPassId(VV) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.YF) {
              for (const VV of this.YF) VV._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const VV of this.xJ().lights) VV.isEnabled() && VV.canAffectMesh(this) && this._lightSources.push(VV);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(VV) {
            const XV = VV.isEnabled() && VV.canAffectMesh(this),
              PV = this._lightSources.indexOf(VV);
            let tV = !1;
            if (-1 === PV) {
              if (!XV) return;
              this._lightSources.push(VV)
            } else {
              if (XV) return;
              tV = !0, this._lightSources.splice(PV, 1)
            }
            this._markSubMeshesAsLightDirty(tV)
          }
          _unBindEffect() {
            for (const VV of this.YF) VV.setEffect(null)
          }
          _removeLightSource(VV, XV) {
            const PV = this._lightSources.indexOf(VV); - 1 !== PV && (this._lightSources.splice(PV, 1), this._markSubMeshesAsLightDirty(XV))
          }
          _markSubMeshesAsDirty(VV) {
            if (this.YF)
              for (const XV of this.YF)
                for (let PV = 0; PV < XV._drawWrappers.length; ++PV) {
                  const tV = XV._drawWrappers[PV];
                  tV && tV.defines && tV.defines.markAllAsDirty && VV(tV.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((XV => XV.markAsLightDirty(VV)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((VV => VV.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((VV => VV.markAsMiscDirty()))
          }
          NtV(VV) {
            return this._currentRenderId = Number.MAX_VALUE, super.NtV(VV), this._isDirty = !0, this
          }
          resetDrawCache(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.YF)
              for (const PV of this.YF) PV.resetDrawCache(VV, XV)
          }
          get isBlocked() {
            return !1
          }
          getLOD(VV) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          EfV() {
            return null
          }
          getVerticesData(VV) {
            return null
          }
          setVerticesData(VV, XV, PV, tV) {
            return this
          }
          updateVerticesData(VV, XV, PV, tV) {
            return this
          }
          setIndices(VV, XV) {
            return this
          }
          isVerticesDataPresent(VV) {
            return !1
          }
          oR() {
            return this._masterMesh ? this._masterMesh.oR() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.oR()
          }
          setBoundingInfo(VV) {
            return this._boundingInfo = VV, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(VV, XV, PV) {
            return this._boundingInfo = new ZV.e(VV, XV, PV), this._boundingInfo
          }
          normalizeToUnitCube() {
            let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(VV, XV, PV)
          }
          get useBones() {
            return this.skeleton && this.xJ().skeletonsEnabled && this.isVerticesDataPresent(IV.k.MatricesIndicesKind) && this.isVerticesDataPresent(IV.k.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(VV) {}
          _activate(VV, XV) {
            return this._renderId = VV, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === gV.d.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get mJ() {
            return !1
          }
          get NgV() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(VV, XV, PV) {
            return this.position.addInPlace(this.calcMovePOV(VV, XV, PV)), this
          }
          calcMovePOV(VV, XV, PV) {
            const tV = new fV.b;
            (this.rotationQuaternion ? this.rotationQuaternion : fV.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(tV);
            const pV = fV.o.Zero(),
              IV = this.definedFacingForward ? -1 : 1;
            return fV.o.TransformCoordinatesFromFloatsToRef(VV * IV, XV, PV * IV, tV, pV), pV
          }
          rotatePOV(VV, XV, PV) {
            return this.rotation.addInPlace(this.calcRotatePOV(VV, XV, PV)), this
          }
          calcRotatePOV(VV, XV, PV) {
            const tV = this.definedFacingForward ? 1 : -1;
            return new fV.o(VV * tV, XV, PV * tV)
          }
          _refreshBoundingInfo(VV, XV) {
            if (VV) {
              const PV = (0, eV.g)(VV, 0, this.getTotalVertices(), XV);
              this._boundingInfo ? this._boundingInfo.reConstruct(PV.minimum, PV.maximum) : this._boundingInfo = new ZV.e(PV.minimum, PV.maximum)
            }
            if (this.YF)
              for (let PV = 0; PV < this.YF.length; PV++) this.YF[PV].refreshBoundingInfo(VV);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(VV) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(VV.minimum, VV.maximum) : this._boundingInfo = new ZV.e(VV.minimum, VV.maximum), this.YF)
              for (let XV = 0; XV < this.YF.length; XV++) this.YF[XV].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(VV, XV, PV, tV, pV, SV, gV) {
            ! function(VV, XV, PV, tV, pV, SV, gV) {
              const jV = fV.l.hL[0],
                ZV = fV.l.Matrix[0],
                cV = fV.l.Matrix[1],
                bV = XV === IV.k.NormalKind ? fV.o.TransformNormalFromFloatsToRef : fV.o.TransformCoordinatesFromFloatsToRef;
              for (let IV = 0, kV = 0; IV < VV.length; IV += 3, kV += 4) {
                let XV, LV;
                for (ZV.reset(), XV = 0; XV < 4; XV++) LV = pV[kV + XV], LV > 0 && (fV.b.FromFloat32ArrayToRefScaled(PV, Math.floor(16 * tV[kV + XV]), LV, cV), ZV.addToSelf(cV));
                if (SV && gV)
                  for (XV = 0; XV < 4; XV++) LV = gV[kV + XV], LV > 0 && (fV.b.FromFloat32ArrayToRefScaled(PV, Math.floor(16 * SV[kV + XV]), LV, cV), ZV.addToSelf(cV));
                bV(VV[IV], VV[IV + 1], VV[IV + 2], ZV, jV), jV.toArray(VV, IV)
              }
            }(VV, XV, PV, tV, pV, SV, gV)
          }
          _getData(XV, PV) {
            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IV.k.PositionKind;
            const pV = XV.cache,
              SV = VV => {
                if (pV) {
                  const XV = pV._vertexData || (pV._vertexData = {});
                  return XV[VV] || this.copyVerticesData(VV, XV), XV[VV]
                }
                return this.getVerticesData(VV)
              };
            if (PV || (PV = SV(tV)), !PV) return null;
            pV ? (pV._outputData ? pV._outputData.set(PV) : pV._outputData = new Float32Array(PV), PV = pV._outputData) : (XV.applyMorph && this.morphTargetManager || XV.applySkeleton && this.skeleton || XV.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (PV = PV.slice()), XV.applyMorph && this.morphTargetManager && function(VV, XV, PV) {
              let tV;
              switch (XV) {
                case IV.k.PositionKind:
                  tV = VV => VV.getPositions();
                  break;
                case IV.k.NormalKind:
                  tV = VV => VV.getNormals();
                  break;
                case IV.k.TangentKind:
                  tV = VV => VV.getTangents();
                  break;
                case IV.k.UVKind:
                  tV = VV => VV.getUVs();
                  break;
                case IV.k.UV2Kind:
                  tV = VV => VV.getUV2s();
                  break;
                case IV.k.ColorKind:
                  tV = VV => VV.getColors();
                  break;
                default:
                  return
              }
              for (let pV = 0; pV < VV.length; pV++) {
                let XV = VV[pV];
                for (let fV = 0; fV < PV.numTargets; fV++) {
                  const IV = PV.getTarget(fV),
                    SV = IV.influence;
                  if (0 !== SV) {
                    const PV = tV(IV);
                    PV && (XV += (PV[pV] - VV[pV]) * SV)
                  }
                }
                VV[pV] = XV
              }
            }(PV, tV, this.morphTargetManager);
            const gV = this.bakedVertexAnimationManager;
            let jV = !1;
            if (XV.applyBakedVertexAnimation && gV?.isEnabled) {
              const VV = SV(IV.k.MatricesIndicesKind),
                pV = SV(IV.k.MatricesWeightsKind);
              if (pV && VV) {
                const fV = this.numBoneInfluencers > 4,
                  ZV = fV ? SV(IV.k.MatricesIndicesExtraKind) : null,
                  cV = fV ? SV(IV.k.MatricesWeightsExtraKind) : null;
                jV = rV(PV, tV, gV, XV.bakedVertexAnimationSettings ?? gV.animationParameters, VV, pV, ZV, cV, this.numBoneInfluencers)
              }
            }
            if (!jV && XV.applySkeleton && this.skeleton) {
              const XV = SV(IV.k.MatricesIndicesKind),
                pV = SV(IV.k.MatricesWeightsKind);
              if (pV && XV) {
                const fV = this.numBoneInfluencers > 4,
                  gV = fV ? SV(IV.k.MatricesIndicesExtraKind) : null,
                  jV = fV ? SV(IV.k.MatricesWeightsExtraKind) : null,
                  ZV = this.skeleton.getTransformMatrices(this);
                VV._ApplySkeleton(PV, tV, ZV, XV, pV, gV, jV)
              }
            }
            if (!1 !== XV.updatePositionsArray && tV === IV.k.PositionKind) {
              const VV = this._internalAbstractMeshDataInfo._positions || [],
                XV = VV.length;
              if (VV.length = PV.length / 3, XV < VV.length)
                for (let PV = XV; PV < VV.length; PV++) VV[PV] = new fV.o;
              for (let tV = 0, pV = 0; tV < VV.length; tV++, pV += 3) VV[tV].IPV(PV[pV], PV[pV + 1], PV[pV + 2]);
              this._internalAbstractMeshDataInfo._positions = VV
            }
            return PV
          }
          getNormalsData() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: VV,
              applyMorph: XV,
              updatePositionsArray: !1
            }, null, IV.k.NormalKind)
          }
          Z8() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: VV,
              applyMorph: XV,
              updatePositionsArray: !1
            }, PV, IV.k.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new ZV.e(fV.o.Zero(), fV.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(VV) {
            if (!this.YF) return this;
            const XV = this.YF.length;
            for (let PV = 0; PV < XV; PV++) {
              const tV = this.YF[PV];
              (XV > 1 || !tV.IsGlobal) && tV.updateBoundingInfo(VV)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.JL || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(VV) {
            return this.oR().isInFrustum(VV, this.cullingStrategy)
          }
          isCompletelyInFrustum(VV) {
            return this.oR().isCompletelyInFrustum(VV)
          }
          hgV(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = arguments.length > 2 ? arguments[2] : void 0;
            const tV = this.oR(),
              pV = VV.oR();
            if (tV.intersects(pV, XV)) return !0;
            if (PV)
              for (const fV of this.getChildMeshes())
                if (fV.hgV(VV, XV, !0)) return !0;
            return !1
          }
          intersectsPoint(VV) {
            return this.oR().intersectsPoint(VV)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(VV) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = VV
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(VV) {
            let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const PV = this.xJ().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = PV.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, PV.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, VV, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, XV), this
          }
          _collideForSubMesh(VV, XV, PV) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!VV._lastColliderWorldVertices || !VV._lastColliderTransformMatrix.equals(XV)) {
              VV._lastColliderTransformMatrix = XV.clone(), VV._lastColliderWorldVertices = [], VV._trianglePlanes = [];
              const PV = VV.verticesStart,
                tV = VV.verticesStart + VV.verticesCount;
              for (let pV = PV; pV < tV; pV++) VV._lastColliderWorldVertices.push(fV.o.TransformCoordinates(this._positions[pV], XV))
            }
            return PV._collide(VV._trianglePlanes, VV._lastColliderWorldVertices, this.EfV(), VV.indexStart, VV.indexStart + VV.indexCount, VV.verticesStart, !!VV.NL(), this, this._shouldConvertRHS(), 7 === VV.NL()?.fillMode), this
          }
          _processCollisionsForSubMeshes(VV, XV) {
            const PV = this._scene.getCollidingSubMeshCandidates(this, VV),
              tV = PV.length;
            for (let pV = 0; pV < tV; pV++) {
              const fV = PV.data[pV];
              tV > 1 && !fV._checkCollision(VV) || this._collideForSubMesh(fV, XV, VV)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(VV) {
            if (!this.oR()._checkCollision(VV)) return this;
            const XV = fV.l.Matrix[0],
              PV = fV.l.Matrix[1];
            return fV.b.ScalingToRef(1 / VV._radius.x, 1 / VV._radius.y, 1 / VV._radius.z, XV), this.worldMatrixFromCache.multiplyToRef(XV, PV), this._processCollisionsForSubMeshes(VV, PV), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(VV, XV, PV) {
            let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              pV = arguments.length > 4 ? arguments[4] : void 0,
              IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const SV = new jV.d,
              gV = this.getClassName(),
              ZV = "InstancedLinesMesh" === gV || "LinesMesh" === gV || "GreasedLineMesh" === gV ? this.intersectionThreshold : 0,
              cV = this.oR();
            if (!this.YF) return SV;
            if (!IV && (!VV.intersectsSphere(cV.OgV, ZV) || !VV.intersectsBox(cV.boundingBox, ZV))) return SV;
            if (tV) return SV.hit = !IV, SV.pickedMesh = IV ? null : this, SV.distance = IV ? 0 : fV.o.Distance(VV.origin, cV.OgV.center), SV.subMeshId = 0, SV;
            if (!this._generatePointsArray()) return SV;
            let bV = null;
            const kV = this._scene.getIntersectingSubMeshCandidates(this, VV),
              LV = kV.length;
            let TV = !1;
            for (let fV = 0; fV < LV; fV++) {
              const VV = kV.data[fV].NL();
              if (VV && (7 == VV.fillMode || 0 == VV.fillMode || 1 == VV.fillMode || 2 == VV.fillMode || 4 == VV.fillMode)) {
                TV = !0;
                break
              }
            }
            if (!TV) return SV.hit = !0, SV.pickedMesh = this, SV.distance = fV.o.Distance(VV.origin, cV.OgV.center), SV.subMeshId = -1, SV;
            for (let fV = 0; fV < LV; fV++) {
              const tV = kV.data[fV];
              if (LV > 1 && !IV && !tV.canIntersects(VV)) continue;
              const pV = tV.intersects(VV, this._positions, this.EfV(), XV, PV);
              if (pV && (XV || !bV || pV.distance < bV.distance) && (bV = pV, bV.subMeshId = tV._id, bV._internalSubMeshId = fV, XV)) break
            }
            if (bV) {
              const XV = pV ?? this.getWorldMatrix(),
                PV = fV.l.hL[0],
                tV = fV.l.hL[1];
              fV.o.TransformCoordinatesToRef(VV.origin, XV, PV), VV.direction.scaleToRef(bV.distance, tV);
              const IV = fV.o.TransformNormal(tV, XV).addInPlace(PV);
              return SV.hit = !0, SV.distance = fV.o.Distance(PV, IV), SV.pickedPoint = IV, SV.pickedMesh = this, SV.bu = bV.bu || 0, SV.bv = bV.bv || 0, SV.subMeshFaceId = bV.faceId, SV.faceId = bV.faceId + kV.data[bV._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), SV.subMeshId = bV.subMeshId, SV
            }
            return SV
          }
          clone(VV, XV, PV) {
            return null
          }
          releaseSubMeshes() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.YF)
              for (; this.YF.length;) this.YF[0].dispose(VV);
            else this.YF = [];
            return this
          }
          dispose(VV) {
            let XV, PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const tV = this.xJ();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), tV.freeActiveMeshes(), tV.freeRenderingGroups(), tV.renderingManager.maintainStateBetweenFrames && tV.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((VV => VV !== this && VV.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), XV = 0; XV < this._intersectionsInProgress.length; XV++) {
              const VV = this._intersectionsInProgress[XV],
                PV = VV._intersectionsInProgress.indexOf(this);
              VV._intersectionsInProgress.splice(PV, 1)
            }
            this._intersectionsInProgress.length = 0;
            const pV = tV.lights;
            for (const IV of pV) {
              let VV = IV.includedOnlyMeshes.indexOf(this); - 1 !== VV && IV.includedOnlyMeshes.splice(VV, 1), VV = IV.excludedMeshes.indexOf(this), -1 !== VV && IV.excludedMeshes.splice(VV, 1);
              const XV = IV.getShadowGenerators();
              if (XV) {
                const PV = XV.values();
                for (let XV = PV.next(); !0 !== XV.done; XV = PV.next()) {
                  const PV = XV.value.getShadowMap();
                  PV && PV.renderList && (VV = PV.renderList.indexOf(this), -1 !== VV && PV.renderList.splice(VV, 1))
                }
              }
            }
            this.releaseSubMeshes(tV._isDisposing);
            const fV = tV.QL();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, fV.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), fV.wipeCaches(), tV.iN(this), this._parentContainer) {
              const VV = this._parentContainer.meshes.indexOf(this);
              VV > -1 && this._parentContainer.meshes.splice(VV, 1), this._parentContainer = null
            }
            if (PV && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !VV)
              for (XV = 0; XV < tV.uF.length; XV++) tV.uF[XV].emitter === this && (tV.uF[XV].dispose(), XV--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(VV, PV)
          }
          _initFacetData() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            VV.facetNormals || (VV.facetNormals = []), VV.facetPositions || (VV.facetPositions = []), VV.facetPartitioning || (VV.facetPartitioning = new Array), VV.facetNb = this.EfV().length / 3 | 0, VV.partitioningSubdivisions = VV.partitioningSubdivisions ? VV.partitioningSubdivisions : 10, VV.partitioningBBoxRatio = VV.partitioningBBoxRatio ? VV.partitioningBBoxRatio : 1.01;
            for (let XV = 0; XV < VV.facetNb; XV++) VV.facetNormals[XV] = fV.o.Zero(), VV.facetPositions[XV] = fV.o.Zero();
            return VV.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            VV.facetDataEnabled || this._initFacetData();
            const XV = this.getVerticesData(IV.k.PositionKind),
              PV = this.EfV(),
              tV = this.getVerticesData(IV.k.NormalKind)?.slice(),
              pV = this.oR();
            if (VV.facetDepthSort && !VV.facetDepthSortEnabled) {
              if (VV.facetDepthSortEnabled = !0, PV instanceof Uint16Array) VV.depthSortedIndices = new Uint16Array(PV);
              else if (PV instanceof Uint32Array) VV.depthSortedIndices = new Uint32Array(PV);
              else {
                let XV = !1;
                for (let VV = 0; VV < PV.length; VV++)
                  if (PV[VV] > 65535) {
                    XV = !0;
                    break
                  } VV.depthSortedIndices = XV ? new Uint32Array(PV) : new Uint16Array(PV)
              }
              if (VV.facetDepthSortFunction = function(VV, XV) {
                  return XV.sqDistance - VV.sqDistance
                }, !VV.facetDepthSortFrom) {
                const XV = this.xJ().activeCamera;
                VV.facetDepthSortFrom = XV ? XV.position : fV.o.Zero()
              }
              VV.depthSortedFacets = [];
              for (let XV = 0; XV < VV.facetNb; XV++) {
                const PV = {
                  ind: 3 * XV,
                  sqDistance: 0
                };
                VV.depthSortedFacets.push(PV)
              }
              VV.invertedMatrix = fV.b.Identity(), VV.facetDepthSortOrigin = fV.o.Zero()
            }
            VV.bbSize.x = pV.maximum.x - pV.minimum.x > YV.e ? pV.maximum.x - pV.minimum.x : YV.e, VV.bbSize.y = pV.maximum.y - pV.minimum.y > YV.e ? pV.maximum.y - pV.minimum.y : YV.e, VV.bbSize.z = pV.maximum.z - pV.minimum.z > YV.e ? pV.maximum.z - pV.minimum.z : YV.e;
            let gV = VV.bbSize.x > VV.bbSize.y ? VV.bbSize.x : VV.bbSize.y;
            if (gV = gV > VV.bbSize.z ? gV : VV.bbSize.z, VV.subDiv.max = VV.partitioningSubdivisions, VV.subDiv.X = Math.floor(VV.subDiv.max * VV.bbSize.x / gV), VV.subDiv.Y = Math.floor(VV.subDiv.max * VV.bbSize.y / gV), VV.subDiv.Z = Math.floor(VV.subDiv.max * VV.bbSize.z / gV), VV.subDiv.X = VV.subDiv.X < 1 ? 1 : VV.subDiv.X, VV.subDiv.Y = VV.subDiv.Y < 1 ? 1 : VV.subDiv.Y, VV.subDiv.Z = VV.subDiv.Z < 1 ? 1 : VV.subDiv.Z, VV.facetParameters.facetNormals = this.getFacetLocalNormals(), VV.facetParameters.facetPositions = this.getFacetLocalPositions(), VV.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), VV.facetParameters.bInfo = pV, VV.facetParameters.bbSize = VV.bbSize, VV.facetParameters.subDiv = VV.subDiv, VV.facetParameters.ratio = this.partitioningBBoxRatio, VV.facetParameters.depthSort = VV.facetDepthSort, VV.facetDepthSort && VV.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(VV.invertedMatrix), fV.o.TransformCoordinatesToRef(VV.facetDepthSortFrom, VV.invertedMatrix, VV.facetDepthSortOrigin), VV.facetParameters.distanceTo = VV.facetDepthSortOrigin), VV.facetParameters.depthSortedFacets = VV.depthSortedFacets, tV && SV.c.ComputeNormals(XV, PV, tV, VV.facetParameters), VV.facetDepthSort && VV.facetDepthSortEnabled) {
              VV.depthSortedFacets.sort(VV.facetDepthSortFunction);
              const XV = VV.depthSortedIndices.length / 3 | 0;
              for (let tV = 0; tV < XV; tV++) {
                const XV = VV.depthSortedFacets[tV].ind;
                VV.depthSortedIndices[3 * tV] = PV[XV], VV.depthSortedIndices[3 * tV + 1] = PV[XV + 1], VV.depthSortedIndices[3 * tV + 2] = PV[XV + 2]
              }
              this.updateIndices(VV.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            return VV.facetNormals || this.updateFacetData(), VV.facetNormals
          }
          getFacetLocalPositions() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            return VV.facetPositions || this.updateFacetData(), VV.facetPositions
          }
          getFacetLocalPartitioning() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            return VV.facetPartitioning || this.updateFacetData(), VV.facetPartitioning
          }
          getFacetPosition(VV) {
            const XV = fV.o.Zero();
            return this.getFacetPositionToRef(VV, XV), XV
          }
          getFacetPositionToRef(VV, XV) {
            const PV = this.getFacetLocalPositions()[VV],
              tV = this.getWorldMatrix();
            return fV.o.TransformCoordinatesToRef(PV, tV, XV), this
          }
          getFacetNormal(VV) {
            const XV = fV.o.Zero();
            return this.getFacetNormalToRef(VV, XV), XV
          }
          getFacetNormalToRef(VV, XV) {
            const PV = this.getFacetLocalNormals()[VV];
            return fV.o.TransformNormalToRef(PV, this.getWorldMatrix(), XV), this
          }
          getFacetsAtLocalCoordinates(VV, XV, PV) {
            const tV = this.oR(),
              pV = this._internalAbstractMeshDataInfo._facetData,
              fV = Math.floor((VV - tV.minimum.x * pV.partitioningBBoxRatio) * pV.subDiv.X * pV.partitioningBBoxRatio / pV.bbSize.x),
              IV = Math.floor((XV - tV.minimum.y * pV.partitioningBBoxRatio) * pV.subDiv.Y * pV.partitioningBBoxRatio / pV.bbSize.y),
              SV = Math.floor((PV - tV.minimum.z * pV.partitioningBBoxRatio) * pV.subDiv.Z * pV.partitioningBBoxRatio / pV.bbSize.z);
            return fV < 0 || fV > pV.subDiv.max || IV < 0 || IV > pV.subDiv.max || SV < 0 || SV > pV.subDiv.max ? null : pV.facetPartitioning[fV + pV.subDiv.max * IV + pV.subDiv.max * pV.subDiv.max * SV]
          }
          getClosestFacetAtCoordinates(VV, XV, PV, tV) {
            let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const SV = this.getWorldMatrix(),
              gV = fV.l.Matrix[5];
            SV.invertToRef(gV);
            const jV = fV.l.hL[8];
            fV.o.TransformCoordinatesFromFloatsToRef(VV, XV, PV, gV, jV);
            const ZV = this.getClosestFacetAtLocalCoordinates(jV.x, jV.y, jV.z, tV, pV, IV);
            return tV && fV.o.TransformCoordinatesFromFloatsToRef(tV.x, tV.y, tV.z, SV, tV), ZV
          }
          getClosestFacetAtLocalCoordinates(VV, XV, PV, tV) {
            let pV, fV, IV, SV, gV, jV, ZV, cV, bV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              kV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              LV = null;
            const TV = this.getFacetLocalPositions(),
              wV = this.getFacetLocalNormals(),
              nV = this.getFacetsAtLocalCoordinates(VV, XV, PV);
            if (!nV) return null;
            let eV, sV, YV, UV, CV = Number.MAX_VALUE;
            for (let lV = 0; lV < nV.length; lV++) sV = nV[lV], YV = wV[sV], UV = TV[sV], SV = (VV - UV.x) * YV.x + (XV - UV.y) * YV.y + (PV - UV.z) * YV.z, (!bV || bV && kV && SV >= 0 || bV && !kV && SV <= 0) && (SV = YV.x * UV.x + YV.y * UV.y + YV.z * UV.z, gV = -(YV.x * VV + YV.y * XV + YV.z * PV - SV) / (YV.x * YV.x + YV.y * YV.y + YV.z * YV.z), jV = VV + YV.x * gV, ZV = XV + YV.y * gV, cV = PV + YV.z * gV, pV = jV - VV, fV = ZV - XV, IV = cV - PV, eV = pV * pV + fV * fV + IV * IV, eV < CV && (CV = eV, LV = sV, tV && (tV.x = jV, tV.y = ZV, tV.z = cV)));
            return LV
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const VV = this._internalAbstractMeshDataInfo._facetData;
            return VV.facetDataEnabled && (VV.facetDataEnabled = !1, VV.facetPositions = [], VV.facetNormals = [], VV.facetPartitioning = new Array, VV.facetParameters = {}, VV.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(VV, XV) {
            return this
          }
          createNormals(VV) {
            const XV = this.getVerticesData(IV.k.PositionKind),
              PV = this.EfV();
            let tV;
            return tV = this.isVerticesDataPresent(IV.k.NormalKind) ? this.getVerticesData(IV.k.NormalKind) : [], SV.c.ComputeNormals(XV, PV, tV, {
              useRightHandedSystem: this.xJ().useRightHandedSystem
            }), this.setVerticesData(IV.k.NormalKind, tV, VV), this
          }
          async optimizeIndicesAsync() {
            const VV = this.EfV();
            if (!VV) return this;
            const {
              OptimizeIndices: XV
            } = await PV.e(687).then((() => PV(56300)));
            return XV(VV), this.setIndices(VV, this.getTotalVertices()), this
          }
          alignWithNormal(VV, XV) {
            XV || (XV = UV.b.Y);
            const PV = fV.l.hL[0],
              tV = fV.l.hL[1];
            return fV.o.CrossToRef(XV, VV, tV), fV.o.CrossToRef(VV, tV, PV), this.rotationQuaternion ? fV.f.RotationQuaternionFromAxisToRef(PV, VV, tV, this.rotationQuaternion) : fV.o.RotationFromAxisToRef(PV, VV, tV, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, wV.l)("EdgesRenderer")
          }
          enableEdgesRendering(VV, XV, PV) {
            throw (0, wV.l)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.uF.filter((VV => VV.emitter === this))
          }
        }, (() => {
          const PV = "function" === typeof Symbol && Symbol.metadata ? Object.create(bV[Symbol.metadata] ?? null) : void 0;
          XV = [lV.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, tV.j)(VV, null, XV, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: VV => "_ApplySkeleton" in VV,
              get: VV => VV._ApplySkeleton
            },
            metadata: PV
          }, null, kV), PV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PV
          })
        })(), VV.OCCLUSION_TYPE_NONE = ((0, tV.k)(VV, kV), 0), VV.OCCLUSION_TYPE_OPTIMISTIC = 1, VV.OCCLUSION_TYPE_STRICT = 2, VV.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, VV.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, VV.CULLINGSTRATEGY_STANDARD = 0, VV.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, VV.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, VV.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, VV.DefaultIsPickable = !0, VV
      })(),
      iV = !1;

    function zV() {
      iV || (iV = !0, (0, OV.g)("BABYLON.AbstractMesh", aV))
    }(kV = aV.prototype).createOrUpdateSubmeshesOctree ?? (kV.createOrUpdateSubmeshesOctree = (0, wV.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (LV = aV.prototype).getPhysicsImpostor ?? (LV.getPhysicsImpostor = (0, wV.j)("AbstractMesh", "getPhysicsImpostor")), (TV = aV.prototype).setPhysicsLinkWith ?? (TV.setPhysicsLinkWith = (0, wV.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(aV.prototype, "occlusionRetryCount") || Object.defineProperty(aV.prototype, "occlusionRetryCount", (0, wV.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(aV.prototype, "occlusionType") || Object.defineProperty(aV.prototype, "occlusionType", (0, wV.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(aV.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(aV.prototype, "occlusionQueryAlgorithmType", (0, wV.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(aV.prototype, "isOccluded") || Object.defineProperty(aV.prototype, "isOccluded", (0, wV.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(aV.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(aV.prototype, "isOcclusionQueryInProgress", (0, wV.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(aV.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(aV.prototype, "forceRenderingWhenOccluded", (0, wV.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(aV.prototype, "occlusionForRenderPassId") || Object.defineProperty(aV.prototype, "occlusionForRenderPassId", (0, wV.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(aV.prototype, "decalMap") || Object.defineProperty(aV.prototype, "decalMap", (0, wV.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(aV.prototype, "uR") || Object.defineProperty(aV.prototype, "uR", (0, wV.g)("AbstractMesh", "uR")), Object.getOwnPropertyDescriptor(aV.prototype, "physicsImpostor") || Object.defineProperty(aV.prototype, "physicsImpostor", (0, wV.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(aV.prototype, "showBoundingBox") || Object.defineProperty(aV.prototype, "showBoundingBox", (0, wV.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(aV.prototype, "edgesRenderer") || Object.defineProperty(aV.prototype, "edgesRenderer", (0, wV.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(aV.prototype, "renderOutline") || Object.defineProperty(aV.prototype, "renderOutline", (0, wV.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(aV.prototype, "renderOverlay") || Object.defineProperty(aV.prototype, "renderOverlay", (0, wV.g)("AbstractMesh", "renderOverlay"))
  },
  43736: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => nV
    });
    var tV = PV(39969),
      pV = PV(40089),
      fV = PV(43730),
      IV = PV(43483),
      SV = PV(43622),
      gV = PV(43743),
      jV = PV(43635),
      ZV = PV(43439),
      cV = PV(41666),
      bV = PV(43363),
      kV = PV(43643),
      LV = PV(39991),
      TV = PV(43751),
      wV = PV(43405);
    class nV {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(VV) {
        this._boundingBias ? this._boundingBias.oB(VV) : this._boundingBias = VV.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(VV) {
        const XV = new nV(nV.RandomId(), VV.xJ());
        return XV.applyToMesh(VV), XV
      }
      get meshes() {
        return this._meshes
      }
      constructor(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new tV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new tV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = XV || LV.c.LastCreatedScene, this._scene && (this.id = VV, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.QL(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = pV, null !== IV && (this._totalVertices = IV), PV ? this.setAllVerticesData(PV, pV) : null === IV && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), fV && (this.applyToMesh(fV), fV.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      xJ() {
        return this._scene
      }
      QL() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let VV = 0; VV < this._meshes.length; VV++)
          if (!this._meshes[VV].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const VV = new Set;
        for (const XV in this._vertexBuffers) VV.add(this._vertexBuffers[XV].getWrapperBuffer());
        VV.forEach((VV => {
          VV._rebuild()
        }))
      }
      setAllVerticesData(VV, XV) {
        VV.applyToGeometry(this, XV), this._notifyUpdate()
      }
      setVerticesData(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0;
        PV && Array.isArray(XV) && (XV = new Float32Array(XV));
        const pV = new IV.k(this._engine, XV, VV, {
          updatable: PV,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: tV,
          label: "Geometry_" + this.id + "_" + VV
        });
        this.setVerticesBuffer(pV)
      }
      removeVerticesData(VV) {
        this._vertexBuffers[VV] && (this._vertexBuffers[VV].dispose(), delete this._vertexBuffers[VV]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const pV = VV.getKind();
        this._vertexBuffers[pV] && PV && this._vertexBuffers[pV].dispose(), VV._buffer && VV._ownsBuffer && VV._buffer._increaseReferences(), this._vertexBuffers[pV] = VV;
        const fV = this._meshes,
          SV = fV.length;
        if (pV === IV.k.PositionKind) {
          this._totalVertices = XV ?? VV._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : VV.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const PV = this._extend && this._extend.minimum || new tV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            pV = this._extend && this._extend.maximum || new tV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let VV = 0; VV < SV; VV++) {
            const XV = fV[VV];
            XV.buildBoundingInfo(PV, pV), XV._createGlobalSubMesh(XV.isUnIndexed), XV.computeWorldMatrix(!0), XV.synchronizeInstances()
          }
        }
        this._notifyUpdate(pV)
      }
      updateVerticesDataDirectly(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pV = this.getVertexBuffer(VV);
        pV && (pV.updateDirectly(XV, PV, tV), this._notifyUpdate(VV))
      }
      updateVerticesData(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this.getVertexBuffer(VV);
        tV && (tV.update(XV), VV === IV.k.PositionKind && this._updateBoundingInfo(PV, XV), this._notifyUpdate(VV))
      }
      _updateBoundingInfo(VV, XV) {
        if (VV && this._updateExtend(XV), this._resetPointsArrayCache(), VV) {
          const VV = this._meshes;
          for (const XV of VV) {
            XV.hasBoundingInfo ? XV.oR().reConstruct(this._extend.minimum, this._extend.maximum) : XV.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const VV = XV.YF;
            for (const XV of VV) XV.refreshBoundingInfo()
          }
        }
      }
      _bind(VV, XV, PV, tV) {
        if (!VV) return;
        void 0 === XV && (XV = this._indexBuffer);
        const pV = this.getVertexBuffers();
        if (!pV) return;
        if (XV != this._indexBuffer || !this._vertexArrayObjects && !tV) return void this._engine.bindBuffers(pV, XV, VV, PV);
        const fV = tV || this._vertexArrayObjects,
          IV = this._engine;
        fV[VV.key] || (fV[VV.key] = IV.recordVertexArrayObject(pV, XV, VV, PV)), IV.bindVertexArrayObject(fV[VV.key], XV)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(VV, XV, PV) {
        const tV = this.getVertexBuffer(VV);
        return tV ? tV.getFloatData(this._totalVertices, PV || XV && 1 !== this._meshes.length) : null
      }
      copyVerticesData(VV, XV) {
        const PV = this.getVertexBuffer(VV);
        if (!PV) return;
        XV[VV] || (XV[VV] = new Float32Array(this._totalVertices * PV.getSize()));
        const tV = PV.getData();
        tV && (0, wV.f)(tV, PV.getSize(), PV.type, PV.byteOffset, PV.byteStride, PV.normalized, this._totalVertices, XV[VV])
      }
      isVertexBufferUpdatable(VV) {
        const XV = this._vertexBuffers[VV];
        return !!XV && XV.isUpdatable()
      }
      getVertexBuffer(VV) {
        return this.isReady() ? this._vertexBuffers[VV] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(VV) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[VV] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(VV)
      }
      getVerticesDataKinds() {
        const VV = [];
        let XV;
        if (!this._vertexBuffers && this._delayInfo)
          for (XV in this._delayInfo) VV.push(XV);
        else
          for (XV in this._vertexBuffers) VV.push(XV);
        return VV
      }
      updateIndices(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const tV = VV.length !== this._indices.length;
            if (PV || (this._indices = VV.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, VV, XV), tV)
              for (const VV of this._meshes) VV._createGlobalSubMesh(!0)
          } else this.setIndices(VV, null, !0)
      }
      setIndexBuffer(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = VV, this._totalVertices = XV, this._totalIndices = PV, VV.is32Bits = null === tV ? XV > 65535 : tV;
        for (const pV of this._meshes) pV._createGlobalSubMesh(!0), pV.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = VV, this._indexBufferIsUpdatable = PV, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, PV, "Geometry_" + this.id + "_IndexBuffer")), void 0 != XV && (this._totalVertices = XV);
        for (const pV of this._meshes) pV._createGlobalSubMesh(!tV), pV.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      EfV(VV, XV) {
        if (!this.isReady()) return null;
        const PV = this._indices;
        return XV || VV && 1 !== this._meshes.length ? PV.slice() : PV
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        VV && this._vertexArrayObjects && this._vertexArrayObjects[VV.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[VV.key]), delete this._vertexArrayObjects[VV.key])
      }
      releaseForMesh(VV, XV) {
        const PV = this._meshes,
          tV = PV.indexOf(VV); - 1 !== tV && (PV.splice(tV, 1), this._vertexArrayObjects && VV._invalidateInstanceVertexArrayObject(), VV._geometry = null, 0 === PV.length && XV && this.dispose())
      }
      applyToMesh(VV) {
        if (VV._geometry === this) return;
        const XV = VV._geometry;
        XV && XV.releaseForMesh(VV), this._vertexArrayObjects && VV._invalidateInstanceVertexArrayObject();
        const PV = this._meshes;
        VV._geometry = this, VV._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), PV.push(VV), this.isReady() ? this._applyToMesh(VV) : this._boundingInfo && VV.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!VV && (VV = this.getVerticesData(IV.k.PositionKind), !VV)) return;
          this._extend = (0, kV.g)(VV, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(VV) {
        for (const XV in this._vertexBuffers) {
          const PV = this._vertexBuffers[XV];
          PV._buffer.getBuffer() || PV.create(), XV === IV.k.PositionKind && (this._extend || this._updateExtend(), VV.buildBoundingInfo(this._extend.minimum, this._extend.maximum), VV._createGlobalSubMesh(VV.isUnIndexed), VV._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), VV._syncGeometryWithMorphTargetManager(), VV.synchronizeInstances()
      }
      _notifyUpdate(VV) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, VV), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const XV of this._meshes) XV._markSubMeshesAsAttributesDirty()
      }
      load(VV, XV) {
        2 !== this.delayLoadState && (this.isReady() ? XV && XV() : (this.delayLoadState = 2, this._queueLoad(VV, XV)))
      }
      _queueLoad(VV, XV) {
        this.delayLoadingFile && (VV.addPendingData(this), (async () => {
          try {
            const PV = await VV._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void VV.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(PV), this), this.delayLoadState = 1, this._delayInfo = [], VV.removePendingData(this);
            const tV = this._meshes,
              pV = tV.length;
            for (let VV = 0; VV < pV; VV++) this._applyToMesh(tV[VV]);
            XV && XV()
          } catch (PV) {
            VV.removePendingData(this), VV.WK || cV.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${PV}`)
          }
        })())
      }
      toLeftHanded() {
        const VV = this.EfV(!1);
        if (null != VV && VV.length > 0) {
          for (let XV = 0; XV < VV.length; XV += 3) {
            const PV = VV[XV + 0];
            VV[XV + 0] = VV[XV + 2], VV[XV + 2] = PV
          }
          this.setIndices(VV)
        }
        const XV = this.getVerticesData(IV.k.PositionKind, !1);
        if (null != XV && XV.length > 0) {
          for (let VV = 0; VV < XV.length; VV += 3) XV[VV + 2] = -XV[VV + 2];
          this.setVerticesData(IV.k.PositionKind, XV, !1)
        }
        const PV = this.getVerticesData(IV.k.NormalKind, !1);
        if (null != PV && PV.length > 0) {
          for (let VV = 0; VV < PV.length; VV += 3) PV[VV + 2] = -PV[VV + 2];
          this.setVerticesData(IV.k.NormalKind, PV, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const VV = this.getVerticesData(IV.k.PositionKind);
        if (!VV || 0 === VV.length) return !1;
        for (let XV = 3 * this._positionsCache.length, PV = this._positionsCache.length; XV < VV.length; XV += 3, ++PV) this._positionsCache[PV] = tV.o.FromArray(VV, XV);
        for (let XV = 0, PV = 0; XV < VV.length; XV += 3, ++PV) this._positionsCache[PV].set(VV[0 + XV], VV[1 + XV], VV[2 + XV]);
        return this._positionsCache.length = VV.length / 3, this._positions = this._positionsCache, !0
      }
      WK() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const PV in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[PV]);
          this._vertexArrayObjects = {};
          const VV = this._meshes,
            XV = VV.length;
          for (let PV = 0; PV < XV; PV++) VV[PV]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const VV = this._meshes,
          XV = VV.length;
        let PV;
        for (PV = 0; PV < XV; PV++) this.releaseForMesh(VV[PV]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const tV in this._vertexBuffers) this._vertexBuffers[tV].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const VV = this._parentContainer.geometries.indexOf(this);
          VV > -1 && this._parentContainer.geometries.splice(VV, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(VV) {
        const XV = new nV(VV, this._scene),
          PV = this.EfV(void 0, !0);
        PV && XV.setIndices(PV);
        let tV, pV = !1;
        for (tV in this._vertexBuffers) {
          const VV = this.getVertexBuffer(tV),
            PV = VV.getData();
          if (!PV) continue;
          const fV = VV.isUpdatable(),
            SV = VV.getSize(),
            {
              type: gV,
              byteOffset: jV,
              byteStride: ZV,
              normalized: cV
            } = VV;
          pV = pV || fV;
          let bV = this._totalVertices;
          if (VV.getIsInstanced()) {
            let VV;
            VV = PV instanceof Array ? 4 * PV.length : PV.byteLength, bV = VV / ZV
          }
          const kV = (0, wV.r)(PV, SV, gV, jV, ZV, bV, !0),
            LV = new IV.k(this._engine, kV, tV, {
              updatable: fV,
              useBytes: !1,
              stride: SV,
              size: SV,
              offset: 0,
              type: gV,
              normalized: cV,
              takeBufferOwnership: !0,
              instanced: VV.getIsInstanced()
            });
          XV.setVerticesBuffer(LV, bV)
        }
        for (tV in XV._updatable = pV, XV.delayLoadState = this.delayLoadState, XV.delayLoadingFile = this.delayLoadingFile, XV._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) XV._delayInfo = XV._delayInfo || [], XV._delayInfo.push(tV);
        return XV._boundingInfo = new jV.e(this._extend.minimum, this._extend.maximum), XV
      }
      serialize() {
        const VV = {};
        return VV.id = this.id, VV.uniqueId = this.uniqueId, VV.updatable = this._updatable, bV.b && bV.b.HasTags(this) && (VV.tags = bV.b.GetTags(this)), VV
      }
      _toNumberArray(VV) {
        return Array.isArray(VV) ? VV : Array.prototype.slice.call(VV)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const VV in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, VV) && (this._vertexBuffers[VV]._buffer._data = null)
      }
      serializeVerticeData() {
        const VV = this.serialize();
        return this.isVerticesDataPresent(IV.k.PositionKind) && (VV.positions = this._toNumberArray(this.getVerticesData(IV.k.PositionKind)), this.isVertexBufferUpdatable(IV.k.PositionKind) && (VV.positionsUpdatable = !0)), this.isVerticesDataPresent(IV.k.NormalKind) && (VV.normals = this._toNumberArray(this.getVerticesData(IV.k.NormalKind)), this.isVertexBufferUpdatable(IV.k.NormalKind) && (VV.normalsUpdatable = !0)), this.isVerticesDataPresent(IV.k.TangentKind) && (VV.tangents = this._toNumberArray(this.getVerticesData(IV.k.TangentKind)), this.isVertexBufferUpdatable(IV.k.TangentKind) && (VV.tangentsUpdatable = !0)), this.isVerticesDataPresent(IV.k.UVKind) && (VV.uvs = this._toNumberArray(this.getVerticesData(IV.k.UVKind)), this.isVertexBufferUpdatable(IV.k.UVKind) && (VV.uvsUpdatable = !0)), this.isVerticesDataPresent(IV.k.UV2Kind) && (VV.uvs2 = this._toNumberArray(this.getVerticesData(IV.k.UV2Kind)), this.isVertexBufferUpdatable(IV.k.UV2Kind) && (VV.uvs2Updatable = !0)), this.isVerticesDataPresent(IV.k.UV3Kind) && (VV.uvs3 = this._toNumberArray(this.getVerticesData(IV.k.UV3Kind)), this.isVertexBufferUpdatable(IV.k.UV3Kind) && (VV.uvs3Updatable = !0)), this.isVerticesDataPresent(IV.k.UV4Kind) && (VV.uvs4 = this._toNumberArray(this.getVerticesData(IV.k.UV4Kind)), this.isVertexBufferUpdatable(IV.k.UV4Kind) && (VV.uvs4Updatable = !0)), this.isVerticesDataPresent(IV.k.UV5Kind) && (VV.uvs5 = this._toNumberArray(this.getVerticesData(IV.k.UV5Kind)), this.isVertexBufferUpdatable(IV.k.UV5Kind) && (VV.uvs5Updatable = !0)), this.isVerticesDataPresent(IV.k.UV6Kind) && (VV.uvs6 = this._toNumberArray(this.getVerticesData(IV.k.UV6Kind)), this.isVertexBufferUpdatable(IV.k.UV6Kind) && (VV.uvs6Updatable = !0)), this.isVerticesDataPresent(IV.k.ColorKind) && (VV.colors = this._toNumberArray(this.getVerticesData(IV.k.ColorKind)), this.isVertexBufferUpdatable(IV.k.ColorKind) && (VV.colorsUpdatable = !0)), this.isVerticesDataPresent(IV.k.MatricesIndicesKind) && (VV.matricesIndices = this._toNumberArray(this.getVerticesData(IV.k.MatricesIndicesKind)), VV.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(IV.k.MatricesIndicesKind) && (VV.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(IV.k.MatricesWeightsKind) && (VV.matricesWeights = this._toNumberArray(this.getVerticesData(IV.k.MatricesWeightsKind)), this.isVertexBufferUpdatable(IV.k.MatricesWeightsKind) && (VV.matricesWeightsUpdatable = !0)), VV.indices = this._toNumberArray(this.EfV()), VV
      }
      static ExtractFromMesh(VV, XV) {
        const PV = VV._geometry;
        return PV ? PV.copy(XV) : null
      }
      static RandomId() {
        return ZV.i.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(VV, XV) {
        for (let PV = 0; PV < XV.geometries.length; PV++)
          if (XV.geometries[PV]._loadedUniqueId === VV) return XV.geometries[PV];
        return null
      }
      static _ImportGeometry(VV, XV) {
        const PV = XV.xJ(),
          tV = VV.geometryUniqueId,
          fV = VV.geometryId;
        if (tV || fV) {
          const VV = tV ? this._GetGeometryByLoadedUniqueId(tV, PV) : PV.getGeometryById(fV);
          VV && VV.applyToMesh(XV)
        } else if (VV instanceof ArrayBuffer) {
          const PV = XV._binaryInfo;
          if (PV.positionsAttrDesc && PV.positionsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.positionsAttrDesc.offset, PV.positionsAttrDesc.count);
            XV.setVerticesData(IV.k.PositionKind, tV, !1)
          }
          if (PV.normalsAttrDesc && PV.normalsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.normalsAttrDesc.offset, PV.normalsAttrDesc.count);
            XV.setVerticesData(IV.k.NormalKind, tV, !1)
          }
          if (PV.tangetsAttrDesc && PV.tangetsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.tangetsAttrDesc.offset, PV.tangetsAttrDesc.count);
            XV.setVerticesData(IV.k.TangentKind, tV, !1)
          }
          if (PV.uvsAttrDesc && PV.uvsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvsAttrDesc.offset, PV.uvsAttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UVKind, tV, !1)
          }
          if (PV.uvs2AttrDesc && PV.uvs2AttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvs2AttrDesc.offset, PV.uvs2AttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UV2Kind, tV, !1)
          }
          if (PV.uvs3AttrDesc && PV.uvs3AttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvs3AttrDesc.offset, PV.uvs3AttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UV3Kind, tV, !1)
          }
          if (PV.uvs4AttrDesc && PV.uvs4AttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvs4AttrDesc.offset, PV.uvs4AttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UV4Kind, tV, !1)
          }
          if (PV.uvs5AttrDesc && PV.uvs5AttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvs5AttrDesc.offset, PV.uvs5AttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UV5Kind, tV, !1)
          }
          if (PV.uvs6AttrDesc && PV.uvs6AttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.uvs6AttrDesc.offset, PV.uvs6AttrDesc.count);
            if (TV.c)
              for (let VV = 1; VV < tV.length; VV += 2) tV[VV] = 1 - tV[VV];
            XV.setVerticesData(IV.k.UV6Kind, tV, !1)
          }
          if (PV.colorsAttrDesc && PV.colorsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.colorsAttrDesc.offset, PV.colorsAttrDesc.count);
            XV.setVerticesData(IV.k.ColorKind, tV, !1, PV.colorsAttrDesc.stride)
          }
          if (PV.matricesIndicesAttrDesc && PV.matricesIndicesAttrDesc.count > 0) {
            const tV = new Int32Array(VV, PV.matricesIndicesAttrDesc.offset, PV.matricesIndicesAttrDesc.count),
              pV = [];
            for (let VV = 0; VV < tV.length; VV++) {
              const XV = tV[VV];
              pV.push(255 & XV), pV.push((65280 & XV) >> 8), pV.push((16711680 & XV) >> 16), pV.push(XV >> 24 & 255)
            }
            XV.setVerticesData(IV.k.MatricesIndicesKind, pV, !1)
          }
          if (PV.matricesIndicesExtraAttrDesc && PV.matricesIndicesExtraAttrDesc.count > 0) {
            const tV = new Int32Array(VV, PV.matricesIndicesExtraAttrDesc.offset, PV.matricesIndicesExtraAttrDesc.count),
              pV = [];
            for (let VV = 0; VV < tV.length; VV++) {
              const XV = tV[VV];
              pV.push(255 & XV), pV.push((65280 & XV) >> 8), pV.push((16711680 & XV) >> 16), pV.push(XV >> 24 & 255)
            }
            XV.setVerticesData(IV.k.MatricesIndicesExtraKind, pV, !1)
          }
          if (PV.matricesWeightsAttrDesc && PV.matricesWeightsAttrDesc.count > 0) {
            const tV = new Float32Array(VV, PV.matricesWeightsAttrDesc.offset, PV.matricesWeightsAttrDesc.count);
            XV.setVerticesData(IV.k.MatricesWeightsKind, tV, !1)
          }
          if (PV.indicesAttrDesc && PV.indicesAttrDesc.count > 0) {
            const tV = new Int32Array(VV, PV.indicesAttrDesc.offset, PV.indicesAttrDesc.count);
            XV.setIndices(tV, null)
          }
          if (PV.subMeshesAttrDesc && PV.subMeshesAttrDesc.count > 0) {
            const tV = new Int32Array(VV, PV.subMeshesAttrDesc.offset, 5 * PV.subMeshesAttrDesc.count);
            XV.YF = [];
            for (let VV = 0; VV < PV.subMeshesAttrDesc.count; VV++) {
              const PV = tV[5 * VV + 0],
                pV = tV[5 * VV + 1],
                fV = tV[5 * VV + 2],
                IV = tV[5 * VV + 3],
                gV = tV[5 * VV + 4];
              SV.e.AddToMesh(PV, pV, fV, IV, gV, XV)
            }
          }
        } else if (VV.positions && VV.normals && VV.indices) {
          if (XV.setVerticesData(IV.k.PositionKind, VV.positions, VV.positions._updatable || VV.positionsUpdatable), XV.setVerticesData(IV.k.NormalKind, VV.normals, VV.normals._updatable || VV.normalsUpdatable), VV.tangents && XV.setVerticesData(IV.k.TangentKind, VV.tangents, VV.tangents._updatable || VV.tangentsUpdatable), VV.uvs && XV.setVerticesData(IV.k.UVKind, VV.uvs, VV.uvs._updatable || VV.uvsUpdatable), VV.uvs2 && XV.setVerticesData(IV.k.UV2Kind, VV.uvs2, VV.uvs2._updatable || VV.uvs2Updatable), VV.uvs3 && XV.setVerticesData(IV.k.UV3Kind, VV.uvs3, VV.uvs3._updatable || VV.uvs3Updatable), VV.uvs4 && XV.setVerticesData(IV.k.UV4Kind, VV.uvs4, VV.uvs4._updatable || VV.uvs4Updatable), VV.uvs5 && XV.setVerticesData(IV.k.UV5Kind, VV.uvs5, VV.uvs5._updatable || VV.uvs5Updatable), VV.uvs6 && XV.setVerticesData(IV.k.UV6Kind, VV.uvs6, VV.uvs6._updatable || VV.uvs6Updatable), VV.colors && XV.setVerticesData(IV.k.ColorKind, pV.e.CheckColors4(VV.colors, VV.positions.length / 3), VV.colors._updatable), VV.matricesIndices)
            if (VV.matricesIndices._isExpanded || VV.matricesIndicesExpanded) delete VV.matricesIndices._isExpanded, delete VV.matricesIndicesExpanded, XV.setVerticesData(IV.k.MatricesIndicesKind, VV.matricesIndices, VV.matricesIndices._updatable || VV.matricesIndicesUpdatable);
            else {
              const PV = [];
              for (let XV = 0; XV < VV.matricesIndices.length; XV++) {
                const tV = VV.matricesIndices[XV];
                PV.push(255 & tV), PV.push((65280 & tV) >> 8), PV.push((16711680 & tV) >> 16), PV.push(tV >> 24 & 255)
              }
              XV.setVerticesData(IV.k.MatricesIndicesKind, PV, VV.matricesIndices._updatable || VV.matricesIndicesUpdatable)
            } if (VV.matricesIndicesExtra)
            if (VV.matricesIndicesExtraExpanded || VV.matricesIndicesExtra._isExpanded) delete VV.matricesIndices._isExpanded, delete VV.matricesIndicesExtraExpanded, XV.setVerticesData(IV.k.MatricesIndicesExtraKind, VV.matricesIndicesExtra, VV.matricesIndicesExtra._updatable || VV.matricesIndicesExtraUpdatable);
            else {
              const PV = [];
              for (let XV = 0; XV < VV.matricesIndicesExtra.length; XV++) {
                const tV = VV.matricesIndicesExtra[XV];
                PV.push(255 & tV), PV.push((65280 & tV) >> 8), PV.push((16711680 & tV) >> 16), PV.push(tV >> 24 & 255)
              }
              XV.setVerticesData(IV.k.MatricesIndicesExtraKind, PV, VV.matricesIndicesExtra._updatable || VV.matricesIndicesExtraUpdatable)
            } VV.matricesWeights && (nV._CleanMatricesWeights(VV, XV), XV.setVerticesData(IV.k.MatricesWeightsKind, VV.matricesWeights, VV.matricesWeights._updatable)), VV.matricesWeightsExtra && XV.setVerticesData(IV.k.MatricesWeightsExtraKind, VV.matricesWeightsExtra, VV.matricesWeights._updatable), XV.setIndices(VV.indices, null)
        }
        if (VV.YF) {
          XV.YF = [];
          for (let PV = 0; PV < VV.YF.length; PV++) {
            const tV = VV.YF[PV];
            SV.e.AddToMesh(tV.materialIndex, tV.verticesStart, tV.verticesCount, tV.indexStart, tV.indexCount, XV)
          }
        }
        XV._shouldGenerateFlatShading && (XV.convertToFlatShadedMesh(), XV._shouldGenerateFlatShading = !1), XV.computeWorldMatrix(!0), PV.onMeshImportedObservable.notifyObservers(XV)
      }
      static _CleanMatricesWeights(VV, XV) {
        const PV = .001;
        if (!gV.c.CleanBoneMatrixWeights) return;
        let tV;
        if (!(VV.skeletonId > -1)) return;
        {
          const PV = XV.xJ().getLastSkeletonById(VV.skeletonId);
          if (!PV) return;
          tV = PV.bones.length
        }
        const pV = XV.getVerticesData(IV.k.MatricesIndicesKind),
          fV = XV.getVerticesData(IV.k.MatricesIndicesExtraKind),
          SV = VV.matricesWeights,
          jV = VV.matricesWeightsExtra,
          ZV = VV.numBoneInfluencer,
          cV = SV.length;
        for (let IV = 0; IV < cV; IV += 4) {
          let VV = 0,
            XV = -1;
          for (let tV = 0; tV < 4; tV++) {
            const pV = SV[IV + tV];
            VV += pV, pV < PV && XV < 0 && (XV = tV)
          }
          if (jV)
            for (let tV = 0; tV < 4; tV++) {
              const pV = jV[IV + tV];
              VV += pV, pV < PV && XV < 0 && (XV = tV + 4)
            }
          if ((XV < 0 || XV > ZV - 1) && (XV = ZV - 1), VV > PV) {
            const XV = 1 / VV;
            for (let VV = 0; VV < 4; VV++) SV[IV + VV] *= XV;
            if (jV)
              for (let VV = 0; VV < 4; VV++) jV[IV + VV] *= XV
          } else XV >= 4 ? (jV[IV + XV - 4] = 1 - VV, fV[IV + XV - 4] = tV) : (SV[IV + XV] = 1 - VV, pV[IV + XV] = tV)
        }
        XV.setVerticesData(IV.k.MatricesIndicesKind, pV), VV.matricesWeightsExtra && XV.setVerticesData(IV.k.MatricesIndicesExtraKind, fV)
      }
      static Parse(VV, XV, PV) {
        const pV = new nV(VV.id, XV, void 0, VV.updatable);
        return pV._loadedUniqueId = VV.uniqueId, bV.b && bV.b.AddTagsTo(pV, VV.tags), VV.delayLoadingFile ? (pV.delayLoadState = 4, pV.delayLoadingFile = PV + VV.delayLoadingFile, pV._boundingInfo = new jV.e(tV.o.FromArray(VV.boundingBoxMinimum), tV.o.FromArray(VV.boundingBoxMaximum)), pV._delayInfo = [], VV.hasUVs && pV._delayInfo.push(IV.k.UVKind), VV.hasUVs2 && pV._delayInfo.push(IV.k.UV2Kind), VV.hasUVs3 && pV._delayInfo.push(IV.k.UV3Kind), VV.hasUVs4 && pV._delayInfo.push(IV.k.UV4Kind), VV.hasUVs5 && pV._delayInfo.push(IV.k.UV5Kind), VV.hasUVs6 && pV._delayInfo.push(IV.k.UV6Kind), VV.hasColors && pV._delayInfo.push(IV.k.ColorKind), VV.hasMatricesIndices && pV._delayInfo.push(IV.k.MatricesIndicesKind), VV.hasMatricesWeights && pV._delayInfo.push(IV.k.MatricesWeightsKind), pV._delayLoadingFunction = fV.c.ImportVertexData) : fV.c.ImportVertexData(VV, pV), XV.pushGeometry(pV, !0), pV
      }
    }
  },
  43778: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => cV,
      f: () => LV
    });
    var tV = PV(39969),
      pV = PV(41666),
      fV = PV(43757),
      IV = PV(43717),
      SV = PV(41663),
      gV = PV(43759),
      jV = PV(43483),
      ZV = PV(40011);
    class cV extends fV.b {
      constructor(VV, XV) {
        super(VV, XV.xJ()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, XV.hXV(this), this._sourceMesh = XV, this._unIndexed = XV._unIndexed, this.position.oB(XV.position), this.rotation.oB(XV.rotation), this.Ec.oB(XV.Ec), XV.rotationQuaternion && (this.rotationQuaternion = XV.rotationQuaternion.clone()), this.animations = XV.animations.slice();
        for (const PV of XV.getAnimationRanges()) null != PV && this.createAnimationRange(PV.name, PV.from, PV.to);
        if (this.infiniteDistance = XV.infiniteDistance, this.setPivotMatrix(XV.getPivotMatrix()), XV.skeleton || XV.morphTargetManager || !XV.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const VV = XV.oR();
          this.buildBoundingInfo(VV.minimum, VV.maximum)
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
      set receiveShadows(VV) {
        this._sourceMesh?.receiveShadows !== VV && pV.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(VV) {
        this._sourceMesh?.material !== VV && pV.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(VV) {
        this._sourceMesh?.visibility !== VV && pV.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(VV) {
        this._sourceMesh?.skeleton !== VV && pV.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(VV) {
        this._sourceMesh && VV !== this._sourceMesh.renderingGroupId && pV.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(VV) {
        this._sourceMesh && VV !== this._sourceMesh.meshBlendingTag && pV.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get RgV() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(VV) {
        return this._sourceMesh.createInstance(VV)
      }
      isReady() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(VV, !0)
      }
      getVerticesData(VV, XV, PV) {
        return this._sourceMesh.getVerticesData(VV, XV, PV)
      }
      copyVerticesData(VV, XV) {
        this._sourceMesh.copyVerticesData(VV, XV)
      }
      getVertexBuffer(VV, XV) {
        return this._sourceMesh.getVertexBuffer(VV, XV)
      }
      setVerticesData(VV, XV, PV, tV) {
        return this.RgV && this.RgV.setVerticesData(VV, XV, PV, tV), this.RgV
      }
      updateVerticesData(VV, XV, PV, tV) {
        return this.RgV && this.RgV.updateVerticesData(VV, XV, PV, tV), this.RgV
      }
      setIndices(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.RgV && this.RgV.setIndices(VV, XV), this.RgV
      }
      isVerticesDataPresent(VV) {
        return this._sourceMesh.isVerticesDataPresent(VV)
      }
      EfV() {
        return this._sourceMesh.EfV()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let VV, XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.oR().isLocked) return this;
        VV = "object" === typeof XV ? XV : {
          applySkeleton: XV,
          applyMorph: PV
        };
        const tV = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(VV, null, jV.k.PositionKind), tV), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(VV, XV) {
        if (super._activate(VV, XV), this._sourceMesh.YF || pV.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, VV), XV) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== gV.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new tV.b);
          const VV = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, tV.l.hL[7].oB(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.oB(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.oB(tV.l.hL[7]), this._currentLOD._masterMesh = VV, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get mJ() {
        return !0
      }
      getLOD(VV) {
        if (!VV) return this;
        const XV = this.RgV.getLODLevels();
        if (XV && 0 !== XV.length) {
          const XV = this.oR();
          this._currentLOD = this.RgV.getLOD(VV, XV.OgV)
        } else this._currentLOD = this.RgV;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(VV) {
        return this.RgV._preActivateForIntermediateRendering(VV)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.YF)
          for (let VV = 0; VV < this._sourceMesh.YF.length; VV++) this._sourceMesh.YF[VV].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.oR().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(VV);
        if (SV.d.DeepCopy(this, tV, ["name", "YF", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "RgV", "mJ", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "NgV", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "PjV", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), XV && (tV.parent = XV), !PV)
          for (let pV = 0; pV < this.xJ().meshes.length; pV++) {
            const VV = this.xJ().meshes[pV];
            VV.parent === this && VV.clone(VV.name, tV)
          }
        return tV.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(tV), tV
      }
      dispose(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.GXV(this), super.dispose(VV, XV)
      }
      _serializeAsParent(VV) {
        super._serializeAsParent(VV), VV.parentId = this._sourceMesh.uniqueId, VV.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = this.clone("Clone of " + (this.name || this.id), VV || this.parent, !0, XV && XV.newSourcedMesh);
        tV && PV && PV(this, tV);
        for (const pV of this.getChildTransformNodes(!0)) pV.instantiateHierarchy(tV, XV, PV);
        return tV
      }
    }
    let bV = !1;

    function kV(VV, XV, PV, tV, pV) {
      for (let fV = 0; fV < XV.length; fV++) {
        const IV = VV[XV[fV]] ?? 0,
          SV = pV + PV[fV];
        IV.toArray ? IV.toArray(tV, SV) : IV.copyToArray ? IV.copyToArray(tV, SV) : tV[SV] = IV
      }
    }

    function LV() {
      bV || (bV = !0, IV.e._instancedMeshFactory = (VV, XV) => {
        const PV = new cV(VV, XV);
        if (XV.uR) {
          PV.uR = {};
          for (const VV in XV.uR) PV.uR[VV] = XV.uR[VV]
        }
        return PV
      }, IV.e.prototype.bR = function(VV, XV) {
        if (!this.uR) {
          this.uR = {};
          for (const VV of this.instances) VV.uR = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.QL().getCaps().vertexArrayObject ? {} : void 0
        }), this.uR[VV] = null, this._userInstancedBuffersStorage.strides[VV] = XV;
        const PV = this._userInstancedBuffersStorage;
        PV.interleavedKinds = [], PV.interleavedOffsets = [], PV.interleavedRowStride = 0;
        for (const tV in PV.strides) PV.interleavedKinds.push(tV), PV.interleavedOffsets.push(PV.interleavedRowStride), PV.interleavedRowStride += PV.strides[tV];
        PV.interleavedData = new Float32Array(32 * PV.interleavedRowStride);
        for (const tV in PV.interleavedBuffers) PV.interleavedBuffers[tV].buffer.dispose();
        PV.interleavedBuffers = {}, PV.vertexBuffers[VV] = null;
        for (const tV of this.instances) tV.uR[VV] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, IV.e.prototype._processInstancedBuffers = function(VV, XV) {
        const PV = this._userInstancedBuffersStorage,
          tV = PV.interleavedRowStride;
        if (!tV) return;
        const pV = VV ? VV.length : 0,
          fV = (pV + 1) * tV;
        let IV = PV.interleavedData;
        if (IV.length < fV) {
          let VV = IV.length;
          for (; VV < fV;) VV *= 2;
          IV = PV.interleavedData = new Float32Array(VV)
        }
        const SV = PV.interleavedKinds,
          gV = PV.interleavedOffsets;
        let ZV = 0;
        XV && (kV(this.uR, SV, gV, IV, ZV), ZV += tV);
        for (let jV = 0; jV < pV; jV++) kV(VV[jV].uR, SV, gV, IV, ZV), ZV += tV;
        let cV = "shared",
          bV = PV.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (cV = this._instanceDataStorage.engine.currentRenderPassId, PV.renderPasses || (PV.renderPasses = {}), PV.renderPasses[cV] || (PV.renderPasses[cV] = {}), bV = PV.renderPasses[cV]);
        const LV = PV.interleavedBuffers[cV];
        let TV = !LV || LV.data !== IV;
        for (let jV = 0; !TV && jV < SV.length; jV++) TV = !bV[SV[jV]];
        if (!TV) return void LV.buffer.updateDirectly(IV, 0);
        LV?.buffer.dispose();
        const wV = new jV.b(this.QL(), IV, !0, tV, !1, !0);
        for (let jV = 0; jV < SV.length; jV++) {
          const VV = SV[jV],
            XV = wV.createVertexBuffer(VV, gV[jV], PV.strides[VV]);
          XV.hashCode += XV.byteOffset * 2 ** 24, bV[VV] = XV
        }
        PV.interleavedBuffers[cV] = {
          buffer: wV,
          data: IV
        }, this._invalidateInstanceVertexArrayObject()
      }, IV.e.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const VV in this._userInstancedBuffersStorage.vertexArrayObjects) this.QL().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[VV]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, IV.e.prototype._disposeInstanceSpecificData = function() {
        for (const XV in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[XV].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const XV in this.uR) this._userInstancedBuffersStorage.vertexBuffers[XV] && this._userInstancedBuffersStorage.vertexBuffers[XV].dispose();
        const VV = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (VV) {
          for (const XV in VV) VV[XV].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.uR = {}
      }, (0, ZV.g)("BABYLON.InstancedMesh", cV))
    }
  },
  43717: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => xV,
      g: () => mV,
      i: () => GV
    });
    var tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV = PV(39997),
      eV = PV(43439),
      sV = PV(43377),
      YV = PV(41663),
      UV = PV(43363),
      CV = PV(43725),
      lV = PV(43544),
      EV = PV(39969),
      OV = PV(40089),
      FV = PV(43549),
      KV = PV(43483),
      rV = PV(43730),
      WV = PV(43736),
      dV = PV(43757),
      aV = PV(43622),
      iV = PV(43615),
      zV = PV(43689),
      uV = PV(43762),
      vV = PV(43743),
      DV = PV(43358),
      BV = PV(41666),
      QV = PV(40011),
      oV = PV(43221),
      hV = PV(43501);
    class qV {
      constructor(VV, XV) {
        this.distanceOrScreenCoverage = VV, this.mesh = XV
      }
    }
    class GV {}
    class JV {
      constructor() {
        this.batchCache = new RV(this), this.batchCacheReplacementModeInFrozenMode = new RV(this), this.instancesBufferSize = 2048
      }
    }
    class NV {
      constructor() {
        this.renderPasses = {}
      }
    }
    class RV {
      constructor(VV) {
        this.parent = VV, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class MV {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class AV {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const yV = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class xV extends dV.b {
      static _GetDefaultSideOrientation(VV) {
        return VV || xV.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(VV) {
        this._internalMeshDataInfo._useLODScreenCoverage = VV, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(VV) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== VV && (VV && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(KV.k.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(KV.k.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = VV, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new nV.b), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new nV.b), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new nV.b), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new nV.b), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new nV.b), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(VV) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(VV)
      }
      get NgV() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(VV) {
        this._internalMeshDataInfo._forcedInstanceCount = VV
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(VV) {
        this._internalMeshDataInfo._sideOrientation = VV, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === VV || !this._scene.useRightHandedSystem && 0 === VV
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(VV) {
        this.sideOrientation = VV, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(VV) {
        this._internalMeshDataInfo._overrideRenderingFillMode = VV
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(VV) {
        VV && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (VV.sideOrientation = null), this._setMaterial(VV)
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
      set isUnIndexed(VV) {
        this._unIndexed !== VV && (this._unIndexed = VV, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const VV = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return VV ? VV.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const VV = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return VV ? VV.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(VV) {
        this._instanceDataStorage.manualUpdate = VV
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(VV) {
        this._instanceDataStorage.previousManualUpdate = VV
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(VV) {
        this._instanceDataStorage.forceMatrixUpdates = VV
      }
      _copySource(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pV = this.xJ();
        if (VV._geometry && VV._geometry.applyToMesh(this), YV.d.DeepCopy(VV, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "NgV", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "mJ", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "PjV", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = VV, pV.useClonedMeshMap && (VV._internalMeshDataInfo.meshMap || (VV._internalMeshDataInfo.meshMap = {}), VV._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = VV._originalBuilderSideOrientation, this._creationDataStorage = VV._creationDataStorage, VV._ranges) {
          const XV = VV._ranges;
          for (const VV in XV) Object.prototype.hasOwnProperty.call(XV, VV) && XV[VV] && this.createAnimationRange(VV, XV[VV].from, XV[VV].to)
        }
        if (VV.metadata && VV.metadata.clone ? this.metadata = VV.metadata.clone() : this.metadata = VV.metadata, this._internalMetadata = VV._internalMetadata, this.meshBlendingTag = VV.meshBlendingTag, UV.b && UV.b.HasTags(VV) && UV.b.AddTagsTo(this, UV.b.GetTags(VV, !0)), this.bC(VV.isEnabled(!1)), this.parent = VV.parent, this.setPivotMatrix(VV.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + VV.id, this.material = VV.material, !XV) {
          const pV = VV.getDescendants(!0);
          for (let VV = 0; VV < pV.length; VV++) {
            const fV = pV[VV];
            fV._isMesh ? (yV.parent = this, yV.doNotCloneChildren = XV, yV.clonePhysicsImpostor = PV, yV.cloneThinInstances = tV, fV.clone(this.name + "." + fV.name, yV)) : fV.clone && fV.clone(this.name + "." + fV.name, this)
          }
        }
        if (VV.morphTargetManager && (this.morphTargetManager = VV.morphTargetManager), (0, oV.d)(pV.getPhysicsEngine)) {
          const XV = pV.getPhysicsEngine();
          if (PV && XV)
            if (1 === XV.getPluginVersion()) {
              const PV = XV.getImpostorForPhysicsObject(VV);
              PV && (this.physicsImpostor = PV.clone(this))
            } else 2 === XV.getPluginVersion() && VV.physicsBody && VV.physicsBody.clone(this)
        }
        for (let fV = 0; fV < pV.uF.length; fV++) {
          const XV = pV.uF[fV];
          XV.emitter === VV && XV.clone(XV.name, this)
        }
        if (this.skeleton = VV.skeleton, tV && (VV._thinInstanceDataStorage.matrixData ? (this.VPV("matrix", new Float32Array(VV._thinInstanceDataStorage.matrixData), 16, !VV._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = VV._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = VV._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = VV._thinInstanceDataStorage.matrixBufferSize, VV._userThinInstanceBuffersStorage)) {
          const XV = VV._userThinInstanceBuffersStorage;
          for (const VV in XV.data) this.VPV(VV, new Float32Array(XV.data[VV]), XV.strides[VV], !XV.vertexBuffers?.[VV]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[VV] = XV.sizes[VV]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(VV) {
        let XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fV = arguments.length > 4 ? arguments[4] : void 0,
          IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(VV, PV), this._internalMeshDataInfo = new AV, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new MV, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = xV.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, PV = this.xJ(), this._instanceDataStorage = new NV, this._instanceDataStorage.engine = PV.QL(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new JV), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (VV, XV, PV) => {
          VV && PV && (this._uniformBuffer ? this.transferToEffect(XV) : PV.bindOnlyWorldMatrix(XV))
        };
        let SV = !1;
        if (tV && void 0 === tV._addToSceneRootNodes) {
          const VV = tV;
          XV = VV.parent ?? null, pV = VV.source ?? null, fV = VV.doNotCloneChildren ?? !1, IV = VV.clonePhysicsImpostor ?? !0, SV = VV.cloneThinInstances ?? !1
        } else XV = tV;
        pV && this._copySource(pV, fV, IV, SV), null !== XV && (this.parent = XV), this._instanceDataStorage.hardwareInstancedRendering = this.QL().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = VV => {
          VV.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new nV.b(this._internalMeshDataInfo._onMeshReadyObserverAdded), pV && pV.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = 0 === this.getTotalVertices() || XV && XV.doNotInstantiate && (!0 === XV.doNotInstantiate || XV.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), VV || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        tV.parent = VV || this.parent, tV.position = this.position.clone(), tV.Ec = this.Ec.clone(), this.rotationQuaternion ? tV.rotationQuaternion = this.rotationQuaternion.clone() : tV.rotation = this.rotation.clone(), PV && PV(this, tV);
        for (const pV of this.getChildTransformNodes(!0)) "InstancedMesh" === pV.getClassName() && "Mesh" === tV.getClassName() && pV.RgV === this ? pV.instantiateHierarchy(tV, {
          doNotInstantiate: XV && XV.doNotInstantiate || !1,
          newSourcedMesh: tV
        }, PV) : pV.instantiateHierarchy(tV, XV, PV);
        return tV
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(VV) {
        let XV = super.toString(VV);
        if (XV += ", n vertices: " + this.getTotalVertices(), XV += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let PV = 0; PV < this.animations.length; PV++) XV += ", animation[0]: " + this.animations[PV].toString(VV);
        if (VV)
          if (this._geometry) {
            const VV = this.EfV(),
              PV = this.getVerticesData(KV.k.PositionKind);
            PV && VV && (XV += ", flat shading: " + (PV.length / 3 === VV.length ? "YES" : "NO"))
          } else XV += ", flat shading: UNKNOWN";
        return XV
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const VV of this.instances) VV._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const VV = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((XV, PV) => XV.distanceOrScreenCoverage < PV.distanceOrScreenCoverage ? VV : XV.distanceOrScreenCoverage > PV.distanceOrScreenCoverage ? -VV : 0))
      }
      addLODLevel(VV, XV) {
        if (XV && XV._masterMesh) return BV.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const PV = new qV(VV, XV);
        return this._internalMeshDataInfo._LODLevels.push(PV), XV && (XV._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(VV) {
        const XV = this._internalMeshDataInfo;
        for (let PV = 0; PV < XV._LODLevels.length; PV++) {
          const tV = XV._LODLevels[PV];
          if (tV.distanceOrScreenCoverage === VV) return tV.mesh
        }
        return null
      }
      removeLODLevel(VV) {
        const XV = this._internalMeshDataInfo;
        for (let PV = 0; PV < XV._LODLevels.length; PV++) XV._LODLevels[PV].mesh === VV && (XV._LODLevels.splice(PV, 1), VV && (VV._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(VV, XV) {
        const PV = this._internalMeshDataInfo;
        if (!PV._LODLevels || 0 === PV._LODLevels.length) return this;
        const tV = XV || this.oR().OgV,
          pV = VV.mode === lV.e.ORTHOGRAPHIC_CAMERA ? VV.minZ : tV.centerWorld.subtract(VV.globalPosition).length();
        let fV = pV,
          IV = 1;
        if (PV._useLODScreenCoverage) {
          const XV = VV.screenArea;
          let PV = tV.radiusWorld * VV.minZ / pV;
          PV = PV * PV * Math.PI, fV = PV / XV, IV = -1
        }
        if (IV * PV._LODLevels[PV._LODLevels.length - 1].distanceOrScreenCoverage > IV * fV) return this.onLODLevelSelection && this.onLODLevelSelection(fV, this, this), this;
        for (let SV = 0; SV < PV._LODLevels.length; SV++) {
          const VV = PV._LODLevels[SV];
          if (IV * VV.distanceOrScreenCoverage < IV * fV) {
            if (VV.mesh) {
              if (4 === VV.mesh.delayLoadState) return VV.mesh._checkDelayState(), this;
              if (2 === VV.mesh.delayLoadState) return this;
              VV.mesh._preActivate(), VV.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(fV, this, VV.mesh), VV.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(fV, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(VV, XV, PV, tV) {
        if (!this._geometry) return null;
        let pV = tV ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[VV]?.getFloatData(this.instances.length + 1, PV || XV && 1 !== this._geometry.meshes.length);
        return pV || (pV = this._geometry.getVerticesData(VV, XV, PV)), pV
      }
      copyVerticesData(VV, XV) {
        this._geometry && this._geometry.copyVerticesData(VV, XV)
      }
      getVertexBuffer(VV, XV) {
        return this._geometry ? (XV ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[VV]) ?? this._geometry.getVertexBuffer(VV) : null
      }
      isVerticesDataPresent(VV, XV) {
        return this._geometry ? !XV && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[VV] || this._geometry.isVerticesDataPresent(VV) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(VV)
      }
      isVertexBufferUpdatable(VV, XV) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(VV);
        if (!XV) {
          const XV = this._userInstancedBuffersStorage?.vertexBuffers[VV];
          if (XV) return XV.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(VV)
      }
      getVerticesDataKinds(VV) {
        if (!this._geometry) {
          const VV = [];
          if (this._delayInfo)
            for (const XV of this._delayInfo) VV.push(XV);
          return VV
        }
        const XV = this._geometry.getVerticesDataKinds();
        if (!VV && this._userInstancedBuffersStorage)
          for (const PV in this._userInstancedBuffersStorage.vertexBuffers) - 1 === XV.indexOf(PV) && XV.push(PV);
        return XV
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      EfV(VV, XV) {
        return this._geometry ? this._geometry.EfV(VV, XV) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(VV)) return !1;
        if (!this.YF || 0 === this.YF.length) return !0;
        if (!VV) return !0;
        const PV = this.QL(),
          tV = this.xJ(),
          pV = XV || PV.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const fV = this.material || tV.defaultMaterial;
        if (fV)
          if (fV._storeEffectOnSubMeshes)
            for (const SV of this.YF) {
              const VV = SV.NL();
              if (VV)
                if (VV._storeEffectOnSubMeshes) {
                  if (!VV.isReadyForSubMesh(this, SV, pV)) return !1
                } else if (!VV.isReady(this, pV)) return !1
            } else if (!fV.isReady(this, pV)) return !1;
        const IV = PV.currentRenderPassId;
        for (const SV of this.lightSources) {
          const VV = SV.getShadowGenerators();
          if (!VV) continue;
          const XV = VV.values();
          for (let tV = XV.next(); !0 !== tV.done; tV = XV.next()) {
            const VV = tV.value;
            if (VV && (!VV.getShadowMap()?.renderList || VV.getShadowMap()?.renderList && -1 !== VV.getShadowMap()?.renderList?.indexOf(this))) {
              const XV = VV.getShadowMap().renderPassIds ?? [PV.currentRenderPassId];
              for (let tV = 0; tV < XV.length; ++tV) {
                PV.currentRenderPassId = XV[tV];
                for (const XV of this.YF)
                  if (!VV.isReady(XV, pV, XV.NL()?.needAlphaBlendingForMesh(this) ?? !1)) return PV.currentRenderPassId = IV, !1
              }
              PV.currentRenderPassId = IV
            }
          }
        }
        for (const SV of this._internalMeshDataInfo._LODLevels)
          if (SV.mesh && !SV.mesh.isReady(pV)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      RL() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(VV) {
        this._instanceDataStorage.overridenInstanceCount = VV
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const VV = this._instanceDataStorage.engine.currentRenderPassId;
        let XV = this._instanceDataStorage.renderPasses[VV];
        return XV || (XV = new JV, this._instanceDataStorage.renderPasses[VV] = XV), XV
      }
      _preActivate() {
        const VV = this._internalMeshDataInfo,
          XV = this.xJ().getRenderId();
        return VV._preActivateId === XV || (VV._preActivateId = XV, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(VV) {
        const XV = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return XV.visibleInstances && (XV.visibleInstances.intermediateDefaultRenderId = VV), this
      }
      _registerInstanceForRenderId(VV, XV) {
        const PV = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return PV.visibleInstances || (PV.visibleInstances = {
          defaultRenderId: XV,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), PV.visibleInstances[XV] || (void 0 === PV.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete PV.visibleInstances[PV.previousRenderId], PV.previousRenderId = XV, PV.visibleInstances[XV] = new Array), PV.visibleInstances[XV].push(VV), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.JL || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let VV, XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.oR().isLocked) return this;
        VV = "object" === typeof XV ? XV : {
          applySkeleton: XV,
          applyMorph: PV
        };
        const tV = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(VV, null, KV.k.PositionKind), tV), this
      }
      _createGlobalSubMesh(VV) {
        const XV = this.getTotalVertices();
        if (!XV || !this.EfV()) return null;
        if (this.YF && this.YF.length > 0) {
          const PV = this.EfV();
          if (!PV) return null;
          const tV = PV.length;
          let pV = !1;
          if (VV) pV = !0;
          else
            for (const VV of this.YF) {
              if (VV.indexStart + VV.indexCount > tV) {
                pV = !0;
                break
              }
              if (VV.verticesStart + VV.verticesCount > XV) {
                pV = !0;
                break
              }
            }
          if (!pV) return this.YF[0]
        }
        return this.releaseSubMeshes(), new aV.e(0, 0, XV, 0, this.getTotalIndices() || (this.isUnIndexed ? XV : 0), this)
      }
      subdivide(VV) {
        if (VV < 1) return;
        const XV = this.getTotalIndices();
        let PV = XV / VV | 0,
          tV = 0;
        for (; PV % 3 !== 0;) PV++;
        this.releaseSubMeshes();
        for (let pV = 0; pV < VV && !(tV >= XV); pV++) aV.e.CreateFromIndices(0, tV, tV + PV >= XV ? XV - tV : PV, this, void 0, !1), tV += PV;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(VV, XV, PV, tV);
        else {
          const tV = new rV.c;
          tV.set(XV, VV);
          const pV = this.xJ();
          new WV.e(WV.e.RandomId(), pV, tV, PV, this)
        }
        return this
      }
      removeVerticesData(VV) {
        this._geometry && this._geometry.removeVerticesData(VV)
      }
      markVerticesDataAsUpdatable(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this.getVertexBuffer(VV);
        PV && PV.isUpdatable() !== XV && this.setVerticesData(VV, this.getVerticesData(VV), XV)
      }
      setVerticesBuffer(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = WV.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(VV, PV, XV), this
      }
      updateVerticesData(VV, XV, PV, tV) {
        return this._geometry ? (tV ? (this.makeGeometryUnique(), this.updateVerticesData(VV, XV, PV, !1)) : this._geometry.updateVerticesData(VV, XV, PV), this) : this
      }
      updateMeshPositions(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this.getVerticesData(KV.k.PositionKind);
        if (!PV) return this;
        if (VV(PV), this.updateVerticesData(KV.k.PositionKind, PV, !1, !1), XV) {
          const VV = this.EfV(),
            XV = this.getVerticesData(KV.k.NormalKind);
          if (!XV) return this;
          rV.c.ComputeNormals(PV, VV, XV), this.updateVerticesData(KV.k.NormalKind, XV, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const VV = this._geometry,
          XV = this._geometry.copy(WV.e.RandomId());
        return VV.releaseForMesh(this, !0), XV.applyToMesh(this), this
      }
      setIndexBuffer(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pV = this._geometry;
        pV || (pV = new WV.e(WV.e.RandomId(), this.xJ(), void 0, void 0, this)), pV.setIndexBuffer(VV, XV, PV, tV)
      }
      setIndices(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(VV, XV, PV, tV);
        else {
          const tV = new rV.c;
          tV.indices = VV;
          const pV = this.xJ();
          new WV.e(WV.e.RandomId(), pV, tV, PV, this, XV)
        }
        return this
      }
      updateIndices(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(VV, XV, PV), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(VV, XV, PV) {
        let tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const pV = this.xJ().QL();
        let fV;
        if (this._unIndexed)
          if (this._getRenderingFillMode(PV) === iV.e.WireFrameFillMode) fV = VV._getLinesIndexBuffer(this.EfV(), pV);
          else fV = null;
        else switch (this._getRenderingFillMode(PV)) {
          case iV.e.PointFillMode:
            fV = null;
            break;
          case iV.e.WireFrameFillMode:
            fV = VV._getLinesIndexBuffer(this.EfV(), pV);
            break;
          default:
          case iV.e.TriangleFillMode:
            fV = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(XV, fV, tV)
      }
      _bindDirect(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(VV), PV && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const VV = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const XV in VV) this._userInstancedBuffersStorage.vertexBuffers[XV] = VV[XV]
          }
          this._geometry._bind(VV, XV, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(VV, XV);
        return this
      }
      _draw(VV, XV, PV) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const tV = this.xJ().QL(),
          pV = tV._currentMaterialContext,
          fV = pV && pV.useVertexPulling;
        return this._unIndexed && XV !== iV.e.WireFrameFillMode || XV == iV.e.PointFillMode ? tV.drawArraysType(XV, VV.verticesStart, VV.verticesCount, this.forcedInstanceCount || PV) : XV == iV.e.WireFrameFillMode ? tV.drawElementsType(XV, 0, VV._linesIndexCount, this.forcedInstanceCount || PV) : fV ? tV.drawArraysType(XV, VV.indexStart, VV.indexCount, this.forcedInstanceCount || PV) : tV.drawElementsType(XV, VV.indexStart, VV.indexCount, this.forcedInstanceCount || PV), this
      }
      registerBeforeRender(VV) {
        return this.onBeforeRenderObservable.add(VV), this
      }
      unregisterBeforeRender(VV) {
        return this.onBeforeRenderObservable.removeCallback(VV), this
      }
      registerAfterRender(VV) {
        return this.onAfterRenderObservable.add(VV), this
      }
      unregisterAfterRender(VV) {
        return this.onAfterRenderObservable.removeCallback(VV), this
      }
      _getInstancesRenderList(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (XV) return PV.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[VV] = !1, PV.batchCacheReplacementModeInFrozenMode.renderSelf[VV] = !0, PV.batchCacheReplacementModeInFrozenMode;
          if (PV.previousBatch) return PV.previousBatch
        }
        const tV = this.xJ(),
          pV = tV._isInIntermediateRendering(),
          fV = pV ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          IV = PV.batchCache;
        if (IV.mustReturn = !1, IV.renderSelf[VV] = XV || !fV && this.isEnabled() && this.isVisible, IV.visibleInstances[VV] = null, PV.visibleInstances && !XV) {
          const XV = PV.visibleInstances,
            fV = tV.getRenderId(),
            SV = pV ? XV.intermediateDefaultRenderId : XV.defaultRenderId;
          IV.visibleInstances[VV] = XV[fV], !IV.visibleInstances[VV] && SV && (IV.visibleInstances[VV] = XV[SV])
        }
        return IV.hardwareInstancedRendering[VV] = !XV && this._instanceDataStorage.hardwareInstancedRendering && null !== IV.visibleInstances[VV] && void 0 !== IV.visibleInstances[VV], PV.previousBatch = IV, IV
      }
      _updateInstancedBuffers(VV, XV, PV, tV, pV, fV) {
        const IV = XV.visibleInstances[VV._id],
          SV = IV ? IV.length : 0,
          gV = XV.parent,
          jV = this._instanceDataStorage;
        let ZV = gV.instancesBuffer,
          cV = gV.instancesPreviousBuffer,
          bV = 0,
          kV = 0;
        const LV = XV.renderSelf[VV._id],
          TV = this._scene.floatingOriginOffset,
          wV = !ZV || PV !== gV.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !gV.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || jV.isFrozen && !wV) kV = (LV ? 1 : 0) + SV;
        else {
          const XV = this.getWorldMatrix();
          if (LV) {
            this._scene.needsPreviousWorldMatrices && (jV.masterMeshPreviousWorldMatrix ? (jV.masterMeshPreviousWorldMatrix.copyToArray(gV.instancesPreviousData, bV), jV.masterMeshPreviousWorldMatrix.oB(XV)) : (jV.masterMeshPreviousWorldMatrix = XV.clone(), jV.masterMeshPreviousWorldMatrix.copyToArray(gV.instancesPreviousData, bV))), XV.copyToArray(gV.instancesData, bV);
            const VV = XV.lfV();
            gV.instancesData[bV + 12] = VV[12] - TV.x, gV.instancesData[bV + 13] = VV[13] - TV.y, gV.instancesData[bV + 14] = VV[14] - TV.z, bV += 16, kV++
          }
          if (IV) {
            if (xV.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && VV.NL()?.needAlphaBlendingForMesh(VV.getRenderingMesh())) {
              const VV = this._scene.activeCamera.globalPosition;
              for (let XV = 0; XV < IV.length; XV++) {
                const PV = IV[XV];
                PV._distanceToCamera = EV.o.Distance(PV.oR().OgV.centerWorld, VV)
              }
              IV.sort(((VV, XV) => VV._distanceToCamera > XV._distanceToCamera ? -1 : VV._distanceToCamera < XV._distanceToCamera ? 1 : 0))
            }
            for (let VV = 0; VV < IV.length; VV++) {
              const XV = IV[VV],
                PV = XV.getWorldMatrix();
              PV.copyToArray(gV.instancesData, bV), this._scene.needsPreviousWorldMatrices && (XV._previousWorldMatrix ? (XV._previousWorldMatrix.copyToArray(gV.instancesPreviousData, bV), XV._previousWorldMatrix.oB(PV)) : (XV._previousWorldMatrix = PV.clone(), XV._previousWorldMatrix.copyToArray(gV.instancesPreviousData, bV)));
              const tV = PV.lfV();
              gV.instancesData[bV + 12] = tV[12] - TV.x, gV.instancesData[bV + 13] = tV[13] - TV.y, gV.instancesData[bV + 14] = tV[14] - TV.z, bV += 16, kV++
            }
          }
        }
        if (wV) {
          let VV;
          if (ZV && ZV.dispose(), cV && cV.dispose(), ZV = new KV.b(tV, gV.instancesData, !0, 16, !1, !0), gV.instancesBuffer = ZV, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.QL().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) VV = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const XV = this._instanceDataStorage.engine.currentRenderPassId;
            VV = this._userInstancedBuffersStorage.renderPasses[XV], VV || (this._userInstancedBuffersStorage.renderPasses[XV] = VV = {})
          }
          VV.world0 = ZV.createVertexBuffer("world0", 0, 4), VV.world1 = ZV.createVertexBuffer("world1", 4, 4), VV.world2 = ZV.createVertexBuffer("world2", 8, 4), VV.world3 = ZV.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (cV = new KV.b(tV, gV.instancesPreviousData, !0, 16, !1, !0), gV.instancesPreviousBuffer = cV, VV.previousWorld0 = cV.createVertexBuffer("previousWorld0", 0, 4), VV.previousWorld1 = cV.createVertexBuffer("previousWorld1", 4, 4), VV.previousWorld2 = cV.createVertexBuffer("previousWorld2", 8, 4), VV.previousWorld3 = cV.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (ZV.updateDirectly(gV.instancesData, 0, kV), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || cV.updateDirectly(gV.instancesPreviousData, 0, kV));
        this._processInstancedBuffers(IV, LV), fV && void 0 !== pV && (this.xJ()._activeIndices.addCount(VV.indexCount * kV, !1), tV._currentDrawContext && (tV._currentDrawContext.useInstancing = !0), this._bind(VV, fV, pV), this._draw(VV, pV, kV)), !this._scene.needsPreviousWorldMatrices || wV || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || cV.updateDirectly(gV.instancesData, 0, kV)
      }
      _renderWithInstances(VV, XV, PV, tV, pV) {
        const fV = PV.visibleInstances[VV._id],
          IV = fV ? fV.length : 0,
          SV = PV.parent,
          gV = SV.instancesBufferSize,
          jV = 16 * (IV + 1) * 4;
        for (; SV.instancesBufferSize < jV;) SV.instancesBufferSize *= 2;
        return SV.instancesData && gV == SV.instancesBufferSize || (SV.instancesData = new Float32Array(SV.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !SV.instancesPreviousData || gV != SV.instancesBufferSize) && (SV.instancesPreviousData = new Float32Array(SV.instancesBufferSize / 4)), this._updateInstancedBuffers(VV, PV, gV, pV, XV, tV), pV.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(VV, XV, PV, tV) {
        const pV = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.xJ()._activeIndices.addCount(VV.indexCount * pV, !1), tV._currentDrawContext && (tV._currentDrawContext.useInstancing = !0), this._bind(VV, PV, XV), this._draw(VV, XV, pV), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, pV) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), tV.unbindInstanceAttributes()
      }
      _processInstancedBuffers(VV, XV) {}
      _processRendering(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = this.xJ(),
          jV = gV.QL();
        if (tV = this._getRenderingFillMode(tV), fV && XV.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(XV, tV, PV, jV), this;
        if (fV) this._renderWithInstances(XV, tV, pV, PV, jV);
        else {
          jV._currentDrawContext && (jV._currentDrawContext.useInstancing = !1);
          let PV = 0;
          pV.renderSelf[XV._id] && (IV && IV(!1, VV.getWorldMatrix(), SV), PV++, this._draw(XV, tV, this._instanceDataStorage.overridenInstanceCount));
          const fV = pV.visibleInstances[XV._id];
          if (fV) {
            const VV = fV.length;
            PV += VV;
            for (let PV = 0; PV < VV; PV++) {
              const VV = fV[PV].getWorldMatrix();
              IV && IV(!0, VV, SV), this._draw(XV, tV)
            }
          }
          gV._activeIndices.addCount(XV.indexCount * PV, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        VV?.instancesBuffer && (XV && VV.instancesBuffer.dispose(), VV.instancesBuffer = null), VV?.instancesPreviousBuffer && (XV && VV.instancesPreviousBuffer.dispose(), VV.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const XV in this._instanceDataStorage.renderPasses) {
          const PV = this._instanceDataStorage.renderPasses[XV];
          this._disposeInstanceDataStorageRenderPass(PV, VV)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, VV), this._userInstancedBuffersStorage) {
          for (const XV in this._userInstancedBuffersStorage.vertexBuffers) {
            const PV = this._userInstancedBuffersStorage.vertexBuffers[XV];
            PV && (VV && PV.dispose(), this._userInstancedBuffersStorage.vertexBuffers[XV] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(VV)
      }
      _releaseRenderPassId(VV) {
        const XV = this._instanceDataStorage.renderPasses[VV];
        if (XV && (this._disposeInstanceDataStorageRenderPass(XV, !0), delete this._instanceDataStorage.renderPasses[VV]), this._userInstancedBuffersStorage?.renderPasses) {
          const XV = this._userInstancedBuffersStorage.renderPasses[VV];
          if (XV)
            for (const VV in XV) XV[VV]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[VV]
        }
        const PV = this._userInstancedBuffersStorage?.interleavedBuffers;
        PV?.[VV] && (PV[VV].buffer.dispose(), delete PV[VV])
      }
      _freeze() {
        if (this.YF) {
          for (let VV = 0; VV < this.YF.length; VV++) this._getInstancesRenderList(VV);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const VV in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[VV].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const fV = this._scene.QL(),
          IV = fV.currentRenderPassId;
        if (void 0 !== VV && (fV.currentRenderPassId = VV), tV)(!pV || pV && tV.isInFrustum(this._scene._frustumPlanes)) && this.render(tV, !!XV, PV);
        else
          for (let SV = 0; SV < this.YF.length; SV++) {
            const VV = this.YF[SV];
            (!pV || pV && VV.isInFrustum(this._scene._frustumPlanes)) && this.render(VV, !!XV, PV)
          }
        return void 0 !== VV && (fV.currentRenderPassId = IV), this
      }
      directRender() {
        if (!this.YF) return this;
        for (const VV of this.YF) this.render(VV, !1);
        return this
      }
      render(VV, XV, PV) {
        const tV = this.xJ(),
          pV = tV.QL();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const fV = tV.activeCameras?.length ?? 0,
          IV = fV > 1 && tV.activeCamera === tV.activeCameras[0] || fV <= 1,
          SV = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== pV.currentRenderPassId;
        if (IV && this._checkOcclusionQuery(SV) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const gV = this._getInstancesRenderList(VV._id, !!PV);
        if (gV.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let jV = 0,
          ZV = null;
        this.ignoreCameraMaxZ && tV.activeCamera && !tV._isInIntermediateRendering() && (jV = tV.activeCamera.maxZ, ZV = tV.activeCamera, tV.activeCamera.maxZ = 0, tV.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const cV = VV.getRenderingMesh(),
          bV = gV.hardwareInstancedRendering[VV._id] || cV.hasThinInstances || !!this._userInstancedBuffersStorage && !VV.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          kV = this._instanceDataStorage,
          LV = VV.NL();
        if (!LV) return ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), this;
        if (kV.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === LV) {
          if (LV._storeEffectOnSubMeshes && !VV._drawWrapper?._wasPreviouslyReady || !LV._storeEffectOnSubMeshes && !LV._getDrawWrapper()._wasPreviouslyReady) return ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), this
        } else {
          if (LV._storeEffectOnSubMeshes) {
            if (!LV.isReadyForSubMesh(this, VV, bV)) return ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), this
          } else if (!LV.isReady(this, bV)) return ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = LV
        }
        if (XV) {
          const VV = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === VV.alphaModes.length) pV.setAlphaMode(VV.alphaMode);
          else
            for (let XV = 0; XV < VV.alphaModes.length; XV++) {
              const PV = VV.alphaModes[XV];
              pV.setAlphaMode(void 0 !== PV ? PV : 2, !1, XV)
            }
        }
        let TV;
        TV = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? VV._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const wV = TV?.effect ?? null;
        for (let lV = 0, EV = tV._beforeRenderingMeshStage; lV < EV.length; lV++) {
          EV[lV].action(this, VV, gV, wV)
        }
        if (!TV || !wV) return ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), this;
        const nV = PV || this;
        let eV;
        if (!kV.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const VV = nV._getWorldMatrixDeterminant();
          eV = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), VV < 0 && (eV = eV === iV.e.ClockWiseSideOrientation ? iV.e.CounterClockWiseSideOrientation : iV.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = eV
        }
        const sV = this._internalMeshDataInfo._effectiveMaterial._preBind(TV, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && pV.setDepthWrite(!0);
        const YV = this._internalMeshDataInfo._effectiveMaterial,
          UV = YV.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), bV || this._bind(VV, wV, UV, !1);
        const CV = nV.getWorldMatrix();
        YV._storeEffectOnSubMeshes ? YV.bindForSubMesh(CV, this, VV) : YV.bind(CV, this);
        try {
          zV.b._BindAttachmentsForEffect(pV, wV) && (!YV.backFaceCulling && YV.separateCullingPass && (pV.setState(!0, YV.zOffset, !1, !sV, YV.cullBackFaces, YV.stencil, YV.zOffsetUnits), this._processRendering(this, VV, wV, UV, gV, bV, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), pV.setState(!0, YV.zOffset, !1, sV, YV.cullBackFaces, YV.stencil, YV.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(VV)), this._processRendering(this, VV, wV, UV, gV, bV, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          zV.b._RestoreAttachments(pV)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let lV = 0, EV = tV._afterRenderingMeshStage; lV < EV.length; lV++) {
          EV[lV].action(this, VV, gV, wV)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), ZV && (ZV.maxZ = jV, tV.updateTransformMatrix(!0)), 2 !== tV.performancePriority || kV.isFrozen || this._freeze(), this
      }
      _renderRunFollower(VV, XV) {
        const PV = this._scene,
          tV = PV._engine;
        if (tV.isWebGPU || VV._mesh !== this || 0 !== this.instances.length || this.render !== xV.prototype.render) return !1;
        const pV = VV.NL();
        if (!pV || pV !== PV._cachedMaterial || void 0 === pV._canBindRunFollower) return !1;
        const fV = VV._drawWrapper,
          IV = fV?.effect;
        if (!IV || IV !== PV._cachedEffect || this.visibility !== PV._cachedVisibility || fV._forceRebindOnNextCall) return !1;
        const SV = this.hasThinInstances;
        if (!SV && this._userInstancedBuffersStorage) return !1;
        if (!fV._wasPreviouslyReady || fV._wasPreviouslyUsingInstances !== SV) return !1;
        const gV = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || PV._isInIntermediateRendering() || 0 !== PV._beforeRenderingMeshStage.length || 0 !== PV._afterRenderingMeshStage.length || gV._onBeforeRenderObservable?.hasObservers() || gV._onBeforeBindObservable?.hasObservers() || gV._onAfterRenderObservable?.hasObservers()) return !1;
        const jV = this.occlusionType;
        if (void 0 !== jV && jV !== dV.b.OCCLUSION_TYPE_NONE || !pV._canBindRunFollower(PV, tV, this, VV, IV)) return !1;
        const ZV = this._internalAbstractMeshDataInfo,
          cV = ZV._isActiveIntermediate;
        cV ? ZV._isActiveIntermediate = !1 : ZV._isActive = !1;
        const bV = PV.activeCameras?.length ?? 0;
        (bV > 1 && PV.activeCamera === PV.activeCameras[0] || bV <= 1) && this._checkOcclusionQuery(!1);
        const kV = this._getInstancesRenderList(VV._id);
        if (kV.mustReturn) return !0;
        if (!SV && !kV.renderSelf[VV._id]) return cV ? ZV._isActiveIntermediate = !0 : ZV._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (gV._effectiveMaterial = pV, XV)
          if (1 === pV.alphaModes.length) tV.setAlphaMode(pV.alphaMode);
          else
            for (let TV = 0; TV < pV.alphaModes.length; TV++) {
              const VV = pV.alphaModes[TV];
              tV.setAlphaMode(void 0 !== VV ? VV : 2, !1, TV)
            }
        if (pV.backFaceCulling || null !== pV.sideOrientation || pV._twoSidedLighting) {
          const VV = this._getWorldMatrixDeterminant();
          let XV = pV._getEffectiveOrientation(this);
          VV < 0 && (XV = XV === iV.e.ClockWiseSideOrientation ? iV.e.CounterClockWiseSideOrientation : iV.e.ClockWiseSideOrientation), gV._effectiveSideOrientation = XV
        }
        pV._preBind(fV, gV._effectiveSideOrientation), pV.forceDepthWrite && tV.setDepthWrite(!0);
        const LV = pV.fillMode;
        return SV || this._bind(VV, IV, LV, !1), pV._bindRunFollower(this.getWorldMatrix(), this, VV, IV), this._processRendering(this, VV, IV, LV, kV, SV, this._onBeforeDraw, pV), pV.unbind(), 2 === PV.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(KV.k.MatricesWeightsKind) && (this.isVerticesDataPresent(KV.k.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const VV = this.getVerticesData(KV.k.MatricesWeightsKind),
          XV = VV.length;
        for (let PV = 0; PV < XV; PV += 4) {
          const XV = VV[PV] + VV[PV + 1] + VV[PV + 2] + VV[PV + 3];
          if (0 === XV) VV[PV] = 1;
          else {
            const tV = 1 / XV;
            VV[PV] *= tV, VV[PV + 1] *= tV, VV[PV + 2] *= tV, VV[PV + 3] *= tV
          }
        }
        this.setVerticesData(KV.k.MatricesWeightsKind, VV)
      }
      _normalizeSkinWeightsAndExtra() {
        const VV = this.getVerticesData(KV.k.MatricesWeightsExtraKind),
          XV = this.getVerticesData(KV.k.MatricesWeightsKind),
          PV = XV.length;
        for (let tV = 0; tV < PV; tV += 4) {
          let PV = XV[tV] + XV[tV + 1] + XV[tV + 2] + XV[tV + 3];
          if (PV += VV[tV] + VV[tV + 1] + VV[tV + 2] + VV[tV + 3], 0 === PV) XV[tV] = 1;
          else {
            const pV = 1 / PV;
            XV[tV] *= pV, XV[tV + 1] *= pV, XV[tV + 2] *= pV, XV[tV + 3] *= pV, VV[tV] *= pV, VV[tV + 1] *= pV, VV[tV + 2] *= pV, VV[tV + 3] *= pV
          }
        }
        this.setVerticesData(KV.k.MatricesWeightsKind, XV), this.setVerticesData(KV.k.MatricesWeightsKind, VV)
      }
      validateSkinning() {
        const VV = this.getVerticesData(KV.k.MatricesWeightsExtraKind),
          XV = this.getVerticesData(KV.k.MatricesWeightsKind);
        if (null === XV || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          gc: "not skinned"
        };
        const PV = XV.length;
        let tV = 0,
          pV = 0,
          fV = 0,
          IV = 0;
        const SV = null === VV ? 4 : 8,
          gV = [];
        for (let kV = 0; kV <= SV; kV++) gV[kV] = 0;
        for (let kV = 0; kV < PV; kV += 4) {
          let PV = XV[kV],
            jV = PV,
            ZV = 0 === jV ? 0 : 1;
          for (let pV = 1; pV < SV; pV++) {
            const fV = pV < 4 ? XV[kV + pV] : VV[kV + pV - 4];
            fV > PV && tV++, 0 !== fV && ZV++, jV += fV, PV = fV
          }
          if (gV[ZV]++, ZV > fV && (fV = ZV), 0 === jV) pV++;
          else {
            const PV = 1 / jV;
            let tV = 0;
            for (let pV = 0; pV < SV; pV++) tV += pV < 4 ? Math.abs(XV[kV + pV] - XV[kV + pV] * PV) : Math.abs(VV[kV + pV - 4] - VV[kV + pV - 4] * PV);
            tV > .001 && IV++
          }
        }
        const jV = this.skeleton.bones.length,
          ZV = this.getVerticesData(KV.k.MatricesIndicesKind),
          cV = this.getVerticesData(KV.k.MatricesIndicesExtraKind);
        let bV = 0;
        for (let kV = 0; kV < PV; kV += 4)
          for (let VV = 0; VV < SV; VV++) {
            const XV = VV < 4 ? ZV[kV + VV] : cV[kV + VV - 4];
            (XV >= jV || XV < 0) && bV++
          }
        return {
          skinned: !0,
          valid: 0 === pV && 0 === IV && 0 === bV,
          gc: "Number of Weights = " + PV / 4 + "\nMaximum influences = " + fV + "\nMissing Weights = " + pV + "\nNot Sorted = " + tV + "\nNot Normalized = " + IV + "\nWeightCounts = [" + gV + "]\nNumber of bones = " + jV + "\nBad Bone Indices = " + bV
        }
      }
      _checkDelayState() {
        const VV = this.xJ();
        return this._geometry ? this._geometry.load(VV) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(VV)), this
      }
      _queueLoad(VV) {
        VV.addPendingData(this);
        const XV = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const PV = await VV._loadDelayedFileAsync(this.delayLoadingFile, XV, !0);
            PV instanceof ArrayBuffer ? this._delayLoadingFunction(PV, this) : this._delayLoadingFunction(JSON.parse(PV), this);
            for (const VV of this.instances) VV.refreshBoundingInfo(), VV._syncSubMeshes();
            this.delayLoadState = 1, VV.removePendingData(this)
          } catch (PV) {
            VV.removePendingData(this), VV.WK || BV.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${PV}`)
          }
        })(), this
      }
      isInFrustum(VV) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(VV) && (this._checkDelayState(), !0))
      }
      setMaterialById(VV) {
        const XV = this.xJ().materials;
        let PV;
        for (PV = XV.length - 1; PV > -1; PV--)
          if (XV[PV].id === VV) return this.material = XV[PV], this;
        const tV = this.xJ().multiMaterials;
        for (PV = tV.length - 1; PV > -1; PV--)
          if (tV[PV].id === VV) return this.material = tV[PV], this;
        return this
      }
      getAnimatables() {
        const VV = [];
        return this.material && VV.push(this.material), this.skeleton && VV.push(this.skeleton), VV
      }
      bakeTransformIntoVertices(VV) {
        if (!this.isVerticesDataPresent(KV.k.PositionKind)) return this;
        const XV = this.YF.splice(0);
        this._resetPointsArrayCache();
        let PV = this.getVerticesData(KV.k.PositionKind);
        const tV = EV.o.Zero();
        let pV;
        for (pV = 0; pV < PV.length; pV += 3) EV.o.TransformCoordinatesFromFloatsToRef(PV[pV], PV[pV + 1], PV[pV + 2], VV, tV).toArray(PV, pV);
        if (this.setVerticesData(KV.k.PositionKind, PV, this.getVertexBuffer(KV.k.PositionKind).isUpdatable()), this.isVerticesDataPresent(KV.k.NormalKind)) {
          for (PV = this.getVerticesData(KV.k.NormalKind), pV = 0; pV < PV.length; pV += 3) EV.o.TransformNormalFromFloatsToRef(PV[pV], PV[pV + 1], PV[pV + 2], VV, tV).normalize().toArray(PV, pV);
          this.setVerticesData(KV.k.NormalKind, PV, this.getVertexBuffer(KV.k.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(KV.k.TangentKind)) {
          for (PV = this.getVerticesData(KV.k.TangentKind), pV = 0; pV < PV.length; pV += 4) EV.o.TransformNormalFromFloatsToRef(PV[pV], PV[pV + 1], PV[pV + 2], VV, tV).normalize().toArray(PV, pV);
          this.setVerticesData(KV.k.TangentKind, PV, this.getVertexBuffer(KV.k.TangentKind).isUpdatable())
        }
        return VV.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.YF = XV, this
      }
      bakeCurrentTransformIntoVertices() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(VV), this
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (XV && void 0 === XV._addToSceneRootNodes) {
          const PV = XV;
          return yV.source = this, yV.doNotCloneChildren = PV.doNotCloneChildren, yV.clonePhysicsImpostor = PV.clonePhysicsImpostor, yV.cloneThinInstances = PV.cloneThinInstances, new xV(VV, this.xJ(), yV)
        }
        return new xV(VV, this.xJ(), XV, this, PV, tV)
      }
      dispose(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const PV = this._internalMeshDataInfo;
        if (PV._onBeforeDrawObservable && PV._onBeforeDrawObservable.clear(), PV._onBeforeBindObservable && PV._onBeforeBindObservable.clear(), PV._onBeforeRenderObservable && PV._onBeforeRenderObservable.clear(), PV._onAfterRenderObservable && PV._onAfterRenderObservable.clear(), PV._onBetweenPassObservable && PV._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (PV.meshMap)
            for (const VV in PV.meshMap) {
              const XV = PV.meshMap[VV];
              XV && (XV._internalMeshDataInfo._source = null, PV.meshMap[VV] = void 0)
            }
          PV._source && PV._source._internalMeshDataInfo.meshMap && (PV._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const VV = this.xJ().meshes;
          for (const XV of VV) {
            const VV = XV;
            VV._internalMeshDataInfo && VV._internalMeshDataInfo._source && VV._internalMeshDataInfo._source === this && (VV._internalMeshDataInfo._source = null)
          }
        }
        PV._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(VV, XV)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(VV, XV, PV, tV, pV, fV) {
        let IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          SV = arguments.length > 7 ? arguments[7] : void 0;
        const gV = this.xJ();
        return (0, sV.o)(VV, (VV => {
          const SV = VV.width,
            gV = VV.height,
            jV = this.QL().createCanvas(SV, gV).getContext("2d");
          jV.drawImage(VV, 0, 0);
          const ZV = jV.getImageData(0, 0, SV, gV).data;
          this.applyDisplacementMapFromBuffer(ZV, SV, gV, XV, PV, pV, fV, IV), tV && tV(this)
        }), SV || (() => {}), gV.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(VV, XV, PV, tV, pV, fV, IV) {
        let SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(KV.k.PositionKind) || !this.isVerticesDataPresent(KV.k.NormalKind) || !this.isVerticesDataPresent(KV.k.UVKind)) return BV.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const gV = this.getVerticesData(KV.k.PositionKind, !0, !0),
          jV = this.getVerticesData(KV.k.NormalKind),
          ZV = this.getVerticesData(KV.k.UVKind);
        let cV = EV.o.Zero();
        const bV = EV.o.Zero(),
          kV = EV.n.Zero();
        fV = fV || EV.n.Zero(), IV = IV || new EV.n(1, 1);
        for (let LV = 0; LV < gV.length; LV += 3) {
          EV.o.FromArrayToRef(gV, LV, cV), EV.o.FromArrayToRef(jV, LV, bV), EV.n.FromArrayToRef(ZV, LV / 3 * 2, kV);
          const SV = 4 * ((Math.abs(kV.x * IV.x + fV.x % 1) * (XV - 1) % XV | 0) + (Math.abs(kV.y * IV.y + fV.y % 1) * (PV - 1) % PV | 0) * XV),
            TV = .3 * (VV[SV] / 255) + .59 * (VV[SV + 1] / 255) + .11 * (VV[SV + 2] / 255);
          bV.normalize(), bV.scaleInPlace(tV + (pV - tV) * TV), cV = cV.add(bV), cV.toArray(gV, LV)
        }
        return rV.c.ComputeNormals(gV, this.EfV(), jV), SV ? (this.setVerticesData(KV.k.PositionKind, gV), this.setVerticesData(KV.k.NormalKind, jV), this.setVerticesData(KV.k.UVKind, ZV)) : (this.updateVerticesData(KV.k.PositionKind, gV), this.updateVerticesData(KV.k.NormalKind, jV)), this
      }
      _getFlattenedNormals(VV, XV) {
        const PV = new Float32Array(3 * VV.length);
        let tV = 0;
        const pV = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let fV = 0; fV < VV.length; fV += 3) {
          const IV = EV.o.FromArray(XV, 3 * VV[fV]),
            SV = EV.o.FromArray(XV, 3 * VV[fV + 1]),
            gV = EV.o.FromArray(XV, 3 * VV[fV + 2]),
            jV = IV.subtract(SV),
            ZV = gV.subtract(SV),
            cV = EV.o.Normalize(EV.o.Cross(jV, ZV));
          pV && cV.scaleInPlace(-1);
          for (let VV = 0; VV < 3; VV++) PV[tV++] = cV.x, PV[tV++] = cV.y, PV[tV++] = cV.z
        }
        return PV
      }
      _convertToUnIndexedMesh() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = this.getVerticesDataKinds().filter((VV => !this.getVertexBuffer(VV)?.getIsInstanced())),
          PV = this.EfV(!1, !0),
          tV = {},
          pV = (VV, XV) => {
            const tV = new Float32Array(PV.length * XV);
            let pV = 0;
            for (let fV = 0; fV < PV.length; fV++)
              for (let IV = 0; IV < XV; IV++) tV[pV++] = VV[PV[fV] * XV + IV];
            return tV
          },
          fV = this.oR(),
          IV = this.geometry ? this.YF.slice(0) : [];
        for (const SV of XV) tV[SV] = this.getVerticesData(SV);
        for (const SV of XV) {
          const XV = this.getVertexBuffer(SV),
            fV = XV.getSize();
          if (VV && SV === KV.k.NormalKind) {
            const VV = this._getFlattenedNormals(PV, tV[KV.k.PositionKind]);
            this.setVerticesData(KV.k.NormalKind, VV, XV.isUpdatable(), fV)
          } else this.setVerticesData(SV, pV(tV[SV], fV), XV.isUpdatable(), fV)
        }
        if (this.morphTargetManager) {
          for (let XV = 0; XV < this.morphTargetManager.numTargets; XV++) {
            const tV = this.morphTargetManager.getTarget(XV),
              fV = tV.getPositions();
            tV.HgV(pV(fV, 3));
            const IV = tV.getNormals();
            IV && tV.setNormals(VV ? this._getFlattenedNormals(PV, fV) : pV(IV, 3));
            const SV = tV.getTangents();
            SV && tV.setTangents(pV(SV, 3));
            const gV = tV.getUVs();
            gV && tV.setUVs(pV(gV, 2));
            const jV = tV.getColors();
            jV && tV.setColors(pV(jV, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let SV = 0; SV < PV.length; SV++) PV[SV] = SV;
        this.setIndices(PV), this._unIndexed = !0, this.releaseSubMeshes();
        for (const SV of IV) {
          const VV = SV.oR();
          aV.e.AddToMesh(SV.materialIndex, SV.indexStart, SV.indexCount, SV.indexStart, SV.indexCount, this).setBoundingInfo(VV)
        }
        return this.setBoundingInfo(fV), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = rV.c.ExtractFromMesh(this);
        let PV;
        if (VV && this.isVerticesDataPresent(KV.k.NormalKind) && XV.normals) {
          for (PV = 0; PV < XV.normals.length; PV++) XV.normals[PV] *= -1;
          this.setVerticesData(KV.k.NormalKind, XV.normals, this.isVertexBufferUpdatable(KV.k.NormalKind))
        }
        if (XV.indices) {
          let VV;
          for (PV = 0; PV < XV.indices.length; PV += 3) VV = XV.indices[PV + 1], XV.indices[PV + 1] = XV.indices[PV + 2], XV.indices[PV + 2] = VV;
          this.setIndices(XV.indices, null, this.isVertexBufferUpdatable(KV.k.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const XV = rV.c.ExtractFromMesh(this),
          PV = XV.indices && !Array.isArray(XV.indices) && Array.from ? Array.from(XV.indices) : XV.indices,
          tV = XV.positions && !Array.isArray(XV.positions) && Array.from ? Array.from(XV.positions) : XV.positions,
          pV = XV.uvs && !Array.isArray(XV.uvs) && Array.from ? Array.from(XV.uvs) : XV.uvs,
          fV = XV.normals && !Array.isArray(XV.normals) && Array.from ? Array.from(XV.normals) : XV.normals;
        if (PV && tV) {
          XV.indices = PV, XV.positions = tV, pV && (XV.uvs = pV), fV && (XV.normals = fV);
          const IV = VV + 1,
            SV = [];
          for (let VV = 0; VV < IV + 1; VV++) SV[VV] = [];
          let gV, jV;
          const ZV = new EV.o(0, 0, 0),
            cV = new EV.o(0, 0, 0),
            bV = new EV.n(0, 0),
            kV = [],
            LV = [],
            TV = [];
          let wV, nV, eV, sV = tV.length;
          pV && (nV = pV.length), fV && (eV = fV.length);
          for (let VV = 0; VV < PV.length; VV += 3) {
            LV[0] = PV[VV], LV[1] = PV[VV + 1], LV[2] = PV[VV + 2];
            for (let VV = 0; VV < 3; VV++)
              if (gV = LV[VV], jV = LV[(VV + 1) % 3], void 0 === TV[gV] && void 0 === TV[jV] ? (TV[gV] = [], TV[jV] = []) : (void 0 === TV[gV] && (TV[gV] = []), void 0 === TV[jV] && (TV[jV] = [])), void 0 === TV[gV][jV] && void 0 === TV[jV][gV]) {
                TV[gV][jV] = [], ZV.x = (tV[3 * jV] - tV[3 * gV]) / IV, ZV.y = (tV[3 * jV + 1] - tV[3 * gV + 1]) / IV, ZV.z = (tV[3 * jV + 2] - tV[3 * gV + 2]) / IV, fV && (cV.x = (fV[3 * jV] - fV[3 * gV]) / IV, cV.y = (fV[3 * jV + 1] - fV[3 * gV + 1]) / IV, cV.z = (fV[3 * jV + 2] - fV[3 * gV + 2]) / IV), pV && (bV.x = (pV[2 * jV] - pV[2 * gV]) / IV, bV.y = (pV[2 * jV + 1] - pV[2 * gV + 1]) / IV), TV[gV][jV].push(gV);
                for (let VV = 1; VV < IV; VV++) TV[gV][jV].push(tV.length / 3), tV[sV++] = tV[3 * gV] + VV * ZV.x, tV[sV++] = tV[3 * gV + 1] + VV * ZV.y, tV[sV++] = tV[3 * gV + 2] + VV * ZV.z, fV && (fV[eV++] = fV[3 * gV] + VV * cV.x, fV[eV++] = fV[3 * gV + 1] + VV * cV.y, fV[eV++] = fV[3 * gV + 2] + VV * cV.z), pV && (pV[nV++] = pV[2 * gV] + VV * bV.x, pV[nV++] = pV[2 * gV + 1] + VV * bV.y);
                TV[gV][jV].push(jV), TV[jV][gV] = [], wV = TV[gV][jV].length;
                for (let VV = 0; VV < wV; VV++) TV[jV][gV][VV] = TV[gV][jV][wV - 1 - VV]
              } SV[0][0] = PV[VV], SV[1][0] = TV[PV[VV]][PV[VV + 1]][1], SV[1][1] = TV[PV[VV]][PV[VV + 2]][1];
            for (let XV = 2; XV < IV; XV++) {
              SV[XV][0] = TV[PV[VV]][PV[VV + 1]][XV], SV[XV][XV] = TV[PV[VV]][PV[VV + 2]][XV], ZV.x = (tV[3 * SV[XV][XV]] - tV[3 * SV[XV][0]]) / XV, ZV.y = (tV[3 * SV[XV][XV] + 1] - tV[3 * SV[XV][0] + 1]) / XV, ZV.z = (tV[3 * SV[XV][XV] + 2] - tV[3 * SV[XV][0] + 2]) / XV, fV && (cV.x = (fV[3 * SV[XV][XV]] - fV[3 * SV[XV][0]]) / XV, cV.y = (fV[3 * SV[XV][XV] + 1] - fV[3 * SV[XV][0] + 1]) / XV, cV.z = (fV[3 * SV[XV][XV] + 2] - fV[3 * SV[XV][0] + 2]) / XV), pV && (bV.x = (pV[2 * SV[XV][XV]] - pV[2 * SV[XV][0]]) / XV, bV.y = (pV[2 * SV[XV][XV] + 1] - pV[2 * SV[XV][0] + 1]) / XV);
              for (let VV = 1; VV < XV; VV++) SV[XV][VV] = tV.length / 3, tV[sV++] = tV[3 * SV[XV][0]] + VV * ZV.x, tV[sV++] = tV[3 * SV[XV][0] + 1] + VV * ZV.y, tV[sV++] = tV[3 * SV[XV][0] + 2] + VV * ZV.z, fV && (fV[eV++] = fV[3 * SV[XV][0]] + VV * cV.x, fV[eV++] = fV[3 * SV[XV][0] + 1] + VV * cV.y, fV[eV++] = fV[3 * SV[XV][0] + 2] + VV * cV.z), pV && (pV[nV++] = pV[2 * SV[XV][0]] + VV * bV.x, pV[nV++] = pV[2 * SV[XV][0] + 1] + VV * bV.y)
            }
            SV[IV] = TV[PV[VV + 1]][PV[VV + 2]], kV.push(SV[0][0], SV[1][0], SV[1][1]);
            for (let VV = 1; VV < IV; VV++) {
              let XV;
              for (XV = 0; XV < VV; XV++) kV.push(SV[VV][XV], SV[VV + 1][XV], SV[VV + 1][XV + 1]), kV.push(SV[VV][XV], SV[VV + 1][XV + 1], SV[VV][XV + 1]);
              kV.push(SV[VV][XV], SV[VV + 1][XV], SV[VV + 1][XV + 1])
            }
          }
          XV.indices = kV, XV.applyToMesh(this, this.isVertexBufferUpdatable(KV.k.PositionKind))
        } else BV.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const VV = rV.c.ExtractFromMesh(this),
          XV = VV.uvs,
          PV = VV.indices,
          tV = VV.positions,
          pV = VV.colors,
          fV = VV.matricesIndices,
          IV = VV.matricesWeights,
          SV = VV.matricesIndicesExtra,
          gV = VV.matricesWeightsExtra;
        if (void 0 === PV || void 0 === tV || null === PV || null === tV) BV.d.Warn("VertexData contains empty entries");
        else {
          const jV = [],
            ZV = [],
            cV = [],
            bV = [],
            kV = [],
            LV = [],
            TV = [],
            wV = [];
          let nV, eV = 0;
          const sV = {};
          let YV, UV;
          for (let VV = 0; VV < PV.length; VV += 3) {
            UV = [PV[VV], PV[VV + 1], PV[VV + 2]], nV = [];
            for (let VV = 0; VV < 3; VV++) {
              nV[VV] = "";
              for (let XV = 0; XV < 3; XV++) Math.abs(tV[3 * UV[VV] + XV]) < 1e-8 && (tV[3 * UV[VV] + XV] = 0), nV[VV] += tV[3 * UV[VV] + XV] + "|"
            }
            if (nV[0] != nV[1] && nV[0] != nV[2] && nV[1] != nV[2])
              for (let VV = 0; VV < 3; VV++) {
                if (YV = sV[nV[VV]], void 0 === YV) {
                  sV[nV[VV]] = eV, YV = eV++;
                  for (let XV = 0; XV < 3; XV++) jV.push(tV[3 * UV[VV] + XV]);
                  if (null !== pV && void 0 !== pV)
                    for (let XV = 0; XV < 4; XV++) bV.push(pV[4 * UV[VV] + XV]);
                  if (null !== XV && void 0 !== XV)
                    for (let PV = 0; PV < 2; PV++) cV.push(XV[2 * UV[VV] + PV]);
                  if (null !== fV && void 0 !== fV)
                    for (let XV = 0; XV < 4; XV++) kV.push(fV[4 * UV[VV] + XV]);
                  if (null !== IV && void 0 !== IV)
                    for (let XV = 0; XV < 4; XV++) LV.push(IV[4 * UV[VV] + XV]);
                  if (null !== SV && void 0 !== SV)
                    for (let XV = 0; XV < 4; XV++) TV.push(SV[4 * UV[VV] + XV]);
                  if (null !== gV && void 0 !== gV)
                    for (let XV = 0; XV < 4; XV++) wV.push(gV[4 * UV[VV] + XV])
                }
                ZV.push(YV)
              }
          }
          const CV = [];
          rV.c.ComputeNormals(jV, ZV, CV), VV.positions = jV, VV.indices = ZV, VV.normals = CV, null !== XV && void 0 !== XV && (VV.uvs = cV), null !== pV && void 0 !== pV && (VV.colors = bV), null !== fV && void 0 !== fV && (VV.matricesIndices = kV), null !== IV && void 0 !== IV && (VV.matricesWeights = LV), null !== SV && void 0 !== SV && (VV.matricesIndicesExtra = TV), null !== IV && void 0 !== IV && (VV.matricesWeightsExtra = wV), VV.applyToMesh(this, this.isVertexBufferUpdatable(KV.k.PositionKind))
        }
      }
      static _instancedMeshFactory(VV, XV) {
        throw (0, oV.l)("InstancedMesh")
      }
      static _PhysicsImpostorParser(VV, XV, PV) {
        throw (0, oV.l)("PhysicsImpostor")
      }
      createInstance(VV) {
        const XV = xV._instancedMeshFactory(VV, this);
        return XV.parent = this.parent, XV
      }
      synchronizeInstances() {
        for (let VV = 0; VV < this.instances.length; VV++) {
          this.instances[VV]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(VV) {
        const XV = this.EfV(),
          PV = this.getVerticesData(KV.k.PositionKind);
        if (!PV || !XV) return this;
        const tV = [];
        for (let fV = 0; fV < PV.length; fV += 3) tV.push(EV.o.FromArray(PV, fV));
        const pV = [];
        return eV.d.SyncAsyncForLoop(tV.length, 40, (VV => {
          const XV = tV.length - 1 - VV,
            PV = tV[XV];
          for (let fV = 0; fV < XV; ++fV) {
            const VV = tV[fV];
            if (PV.equals(VV)) {
              pV[XV] = fV;
              break
            }
          }
        }), (() => {
          for (let VV = 0; VV < XV.length; ++VV) XV[VV] = pV[XV[VV]] || XV[VV];
          const PV = this.YF.slice(0);
          this.setIndices(XV), this.YF = PV, VV && VV(this)
        })), this
      }
      serialize() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        VV.name = this.name, VV.id = this.id, VV.uniqueId = this.uniqueId, VV.type = this.getClassName(), UV.b && UV.b.HasTags(this) && (VV.tags = UV.b.GetTags(this)), VV.position = this.position.lfV(), this.rotationQuaternion ? VV.rotationQuaternion = this.rotationQuaternion.lfV() : this.rotation && (VV.rotation = this.rotation.lfV()), VV.Ec = this.Ec.lfV(), this._postMultiplyPivotMatrix ? VV.pivotMatrix = this.getPivotMatrix().lfV() : VV.localMatrix = this.getPivotMatrix().lfV(), VV.isEnabled = this.isEnabled(!1), VV.isVisible = this.isVisible, VV.infiniteDistance = this.infiniteDistance, VV.pickable = this.AT, VV.receiveShadows = this.receiveShadows, VV.billboardMode = this.billboardMode, VV.visibility = this.visibility, VV.oL = this.oL, VV.checkCollisions = this.checkCollisions, VV.ellipsoid = this.ellipsoid.lfV(), VV.ellipsoidOffset = this.ellipsoidOffset.lfV(), VV.JL = this.JL, VV.isBlocker = this.isBlocker, VV.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (VV.kN = !0), this.parent && this.parent._serializeAsParent(VV), VV.isUnIndexed = this.isUnIndexed;
        const XV = this._geometry;
        if (XV && this.YF) {
          VV.geometryUniqueId = XV.uniqueId, VV.geometryId = XV.id, VV.YF = [];
          for (let XV = 0; XV < this.YF.length; XV++) {
            const PV = this.YF[XV];
            VV.YF.push({
              materialIndex: PV.materialIndex,
              verticesStart: PV.verticesStart,
              verticesCount: PV.verticesCount,
              indexStart: PV.indexStart,
              indexCount: PV.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (VV.materialUniqueId = this.material.uniqueId, VV.materialId = this.material.id) : (this.material = null, VV.materialUniqueId = this._scene.defaultMaterial.uniqueId, VV.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (VV.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (VV.skeletonId = this.skeleton.id, VV.skeletonUniqueId = this.skeleton.uniqueId, VV.numBoneInfluencers = this.numBoneInfluencers), this.xJ()._getComponent(hV.b.NAME_PHYSICSENGINE)) {
          const XV = this.getPhysicsImpostor?.();
          XV && (VV.physicsMass = XV.getParam("pg"), VV.physicsFriction = XV.getParam("friction"), VV.physicsRestitution = XV.getParam("pg"), VV.physicsImpostor = XV.type)
        }
        this.metadata && (VV.metadata = this.metadata), 0 !== this.meshBlendingTag && (VV.meshBlendingTag = this.meshBlendingTag), VV.instances = [];
        for (let PV = 0; PV < this.instances.length; PV++) {
          const XV = this.instances[PV];
          if (XV.doNotSerialize) continue;
          const tV = {
            name: XV.name,
            id: XV.id,
            isEnabled: XV.isEnabled(!1),
            isVisible: XV.isVisible,
            AT: XV.AT,
            checkCollisions: XV.checkCollisions,
            position: XV.position.lfV(),
            Ec: XV.Ec.lfV()
          };
          if (XV.parent && XV.parent._serializeAsParent(tV), XV.rotationQuaternion ? tV.rotationQuaternion = XV.rotationQuaternion.lfV() : XV.rotation && (tV.rotation = XV.rotation.lfV()), this.xJ()._getComponent(hV.b.NAME_PHYSICSENGINE)) {
            const VV = XV.getPhysicsImpostor?.();
            VV && (tV.physicsMass = VV.getParam("pg"), tV.physicsFriction = VV.getParam("friction"), tV.physicsRestitution = VV.getParam("pg"), tV.physicsImpostor = VV.type)
          }
          XV.metadata && (tV.metadata = XV.metadata), XV.actionManager && (tV.actions = XV.actionManager.serialize(XV.name)), VV.instances.push(tV), DV.b.AppendSerializedAnimations(XV, tV), tV.Lw = XV.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (VV.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.vtV
          }, this._userThinInstanceBuffersStorage)) {
          const XV = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const VV in this._userThinInstanceBuffersStorage.data) XV.data[VV] = Array.from(this._userThinInstanceBuffersStorage.data[VV]), XV.sizes[VV] = this._userThinInstanceBuffersStorage.sizes[VV], XV.strides[VV] = this._userThinInstanceBuffersStorage.strides[VV];
          VV.thinInstances.userThinInstance = XV
        }
        return DV.b.AppendSerializedAnimations(this, VV), VV.Lw = this.serializeAnimationRanges(), VV.layerMask = this.layerMask, VV.alphaIndex = this.alphaIndex, VV.hasVertexAlpha = this.hasVertexAlpha, VV.overlayAlpha = this.overlayAlpha, VV.overlayColor = this.overlayColor.lfV(), VV.renderOverlay = this.renderOverlay, VV.applyFog = this.applyFog, this.actionManager && (VV.actions = this.actionManager.serialize(this.name)), VV
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const VV = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (VV && VV.vertexCount) {
          if (VV.vertexCount !== this.getTotalVertices()) return BV.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (VV.isUsingTextureForTargets) return;
          for (let XV = 0; XV < VV.numInfluencers; XV++) {
            const PV = VV.getActiveTarget(XV),
              tV = PV.getPositions();
            if (!tV) return void BV.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(KV.k.PositionKind + XV, tV, !1, 3);
            const pV = PV.getNormals();
            pV && this.geometry.setVerticesData(KV.k.NormalKind + XV, pV, !1, 3);
            const fV = PV.getTangents();
            fV && this.geometry.setVerticesData(KV.k.TangentKind + XV, fV, !1, 3);
            const IV = PV.getUVs();
            IV && this.geometry.setVerticesData(KV.k.UVKind + "_" + XV, IV, !1, 2);
            const SV = PV.getUV2s();
            SV && this.geometry.setVerticesData(KV.k.UV2Kind + "_" + XV, SV, !1, 2);
            const gV = PV.getColors();
            gV && this.geometry.setVerticesData(KV.k.ColorKind + XV, gV, !1, 4)
          }
        } else {
          let VV = 0;
          for (; this.geometry.isVerticesDataPresent(KV.k.PositionKind + VV);) this.geometry.removeVerticesData(KV.k.PositionKind + VV), this.geometry.isVerticesDataPresent(KV.k.NormalKind + VV) && this.geometry.removeVerticesData(KV.k.NormalKind + VV), this.geometry.isVerticesDataPresent(KV.k.TangentKind + VV) && this.geometry.removeVerticesData(KV.k.TangentKind + VV), this.geometry.isVerticesDataPresent(KV.k.UVKind + "_" + VV) && this.geometry.removeVerticesData(KV.k.UVKind + "_" + VV), this.geometry.isVerticesDataPresent(KV.k.UV2Kind + "_" + VV) && this.geometry.removeVerticesData(KV.k.UV2Kind + "_" + VV), this.geometry.isVerticesDataPresent(KV.k.ColorKind + VV) && this.geometry.removeVerticesData(KV.k.ColorKind + VV), VV++
        }
      }
      static Parse(VV, XV, PV) {
        let tV, pV = !1;
        if (VV.type && "LinesMesh" === VV.type ? tV = xV._LinesMeshParser(VV, XV) : VV.type && "GroundMesh" === VV.type ? tV = xV._GroundMeshParser(VV, XV) : VV.type && "GoldbergMesh" === VV.type ? tV = xV._GoldbergMeshParser(VV, XV) : VV.type && "GreasedLineMesh" === VV.type ? tV = xV._GreasedLineMeshParser(VV, XV) : VV.type && "TrailMesh" === VV.type ? tV = xV._TrailMeshParser(VV, XV) : VV.type && "GaussianSplattingMesh" === VV.type ? (tV = VV._isCompound ? xV._GaussianSplattingCompoundMeshParser(VV, XV) : xV._GaussianSplattingMeshParser(VV, XV), pV = !0) : VV.type && "GaussianSplattingPartProxyMesh" === VV.type ? (tV = xV._GaussianSplattingPartProxyMeshParser(VV, XV), pV = !0) : tV = new xV(VV.name, XV), tV.id = VV.id, tV._waitingParsedUniqueId = VV.uniqueId, UV.b && UV.b.AddTagsTo(tV, VV.tags), tV.position = EV.o.FromArray(VV.position), void 0 !== VV.metadata && (tV.metadata = VV.metadata), void 0 !== VV.meshBlendingTag && (tV.meshBlendingTag = VV.meshBlendingTag), VV.rotationQuaternion ? tV.rotationQuaternion = EV.f.FromArray(VV.rotationQuaternion) : VV.rotation && (tV.rotation = EV.o.FromArray(VV.rotation)), tV.Ec = EV.o.FromArray(VV.Ec), VV.localMatrix ? tV.setPreTransformMatrix(EV.b.FromArray(VV.localMatrix)) : VV.pivotMatrix && tV.setPivotMatrix(EV.b.FromArray(VV.pivotMatrix)), tV.bC(VV.isEnabled), tV.isVisible = VV.isVisible, tV.infiniteDistance = VV.infiniteDistance, tV.oL = !!VV.oL, tV.showBoundingBox = VV.showBoundingBox, tV.showSubMeshesBoundingBox = VV.showSubMeshesBoundingBox, void 0 !== VV.applyFog && (tV.applyFog = VV.applyFog), void 0 !== VV.pickable && (tV.AT = VV.pickable), void 0 !== VV.alphaIndex && (tV.alphaIndex = VV.alphaIndex), tV.receiveShadows = VV.receiveShadows, void 0 !== VV.billboardMode && (tV.billboardMode = VV.billboardMode), void 0 !== VV.visibility && (tV.visibility = VV.visibility), tV.checkCollisions = VV.checkCollisions, tV.JL = !!VV.JL, VV.ellipsoid && (tV.ellipsoid = EV.o.FromArray(VV.ellipsoid)), VV.ellipsoidOffset && (tV.ellipsoidOffset = EV.o.FromArray(VV.ellipsoidOffset)), null != VV.overrideMaterialSideOrientation && (tV.sideOrientation = VV.overrideMaterialSideOrientation), void 0 !== VV.sideOrientation && (tV.sideOrientation = VV.sideOrientation), void 0 !== VV.isBlocker && (tV.isBlocker = VV.isBlocker), tV._shouldGenerateFlatShading = VV.useFlatShading, VV.kN && (tV._waitingData.kN = VV.kN), void 0 !== VV.parentId && (tV._waitingParentId = VV.parentId), void 0 !== VV.parentInstanceIndex && (tV._waitingParentInstanceIndex = VV.parentInstanceIndex), void 0 !== VV.actions && (tV._waitingData.actions = VV.actions), void 0 !== VV.overlayAlpha && (tV.overlayAlpha = VV.overlayAlpha), void 0 !== VV.overlayColor && (tV.overlayColor = OV.d.FromArray(VV.overlayColor)), void 0 !== VV.renderOverlay && (tV.renderOverlay = VV.renderOverlay), tV.isUnIndexed = !!VV.isUnIndexed, tV.hasVertexAlpha = VV.hasVertexAlpha, VV.delayLoadingFile ? (tV.delayLoadState = 4, tV.delayLoadingFile = PV + VV.delayLoadingFile, tV.buildBoundingInfo(EV.o.FromArray(VV.boundingBoxMinimum), EV.o.FromArray(VV.boundingBoxMaximum)), VV._binaryInfo && (tV._binaryInfo = VV._binaryInfo), tV._delayInfo = [], VV.hasUVs && tV._delayInfo.push(KV.k.UVKind), VV.hasUVs2 && tV._delayInfo.push(KV.k.UV2Kind), VV.hasUVs3 && tV._delayInfo.push(KV.k.UV3Kind), VV.hasUVs4 && tV._delayInfo.push(KV.k.UV4Kind), VV.hasUVs5 && tV._delayInfo.push(KV.k.UV5Kind), VV.hasUVs6 && tV._delayInfo.push(KV.k.UV6Kind), VV.hasColors && tV._delayInfo.push(KV.k.ColorKind), VV.hasMatricesIndices && tV._delayInfo.push(KV.k.MatricesIndicesKind), VV.hasMatricesWeights && tV._delayInfo.push(KV.k.MatricesWeightsKind), tV._delayLoadingFunction = WV.e._ImportGeometry, vV.c.ForceFullSceneLoadingForIncremental && tV._checkDelayState()) : pV || WV.e._ImportGeometry(VV, tV), VV.materialUniqueId ? tV._waitingMaterialId = VV.materialUniqueId : VV.materialId && (tV._waitingMaterialId = VV.materialId), VV.morphTargetManagerId > -1 && (tV._waitingMorphTargetManagerId = VV.morphTargetManagerId), void 0 !== VV.skeletonId && null !== VV.skeletonId && (tV.skeleton = XV.getLastSkeletonById(VV.skeletonId), tV._waitingSkeletonId = VV.skeletonId, VV.numBoneInfluencers && (tV.numBoneInfluencers = VV.numBoneInfluencers)), void 0 !== VV.skeletonUniqueId && null !== VV.skeletonUniqueId && (tV._waitingSkeletonUniqueId = VV.skeletonUniqueId), VV.animations) {
          for (let XV = 0; XV < VV.animations.length; XV++) {
            const PV = VV.animations[XV],
              pV = (0, QV.d)("BABYLON.Animation");
            pV && tV.animations.push(pV.Parse(PV))
          }
          FV.e.ParseAnimationRanges(tV, VV, XV)
        }
        if (VV.autoAnimate && XV.beginAnimation(tV, VV.autoAnimateFrom, VV.autoAnimateTo, VV.autoAnimateLoop, VV.autoAnimateSpeed || 1), VV.layerMask && !isNaN(VV.layerMask) ? tV.layerMask = Math.abs(parseInt(VV.layerMask)) : tV.layerMask = 268435455, VV.physicsImpostor && (tV.physicsImpostor = xV._PhysicsImpostorParser(XV, tV, VV)), VV.lodMeshIds && (tV._waitingData.lods = {
            ids: VV.lodMeshIds,
            distances: VV.lodDistances ? VV.lodDistances : null,
            coverages: VV.lodCoverages ? VV.lodCoverages : null
          }), VV.instances)
          for (let fV = 0; fV < VV.instances.length; fV++) {
            const PV = VV.instances[fV],
              pV = tV.createInstance(PV.name);
            if (PV.id && (pV.id = PV.id), UV.b && (PV.tags ? UV.b.AddTagsTo(pV, PV.tags) : UV.b.AddTagsTo(pV, VV.tags)), pV.position = EV.o.FromArray(PV.position), void 0 !== PV.metadata && (pV.metadata = PV.metadata), void 0 !== PV.parentId && (pV._waitingParentId = PV.parentId), void 0 !== PV.parentInstanceIndex && (pV._waitingParentInstanceIndex = PV.parentInstanceIndex), void 0 !== PV.isEnabled && null !== PV.isEnabled && pV.bC(PV.isEnabled), void 0 !== PV.isVisible && null !== PV.isVisible && (pV.isVisible = PV.isVisible), void 0 !== PV.AT && null !== PV.AT && (pV.AT = PV.AT), PV.rotationQuaternion ? pV.rotationQuaternion = EV.f.FromArray(PV.rotationQuaternion) : PV.rotation && (pV.rotation = EV.o.FromArray(PV.rotation)), pV.Ec = EV.o.FromArray(PV.Ec), void 0 != PV.checkCollisions && null != PV.checkCollisions && (pV.checkCollisions = PV.checkCollisions), void 0 != PV.pickable && null != PV.pickable && (pV.AT = PV.pickable), void 0 != PV.showBoundingBox && null != PV.showBoundingBox && (pV.showBoundingBox = PV.showBoundingBox), void 0 != PV.showSubMeshesBoundingBox && null != PV.showSubMeshesBoundingBox && (pV.showSubMeshesBoundingBox = PV.showSubMeshesBoundingBox), void 0 != PV.alphaIndex && null != PV.showSubMeshesBoundingBox && (pV.alphaIndex = PV.alphaIndex), PV.physicsImpostor && (pV.physicsImpostor = xV._PhysicsImpostorParser(XV, pV, PV)), void 0 !== PV.actions && (pV._waitingData.actions = PV.actions), PV.animations) {
              for (let VV = 0; VV < PV.animations.length; VV++) {
                const XV = PV.animations[VV],
                  tV = (0, QV.d)("BABYLON.Animation");
                tV && pV.animations.push(tV.Parse(XV))
              }
              FV.e.ParseAnimationRanges(pV, PV, XV), PV.autoAnimate && XV.beginAnimation(pV, PV.autoAnimateFrom, PV.autoAnimateTo, PV.autoAnimateLoop, PV.autoAnimateSpeed || 1)
            }
          }
        if (VV.thinInstances) {
          const XV = VV.thinInstances;
          if (tV.vtV = !!XV.enablePicking, XV.matrixData ? (tV.VPV("matrix", new Float32Array(XV.matrixData), 16, !1), tV._thinInstanceDataStorage.matrixBufferSize = XV.matrixBufferSize, tV._thinInstanceDataStorage.instancesCount = XV.instancesCount) : tV._thinInstanceDataStorage.matrixBufferSize = XV.matrixBufferSize, VV.thinInstances.userThinInstance) {
            const XV = VV.thinInstances.userThinInstance;
            for (const VV in XV.data) tV.VPV(VV, new Float32Array(XV.data[VV]), XV.strides[VV], !1), tV._userThinInstanceBuffersStorage.sizes[VV] = XV.sizes[VV]
          }
        }
        return tV
      }
      setPositionsForCPUSkinning() {
        const VV = this._internalMeshDataInfo;
        if (!VV._sourcePositions) {
          const XV = this.getVerticesData(KV.k.PositionKind);
          if (!XV) return VV._sourcePositions;
          VV._sourcePositions = new Float32Array(XV), this.isVertexBufferUpdatable(KV.k.PositionKind) || this.setVerticesData(KV.k.PositionKind, XV, !0)
        }
        return VV._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const VV = this._internalMeshDataInfo;
        if (!VV._sourceNormals) {
          const XV = this.getVerticesData(KV.k.NormalKind);
          if (!XV) return VV._sourceNormals;
          VV._sourceNormals = new Float32Array(XV), this.isVertexBufferUpdatable(KV.k.NormalKind) || this.setVerticesData(KV.k.NormalKind, XV, !0)
        }
        return VV._sourceNormals
      }
      applySkeleton(VV) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.xJ().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.xJ().getFrameId(), !this.isVerticesDataPresent(KV.k.PositionKind)) return this;
        if (!this.isVerticesDataPresent(KV.k.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(KV.k.MatricesWeightsKind)) return this;
        const XV = this.isVerticesDataPresent(KV.k.NormalKind),
          PV = this._internalMeshDataInfo;
        if (!PV._sourcePositions) {
          const VV = this.YF.slice();
          this.setPositionsForCPUSkinning(), this.YF = VV
        }
        XV && !PV._sourceNormals && this.setNormalsForCPUSkinning();
        let tV = this.getVerticesData(KV.k.PositionKind);
        if (!tV) return this;
        tV instanceof Float32Array || (tV = new Float32Array(tV));
        let pV = this.getVerticesData(KV.k.NormalKind);
        if (XV) {
          if (!pV) return this;
          pV instanceof Float32Array || (pV = new Float32Array(pV))
        }
        const fV = this.getVerticesData(KV.k.MatricesIndicesKind),
          IV = this.getVerticesData(KV.k.MatricesWeightsKind);
        if (!IV || !fV) return this;
        const SV = this.numBoneInfluencers > 4,
          gV = SV ? this.getVerticesData(KV.k.MatricesIndicesExtraKind) : null,
          jV = SV ? this.getVerticesData(KV.k.MatricesWeightsExtraKind) : null,
          ZV = VV.getTransformMatrices(this),
          cV = EV.o.Zero(),
          bV = new EV.b,
          kV = new EV.b;
        let LV, TV = 0;
        for (let wV = 0; wV < tV.length; wV += 3, TV += 4) {
          let VV;
          for (LV = 0; LV < 4; LV++) VV = IV[TV + LV], VV > 0 && (EV.b.FromFloat32ArrayToRefScaled(ZV, Math.floor(16 * fV[TV + LV]), VV, kV), bV.addToSelf(kV));
          if (SV)
            for (LV = 0; LV < 4; LV++) VV = jV[TV + LV], VV > 0 && (EV.b.FromFloat32ArrayToRefScaled(ZV, Math.floor(16 * gV[TV + LV]), VV, kV), bV.addToSelf(kV));
          EV.o.TransformCoordinatesFromFloatsToRef(PV._sourcePositions[wV], PV._sourcePositions[wV + 1], PV._sourcePositions[wV + 2], bV, cV), cV.toArray(tV, wV), XV && (EV.o.TransformNormalFromFloatsToRef(PV._sourceNormals[wV], PV._sourceNormals[wV + 1], PV._sourceNormals[wV + 2], bV, cV), cV.toArray(pV, wV)), bV.reset()
        }
        return this.updateVerticesData(KV.k.PositionKind, tV), XV && this.updateVerticesData(KV.k.NormalKind, pV), this
      }
      static MinMax(VV) {
        let XV = null,
          PV = null;
        for (const tV of VV) {
          const VV = tV.oR().boundingBox;
          XV && PV ? (XV.minimizeInPlace(VV.minimumWorld), PV.maximizeInPlace(VV.maximumWorld)) : (XV = VV.minimumWorld.clone(), PV = VV.maximumWorld.clone())
        }
        return XV && PV ? {
          min: XV,
          max: PV
        } : {
          min: EV.o.Zero(),
          max: EV.o.Zero()
        }
      }
      static Center(VV) {
        const XV = VV instanceof Array ? xV.MinMax(VV) : VV;
        return EV.o.Center(XV.min, XV.max)
      }
      static MergeMeshes(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        return (0, CV.l)(xV._MergeMeshesCoroutine(VV, XV, PV, tV, pV, fV, !1))
      }
      static async MergeMeshesAsync(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, CV.h)(xV._MergeMeshesCoroutine(VV, XV, PV, tV, pV, fV, !0), (0, CV.e)())
      }
      static * _MergeMeshesCoroutine(VV) {
        let XV, PV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tV = arguments.length > 2 ? arguments[2] : void 0,
          pV = arguments.length > 3 ? arguments[3] : void 0,
          fV = arguments.length > 4 ? arguments[4] : void 0,
          IV = arguments.length > 5 ? arguments[5] : void 0,
          SV = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (VV = VV.filter(Boolean)).length) return null;
        if (!tV) {
          let PV = 0;
          for (XV = 0; XV < VV.length; XV++)
            if (PV += VV[XV].getTotalVertices(), PV >= 65536) return BV.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const gV = VV[0];
        IV && (fV = !1, VV.sort(((VV, XV) => (VV.material?.uniqueId ?? -1) - (XV.material?.uniqueId ?? -1))));
        const jV = new Array,
          ZV = new Array,
          cV = new Array,
          bV = VV[0].sideOrientation;
        for (XV = 0; XV < VV.length; XV++) {
          const PV = VV[XV];
          if (PV.mJ) return BV.d.Warn("Cannot merge instance meshes."), null;
          if (bV !== PV.sideOrientation) return BV.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (fV || IV) {
            const VV = cV.reduce(((VV, XV) => Math.max(VV, XV.start + XV.count)), 0);
            if (IV)
              if (PV.material) {
                const XV = PV.material;
                if (XV instanceof uV.d) {
                  for (let VV = 0; VV < XV.PPV.length; VV++) jV.indexOf(XV.PPV[VV]) < 0 && jV.push(XV.PPV[VV]);
                  for (let tV = 0; tV < PV.YF.length; tV++) ZV.push(jV.indexOf(XV.PPV[PV.YF[tV].materialIndex])), cV.push({
                    start: VV + PV.YF[tV].indexStart,
                    count: PV.YF[tV].indexCount
                  })
                } else {
                  jV.indexOf(XV) < 0 && jV.push(XV);
                  for (let tV = 0; tV < PV.YF.length; tV++) ZV.push(jV.indexOf(XV)), cV.push({
                    start: VV + PV.YF[tV].indexStart,
                    count: PV.YF[tV].indexCount
                  })
                }
              } else
                for (let XV = 0; XV < PV.YF.length; XV++) ZV.push(0), cV.push({
                  start: VV + PV.YF[XV].indexStart,
                  count: PV.YF[XV].indexCount
                });
            else cV.push({
              start: VV,
              count: PV.getTotalIndices()
            })
          }
        }
        if (IV && cV.length > 1) {
          let VV = 0;
          for (let XV = 1; XV < cV.length; XV++) {
            const PV = cV[VV],
              tV = cV[XV];
            ZV[XV] === ZV[VV] && PV.start + PV.count === tV.start ? PV.count += tV.count : (VV++, cV[VV] = tV, ZV[VV] = ZV[XV])
          }
          cV.length = VV + 1, ZV.length = VV + 1
        }
        const kV = VV => {
            const XV = VV.computeWorldMatrix(!0);
            return {
              vertexData: rV.c.ExtractFromMesh(VV, !1, !1),
              transform: XV
            }
          },
          {
            vertexData: LV,
            transform: TV
          } = kV(VV[0]);
        SV && (yield);
        const wV = new Array(VV.length - 1);
        for (let CV = 1; CV < VV.length; CV++) wV[CV - 1] = kV(VV[CV]), SV && (yield);
        const nV = LV._mergeCoroutine(TV, wV, tV, SV, !PV);
        let eV = nV.next();
        for (; !eV.done;) SV && (yield), eV = nV.next();
        const sV = eV.value;
        pV || (pV = new xV(gV.name + "_merged", gV.xJ()));
        const YV = sV._applyToCoroutine(pV, void 0, SV);
        let UV = YV.next();
        for (; !UV.done;) SV && (yield), UV = YV.next();
        if (pV.checkCollisions = gV.checkCollisions, pV.sideOrientation = gV.sideOrientation, PV)
          for (XV = 0; XV < VV.length; XV++) VV[XV].dispose();
        if (fV || IV) {
          for (pV.releaseSubMeshes(), XV = 0; XV < cV.length;) aV.e.CreateFromIndices(0, cV[XV].start, cV[XV].count, pV, void 0, !1), XV++;
          for (const VV of pV.YF) VV.refreshBoundingInfo();
          pV.computeWorldMatrix(!0)
        }
        if (IV) {
          const VV = new uV.d(gV.name + "_merged", gV.xJ());
          VV.PPV = jV;
          for (let XV = 0; XV < pV.YF.length; XV++) pV.YF[XV].materialIndex = ZV[XV];
          pV.material = VV
        } else pV.material = gV.material;
        return pV
      }
      hXV(VV) {
        VV._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(VV)
      }
      GXV(VV) {
        const XV = VV._indexInSourceMeshInstanceArray;
        if (-1 != XV) {
          if (XV !== this.instances.length - 1) {
            const VV = this.instances[this.instances.length - 1];
            this.instances[XV] = VV, VV._indexInSourceMeshInstanceArray = XV
          }
          VV._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === iV.e.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(VV) {
        const XV = this.xJ();
        return XV.forcePointsCloud ? iV.e.PointFillMode : XV.forceWireframe ? iV.e.WireFrameFillMode : this.overrideRenderingFillMode ?? VV
      }
      setMaterialByID(VV) {
        return this.setMaterialById(VV)
      }
      static CreateRibbon(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(VV, XV, PV, tV, pV, fV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(VV, XV, PV, tV, pV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(VV, XV, PV, tV, pV, fV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(VV, XV, PV, tV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(VV, XV, PV, tV, pV, fV, IV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(VV, XV, PV, tV, pV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(VV, XV, PV, tV, pV, fV, IV, SV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(VV, XV, PV, tV, pV, fV, IV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(VV, XV, PV, tV, pV, fV, IV, SV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(VV, XV, PV, tV, pV, fV, IV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(VV, XV, PV, tV, pV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(VV, XV, PV, tV, pV, fV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(VV, XV, PV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(VV, XV, PV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(VV, XV, PV, tV, pV, fV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(VV, XV, PV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(VV) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    xV.FRONTSIDE = rV.c.FRONTSIDE, xV.BACKSIDE = rV.c.BACKSIDE, xV.DOUBLESIDE = rV.c.DOUBLESIDE, xV.DEFAULTSIDE = rV.c.DEFAULTSIDE, xV.NO_CAP = 0, xV.CAP_START = 1, xV.CAP_END = 2, xV.CAP_ALL = 3, xV.NO_FLIP = 0, xV.FLIP_TILE = 1, xV.ROTATE_TILE = 2, xV.FLIP_ROW = 3, xV.ROTATE_ROW = 4, xV.FLIP_N_ROTATE_TILE = 5, xV.FLIP_N_ROTATE_ROW = 6, xV.CENTER = 0, xV.LEFT = 1, xV.RIGHT = 2, xV.TOP = 3, xV.BOTTOM = 4, xV.INSTANCEDMESH_SORT_TRANSPARENT = !1, xV._GroundMeshParser = (VV, XV) => {
      throw (0, oV.l)("GroundMesh")
    }, xV._GoldbergMeshParser = (VV, XV) => {
      throw (0, oV.l)("GoldbergMesh")
    }, xV._LinesMeshParser = (VV, XV) => {
      throw (0, oV.l)("LinesMesh")
    }, xV._GreasedLineMeshParser = (VV, XV) => {
      throw (0, oV.l)("GreasedLineMesh")
    }, xV._GreasedLineRibbonMeshParser = (VV, XV) => {
      throw (0, oV.l)("GreasedLineRibbonMesh")
    }, xV._TrailMeshParser = (VV, XV) => {
      throw (0, oV.l)("TrailMesh")
    }, xV._GaussianSplattingMeshParser = (VV, XV) => {
      throw (0, oV.l)("GaussianSplattingMesh")
    }, xV._GaussianSplattingPartProxyMeshParser = (VV, XV) => {
      throw (0, oV.l)("GaussianSplattingPartProxyMesh")
    }, xV._GaussianSplattingCompoundMeshParser = (VV, XV) => {
      throw (0, oV.l)("GaussianSplattingCompoundMesh")
    };
    let HV = !1;

    function mV() {
      HV || (HV = !0, (0, QV.g)("BABYLON.Mesh", xV))
    }(tV = xV.prototype).bR ?? (tV.bR = (0, oV.j)("Mesh", "bR")), (pV = xV.prototype).simplify ?? (pV.simplify = (0, oV.j)("Mesh", "simplify")), (fV = xV.prototype).thinInstanceAdd ?? (fV.thinInstanceAdd = (0, oV.j)("Mesh", "thinInstanceAdd")), (IV = xV.prototype).thinInstanceAddSelf ?? (IV.thinInstanceAddSelf = (0, oV.j)("Mesh", "thinInstanceAddSelf")), (SV = xV.prototype).thinInstanceRegisterAttribute ?? (SV.thinInstanceRegisterAttribute = (0, oV.j)("Mesh", "thinInstanceRegisterAttribute")), (gV = xV.prototype).thinInstanceSetMatrixAt ?? (gV.thinInstanceSetMatrixAt = (0, oV.j)("Mesh", "thinInstanceSetMatrixAt")), (jV = xV.prototype).thinInstanceSetAttributeAt ?? (jV.thinInstanceSetAttributeAt = (0, oV.j)("Mesh", "thinInstanceSetAttributeAt")), (ZV = xV.prototype).VPV ?? (ZV.VPV = (0, oV.j)("Mesh", "VPV")), (cV = xV.prototype).thinInstanceGetWorldMatrices ?? (cV.thinInstanceGetWorldMatrices = (0, oV.j)("Mesh", "thinInstanceGetWorldMatrices")), (bV = xV.prototype).AXV ?? (bV.AXV = (0, oV.j)("Mesh", "AXV")), (kV = xV.prototype).thinInstancePartialBufferUpdate ?? (kV.thinInstancePartialBufferUpdate = (0, oV.j)("Mesh", "thinInstancePartialBufferUpdate")), (LV = xV.prototype).thinInstanceRefreshBoundingInfo ?? (LV.thinInstanceRefreshBoundingInfo = (0, oV.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (TV = xV.prototype).getEmittedParticleSystems ?? (TV.getEmittedParticleSystems = (0, oV.j)("Mesh", "getEmittedParticleSystems")), (wV = xV.prototype).getHierarchyEmittedParticleSystems ?? (wV.getHierarchyEmittedParticleSystems = (0, oV.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(xV.prototype, "edgesShareWithInstances") || Object.defineProperty(xV.prototype, "edgesShareWithInstances", (0, oV.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(xV.prototype, "vtV") || Object.defineProperty(xV.prototype, "vtV", (0, oV.g)("Mesh", "vtV")), Object.getOwnPropertyDescriptor(xV.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(xV.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, oV.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(xV.prototype, "DXV") || Object.defineProperty(xV.prototype, "DXV", (0, oV.g)("Mesh", "DXV"))
  },
  43730: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV
    });
    var tV = PV(43335),
      pV = PV(39969),
      fV = PV(43483),
      IV = PV(43221),
      SV = PV(40089),
      gV = PV(41666),
      jV = PV(43343),
      ZV = PV(43725),
      cV = PV(43391),
      bV = PV(43622);
    class kV {}
    let LV = (() => {
      var VV;
      let XV, PV, LV, TV, wV = [];
      return VV = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, ZV.f)(this._applyToCoroutine.bind(this)), this.uniqueId = VV._UniqueIdGenerator, VV._UniqueIdGenerator++
        }
        set(VV, XV) {
          switch (VV.length || gV.d.Warn(`Setting vertex data kind '${XV}' with an empty array`), XV) {
            case fV.k.PositionKind:
              this.positions = VV;
              break;
            case fV.k.NormalKind:
              this.normals = VV;
              break;
            case fV.k.TangentKind:
              this.tangents = VV;
              break;
            case fV.k.UVKind:
              this.uvs = VV;
              break;
            case fV.k.UV2Kind:
              this.uvs2 = VV;
              break;
            case fV.k.UV3Kind:
              this.uvs3 = VV;
              break;
            case fV.k.UV4Kind:
              this.uvs4 = VV;
              break;
            case fV.k.UV5Kind:
              this.uvs5 = VV;
              break;
            case fV.k.UV6Kind:
              this.uvs6 = VV;
              break;
            case fV.k.ColorKind:
              this.colors = VV;
              break;
            case fV.k.MatricesIndicesKind:
              this.matricesIndices = VV;
              break;
            case fV.k.MatricesWeightsKind:
              this.matricesWeights = VV;
              break;
            case fV.k.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = VV;
              break;
            case fV.k.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = VV
          }
        }
        applyToMesh(VV, XV) {
          return this._applyTo(VV, XV, !1), this
        }
        applyToGeometry(VV, XV) {
          return this._applyTo(VV, XV, !1), this
        }
        updateMesh(VV) {
          return this._update(VV), this
        }
        updateGeometry(VV) {
          return this._update(VV), this
        }* _applyToCoroutine(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (VV.setVerticesData(fV.k.PositionKind, this.positions, XV), PV && (yield)), this.normals && (VV.setVerticesData(fV.k.NormalKind, this.normals, XV), PV && (yield)), this.tangents && (VV.setVerticesData(fV.k.TangentKind, this.tangents, XV), PV && (yield)), this.uvs && (VV.setVerticesData(fV.k.UVKind, this.uvs, XV), PV && (yield)), this.uvs2 && (VV.setVerticesData(fV.k.UV2Kind, this.uvs2, XV), PV && (yield)), this.uvs3 && (VV.setVerticesData(fV.k.UV3Kind, this.uvs3, XV), PV && (yield)), this.uvs4 && (VV.setVerticesData(fV.k.UV4Kind, this.uvs4, XV), PV && (yield)), this.uvs5 && (VV.setVerticesData(fV.k.UV5Kind, this.uvs5, XV), PV && (yield)), this.uvs6 && (VV.setVerticesData(fV.k.UV6Kind, this.uvs6, XV), PV && (yield)), this.colors) {
            const tV = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            VV.setVerticesData(fV.k.ColorKind, this.colors, XV, tV), this.hasVertexAlpha && void 0 !== VV.hasVertexAlpha && (VV.hasVertexAlpha = !0), PV && (yield)
          }
          if (this.matricesIndices && (VV.setVerticesData(fV.k.MatricesIndicesKind, this.matricesIndices, XV), PV && (yield)), this.matricesWeights && (VV.setVerticesData(fV.k.MatricesWeightsKind, this.matricesWeights, XV), PV && (yield)), this.matricesIndicesExtra && (VV.setVerticesData(fV.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, XV), PV && (yield)), this.matricesWeightsExtra && (VV.setVerticesData(fV.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, XV), PV && (yield)), this.indices ? (VV.setIndices(this.indices, null, XV), PV && (yield)) : VV.setIndices([], null), VV.YF && this.materialInfos && this.materialInfos.length > 1) {
            const XV = VV;
            XV.YF = [];
            for (const VV of this.materialInfos) new bV.e(VV.materialIndex, VV.verticesStart, VV.verticesCount, VV.indexStart, VV.indexCount, XV)
          }
          return this
        }
        _update(VV, XV, PV) {
          return this.positions && VV.updateVerticesData(fV.k.PositionKind, this.positions, XV, PV), this.normals && VV.updateVerticesData(fV.k.NormalKind, this.normals, XV, PV), this.tangents && VV.updateVerticesData(fV.k.TangentKind, this.tangents, XV, PV), this.uvs && VV.updateVerticesData(fV.k.UVKind, this.uvs, XV, PV), this.uvs2 && VV.updateVerticesData(fV.k.UV2Kind, this.uvs2, XV, PV), this.uvs3 && VV.updateVerticesData(fV.k.UV3Kind, this.uvs3, XV, PV), this.uvs4 && VV.updateVerticesData(fV.k.UV4Kind, this.uvs4, XV, PV), this.uvs5 && VV.updateVerticesData(fV.k.UV5Kind, this.uvs5, XV, PV), this.uvs6 && VV.updateVerticesData(fV.k.UV6Kind, this.uvs6, XV, PV), this.colors && VV.updateVerticesData(fV.k.ColorKind, this.colors, XV, PV), this.matricesIndices && VV.updateVerticesData(fV.k.MatricesIndicesKind, this.matricesIndices, XV, PV), this.matricesWeights && VV.updateVerticesData(fV.k.MatricesWeightsKind, this.matricesWeights, XV, PV), this.matricesIndicesExtra && VV.updateVerticesData(fV.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, XV, PV), this.matricesWeightsExtra && VV.updateVerticesData(fV.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, XV, PV), this.indices && VV.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
          const fV = pV.l.hL[0],
            IV = pV.l.hL[1];
          for (let SV = PV; SV < PV + tV; SV += 3) pV.o.FromArrayToRef(VV, SV, fV), pV.o.TransformCoordinatesToRef(fV, XV, IV), VV[SV] = IV.x, VV[SV + 1] = IV.y, VV[SV + 2] = IV.z
        }
        static _TransformVector3Normals(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
          const fV = pV.l.hL[0],
            IV = pV.l.hL[1];
          for (let SV = PV; SV < PV + tV; SV += 3) pV.o.FromArrayToRef(VV, SV, fV), pV.o.TransformNormalToRef(fV, XV, IV), VV[SV] = IV.x, VV[SV + 1] = IV.y, VV[SV + 2] = IV.z
        }
        static _TransformVector4Normals(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
          const fV = pV.l.Vector4[0],
            IV = pV.l.Vector4[1];
          for (let SV = PV; SV < PV + tV; SV += 4) pV.r.FromArrayToRef(VV, SV, fV), pV.r.TransformNormalToRef(fV, XV, IV), VV[SV] = IV.x, VV[SV + 1] = IV.y, VV[SV + 2] = IV.z, VV[SV + 3] = IV.w
        }
        static _FlipFaces(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.length;
          for (let tV = XV; tV < XV + PV; tV += 3) {
            const XV = VV[tV + 1];
            VV[tV + 1] = VV[tV + 2], VV[tV + 2] = XV
          }
        }
        transform(XV) {
          const PV = XV.determinant() < 0;
          return this.positions && VV._TransformVector3Coordinates(this.positions, XV), this.normals && VV._TransformVector3Normals(this.normals, XV), this.tangents && VV._TransformVector4Normals(this.tangents, XV), PV && this.indices && VV._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const XV = [];
          for (const PV of this.materialInfos) {
            const tV = new VV;
            if (this.positions && (tV.positions = this.positions.slice(3 * PV.verticesStart, 3 * (PV.verticesCount + PV.verticesStart))), this.normals && (tV.normals = this.normals.slice(3 * PV.verticesStart, 3 * (PV.verticesCount + PV.verticesStart))), this.tangents && (tV.tangents = this.tangents.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.colors && (tV.colors = this.colors.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.uvs && (tV.uvs = this.uvs.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.uvs2 && (tV.uvs2 = this.uvs2.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.uvs3 && (tV.uvs3 = this.uvs3.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.uvs4 && (tV.uvs4 = this.uvs4.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.uvs5 && (tV.uvs5 = this.uvs5.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.uvs6 && (tV.uvs6 = this.uvs6.slice(2 * PV.verticesStart, 2 * (PV.verticesCount + PV.verticesStart))), this.matricesIndices && (tV.matricesIndices = this.matricesIndices.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.matricesIndicesExtra && (tV.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.matricesWeights && (tV.matricesWeights = this.matricesWeights.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.matricesWeightsExtra && (tV.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * PV.verticesStart, 4 * (PV.verticesCount + PV.verticesStart))), this.indices) {
              tV.indices = [];
              for (let VV = PV.indexStart; VV < PV.indexStart + PV.indexCount; VV++) tV.indices.push(this.indices[VV] - PV.verticesStart)
            }
            const pV = new kV;
            pV.indexStart = 0, pV.indexCount = tV.indices ? tV.indices.length : 0, pV.materialIndex = PV.materialIndex, pV.verticesStart = 0, pV.verticesCount = (tV.positions ? tV.positions.length : 0) / 3, tV.materialInfos = [pV], XV.push(tV)
          }
          return XV
        }
        merge(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const fV = Array.isArray(VV) ? VV.map((VV => ({
            vertexData: VV
          }))) : [{
            vertexData: VV
          }];
          return (0, ZV.l)(this._mergeCoroutine(void 0, fV, XV, !1, PV, tV, pV))
        }* _mergeCoroutine(XV, PV) {
          let tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            pV = arguments.length > 3 ? arguments[3] : void 0,
            IV = arguments.length > 4 ? arguments[4] : void 0,
            SV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            gV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let jV = PV.map((VV => VV.vertexData)),
            ZV = this;
          if (gV)
            for (const VV of jV) VV && (VV._validate(), !this.normals && VV.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && VV.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && VV.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && VV.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && VV.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && VV.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && VV.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && VV.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && VV.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && VV.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && VV.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && VV.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && VV.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const VV of jV)
            if (VV)
              if (gV) this.normals && !VV.normals && (VV.normals = new Float32Array(VV.positions.length)), this.tangents && !VV.tangents && (VV.tangents = new Float32Array(VV.positions.length / 3 * 4)), this.uvs && !VV.uvs && (VV.uvs = new Float32Array(VV.positions.length / 3 * 2)), this.uvs2 && !VV.uvs2 && (VV.uvs2 = new Float32Array(VV.positions.length / 3 * 2)), this.uvs3 && !VV.uvs3 && (VV.uvs3 = new Float32Array(VV.positions.length / 3 * 2)), this.uvs4 && !VV.uvs4 && (VV.uvs4 = new Float32Array(VV.positions.length / 3 * 2)), this.uvs5 && !VV.uvs5 && (VV.uvs5 = new Float32Array(VV.positions.length / 3 * 2)), this.uvs6 && !VV.uvs6 && (VV.uvs6 = new Float32Array(VV.positions.length / 3 * 2)), this.colors && !VV.colors && (VV.colors = new Float32Array(VV.positions.length / 3 * 4), VV.colors.fill(1)), this.matricesIndices && !VV.matricesIndices && (VV.matricesIndices = new Float32Array(VV.positions.length / 3 * 4)), this.matricesWeights && !VV.matricesWeights && (VV.matricesWeights = new Float32Array(VV.positions.length / 3 * 4)), this.matricesIndicesExtra && !VV.matricesIndicesExtra && (VV.matricesIndicesExtra = new Float32Array(VV.positions.length / 3 * 4)), this.matricesWeightsExtra && !VV.matricesWeightsExtra && (VV.matricesWeightsExtra = new Float32Array(VV.positions.length / 3 * 4));
              else if (VV._validate(), !this.normals !== !VV.normals || !this.tangents !== !VV.tangents || !this.uvs !== !VV.uvs || !this.uvs2 !== !VV.uvs2 || !this.uvs3 !== !VV.uvs3 || !this.uvs4 !== !VV.uvs4 || !this.uvs5 !== !VV.uvs5 || !this.uvs6 !== !VV.uvs6 || !this.colors !== !VV.colors || !this.matricesIndices !== !VV.matricesIndices || !this.matricesWeights !== !VV.matricesWeights || !this.matricesIndicesExtra !== !VV.matricesIndicesExtra || !this.matricesWeightsExtra !== !VV.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (SV) {
            let VV, tV = 0,
              pV = 0;
            const fV = [];
            let IV = null;
            const SV = [];
            for (const PV of this.splitBasedOnMaterialID()) SV.push({
              vertexData: PV,
              transform: XV
            });
            for (const XV of PV)
              if (XV.vertexData)
                for (const VV of XV.vertexData.splitBasedOnMaterialID()) SV.push({
                  vertexData: VV,
                  transform: XV.transform
                });
            SV.sort(((VV, XV) => {
              const PV = VV.vertexData.materialInfos ? VV.vertexData.materialInfos[0].materialIndex : 0,
                tV = XV.vertexData.materialInfos ? XV.vertexData.materialInfos[0].materialIndex : 0;
              return PV > tV ? 1 : PV === tV ? 0 : -1
            }));
            for (const XV of SV) {
              const PV = XV.vertexData;
              if (VV = PV.materialInfos ? PV.materialInfos[0].materialIndex : 0, IV && IV.materialIndex === VV) IV.indexCount += PV.indices.length, IV.verticesCount += PV.positions.length / 3;
              else {
                const XV = new kV;
                XV.materialIndex = VV, XV.indexStart = tV, XV.indexCount = PV.indices.length, XV.verticesStart = pV, XV.verticesCount = PV.positions.length / 3, fV.push(XV), IV = XV
              }
              tV += PV.indices.length, pV += PV.positions.length / 3
            }
            const gV = SV.splice(0, 1)[0];
            ZV = gV.vertexData, XV = gV.transform, jV = SV.map((VV => VV.vertexData)), PV = SV, this.materialInfos = fV
          }
          const cV = jV.reduce(((VV, XV) => VV + (XV.indices?.length ?? 0)), ZV.indices?.length ?? 0);
          let bV = IV || jV.some((VV => VV.indices === ZV.indices)) ? ZV.indices?.slice() : ZV.indices;
          if (cV > 0) {
            let fV = bV?.length ?? 0;
            if (bV || (bV = new Array(cV)), bV.length !== cV) {
              if (Array.isArray(bV)) bV.length = cV;
              else {
                const VV = tV || bV instanceof Uint32Array ? new Uint32Array(cV) : new Uint16Array(cV);
                VV.set(bV), bV = VV
              }
              XV && XV.determinant() < 0 && VV._FlipFaces(bV, 0, fV)
            }
            let IV = ZV.positions ? ZV.positions.length / 3 : 0;
            for (const {
                vertexData: XV,
                transform: tV
              }
              of PV)
              if (XV.indices) {
                for (let VV = 0; VV < XV.indices.length; VV++) bV[fV + VV] = XV.indices[VV] + IV;
                tV && tV.determinant() < 0 && VV._FlipFaces(bV, fV, XV.indices.length), IV += XV.positions.length / 3, fV += XV.indices.length, pV && (yield)
              }
          }
          return this.indices = bV, this.positions = VV._MergeElement(fV.k.PositionKind, ZV.positions, XV, PV.map((VV => [VV.vertexData.positions, VV.transform]))), pV && (yield), ZV.normals && (this.normals = VV._MergeElement(fV.k.NormalKind, ZV.normals, XV, PV.map((VV => [VV.vertexData.normals, VV.transform]))), pV && (yield)), ZV.tangents && (this.tangents = VV._MergeElement(fV.k.TangentKind, ZV.tangents, XV, PV.map((VV => [VV.vertexData.tangents, VV.transform]))), pV && (yield)), ZV.uvs && (this.uvs = VV._MergeElement(fV.k.UVKind, ZV.uvs, XV, PV.map((VV => [VV.vertexData.uvs, VV.transform]))), pV && (yield)), ZV.uvs2 && (this.uvs2 = VV._MergeElement(fV.k.UV2Kind, ZV.uvs2, XV, PV.map((VV => [VV.vertexData.uvs2, VV.transform]))), pV && (yield)), ZV.uvs3 && (this.uvs3 = VV._MergeElement(fV.k.UV3Kind, ZV.uvs3, XV, PV.map((VV => [VV.vertexData.uvs3, VV.transform]))), pV && (yield)), ZV.uvs4 && (this.uvs4 = VV._MergeElement(fV.k.UV4Kind, ZV.uvs4, XV, PV.map((VV => [VV.vertexData.uvs4, VV.transform]))), pV && (yield)), ZV.uvs5 && (this.uvs5 = VV._MergeElement(fV.k.UV5Kind, ZV.uvs5, XV, PV.map((VV => [VV.vertexData.uvs5, VV.transform]))), pV && (yield)), ZV.uvs6 && (this.uvs6 = VV._MergeElement(fV.k.UV6Kind, ZV.uvs6, XV, PV.map((VV => [VV.vertexData.uvs6, VV.transform]))), pV && (yield)), ZV.colors && (this.colors = VV._MergeElement(fV.k.ColorKind, ZV.colors, XV, PV.map((VV => [VV.vertexData.colors, VV.transform]))), (void 0 !== ZV.hasVertexAlpha || PV.some((VV => void 0 !== VV.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = ZV.hasVertexAlpha || PV.some((VV => VV.vertexData.hasVertexAlpha))), pV && (yield)), ZV.matricesIndices && (this.matricesIndices = VV._MergeElement(fV.k.MatricesIndicesKind, ZV.matricesIndices, XV, PV.map((VV => [VV.vertexData.matricesIndices, VV.transform]))), pV && (yield)), ZV.matricesWeights && (this.matricesWeights = VV._MergeElement(fV.k.MatricesWeightsKind, ZV.matricesWeights, XV, PV.map((VV => [VV.vertexData.matricesWeights, VV.transform]))), pV && (yield)), ZV.matricesIndicesExtra && (this.matricesIndicesExtra = VV._MergeElement(fV.k.MatricesIndicesExtraKind, ZV.matricesIndicesExtra, XV, PV.map((VV => [VV.vertexData.matricesIndicesExtra, VV.transform]))), pV && (yield)), ZV.matricesWeightsExtra && (this.matricesWeightsExtra = VV._MergeElement(fV.k.MatricesWeightsExtraKind, ZV.matricesWeightsExtra, XV, PV.map((VV => [VV.vertexData.matricesWeightsExtra, VV.transform])))), this
        }
        static _MergeElement(XV, PV, tV, pV) {
          const IV = pV.filter((VV => null !== VV[0] && void 0 !== VV[0]));
          if (!PV && 0 == IV.length) return PV;
          if (!PV) return this._MergeElement(XV, IV[0][0], IV[0][1], IV.slice(1));
          const SV = IV.reduce(((VV, XV) => VV + XV[0].length), PV.length),
            gV = XV === fV.k.PositionKind ? VV._TransformVector3Coordinates : XV === fV.k.NormalKind ? VV._TransformVector3Normals : XV === fV.k.TangentKind ? VV._TransformVector4Normals : () => {};
          if (PV instanceof Float32Array) {
            const VV = new Float32Array(SV);
            VV.set(PV), tV && gV(VV, tV, 0, PV.length);
            let XV = PV.length;
            for (const [PV, tV] of IV) VV.set(PV, XV), tV && gV(VV, tV, XV, PV.length), XV += PV.length;
            return VV
          } {
            const VV = new Array(SV);
            for (let tV = 0; tV < PV.length; tV++) VV[tV] = PV[tV];
            tV && gV(VV, tV, 0, PV.length);
            let XV = PV.length;
            for (const [PV, tV] of IV) {
              for (let tV = 0; tV < PV.length; tV++) VV[XV + tV] = PV[tV];
              tV && gV(VV, tV, XV, PV.length), XV += PV.length
            }
            return VV
          }
        }
        _validate() {
          if (!this.positions) throw new cV.j("Positions are required", cV.f.MeshInvalidPositionsError);
          const VV = (VV, XV) => {
              const PV = (0, fV.g)(VV);
              if (XV.length % PV !== 0) throw new Error("The " + VV + "s array count must be a multiple of " + PV);
              return XV.length / PV
            },
            XV = VV(fV.k.PositionKind, this.positions),
            PV = (PV, tV) => {
              const pV = VV(PV, tV);
              if (pV !== XV) throw new Error("The " + PV + "s element count (" + pV + ") does not match the positions count (" + XV + ")")
            };
          this.normals && PV(fV.k.NormalKind, this.normals), this.tangents && PV(fV.k.TangentKind, this.tangents), this.uvs && PV(fV.k.UVKind, this.uvs), this.uvs2 && PV(fV.k.UV2Kind, this.uvs2), this.uvs3 && PV(fV.k.UV3Kind, this.uvs3), this.uvs4 && PV(fV.k.UV4Kind, this.uvs4), this.uvs5 && PV(fV.k.UV5Kind, this.uvs5), this.uvs6 && PV(fV.k.UV6Kind, this.uvs6), this.colors && PV(fV.k.ColorKind, this.colors), this.matricesIndices && PV(fV.k.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && PV(fV.k.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && PV(fV.k.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && PV(fV.k.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const XV = this.serialize();
          return VV.Parse(XV)
        }
        serialize() {
          const VV = {};
          if (this.positions && (VV.positions = Array.from(this.positions)), this.normals && (VV.normals = Array.from(this.normals)), this.tangents && (VV.tangents = Array.from(this.tangents)), this.uvs && (VV.uvs = Array.from(this.uvs)), this.uvs2 && (VV.uvs2 = Array.from(this.uvs2)), this.uvs3 && (VV.uvs3 = Array.from(this.uvs3)), this.uvs4 && (VV.uvs4 = Array.from(this.uvs4)), this.uvs5 && (VV.uvs5 = Array.from(this.uvs5)), this.uvs6 && (VV.uvs6 = Array.from(this.uvs6)), this.colors && (VV.colors = Array.from(this.colors), VV.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (VV.matricesIndices = Array.from(this.matricesIndices), VV.matricesIndicesExpanded = !0), this.matricesWeights && (VV.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (VV.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), VV.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (VV.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), VV.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            VV.materialInfos = [];
            for (const XV of this.materialInfos) {
              const PV = {
                indexStart: XV.indexStart,
                indexCount: XV.indexCount,
                materialIndex: XV.materialIndex,
                verticesStart: XV.verticesStart,
                verticesCount: XV.verticesCount
              };
              VV.materialInfos.push(PV)
            }
          }
          return VV
        }
        static ExtractFromMesh(XV, PV, tV) {
          return VV._ExtractFrom(XV, PV, tV)
        }
        static ExtractFromGeometry(XV, PV, tV) {
          return VV._ExtractFrom(XV, PV, tV)
        }
        static _ExtractFrom(XV, PV, tV) {
          const pV = new VV;
          if (XV.isVerticesDataPresent(fV.k.PositionKind) && (pV.positions = XV.getVerticesData(fV.k.PositionKind, PV, tV)), XV.isVerticesDataPresent(fV.k.NormalKind) && (pV.normals = XV.getVerticesData(fV.k.NormalKind, PV, tV)), XV.isVerticesDataPresent(fV.k.TangentKind) && (pV.tangents = XV.getVerticesData(fV.k.TangentKind, PV, tV)), XV.isVerticesDataPresent(fV.k.UVKind) && (pV.uvs = XV.getVerticesData(fV.k.UVKind, PV, tV)), XV.isVerticesDataPresent(fV.k.UV2Kind) && (pV.uvs2 = XV.getVerticesData(fV.k.UV2Kind, PV, tV)), XV.isVerticesDataPresent(fV.k.UV3Kind) && (pV.uvs3 = XV.getVerticesData(fV.k.UV3Kind, PV, tV)), XV.isVerticesDataPresent(fV.k.UV4Kind) && (pV.uvs4 = XV.getVerticesData(fV.k.UV4Kind, PV, tV)), XV.isVerticesDataPresent(fV.k.UV5Kind) && (pV.uvs5 = XV.getVerticesData(fV.k.UV5Kind, PV, tV)), XV.isVerticesDataPresent(fV.k.UV6Kind) && (pV.uvs6 = XV.getVerticesData(fV.k.UV6Kind, PV, tV)), XV.isVerticesDataPresent(fV.k.ColorKind)) {
            const VV = XV.geometry || XV,
              IV = VV.getVertexBuffer(fV.k.ColorKind),
              SV = VV.getVerticesData(fV.k.ColorKind, PV, tV);
            if (3 === IV.getSize()) {
              const VV = new Float32Array(4 * SV.length / 3);
              for (let XV = 0, PV = 0; XV < SV.length; XV += 3, PV += 4) VV[PV] = SV[XV], VV[PV + 1] = SV[XV + 1], VV[PV + 2] = SV[XV + 2], VV[PV + 3] = 1;
              pV.colors = VV
            } else {
              if (4 !== IV.getSize()) throw new Error(`Unexpected number of color components: ${IV.getSize()}`);
              pV.colors = SV
            }
          }
          return XV.isVerticesDataPresent(fV.k.MatricesIndicesKind) && (pV.matricesIndices = XV.getVerticesData(fV.k.MatricesIndicesKind, PV, tV)), XV.isVerticesDataPresent(fV.k.MatricesWeightsKind) && (pV.matricesWeights = XV.getVerticesData(fV.k.MatricesWeightsKind, PV, tV)), XV.isVerticesDataPresent(fV.k.MatricesIndicesExtraKind) && (pV.matricesIndicesExtra = XV.getVerticesData(fV.k.MatricesIndicesExtraKind, PV, tV)), XV.isVerticesDataPresent(fV.k.MatricesWeightsExtraKind) && (pV.matricesWeightsExtra = XV.getVerticesData(fV.k.MatricesWeightsExtraKind, PV, tV)), pV.indices = XV.EfV(PV, tV), pV
        }
        static CreateRibbon(VV) {
          throw (0, IV.l)("ribbonBuilder")
        }
        static CreateBox(VV) {
          throw (0, IV.l)("boxBuilder")
        }
        static CreateTiledBox(VV) {
          throw (0, IV.l)("tiledBoxBuilder")
        }
        static CreateTiledPlane(VV) {
          throw (0, IV.l)("tiledPlaneBuilder")
        }
        static CreateSphere(VV) {
          throw (0, IV.l)("sphereBuilder")
        }
        static CreateCylinder(VV) {
          throw (0, IV.l)("cylinderBuilder")
        }
        static CreateTorus(VV) {
          throw (0, IV.l)("torusBuilder")
        }
        static CreateLineSystem(VV) {
          throw (0, IV.l)("linesBuilder")
        }
        static CreateDashedLines(VV) {
          throw (0, IV.l)("linesBuilder")
        }
        static CreateGround(VV) {
          throw (0, IV.l)("groundBuilder")
        }
        static CreateTiledGround(VV) {
          throw (0, IV.l)("groundBuilder")
        }
        static CreateGroundFromHeightMap(VV) {
          throw (0, IV.l)("groundBuilder")
        }
        static CreatePlane(VV) {
          throw (0, IV.l)("planeBuilder")
        }
        static CreateDisc(VV) {
          throw (0, IV.l)("discBuilder")
        }
        static CreatePolygon(VV, XV, PV, tV, pV, fV, SV) {
          throw (0, IV.l)("polygonBuilder")
        }
        static CreateIcoSphere(VV) {
          throw (0, IV.l)("icoSphereBuilder")
        }
        static CreatePolyhedron(VV) {
          throw (0, IV.l)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || pV.o.Up();
          throw (0, IV.l)("capsuleBuilder")
        }
        static CreateTorusKnot(VV) {
          throw (0, IV.l)("torusKnotBuilder")
        }
        static ComputeNormals(VV, XV, PV, tV) {
          let fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV = !1,
            FV = !1,
            KV = !1,
            rV = !1,
            WV = 1,
            dV = 0,
            aV = null;
          tV && (OV = !!tV.facetNormals, FV = !!tV.facetPositions, KV = !!tV.facetPartitioning, WV = !0 === tV.useRightHandedSystem ? -1 : 1, dV = tV.ratio || 0, rV = !!tV.depthSort, aV = tV.distanceTo, rV && void 0 === aV && (aV = pV.o.Zero()));
          let iV = 0,
            zV = 0,
            uV = 0,
            vV = 0;
          for (KV && tV && tV.bbSize && (iV = tV.subDiv.X * dV / tV.bbSize.x, zV = tV.subDiv.Y * dV / tV.bbSize.y, uV = tV.subDiv.Z * dV / tV.bbSize.z, vV = tV.subDiv.max * tV.subDiv.max, tV.facetPartitioning.length = 0), fV = 0; fV < VV.length; fV++) PV[fV] = 0;
          const DV = XV.length / 3 | 0;
          for (fV = 0; fV < DV; fV++) {
            if (wV = 3 * XV[3 * fV], nV = wV + 1, eV = wV + 2, sV = 3 * XV[3 * fV + 1], YV = sV + 1, UV = sV + 2, CV = 3 * XV[3 * fV + 2], lV = CV + 1, EV = CV + 2, IV = VV[wV] - VV[sV], SV = VV[nV] - VV[YV], gV = VV[eV] - VV[UV], jV = VV[CV] - VV[sV], ZV = VV[lV] - VV[YV], cV = VV[EV] - VV[UV], bV = WV * (SV * cV - gV * ZV), kV = WV * (gV * jV - IV * cV), LV = WV * (IV * ZV - SV * jV), TV = Math.sqrt(bV * bV + kV * kV + LV * LV), TV = 0 === TV ? 1 : TV, bV /= TV, kV /= TV, LV /= TV, OV && tV && (tV.facetNormals[fV].x = bV, tV.facetNormals[fV].y = kV, tV.facetNormals[fV].z = LV), FV && tV && (tV.facetPositions[fV].x = (VV[wV] + VV[sV] + VV[CV]) / 3, tV.facetPositions[fV].y = (VV[nV] + VV[YV] + VV[lV]) / 3, tV.facetPositions[fV].z = (VV[eV] + VV[UV] + VV[EV]) / 3), KV && tV) {
              const XV = Math.floor((tV.facetPositions[fV].x - tV.bInfo.minimum.x * dV) * iV),
                PV = Math.floor((tV.facetPositions[fV].y - tV.bInfo.minimum.y * dV) * zV),
                pV = Math.floor((tV.facetPositions[fV].z - tV.bInfo.minimum.z * dV) * uV),
                IV = Math.floor((VV[wV] - tV.bInfo.minimum.x * dV) * iV),
                SV = Math.floor((VV[nV] - tV.bInfo.minimum.y * dV) * zV),
                gV = Math.floor((VV[eV] - tV.bInfo.minimum.z * dV) * uV),
                jV = Math.floor((VV[sV] - tV.bInfo.minimum.x * dV) * iV),
                ZV = Math.floor((VV[YV] - tV.bInfo.minimum.y * dV) * zV),
                cV = Math.floor((VV[UV] - tV.bInfo.minimum.z * dV) * uV),
                bV = Math.floor((VV[CV] - tV.bInfo.minimum.x * dV) * iV),
                kV = Math.floor((VV[lV] - tV.bInfo.minimum.y * dV) * zV),
                LV = Math.floor((VV[EV] - tV.bInfo.minimum.z * dV) * uV),
                TV = IV + tV.subDiv.max * SV + vV * gV,
                OV = jV + tV.subDiv.max * ZV + vV * cV,
                FV = bV + tV.subDiv.max * kV + vV * LV,
                KV = XV + tV.subDiv.max * PV + vV * pV;
              tV.facetPartitioning[KV] = tV.facetPartitioning[KV] ? tV.facetPartitioning[KV] : [], tV.facetPartitioning[TV] = tV.facetPartitioning[TV] ? tV.facetPartitioning[TV] : [], tV.facetPartitioning[OV] = tV.facetPartitioning[OV] ? tV.facetPartitioning[OV] : [], tV.facetPartitioning[FV] = tV.facetPartitioning[FV] ? tV.facetPartitioning[FV] : [], tV.facetPartitioning[TV].push(fV), OV != TV && tV.facetPartitioning[OV].push(fV), FV != OV && FV != TV && tV.facetPartitioning[FV].push(fV), KV != TV && KV != OV && KV != FV && tV.facetPartitioning[KV].push(fV)
            }
            if (rV && tV && tV.facetPositions) {
              const VV = tV.depthSortedFacets[fV];
              VV.ind = 3 * fV, VV.sqDistance = pV.o.DistanceSquared(tV.facetPositions[fV], aV)
            }
            PV[wV] += bV, PV[nV] += kV, PV[eV] += LV, PV[sV] += bV, PV[YV] += kV, PV[UV] += LV, PV[CV] += bV, PV[lV] += kV, PV[EV] += LV
          }
          for (fV = 0; fV < PV.length / 3; fV++) bV = PV[3 * fV], kV = PV[3 * fV + 1], LV = PV[3 * fV + 2], TV = Math.sqrt(bV * bV + kV * kV + LV * LV), TV = 0 === TV ? 1 : TV, bV /= TV, kV /= TV, LV /= TV, PV[3 * fV] = bV, PV[3 * fV + 1] = kV, PV[3 * fV + 2] = LV
        }
        static _ComputeSides(XV, PV, tV, fV, IV, SV, gV) {
          const jV = tV.length,
            ZV = fV.length;
          let cV, bV;
          switch (XV = XV || VV.DEFAULTSIDE) {
            case VV.FRONTSIDE:
              break;
            case VV.BACKSIDE:
              for (cV = 0; cV < jV; cV += 3) {
                const VV = tV[cV];
                tV[cV] = tV[cV + 2], tV[cV + 2] = VV
              }
              for (bV = 0; bV < ZV; bV++) fV[bV] = -fV[bV];
              break;
            case VV.DOUBLESIDE: {
              const VV = PV.length,
                XV = VV / 3;
              for (let tV = 0; tV < VV; tV++) PV[VV + tV] = PV[tV];
              for (cV = 0; cV < jV; cV += 3) tV[cV + jV] = tV[cV + 2] + XV, tV[cV + 1 + jV] = tV[cV + 1] + XV, tV[cV + 2 + jV] = tV[cV] + XV;
              for (bV = 0; bV < ZV; bV++) fV[ZV + bV] = -fV[bV];
              const kV = IV.length;
              let LV;
              for (LV = 0; LV < kV; LV++) IV[LV + kV] = IV[LV];
              for (SV = SV || new pV.r(0, 0, 1, 1), gV = gV || new pV.r(0, 0, 1, 1), LV = 0, cV = 0; cV < kV / 2; cV++) IV[LV] = SV.x + (SV.z - SV.x) * IV[LV], IV[LV + 1] = SV.y + (SV.w - SV.y) * IV[LV + 1], IV[LV + kV] = gV.x + (gV.z - gV.x) * IV[LV + kV], IV[LV + kV + 1] = gV.y + (gV.w - gV.y) * IV[LV + kV + 1], LV += 2;
              break
            }
          }
        }
        static Parse(XV) {
          const PV = new VV,
            tV = XV.positions;
          tV && PV.set(tV, fV.k.PositionKind);
          const pV = XV.normals;
          pV && PV.set(pV, fV.k.NormalKind);
          const IV = XV.tangents;
          IV && PV.set(IV, fV.k.TangentKind);
          const gV = XV.uvs;
          gV && PV.set(gV, fV.k.UVKind);
          const jV = XV.uvs2;
          jV && PV.set(jV, fV.k.UV2Kind);
          const ZV = XV.uvs3;
          ZV && PV.set(ZV, fV.k.UV3Kind);
          const cV = XV.uvs4;
          cV && PV.set(cV, fV.k.UV4Kind);
          const bV = XV.uvs5;
          bV && PV.set(bV, fV.k.UV5Kind);
          const LV = XV.uvs6;
          LV && PV.set(LV, fV.k.UV6Kind);
          const TV = XV.colors;
          TV && (PV.set(SV.e.CheckColors4(TV, tV.length / 3), fV.k.ColorKind), void 0 !== XV.hasVertexAlpha && (PV.hasVertexAlpha = XV.hasVertexAlpha));
          const wV = XV.matricesIndices;
          wV && PV.set(wV, fV.k.MatricesIndicesKind);
          const nV = XV.matricesWeights;
          nV && PV.set(nV, fV.k.MatricesWeightsKind);
          const eV = XV.indices;
          eV && (PV.indices = eV);
          const sV = XV.materialInfos;
          if (sV) {
            PV.materialInfos = [];
            for (const VV of sV) {
              const XV = new kV;
              XV.indexCount = VV.indexCount, XV.indexStart = VV.indexStart, XV.verticesCount = VV.verticesCount, XV.verticesStart = VV.verticesStart, XV.materialIndex = VV.materialIndex, PV.materialInfos.push(XV)
            }
          }
          return PV
        }
        static ImportVertexData(XV, PV) {
          const tV = VV.Parse(XV);
          PV.setAllVerticesData(tV, XV.updatable)
        }
      }, (() => {
        const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [jV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], PV = [jV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], LV = [jV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], TV = [jV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tV.j)(VV, null, XV, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: VV => "_TransformVector3Coordinates" in VV,
            get: VV => VV._TransformVector3Coordinates
          },
          metadata: pV
        }, null, wV), (0, tV.j)(VV, null, PV, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: VV => "_TransformVector3Normals" in VV,
            get: VV => VV._TransformVector3Normals
          },
          metadata: pV
        }, null, wV), (0, tV.j)(VV, null, LV, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: VV => "_TransformVector4Normals" in VV,
            get: VV => VV._TransformVector4Normals
          },
          metadata: pV
        }, null, wV), (0, tV.j)(VV, null, TV, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: VV => "_FlipFaces" in VV,
            get: VV => VV._FlipFaces
          },
          metadata: pV
        }, null, wV), pV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pV
        })
      })(), VV.FRONTSIDE = ((0, tV.k)(VV, wV), 0), VV.BACKSIDE = 1, VV.DOUBLESIDE = 2, VV.DEFAULTSIDE = 0, VV._UniqueIdGenerator = 0, VV
    })()
  },
  43797: (VV, XV, PV) => {
    var tV = PV(39969),
      pV = PV(41666),
      fV = PV(43635),
      IV = PV(43717),
      SV = PV(43483);
    const gV = "bakedVertexAnimationSettingsInstanced";

    function jV(VV) {
      const XV = VV.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return XV instanceof Float32Array || XV instanceof Uint16Array
    }

    function ZV(VV, XV, PV, tV) {
      PV.KXV(Number.POSITIVE_INFINITY), tV.KXV(Number.NEGATIVE_INFINITY);
      for (let pV = 0; pV < 3 * XV; pV += 3) {
        const XV = VV[pV],
          fV = VV[pV + 1],
          IV = VV[pV + 2];
        XV < PV.x && (PV.x = XV), fV < PV.y && (PV.y = fV), IV < PV.z && (PV.z = IV), XV > tV.x && (tV.x = XV), fV > tV.y && (tV.y = fV), IV > tV.z && (tV.z = IV)
      }
    }

    function cV(VV, XV, PV) {
      PV && (VV.x -= VV.x * PV.x + PV.y, VV.y -= VV.y * PV.x + PV.y, VV.z -= VV.z * PV.x + PV.y, XV.x += XV.x * PV.x + PV.y, XV.y += XV.y * PV.x + PV.y, XV.z += XV.z * PV.x + PV.y)
    }

    function bV(VV, XV, PV, pV, fV) {
      const IV = tV.l.hL[7],
        SV = tV.l.hL[8];
      for (let gV = 0; gV < 2; ++gV)
        for (let jV = 0; jV < 2; ++jV)
          for (let ZV = 0; ZV < 2; ++ZV) IV.set(gV ? XV.x : VV.x, jV ? XV.y : VV.y, ZV ? XV.z : VV.z), tV.o.TransformCoordinatesToRef(IV, PV, SV), pV.minimizeInPlace(SV), fV.maximizeInPlace(SV)
    }

    function kV(VV, XV, PV, pV, fV) {
      const IV = tV.l.hL[7];
      for (let SV = 0; SV < 3 * XV; SV += 3) tV.o.TransformCoordinatesFromFloatsToRef(VV[SV], VV[SV + 1], VV[SV + 2], PV, IV), pV.minimizeInPlace(IV), fV.maximizeInPlace(IV)
    }
    let LV = !1;
    LV || (LV = !0, IV.e.prototype.thinInstanceAdd = function(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.xJ().QL().getCaps().instancedArrays) return pV.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(VV) ? VV.length : 1);
      const PV = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(VV))
        for (let tV = 0; tV < VV.length; ++tV) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, VV[tV], tV === VV.length - 1 && XV);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, VV, XV);
      return PV
    }, IV.e.prototype.thinInstanceAddSelf = function() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(tV.b.IdentityReadOnly, VV)
    }, IV.e.prototype.thinInstanceRegisterAttribute = function(VV, XV) {
      VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), this.removeVerticesData(VV), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[VV] = XV, this._userThinInstanceBuffersStorage.sizes[VV] = XV * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[VV] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[VV]), this._userThinInstanceBuffersStorage.vertexBuffers[VV] = new SV.k(this.QL(), this._userThinInstanceBuffersStorage.data[VV], VV, !0, !1, XV, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[VV])
    }, IV.e.prototype.thinInstanceSetMatrixAt = function(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || VV >= this._thinInstanceDataStorage.instancesCount) return !1;
      const tV = this._thinInstanceDataStorage.matrixData;
      return XV.copyToArray(tV, 16 * VV), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[VV] = XV), PV && (this.AXV("matrix"), this.JL || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, IV.e.prototype.thinInstanceSetAttributeAt = function(VV, XV, PV) {
      let tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[VV] || XV >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(VV, 0), this._userThinInstanceBuffersStorage.data[VV].set(PV, XV * this._userThinInstanceBuffersStorage.strides[VV]), tV && this.AXV(VV), !0)
    }, Object.defineProperty(IV.e.prototype, "DXV", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(VV) {
        const XV = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        VV <= (XV ? XV.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = VV)
      },
      enumerable: !0,
      configurable: !0
    }), IV.e.prototype._thinInstanceCreateMatrixBuffer = function(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tV = new SV.b(this.QL(), XV, !PV, 16, !1, !0);
      for (let pV = 0; pV < 4; pV++) this.setVerticesBuffer(tV.createVertexBuffer(VV + pV, 4 * pV, 4));
      return tV
    }, IV.e.prototype.VPV = function(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (PV = PV || 16, "matrix" === VV) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = XV ? XV.length : 32 * PV, this._thinInstanceDataStorage.matrixData = XV, this._thinInstanceDataStorage.worldMatrices = null, null !== XV ? (this._thinInstanceDataStorage.instancesCount = XV.length / PV, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", XV, tV), this.JL || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.JL || this.refreshBoundingInfo());
      else if ("previousMatrix" === VV) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = XV, null !== XV && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", XV, tV));
      else if ("splatIndex" === VV && XV) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = XV.length / PV, this._userThinInstanceBuffersStorage.data[VV] = XV, this._userThinInstanceBuffersStorage.strides[VV] = PV, this._userThinInstanceBuffersStorage.sizes[VV] = XV.length;
        const tV = new SV.b(this.QL(), XV, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = tV;
        for (let XV = 0; XV < 4; XV++) this.setVerticesBuffer(tV.createVertexBuffer(VV + XV, 4 * XV, 4))
      } else VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), null === XV ? this._userThinInstanceBuffersStorage?.data[VV] && (this.removeVerticesData(VV), delete this._userThinInstanceBuffersStorage.data[VV], delete this._userThinInstanceBuffersStorage.strides[VV], delete this._userThinInstanceBuffersStorage.sizes[VV], delete this._userThinInstanceBuffersStorage.vertexBuffers[VV]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[VV] = XV, this._userThinInstanceBuffersStorage.strides[VV] = PV, this._userThinInstanceBuffersStorage.sizes[VV] = XV.length, this._userThinInstanceBuffersStorage.vertexBuffers[VV] = new SV.k(this.QL(), XV, VV, !tV, !1, PV, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[VV]))
    }, IV.e.prototype.AXV = function(VV) {
      "matrix" === VV ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(VV), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === VV ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(VV), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === VV ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[VV], 0, this._thinInstanceDataStorage.instancesCount) : (VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[VV] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[VV].isUpdatable() && this._thinInstanceRecreateBuffer(VV), this._userThinInstanceBuffersStorage.vertexBuffers[VV].updateDirectly(this._userThinInstanceBuffersStorage.data[VV], 0)))
    }, IV.e.prototype.thinInstancePartialBufferUpdate = function(VV, XV, PV) {
      if ("matrix" === VV) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof XV ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * PV * Float32Array.BYTES_PER_ELEMENT, 16 * XV), 16 * PV) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(XV, PV));
      else if (VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[VV]) {
        const tV = this._userThinInstanceBuffersStorage.vertexBuffers[VV];
        if ("number" === typeof XV) {
          const tV = new Float32Array(this._userThinInstanceBuffersStorage.data[VV].buffer, this._userThinInstanceBuffersStorage.data[VV].byteOffset + PV * this._userThinInstanceBuffersStorage.strides[VV] * Float32Array.BYTES_PER_ELEMENT, XV * this._userThinInstanceBuffersStorage.strides[VV]);
          this._userThinInstanceBuffersStorage.vertexBuffers[VV].updateDirectly(tV, PV * this._userThinInstanceBuffersStorage.strides[VV])
        } else tV.updateDirectly(XV, PV)
      }
    }, IV.e.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const VV = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let XV = 0; XV < this._thinInstanceDataStorage.instancesCount; ++XV) this._thinInstanceDataStorage.worldMatrices[XV] = tV.b.FromArray(VV, 16 * XV)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, IV.e.prototype.thinInstanceRefreshBoundingInfo = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const IV = this._thinInstanceDataStorage.boundingVectors;
      if (VV || !this.rawBoundingInfo) {
        if (IV.length = 0, pV && function(VV, XV, PV) {
            const pV = VV._userThinInstanceBuffersStorage,
              IV = pV?.data[gV],
              LV = pV?.strides[gV];
            if (!IV || !LV || LV < 4 || !jV(VV)) return !1;
            const TV = VV._thinInstanceDataStorage.matrixData;
            if (!TV) return !1;
            const wV = {},
              nV = tV.l.Vector4[0],
              eV = tV.l.hL[1],
              sV = tV.l.hL[2],
              YV = tV.l.hL[3],
              UV = tV.l.hL[4],
              CV = tV.l.hL[5],
              lV = tV.l.hL[6],
              EV = tV.l.Matrix[2],
              OV = VV.geometry ? VV.geometry.boundingBias : null,
              FV = VV.getTotalVertices();
            eV.KXV(Number.POSITIVE_INFINITY), sV.KXV(Number.NEGATIVE_INFINITY), YV.KXV(Number.POSITIVE_INFINITY), UV.KXV(Number.NEGATIVE_INFINITY);
            for (let fV = 0; fV < VV._thinInstanceDataStorage.instancesCount; ++fV) {
              const XV = fV * LV;
              nV.set(IV[XV], IV[XV + 1], IV[XV + 2], IV[XV + 3]);
              const pV = VV._getData({
                applyMorph: PV,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: nV,
                updatePositionsArray: !1,
                cache: wV
              }, null, SV.k.PositionKind);
              if (!pV) return !1;
              ZV(pV, FV, CV, lV), cV(CV, lV, OV), eV.minimizeInPlace(CV), sV.maximizeInPlace(lV), tV.b.FromArrayToRef(TV, 16 * fV, EV), OV ? bV(CV, lV, EV, YV, UV) : kV(pV, FV, EV, YV, UV)
            }
            return !(!isFinite(eV.x) || !isFinite(YV.x)) && (VV.oR().reConstruct(YV, UV), VV.rawBoundingInfo = new fV.e(eV, sV), function(VV, XV) {
              VV.length = 0;
              for (let PV = 0; PV < XV.boundingBox.vectors.length; ++PV) VV.push(XV.boundingBox.vectors[PV].clone())
            }(XV, VV.rawBoundingInfo), VV._updateBoundingInfo(), !0)
          }(this, IV, PV)) return;
        pV && this.bakedVertexAnimationManager?.isEnabled && jV(this) ? this.refreshBoundingInfo({
          applySkeleton: XV,
          applyMorph: PV,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(XV, PV);
        const VV = this.oR();
        this.rawBoundingInfo = new fV.e(VV.minimum, VV.maximum)
      }
      const LV = this.oR(),
        TV = this._thinInstanceDataStorage.matrixData;
      if (0 === IV.length)
        for (let tV = 0; tV < LV.boundingBox.vectors.length; ++tV) IV.push(LV.boundingBox.vectors[tV].clone());
      tV.l.hL[0].KXV(Number.POSITIVE_INFINITY), tV.l.hL[1].KXV(Number.NEGATIVE_INFINITY);
      for (let fV = 0; fV < this._thinInstanceDataStorage.instancesCount; ++fV) {
        tV.b.FromArrayToRef(TV, 16 * fV, tV.l.Matrix[0]);
        for (let VV = 0; VV < IV.length; ++VV) tV.o.TransformCoordinatesToRef(IV[VV], tV.l.Matrix[0], tV.l.hL[2]), tV.l.hL[0].minimizeInPlace(tV.l.hL[2]), tV.l.hL[1].maximizeInPlace(tV.l.hL[2])
      }
      LV.reConstruct(tV.l.hL[0], tV.l.hL[1]), this._updateBoundingInfo()
    }, IV.e.prototype._thinInstanceRecreateBuffer = function(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === VV ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, XV)) : "previousMatrix" === VV ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, XV)) : (VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[VV]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[VV] = new SV.k(this.QL(), this._userThinInstanceBuffersStorage.data[VV], VV, !XV, !1, this._userThinInstanceBuffersStorage.strides[VV], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[VV]))
    }, IV.e.prototype._thinInstanceUpdateBufferSize = function(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      VV === SV.k.ColorKind && (VV = SV.k.ColorInstanceKind);
      const PV = "matrix" === VV;
      if (!PV && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[VV])) return;
      const tV = PV ? 16 : this._userThinInstanceBuffersStorage.strides[VV],
        pV = PV ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[VV];
      let fV = PV ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[VV];
      const IV = (this._thinInstanceDataStorage.instancesCount + XV) * tV;
      let gV = pV;
      for (; gV < IV;) gV *= 2;
      if (!fV || pV != gV) {
        if (fV) {
          const VV = new Float32Array(gV);
          VV.set(fV, 0), fV = VV
        } else fV = new Float32Array(gV);
        PV ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", fV, !1), this._thinInstanceDataStorage.matrixData = fV, this._thinInstanceDataStorage.matrixBufferSize = gV, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", fV, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[VV]?.dispose(), this._userThinInstanceBuffersStorage.data[VV] = fV, this._userThinInstanceBuffersStorage.sizes[VV] = gV, this._userThinInstanceBuffersStorage.vertexBuffers[VV] = new SV.k(this.QL(), fV, VV, !0, !1, tV, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[VV]))
      }
    }, IV.e.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, IV.e.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43759: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => eV,
      d: () => TV
    });
    var tV, pV, fV, IV, SV = PV(43335),
      gV = PV(43343),
      jV = PV(43358),
      ZV = PV(39997),
      cV = PV(39969),
      bV = PV(43549),
      kV = PV(40011),
      LV = PV(43221);
    let TV = (() => {
      var VV;
      let XV, PV, tV, pV, fV, IV, kV, LV, TV, wV = bV.e,
        nV = [],
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        OV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [];
      return VV = class extends wV {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(XV) {
          this._billboardMode !== XV && (this._billboardMode = XV, this._cache.useBillboardPosition = 0 !== (this._billboardMode & VV.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(VV) {
          this._infiniteDistance !== VV && (this._infiniteDistance = VV)
        }
        constructor(XV) {
          let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(XV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new cV.o(0, 0, 1), this._up = new cV.o(0, 1, 0), this._right = new cV.o(1, 0, 0), this._position = (0, SV.k)(this, nV, cV.o.Zero()), this._rotation = ((0, SV.k)(this, eV), (0, SV.k)(this, sV, cV.o.Zero())), this._rotationQuaternion = ((0, SV.k)(this, YV), (0, SV.k)(this, UV, null)), this._scaling = ((0, SV.k)(this, CV), (0, SV.k)(this, lV, cV.o.One())), this._transformToBoneReferal = ((0, SV.k)(this, EV), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, SV.k)(this, OV, VV.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, SV.k)(this, FV), (0, SV.k)(this, KV, 1)), this._infiniteDistance = ((0, SV.k)(this, rV), (0, SV.k)(this, WV, !1)), this.ignoreNonUniformScaling = ((0, SV.k)(this, dV), (0, SV.k)(this, aV, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, SV.k)(this, iV), (0, SV.k)(this, zV, !1)), this._poseMatrix = ((0, SV.k)(this, uV), null), this._localMatrix = cV.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = cV.o.Zero(), this._absoluteScaling = cV.o.Zero(), this._absoluteRotationQuaternion = cV.f.Identity(), this._pivotMatrix = cV.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new ZV.b, this._nonUniformScaling = !1, PV && this.xJ().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(VV) {
          this._position = VV, this._markAsDirtyInternal()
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
        set rotation(VV) {
          this._rotation = VV, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get Ec() {
          return this._scaling
        }
        set Ec(VV) {
          this._scaling = VV, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(VV) {
          this._rotationQuaternion = VV, VV && this._rotation.KXV(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return cV.o.TransformNormalFromFloatsToRef(0, 0, this.xJ().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return cV.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return cV.o.TransformNormalFromFloatsToRef(this.xJ().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(VV) {
          return this._poseMatrix ? (this._poseMatrix.oB(VV), this) : (this._poseMatrix = VV.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = cV.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const XV = this._cache;
          return this._billboardMode === XV.billboardMode && this._billboardMode === VV.BILLBOARDMODE_NONE && (!XV.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const VV = this._cache;
          VV.localMatrixUpdated = !1, VV.billboardMode = -1, VV.infiniteDistance = !1, VV.useBillboardPosition = !1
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
        setPreTransformMatrix(VV) {
          return this.setPivotMatrix(VV, !1)
        }
        setPivotMatrix(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.oB(VV), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = XV, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = cV.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            XV = arguments.length > 1 ? arguments[1] : void 0,
            PV = arguments.length > 2 ? arguments[2] : void 0;
          const tV = this.clone("Clone of " + (this.name || this.id), VV || this.parent, !0);
          tV && PV && PV(this, tV);
          for (const pV of this.getChildTransformNodes(!0)) pV.instantiateHierarchy(tV, XV, PV);
          return tV
        }
        kN() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return VV ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.KXV(0), this._rotationQuaternion = this._rotationQuaternion || cV.f.Identity(), VV.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = VV, this._absolutePosition.IPV(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get PjV() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(VV) {
          if (!VV) return this;
          let XV, PV, tV;
          if (void 0 === VV.x) {
            if (arguments.length < 3) return this;
            XV = arguments[0], PV = arguments[1], tV = arguments[2]
          } else XV = VV.x, PV = VV.y, tV = VV.z;
          if (this.parent) {
            const VV = cV.l.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(VV), cV.o.TransformCoordinatesFromFloatsToRef(XV, PV, tV, VV, this.position)
          } else this.position.x = XV, this.position.y = PV, this.position.z = tV;
          return this._absolutePosition.oB(VV), this
        }
        setPositionWithLocalVector(VV) {
          return this.computeWorldMatrix(), this.position = cV.o.TransformNormal(VV, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const VV = cV.l.Matrix[0];
          return this._localMatrix.invertToRef(VV), cV.o.TransformNormal(this.position, VV)
        }
        locallyTranslate(VV) {
          return this.computeWorldMatrix(!0), this.position = cV.o.TransformCoordinates(VV, this._localMatrix), this
        }
        lookAt(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const IV = VV._LookAtVectorCache,
            SV = 0 === fV ? this.position : this.getAbsolutePosition();
          if (XV.subtractToRef(SV, IV), this.setDirection(IV, PV, tV, pV), 1 === fV && this.parent)
            if (this.rotationQuaternion) {
              const VV = cV.l.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(VV);
              const XV = cV.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(XV), XV.invert(), VV.multiplyToRef(XV, VV), this.rotationQuaternion.fromRotationMatrix(VV)
            } else {
              const VV = cV.l.Quaternion[0];
              cV.f.FromEulerVectorToRef(this.rotation, VV);
              const XV = cV.l.Matrix[0];
              VV.toRotationMatrix(XV);
              const PV = cV.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(PV), PV.invert(), XV.multiplyToRef(PV, XV), VV.fromRotationMatrix(XV), VV.toEulerAnglesToRef(this.rotation)
            } return this
        }
        SVV(VV) {
          const XV = cV.o.Zero();
          return this.getDirectionToRef(VV, XV), XV
        }
        getDirectionToRef(VV, XV) {
          return cV.o.TransformNormalToRef(VV, this.getWorldMatrix(), XV), this
        }
        setDirection(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const pV = -Math.atan2(VV.z, VV.x) + Math.PI / 2,
            fV = Math.sqrt(VV.x * VV.x + VV.z * VV.z),
            IV = -Math.atan2(VV.y, fV);
          return this.rotationQuaternion ? cV.f.RotationYawPitchRollToRef(pV + XV, IV + PV, tV, this.rotationQuaternion) : (this.rotation.x = IV + PV, this.rotation.y = pV + XV, this.rotation.z = tV), this
        }
        setPivotPoint(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.xJ().getRenderId() && this.computeWorldMatrix(!0);
          const PV = this.getWorldMatrix();
          if (1 == XV) {
            const XV = cV.l.Matrix[0];
            PV.invertToRef(XV), VV = cV.o.TransformCoordinates(VV, XV)
          }
          return this.setPivotMatrix(cV.b.Translation(-VV.x, -VV.y, -VV.z), !0)
        }
        getPivotPoint() {
          const VV = cV.o.Zero();
          return this.getPivotPointToRef(VV), VV
        }
        getPivotPointToRef(VV) {
          return VV.x = -this._pivotMatrix.m[12], VV.y = -this._pivotMatrix.m[13], VV.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const VV = cV.o.Zero();
          return this.getAbsolutePivotPointToRef(VV), VV
        }
        getAbsolutePivotPointToRef(VV) {
          return this.getPivotPointToRef(VV), cV.o.TransformCoordinatesToRef(VV, this.getWorldMatrix(), VV), this
        }
        NtV(VV) {
          if (this._isDirty) return this;
          if (this._children)
            for (const XV of this._children) XV.NtV(VV);
          return super.NtV(VV)
        }
        setParent(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!XV && !this.parent) return this;
          const pV = cV.l.Quaternion[0],
            fV = cV.l.hL[0],
            IV = cV.l.hL[1],
            SV = cV.l.Matrix[1];
          cV.b.IdentityToRef(SV);
          const gV = cV.l.Matrix[0];
          this.computeWorldMatrix(!0);
          let jV = this.rotationQuaternion;
          return jV || (jV = VV._TmpRotation, cV.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, jV)), cV.b.ComposeToRef(this.Ec, jV, this.position, gV), this.parent && gV.multiplyToRef(this.parent.computeWorldMatrix(!0), gV), XV && (XV.computeWorldMatrix(!0).invertToRef(SV), gV.multiplyToRef(SV, gV)), gV.decompose(IV, pV, fV, PV ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.oB(pV) : pV.toEulerAnglesToRef(this.rotation), this.Ec.oB(IV), this.position.oB(fV), this.parent = XV, tV && this.setPivotMatrix(cV.b.Identity()), this
        }
        addChild(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return VV.setParent(this, XV), this
        }
        removeChild(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return VV.parent !== this || VV.setParent(null, XV), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(VV) {
          return this._nonUniformScaling !== VV && (this._nonUniformScaling = VV, !0)
        }
        attachToBone(VV, XV) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = XV, this.parent = VV, VV.getSkeleton().prepare(!0), VV.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = VV ? this._currentParentWhenAttachingToBone : null, this) : (VV && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(XV, PV, tV) {
          let pV;
          if (XV.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.KXV(0)), tV && 0 !== tV) {
            if (this.parent) {
              const VV = this.parent.getWorldMatrix(),
                tV = cV.l.Matrix[0];
              VV.invertToRef(tV), XV = cV.o.TransformNormal(XV, tV), VV.determinant() < 0 && (PV *= -1)
            }
            pV = cV.f.RotationAxisToRef(XV, PV, VV._RotationAxisCache), pV.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else pV = cV.f.RotationAxisToRef(XV, PV, VV._RotationAxisCache), this.rotationQuaternion.multiplyToRef(pV, this.rotationQuaternion);
          return this
        }
        rotateAround(VV, XV, PV) {
          XV.normalize(), this.rotationQuaternion || (this.rotationQuaternion = cV.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.KXV(0));
          const tV = cV.l.hL[0],
            pV = cV.l.hL[1],
            fV = cV.l.hL[2],
            IV = cV.l.Quaternion[0],
            SV = cV.l.Matrix[0],
            gV = cV.l.Matrix[1],
            jV = cV.l.Matrix[2],
            ZV = cV.l.Matrix[3];
          return VV.subtractToRef(this.position, tV), cV.b.TranslationToRef(tV.x, tV.y, tV.z, SV), cV.b.TranslationToRef(-tV.x, -tV.y, -tV.z, gV), cV.b.RotationAxisToRef(XV, PV, jV), gV.multiplyToRef(jV, ZV), ZV.multiplyToRef(SV, ZV), ZV.decompose(pV, IV, fV), this.position.addInPlace(fV), IV.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(VV, XV, PV) {
          const tV = VV.scale(XV);
          if (PV && 0 !== PV) this.setAbsolutePosition(this.getAbsolutePosition().add(tV));
          else {
            const VV = this.getPositionExpressedInLocalSpace().add(tV);
            this.setPositionWithLocalVector(VV)
          }
          return this
        }
        addRotation(VV, XV, PV) {
          let tV;
          this.rotationQuaternion ? tV = this.rotationQuaternion : (tV = cV.l.Quaternion[1], cV.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, tV));
          const pV = cV.l.Quaternion[0];
          return cV.f.RotationYawPitchRollToRef(XV, VV, PV, pV), tV.multiplyInPlace(pV), this.rotationQuaternion || tV.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== VV.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const tV = this.xJ().getRenderId();
          if (!this._isDirty && !XV && (this._currentRenderId === tV || this.isSynchronized())) return this._currentRenderId = tV, this._worldMatrix;
          PV = PV || this.xJ().activeCamera, this._updateCache();
          const pV = this._cache;
          pV.pivotMatrixUpdated = !1, pV.billboardMode = this.billboardMode, pV.infiniteDistance = this.infiniteDistance, pV.parent = this._parentNode, this._currentRenderId = tV, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const fV = this._getEffectiveParent(),
            IV = VV._TmpScaling;
          let SV, gV = this._position;
          if (this._infiniteDistance && !this.parent && PV) {
            const XV = PV.getWorldMatrix().m;
            gV = VV._TmpTranslation, gV.IPV(this._position.x + XV[12], this._position.y + XV[13], this._position.z + XV[14])
          }
          if (IV.IPV(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, SV = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(cV.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.IPV(0, 0, 0))
            }
          } else SV = VV._TmpRotation, cV.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, SV);
          if (this._usePivotMatrix) {
            const VV = cV.l.Matrix[1];
            cV.b.ScalingToRef(IV.x, IV.y, IV.z, VV);
            const XV = cV.l.Matrix[0];
            SV.toRotationMatrix(XV), this._pivotMatrix.multiplyToRef(VV, cV.l.Matrix[4]), cV.l.Matrix[4].multiplyToRef(XV, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(gV.x, gV.y, gV.z)
          } else cV.b.ComposeToRef(IV, SV, gV, this._localMatrix);
          if (fV && fV.getWorldMatrix) {
            if (XV && fV.computeWorldMatrix(XV), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const VV = this.parent;
                VV.getSkeleton().prepare(), VV.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), cV.l.Matrix[7])
              } else cV.l.Matrix[7].oB(fV.getWorldMatrix());
              const XV = cV.l.hL[5],
                PV = cV.l.hL[6],
                tV = cV.l.Quaternion[0];
              cV.l.Matrix[7].decompose(PV, tV, XV), cV.b.ScalingToRef(PV.x, PV.y, PV.z, cV.l.Matrix[7]), cV.l.Matrix[7].setTranslation(XV), VV.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(tV, XV), this._localMatrix.setTranslation(XV)), this._localMatrix.multiplyToRef(cV.l.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const VV = this.parent;
              VV.getSkeleton().prepare(), this._localMatrix.multiplyToRef(VV.getFinalMatrix(), cV.l.Matrix[6]), cV.l.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(fV.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.oB(this._localMatrix);
          if (PV && this.billboardMode)
            if (pV.useBillboardPosition) {
              const XV = cV.l.hL[0];
              this._worldMatrix.getTranslationToRef(XV);
              const tV = PV.globalPosition;
              this._worldMatrix.invertToRef(cV.l.Matrix[1]);
              const pV = cV.l.hL[1];
              cV.o.TransformCoordinatesToRef(tV, cV.l.Matrix[1], pV), pV.normalize();
              const fV = -Math.atan2(pV.z, pV.x) + Math.PI / 2,
                IV = Math.sqrt(pV.x * pV.x + pV.z * pV.z),
                SV = -Math.atan2(pV.y, IV);
              if (cV.f.RotationYawPitchRollToRef(fV, SV, 0, cV.l.Quaternion[0]), (this.billboardMode & VV.BILLBOARDMODE_ALL) !== VV.BILLBOARDMODE_ALL) {
                const XV = cV.l.hL[1];
                cV.l.Quaternion[0].toEulerAnglesToRef(XV), (this.billboardMode & VV.BILLBOARDMODE_X) !== VV.BILLBOARDMODE_X && (XV.x = 0), (this.billboardMode & VV.BILLBOARDMODE_Y) !== VV.BILLBOARDMODE_Y && (XV.y = 0), (this.billboardMode & VV.BILLBOARDMODE_Z) !== VV.BILLBOARDMODE_Z && (XV.z = 0), cV.b.RotationYawPitchRollToRef(XV.y, XV.x, XV.z, cV.l.Matrix[0])
              } else cV.b.FromQuaternionToRef(cV.l.Quaternion[0], cV.l.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(cV.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(cV.l.hL[0])
            } else {
              const XV = cV.l.hL[0];
              this._worldMatrix.getTranslationToRef(XV), cV.l.Matrix[1].oB(PV.getViewMatrix());
              const tV = this.xJ().useRightHandedSystem;
              if (tV && cV.l.Matrix[1].multiplyToRef(VV._TmpRHRestore, cV.l.Matrix[1]), cV.l.Matrix[1].setTranslationFromFloats(0, 0, 0), cV.l.Matrix[1].invertToRef(cV.l.Matrix[0]), (this.billboardMode & VV.BILLBOARDMODE_ALL) !== VV.BILLBOARDMODE_ALL) {
                cV.l.Matrix[0].decompose(void 0, cV.l.Quaternion[0], void 0);
                const XV = cV.l.hL[1];
                cV.l.Quaternion[0].toEulerAnglesToRef(XV), (this.billboardMode & VV.BILLBOARDMODE_X) !== VV.BILLBOARDMODE_X && (XV.x = 0), (this.billboardMode & VV.BILLBOARDMODE_Y) !== VV.BILLBOARDMODE_Y && (XV.y = 0), (this.billboardMode & VV.BILLBOARDMODE_Z) !== VV.BILLBOARDMODE_Z && (XV.z = 0), tV && (XV.y += Math.PI), cV.b.RotationYawPitchRollToRef(XV.y, XV.x, XV.z, cV.l.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(cV.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(cV.l.hL[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : fV && fV._nonUniformScaling ? this._updateNonUniformScalingState(fV._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.IPV(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = cV.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), VV) {
            const VV = this.getChildren();
            for (let XV = 0; XV < VV.length; ++XV) {
              const PV = VV[XV];
              if (PV) {
                PV.computeWorldMatrix();
                const VV = cV.l.Matrix[0];
                PV._localMatrix.multiplyToRef(this._localMatrix, VV);
                const XV = cV.l.Quaternion[0];
                VV.decompose(PV.Ec, XV, PV.position), PV.rotationQuaternion ? PV.rotationQuaternion.oB(XV) : XV.toEulerAnglesToRef(PV.rotation)
              }
            }
          }
          this.Ec.IPV(1, 1, 1), this.position.IPV(0, 0, 0), this.rotation.IPV(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = cV.f.Identity()), this._worldMatrix = cV.b.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(VV) {
          return this.onAfterWorldMatrixUpdateObservable.add(VV), this
        }
        unregisterAfterWorldMatrixUpdate(VV) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(VV), this
        }
        getPositionInCameraSpace() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return VV || (VV = this.xJ().activeCamera), cV.o.TransformCoordinates(this.getAbsolutePosition(), VV.getViewMatrix())
        }
        getDistanceToCamera() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return VV || (VV = this.xJ().activeCamera), this.getAbsolutePosition().subtract(VV.globalPosition).length()
        }
        clone(XV, PV, tV) {
          const pV = jV.b.Clone((() => new VV(XV, this.xJ())), this);
          if (pV.name = XV, pV.id = XV, PV && (pV.parent = PV), !tV) {
            const VV = this.getDescendants(!0);
            for (let PV = 0; PV < VV.length; PV++) {
              const tV = VV[PV];
              tV.clone && tV.clone(XV + "." + tV.name, pV)
            }
          }
          return pV
        }
        serialize(VV) {
          const XV = jV.b.Serialize(this, VV);
          return XV.type = this.getClassName(), XV.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(XV), XV.localMatrix = this.getPivotMatrix().lfV(), XV.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (XV.kN = !0), jV.b.AppendSerializedAnimations(this, XV), XV.Lw = this.serializeAnimationRanges(), XV
        }
        getChildTransformNodes(XV, PV) {
          const tV = [];
          return this._getDescendants(tV, XV, (XV => (!PV || PV(XV)) && XV instanceof VV)), tV
        }
        dispose(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.xJ().stopAnimation(this), this.xJ().removeTransformNode(this), this._parentContainer) {
            const VV = this._parentContainer.transformNodes.indexOf(this);
            VV > -1 && this._parentContainer.transformNodes.splice(VV, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), VV) {
            const VV = this.getChildTransformNodes(!0);
            for (const XV of VV) XV.parent = null, XV.computeWorldMatrix(!0)
          }
          super.dispose(VV, XV)
        }
        normalizeToUnitCube() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0,
            tV = null,
            pV = null;
          XV && (this.rotationQuaternion ? (pV = this.rotationQuaternion.clone(), this.rotationQuaternion.IPV(0, 0, 0, 1)) : this.rotation && (tV = this.rotation.clone(), this.rotation.IPV(0, 0, 0)));
          const fV = this.getHierarchyBoundingVectors(VV, PV),
            IV = fV.max.subtract(fV.min),
            SV = Math.max(IV.x, IV.y, IV.z);
          if (0 === SV) return this;
          const gV = 1 / SV;
          return this.Ec.scaleInPlace(gV), XV && (this.rotationQuaternion && pV ? this.rotationQuaternion.oB(pV) : this.rotation && tV && this.rotation.oB(tV)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const jV = "function" === typeof Symbol && Symbol.metadata ? Object.create(wV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, gV.G)("position")], PV = [(0, gV.G)("rotation")], tV = [(0, gV.B)("rotationQuaternion")], pV = [(0, gV.G)("Ec")], fV = [(0, gV.K)("billboardMode")], IV = [(0, gV.K)()], kV = [(0, gV.K)("infiniteDistance")], LV = [(0, gV.K)()], TV = [(0, gV.K)()], (0, SV.j)(null, null, XV, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: VV => "_position" in VV,
            get: VV => VV._position,
            set: (VV, XV) => {
              VV._position = XV
            }
          },
          metadata: jV
        }, nV, eV), (0, SV.j)(null, null, PV, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: VV => "_rotation" in VV,
            get: VV => VV._rotation,
            set: (VV, XV) => {
              VV._rotation = XV
            }
          },
          metadata: jV
        }, sV, YV), (0, SV.j)(null, null, tV, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: VV => "_rotationQuaternion" in VV,
            get: VV => VV._rotationQuaternion,
            set: (VV, XV) => {
              VV._rotationQuaternion = XV
            }
          },
          metadata: jV
        }, UV, CV), (0, SV.j)(null, null, pV, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: VV => "_scaling" in VV,
            get: VV => VV._scaling,
            set: (VV, XV) => {
              VV._scaling = XV
            }
          },
          metadata: jV
        }, lV, EV), (0, SV.j)(null, null, fV, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "_billboardMode" in VV,
            get: VV => VV._billboardMode,
            set: (VV, XV) => {
              VV._billboardMode = XV
            }
          },
          metadata: jV
        }, OV, FV), (0, SV.j)(null, null, IV, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: VV => "scalingDeterminant" in VV,
            get: VV => VV.scalingDeterminant,
            set: (VV, XV) => {
              VV.scalingDeterminant = XV
            }
          },
          metadata: jV
        }, KV, rV), (0, SV.j)(null, null, kV, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: VV => "_infiniteDistance" in VV,
            get: VV => VV._infiniteDistance,
            set: (VV, XV) => {
              VV._infiniteDistance = XV
            }
          },
          metadata: jV
        }, WV, dV), (0, SV.j)(null, null, LV, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: VV => "ignoreNonUniformScaling" in VV,
            get: VV => VV.ignoreNonUniformScaling,
            set: (VV, XV) => {
              VV.ignoreNonUniformScaling = XV
            }
          },
          metadata: jV
        }, aV, iV), (0, SV.j)(null, null, TV, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: VV => "reIntegrateRotationIntoRotationQuaternion" in VV,
            get: VV => VV.reIntegrateRotationIntoRotationQuaternion,
            set: (VV, XV) => {
              VV.reIntegrateRotationIntoRotationQuaternion = XV
            }
          },
          metadata: jV
        }, zV, uV), jV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jV
        })
      })(), VV.BILLBOARDMODE_NONE = 0, VV.BILLBOARDMODE_X = 1, VV.BILLBOARDMODE_Y = 2, VV.BILLBOARDMODE_Z = 4, VV.BILLBOARDMODE_ALL = 7, VV.BILLBOARDMODE_USE_POSITION = 128, VV.BillboardUseParentOrientation = !1, VV._TmpRotation = cV.f.Zero(), VV._TmpScaling = cV.o.Zero(), VV._TmpTranslation = cV.o.Zero(), VV._TmpRHRestore = cV.b.Scaling(1, 1, -1), VV._LookAtVectorCache = new cV.o(0, 0, 0), VV._RotationAxisCache = new cV.f, VV
    })();

    function wV(VV, XV, PV) {
      const tV = jV.b.Parse((() => new TV(VV.name, XV)), VV, XV, PV);
      if (VV.localMatrix ? tV.setPreTransformMatrix(cV.b.FromArray(VV.localMatrix)) : VV.pivotMatrix && tV.setPivotMatrix(cV.b.FromArray(VV.pivotMatrix)), tV.bC(VV.isEnabled), tV._waitingParsedUniqueId = VV.uniqueId, void 0 !== VV.parentId && (tV._waitingParentId = VV.parentId), void 0 !== VV.parentInstanceIndex && (tV._waitingParentInstanceIndex = VV.parentInstanceIndex), VV.kN && (tV._waitingFreezeWorldMatrix = VV.kN), VV.animations) {
        for (let XV = 0; XV < VV.animations.length; XV++) {
          const PV = VV.animations[XV],
            pV = (0, kV.d)("BABYLON.Animation");
          pV && tV.animations.push(pV.Parse(PV))
        }
        bV.e.ParseAnimationRanges(tV, VV, XV)
      }
      return VV.autoAnimate && XV.beginAnimation(tV, VV.autoAnimateFrom, VV.autoAnimateTo, VV.autoAnimateLoop, VV.autoAnimateSpeed || 1), tV
    }
    let nV = !1;

    function eV() {
      nV || (nV = !0, TV.Parse = wV)
    }(tV = TV.prototype).p_ ?? (tV.p_ = (0, LV.j)("TransformNode", "p_")), (pV = TV.prototype).applyImpulse ?? (pV.applyImpulse = (0, LV.j)("TransformNode", "applyImpulse")), (fV = TV.prototype).applyAngularImpulse ?? (fV.applyAngularImpulse = (0, LV.j)("TransformNode", "applyAngularImpulse")), (IV = TV.prototype).applyTorque ?? (IV.applyTorque = (0, LV.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(TV.prototype, "physicsBody") || Object.defineProperty(TV.prototype, "physicsBody", (0, LV.g)("TransformNode", "physicsBody"))
  },
  43725: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      try {
        const tV = VV.next();
        tV.done ? XV(tV) : tV.value ? tV.value.then((() => {
          tV.value = void 0, XV(tV)
        }), PV) : XV(tV)
      } catch (tV) {
        PV(tV)
      }
    }

    function pV() {
      let VV, XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (PV, pV, fV) => {
        const IV = performance.now();
        void 0 === VV || IV - VV > XV ? (VV = IV, setTimeout((() => {
          tV(PV, pV, fV)
        }), 0)) : tV(PV, pV, fV)
      }
    }

    function fV(VV, XV, PV, tV, pV) {
      const fV = () => {
        let IV;
        const SV = VV => {
          VV.done ? PV(VV.value) : void 0 === IV ? IV = !0 : fV()
        };
        do {
          IV = void 0, pV && pV.aborted ? tV(new Error("Aborted")) : XV(VV, SV, tV), void 0 === IV && (IV = !1)
        } while (IV)
      };
      fV()
    }

    function IV(VV, XV) {
      let PV;
      return fV(VV, tV, (VV => PV = VV), (VV => {
        throw VV
      }), XV), PV
    }
    async function SV(VV, XV, PV) {
      return await new Promise(((tV, pV) => {
        fV(VV, XV, tV, pV, PV)
      }))
    }

    function gV(VV, XV) {
      return function() {
        return IV(VV(...arguments), XV)
      }
    }
    PV.d(XV, {
      e: () => pV,
      f: () => gV,
      h: () => SV,
      l: () => IV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);