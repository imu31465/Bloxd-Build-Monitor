export const id = 287;
export const ids = [287];
export const modules = {
  42159: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => gJ,
      f: () => jJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(42058),
      WJ = cJ(38612),
      PJ = cJ(38579),
      xJ = cJ(42162),
      FJ = cJ(40256),
      iJ = cJ(38627),
      hJ = cJ(41835),
      SJ = cJ(39584),
      RJ = cJ(39259),
      CJ = cJ(41917),
      tJ = cJ(41968);
    let gJ = (() => {
      var JJ;
      let ZJ, cJ, iJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ = xJ.c,
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        lJ = [],
        NJ = [],
        yJ = [],
        DJ = [],
        BJ = [],
        rJ = [],
        mJ = [],
        fJ = [],
        XJ = [],
        UJ = [],
        TJ = [],
        oJ = [],
        JZ = [],
        ZZ = [],
        cZ = [],
        eZ = [],
        sZ = [];
      return JJ = class extends VJ {
        get position() {
          return this._position
        }
        set position(JJ) {
          this._position = JJ
        }
        set upVector(JJ) {
          this._upVector = JJ
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let ZJ, cJ;
          if (this.mode === JJ.PERSPECTIVE_CAMERA) this.fovMode === JJ.FOVMODE_VERTICAL_FIXED ? (cJ = 2 * this.minZ * Math.tan(this.fov / 2), ZJ = this.TC().getAspectRatio(this) * cJ) : (ZJ = 2 * this.minZ * Math.tan(this.fov / 2), cJ = ZJ / this.TC().getAspectRatio(this));
          else {
            const JJ = this.TC().getRenderWidth() / 2,
              eJ = this.TC().getRenderHeight() / 2;
            ZJ = (this.orthoRight ?? JJ) - (this.orthoLeft ?? -JJ), cJ = (this.orthoTop ?? eJ) - (this.orthoBottom ?? -eJ)
          }
          return ZJ * cJ
        }
        set orthoLeft(JJ) {
          this._orthoLeft = JJ;
          for (const ZJ of this._rigCameras) ZJ.orthoLeft = JJ
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(JJ) {
          this._orthoRight = JJ;
          for (const ZJ of this._rigCameras) ZJ.orthoRight = JJ
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(JJ) {
          this._orthoBottom = JJ;
          for (const ZJ of this._rigCameras) ZJ.orthoBottom = JJ
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(JJ) {
          this._orthoTop = JJ;
          for (const ZJ of this._rigCameras) ZJ.orthoTop = JJ
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(ZJ / (2 * JJ))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(JJ) {
          this._baseInertia = JJ
        }
        set mode(JJ) {
          this._mode = JJ;
          for (const ZJ of this._rigCameras) ZJ.mode = JJ
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(ZJ, cJ, sJ) {
          let xJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, CJ.d)(), super(ZJ, sJ, !1), this.inputs = (0, eJ.i)(this, GJ), this._position = (0, eJ.i)(this, kJ, PJ.o.Zero()), this._upVector = ((0, eJ.i)(this, dJ), (0, eJ.i)(this, MJ, PJ.o.Up())), this.oblique = ((0, eJ.i)(this, YJ), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, eJ.i)(this, uJ, .8), this.projectionPlaneTilt = ((0, eJ.i)(this, OJ), (0, eJ.i)(this, KJ, 0)), this.minZ = ((0, eJ.i)(this, lJ), (0, eJ.i)(this, NJ, 1)), this.maxZ = ((0, eJ.i)(this, yJ), (0, eJ.i)(this, DJ, 1e4)), this._baseInertia = ((0, eJ.i)(this, BJ), .9), this._mode = JJ.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new SJ.b(0, 0, 1, 1), this.layerMask = (0, eJ.i)(this, rJ, 268435455), this.fovMode = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, JJ.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, JJ.RIG_MODE_NONE)), this.interaxialDistance = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, void 0)), this.isStereoscopicSideBySide = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, void 0)), this.ignoreCameraMaxZ = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, !1)), this.customRenderTargets = ((0, eJ.i)(this, sZ), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new WJ.e, this.onProjectionMatrixChangedObservable = new WJ.e, this.onAfterCheckInputsObservable = new WJ.e, this.onRestoreStateObservable = new WJ.e, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new PJ.e, this._postProcesses = new Array, this._activeMeshes = new nJ.e(256), this._globalPosition = PJ.o.Zero(), this._computedViewMatrix = PJ.e.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = PJ.e.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = PJ.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.rM().defaultCameraLayerMask, this.rM().addCamera(this), xJ && !this.rM().activeCamera && (this.rM().activeCamera = this), this.position = cJ, this.renderPassId = this.rM().TC().createRenderPassId(`Camera ${ZJ}`)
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
          return "Cp"
        }
        toString(JJ) {
          let ZJ = "Name: " + this.name;
          if (ZJ += ", type: " + this.getClassName(), this.animations)
            for (let cJ = 0; cJ < this.animations.length; cJ++) ZJ += ", animation[0]: " + this.animations[cJ].toString(JJ);
          return ZJ
        }
        applyVerticalCorrection() {
          const JJ = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -JJ.x : JJ.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(JJ) {
          return -1 !== this._activeMeshes.indexOf(JJ)
        }
        isReady() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (JJ)
            for (const ZJ of this._postProcesses)
              if (ZJ && !ZJ.isReady()) return !1;
          return super.isReady(JJ)
        }
        _initCache() {
          super._initCache(), this._cache.position = new PJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new PJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(JJ) {
          JJ || super._updateCache(), this._cache.position.yV(this.position), this._cache.upVector.yV(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const ZJ = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let cJ = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === ZJ;
          if (!cJ) return !1;
          const eJ = this.TC();
          return this.mode === JJ.PERSPECTIVE_CAMERA ? cJ = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === eJ.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (cJ = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === eJ.getRenderWidth() && this._cache.renderHeight === eJ.getRenderHeight(), this.oblique && (cJ = cJ && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), cJ
        }
        attachControl(JJ, ZJ) {}
        detachControl(JJ) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== JJ.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let JJ = 0; JJ < this._postProcesses.length; JJ++)
            if (null !== this._postProcesses[JJ]) return this._postProcesses[JJ];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const JJ = this._getFirstPostProcess();
          JJ && JJ.markTextureDirty();
          for (let ZJ = 0, cJ = this._rigCameras.length; ZJ < cJ; ZJ++) {
            const JJ = this._rigCameras[ZJ],
              cJ = JJ._rigPostProcess;
            if (cJ) {
              "pass" === cJ.getEffectName() && (JJ.isIntermediate = 0 === this._postProcesses.length), JJ._postProcesses = this._postProcesses.slice(0).concat(cJ), cJ.markTextureDirty()
            } else JJ._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !JJ.isReusable() && this._postProcesses.indexOf(JJ) > -1 ? (FJ.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == ZJ || ZJ < 0 ? this._postProcesses.push(JJ) : null === this._postProcesses[ZJ] ? this._postProcesses[ZJ] = JJ : this._postProcesses.splice(ZJ, 0, JJ), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.jcJ(), this._postProcesses.indexOf(JJ))
        }
        detachPostProcess(JJ) {
          const ZJ = this._postProcesses.indexOf(JJ); - 1 !== ZJ && (this._postProcesses[ZJ] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.jcJ(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return PJ.e.Identity()
        }
        getViewMatrix(JJ) {
          return !JJ && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.rM().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(JJ) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== JJ && (this._projectionMatrix = JJ)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(ZJ) {
          if (this._doNotComputeProjectionMatrix || !ZJ && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const cJ = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = cJ, this._refreshFrustumPlanes = !0;
          const eJ = this.TC(),
            sJ = this.rM(),
            nJ = eJ.YeJ;
          if (this.mode === JJ.PERSPECTIVE_CAMERA) {
            let ZJ;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = eJ.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), ZJ = sJ.useRightHandedSystem ? PJ.e.PerspectiveFovRHToRef : PJ.e.PerspectiveFovLHToRef, ZJ(this.fov, eJ.getAspectRatio(this), nJ ? cJ : this.minZ, nJ ? this.minZ : cJ, this._projectionMatrix, this.fovMode === JJ.FOVMODE_VERTICAL_FIXED, eJ.isNDCHalfZRange, this.projectionPlaneTilt, nJ)
          } else {
            const JJ = eJ.getRenderWidth() / 2,
              ZJ = eJ.getRenderHeight() / 2;
            sJ.useRightHandedSystem ? this.oblique ? PJ.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -JJ, this.orthoRight ?? JJ, this.orthoBottom ?? -ZJ, this.orthoTop ?? ZJ, nJ ? cJ : this.minZ, nJ ? this.minZ : cJ, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, eJ.isNDCHalfZRange) : PJ.e.OrthoOffCenterRHToRef(this.orthoLeft ?? -JJ, this.orthoRight ?? JJ, this.orthoBottom ?? -ZJ, this.orthoTop ?? ZJ, nJ ? cJ : this.minZ, nJ ? this.minZ : cJ, this._projectionMatrix, eJ.isNDCHalfZRange) : this.oblique ? PJ.e.ObliqueOffCenterLHToRef(this.orthoLeft ?? -JJ, this.orthoRight ?? JJ, this.orthoBottom ?? -ZJ, this.orthoTop ?? ZJ, nJ ? cJ : this.minZ, nJ ? this.minZ : cJ, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, eJ.isNDCHalfZRange) : PJ.e.OrthoOffCenterLHToRef(this.orthoLeft ?? -JJ, this.orthoRight ?? JJ, this.orthoBottom ?? -ZJ, this.orthoTop ?? ZJ, nJ ? cJ : this.minZ, nJ ? this.minZ : cJ, this._projectionMatrix, eJ.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = eJ.getRenderWidth(), this._cache.renderHeight = eJ.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(JJ) {
          return (this.radius || (this.target ? PJ.o.Distance(this.position, this.target) : this.position.length())) + JJ
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? RJ.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = RJ.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), ZJ && this.rigCameras.length > 0) {
            let ZJ = !1;
            for (const cJ of this.rigCameras) cJ._updateFrustumPlanes(), ZJ = ZJ || JJ.isInFrustum(cJ._frustumPlanes);
            return ZJ
          }
          return JJ.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(JJ) {
          return this._updateFrustumPlanes(), JJ.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, hJ.h)("Ray")
        }
        getForwardRayToRef(JJ) {
          throw (0, hJ.h)("Ray")
        }
        dispose(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.rM().stopAnimation(this), this.rM().removeCamera(this); this._rigCameras.length > 0;) {
            const JJ = this._rigCameras.pop();
            JJ && JJ.dispose()
          }
          if (this._parentContainer) {
            const JJ = this._parentContainer.cameras.indexOf(this);
            JJ > -1 && this._parentContainer.cameras.splice(JJ, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== JJ.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let JJ = this._postProcesses.length;
            for (; --JJ >= 0;) {
              const ZJ = this._postProcesses[JJ];
              ZJ && ZJ.dispose(this)
            }
          }
          let eJ = this.customRenderTargets.length;
          for (; --eJ >= 0;) this.customRenderTargets[eJ].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.rM().TC().releaseRenderPassId(this.renderPassId), super.dispose(ZJ, cJ)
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
        setCameraRigMode(ZJ, cJ) {
          if (this.cameraRigMode !== ZJ) {
            for (; this._rigCameras.length > 0;) {
              const JJ = this._rigCameras.pop();
              JJ && JJ.dispose()
            }
            if (this.cameraRigMode = ZJ, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = cJ.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== JJ.RIG_MODE_NONE) {
              const JJ = this.createRigCamera(this.name + "_L", 0);
              JJ && (JJ._isLeftCamera = !0);
              const ZJ = this.createRigCamera(this.name + "_R", 1);
              ZJ && (ZJ._isRightCamera = !0), JJ && ZJ && (this._rigCameras.push(JJ), this._rigCameras.push(ZJ))
            }
            this._setRigMode(cJ), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(JJ) {}
        _getVRProjectionMatrix() {
          return PJ.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.TC().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(JJ, ZJ) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[JJ] = ZJ, "interaxialDistance" === JJ && (this._cameraRigParams.stereoHalfAngle = ZJ / .0637 * (Math.PI / 180))
        }
        createRigCamera(JJ, ZJ) {
          return null
        }
        _updateRigCameras() {
          for (let JJ = 0; JJ < this._rigCameras.length; JJ++) this._rigCameras[JJ].minZ = this.minZ, this._rigCameras[JJ].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[JJ].fov = this.fov, this._rigCameras[JJ].upVector.yV(this.upVector);
          this.cameraRigMode === JJ.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const JJ = tJ.e.Serialize(this);
          return JJ.uniqueId = this.uniqueId, JJ.type = this.getClassName(), this.parent && this.parent._serializeAsParent(JJ), this.inputs && this.inputs.serialize(JJ), tJ.e.AppendSerializedAnimations(this, JJ), JJ.Mg = this.serializeAnimationRanges(), JJ.isEnabled = this.isEnabled(), JJ
        }
        clone(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const eJ = tJ.e.Clone(JJ.GetConstructorFromName(this.getClassName(), ZJ, this.rM(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return eJ.name = ZJ, eJ.parent = cJ, this.onClonedObservable.notifyObservers(eJ), eJ
        }
        B5(JJ) {
          const ZJ = PJ.o.Zero();
          return this.getDirectionToRef(JJ, ZJ), ZJ
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(JJ, ZJ) {
          PJ.o.TransformNormalToRef(JJ, this.getWorldMatrix(), ZJ)
        }
        static GetConstructorFromName(ZJ, cJ, eJ) {
          let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            nJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const WJ = xJ.c.Construct(ZJ, cJ, eJ, {
            interaxial_distance: sJ,
            isStereoscopicSideBySide: nJ
          });
          return WJ || (() => JJ._CreateDefaultParsedCamera(cJ, eJ))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let JJ = this.rM().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (JJ *= -1), JJ
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(VJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, sJ.F)("position")], cJ = [(0, sJ.F)("upVector")], iJ = [(0, sJ.I)()], gJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], qJ = [(0, sJ.I)()], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], AJ = [(0, sJ.I)()], bJ = [(0, sJ.I)()], EJ = [(0, sJ.I)()], HJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, iJ, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: JJ => "orthoLeft" in JJ,
            get: JJ => JJ.orthoLeft
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(JJ, null, gJ, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: JJ => "orthoRight" in JJ,
            get: JJ => JJ.orthoRight
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(JJ, null, pJ, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: JJ => "orthoBottom" in JJ,
            get: JJ => JJ.orthoBottom
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(JJ, null, qJ, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: JJ => "orthoTop" in JJ,
            get: JJ => JJ.orthoTop
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(JJ, null, AJ, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: JJ => "inertia" in JJ,
            get: JJ => JJ.inertia
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(JJ, null, bJ, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "mode" in JJ,
            get: JJ => JJ.mode
          },
          metadata: nJ
        }, null, GJ), (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_position" in JJ,
            get: JJ => JJ._position,
            set: (JJ, ZJ) => {
              JJ._position = ZJ
            }
          },
          metadata: nJ
        }, kJ, dJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_upVector" in JJ,
            get: JJ => JJ._upVector,
            set: (JJ, ZJ) => {
              JJ._upVector = ZJ
            }
          },
          metadata: nJ
        }, MJ, YJ), (0, eJ.h)(null, null, jJ, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: JJ => "fov" in JJ,
            get: JJ => JJ.fov,
            set: (JJ, ZJ) => {
              JJ.fov = ZJ
            }
          },
          metadata: nJ
        }, uJ, OJ), (0, eJ.h)(null, null, IJ, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: JJ => "projectionPlaneTilt" in JJ,
            get: JJ => JJ.projectionPlaneTilt,
            set: (JJ, ZJ) => {
              JJ.projectionPlaneTilt = ZJ
            }
          },
          metadata: nJ
        }, KJ, lJ), (0, eJ.h)(null, null, wJ, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "minZ" in JJ,
            get: JJ => JJ.minZ,
            set: (JJ, ZJ) => {
              JJ.minZ = ZJ
            }
          },
          metadata: nJ
        }, NJ, yJ), (0, eJ.h)(null, null, LJ, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "maxZ" in JJ,
            get: JJ => JJ.maxZ,
            set: (JJ, ZJ) => {
              JJ.maxZ = ZJ
            }
          },
          metadata: nJ
        }, DJ, BJ), (0, eJ.h)(null, null, EJ, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: JJ => "layerMask" in JJ,
            get: JJ => JJ.layerMask,
            set: (JJ, ZJ) => {
              JJ.layerMask = ZJ
            }
          },
          metadata: nJ
        }, rJ, mJ), (0, eJ.h)(null, null, HJ, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "fovMode" in JJ,
            get: JJ => JJ.fovMode,
            set: (JJ, ZJ) => {
              JJ.fovMode = ZJ
            }
          },
          metadata: nJ
        }, fJ, XJ), (0, eJ.h)(null, null, aJ, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "cameraRigMode" in JJ,
            get: JJ => JJ.cameraRigMode,
            set: (JJ, ZJ) => {
              JJ.cameraRigMode = ZJ
            }
          },
          metadata: nJ
        }, UJ, TJ), (0, eJ.h)(null, null, vJ, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "interaxialDistance" in JJ,
            get: JJ => JJ.interaxialDistance,
            set: (JJ, ZJ) => {
              JJ.interaxialDistance = ZJ
            }
          },
          metadata: nJ
        }, oJ, JZ), (0, eJ.h)(null, null, zJ, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: JJ => "isStereoscopicSideBySide" in JJ,
            get: JJ => JJ.isStereoscopicSideBySide,
            set: (JJ, ZJ) => {
              JJ.isStereoscopicSideBySide = ZJ
            }
          },
          metadata: nJ
        }, ZZ, cZ), (0, eJ.h)(null, null, QJ, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ignoreCameraMaxZ" in JJ,
            get: JJ => JJ.ignoreCameraMaxZ,
            set: (JJ, ZJ) => {
              JJ.ignoreCameraMaxZ = ZJ
            }
          },
          metadata: nJ
        }, eZ, sZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ._CreateDefaultParsedCamera = (JJ, ZJ) => {
        throw (0, hJ.h)("UniversalCamera")
      }, JJ.PERSPECTIVE_CAMERA = 0, JJ.ORTHOGRAPHIC_CAMERA = 1, JJ.FOVMODE_VERTICAL_FIXED = 0, JJ.FOVMODE_HORIZONTAL_FIXED = 1, JJ.RIG_MODE_NONE = 0, JJ.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, JJ.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, JJ.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, JJ.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, JJ.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, JJ.RIG_MODE_VR = 20, JJ.RIG_MODE_CUSTOM = 22, JJ.ForceAttachControlToAlwaysPreventDefault = !1, JJ
    })();

    function pJ(JJ, ZJ) {
      const cJ = JJ.type,
        eJ = gJ.GetConstructorFromName(cJ, JJ.name, ZJ, JJ.interaxial_distance, JJ.isStereoscopicSideBySide),
        sJ = tJ.e.Parse(eJ, JJ, ZJ);
      if (void 0 !== JJ.parentId && (sJ._waitingParentId = JJ.parentId), void 0 !== JJ.parentInstanceIndex && (sJ._waitingParentInstanceIndex = JJ.parentInstanceIndex), sJ.inputs && (sJ.inputs.parse(JJ), sJ._setupInputs()), JJ.upVector && (sJ.upVector = PJ.o.FromArray(JJ.upVector)), sJ.setPosition && (sJ.position.VJJ(0, 0, 0), sJ.setPosition(PJ.o.FromArray(JJ.position))), JJ.target && sJ.setTarget && sJ.setTarget(PJ.o.FromArray(JJ.target)), JJ.cameraRigMode) {
        const ZJ = JJ.interaxial_distance ? {
          interaxialDistance: JJ.interaxial_distance
        } : {};
        sJ.setCameraRigMode(JJ.cameraRigMode, ZJ)
      }
      if (JJ.animations) {
        for (let ZJ = 0; ZJ < JJ.animations.length; ZJ++) {
          const cJ = JJ.animations[ZJ],
            eJ = (0, iJ.b)("BABYLON.Animation");
          eJ && sJ.animations.push(eJ.Parse(cJ))
        }
        xJ.c.ParseAnimationRanges(sJ, JJ, ZJ)
      }
      return JJ.autoAnimate && ZJ.beginAnimation(sJ, JJ.autoAnimateFrom, JJ.autoAnimateTo, JJ.autoAnimateLoop, JJ.autoAnimateSpeed || 1), void 0 !== JJ.isEnabled && sJ.Xw(JJ.isEnabled), sJ
    }
    let qJ = !1;

    function jJ() {
      qJ || (qJ = !0, gJ.Parse = pJ)
    }
  },
  42179: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ) {
        this._cameraPosition = ZJ, this._behavior = cJ, this.activeInput = !1, this.speed = 1, this.EX = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new eJ.o, this.rotationAccumulatedPixels = new eJ.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = eJ.o.Zero(), this.rotationDeltaCurrentFrame = eJ.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new eJ.o, this.referenceFrameRate = 60, this._rotationVelocity = new eJ.o, this._prevFrameTimeMs = 0, this._scene = JJ
      }
      computeCurrentFrameDeltas() {
        const JJ = this._scene.TC().getDeltaTime(),
          ZJ = this._getEffectiveDeltaMs(JJ);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.eJJ(0), this.rotationDeltaCurrentFrame.eJJ(0), this.zoomDeltaCurrentFrame = 0, void(JJ > 0 && (this._prevFrameTimeMs = JJ));
        this.panDeltaCurrentFrame.eJJ(0), this.rotationDeltaCurrentFrame.eJJ(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.VJJ(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * ZJ, this.panDeltaCurrentFrame), this._rotationVelocity.VJJ(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.VJJ(this._rotationVelocity.x * this.speed * this.rotationXSpeed * ZJ, this._rotationVelocity.y * this.speed * this.rotationYSpeed * ZJ, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.EX * this._zoomSpeedMultiplier) * ZJ, JJ > 0 && (this._prevFrameTimeMs = JJ), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.eJJ(0), this.rotationAccumulatedPixels.eJJ(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.eJJ(0), this.rotationAccumulatedPixels.eJJ(0)
      }
      resetPanVelocity() {
        this._panVelocity.eJJ(0), this.panAccumulatedPixels.eJJ(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(JJ) {
        const ZJ = this._scene.TC().getDeltaTime(),
          cJ = this._getEffectiveDeltaMs(ZJ),
          eJ = 1e3 / this.referenceFrameRate;
        return Math.pow(JJ, cJ / eJ)
      }
      getFrameIndependentInputScale(JJ) {
        const ZJ = 1 - JJ;
        if (ZJ <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(JJ)) / ZJ
      }
      _getEffectiveDeltaMs(JJ) {
        return JJ > 0 ? JJ : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(JJ, ZJ, cJ) {
        let eJ = JJ;
        const sJ = this._scene.TC().getDeltaTime(),
          nJ = this._getEffectiveDeltaMs(sJ);
        if (0 === nJ) return eJ;
        const WJ = this.getFrameIndependentDecay(cJ);
        if (eJ *= WJ, 0 !== ZJ || this.activeInput) {
          const JJ = 1 - cJ;
          eJ += ZJ / nJ * (JJ > 0 ? (1 - WJ) / JJ : 1)
        } else Math.abs(eJ) < 1e-6 && (eJ = 0);
        return eJ
      }
    }
  },
  42188: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ) {
        this.inputMap = [], this.handlers = JJ, this._createDefaultEntries = ZJ, this.resetInputMap()
      }
      resolveInteraction(JJ, ZJ) {
        for (const cJ of this.inputMap)
          if (cJ.source === JJ && this._entryMatches(cJ, ZJ)) return cJ;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(JJ, ZJ, cJ) {
        const eJ = this.inputMap;
        for (let sJ = 0; sJ < eJ.length; sJ++) {
          const nJ = eJ[sJ];
          if (nJ.source === JJ && nJ.interaction === ZJ && this._entryConditionsMatch(nJ, cJ)) return nJ
        }
      }
      getEntries(JJ, ZJ, cJ) {
        const eJ = [],
          sJ = this.inputMap;
        for (let nJ = 0; nJ < sJ.length; nJ++) {
          const WJ = sJ[nJ];
          WJ.source === JJ && WJ.interaction === ZJ && this._entryConditionsMatch(WJ, cJ) && eJ.push(WJ)
        }
        return eJ
      }
      addEntry(JJ) {
        const ZJ = this._entrySpecificity(JJ);
        let cJ = this.inputMap.length;
        for (let eJ = 0; eJ < this.inputMap.length; eJ++)
          if (this._entrySpecificity(this.inputMap[eJ]) < ZJ) {
            cJ = eJ;
            break
          } this.inputMap.splice(cJ, 0, JJ)
      }
      setInteraction(JJ, ZJ, cJ) {
        const eJ = this.resolveInteraction(JJ, ZJ);
        return eJ && this._entryCoversAllConditionsOf(eJ, ZJ) ? (eJ.interaction = cJ, !0) : (this.addEntry({
          source: JJ,
          ...ZJ ?? {},
          interaction: cJ
        }), !0)
      }
      _entryCoversAllConditionsOf(JJ, ZJ) {
        if (!ZJ) return !0;
        const cJ = JJ;
        for (const eJ of Object.keys(ZJ)) {
          const JJ = ZJ[eJ];
          if (void 0 !== JJ)
            if ("modifiers" === eJ) {
              const ZJ = cJ.modifiers ?? {};
              for (const cJ of Object.keys(JJ))
                if (void 0 !== JJ[cJ] && void 0 === ZJ[cJ]) return !1
            } else if (void 0 === cJ[eJ]) return !1
        }
        return !0
      }
      setInteractions(JJ, ZJ, cJ) {
        let eJ = 0;
        const sJ = this.inputMap;
        for (let nJ = 0; nJ < sJ.length; nJ++) {
          const WJ = sJ[nJ];
          WJ.source === JJ && this._entryMatches(WJ, ZJ) && (WJ.interaction = cJ, eJ++)
        }
        return eJ
      }
      _entryMatches(JJ, ZJ) {
        switch (JJ.source) {
          case "pointer":
            return (void 0 === JJ.button || JJ.button === ZJ?.button) && this._matchModifiers(JJ.modifiers, ZJ?.modifiers);
          case "wheel":
            return this._matchModifiers(JJ.modifiers, ZJ?.modifiers);
          case "touch":
            return void 0 === JJ.touchCount || JJ.touchCount === ZJ?.touchCount;
          case "keyboard":
            return (void 0 === JJ.key || (Array.isArray(JJ.key) ? -1 !== JJ.key.indexOf(ZJ?.key ?? -1) : JJ.key === ZJ?.key)) && this._matchModifiers(JJ.modifiers, ZJ?.modifiers)
        }
      }
      _entryConditionsMatch(JJ, ZJ) {
        if (!ZJ) return !0;
        switch (JJ.source) {
          case "pointer":
            return (!("button" in ZJ) || JJ.button === ZJ.button) && (!("modifiers" in ZJ) || this._entryModifiersMatch(JJ.modifiers, ZJ.modifiers));
          case "wheel":
            return !("modifiers" in ZJ) || this._entryModifiersMatch(JJ.modifiers, ZJ.modifiers);
          case "touch":
            return !("touchCount" in ZJ) || JJ.touchCount === ZJ.touchCount;
          case "keyboard":
            if ("key" in ZJ) {
              if (void 0 === JJ.key) return void 0 === ZJ.key;
              if (void 0 === ZJ.key || (Array.isArray(JJ.key) ? -1 === JJ.key.indexOf(ZJ.key) : JJ.key !== ZJ.key)) return !1
            }
            return !("modifiers" in ZJ) || this._entryModifiersMatch(JJ.modifiers, ZJ.modifiers)
        }
      }
      _entrySpecificity(JJ) {
        let ZJ = 0;
        return "button" in JJ && void 0 !== JJ.button && ZJ++, "key" in JJ && void 0 !== JJ.key && ZJ++, "touchCount" in JJ && void 0 !== JJ.touchCount && ZJ++, "modifiers" in JJ && JJ.modifiers && ZJ++, ZJ
      }
      _matchModifiers(JJ, ZJ) {
        return !JJ || (void 0 === JJ.ctrl || JJ.ctrl === (ZJ?.ctrl ?? !1)) && ((void 0 === JJ.shift || JJ.shift === (ZJ?.shift ?? !1)) && (void 0 === JJ.alt || JJ.alt === (ZJ?.alt ?? !1)))
      }
      _entryModifiersMatch(JJ, ZJ) {
        if (!ZJ) return !JJ;
        return void 0 !== ZJ.ctrl || void 0 !== ZJ.shift || void 0 !== ZJ.alt ? (void 0 === ZJ.ctrl || JJ?.ctrl === ZJ.ctrl) && ((void 0 === ZJ.shift || JJ?.shift === ZJ.shift) && (void 0 === ZJ.alt || JJ?.alt === ZJ.alt)) : !JJ || void 0 === JJ.ctrl && void 0 === JJ.shift && void 0 === JJ.alt
      }
    }
  },
  42157: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => pJ,
      d: () => tJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(42159),
      WJ = cJ(38579),
      PJ = cJ(38584),
      xJ = cJ(42170),
      FJ = cJ(42162),
      iJ = cJ(42179),
      hJ = cJ(42188);
    class SJ extends iJ.c {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ), this.input = new hJ.c({
          translate: (JJ, ZJ, cJ) => {
            this.panAccumulatedPixels.x += JJ, this.panAccumulatedPixels.y += ZJ, this.panAccumulatedPixels.z += cJ
          },
          rotate: (JJ, ZJ) => {
            this.rotationAccumulatedPixels.x += JJ, this.rotationAccumulatedPixels.y += ZJ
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
    const RJ = WJ.e.Zero(),
      CJ = WJ.f.Identity();
    let tJ = (() => {
        var JJ;
        let ZJ, cJ, FJ, iJ, hJ = nJ.b,
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [],
          jJ = [],
          IJ = [],
          wJ = [],
          LJ = [];
        return JJ = class extends hJ {
          get inertia() {
            return this._targetInertia
          }
          set inertia(JJ) {
            this._targetInertia = JJ, this.movement && (this.movement.panInertia = JJ, this.movement.rotationInertia = JJ)
          }
          constructor(JJ, ZJ, cJ) {
            super(JJ, ZJ, cJ, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new WJ.o(0, 0, 0), this.cameraRotation = new WJ.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, eJ.i)(this, tJ, !1), this.rotation = ((0, eJ.i)(this, gJ), (0, eJ.i)(this, pJ, void 0)), this.rotationQuaternion = (0, eJ.i)(this, qJ), this.speed = (0, eJ.i)(this, jJ, 2), this.noRotationConstraint = ((0, eJ.i)(this, IJ), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = PJ.b, this._rotationEpsilon = PJ.b, this.lockedTarget = (0, eJ.i)(this, wJ, null), this._currentTarget = ((0, eJ.i)(this, LJ), WJ.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = WJ.e.Zero(), this._cameraTransformMatrix = WJ.e.Zero(), this._cameraRotationMatrix = WJ.e.Zero(), this._transformedReferencePoint = WJ.o.Zero(), this._deferredPositionUpdate = new WJ.o, this._deferredRotationQuaternionUpdate = new WJ.f, this._deferredRotationUpdate = new WJ.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = WJ.o.Forward(this.rM().useRightHandedSystem), this.rotation = new WJ.o(0, this.rM().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new SJ(this.rM(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(JJ) {
            this.getWorldMatrix();
            const ZJ = WJ.k.Jt[0],
              cJ = WJ.k.Jt[1];
            return cJ.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(cJ, ZJ), ZJ.scaleInPlace(JJ), this.globalPosition.add(ZJ)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const JJ = this.lockedTarget;
              JJ.computeWorldMatrix().getTranslationToRef(JJ.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.VJJ(0, 0, 0), this.cameraRotation.VJJ(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new WJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new WJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new WJ.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(JJ) {
            JJ || super._updateCache();
            const ZJ = this._getLockedTargetPosition();
            ZJ ? this._cache.lockedTarget ? this._cache.lockedTarget.yV(ZJ) : this._cache.lockedTarget = ZJ.clone() : this._cache.lockedTarget = null, this._cache.rotation.yV(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.yV(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const JJ = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(JJ) : !JJ) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const JJ = this.TC();
            return this.speed * Math.sqrt(JJ.getDeltaTime() / (100 * JJ.getFps()))
          }
          setTarget(JJ) {
            this.upVector.normalize(), this._initialFocalDistance = JJ.subtract(this.position).length(), this.position.z === JJ.z && (this.position.z += PJ.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.rM().useRightHandedSystem ? WJ.e.LookAtRHToRef(this.position, JJ, WJ.o.UpReadOnly, RJ) : WJ.e.LookAtLHToRef(this.position, JJ, WJ.o.UpReadOnly, RJ), RJ.invert();
            const ZJ = this.rotationQuaternion || CJ;
            WJ.f.FromRotationMatrixToRef(RJ, ZJ), ZJ.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(JJ) {
            this.setTarget(JJ)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(WJ.k.Matrix[0]), WJ.o.TransformNormalToRef(this.cameraDirection, WJ.k.Matrix[0], WJ.k.Jt[0]), this._deferredPositionUpdate.addInPlace(WJ.k.Jt[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.yV(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.yV(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const JJ = this.movement,
              ZJ = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            JJ.panAccumulatedPixels.addInPlace(this.cameraDirection), JJ.rotationAccumulatedPixels.x += this.cameraRotation.x, JJ.rotationAccumulatedPixels.y += this.cameraRotation.y, JJ.computeCurrentFrameDeltas(), this.cameraDirection.yV(JJ.panDeltaCurrentFrame), this.cameraRotation.set(JJ.rotationDeltaCurrentFrame.x, JJ.rotationDeltaCurrentFrame.y);
            const cJ = this.speed * this._panningEpsilon;
            !ZJ && Math.abs(this.cameraDirection.x) < cJ && Math.abs(this.cameraDirection.y) < cJ && Math.abs(this.cameraDirection.z) < cJ && (this.cameraDirection.eJJ(0), JJ.resetPanVelocity());
            const eJ = this.invertRotation ? -this.inverseRotationSpeed : 1,
              sJ = this._decideIfNeedsToMove(),
              nJ = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.yV(this.rotation), this._deferredPositionUpdate.yV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.yV(this.rotationQuaternion), sJ && this._updatePosition(), nJ) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * eJ, this._deferredRotationUpdate.y += this.cameraRotation.y * eJ, !this.noRotationConstraint) {
                const JJ = 1.570796;
                this._deferredRotationUpdate.x > JJ && (this._deferredRotationUpdate.x = JJ), this._deferredRotationUpdate.x < -JJ && (this._deferredRotationUpdate.x = -JJ)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.yV(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (WJ.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.yV(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.eJJ(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : WJ.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return WJ.o.TransformNormalToRef(WJ.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), WJ.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? xJ.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (WJ.f.FromEulerVectorToRef(this.rotation, CJ), xJ.c.Y.rotateByQuaternionToRef(CJ, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(JJ, ZJ, cJ) {
            if (this.rM().useRightHandedSystem ? WJ.e.LookAtRHToRef(JJ, ZJ, cJ, this._viewMatrix) : WJ.e.LookAtLHToRef(JJ, ZJ, cJ, this._viewMatrix), this.parent) {
              const JJ = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(JJ, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(ZJ, cJ) {
            if (this.cameraRigMode !== nJ.b.RIG_MODE_NONE) {
              const cJ = new JJ(ZJ, this.position.clone(), this.rM());
              return cJ.isRigCamera = !0, cJ.rigParent = this, this.cameraRigMode === nJ.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new WJ.f), cJ._cameraRigParams = {}, cJ.rotationQuaternion = new WJ.f), cJ.mode = this.mode, cJ.orthoLeft = this.orthoLeft, cJ.orthoRight = this.orthoRight, cJ.orthoTop = this.orthoTop, cJ.orthoBottom = this.orthoBottom, cJ
            }
            return null
          }
          _updateRigCameras() {
            const JJ = this._rigCameras[0],
              ZJ = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case nJ.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case nJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case nJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case nJ.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case nJ.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const cJ = this.cameraRigMode === nJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  eJ = this.cameraRigMode === nJ.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * cJ, JJ), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * eJ, ZJ);
                break
              }
              case nJ.b.RIG_MODE_VR:
                JJ.rotationQuaternion && ZJ.rotationQuaternion && this.rotationQuaternion ? (JJ.rotationQuaternion.yV(this.rotationQuaternion), ZJ.rotationQuaternion.yV(this.rotationQuaternion)) : (JJ.rotation.yV(this.rotation), ZJ.rotation.yV(this.rotation)), JJ.position.yV(this.position), ZJ.position.yV(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(ZJ, cJ) {
            this.getTarget().subtractToRef(this.position, JJ._TargetFocalPoint), JJ._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const eJ = JJ._TargetFocalPoint.addInPlace(this.position);
            WJ.e.TranslationToRef(-eJ.x, -eJ.y, -eJ.z, JJ._TargetTransformMatrix), JJ._TargetTransformMatrix.multiplyToRef(WJ.e.RotationAxis(cJ.upVector, ZJ), JJ._RigCamTransformMatrix), WJ.e.TranslationToRef(eJ.x, eJ.y, eJ.z, JJ._TargetTransformMatrix), JJ._RigCamTransformMatrix.multiplyToRef(JJ._TargetTransformMatrix, JJ._RigCamTransformMatrix), WJ.o.TransformCoordinatesToRef(this.position, JJ._RigCamTransformMatrix, cJ.position), cJ.setTarget(eJ)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(hJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.F)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.u)("lockedTargetId")], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: JJ => "updateUpVectorFromRotation" in JJ,
              get: JJ => JJ.updateUpVectorFromRotation,
              set: (JJ, ZJ) => {
                JJ.updateUpVectorFromRotation = ZJ
              }
            },
            metadata: nJ
          }, tJ, gJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: JJ => "rotation" in JJ,
              get: JJ => JJ.rotation,
              set: (JJ, ZJ) => {
                JJ.rotation = ZJ
              }
            },
            metadata: nJ
          }, pJ, qJ), (0, eJ.h)(null, null, FJ, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: JJ => "speed" in JJ,
              get: JJ => JJ.speed,
              set: (JJ, ZJ) => {
                JJ.speed = ZJ
              }
            },
            metadata: nJ
          }, jJ, IJ), (0, eJ.h)(null, null, iJ, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: JJ => "lockedTarget" in JJ,
              get: JJ => JJ.lockedTarget,
              set: (JJ, ZJ) => {
                JJ.lockedTarget = ZJ
              }
            },
            metadata: nJ
          }, wJ, LJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ._RigCamTransformMatrix = new WJ.e, JJ._TargetTransformMatrix = new WJ.e, JJ._TargetFocalPoint = new WJ.o, JJ
      })(),
      gJ = !1;

    function pJ() {
      gJ || (gJ = !0, FJ.c.AddNodeConstructor("TargetCamera", ((JJ, ZJ) => () => new tJ(JJ, WJ.o.Zero(), ZJ))))
    }
  },
  41913: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(41858);
    let sJ = !1;

    function nJ() {
      sJ || (sJ = !0, eJ.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, eJ.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, eJ.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, eJ.c.prototype.getAspectRatio = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = JJ.viewport;
        return this.getRenderWidth(ZJ) * cJ.width / (this.getRenderHeight(ZJ) * cJ.height)
      }, eJ.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, eJ.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  41984: (JJ, ZJ, cJ) => {
    var eJ = cJ(41858),
      sJ = cJ(41988);
    let nJ = !1;
    nJ || (nJ = !0, (0, sJ.v)(), eJ.c.prototype._loadFileAsync = async function(JJ, ZJ, cJ) {
      return await new Promise(((eJ, sJ) => {
        this._loadFile(JJ, (JJ => {
          eJ(JJ)
        }), void 0, ZJ, cJ, ((JJ, ZJ) => {
          sJ(ZJ)
        }))
      }))
    })
  },
  41979: (JJ, ZJ, cJ) => {
    (0, cJ(41917).d)()
  },
  41917: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(41858);
    let sJ = !1;

    function nJ() {
      sJ || (sJ = !0, eJ.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, eJ.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, eJ.c.prototype.createRenderPassId = function(JJ) {
        const ZJ = ++eJ.c._RenderPassIdCounter;
        return this._renderPassNames[ZJ] = JJ ?? "NONAME", ZJ
      }, eJ.c.prototype.releaseRenderPassId = function(JJ) {
        this._renderPassNames[JJ] = void 0;
        for (let ZJ = 0; ZJ < this.scenes.length; ++ZJ) {
          const cJ = this.scenes[ZJ];
          for (let ZJ = 0; ZJ < cJ.meshes.length; ++ZJ) {
            const eJ = cJ.meshes[ZJ];
            if (eJ._releaseRenderPassId(JJ), eJ.TE)
              for (let ZJ = 0; ZJ < eJ.TE.length; ++ZJ) {
                eJ.TE[ZJ]._removeDrawWrapper(JJ)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(JJ)
      })
    }
  },
  42022: (JJ, ZJ, cJ) => {
    var eJ = cJ(42030),
      sJ = cJ(41858);
    let nJ = !1;
    nJ || (nJ = !0, sJ.c.GetCompatibleTextureLoader = eJ.b)
  },
  41923: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(41804);
    let sJ = !1;

    function nJ() {
      sJ || (sJ = !0, eJ.ThinEngine.prototype.setAlphaMode = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[cJ] === JJ) {
          if (!ZJ) {
            const ZJ = 0 === JJ;
            this.depthCullingState.depthMask !== ZJ && (this.depthCullingState.depthMask = ZJ)
          }
          return
        }
        const eJ = 0 === JJ;
        this._alphaState.setAlphaBlend(!eJ, cJ), this._alphaState.setAlphaMode(JJ, cJ), ZJ || (this.depthCullingState.depthMask = eJ), this._alphaMode[cJ] = JJ
      })
    }
  },
  41931: (JJ, ZJ, cJ) => {
    var eJ = cJ(41796),
      sJ = cJ(40256),
      nJ = cJ(41804),
      WJ = cJ(41934),
      PJ = cJ(41901);
    class xJ extends WJ.c {
      setDepthStencilTexture(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(JJ, ZJ), !JJ) return;
        const cJ = this._engine,
          eJ = this._context,
          sJ = JJ._hardwareTexture;
        if (sJ && JJ._autoMSAAManagement && this._MSAAFramebuffer) {
          const ZJ = cJ._currentFramebuffer;
          cJ._bindUnboundFramebuffer(this._MSAAFramebuffer), eJ.framebufferRenderbuffer(eJ.FRAMEBUFFER, (0, PJ.c)(JJ.format) ? eJ.DEPTH_STENCIL_ATTACHMENT : eJ.DEPTH_ATTACHMENT, eJ.RENDERBUFFER, sJ.getMSAARenderBuffer()), cJ._bindUnboundFramebuffer(ZJ)
        }
      }
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        super(JJ, ZJ, cJ, eJ), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = sJ
      }
      _cloneRenderTargetWrapper() {
        let JJ;
        return this._colorTextureArray && this._depthStencilTextureArray ? (JJ = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), JJ.texture.isReady = !0) : JJ = super._cloneRenderTargetWrapper(), JJ
      }
      _swapRenderTargetWrapper(JJ) {
        super._swapRenderTargetWrapper(JJ), JJ._framebuffer = this._framebuffer, JJ._depthStencilBuffer = this._depthStencilBuffer, JJ._MSAAFramebuffer = this._MSAAFramebuffer, JJ._colorTextureArray = this._colorTextureArray, JJ._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const JJ = this._engine,
            ZJ = JJ._currentFramebuffer,
            cJ = this._context;
          JJ._bindUnboundFramebuffer(this._framebuffer), cJ.framebufferRenderbuffer(cJ.FRAMEBUFFER, cJ.DEPTH_STENCIL_ATTACHMENT, cJ.RENDERBUFFER, null), cJ.framebufferRenderbuffer(cJ.FRAMEBUFFER, cJ.DEPTH_ATTACHMENT, cJ.RENDERBUFFER, null), cJ.framebufferRenderbuffer(cJ.FRAMEBUFFER, cJ.STENCIL_ATTACHMENT, cJ.RENDERBUFFER, null), JJ._bindUnboundFramebuffer(ZJ), cJ.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      shareDepth(JJ) {
        super.shareDepth(JJ);
        const ZJ = this._context,
          cJ = this._depthStencilBuffer,
          eJ = JJ._MSAAFramebuffer || JJ._framebuffer,
          sJ = this._engine;
        JJ._depthStencilBuffer && JJ._depthStencilBuffer !== cJ && ZJ.deleteRenderbuffer(JJ._depthStencilBuffer), JJ._depthStencilBuffer = cJ;
        const nJ = JJ._generateStencilBuffer ? ZJ.DEPTH_STENCIL_ATTACHMENT : ZJ.DEPTH_ATTACHMENT;
        sJ._bindUnboundFramebuffer(eJ), ZJ.framebufferRenderbuffer(ZJ.FRAMEBUFFER, nJ, ZJ.RENDERBUFFER, cJ), sJ._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sJ = JJ._hardwareTexture;
        if (!sJ) return;
        const nJ = this._framebuffer,
          WJ = this._engine,
          PJ = WJ._currentFramebuffer;
        let xJ;
        if (WJ._bindUnboundFramebuffer(nJ), WJ.Vt > 1) {
          const nJ = this._context;
          xJ = nJ["COLOR_ATTACHMENT" + ZJ], JJ.is2DArray || JJ.is3D ? (cJ = cJ ?? this.layerIndices?.[ZJ] ?? 0, nJ.framebufferTextureLayer(nJ.FRAMEBUFFER, xJ, sJ.underlyingResource, eJ, cJ)) : JJ.isCube ? (cJ = cJ ?? this.faceIndices?.[ZJ] ?? 0, nJ.framebufferTexture2D(nJ.FRAMEBUFFER, xJ, nJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ, sJ.underlyingResource, eJ)) : nJ.framebufferTexture2D(nJ.FRAMEBUFFER, xJ, nJ.TEXTURE_2D, sJ.underlyingResource, eJ)
        } else {
          const JJ = this._context;
          xJ = JJ["COLOR_ATTACHMENT" + ZJ + "_WEBGL"];
          const nJ = void 0 !== cJ ? JJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ : JJ.TEXTURE_2D;
          JJ.framebufferTexture2D(JJ.FRAMEBUFFER, xJ, nJ, sJ.underlyingResource, eJ)
        }
        if (JJ._autoMSAAManagement && this._MSAAFramebuffer) {
          const JJ = this._context;
          WJ._bindUnboundFramebuffer(this._MSAAFramebuffer), JJ.framebufferRenderbuffer(JJ.FRAMEBUFFER, xJ, JJ.RENDERBUFFER, sJ.getMSAARenderBuffer())
        }
        WJ._bindUnboundFramebuffer(PJ)
      }
      setTexture(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(JJ, ZJ, cJ), this._bindTextureRenderTarget(JJ, ZJ)
      }
      setLayerAndFaceIndices(JJ, ZJ) {
        if (super.setLayerAndFaceIndices(JJ, ZJ), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const cJ = this._attachments?.length ?? this.textures.length;
        for (let eJ = 0; eJ < cJ; eJ++) {
          const JJ = this.textures[eJ];
          JJ && (JJ.is2DArray || JJ.is3D ? this._bindTextureRenderTarget(JJ, eJ, this.layerIndices[eJ]) : JJ.isCube ? this._bindTextureRenderTarget(JJ, eJ, this.faceIndices[eJ]) : this._bindTextureRenderTarget(JJ, eJ))
        }
      }
      setLayerAndFaceIndex() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(JJ, ZJ, cJ), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const eJ = this.textures[JJ];
        eJ.is2DArray || eJ.is3D ? this._bindTextureRenderTarget(this.textures[JJ], JJ, this.layerIndices[JJ]) : eJ.isCube && this._bindTextureRenderTarget(this.textures[JJ], JJ, this.faceIndices[JJ])
      }
      resolveMSAATextures() {
        const JJ = this._engine,
          ZJ = JJ._currentFramebuffer;
        JJ._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), JJ._bindUnboundFramebuffer(ZJ)
      }
      dispose() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const ZJ = this._context;
        JJ || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (ZJ.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (ZJ.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (ZJ.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(JJ)
      }
    }
    let FJ = !1;
    FJ || (FJ = !0, nJ.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(JJ, ZJ, cJ) {
      const eJ = new xJ(JJ, ZJ, cJ, this, this._gl);
      return this._renderTargetWrapperCache.push(eJ), eJ
    }, nJ.ThinEngine.prototype.createRenderTargetTexture = function(JJ, ZJ) {
      const cJ = this._createHardwareRenderTargetWrapper(!1, !1, JJ);
      let eJ, sJ, nJ = !0,
        WJ = !1,
        PJ = !1,
        xJ = 1;
      void 0 !== ZJ && "object" === typeof ZJ && (nJ = ZJ.generateDepthBuffer ?? !0, WJ = !!ZJ.generateStencilBuffer, PJ = !!ZJ.noColorAttachment, eJ = ZJ.colorAttachment, xJ = ZJ.samples ?? 1, sJ = ZJ.label);
      const FJ = eJ || (PJ ? null : this._createInternalTexture(JJ, ZJ, !0, 5)),
        iJ = JJ.width || JJ,
        hJ = JJ.height || JJ,
        SJ = this._currentFramebuffer,
        RJ = this._gl,
        CJ = RJ.createFramebuffer();
      if (this._bindUnboundFramebuffer(CJ), cJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(WJ, nJ, iJ, hJ), !FJ || FJ.is2DArray || FJ.is3D || RJ.framebufferTexture2D(RJ.FRAMEBUFFER, RJ.COLOR_ATTACHMENT0, RJ.TEXTURE_2D, FJ._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(SJ), cJ.label = sJ ?? "RenderTargetWrapper", cJ._framebuffer = CJ, cJ._generateDepthBuffer = nJ, cJ._generateStencilBuffer = WJ, cJ.setTextures(FJ), eJ) {
        if (cJ._samples = eJ.samples, eJ.samples > 1) {
          const JJ = eJ._hardwareTexture.getMSAARenderBuffer(0);
          cJ._MSAAFramebuffer = RJ.createFramebuffer(), this._bindUnboundFramebuffer(cJ._MSAAFramebuffer), RJ.framebufferRenderbuffer(RJ.FRAMEBUFFER, RJ.COLOR_ATTACHMENT0, RJ.RENDERBUFFER, JJ), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(cJ, xJ);
      return cJ
    }, nJ.ThinEngine.prototype._createDepthStencilTexture = function(JJ, ZJ, cJ) {
      const nJ = this._gl,
        WJ = JJ.layers || 0,
        xJ = JJ.depth || 0;
      let FJ = nJ.TEXTURE_2D;
      0 !== WJ ? FJ = nJ.TEXTURE_2D_ARRAY : 0 !== xJ && (FJ = nJ.TEXTURE_3D);
      const iJ = new eJ.d(this, 12);
      if (iJ.label = ZJ.label, !this._caps.depthTextureExtension) return sJ.b.Error("Depth texture is not supported by your browser or hardware."), iJ;
      const hJ = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...ZJ
      };
      if (this._bindTextureDirectly(FJ, iJ, !0), this._setupDepthStencilTexture(iJ, JJ, 0 !== hJ.comparisonFunction && hJ.bilinearFiltering, hJ.comparisonFunction, hJ.samples), void 0 !== hJ.depthTextureFormat) {
        if (15 !== hJ.depthTextureFormat && 16 !== hJ.depthTextureFormat && 17 !== hJ.depthTextureFormat && 13 !== hJ.depthTextureFormat && 14 !== hJ.depthTextureFormat && 18 !== hJ.depthTextureFormat) return sJ.b.Error(`Depth texture ${hJ.depthTextureFormat} format is not supported.`), iJ;
        iJ.format = hJ.depthTextureFormat
      } else iJ.format = hJ.generateStencil ? 13 : 16;
      const SJ = (0, PJ.c)(iJ.format),
        RJ = this._getWebGLTextureTypeFromDepthTextureFormat(iJ.format),
        CJ = SJ ? nJ.DEPTH_STENCIL : nJ.DEPTH_COMPONENT,
        tJ = this._getInternalFormatFromDepthTextureFormat(iJ.format, !0, SJ);
      return iJ.is2DArray ? nJ.texImage3D(FJ, 0, tJ, iJ.width, iJ.height, WJ, 0, CJ, RJ, null) : iJ.is3D ? nJ.texImage3D(FJ, 0, tJ, iJ.width, iJ.height, xJ, 0, CJ, RJ, null) : nJ.texImage2D(FJ, 0, tJ, iJ.width, iJ.height, 0, CJ, RJ, null), this._bindTextureDirectly(FJ, null), this._internalTexturesCache.push(iJ), cJ._depthStencilBuffer && (nJ.deleteRenderbuffer(cJ._depthStencilBuffer), cJ._depthStencilBuffer = null), this._bindUnboundFramebuffer(cJ._MSAAFramebuffer ?? cJ._framebuffer), cJ._generateStencilBuffer = SJ, cJ._depthStencilTextureWithStencil = SJ, cJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(cJ._generateStencilBuffer, cJ._generateDepthBuffer, cJ.width, cJ.height, cJ.samples, iJ.format), this._bindUnboundFramebuffer(null), iJ
    }, nJ.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(JJ, ZJ) {
      if (this.Vt < 2 || !JJ) return 1;
      if (JJ.samples === ZJ) return ZJ;
      const cJ = this._gl;
      ZJ = Math.min(ZJ, this.getCaps().maxMSAASamples), JJ._depthStencilBuffer && (cJ.deleteRenderbuffer(JJ._depthStencilBuffer), JJ._depthStencilBuffer = null), JJ._MSAAFramebuffer && (cJ.deleteFramebuffer(JJ._MSAAFramebuffer), JJ._MSAAFramebuffer = null);
      const eJ = JJ.texture?._hardwareTexture;
      if (eJ?.releaseMSAARenderBuffers(), JJ.texture && ZJ > 1 && "function" === typeof cJ.renderbufferStorageMultisample) {
        const sJ = cJ.createFramebuffer();
        if (!sJ) throw new Error("Unable to create multi sampled framebuffer");
        JJ._MSAAFramebuffer = sJ, this._bindUnboundFramebuffer(JJ._MSAAFramebuffer);
        const nJ = this._createRenderBuffer(JJ.texture.width, JJ.texture.height, ZJ, -1, this._getRGBABufferInternalSizedFormat(JJ.texture.type, JJ.texture.format, JJ.texture._useSRGBBuffer), cJ.COLOR_ATTACHMENT0, !1);
        if (!nJ) throw new Error("Unable to create multi sampled framebuffer");
        eJ?.addMSAARenderBuffer(nJ)
      }
      this._bindUnboundFramebuffer(JJ._MSAAFramebuffer ?? JJ._framebuffer), JJ.texture && (JJ.texture.samples = ZJ), JJ._samples = ZJ;
      const sJ = JJ._depthStencilTexture ? JJ._depthStencilTexture.format : void 0;
      return JJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(JJ._generateStencilBuffer, JJ._generateDepthBuffer, JJ.width, JJ.height, ZJ, sJ), this._bindUnboundFramebuffer(null), ZJ
    }, nJ.ThinEngine.prototype._setupDepthStencilTexture = function(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const nJ = ZJ.width ?? ZJ,
        WJ = ZJ.height ?? ZJ,
        PJ = ZJ.layers || 0,
        xJ = ZJ.depth || 0;
      JJ.baseWidth = nJ, JJ.baseHeight = WJ, JJ.width = nJ, JJ.height = WJ, JJ.is2DArray = PJ > 0, JJ.depth = PJ || xJ, JJ.isReady = !0, JJ.samples = sJ, JJ.generateMipMaps = !1, JJ.samplingMode = cJ ? 2 : 1, JJ.type = 0, JJ._comparisonFunction = eJ;
      const FJ = this._gl,
        iJ = this._getTextureTarget(JJ),
        hJ = this._getSamplingParameters(JJ.samplingMode, !1);
      FJ.texParameteri(iJ, FJ.TEXTURE_MAG_FILTER, hJ.mag), FJ.texParameteri(iJ, FJ.TEXTURE_MIN_FILTER, hJ.min), FJ.texParameteri(iJ, FJ.TEXTURE_WRAP_S, FJ.CLAMP_TO_EDGE), FJ.texParameteri(iJ, FJ.TEXTURE_WRAP_T, FJ.CLAMP_TO_EDGE), this.Vt > 1 && (0 === eJ ? (FJ.texParameteri(iJ, FJ.TEXTURE_COMPARE_FUNC, 515), FJ.texParameteri(iJ, FJ.TEXTURE_COMPARE_MODE, FJ.NONE)) : (FJ.texParameteri(iJ, FJ.TEXTURE_COMPARE_FUNC, eJ), FJ.texParameteri(iJ, FJ.TEXTURE_COMPARE_MODE, FJ.COMPARE_REF_TO_TEXTURE)))
    })
  },
  41786: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.e
    });
    var eJ = cJ(41788);
    (0, cJ(41923).c)();
    var sJ = cJ(41804);
    let nJ = !1;
    ! function() {
      if (nJ) return;
      nJ = !0;
      const JJ = new WeakMap,
        ZJ = new WeakMap,
        cJ = new WeakMap,
        eJ = new WeakMap;
      sJ.ThinEngine.prototype.getAlphaToCoverage = function() {
        return JJ.get(this) ?? !1
      }, sJ.ThinEngine.prototype.setAlphaToCoverage = function(cJ) {
        (JJ.get(this) !== cJ || this._gl && ZJ.get(this) !== this._gl) && (JJ.set(this, cJ), this._gl && (cJ ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), ZJ.set(this, this._gl)))
      }, Object.defineProperty(sJ.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (eJ.get(this) !== this._gl && (cJ.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), eJ.set(this, this._gl)), cJ.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var WJ = cJ(41796),
      PJ = cJ(40256),
      xJ = cJ(41890);
    let FJ = !1;
    ! function() {
      function JJ(JJ, ZJ, cJ, eJ) {
        let sJ, nJ = 1;
        1 === eJ ? sJ = new Float32Array(ZJ * cJ * 4) : 2 === eJ ? (sJ = new Uint16Array(ZJ * cJ * 4), nJ = 15360) : sJ = 7 === eJ ? new Uint32Array(ZJ * cJ * 4) : new Uint8Array(ZJ * cJ * 4);
        for (let WJ = 0; WJ < ZJ; WJ++)
          for (let eJ = 0; eJ < cJ; eJ++) {
            const cJ = 3 * (eJ * ZJ + WJ),
              PJ = 4 * (eJ * ZJ + WJ);
            sJ[PJ + 0] = JJ[cJ + 0], sJ[PJ + 1] = JJ[cJ + 1], sJ[PJ + 2] = JJ[cJ + 2], sJ[PJ + 3] = nJ
          }
        return sJ
      }

      function ZJ(JJ) {
        return function(ZJ, cJ, eJ, sJ, nJ, PJ, xJ, FJ) {
          let iJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            hJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const SJ = JJ ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            RJ = JJ ? 10 : 11,
            CJ = new WJ.d(this, RJ);
          CJ.baseWidth = cJ, CJ.baseHeight = eJ, CJ.baseDepth = sJ, CJ.width = cJ, CJ.height = eJ, CJ.depth = sJ, CJ.format = nJ, CJ.type = hJ, CJ.generateMipMaps = PJ, CJ.samplingMode = FJ, JJ ? CJ.is3D = !0 : CJ.is2DArray = !0, this._doNotHandleContextLost || (CJ._bufferView = ZJ), JJ ? this.updateRawTexture3D(CJ, ZJ, nJ, xJ, iJ, hJ) : this.updateRawTexture2DArray(CJ, ZJ, nJ, xJ, iJ, hJ), this._bindTextureDirectly(SJ, CJ, !0);
          const tJ = this._getSamplingParameters(FJ, PJ);
          return this._gl.texParameteri(SJ, this._gl.TEXTURE_MAG_FILTER, tJ.mag), this._gl.texParameteri(SJ, this._gl.TEXTURE_MIN_FILTER, tJ.min), PJ && this._gl.generateMipmap(SJ), this._bindTextureDirectly(SJ, null), this._internalTexturesCache.push(CJ), CJ
        }
      }

      function cJ(JJ) {
        return function(ZJ, cJ, eJ, sJ) {
          let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const PJ = JJ ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            xJ = this._getWebGLTextureType(WJ),
            FJ = this._getInternalFormat(eJ),
            iJ = this._getRGBABufferInternalSizedFormat(WJ, eJ);
          this._bindTextureDirectly(PJ, ZJ, !0), this._unpackFlipY(void 0 === sJ || !!sJ), this._doNotHandleContextLost || (ZJ._bufferView = cJ, ZJ.format = eJ, ZJ.invertY = sJ, ZJ._compression = nJ), ZJ.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), nJ && cJ ? this._gl.compressedTexImage3D(PJ, 0, this.getCaps().s3tc[nJ], ZJ.width, ZJ.height, ZJ.depth, 0, cJ) : this._gl.texImage3D(PJ, 0, iJ, ZJ.width, ZJ.height, ZJ.depth, 0, FJ, xJ, cJ), ZJ.generateMipMaps && this._gl.generateMipmap(PJ), this._bindTextureDirectly(PJ, null), ZJ.isReady = !0
        }
      }
      FJ || (FJ = !0, sJ.ThinEngine.prototype.updateRawTexture = function(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!JJ) return;
        const PJ = this._getRGBABufferInternalSizedFormat(nJ, cJ, WJ),
          xJ = this._getInternalFormat(cJ),
          FJ = this._getWebGLTextureType(nJ);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, JJ, !0), this._unpackFlipY(void 0 === eJ || !!eJ), this._doNotHandleContextLost || (JJ._bufferView = ZJ, JJ.format = cJ, JJ.type = nJ, JJ.invertY = eJ, JJ._compression = sJ), JJ.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), sJ && ZJ ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[sJ], JJ.width, JJ.height, 0, ZJ) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, PJ, JJ.width, JJ.height, 0, xJ, FJ, ZJ), JJ.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), JJ.isReady = !0
      }, sJ.ThinEngine.prototype.createRawTexture = function(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
        let xJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          iJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const hJ = new WJ.d(this, 3);
        hJ.baseWidth = ZJ, hJ.baseHeight = cJ, hJ.width = ZJ, hJ.height = cJ, hJ.format = eJ, hJ.generateMipMaps = sJ, hJ.samplingMode = PJ, hJ.invertY = nJ, hJ._compression = xJ, hJ.type = FJ, hJ._useSRGBBuffer = this._getUseSRGBBuffer(iJ, !sJ), this._doNotHandleContextLost || (hJ._bufferView = JJ), this.updateRawTexture(hJ, JJ, eJ, nJ, xJ, FJ, hJ._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, hJ, !0);
        const SJ = this._getSamplingParameters(PJ, sJ);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, SJ.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, SJ.min), sJ && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(hJ), hJ
      }, sJ.ThinEngine.prototype.createRawCubeTexture = function(JJ, ZJ, cJ, eJ, sJ, nJ, FJ) {
        let iJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const hJ = this._gl,
          SJ = new WJ.d(this, 8);
        SJ.isCube = !0, SJ.format = cJ, SJ.type = eJ, this._doNotHandleContextLost || (SJ._bufferViewArray = JJ);
        const RJ = this._getWebGLTextureType(eJ);
        let CJ = this._getInternalFormat(cJ);
        CJ === hJ.RGB && (CJ = hJ.RGBA), RJ !== hJ.FLOAT || this._caps.textureFloatLinearFiltering ? RJ !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? RJ !== hJ.FLOAT || this._caps.textureFloatRender ? RJ !== hJ.HALF_FLOAT || this._caps.colorBufferFloat || (sJ = !1, PJ.b.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (sJ = !1, PJ.b.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (sJ = !1, FJ = 1, PJ.b.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (sJ = !1, FJ = 1, PJ.b.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const tJ = ZJ,
          gJ = tJ;
        SJ.width = tJ, SJ.height = gJ, SJ.invertY = nJ, SJ._compression = iJ;
        if (!this.needPOTTextures || (0, xJ.i)(SJ.width) && (0, xJ.i)(SJ.height) || (sJ = !1), JJ) this.updateRawCubeTexture(SJ, JJ, cJ, eJ, nJ, iJ);
        else {
          const JJ = this._getRGBABufferInternalSizedFormat(eJ),
            ZJ = 0;
          this._bindTextureDirectly(hJ.TEXTURE_CUBE_MAP, SJ, !0);
          for (let cJ = 0; cJ < 6; cJ++) iJ ? hJ.compressedTexImage2D(hJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ, ZJ, this.getCaps().s3tc[iJ], SJ.width, SJ.height, 0, void 0) : hJ.texImage2D(hJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ, ZJ, JJ, SJ.width, SJ.height, 0, CJ, RJ, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, SJ, !0), JJ && sJ && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const pJ = this._getSamplingParameters(FJ, sJ);
        return hJ.texParameteri(hJ.TEXTURE_CUBE_MAP, hJ.TEXTURE_MAG_FILTER, pJ.mag), hJ.texParameteri(hJ.TEXTURE_CUBE_MAP, hJ.TEXTURE_MIN_FILTER, pJ.min), hJ.texParameteri(hJ.TEXTURE_CUBE_MAP, hJ.TEXTURE_WRAP_S, hJ.CLAMP_TO_EDGE), hJ.texParameteri(hJ.TEXTURE_CUBE_MAP, hJ.TEXTURE_WRAP_T, hJ.CLAMP_TO_EDGE), this._bindTextureDirectly(hJ.TEXTURE_CUBE_MAP, null), SJ.generateMipMaps = sJ, SJ.samplingMode = FJ, SJ.isReady = !0, SJ
      }, sJ.ThinEngine.prototype.updateRawCubeTexture = function(ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        ZJ._bufferViewArray = cJ, ZJ.format = eJ, ZJ.type = sJ, ZJ.invertY = nJ, ZJ._compression = WJ;
        const FJ = this._gl,
          iJ = this._getWebGLTextureType(sJ);
        let hJ = this._getInternalFormat(eJ);
        const SJ = this._getRGBABufferInternalSizedFormat(sJ);
        let RJ = !1;
        hJ === FJ.RGB && (hJ = FJ.RGBA, RJ = !0), this._bindTextureDirectly(FJ.TEXTURE_CUBE_MAP, ZJ, !0), this._unpackFlipY(void 0 === nJ || !!nJ), ZJ.width % 4 !== 0 && FJ.pixelStorei(FJ.UNPACK_ALIGNMENT, 1);
        for (let xJ = 0; xJ < 6; xJ++) {
          let eJ = cJ[xJ];
          WJ ? FJ.compressedTexImage2D(FJ.TEXTURE_CUBE_MAP_POSITIVE_X + xJ, PJ, this.getCaps().s3tc[WJ], ZJ.width, ZJ.height, 0, eJ) : (RJ && (eJ = JJ(eJ, ZJ.width, ZJ.height, sJ)), FJ.texImage2D(FJ.TEXTURE_CUBE_MAP_POSITIVE_X + xJ, PJ, SJ, ZJ.width, ZJ.height, 0, hJ, iJ, eJ))
        }(!this.needPOTTextures || (0, xJ.i)(ZJ.width) && (0, xJ.i)(ZJ.height)) && ZJ.generateMipMaps && 0 === PJ && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), ZJ.isReady = !0
      }, sJ.ThinEngine.prototype.createRawCubeTextureFromUrl = function(ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        let FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          iJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          hJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          SJ = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const RJ = this._gl,
          CJ = this.createRawCubeTexture(null, eJ, sJ, nJ, !WJ, SJ, hJ, null);
        cJ?.addPendingData(CJ), CJ.url = ZJ, CJ.isReady = !1, this._internalTexturesCache.push(CJ);
        const tJ = (JJ, ZJ) => {
            cJ?.removePendingData(CJ), iJ && iJ(JJ ? JJ.status + " " + JJ.statusText : "Failed to parse texture data", ZJ)
          },
          gJ = async ZJ => {
            if (!CJ._hardwareTexture) return;
            const eJ = PJ(ZJ);
            if (!eJ) return;
            const WJ = eJ instanceof Promise ? await eJ : eJ,
              iJ = CJ.width;
            if (xJ) {
              const ZJ = this._getWebGLTextureType(nJ);
              let cJ = this._getInternalFormat(sJ);
              const eJ = this._getRGBABufferInternalSizedFormat(nJ);
              let PJ = !1;
              cJ === RJ.RGB && (cJ = RJ.RGBA, PJ = !0), this._bindTextureDirectly(RJ.TEXTURE_CUBE_MAP, CJ, !0), this._unpackFlipY(!1);
              const FJ = xJ(WJ);
              for (let sJ = 0; sJ < FJ.length; sJ++) {
                const WJ = iJ >> sJ;
                for (let xJ = 0; xJ < 6; xJ++) {
                  let iJ = FJ[sJ][xJ];
                  PJ && (iJ = JJ(iJ, WJ, WJ, nJ)), RJ.texImage2D(xJ, sJ, eJ, WJ, WJ, 0, cJ, ZJ, iJ)
                }
              }
              this._bindTextureDirectly(RJ.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(CJ, WJ, sJ, nJ, SJ);
            CJ.isReady = !0, cJ?.removePendingData(CJ), CJ.onLoadedObservable.notifyObservers(CJ), CJ.onLoadedObservable.clear(), FJ && FJ()
          };
        return this._loadFile(ZJ, (JJ => {
          gJ(JJ).catch((JJ => {
            tJ(void 0, JJ)
          }))
        }), void 0, cJ?.offlineProvider, !0, tJ), CJ
      }, sJ.ThinEngine.prototype.createRawTexture2DArray = ZJ(!1), sJ.ThinEngine.prototype.createRawTexture3D = ZJ(!0), sJ.ThinEngine.prototype.updateRawTexture2DArray = cJ(!1), sJ.ThinEngine.prototype.updateRawTexture3D = cJ(!0))
    }();
    var iJ = cJ(41830);
    let hJ = !1;
    hJ || (hJ = !0, sJ.ThinEngine.prototype._readTexturePixelsSync = function(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        FJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const hJ = this._gl;
      if (!hJ) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const JJ = hJ.createFramebuffer();
        if (!JJ) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = JJ
      }
      hJ.bindFramebuffer(hJ.FRAMEBUFFER, this._dummyFramebuffer), eJ > -1 && (JJ.is2DArray || JJ.is3D) ? hJ.framebufferTextureLayer(hJ.FRAMEBUFFER, hJ.COLOR_ATTACHMENT0, JJ._hardwareTexture?.underlyingResource, sJ, eJ) : eJ > -1 ? hJ.framebufferTexture2D(hJ.FRAMEBUFFER, hJ.COLOR_ATTACHMENT0, hJ.TEXTURE_CUBE_MAP_POSITIVE_X + eJ, JJ._hardwareTexture?.underlyingResource, sJ) : hJ.framebufferTexture2D(hJ.FRAMEBUFFER, hJ.COLOR_ATTACHMENT0, hJ.TEXTURE_2D, JJ._hardwareTexture?.underlyingResource, sJ);
      let SJ = void 0 !== JJ.type ? this._getWebGLTextureType(JJ.type) : hJ.UNSIGNED_BYTE;
      return PJ ? nJ || (nJ = (0, iJ.r)(JJ.type, 4 * ZJ * cJ)) : SJ === hJ.UNSIGNED_BYTE ? (nJ || (nJ = new Uint8Array(4 * ZJ * cJ)), SJ = hJ.UNSIGNED_BYTE) : (nJ || (nJ = new Float32Array(4 * ZJ * cJ)), SJ = hJ.FLOAT), WJ && this.flushFramebuffer(), hJ.readPixels(xJ, FJ, ZJ, cJ, hJ.RGBA, SJ, nJ), hJ.bindFramebuffer(hJ.FRAMEBUFFER, this._currentFramebuffer), nJ
    }, sJ.ThinEngine.prototype._readTexturePixels = function(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        FJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ))
    }), (0, cJ(41926).c)();
    let SJ = !1;
    SJ || (SJ = !0, sJ.ThinEngine.prototype._createDepthStencilCubeTexture = function(JJ, ZJ) {
      const cJ = new WJ.d(this, 12);
      if (cJ.isCube = !0, 1 === this.Vt) return PJ.b.Error("Depth cube texture is not supported by WebGL 1."), cJ;
      const eJ = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...ZJ
        },
        sJ = this._gl;
      this._bindTextureDirectly(sJ.TEXTURE_CUBE_MAP, cJ, !0), this._setupDepthStencilTexture(cJ, JJ, eJ.bilinearFiltering, eJ.comparisonFunction);
      for (let nJ = 0; nJ < 6; nJ++) eJ.generateStencil ? sJ.texImage2D(sJ.TEXTURE_CUBE_MAP_POSITIVE_X + nJ, 0, sJ.DEPTH24_STENCIL8, JJ, JJ, 0, sJ.DEPTH_STENCIL, sJ.UNSIGNED_INT_24_8, null) : sJ.texImage2D(sJ.TEXTURE_CUBE_MAP_POSITIVE_X + nJ, 0, sJ.DEPTH_COMPONENT24, JJ, JJ, 0, sJ.DEPTH_COMPONENT, sJ.UNSIGNED_INT, null);
      return this._bindTextureDirectly(sJ.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(cJ), cJ
    }, sJ.ThinEngine.prototype._setCubeMapTextureParams = function(JJ, ZJ, cJ) {
      const eJ = this._gl;
      eJ.texParameteri(eJ.TEXTURE_CUBE_MAP, eJ.TEXTURE_MAG_FILTER, eJ.LINEAR), eJ.texParameteri(eJ.TEXTURE_CUBE_MAP, eJ.TEXTURE_MIN_FILTER, ZJ ? eJ.LINEAR_MIPMAP_LINEAR : eJ.LINEAR), eJ.texParameteri(eJ.TEXTURE_CUBE_MAP, eJ.TEXTURE_WRAP_S, eJ.CLAMP_TO_EDGE), eJ.texParameteri(eJ.TEXTURE_CUBE_MAP, eJ.TEXTURE_WRAP_T, eJ.CLAMP_TO_EDGE), JJ.samplingMode = ZJ ? 3 : 2, ZJ && this.getCaps().textureMaxLevel && void 0 !== cJ && cJ > 0 && (eJ.texParameteri(eJ.TEXTURE_CUBE_MAP, eJ.TEXTURE_MAX_LEVEL, cJ), JJ._maxLodLevel = cJ), this._bindTextureDirectly(eJ.TEXTURE_CUBE_MAP, null)
    }, sJ.ThinEngine.prototype.createCubeTexture = function(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WJ = arguments.length > 6 ? arguments[6] : void 0,
        FJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        iJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        hJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        SJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        RJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        CJ = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        tJ = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const gJ = this._gl;
      return this.createCubeTextureBase(JJ, ZJ, cJ, !!eJ, sJ, nJ, WJ, FJ, iJ, hJ, SJ, RJ, (JJ => this._bindTextureDirectly(gJ.TEXTURE_CUBE_MAP, JJ, !0)), ((JJ, ZJ) => {
        const cJ = this.needPOTTextures ? (0, xJ.h)(ZJ[0].width, this._caps.maxCubemapTextureSize) : ZJ[0].width,
          nJ = cJ,
          FJ = [gJ.TEXTURE_CUBE_MAP_POSITIVE_X, gJ.TEXTURE_CUBE_MAP_POSITIVE_Y, gJ.TEXTURE_CUBE_MAP_POSITIVE_Z, gJ.TEXTURE_CUBE_MAP_NEGATIVE_X, gJ.TEXTURE_CUBE_MAP_NEGATIVE_Y, gJ.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(gJ.TEXTURE_CUBE_MAP, JJ, !0), this._unpackFlipY(!1);
        const iJ = WJ ? this._getInternalFormat(WJ, JJ._useSRGBBuffer) : JJ._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : gJ.RGBA;
        let hJ = WJ ? this._getInternalFormat(WJ) : gJ.RGBA;
        JJ._useSRGBBuffer && 1 === this.Vt && (hJ = iJ);
        for (let eJ = 0; eJ < FJ.length; eJ++)
          if (ZJ[eJ].width !== cJ || ZJ[eJ].height !== nJ) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void PJ.b.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = cJ, this._workingCanvas.height = nJ, this._workingContext.drawImage(ZJ[eJ], 0, 0, ZJ[eJ].width, ZJ[eJ].height, 0, 0, cJ, nJ), gJ.texImage2D(FJ[eJ], 0, iJ, hJ, gJ.UNSIGNED_BYTE, this._workingCanvas)
          } else gJ.texImage2D(FJ[eJ], 0, iJ, hJ, gJ.UNSIGNED_BYTE, ZJ[eJ]);
        eJ || gJ.generateMipmap(gJ.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(JJ, !eJ), JJ.width = cJ, JJ.height = nJ, JJ.isReady = !0, WJ && (JJ.format = WJ), JJ.onLoadedObservable.notifyObservers(JJ), JJ.onLoadedObservable.clear(), sJ && sJ()
      }), !!CJ, tJ)
    }, sJ.ThinEngine.prototype.generateMipMapsForCubemap = function(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (JJ.generateMipMaps) {
        const cJ = this._gl;
        this._bindTextureDirectly(cJ.TEXTURE_CUBE_MAP, JJ, !0), cJ.generateMipmap(cJ.TEXTURE_CUBE_MAP), ZJ && this._bindTextureDirectly(cJ.TEXTURE_CUBE_MAP, null)
      }
    });
    cJ(41931);
    let RJ = !1;
    RJ || (RJ = !0, sJ.ThinEngine.prototype.setDepthStencilTexture = function(JJ, ZJ, cJ, eJ) {
      void 0 !== JJ && (ZJ && (this._boundUniforms[JJ] = ZJ), cJ && cJ.depthStencilTexture ? this._setTexture(JJ, cJ, !1, !0, eJ) : this._setTexture(JJ, null, void 0, void 0, eJ))
    });
    let CJ = !1;
    CJ || (CJ = !0, sJ.ThinEngine.prototype.createRenderTargetCubeTexture = function(JJ, ZJ) {
      const cJ = this._createHardwareRenderTargetWrapper(!1, !0, JJ),
        eJ = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...ZJ
        };
      eJ.generateStencilBuffer = eJ.generateDepthBuffer && eJ.generateStencilBuffer, (1 !== eJ.type || this._caps.textureFloatLinearFiltering) && (2 !== eJ.type || this._caps.textureHalfFloatLinearFiltering) || (eJ.samplingMode = 1);
      const sJ = this._gl,
        nJ = new WJ.d(this, 5);
      this._bindTextureDirectly(sJ.TEXTURE_CUBE_MAP, nJ, !0);
      const xJ = this._getSamplingParameters(eJ.samplingMode, eJ.generateMipMaps);
      1 !== eJ.type || this._caps.textureFloat || (eJ.type = 0, PJ.b.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), sJ.texParameteri(sJ.TEXTURE_CUBE_MAP, sJ.TEXTURE_MAG_FILTER, xJ.mag), sJ.texParameteri(sJ.TEXTURE_CUBE_MAP, sJ.TEXTURE_MIN_FILTER, xJ.min), sJ.texParameteri(sJ.TEXTURE_CUBE_MAP, sJ.TEXTURE_WRAP_S, sJ.CLAMP_TO_EDGE), sJ.texParameteri(sJ.TEXTURE_CUBE_MAP, sJ.TEXTURE_WRAP_T, sJ.CLAMP_TO_EDGE);
      for (let WJ = 0; WJ < 6; WJ++) sJ.texImage2D(sJ.TEXTURE_CUBE_MAP_POSITIVE_X + WJ, 0, this._getRGBABufferInternalSizedFormat(eJ.type, eJ.format), JJ, JJ, 0, this._getInternalFormat(eJ.format), this._getWebGLTextureType(eJ.type), null);
      const FJ = sJ.createFramebuffer();
      return this._bindUnboundFramebuffer(FJ), cJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(eJ.generateStencilBuffer, eJ.generateDepthBuffer, JJ, JJ), eJ.generateMipMaps && sJ.generateMipmap(sJ.TEXTURE_CUBE_MAP), this._bindTextureDirectly(sJ.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), cJ._framebuffer = FJ, cJ._generateDepthBuffer = eJ.generateDepthBuffer, cJ._generateStencilBuffer = eJ.generateStencilBuffer, nJ.width = JJ, nJ.height = JJ, nJ.isReady = !0, nJ.isCube = !0, nJ.samples = 1, nJ.generateMipMaps = eJ.generateMipMaps, nJ.samplingMode = eJ.samplingMode, nJ.type = eJ.type, nJ.format = eJ.format, this._internalTexturesCache.push(nJ), cJ.setTextures(nJ), cJ
    });
    var tJ = cJ(41937),
      gJ = cJ(41946);
    let pJ = !1;
    pJ || (pJ = !0, sJ.ThinEngine.prototype.createPrefilteredCubeTexture = function(JJ, ZJ, eJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        xJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        FJ = arguments.length > 6 ? arguments[6] : void 0,
        iJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        hJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        SJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(JJ, ZJ, null, !1, (async JJ => {
        if (!JJ) return void(nJ && nJ(null));
        const xJ = JJ.texture;
        if (hJ ? JJ.info.sphericalPolynomial && (xJ._sphericalPolynomial = JJ.info.sphericalPolynomial) : xJ._sphericalPolynomial = xJ._sphericalPolynomial ?? new tJ.f, xJ._source = 9, this.getCaps().textureLOD) return void(nJ && nJ(xJ));
        const FJ = this._gl,
          iJ = JJ.width;
        if (!iJ) return;
        const {
          DDSTools: SJ
        } = await cJ.e(625).then((() => cJ(54359))), RJ = [];
        for (let cJ = 0; cJ < 3; cJ++) {
          const nJ = 1 - cJ / 2,
            hJ = sJ,
            CJ = Math.log2(iJ) * eJ + sJ,
            tJ = hJ + (CJ - hJ) * nJ,
            pJ = Math.round(Math.min(Math.max(tJ, 0), CJ)),
            qJ = new WJ.d(this, 2);
          if (qJ.type = xJ.type, qJ.format = xJ.format, qJ.width = Math.pow(2, Math.max(Math.log2(iJ) - pJ, 0)), qJ.height = qJ.width, qJ.isCube = !0, qJ._cachedWrapU = 0, qJ._cachedWrapV = 0, this._bindTextureDirectly(FJ.TEXTURE_CUBE_MAP, qJ, !0), qJ.samplingMode = 2, FJ.texParameteri(FJ.TEXTURE_CUBE_MAP, FJ.TEXTURE_MAG_FILTER, FJ.LINEAR), FJ.texParameteri(FJ.TEXTURE_CUBE_MAP, FJ.TEXTURE_MIN_FILTER, FJ.LINEAR), FJ.texParameteri(FJ.TEXTURE_CUBE_MAP, FJ.TEXTURE_WRAP_S, FJ.CLAMP_TO_EDGE), FJ.texParameteri(FJ.TEXTURE_CUBE_MAP, FJ.TEXTURE_WRAP_T, FJ.CLAMP_TO_EDGE), JJ.isDDS) {
            const ZJ = JJ.info,
              cJ = JJ.data;
            this._unpackFlipY(ZJ.isCompressed), SJ.UploadDDSLevels(this, qJ, cJ, ZJ, !0, 6, pJ)
          } else PJ.b.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(FJ.TEXTURE_CUBE_MAP, null);
          const jJ = new gJ.c(ZJ);
          jJ._isCube = !0, jJ._texture = qJ, qJ.isReady = !0, RJ.push(jJ)
        }
        xJ._lodTextureHigh = RJ[2], xJ._lodTextureMid = RJ[1], xJ._lodTextureLow = RJ[0], nJ && nJ(xJ)
      }), xJ, FJ, iJ, hJ, eJ, sJ, null, void 0, !1, SJ)
    });
    var qJ = cJ(41877);
    let jJ = !1;
    jJ || (jJ = !0, sJ.ThinEngine.prototype.createUniformBuffer = function(JJ, ZJ) {
      const cJ = this._gl.createBuffer();
      if (!cJ) throw new Error("Unable to create uniform buffer");
      const eJ = new qJ.c(cJ);
      return this.bindUniformBuffer(eJ), JJ instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, JJ, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(JJ), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), eJ.references = 1, eJ
    }, sJ.ThinEngine.prototype.createDynamicUniformBuffer = function(JJ, ZJ) {
      const cJ = this._gl.createBuffer();
      if (!cJ) throw new Error("Unable to create dynamic uniform buffer");
      const eJ = new qJ.c(cJ);
      return this.bindUniformBuffer(eJ), JJ instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, JJ, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(JJ), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), eJ.references = 1, eJ
    }, sJ.ThinEngine.prototype.updateUniformBuffer = function(JJ, ZJ, cJ, eJ) {
      this.bindUniformBuffer(JJ), void 0 === cJ && (cJ = 0), void 0 === eJ ? ZJ instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, cJ, ZJ) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, cJ, new Float32Array(ZJ)) : ZJ instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, ZJ.subarray(cJ, cJ + eJ)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(ZJ).subarray(cJ, cJ + eJ)), this.bindUniformBuffer(null)
    }, sJ.ThinEngine.prototype.bindUniformBuffer = function(JJ) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, JJ ? JJ.underlyingResource : null)
    }, sJ.ThinEngine.prototype.bindUniformBufferBase = function(JJ, ZJ, cJ) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, ZJ, JJ ? JJ.underlyingResource : null)
    }, sJ.ThinEngine.prototype.bindUniformBlock = function(JJ, ZJ, cJ) {
      const eJ = JJ.program,
        sJ = this._gl.getUniformBlockIndex(eJ, ZJ);
      4294967295 !== sJ && this._gl.uniformBlockBinding(eJ, sJ, cJ)
    });
    var IJ = cJ(41819),
      wJ = cJ(41858);
    let LJ = !1;
    LJ || (LJ = !0, wJ.c.prototype.displayLoadingUI = function() {
      if (!(0, IJ.m)()) return;
      const JJ = this.loadingScreen;
      JJ && JJ.displayLoadingUI()
    }, wJ.c.prototype.hideLoadingUI = function() {
      if (!(0, IJ.m)()) return;
      const JJ = this._loadingScreen;
      JJ && JJ.hideLoadingUI()
    }, Object.defineProperty(wJ.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = wJ.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(JJ) {
        this._loadingScreen = JJ
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(wJ.c.prototype, "loadingUIText", {
      set: function(JJ) {
        this.loadingScreen.loadingUIText = JJ
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(wJ.c.prototype, "loadingUIBackgroundColor", {
      set: function(JJ) {
        this.loadingScreen.loadingUIBackgroundColor = JJ
      },
      enumerable: !0,
      configurable: !0
    })), (0, cJ(41913).b)();
    let AJ = !1;
    AJ || (AJ = !0, wJ.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, wJ.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, wJ.c.prototype.setDepthFunction = function(JJ) {
      this._depthCullingState.depthFunc = JJ
    }, wJ.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, wJ.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, wJ.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, wJ.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, wJ.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, wJ.c.prototype.setDepthWrite = function(JJ) {
      this._depthCullingState.depthMask = JJ
    }, wJ.c.prototype.setAlphaConstants = function(JJ, ZJ, cJ, eJ) {
      this._alphaState.setAlphaBlendConstants(JJ, ZJ, cJ, eJ)
    }, wJ.c.prototype.getAlphaMode = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[JJ]
    }, wJ.c.prototype.getAlphaEquation = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[JJ]
    });
    let bJ = !1;
    bJ || (bJ = !0, wJ.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, wJ.c.prototype.setStencilBuffer = function(JJ) {
      this._stencilState.stencilTest = JJ
    }, wJ.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, wJ.c.prototype.setStencilMask = function(JJ) {
      this._stencilState.stencilMask = JJ
    }, wJ.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, wJ.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, wJ.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, wJ.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, wJ.c.prototype.setStencilFunction = function(JJ) {
      this._stencilState.stencilFunc = JJ
    }, wJ.c.prototype.setStencilBackFunction = function(JJ) {
      this._stencilState.stencilBackFunc = JJ
    }, wJ.c.prototype.setStencilFunctionReference = function(JJ) {
      this._stencilState.stencilFuncRef = JJ
    }, wJ.c.prototype.setStencilFunctionMask = function(JJ) {
      this._stencilState.stencilFuncMask = JJ
    }, wJ.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, wJ.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, wJ.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, wJ.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, wJ.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, wJ.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, wJ.c.prototype.setStencilOperationFail = function(JJ) {
      this._stencilState.stencilOpStencilFail = JJ
    }, wJ.c.prototype.setStencilBackOperationFail = function(JJ) {
      this._stencilState.stencilBackOpStencilFail = JJ
    }, wJ.c.prototype.setStencilOperationDepthFail = function(JJ) {
      this._stencilState.stencilOpDepthFail = JJ
    }, wJ.c.prototype.setStencilBackOperationDepthFail = function(JJ) {
      this._stencilState.stencilBackOpDepthFail = JJ
    }, wJ.c.prototype.setStencilOperationPass = function(JJ) {
      this._stencilState.stencilOpStencilDepthPass = JJ
    }, wJ.c.prototype.setStencilBackOperationPass = function(JJ) {
      this._stencilState.stencilBackOpStencilDepthPass = JJ
    }, wJ.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, wJ.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    cJ(41979);
    let EJ = !1;
    EJ || (EJ = !0, wJ.c.prototype.createDepthStencilTexture = function(JJ, ZJ, cJ) {
      if (ZJ.isCube) {
        const cJ = JJ.width || JJ;
        return this._createDepthStencilCubeTexture(cJ, ZJ)
      }
      return this._createDepthStencilTexture(JJ, ZJ, cJ)
    });
    cJ(41984), cJ(42022);
    let HJ = !1;
    HJ || (HJ = !0, sJ.ThinEngine.prototype.enableScissor = function(JJ, ZJ, cJ, eJ) {
      const sJ = this._gl;
      sJ.enable(sJ.SCISSOR_TEST), sJ.scissor(JJ, ZJ, cJ, eJ)
    }, sJ.ThinEngine.prototype.disableScissor = function() {
      const JJ = this._gl;
      JJ.disable(JJ.SCISSOR_TEST)
    })
  },
  41788: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => wJ
    });
    var eJ = cJ(41796),
      sJ = cJ(38604),
      nJ = cJ(41804),
      WJ = cJ(41866);
    class PJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new xJ(JJ)
      }
      sampleFrame() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const ZJ = JJ - this._lastFrameTimeMs;
            this._rollingFrameTime.add(ZJ)
          }
          this._lastFrameTimeMs = JJ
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
        const JJ = this._rollingFrameTime.history(0);
        return 0 === JJ ? 0 : 1e3 / JJ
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
    class xJ {
      constructor(JJ) {
        this._samples = new Array(JJ), this.reset()
      }
      add(JJ) {
        let ZJ;
        if (this.isSaturated()) {
          const JJ = this._samples[this._pos];
          ZJ = JJ - this.average, this.average -= ZJ / (this._sampleCount - 1), this._m2 -= ZJ * (JJ - this.average)
        } else this._sampleCount++;
        ZJ = JJ - this.average, this.average += ZJ / this._sampleCount, this._m2 += ZJ * (JJ - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = JJ, this._pos++, this._pos %= this._samples.length
      }
      history(JJ) {
        if (JJ >= this._sampleCount || JJ >= this._samples.length) return 0;
        const ZJ = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(ZJ - JJ)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(JJ) {
        const ZJ = this._samples.length;
        return (JJ % ZJ + ZJ) % ZJ
      }
    }
    var FJ = cJ(41877),
      iJ = cJ(40256),
      hJ = cJ(41892),
      SJ = cJ(41858),
      RJ = cJ(41819);

    function CJ(JJ) {
      const ZJ = function(JJ) {
        if (!(0, RJ.e)() || !document.body) return null;
        const ZJ = document.createElement("span");
        ZJ.textContent = "Hg", ZJ.style.font = JJ;
        const cJ = document.createElement("div");
        cJ.style.display = "inline-block", cJ.style.width = "1px", cJ.style.height = "0px", cJ.style.verticalAlign = "bottom";
        const eJ = document.createElement("div");
        let sJ, nJ;
        eJ.style.whiteSpace = "nowrap", eJ.appendChild(ZJ), eJ.appendChild(cJ), document.body.appendChild(eJ);
        try {
          nJ = cJ.getBoundingClientRect().top - ZJ.getBoundingClientRect().top, cJ.style.verticalAlign = "baseline", sJ = cJ.getBoundingClientRect().top - ZJ.getBoundingClientRect().top
        } finally {
          document.body.removeChild(eJ)
        }
        const WJ = {
          ascent: sJ,
          height: nJ,
          descent: nJ - sJ
        };
        return tJ(WJ) ? WJ : null
      }(JJ);
      if (ZJ) return ZJ;
      const cJ = function(JJ) {
        let ZJ = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? ZJ = new OffscreenCanvas(64, 64) : (0, RJ.e)() && "function" === typeof document.createElement && (ZJ = document.createElement("canvas"), ZJ.width = 64, ZJ.height = 64);
          const cJ = ZJ?.getContext("2d");
          if (!cJ) return null;
          cJ.font = JJ;
          const eJ = cJ.measureText("Hg"),
            sJ = Number(eJ.actualBoundingBoxAscent ?? eJ.fontBoundingBoxAscent),
            nJ = Number(eJ.actualBoundingBoxDescent ?? eJ.fontBoundingBoxDescent),
            WJ = {
              ascent: sJ,
              height: sJ + nJ,
              descent: nJ
            };
          return tJ(WJ) ? WJ : null
        } catch {
          return null
        } finally {
          const JJ = ZJ;
          "function" === typeof JJ?.dispose && JJ.dispose()
        }
      }(JJ);
      return cJ || function(JJ) {
        const ZJ = Math.max(1, function(JJ) {
            const ZJ = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(JJ || ""));
            return ZJ ? Number(ZJ[1]) : 16
          }(JJ)),
          cJ = .8 * ZJ,
          eJ = .2 * ZJ;
        return {
          ascent: cJ,
          height: cJ + eJ,
          descent: eJ
        }
      }(JJ)
    }

    function tJ(JJ) {
      return Number.isFinite(JJ.ascent) && Number.isFinite(JJ.height) && Number.isFinite(JJ.descent) && JJ.height > 0
    }

    function gJ(JJ) {
      if (JJ.requestPointerLock) {
        const ZJ = JJ.requestPointerLock();
        ZJ instanceof Promise ? ZJ.then((() => {
          JJ.focus()
        })).catch((() => {})) : JJ.focus()
      }
    }
    var pJ = cJ(41908),
      qJ = cJ(41849),
      jJ = cJ(41913),
      IJ = cJ(41917);
    class wJ extends nJ.ThinEngine {
      static get NpmPackage() {
        return SJ.c.NpmPackage
      }
      static get Version() {
        return SJ.c.Version
      }
      static get Instances() {
        return sJ.d.Instances
      }
      static get LastCreatedEngine() {
        return sJ.d.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return sJ.d.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(JJ) {
        return SJ.c.DefaultLoadingScreenFactory(JJ)
      }
      get _supportsHardwareTextureRescaling() {
        return !!wJ._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, jJ.b)(), (0, IJ.d)(), super(JJ, ZJ, cJ, eJ), this._performanceMonitor = new PJ, this._drawCalls = new pJ.c, JJ && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(JJ) {
        super._sharedInit(JJ),
          function(JJ, ZJ, cJ) {
            JJ._onCanvasFocus = () => {
              JJ.onCanvasFocusObservable.notifyObservers(JJ)
            }, JJ._onCanvasBlur = () => {
              JJ.onCanvasBlurObservable.notifyObservers(JJ)
            }, JJ._onCanvasContextMenu = ZJ => {
              JJ.disableContextMenu && ZJ.preventDefault()
            }, ZJ.addEventListener("focus", JJ._onCanvasFocus), ZJ.addEventListener("blur", JJ._onCanvasBlur), ZJ.addEventListener("contextmenu", JJ._onCanvasContextMenu), JJ._onBlur = () => {
              JJ.disablePerformanceMonitorInBackground && JJ.performanceMonitor.disable(), JJ._windowIsBackground = !0
            }, JJ._onFocus = () => {
              JJ.disablePerformanceMonitorInBackground && JJ.performanceMonitor.enable(), JJ._windowIsBackground = !1
            }, JJ._onCanvasPointerOut = cJ => {
              document.elementFromPoint(cJ.clientX, cJ.clientY) !== ZJ && JJ.onCanvasPointerOutObservable.notifyObservers(cJ)
            };
            const eJ = JJ.getHostWindow();
            eJ && "function" === typeof eJ.addEventListener && (eJ.addEventListener("blur", JJ._onBlur), eJ.addEventListener("focus", JJ._onFocus)), ZJ.addEventListener("pointerout", JJ._onCanvasPointerOut), cJ.doNotHandleTouchAction || function(JJ) {
              JJ && JJ.setAttribute && (JJ.setAttribute("touch-action", "none"), JJ.style.touchAction = "none", JJ.style.webkitTapHighlightColor = "transparent")
            }(ZJ), !SJ.c.audioEngine && cJ.audioEngine && SJ.c.AudioEngineFactory && (SJ.c.audioEngine = SJ.c.AudioEngineFactory(JJ.getRenderingCanvas(), JJ.getAudioContext(), JJ.getAudioDestination())), (0, RJ.e)() && (JJ._onFullscreenChange = () => {
              JJ.isFullscreen = !!document.fullscreenElement, JJ.isFullscreen && JJ._pointerLockRequested && ZJ && gJ(ZJ)
            }, document.addEventListener("fullscreenchange", JJ._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", JJ._onFullscreenChange, !1), JJ._onPointerLockChange = () => {
              JJ.isPointerLock = document.pointerLockElement === ZJ
            }, document.addEventListener("pointerlockchange", JJ._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", JJ._onPointerLockChange, !1)), JJ.enableOfflineSupport = void 0 !== SJ.c.OfflineProviderFactory, JJ._deterministicLockstep = !!cJ.deterministicLockstep, JJ._lockstepMaxSteps = cJ.lockstepMaxSteps || 0, JJ._timeStep = cJ.timeStep || 1 / 60
          }(this, JJ, this._creationOptions)
      }
      resizeImageBitmap(JJ, ZJ, cJ) {
        return function(JJ, ZJ, cJ, eJ) {
          const sJ = JJ.createCanvas(cJ, eJ).getContext("2d");
          if (!sJ) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return sJ.drawImage(ZJ, 0, 0), sJ.getImageData(0, 0, cJ, eJ).data
        }(this, JJ, ZJ, cJ)
      }
      async _createImageBitmapFromSource(JJ, ZJ) {
        return await async function(JJ, ZJ, cJ) {
          return await new Promise(((eJ, sJ) => {
            const nJ = new Image;
            nJ.onload = () => {
              nJ.decode().then((() => {
                JJ.createImageBitmap(nJ, cJ).then((JJ => {
                  eJ(JJ)
                }))
              }))
            }, nJ.onerror = () => {
              sJ(`Error loading image ${nJ.src}`)
            }, nJ.src = ZJ
          }))
        }(this, JJ, ZJ)
      }
      switchFullscreen(JJ) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(JJ)
      }
      enterFullscreen(JJ) {
        this.isFullscreen || (this._pointerLockRequested = JJ, this._renderingCanvas && function(JJ) {
          const ZJ = JJ.requestFullscreen || JJ.webkitRequestFullscreen;
          ZJ && ZJ.call(JJ)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const JJ = document;
          document.exitFullscreen ? document.exitFullscreen() : JJ.webkitCancelFullScreen && JJ.webkitCancelFullScreen()
        }()
      }
      setDitheringState(JJ) {
        JJ ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(JJ) {
        JJ ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(JJ, ZJ, cJ, eJ) {
        const sJ = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(JJ, ZJ, cJ, eJ), sJ
      }
      scissorClear(JJ, ZJ, cJ, eJ, sJ) {
        this.enableScissor(JJ, ZJ, cJ, eJ), this.clear(sJ, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(JJ) {
        const ZJ = this._gl.getAttachedShaders(JJ);
        return ZJ ? this._gl.getShaderSource(ZJ[0]) : null
      }
      getFragmentShaderSource(JJ) {
        const ZJ = this._gl.getAttachedShaders(JJ);
        return ZJ ? this._gl.getShaderSource(ZJ[1]) : null
      }
      set framebufferDimensionsObject(JJ) {
        this._framebufferDimensionsObject = JJ, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const JJ of this.scenes) JJ.resetCachedMaterial(), JJ._rebuildGeometries();
        for (const JJ of this._virtualScenes) JJ.resetCachedMaterial(), JJ._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(JJ) {
        return CJ(JJ)
      }
      enterPointerlock() {
        this._renderingCanvas && gJ(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      uE() {
        this._measureFps(), super.uE()
      }
      _deletePipelineContext(JJ) {
        const ZJ = JJ;
        ZJ && ZJ.program && ZJ.transformFeedback && (this.deleteTransformFeedback(ZJ.transformFeedback), ZJ.transformFeedback = null), super._deletePipelineContext(JJ)
      }
      createShaderProgram(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        sJ = sJ || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const WJ = super.createShaderProgram(JJ, ZJ, cJ, eJ, sJ, nJ);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), WJ
      }
      _createShaderProgram(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const nJ = eJ.createProgram();
        if (JJ.program = nJ, !nJ) throw new Error("Unable to create program");
        if (eJ.attachShader(nJ, ZJ), eJ.attachShader(nJ, cJ), this.Vt > 1 && sJ) {
          const ZJ = this.createTransformFeedback();
          this.bindTransformFeedback(ZJ), this.setTranformFeedbackVaryings(nJ, sJ), JJ.transformFeedback = ZJ
        }
        return eJ.linkProgram(nJ), this.Vt > 1 && sJ && this.bindTransformFeedback(null), JJ.context = eJ, JJ.vertexShader = ZJ, JJ.fragmentShader = cJ, JJ.isParallelCompiled || this._finalizePipelineContext(JJ), nJ
      }
      _releaseTexture(JJ) {
        super._releaseTexture(JJ)
      }
      _releaseRenderTargetWrapper(JJ) {
        super._releaseRenderTargetWrapper(JJ);
        for (const ZJ of this.scenes) {
          for (const cJ of ZJ.postProcesses) cJ._outputTexture === JJ && (cJ._outputTexture = null);
          for (const cJ of ZJ.cameras)
            for (const ZJ of cJ._postProcesses) ZJ && ZJ._outputTexture === JJ && (ZJ._outputTexture = null)
        }
      }
      _rescaleTexture(JJ, ZJ, cJ, eJ, sJ) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const nJ = this.createRenderTargetTexture({
          width: ZJ.width,
          height: ZJ.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && wJ._RescalePostProcessFactory && (this._rescalePostProcess = wJ._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const WJ = () => {
              this._rescalePostProcess.onApply = function(ZJ) {
                ZJ._bindTexture("textureSampler", JJ)
              };
              let WJ = cJ;
              WJ || (WJ = this.scenes[this.scenes.length - 1]), WJ.postProcessManager.directRender([this._rescalePostProcess], nJ, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, ZJ, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, eJ, 0, 0, ZJ.width, ZJ.height, 0), this.unBindFramebuffer(nJ), nJ.dispose(), sJ && sJ()
            },
            PJ = this._rescalePostProcess.getEffect();
          PJ ? PJ.executeWhenCompiled(WJ) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((JJ => {
            JJ.executeWhenCompiled(WJ)
          }))
        }
      }
      wrapWebGLTexture(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const WJ = new hJ.c(JJ, this._gl),
          PJ = new eJ.d(this, 15, !0);
        return PJ._hardwareTexture = WJ, PJ.baseWidth = sJ, PJ.baseHeight = nJ, PJ.width = sJ, PJ.height = nJ, PJ.isReady = !0, PJ.useMipMaps = ZJ, this.updateTextureSamplingMode(cJ, PJ), PJ
      }
      updateWrappedWebGLTexture(JJ, ZJ) {
        if (15 !== JJ.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const eJ of this._renderTargetWrapperCache)
          if (eJ.textures?.includes(JJ)) {
            if (eJ.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (eJ._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } JJ._hardwareTexture = new hJ.c(ZJ, this._gl), JJ.isReady = !0, JJ._cachedCoordinatesMode = null, JJ._cachedWrapU = null, JJ._cachedWrapV = null, JJ._cachedWrapR = null, JJ._cachedAnisotropicFilteringLevel = null;
        for (const eJ in this._boundTexturesCache) this._boundTexturesCache[eJ] === JJ && (this._boundTexturesCache[eJ] = null);
        this.updateTextureSamplingMode(JJ.samplingMode, JJ);
        const cJ = this._gl;
        for (const eJ of this._renderTargetWrapperCache) {
          if (eJ.texture !== JJ) continue;
          const sJ = eJ,
            nJ = eJ.samples,
            WJ = nJ > 1;
          sJ._framebuffer && cJ.deleteFramebuffer(sJ._framebuffer), !WJ && sJ._depthStencilBuffer && (cJ.deleteRenderbuffer(sJ._depthStencilBuffer), sJ._depthStencilBuffer = null);
          const PJ = this._currentFramebuffer,
            xJ = cJ.createFramebuffer();
          this._bindUnboundFramebuffer(xJ), cJ.framebufferTexture2D(cJ.FRAMEBUFFER, cJ.COLOR_ATTACHMENT0, cJ.TEXTURE_2D, ZJ, 0), WJ || (sJ._depthStencilBuffer = this._setupFramebufferDepthAttachments(eJ._generateStencilBuffer, eJ._generateDepthBuffer, eJ.width, eJ.height)), this._bindUnboundFramebuffer(PJ), sJ._framebuffer = xJ, WJ && (eJ._samples = 1, this.updateRenderTargetTextureSampleCount(sJ, nJ))
        }
      }
      _uploadImageToTexture(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sJ = this._gl,
          nJ = this._getWebGLTextureType(JJ.type),
          WJ = this._getInternalFormat(JJ.format),
          PJ = this._getRGBABufferInternalSizedFormat(JJ.type, WJ),
          xJ = JJ.isCube ? sJ.TEXTURE_CUBE_MAP : sJ.TEXTURE_2D;
        this._bindTextureDirectly(xJ, JJ, !0), this._unpackFlipY(JJ.invertY);
        let FJ = sJ.TEXTURE_2D;
        JJ.isCube && (FJ = sJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ), sJ.texImage2D(FJ, eJ, PJ, WJ, nJ, ZJ), this._bindTextureDirectly(xJ, null, !0)
      }
      updateTextureComparisonFunction(JJ, ZJ) {
        if (1 === this.Vt) return void iJ.b.Error("WebGL 1 does not support texture comparison.");
        const cJ = this._gl;
        JJ.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, JJ, !0), 0 === ZJ ? (cJ.texParameteri(cJ.TEXTURE_CUBE_MAP, cJ.TEXTURE_COMPARE_FUNC, 515), cJ.texParameteri(cJ.TEXTURE_CUBE_MAP, cJ.TEXTURE_COMPARE_MODE, cJ.NONE)) : (cJ.texParameteri(cJ.TEXTURE_CUBE_MAP, cJ.TEXTURE_COMPARE_FUNC, ZJ), cJ.texParameteri(cJ.TEXTURE_CUBE_MAP, cJ.TEXTURE_COMPARE_MODE, cJ.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, JJ, !0), 0 === ZJ ? (cJ.texParameteri(cJ.TEXTURE_2D, cJ.TEXTURE_COMPARE_FUNC, 515), cJ.texParameteri(cJ.TEXTURE_2D, cJ.TEXTURE_COMPARE_MODE, cJ.NONE)) : (cJ.texParameteri(cJ.TEXTURE_2D, cJ.TEXTURE_COMPARE_FUNC, ZJ), cJ.texParameteri(cJ.TEXTURE_2D, cJ.TEXTURE_COMPARE_MODE, cJ.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), JJ._comparisonFunction = ZJ
      }
      createInstancesBuffer(JJ) {
        const ZJ = this._gl.createBuffer();
        if (!ZJ) throw new Error("Unable to create instance buffer");
        const cJ = new FJ.c(ZJ);
        return cJ.tS = JJ, this.bindArrayBuffer(cJ), this._gl.bufferData(this._gl.ARRAY_BUFFER, JJ, this._gl.DYNAMIC_DRAW), cJ.references = 1, cJ
      }
      deleteInstancesBuffer(JJ) {
        this._gl.deleteBuffer(JJ)
      }
      async _clientWaitAsync(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const eJ = this._gl;
        return await new Promise(((sJ, nJ) => {
          (0, qJ.f)((() => {
            const cJ = eJ.clientWaitSync(JJ, ZJ, 0);
            if (cJ == eJ.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return cJ != eJ.TIMEOUT_EXPIRED
          }), sJ, nJ, cJ)
        }))
      }
      _readPixelsAsync(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const PJ = this._gl,
          xJ = PJ.createBuffer();
        PJ.bindBuffer(PJ.PIXEL_PACK_BUFFER, xJ), PJ.bufferData(PJ.PIXEL_PACK_BUFFER, WJ.byteLength, PJ.STREAM_READ), PJ.readPixels(JJ, ZJ, cJ, eJ, sJ, nJ, 0), PJ.bindBuffer(PJ.PIXEL_PACK_BUFFER, null);
        const FJ = PJ.fenceSync(PJ.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return FJ ? (PJ.flush(), this._clientWaitAsync(FJ, 0, 10).then((() => (PJ.deleteSync(FJ), PJ.bindBuffer(PJ.PIXEL_PACK_BUFFER, xJ), PJ.getBufferSubData(PJ.PIXEL_PACK_BUFFER, 0, WJ), PJ.bindBuffer(PJ.PIXEL_PACK_BUFFER, null), PJ.deleteBuffer(xJ), WJ)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(JJ, ZJ) {
            1 === sJ.d.Instances.length && SJ.c.audioEngine && (SJ.c.audioEngine.dispose(), SJ.c.audioEngine = null);
            const cJ = JJ.getHostWindow();
            cJ && "function" === typeof cJ.removeEventListener && (cJ.removeEventListener("blur", JJ._onBlur), cJ.removeEventListener("focus", JJ._onFocus)), ZJ && (ZJ.removeEventListener("focus", JJ._onCanvasFocus), ZJ.removeEventListener("blur", JJ._onCanvasBlur), ZJ.removeEventListener("pointerout", JJ._onCanvasPointerOut), ZJ.removeEventListener("contextmenu", JJ._onCanvasContextMenu)), (0, RJ.e)() && (document.removeEventListener("fullscreenchange", JJ._onFullscreenChange), document.removeEventListener("mozfullscreenchange", JJ._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", JJ._onFullscreenChange), document.removeEventListener("msfullscreenchange", JJ._onFullscreenChange), document.removeEventListener("pointerlockchange", JJ._onPointerLockChange), document.removeEventListener("mspointerlockchange", JJ._onPointerLockChange), document.removeEventListener("mozpointerlockchange", JJ._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", JJ._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    wJ.ALPHA_DISABLE = 0, wJ.ALPHA_ADD = 1, wJ.ALPHA_COMBINE = 2, wJ.ALPHA_SUBTRACT = 3, wJ.ALPHA_MULTIPLY = 4, wJ.ALPHA_MAXIMIZED = 5, wJ.ALPHA_ONEONE = 6, wJ.ALPHA_PREMULTIPLIED = 7, wJ.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, wJ.ALPHA_INTERPOLATE = 9, wJ.ALPHA_SCREENMODE = 10, wJ.DELAYLOADSTATE_NONE = 0, wJ.DELAYLOADSTATE_LOADED = 1, wJ.DELAYLOADSTATE_LOADING = 2, wJ.DELAYLOADSTATE_NOTLOADED = 4, wJ.NEVER = 512, wJ.ALWAYS = 519, wJ.LESS = 513, wJ.EQUAL = 514, wJ.LEQUAL = 515, wJ.GREATER = 516, wJ.GEQUAL = 518, wJ.NOTEQUAL = 517, wJ.KEEP = 7680, wJ.REPLACE = 7681, wJ.INCR = 7682, wJ.DECR = 7683, wJ.INVERT = 5386, wJ.INCR_WRAP = 34055, wJ.DECR_WRAP = 34056, wJ.TEXTURE_CLAMP_ADDRESSMODE = 0, wJ.TEXTURE_WRAP_ADDRESSMODE = 1, wJ.TEXTURE_MIRROR_ADDRESSMODE = 2, wJ.TEXTUREFORMAT_ALPHA = 0, wJ.TEXTUREFORMAT_LUMINANCE = 1, wJ.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, wJ.TEXTUREFORMAT_RGB = 4, wJ.TEXTUREFORMAT_RGBA = 5, wJ.TEXTUREFORMAT_RED = 6, wJ.TEXTUREFORMAT_R = 6, wJ.TEXTUREFORMAT_R16_UNORM = 33322, wJ.TEXTUREFORMAT_RG16_UNORM = 33324, wJ.TEXTUREFORMAT_RGB16_UNORM = 32852, wJ.TEXTUREFORMAT_RGBA16_UNORM = 32859, wJ.TEXTUREFORMAT_R16_SNORM = 36760, wJ.TEXTUREFORMAT_RG16_SNORM = 36761, wJ.TEXTUREFORMAT_RGB16_SNORM = 36762, wJ.TEXTUREFORMAT_RGBA16_SNORM = 36763, wJ.TEXTUREFORMAT_RG = 7, wJ.TEXTUREFORMAT_RED_INTEGER = 8, wJ.TEXTUREFORMAT_R_INTEGER = 8, wJ.TEXTUREFORMAT_RG_INTEGER = 9, wJ.TEXTUREFORMAT_RGB_INTEGER = 10, wJ.TEXTUREFORMAT_RGBA_INTEGER = 11, wJ.TEXTURETYPE_UNSIGNED_BYTE = 0, wJ.TEXTURETYPE_UNSIGNED_INT = 0, wJ.TEXTURETYPE_FLOAT = 1, wJ.TEXTURETYPE_HALF_FLOAT = 2, wJ.TEXTURETYPE_BYTE = 3, wJ.TEXTURETYPE_SHORT = 4, wJ.TEXTURETYPE_UNSIGNED_SHORT = 5, wJ.TEXTURETYPE_INT = 6, wJ.TEXTURETYPE_UNSIGNED_INTEGER = 7, wJ.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, wJ.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, wJ.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, wJ.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, wJ.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, wJ.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, wJ.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, wJ.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, wJ.TEXTURE_NEAREST_SAMPLINGMODE = 1, wJ.TEXTURE_BILINEAR_SAMPLINGMODE = 2, wJ.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, wJ.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, wJ.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, wJ.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, wJ.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, wJ.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, wJ.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, wJ.TEXTURE_NEAREST_LINEAR = 7, wJ.TEXTURE_NEAREST_NEAREST = 1, wJ.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, wJ.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, wJ.TEXTURE_LINEAR_LINEAR = 2, wJ.TEXTURE_LINEAR_NEAREST = 12, wJ.TEXTURE_EXPLICIT_MODE = 0, wJ.TEXTURE_SPHERICAL_MODE = 1, wJ.TEXTURE_PLANAR_MODE = 2, wJ.TEXTURE_CUBIC_MODE = 3, wJ.TEXTURE_PROJECTION_MODE = 4, wJ.TEXTURE_SKYBOX_MODE = 5, wJ.TEXTURE_INVCUBIC_MODE = 6, wJ.TEXTURE_EQUIRECTANGULAR_MODE = 7, wJ.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, wJ.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, wJ.SCALEMODE_FLOOR = 1, wJ.SCALEMODE_NEAREST = 2, wJ.SCALEMODE_CEILING = 3
  },
  41934: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(41901);
    class sJ {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(JJ) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = JJ, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, JJ && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, eJ.c)(JJ.format))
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
      getBaseArrayLayer(JJ) {
        if (!this._textures) return -1;
        const ZJ = this._textures[JJ],
          cJ = this._layerIndices?.[JJ] ?? 0,
          eJ = this._faceIndices?.[JJ] ?? 0;
        return ZJ.isCube ? 6 * cJ + eJ : ZJ.is3D ? 0 : cJ
      }
      get samples() {
        return this._samples
      }
      setSamples(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === JJ && !cJ) return JJ;
        const eJ = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, JJ, ZJ) : this._engine.updateRenderTargetTextureSampleCount(this, JJ);
        return this._samples = JJ, eJ
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = JJ, this._isCube = ZJ, this._size = cJ, this._engine = eJ, this._depthStencilTexture = null, this.label = sJ
      }
      setTextures(JJ) {
        Array.isArray(JJ) ? this._textures = JJ : this._textures = JJ ? [JJ] : null
      }
      setTexture(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[ZJ] !== JJ && (this._textures[ZJ] && cJ && this._textures[ZJ].dispose(), this._textures[ZJ] = JJ)
      }
      setLayerAndFaceIndices(JJ, ZJ) {
        this._layerIndices = JJ, this._faceIndices = ZJ
      }
      setLayerAndFaceIndex() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== ZJ && ZJ >= 0 && (this._layerIndices[JJ] = ZJ), void 0 !== cJ && cJ >= 0 && (this._faceIndices[JJ] = cJ)
      }
      createDepthStencilTexture() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = cJ, this._depthStencilTextureLabel = nJ, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: ZJ,
          comparisonFunction: JJ,
          generateStencil: cJ,
          isCube: this._isCube,
          samples: eJ,
          depthTextureFormat: sJ,
          label: nJ
        }, this), this._depthStencilTexture
      }
      _shareDepth(JJ) {
        this.shareDepth(JJ)
      }
      shareDepth(JJ) {
        this._depthStencilTexture && (JJ._depthStencilTexture && JJ._depthStencilTexture.dispose(), JJ._depthStencilTexture = this._depthStencilTexture, JJ._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(JJ) {
        this.texture && this.texture._swapAndDie(JJ), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let JJ = null;
        if (this._isMulti) {
          const ZJ = this.textures;
          if (ZJ && ZJ.length > 0) {
            let cJ = !1,
              eJ = ZJ.length,
              sJ = -1;
            const nJ = ZJ[ZJ.length - 1]._source;
            14 !== nJ && 12 !== nJ || (cJ = !0, sJ = ZJ[ZJ.length - 1].format, eJ--);
            const WJ = [],
              PJ = [],
              xJ = [],
              FJ = [],
              iJ = [],
              hJ = [],
              SJ = [],
              RJ = {};
            for (let JJ = 0; JJ < eJ; ++JJ) {
              const cJ = ZJ[JJ];
              WJ.push(cJ.samplingMode), PJ.push(cJ.type), xJ.push(cJ.format);
              void 0 !== RJ[cJ.uniqueId] ? (FJ.push(-1), SJ.push(0)) : (RJ[cJ.uniqueId] = JJ, cJ.is2DArray ? (FJ.push(35866), SJ.push(cJ.depth)) : cJ.isCube ? (FJ.push(34067), SJ.push(0)) : cJ.is3D ? (FJ.push(32879), SJ.push(cJ.depth)) : (FJ.push(3553), SJ.push(0))), this._faceIndices && iJ.push(this._faceIndices[JJ] ?? 0), this._layerIndices && hJ.push(this._layerIndices[JJ] ?? 0)
            }
            const CJ = {
                samplingModes: WJ,
                generateMipMaps: ZJ[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: cJ,
                depthTextureFormat: sJ,
                types: PJ,
                formats: xJ,
                wPJ: eJ,
                targetTypes: FJ,
                faceIndex: iJ,
                layerIndex: hJ,
                layerCounts: SJ,
                label: this.label
              },
              tJ = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            JJ = this._engine.createMultipleRenderTarget(tJ, CJ);
            for (let gJ = 0; gJ < eJ; ++gJ) {
              if (-1 !== FJ[gJ]) continue;
              const cJ = RJ[ZJ[gJ].uniqueId];
              JJ.setTexture(JJ.textures[cJ], gJ)
            }
          }
        } else {
          const ZJ = {};
          if (ZJ.generateDepthBuffer = this._generateDepthBuffer, ZJ.generateMipMaps = this.texture?.generateMipMaps ?? !1, ZJ.generateStencilBuffer = this._generateStencilBuffer, ZJ.samplingMode = this.texture?.samplingMode, ZJ.type = this.texture?.type, ZJ.format = this.texture?.format, ZJ.noColorAttachment = !this._textures, ZJ.label = this.label, this.isCube) JJ = this._engine.createRenderTargetCubeTexture(this.width, ZJ);
          else {
            const cJ = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            JJ = this._engine.createRenderTargetTexture(cJ, ZJ)
          }
          JJ.texture && (JJ.texture.isReady = !0)
        }
        return JJ
      }
      _swapRenderTargetWrapper(JJ) {
        if (this._textures && JJ._textures)
          for (let ZJ = 0; ZJ < this._textures.length; ++ZJ) this._textures[ZJ]._swapAndDie(JJ._textures[ZJ], !1), JJ._textures[ZJ].isReady = !0;
        this._depthStencilTexture && JJ._depthStencilTexture && (this._depthStencilTexture._swapAndDie(JJ._depthStencilTexture), JJ._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const JJ = this._cloneRenderTargetWrapper();
        if (JJ) {
          if (this._depthStencilTexture) {
            const ZJ = this._depthStencilTexture.samplingMode,
              cJ = this._depthStencilTexture.format,
              eJ = 2 === ZJ || 3 === ZJ || 11 === ZJ;
            JJ.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, eJ, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, cJ, this._depthStencilTextureLabel)
          }
          this.samples > 1 && JJ.setSamples(this.samples), JJ._swapRenderTargetWrapper(this), JJ.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let JJ = 0; JJ < this._textures.length; ++JJ) this._textures[JJ].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  42388: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      static get ForceFullSceneLoadingForIncremental() {
        return eJ._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(JJ) {
        eJ._ForceFullSceneLoadingForIncremental = JJ
      }
      static get ShowLoadingScreen() {
        return eJ._ShowLoadingScreen
      }
      static set ShowLoadingScreen(JJ) {
        eJ._ShowLoadingScreen = JJ
      }
      static get loggingLevel() {
        return eJ._LoggingLevel
      }
      static set loggingLevel(JJ) {
        eJ._LoggingLevel = JJ
      }
      static get CleanBoneMatrixWeights() {
        return eJ._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(JJ) {
        eJ._CleanBoneMatrixWeights = JJ
      }
    }
    eJ._ForceFullSceneLoadingForIncremental = !1, eJ._ShowLoadingScreen = !0, eJ._CleanBoneMatrixWeights = !1, eJ._LoggingLevel = 0
  },
  42030: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(40256);
    const sJ = new Map;

    function nJ(JJ, ZJ) {
      (function(JJ) {
        return sJ.delete(JJ)
      })(JJ) && eJ.b.Warn(`Extension with the name '${JJ}' already exists`), sJ.set(JJ, ZJ)
    }

    function WJ(JJ, ZJ) {
      "image/ktx" !== ZJ && "image/ktx2" !== ZJ || (JJ = ".ktx"), sJ.has(JJ) || (JJ.endsWith(".ies") && nJ(".ies", (async () => await cJ.e(628).then((() => cJ(54370))).then((JJ => new JJ._IESTextureLoader)))), JJ.endsWith(".dds") && nJ(".dds", (async () => await cJ.e(626).then((() => cJ(54372))).then((JJ => new JJ._DDSTextureLoader)))), JJ.endsWith(".basis") && nJ(".basis", (async () => await cJ.e(629).then((() => cJ(54380))).then((JJ => new JJ._BasisTextureLoader)))), JJ.endsWith(".env") && nJ(".env", (async () => await Promise.all([cJ.e(630), cJ.e(627)]).then((() => cJ(54388))).then((JJ => new JJ._ENVTextureLoader)))), JJ.endsWith(".hdr") && nJ(".hdr", (async () => await cJ.e(631).then((() => cJ(54441))).then((JJ => new JJ._HDRTextureLoader)))), (JJ.endsWith(".ktx") || JJ.endsWith(".ktx2")) && (nJ(".ktx", (async () => await cJ.e(632).then((() => cJ(54450))).then((JJ => new JJ._KTXTextureLoader)))), nJ(".ktx2", (async () => await cJ.e(632).then((() => cJ(54450))).then((JJ => new JJ._KTXTextureLoader))))), JJ.endsWith(".tga") && nJ(".tga", (async () => await cJ.e(633).then((() => cJ(54456))).then((JJ => new JJ._TGATextureLoader)))), JJ.endsWith(".exr") && nJ(".exr", (async () => await cJ.e(634).then((() => cJ(54464))).then((JJ => new JJ._ExrTextureLoader)))));
      const eJ = sJ.get(JJ);
      return eJ ? Promise.resolve(eJ(ZJ)) : null
    }
  },
  42417: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      g: () => FJ
    });
    var eJ = cJ(42243),
      sJ = cJ(41976),
      nJ = cJ(38627);
    class WJ extends eJ.b {
      get aJJ() {
        return this._subMaterials
      }
      set aJJ(JJ) {
        this._subMaterials = JJ, this._hookArray(JJ)
      }
      getChildren() {
        return this.aJJ
      }
      constructor(JJ, ZJ) {
        super(JJ, ZJ, !0), this._waitingSubMaterialsUniqueIds = [], this.rM().addMultiMaterial(this), this.aJJ = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(JJ) {
        var ZJ = this;
        const cJ = JJ.push;
        JJ.push = function() {
          for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
          const WJ = cJ.apply(JJ, sJ);
          return ZJ._markAllSubMeshesAsTexturesDirty(), WJ
        };
        const eJ = JJ.splice;
        JJ.splice = (ZJ, cJ) => {
          const sJ = eJ.call(JJ, ZJ, cJ ?? JJ.length);
          return this._markAllSubMeshesAsTexturesDirty(), sJ
        }
      }
      getSubMaterial(JJ) {
        return JJ < 0 || JJ >= this.aJJ.length ? this.rM().defaultMaterial : this.aJJ[JJ]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.aJJ.map((JJ => JJ ? JJ.getActiveTextures() : [])))
      }
      hasTexture(JJ) {
        if (super.hasTexture(JJ)) return !0;
        for (let ZJ = 0; ZJ < this.aJJ.length; ZJ++)
          if (this.aJJ[ZJ]?.hasTexture(JJ)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < this.aJJ.length; eJ++) {
          const sJ = this.aJJ[eJ];
          if (sJ) {
            if (sJ._storeEffectOnSubMeshes) {
              if (!sJ.isReadyForSubMesh(JJ, ZJ, cJ)) return !1;
              continue
            }
            if (!sJ.isReady(JJ)) return !1
          }
        }
        return !0
      }
      clone(JJ, ZJ) {
        const cJ = new WJ(JJ, this.rM());
        for (let eJ = 0; eJ < this.aJJ.length; eJ++) {
          let sJ;
          const nJ = this.aJJ[eJ];
          sJ = ZJ && nJ ? nJ.clone(JJ + "-" + nJ.name) : this.aJJ[eJ], cJ.aJJ.push(sJ)
        }
        return cJ
      }
      serialize() {
        const JJ = {};
        JJ.name = this.name, JJ.id = this.id, JJ.uniqueId = this.uniqueId, sJ.e && (JJ.tags = sJ.e.GetTags(this)), JJ.materialsUniqueIds = [], JJ.materials = [];
        for (let ZJ = 0; ZJ < this.aJJ.length; ZJ++) {
          const cJ = this.aJJ[ZJ];
          cJ ? (JJ.materialsUniqueIds.push(cJ.uniqueId), JJ.materials.push(cJ.id)) : (JJ.materialsUniqueIds.push(null), JJ.materials.push(null))
        }
        return JJ
      }
      dispose(JJ, ZJ, cJ) {
        const eJ = this.rM();
        if (!eJ) return;
        if (cJ)
          for (let nJ = 0; nJ < this.aJJ.length; nJ++) {
            const cJ = this.aJJ[nJ];
            cJ && cJ.dispose(JJ, ZJ)
          }
        const sJ = eJ.multiMaterials.indexOf(this);
        sJ >= 0 && eJ.multiMaterials.splice(sJ, 1), super.dispose(JJ, ZJ)
      }
    }
    let PJ = !1;

    function xJ(JJ, ZJ) {
      const cJ = new WJ(JJ.name, ZJ);
      if (cJ.id = JJ.id, cJ._loadedUniqueId = JJ.uniqueId, sJ.e && sJ.e.AddTagsTo(cJ, JJ.tags), JJ.materialsUniqueIds) cJ._waitingSubMaterialsUniqueIds = JJ.materialsUniqueIds;
      else
        for (const eJ of JJ.materials) cJ.aJJ.push(ZJ.getLastMaterialById(eJ));
      return cJ
    }

    function FJ() {
      PJ || (PJ = !0, WJ.ParseMultiMaterial = xJ, (0, nJ.f)("BABYLON.MultiMaterial", WJ))
    }
  },
  42170: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ, sJ, nJ = cJ(38579);
    ! function(JJ) {
      JJ[JJ.LOCAL = 0] = "LOCAL", JJ[JJ.WORLD = 1] = "WORLD", JJ[JJ.BONE = 2] = "BONE"
    }(eJ || (eJ = {}));
    class WJ {}
    WJ.X = new nJ.o(1, 0, 0), WJ.Y = new nJ.o(0, 1, 0), WJ.Z = new nJ.o(0, 0, 1),
      function(JJ) {
        JJ[JJ.X = 0] = "X", JJ[JJ.Y = 1] = "Y", JJ[JJ.Z = 2] = "Z"
      }(sJ || (sJ = {}))
  },
  41937: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ,
      f: () => FJ
    });
    var eJ = cJ(38579);
    const sJ = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      nJ = [() => 1, JJ => JJ.y, JJ => JJ.z, JJ => JJ.x, JJ => JJ.x * JJ.y, JJ => JJ.y * JJ.z, JJ => 3 * JJ.z * JJ.z - 1, JJ => JJ.x * JJ.z, JJ => JJ.x * JJ.x - JJ.y * JJ.y],
      WJ = (JJ, ZJ) => sJ[JJ] * nJ[JJ](ZJ),
      PJ = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class xJ {
      constructor() {
        this.preScaled = !1, this.l00 = eJ.o.Zero(), this.l1_1 = eJ.o.Zero(), this.l10 = eJ.o.Zero(), this.l11 = eJ.o.Zero(), this.l2_2 = eJ.o.Zero(), this.l2_1 = eJ.o.Zero(), this.l20 = eJ.o.Zero(), this.l21 = eJ.o.Zero(), this.l22 = eJ.o.Zero()
      }
      addLight(JJ, ZJ, cJ) {
        eJ.k.Jt[0].set(ZJ.r, ZJ.g, ZJ.b);
        const sJ = eJ.k.Jt[0],
          nJ = eJ.k.Jt[1];
        sJ.scaleToRef(cJ, nJ), nJ.scaleToRef(WJ(0, JJ), eJ.k.Jt[2]), this.l00.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(1, JJ), eJ.k.Jt[2]), this.l1_1.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(2, JJ), eJ.k.Jt[2]), this.l10.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(3, JJ), eJ.k.Jt[2]), this.l11.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(4, JJ), eJ.k.Jt[2]), this.l2_2.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(5, JJ), eJ.k.Jt[2]), this.l2_1.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(6, JJ), eJ.k.Jt[2]), this.l20.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(7, JJ), eJ.k.Jt[2]), this.l21.addInPlace(eJ.k.Jt[2]), nJ.scaleToRef(WJ(8, JJ), eJ.k.Jt[2]), this.l22.addInPlace(eJ.k.Jt[2])
      }
      scaleInPlace(JJ) {
        this.l00.scaleInPlace(JJ), this.l1_1.scaleInPlace(JJ), this.l10.scaleInPlace(JJ), this.l11.scaleInPlace(JJ), this.l2_2.scaleInPlace(JJ), this.l2_1.scaleInPlace(JJ), this.l20.scaleInPlace(JJ), this.l21.scaleInPlace(JJ), this.l22.scaleInPlace(JJ)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(PJ[0]), this.l1_1.scaleInPlace(PJ[1]), this.l10.scaleInPlace(PJ[2]), this.l11.scaleInPlace(PJ[3]), this.l2_2.scaleInPlace(PJ[4]), this.l2_1.scaleInPlace(PJ[5]), this.l20.scaleInPlace(PJ[6]), this.l21.scaleInPlace(PJ[7]), this.l22.scaleInPlace(PJ[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(sJ[0]), this.l1_1.scaleInPlace(sJ[1]), this.l10.scaleInPlace(sJ[2]), this.l11.scaleInPlace(sJ[3]), this.l2_2.scaleInPlace(sJ[4]), this.l2_1.scaleInPlace(sJ[5]), this.l20.scaleInPlace(sJ[6]), this.l21.scaleInPlace(sJ[7]), this.l22.scaleInPlace(sJ[8])
      }
      updateFromArray(JJ) {
        return eJ.o.FromArrayToRef(JJ[0], 0, this.l00), eJ.o.FromArrayToRef(JJ[1], 0, this.l1_1), eJ.o.FromArrayToRef(JJ[2], 0, this.l10), eJ.o.FromArrayToRef(JJ[3], 0, this.l11), eJ.o.FromArrayToRef(JJ[4], 0, this.l2_2), eJ.o.FromArrayToRef(JJ[5], 0, this.l2_1), eJ.o.FromArrayToRef(JJ[6], 0, this.l20), eJ.o.FromArrayToRef(JJ[7], 0, this.l21), eJ.o.FromArrayToRef(JJ[8], 0, this.l22), this
      }
      updateFromFloatsArray(JJ) {
        return eJ.o.FromFloatsToRef(JJ[0], JJ[1], JJ[2], this.l00), eJ.o.FromFloatsToRef(JJ[3], JJ[4], JJ[5], this.l1_1), eJ.o.FromFloatsToRef(JJ[6], JJ[7], JJ[8], this.l10), eJ.o.FromFloatsToRef(JJ[9], JJ[10], JJ[11], this.l11), eJ.o.FromFloatsToRef(JJ[12], JJ[13], JJ[14], this.l2_2), eJ.o.FromFloatsToRef(JJ[15], JJ[16], JJ[17], this.l2_1), eJ.o.FromFloatsToRef(JJ[18], JJ[19], JJ[20], this.l20), eJ.o.FromFloatsToRef(JJ[21], JJ[22], JJ[23], this.l21), eJ.o.FromFloatsToRef(JJ[24], JJ[25], JJ[26], this.l22), this
      }
      static FromArray(JJ) {
        return (new xJ).updateFromArray(JJ)
      }
      static FromPolynomial(JJ) {
        const ZJ = new xJ;
        return ZJ.l00 = JJ.xx.scale(.376127).add(JJ.yy.scale(.376127)).add(JJ.zz.scale(.376126)), ZJ.l1_1 = JJ.y.scale(.977204), ZJ.l10 = JJ.z.scale(.977204), ZJ.l11 = JJ.x.scale(.977204), ZJ.l2_2 = JJ.xy.scale(1.16538), ZJ.l2_1 = JJ.yz.scale(1.16538), ZJ.l20 = JJ.zz.scale(1.34567).subtract(JJ.xx.scale(.672834)).subtract(JJ.yy.scale(.672834)), ZJ.l21 = JJ.zx.scale(1.16538), ZJ.l22 = JJ.xx.scale(1.16538).subtract(JJ.yy.scale(1.16538)), ZJ.l1_1.scaleInPlace(-1), ZJ.l11.scaleInPlace(-1), ZJ.l2_1.scaleInPlace(-1), ZJ.l21.scaleInPlace(-1), ZJ.scaleInPlace(Math.PI), ZJ
      }
    }
    class FJ {
      constructor() {
        this.x = eJ.o.Zero(), this.y = eJ.o.Zero(), this.z = eJ.o.Zero(), this.xx = eJ.o.Zero(), this.yy = eJ.o.Zero(), this.zz = eJ.o.Zero(), this.xy = eJ.o.Zero(), this.yz = eJ.o.Zero(), this.zx = eJ.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = xJ.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(JJ) {
        eJ.k.Jt[0].VJJ(JJ.r, JJ.g, JJ.b);
        const ZJ = eJ.k.Jt[0];
        this.xx.addInPlace(ZJ), this.yy.addInPlace(ZJ), this.zz.addInPlace(ZJ)
      }
      scaleInPlace(JJ) {
        this.x.scaleInPlace(JJ), this.y.scaleInPlace(JJ), this.z.scaleInPlace(JJ), this.xx.scaleInPlace(JJ), this.yy.scaleInPlace(JJ), this.zz.scaleInPlace(JJ), this.yz.scaleInPlace(JJ), this.zx.scaleInPlace(JJ), this.xy.scaleInPlace(JJ)
      }
      updateFromHarmonics(JJ) {
        return this._harmonics = JJ, this.x.yV(JJ.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.yV(JJ.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.yV(JJ.l10), this.z.scaleInPlace(1.02333), this.xx.yV(JJ.l00), eJ.k.Jt[0].yV(JJ.l20).scaleInPlace(.247708), eJ.k.Jt[1].yV(JJ.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).VsJ(eJ.k.Jt[0]).addInPlace(eJ.k.Jt[1]), this.yy.yV(JJ.l00), this.yy.scaleInPlace(.886277).VsJ(eJ.k.Jt[0]).VsJ(eJ.k.Jt[1]), this.zz.yV(JJ.l00), eJ.k.Jt[0].yV(JJ.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(eJ.k.Jt[0]), this.yz.yV(JJ.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.yV(JJ.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.yV(JJ.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(JJ) {
        return (new FJ).updateFromHarmonics(JJ)
      }
      static FromArray(JJ) {
        const ZJ = new FJ;
        return eJ.o.FromArrayToRef(JJ[0], 0, ZJ.x), eJ.o.FromArrayToRef(JJ[1], 0, ZJ.y), eJ.o.FromArrayToRef(JJ[2], 0, ZJ.z), eJ.o.FromArrayToRef(JJ[3], 0, ZJ.xx), eJ.o.FromArrayToRef(JJ[4], 0, ZJ.yy), eJ.o.FromArrayToRef(JJ[5], 0, ZJ.zz), eJ.o.FromArrayToRef(JJ[6], 0, ZJ.yz), eJ.o.FromArrayToRef(JJ[7], 0, ZJ.zx), eJ.o.FromArrayToRef(JJ[8], 0, ZJ.xy), ZJ
      }
    }
  },
  42403: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => VJ,
      g: () => kJ
    });
    var eJ = cJ(41949),
      sJ = cJ(38612),
      nJ = cJ(38579),
      WJ = cJ(42085),
      PJ = cJ(42377),
      xJ = cJ(42412),
      FJ = cJ(42083),
      iJ = cJ(42261),
      hJ = cJ(42077);
    class SJ {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new nJ.o(0, 0, 0), this._diffPositionForCollisions = new nJ.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var RJ, CJ, tJ, gJ = cJ(41835),
      pJ = cJ(42016),
      qJ = cJ(42277),
      jJ = cJ(38702),
      IJ = cJ(38584),
      wJ = cJ(42170),
      LJ = cJ(40256),
      AJ = cJ(41952),
      bJ = cJ(41858),
      EJ = cJ(38627);

    function HJ(JJ, ZJ) {
      return JJ - Math.floor(JJ / ZJ) * ZJ
    }

    function aJ(JJ, ZJ, cJ) {
      JJ instanceof Float32Array ? nJ.e.FromArrayToRef(JJ, ZJ, cJ) : cJ.VJJ((0, pJ.e)(JJ[ZJ]), (0, pJ.e)(JJ[ZJ + 1]), (0, pJ.e)(JJ[ZJ + 2]), (0, pJ.e)(JJ[ZJ + 3]), (0, pJ.e)(JJ[ZJ + 4]), (0, pJ.e)(JJ[ZJ + 5]), (0, pJ.e)(JJ[ZJ + 6]), (0, pJ.e)(JJ[ZJ + 7]), (0, pJ.e)(JJ[ZJ + 8]), (0, pJ.e)(JJ[ZJ + 9]), (0, pJ.e)(JJ[ZJ + 10]), (0, pJ.e)(JJ[ZJ + 11]), (0, pJ.e)(JJ[ZJ + 12]), (0, pJ.e)(JJ[ZJ + 13]), (0, pJ.e)(JJ[ZJ + 14]), (0, pJ.e)(JJ[ZJ + 15]))
    }

    function vJ(JJ, ZJ, cJ, eJ, sJ, PJ, xJ, FJ, iJ) {
      const hJ = cJ.texture,
        SJ = hJ?.getInternalTexture(),
        RJ = SJ?._bufferView;
      if (!(RJ instanceof Float32Array) && !(RJ instanceof Uint16Array)) return LJ.b.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const CJ = hJ.getSize(),
        tJ = function(JJ, ZJ) {
          const cJ = JJ.y - JJ.x + 1,
            eJ = ZJ * JJ.w / cJ,
            sJ = eJ < 1 ? 0 : 1,
            nJ = cJ - sJ;
          let WJ = HJ(eJ - Math.floor(eJ), 1) * nJ;
          return WJ = HJ(WJ + JJ.z, nJ), Math.floor(WJ) + JJ.x + sJ
        }(eJ, cJ.time);
      if (!isFinite(tJ) || tJ < 0 || tJ >= CJ.height) return LJ.b.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const gJ = nJ.k.Jt[0],
        pJ = nJ.k.Matrix[0],
        qJ = nJ.k.Matrix[1],
        jJ = tJ * CJ.width * 4,
        IJ = ZJ === WJ.j.NormalKind ? nJ.o.TransformNormalFromFloatsToRef : nJ.o.TransformCoordinatesFromFloatsToRef;
      for (let nJ = 0, WJ = 0; nJ < JJ.length; nJ += 3, WJ += 4) {
        let ZJ, cJ;
        for (pJ.reset(), ZJ = 0; ZJ < 4 && ZJ < iJ; ZJ++) cJ = PJ[WJ + ZJ], cJ > 0 && (aJ(RJ, jJ + 16 * Math.floor(sJ[WJ + ZJ]), qJ), qJ.scaleAndAddToRef(cJ, pJ));
        if (xJ && FJ)
          for (ZJ = 0; ZJ < 4 && ZJ + 4 < iJ; ZJ++) cJ = FJ[WJ + ZJ], cJ > 0 && (aJ(RJ, jJ + 16 * Math.floor(xJ[WJ + ZJ]), qJ), qJ.scaleAndAddToRef(cJ, pJ));
        IJ(JJ[nJ], JJ[nJ + 1], JJ[nJ + 2], pJ, gJ), gJ.toArray(JJ, nJ)
      }
      return !0
    }
    class zJ {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = nJ.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class QJ {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new zJ, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new SJ, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let VJ = (() => {
        var JJ;
        let ZJ, SJ = xJ.f,
          RJ = [];
        return JJ = class extends SJ {
          static get BILLBOARDMODE_NONE() {
            return xJ.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return xJ.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return xJ.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return xJ.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return xJ.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return xJ.f.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(JJ) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = JJ
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(JJ) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = JJ
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(JJ) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = JJ
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(JJ) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = JJ
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(JJ) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = JJ
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(JJ) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== JJ && (this._internalAbstractMeshDataInfo._morphTargetManager = JJ, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(JJ) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== JJ && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = JJ, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(JJ) {
            return !!super._updateNonUniformScalingState(JJ) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(JJ) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = JJ
          }
          set JR(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(JJ)
          }
          set onCollisionPositionChange(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(JJ)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(JJ) {
            if (this._internalAbstractMeshDataInfo._visibility === JJ) return;
            const ZJ = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = JJ, (1 === ZJ && 1 !== JJ || 1 !== ZJ && 1 === JJ) && this._markSubMeshesAsDirty((JJ => {
              JJ.markAsMiscDirty(), JJ.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(JJ) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = JJ
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(JJ) {
            this._internalAbstractMeshDataInfo._renderingGroupId = JJ
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(JJ) {
            if (!Number.isInteger(JJ) || JJ < 0 || JJ > 255 || 0 !== JJ && 0 === (63 & JJ)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = JJ
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(JJ) {
            this._setMaterial(JJ)
          }
          _setMaterial(JJ) {
            this._internalAbstractMeshDataInfo._material !== JJ && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = JJ, JJ && JJ.meshMap && (JJ.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.TE && (this.resetDrawCache(void 0, null == JJ), this._unBindEffect()))
          }
          getMaterialForRenderPass(JJ) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[JJ]
          }
          setMaterialForRenderPass(JJ, ZJ) {
            this.resetDrawCache(JJ), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const cJ = this._internalAbstractMeshDataInfo._materialForRenderPass[JJ];
            cJ?.meshMap?.[this.uniqueId] && (cJ.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[JJ] = ZJ, ZJ && ZJ.meshMap && (ZJ.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(JJ) {
            this._internalAbstractMeshDataInfo._receiveShadows !== JJ && (this._internalAbstractMeshDataInfo._receiveShadows = JJ, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(JJ) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== JJ && (this._internalAbstractMeshDataInfo._hasVertexAlpha = JJ, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(JJ) {
            this._internalAbstractMeshDataInfo._useVertexColors !== JJ && (this._internalAbstractMeshDataInfo._useVertexColors = JJ, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(JJ) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== JJ && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = JJ, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(JJ) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== JJ && (this._internalAbstractMeshDataInfo._numBoneInfluencers = JJ, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(JJ) {
            this._internalAbstractMeshDataInfo._applyFog !== JJ && (this._internalAbstractMeshDataInfo._applyFog = JJ, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(JJ) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = JJ
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(JJ) {
            JJ !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = JJ, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(JJ) ? -1 : JJ
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = JJ
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(JJ) ? -1 : JJ
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = JJ
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(JJ) {
            const ZJ = this._internalAbstractMeshDataInfo._skeleton;
            ZJ && ZJ.needInitialSkinMatrix && ZJ._unregisterMeshWithPoseMatrix(this), JJ && JJ.needInitialSkinMatrix && JJ._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = JJ, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(ZJ) {
            var cJ;
            let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(ZJ, eJ, !1), cJ = this, this._internalAbstractMeshDataInfo = new QJ, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = JJ.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new sJ.e, this.onCollisionPositionChangeObservable = new sJ.e, this.onMaterialChangedObservable = new sJ.e, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.Rg = JJ.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = jJ.b.Red(), this.outlineWidth = .02, this.overlayColor = jJ.b.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.oC = !1, this.ct = !1, this.actionManager = null, this.ellipsoid = new nJ.o(.5, 1, .5), this.ellipsoidOffset = new nJ.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new jJ.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                hY: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new sJ.e, this._onCollisionPositionChange = function(JJ, ZJ) {
                let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                ZJ.subtractToRef(cJ._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, cJ._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), cJ._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > bJ.c.CollisionsEpsilon && cJ.position.addInPlace(cJ._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), eJ && cJ.onCollideObservable.notifyObservers(eJ), cJ.onCollisionPositionChangeObservable.notifyObservers(cJ.position)
              }, eJ = this.rM(), this.layerMask = eJ.defaultRenderableLayerMask, eJ.jsJ(this), this._resyncLightSources(), this._uniformBuffer = new hJ.c(this.rM().TC(), void 0, void 0, ZJ, !this.rM().TC().isWebGPU), this._buildUniformLayout(), eJ.performancePriority) {
              case 2:
                this.ct = !0;
              case 1:
                this.oC = !0, this.Rg = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(JJ) {
            const ZJ = this._uniformBuffer;
            ZJ.pJJ("world", JJ), ZJ.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), ZJ.update()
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
          toString(JJ) {
            let ZJ = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            ZJ += ", # of submeshes: " + (this.TE ? this.TE.length : 0);
            const cJ = this._internalAbstractMeshDataInfo._skeleton;
            return cJ && (ZJ += ", skeleton: " + cJ.name), JJ && (ZJ += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], ZJ += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hY ? "YES" : "NO")), ZJ
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== xJ.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(JJ) {
            let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (ZJ || this.actionManager.isRecursive)) {
              if (!JJ) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(JJ)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(JJ, !1) : null
          }
          _releaseRenderPassId(JJ) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.TE) {
              for (const JJ of this.TE) JJ._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const JJ of this.rM().lights) JJ.isEnabled() && JJ.canAffectMesh(this) && this._lightSources.push(JJ);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(JJ) {
            const ZJ = JJ.isEnabled() && JJ.canAffectMesh(this),
              cJ = this._lightSources.indexOf(JJ);
            let eJ = !1;
            if (-1 === cJ) {
              if (!ZJ) return;
              this._lightSources.push(JJ)
            } else {
              if (ZJ) return;
              eJ = !0, this._lightSources.splice(cJ, 1)
            }
            this._markSubMeshesAsLightDirty(eJ)
          }
          _unBindEffect() {
            for (const JJ of this.TE) JJ.setEffect(null)
          }
          _removeLightSource(JJ, ZJ) {
            const cJ = this._lightSources.indexOf(JJ); - 1 !== cJ && (this._lightSources.splice(cJ, 1), this._markSubMeshesAsLightDirty(ZJ))
          }
          _markSubMeshesAsDirty(JJ) {
            if (this.TE)
              for (const ZJ of this.TE)
                for (let cJ = 0; cJ < ZJ._drawWrappers.length; ++cJ) {
                  const eJ = ZJ._drawWrappers[cJ];
                  eJ && eJ.defines && eJ.defines.markAllAsDirty && JJ(eJ.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((ZJ => ZJ.markAsLightDirty(JJ)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((JJ => JJ.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((JJ => JJ.markAsMiscDirty()))
          }
          jcJ(JJ) {
            return this._currentRenderId = Number.MAX_VALUE, super.jcJ(JJ), this._isDirty = !0, this
          }
          resetDrawCache(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.TE)
              for (const cJ of this.TE) cJ.resetDrawCache(JJ, ZJ)
          }
          get isBlocked() {
            return !1
          }
          getLOD(JJ) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          cnJ() {
            return null
          }
          getVerticesData(JJ) {
            return null
          }
          setVerticesData(JJ, ZJ, cJ, eJ) {
            return this
          }
          updateVerticesData(JJ, ZJ, cJ, eJ) {
            return this
          }
          setIndices(JJ, ZJ) {
            return this
          }
          isVerticesDataPresent(JJ) {
            return !1
          }
          TY() {
            return this._masterMesh ? this._masterMesh.TY() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.TY()
          }
          setBoundingInfo(JJ) {
            return this._boundingInfo = JJ, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(JJ, ZJ, cJ) {
            return this._boundingInfo = new iJ.b(JJ, ZJ, cJ), this._boundingInfo
          }
          normalizeToUnitCube() {
            let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(JJ, ZJ, cJ)
          }
          get useBones() {
            return this.skeleton && this.rM().skeletonsEnabled && this.isVerticesDataPresent(WJ.j.MatricesIndicesKind) && this.isVerticesDataPresent(WJ.j.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(JJ) {}
          _activate(JJ, ZJ) {
            return this._renderId = JJ, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === xJ.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get JY() {
            return !1
          }
          get PnJ() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(JJ, ZJ, cJ) {
            return this.position.addInPlace(this.calcMovePOV(JJ, ZJ, cJ)), this
          }
          calcMovePOV(JJ, ZJ, cJ) {
            const eJ = new nJ.e;
            (this.rotationQuaternion ? this.rotationQuaternion : nJ.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(eJ);
            const sJ = nJ.o.Zero(),
              WJ = this.definedFacingForward ? -1 : 1;
            return nJ.o.TransformCoordinatesFromFloatsToRef(JJ * WJ, ZJ, cJ * WJ, eJ, sJ), sJ
          }
          rotatePOV(JJ, ZJ, cJ) {
            return this.rotation.addInPlace(this.calcRotatePOV(JJ, ZJ, cJ)), this
          }
          calcRotatePOV(JJ, ZJ, cJ) {
            const eJ = this.definedFacingForward ? 1 : -1;
            return new nJ.o(JJ * eJ, ZJ, cJ * eJ)
          }
          _refreshBoundingInfo(JJ, ZJ) {
            if (JJ) {
              const cJ = (0, qJ.h)(JJ, 0, this.getTotalVertices(), ZJ);
              this._boundingInfo ? this._boundingInfo.reConstruct(cJ.minimum, cJ.maximum) : this._boundingInfo = new iJ.b(cJ.minimum, cJ.maximum)
            }
            if (this.TE)
              for (let cJ = 0; cJ < this.TE.length; cJ++) this.TE[cJ].refreshBoundingInfo(JJ);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(JJ) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(JJ.minimum, JJ.maximum) : this._boundingInfo = new iJ.b(JJ.minimum, JJ.maximum), this.TE)
              for (let ZJ = 0; ZJ < this.TE.length; ZJ++) this.TE[ZJ].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(JJ, ZJ, cJ, eJ, sJ, PJ, xJ) {
            ! function(JJ, ZJ, cJ, eJ, sJ, PJ, xJ) {
              const FJ = nJ.k.Jt[0],
                iJ = nJ.k.Matrix[0],
                hJ = nJ.k.Matrix[1],
                SJ = ZJ === WJ.j.NormalKind ? nJ.o.TransformNormalFromFloatsToRef : nJ.o.TransformCoordinatesFromFloatsToRef;
              for (let WJ = 0, RJ = 0; WJ < JJ.length; WJ += 3, RJ += 4) {
                let ZJ, CJ;
                for (iJ.reset(), ZJ = 0; ZJ < 4; ZJ++) CJ = sJ[RJ + ZJ], CJ > 0 && (nJ.e.FromFloat32ArrayToRefScaled(cJ, Math.floor(16 * eJ[RJ + ZJ]), CJ, hJ), iJ.addToSelf(hJ));
                if (PJ && xJ)
                  for (ZJ = 0; ZJ < 4; ZJ++) CJ = xJ[RJ + ZJ], CJ > 0 && (nJ.e.FromFloat32ArrayToRefScaled(cJ, Math.floor(16 * PJ[RJ + ZJ]), CJ, hJ), iJ.addToSelf(hJ));
                SJ(JJ[WJ], JJ[WJ + 1], JJ[WJ + 2], iJ, FJ), FJ.toArray(JJ, WJ)
              }
            }(JJ, ZJ, cJ, eJ, sJ, PJ, xJ)
          }
          _getData(ZJ, cJ) {
            let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WJ.j.PositionKind;
            const sJ = ZJ.cache,
              PJ = JJ => {
                if (sJ) {
                  const ZJ = sJ._vertexData || (sJ._vertexData = {});
                  return ZJ[JJ] || this.copyVerticesData(JJ, ZJ), ZJ[JJ]
                }
                return this.getVerticesData(JJ)
              };
            if (cJ || (cJ = PJ(eJ)), !cJ) return null;
            sJ ? (sJ._outputData ? sJ._outputData.set(cJ) : sJ._outputData = new Float32Array(cJ), cJ = sJ._outputData) : (ZJ.applyMorph && this.morphTargetManager || ZJ.applySkeleton && this.skeleton || ZJ.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (cJ = cJ.slice()), ZJ.applyMorph && this.morphTargetManager && function(JJ, ZJ, cJ) {
              let eJ;
              switch (ZJ) {
                case WJ.j.PositionKind:
                  eJ = JJ => JJ.getPositions();
                  break;
                case WJ.j.NormalKind:
                  eJ = JJ => JJ.getNormals();
                  break;
                case WJ.j.TangentKind:
                  eJ = JJ => JJ.getTangents();
                  break;
                case WJ.j.UVKind:
                  eJ = JJ => JJ.getUVs();
                  break;
                case WJ.j.UV2Kind:
                  eJ = JJ => JJ.getUV2s();
                  break;
                case WJ.j.ColorKind:
                  eJ = JJ => JJ.getColors();
                  break;
                default:
                  return
              }
              for (let sJ = 0; sJ < JJ.length; sJ++) {
                let ZJ = JJ[sJ];
                for (let nJ = 0; nJ < cJ.numTargets; nJ++) {
                  const WJ = cJ.getTarget(nJ),
                    PJ = WJ.influence;
                  if (0 !== PJ) {
                    const cJ = eJ(WJ);
                    cJ && (ZJ += (cJ[sJ] - JJ[sJ]) * PJ)
                  }
                }
                JJ[sJ] = ZJ
              }
            }(cJ, eJ, this.morphTargetManager);
            const xJ = this.bakedVertexAnimationManager;
            let FJ = !1;
            if (ZJ.applyBakedVertexAnimation && xJ?.isEnabled) {
              const JJ = PJ(WJ.j.MatricesIndicesKind),
                sJ = PJ(WJ.j.MatricesWeightsKind);
              if (sJ && JJ) {
                const nJ = this.numBoneInfluencers > 4,
                  iJ = nJ ? PJ(WJ.j.MatricesIndicesExtraKind) : null,
                  hJ = nJ ? PJ(WJ.j.MatricesWeightsExtraKind) : null;
                FJ = vJ(cJ, eJ, xJ, ZJ.bakedVertexAnimationSettings ?? xJ.animationParameters, JJ, sJ, iJ, hJ, this.numBoneInfluencers)
              }
            }
            if (!FJ && ZJ.applySkeleton && this.skeleton) {
              const ZJ = PJ(WJ.j.MatricesIndicesKind),
                sJ = PJ(WJ.j.MatricesWeightsKind);
              if (sJ && ZJ) {
                const nJ = this.numBoneInfluencers > 4,
                  xJ = nJ ? PJ(WJ.j.MatricesIndicesExtraKind) : null,
                  FJ = nJ ? PJ(WJ.j.MatricesWeightsExtraKind) : null,
                  iJ = this.skeleton.getTransformMatrices(this);
                JJ._ApplySkeleton(cJ, eJ, iJ, ZJ, sJ, xJ, FJ)
              }
            }
            if (!1 !== ZJ.updatePositionsArray && eJ === WJ.j.PositionKind) {
              const JJ = this._internalAbstractMeshDataInfo._positions || [],
                ZJ = JJ.length;
              if (JJ.length = cJ.length / 3, ZJ < JJ.length)
                for (let cJ = ZJ; cJ < JJ.length; cJ++) JJ[cJ] = new nJ.o;
              for (let eJ = 0, sJ = 0; eJ < JJ.length; eJ++, sJ += 3) JJ[eJ].VJJ(cJ[sJ], cJ[sJ + 1], cJ[sJ + 2]);
              this._internalAbstractMeshDataInfo._positions = JJ
            }
            return cJ
          }
          getNormalsData() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: JJ,
              applyMorph: ZJ,
              updatePositionsArray: !1
            }, null, WJ.j.NormalKind)
          }
          WU() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: JJ,
              applyMorph: ZJ,
              updatePositionsArray: !1
            }, cJ, WJ.j.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new iJ.b(nJ.o.Zero(), nJ.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(JJ) {
            if (!this.TE) return this;
            const ZJ = this.TE.length;
            for (let cJ = 0; cJ < ZJ; cJ++) {
              const eJ = this.TE[cJ];
              (ZJ > 1 || !eJ.IsGlobal) && eJ.updateBoundingInfo(JJ)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.ct || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(JJ) {
            return this.TY().isInFrustum(JJ, this.cullingStrategy)
          }
          isCompletelyInFrustum(JJ) {
            return this.TY().isCompletelyInFrustum(JJ)
          }
          osJ(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            const eJ = this.TY(),
              sJ = JJ.TY();
            if (eJ.intersects(sJ, ZJ)) return !0;
            if (cJ)
              for (const nJ of this.getChildMeshes())
                if (nJ.osJ(JJ, ZJ, !0)) return !0;
            return !1
          }
          intersectsPoint(JJ) {
            return this.TY().intersectsPoint(JJ)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(JJ) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = JJ
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(JJ) {
            let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const cJ = this.rM().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = cJ.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, cJ.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, JJ, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, ZJ), this
          }
          _collideForSubMesh(JJ, ZJ, cJ) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!JJ._lastColliderWorldVertices || !JJ._lastColliderTransformMatrix.equals(ZJ)) {
              JJ._lastColliderTransformMatrix = ZJ.clone(), JJ._lastColliderWorldVertices = [], JJ._trianglePlanes = [];
              const cJ = JJ.verticesStart,
                eJ = JJ.verticesStart + JJ.verticesCount;
              for (let sJ = cJ; sJ < eJ; sJ++) JJ._lastColliderWorldVertices.push(nJ.o.TransformCoordinates(this._positions[sJ], ZJ))
            }
            return cJ._collide(JJ._trianglePlanes, JJ._lastColliderWorldVertices, this.cnJ(), JJ.indexStart, JJ.indexStart + JJ.indexCount, JJ.verticesStart, !!JJ.et(), this, this._shouldConvertRHS(), 7 === JJ.et()?.fillMode), this
          }
          _processCollisionsForSubMeshes(JJ, ZJ) {
            const cJ = this._scene.getCollidingSubMeshCandidates(this, JJ),
              eJ = cJ.length;
            for (let sJ = 0; sJ < eJ; sJ++) {
              const nJ = cJ.data[sJ];
              eJ > 1 && !nJ._checkCollision(JJ) || this._collideForSubMesh(nJ, ZJ, JJ)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(JJ) {
            if (!this.TY()._checkCollision(JJ)) return this;
            const ZJ = nJ.k.Matrix[0],
              cJ = nJ.k.Matrix[1];
            return nJ.e.ScalingToRef(1 / JJ._radius.x, 1 / JJ._radius.y, 1 / JJ._radius.z, ZJ), this.worldMatrixFromCache.multiplyToRef(ZJ, cJ), this._processCollisionsForSubMeshes(JJ, cJ), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(JJ, ZJ, cJ) {
            let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sJ = arguments.length > 4 ? arguments[4] : void 0,
              WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const PJ = new FJ.b,
              xJ = this.getClassName(),
              iJ = "InstancedLinesMesh" === xJ || "LinesMesh" === xJ || "GreasedLineMesh" === xJ ? this.intersectionThreshold : 0,
              hJ = this.TY();
            if (!this.TE) return PJ;
            if (!WJ && (!JJ.intersectsSphere(hJ.MsJ, iJ) || !JJ.intersectsBox(hJ.boundingBox, iJ))) return PJ;
            if (eJ) return PJ.hit = !WJ, PJ.pickedMesh = WJ ? null : this, PJ.distance = WJ ? 0 : nJ.o.Distance(JJ.origin, hJ.MsJ.center), PJ.subMeshId = 0, PJ;
            if (!this._generatePointsArray()) return PJ;
            let SJ = null;
            const RJ = this._scene.getIntersectingSubMeshCandidates(this, JJ),
              CJ = RJ.length;
            let tJ = !1;
            for (let nJ = 0; nJ < CJ; nJ++) {
              const JJ = RJ.data[nJ].et();
              if (JJ && (7 == JJ.fillMode || 0 == JJ.fillMode || 1 == JJ.fillMode || 2 == JJ.fillMode || 4 == JJ.fillMode)) {
                tJ = !0;
                break
              }
            }
            if (!tJ) return PJ.hit = !0, PJ.pickedMesh = this, PJ.distance = nJ.o.Distance(JJ.origin, hJ.MsJ.center), PJ.subMeshId = -1, PJ;
            for (let nJ = 0; nJ < CJ; nJ++) {
              const eJ = RJ.data[nJ];
              if (CJ > 1 && !WJ && !eJ.canIntersects(JJ)) continue;
              const sJ = eJ.intersects(JJ, this._positions, this.cnJ(), ZJ, cJ);
              if (sJ && (ZJ || !SJ || sJ.distance < SJ.distance) && (SJ = sJ, SJ.subMeshId = eJ._id, SJ._internalSubMeshId = nJ, ZJ)) break
            }
            if (SJ) {
              const ZJ = sJ ?? this.getWorldMatrix(),
                cJ = nJ.k.Jt[0],
                eJ = nJ.k.Jt[1];
              nJ.o.TransformCoordinatesToRef(JJ.origin, ZJ, cJ), JJ.direction.scaleToRef(SJ.distance, eJ);
              const WJ = nJ.o.TransformNormal(eJ, ZJ).addInPlace(cJ);
              return PJ.hit = !0, PJ.distance = nJ.o.Distance(cJ, WJ), PJ.pickedPoint = WJ, PJ.pickedMesh = this, PJ.bu = SJ.bu || 0, PJ.bv = SJ.bv || 0, PJ.subMeshFaceId = SJ.faceId, PJ.faceId = SJ.faceId + RJ.data[SJ._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), PJ.subMeshId = SJ.subMeshId, PJ
            }
            return PJ
          }
          clone(JJ, ZJ, cJ) {
            return null
          }
          releaseSubMeshes() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.TE)
              for (; this.TE.length;) this.TE[0].dispose(JJ);
            else this.TE = [];
            return this
          }
          dispose(JJ) {
            let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const eJ = this.rM();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), eJ.freeActiveMeshes(), eJ.freeRenderingGroups(), eJ.renderingManager.maintainStateBetweenFrames && eJ.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((JJ => JJ !== this && JJ.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), ZJ = 0; ZJ < this._intersectionsInProgress.length; ZJ++) {
              const JJ = this._intersectionsInProgress[ZJ],
                cJ = JJ._intersectionsInProgress.indexOf(this);
              JJ._intersectionsInProgress.splice(cJ, 1)
            }
            this._intersectionsInProgress.length = 0;
            const sJ = eJ.lights;
            for (const WJ of sJ) {
              let JJ = WJ.includedOnlyMeshes.indexOf(this); - 1 !== JJ && WJ.includedOnlyMeshes.splice(JJ, 1), JJ = WJ.excludedMeshes.indexOf(this), -1 !== JJ && WJ.excludedMeshes.splice(JJ, 1);
              const ZJ = WJ.getShadowGenerators();
              if (ZJ) {
                const cJ = ZJ.values();
                for (let ZJ = cJ.next(); !0 !== ZJ.done; ZJ = cJ.next()) {
                  const cJ = ZJ.value.getShadowMap();
                  cJ && cJ.renderList && (JJ = cJ.renderList.indexOf(this), -1 !== JJ && cJ.renderList.splice(JJ, 1))
                }
              }
            }
            this.releaseSubMeshes(eJ._isDisposing);
            const nJ = eJ.TC();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, nJ.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), nJ.wipeCaches(), eJ.pY(this), this._parentContainer) {
              const JJ = this._parentContainer.meshes.indexOf(this);
              JJ > -1 && this._parentContainer.meshes.splice(JJ, 1), this._parentContainer = null
            }
            if (cJ && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !JJ)
              for (ZJ = 0; ZJ < eJ.ZH.length; ZJ++) eJ.ZH[ZJ].emitter === this && (eJ.ZH[ZJ].dispose(), ZJ--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(JJ, cJ)
          }
          _initFacetData() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            JJ.facetNormals || (JJ.facetNormals = []), JJ.facetPositions || (JJ.facetPositions = []), JJ.facetPartitioning || (JJ.facetPartitioning = new Array), JJ.facetNb = this.cnJ().length / 3 | 0, JJ.partitioningSubdivisions = JJ.partitioningSubdivisions ? JJ.partitioningSubdivisions : 10, JJ.partitioningBBoxRatio = JJ.partitioningBBoxRatio ? JJ.partitioningBBoxRatio : 1.01;
            for (let ZJ = 0; ZJ < JJ.facetNb; ZJ++) JJ.facetNormals[ZJ] = nJ.o.Zero(), JJ.facetPositions[ZJ] = nJ.o.Zero();
            return JJ.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            JJ.facetDataEnabled || this._initFacetData();
            const ZJ = this.getVerticesData(WJ.j.PositionKind),
              cJ = this.cnJ(),
              eJ = this.getVerticesData(WJ.j.NormalKind)?.slice(),
              sJ = this.TY();
            if (JJ.facetDepthSort && !JJ.facetDepthSortEnabled) {
              if (JJ.facetDepthSortEnabled = !0, cJ instanceof Uint16Array) JJ.depthSortedIndices = new Uint16Array(cJ);
              else if (cJ instanceof Uint32Array) JJ.depthSortedIndices = new Uint32Array(cJ);
              else {
                let ZJ = !1;
                for (let JJ = 0; JJ < cJ.length; JJ++)
                  if (cJ[JJ] > 65535) {
                    ZJ = !0;
                    break
                  } JJ.depthSortedIndices = ZJ ? new Uint32Array(cJ) : new Uint16Array(cJ)
              }
              if (JJ.facetDepthSortFunction = function(JJ, ZJ) {
                  return ZJ.sqDistance - JJ.sqDistance
                }, !JJ.facetDepthSortFrom) {
                const ZJ = this.rM().activeCamera;
                JJ.facetDepthSortFrom = ZJ ? ZJ.position : nJ.o.Zero()
              }
              JJ.depthSortedFacets = [];
              for (let ZJ = 0; ZJ < JJ.facetNb; ZJ++) {
                const cJ = {
                  ind: 3 * ZJ,
                  sqDistance: 0
                };
                JJ.depthSortedFacets.push(cJ)
              }
              JJ.invertedMatrix = nJ.e.Identity(), JJ.facetDepthSortOrigin = nJ.o.Zero()
            }
            JJ.bbSize.x = sJ.maximum.x - sJ.minimum.x > IJ.b ? sJ.maximum.x - sJ.minimum.x : IJ.b, JJ.bbSize.y = sJ.maximum.y - sJ.minimum.y > IJ.b ? sJ.maximum.y - sJ.minimum.y : IJ.b, JJ.bbSize.z = sJ.maximum.z - sJ.minimum.z > IJ.b ? sJ.maximum.z - sJ.minimum.z : IJ.b;
            let xJ = JJ.bbSize.x > JJ.bbSize.y ? JJ.bbSize.x : JJ.bbSize.y;
            if (xJ = xJ > JJ.bbSize.z ? xJ : JJ.bbSize.z, JJ.subDiv.max = JJ.partitioningSubdivisions, JJ.subDiv.X = Math.floor(JJ.subDiv.max * JJ.bbSize.x / xJ), JJ.subDiv.Y = Math.floor(JJ.subDiv.max * JJ.bbSize.y / xJ), JJ.subDiv.Z = Math.floor(JJ.subDiv.max * JJ.bbSize.z / xJ), JJ.subDiv.X = JJ.subDiv.X < 1 ? 1 : JJ.subDiv.X, JJ.subDiv.Y = JJ.subDiv.Y < 1 ? 1 : JJ.subDiv.Y, JJ.subDiv.Z = JJ.subDiv.Z < 1 ? 1 : JJ.subDiv.Z, JJ.facetParameters.facetNormals = this.getFacetLocalNormals(), JJ.facetParameters.facetPositions = this.getFacetLocalPositions(), JJ.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), JJ.facetParameters.bInfo = sJ, JJ.facetParameters.bbSize = JJ.bbSize, JJ.facetParameters.subDiv = JJ.subDiv, JJ.facetParameters.ratio = this.partitioningBBoxRatio, JJ.facetParameters.depthSort = JJ.facetDepthSort, JJ.facetDepthSort && JJ.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(JJ.invertedMatrix), nJ.o.TransformCoordinatesToRef(JJ.facetDepthSortFrom, JJ.invertedMatrix, JJ.facetDepthSortOrigin), JJ.facetParameters.distanceTo = JJ.facetDepthSortOrigin), JJ.facetParameters.depthSortedFacets = JJ.depthSortedFacets, eJ && PJ.b.ComputeNormals(ZJ, cJ, eJ, JJ.facetParameters), JJ.facetDepthSort && JJ.facetDepthSortEnabled) {
              JJ.depthSortedFacets.sort(JJ.facetDepthSortFunction);
              const ZJ = JJ.depthSortedIndices.length / 3 | 0;
              for (let eJ = 0; eJ < ZJ; eJ++) {
                const ZJ = JJ.depthSortedFacets[eJ].ind;
                JJ.depthSortedIndices[3 * eJ] = cJ[ZJ], JJ.depthSortedIndices[3 * eJ + 1] = cJ[ZJ + 1], JJ.depthSortedIndices[3 * eJ + 2] = cJ[ZJ + 2]
              }
              this.updateIndices(JJ.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            return JJ.facetNormals || this.updateFacetData(), JJ.facetNormals
          }
          getFacetLocalPositions() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            return JJ.facetPositions || this.updateFacetData(), JJ.facetPositions
          }
          getFacetLocalPartitioning() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            return JJ.facetPartitioning || this.updateFacetData(), JJ.facetPartitioning
          }
          getFacetPosition(JJ) {
            const ZJ = nJ.o.Zero();
            return this.getFacetPositionToRef(JJ, ZJ), ZJ
          }
          getFacetPositionToRef(JJ, ZJ) {
            const cJ = this.getFacetLocalPositions()[JJ],
              eJ = this.getWorldMatrix();
            return nJ.o.TransformCoordinatesToRef(cJ, eJ, ZJ), this
          }
          getFacetNormal(JJ) {
            const ZJ = nJ.o.Zero();
            return this.getFacetNormalToRef(JJ, ZJ), ZJ
          }
          getFacetNormalToRef(JJ, ZJ) {
            const cJ = this.getFacetLocalNormals()[JJ];
            return nJ.o.TransformNormalToRef(cJ, this.getWorldMatrix(), ZJ), this
          }
          getFacetsAtLocalCoordinates(JJ, ZJ, cJ) {
            const eJ = this.TY(),
              sJ = this._internalAbstractMeshDataInfo._facetData,
              nJ = Math.floor((JJ - eJ.minimum.x * sJ.partitioningBBoxRatio) * sJ.subDiv.X * sJ.partitioningBBoxRatio / sJ.bbSize.x),
              WJ = Math.floor((ZJ - eJ.minimum.y * sJ.partitioningBBoxRatio) * sJ.subDiv.Y * sJ.partitioningBBoxRatio / sJ.bbSize.y),
              PJ = Math.floor((cJ - eJ.minimum.z * sJ.partitioningBBoxRatio) * sJ.subDiv.Z * sJ.partitioningBBoxRatio / sJ.bbSize.z);
            return nJ < 0 || nJ > sJ.subDiv.max || WJ < 0 || WJ > sJ.subDiv.max || PJ < 0 || PJ > sJ.subDiv.max ? null : sJ.facetPartitioning[nJ + sJ.subDiv.max * WJ + sJ.subDiv.max * sJ.subDiv.max * PJ]
          }
          getClosestFacetAtCoordinates(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const PJ = this.getWorldMatrix(),
              xJ = nJ.k.Matrix[5];
            PJ.invertToRef(xJ);
            const FJ = nJ.k.Jt[8];
            nJ.o.TransformCoordinatesFromFloatsToRef(JJ, ZJ, cJ, xJ, FJ);
            const iJ = this.getClosestFacetAtLocalCoordinates(FJ.x, FJ.y, FJ.z, eJ, sJ, WJ);
            return eJ && nJ.o.TransformCoordinatesFromFloatsToRef(eJ.x, eJ.y, eJ.z, PJ, eJ), iJ
          }
          getClosestFacetAtLocalCoordinates(JJ, ZJ, cJ, eJ) {
            let sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              RJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              CJ = null;
            const tJ = this.getFacetLocalPositions(),
              gJ = this.getFacetLocalNormals(),
              pJ = this.getFacetsAtLocalCoordinates(JJ, ZJ, cJ);
            if (!pJ) return null;
            let qJ, jJ, IJ, wJ, LJ = Number.MAX_VALUE;
            for (let AJ = 0; AJ < pJ.length; AJ++) jJ = pJ[AJ], IJ = gJ[jJ], wJ = tJ[jJ], PJ = (JJ - wJ.x) * IJ.x + (ZJ - wJ.y) * IJ.y + (cJ - wJ.z) * IJ.z, (!SJ || SJ && RJ && PJ >= 0 || SJ && !RJ && PJ <= 0) && (PJ = IJ.x * wJ.x + IJ.y * wJ.y + IJ.z * wJ.z, xJ = -(IJ.x * JJ + IJ.y * ZJ + IJ.z * cJ - PJ) / (IJ.x * IJ.x + IJ.y * IJ.y + IJ.z * IJ.z), FJ = JJ + IJ.x * xJ, iJ = ZJ + IJ.y * xJ, hJ = cJ + IJ.z * xJ, sJ = FJ - JJ, nJ = iJ - ZJ, WJ = hJ - cJ, qJ = sJ * sJ + nJ * nJ + WJ * WJ, qJ < LJ && (LJ = qJ, CJ = jJ, eJ && (eJ.x = FJ, eJ.y = iJ, eJ.z = hJ)));
            return CJ
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const JJ = this._internalAbstractMeshDataInfo._facetData;
            return JJ.facetDataEnabled && (JJ.facetDataEnabled = !1, JJ.facetPositions = [], JJ.facetNormals = [], JJ.facetPartitioning = new Array, JJ.facetParameters = {}, JJ.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(JJ, ZJ) {
            return this
          }
          createNormals(JJ) {
            const ZJ = this.getVerticesData(WJ.j.PositionKind),
              cJ = this.cnJ();
            let eJ;
            return eJ = this.isVerticesDataPresent(WJ.j.NormalKind) ? this.getVerticesData(WJ.j.NormalKind) : [], PJ.b.ComputeNormals(ZJ, cJ, eJ, {
              useRightHandedSystem: this.rM().useRightHandedSystem
            }), this.setVerticesData(WJ.j.NormalKind, eJ, JJ), this
          }
          async optimizeIndicesAsync() {
            const JJ = this.cnJ();
            if (!JJ) return this;
            const {
              OptimizeIndices: ZJ
            } = await cJ.e(670).then((() => cJ(55187)));
            return ZJ(JJ), this.setIndices(JJ, this.getTotalVertices()), this
          }
          alignWithNormal(JJ, ZJ) {
            ZJ || (ZJ = wJ.c.Y);
            const cJ = nJ.k.Jt[0],
              eJ = nJ.k.Jt[1];
            return nJ.o.CrossToRef(ZJ, JJ, eJ), nJ.o.CrossToRef(JJ, eJ, cJ), this.rotationQuaternion ? nJ.f.RotationQuaternionFromAxisToRef(cJ, JJ, eJ, this.rotationQuaternion) : nJ.o.RotationFromAxisToRef(cJ, JJ, eJ, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, gJ.h)("EdgesRenderer")
          }
          enableEdgesRendering(JJ, ZJ, cJ) {
            throw (0, gJ.h)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.ZH.filter((JJ => JJ.emitter === this))
          }
        }, (() => {
          const cJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(SJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [AJ.g.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, eJ.h)(JJ, null, ZJ, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: JJ => "_ApplySkeleton" in JJ,
              get: JJ => JJ._ApplySkeleton
            },
            metadata: cJ
          }, null, RJ), cJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cJ
          })
        })(), JJ.OCCLUSION_TYPE_NONE = ((0, eJ.i)(JJ, RJ), 0), JJ.OCCLUSION_TYPE_OPTIMISTIC = 1, JJ.OCCLUSION_TYPE_STRICT = 2, JJ.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, JJ.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, JJ.CULLINGSTRATEGY_STANDARD = 0, JJ.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, JJ.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, JJ.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, JJ.DefaultIsPickable = !0, JJ
      })(),
      GJ = !1;

    function kJ() {
      GJ || (GJ = !0, (0, EJ.f)("BABYLON.AbstractMesh", VJ))
    }(RJ = VJ.prototype).createOrUpdateSubmeshesOctree ?? (RJ.createOrUpdateSubmeshesOctree = (0, gJ.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (CJ = VJ.prototype).getPhysicsImpostor ?? (CJ.getPhysicsImpostor = (0, gJ.g)("AbstractMesh", "getPhysicsImpostor")), (tJ = VJ.prototype).setPhysicsLinkWith ?? (tJ.setPhysicsLinkWith = (0, gJ.g)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(VJ.prototype, "occlusionRetryCount") || Object.defineProperty(VJ.prototype, "occlusionRetryCount", (0, gJ.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(VJ.prototype, "occlusionType") || Object.defineProperty(VJ.prototype, "occlusionType", (0, gJ.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(VJ.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(VJ.prototype, "occlusionQueryAlgorithmType", (0, gJ.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(VJ.prototype, "isOccluded") || Object.defineProperty(VJ.prototype, "isOccluded", (0, gJ.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(VJ.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(VJ.prototype, "isOcclusionQueryInProgress", (0, gJ.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(VJ.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(VJ.prototype, "forceRenderingWhenOccluded", (0, gJ.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(VJ.prototype, "occlusionForRenderPassId") || Object.defineProperty(VJ.prototype, "occlusionForRenderPassId", (0, gJ.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(VJ.prototype, "decalMap") || Object.defineProperty(VJ.prototype, "decalMap", (0, gJ.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(VJ.prototype, "mY") || Object.defineProperty(VJ.prototype, "mY", (0, gJ.f)("AbstractMesh", "mY")), Object.getOwnPropertyDescriptor(VJ.prototype, "physicsImpostor") || Object.defineProperty(VJ.prototype, "physicsImpostor", (0, gJ.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(VJ.prototype, "showBoundingBox") || Object.defineProperty(VJ.prototype, "showBoundingBox", (0, gJ.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(VJ.prototype, "edgesRenderer") || Object.defineProperty(VJ.prototype, "edgesRenderer", (0, gJ.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(VJ.prototype, "renderOutline") || Object.defineProperty(VJ.prototype, "renderOutline", (0, gJ.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(VJ.prototype, "renderOverlay") || Object.defineProperty(VJ.prototype, "renderOverlay", (0, gJ.f)("AbstractMesh", "renderOverlay"))
  },
  42381: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => pJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38702),
      nJ = cJ(42377),
      WJ = cJ(42085),
      PJ = cJ(42248),
      xJ = cJ(42388),
      FJ = cJ(42261),
      iJ = cJ(42042),
      hJ = cJ(40256),
      SJ = cJ(41976),
      RJ = cJ(42277),
      CJ = cJ(38604),
      tJ = cJ(42397),
      gJ = cJ(42014);
    class pJ {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(JJ) {
        this._boundingBias ? this._boundingBias.yV(JJ) : this._boundingBias = JJ.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(JJ) {
        const ZJ = new pJ(pJ.RandomId(), JJ.rM());
        return ZJ.applyToMesh(JJ), ZJ
      }
      get meshes() {
        return this._meshes
      }
      constructor(JJ, ZJ, cJ) {
        let sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new eJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new eJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = ZJ || CJ.d.LastCreatedScene, this._scene && (this.id = JJ, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.TC(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = sJ, null !== WJ && (this._totalVertices = WJ), cJ ? this.setAllVerticesData(cJ, sJ) : null === WJ && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), nJ && (this.applyToMesh(nJ), nJ.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      rM() {
        return this._scene
      }
      TC() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let JJ = 0; JJ < this._meshes.length; JJ++)
          if (!this._meshes[JJ].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const JJ = new Set;
        for (const ZJ in this._vertexBuffers) JJ.add(this._vertexBuffers[ZJ].getWrapperBuffer());
        JJ.forEach((JJ => {
          JJ._rebuild()
        }))
      }
      setAllVerticesData(JJ, ZJ) {
        JJ.applyToGeometry(this, ZJ), this._notifyUpdate()
      }
      setVerticesData(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        cJ && Array.isArray(ZJ) && (ZJ = new Float32Array(ZJ));
        const sJ = new WJ.j(this._engine, ZJ, JJ, {
          updatable: cJ,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: eJ,
          label: "Geometry_" + this.id + "_" + JJ
        });
        this.setVerticesBuffer(sJ)
      }
      removeVerticesData(JJ) {
        this._vertexBuffers[JJ] && (this._vertexBuffers[JJ].dispose(), delete this._vertexBuffers[JJ]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const sJ = JJ.getKind();
        this._vertexBuffers[sJ] && cJ && this._vertexBuffers[sJ].dispose(), JJ._buffer && JJ._ownsBuffer && JJ._buffer._increaseReferences(), this._vertexBuffers[sJ] = JJ;
        const nJ = this._meshes,
          PJ = nJ.length;
        if (sJ === WJ.j.PositionKind) {
          this._totalVertices = ZJ ?? JJ._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : JJ.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const cJ = this._extend && this._extend.minimum || new eJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            sJ = this._extend && this._extend.maximum || new eJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let JJ = 0; JJ < PJ; JJ++) {
            const ZJ = nJ[JJ];
            ZJ.buildBoundingInfo(cJ, sJ), ZJ._createGlobalSubMesh(ZJ.isUnIndexed), ZJ.computeWorldMatrix(!0), ZJ.synchronizeInstances()
          }
        }
        this._notifyUpdate(sJ)
      }
      updateVerticesDataDirectly(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sJ = this.getVertexBuffer(JJ);
        sJ && (sJ.updateDirectly(ZJ, cJ, eJ), this._notifyUpdate(JJ))
      }
      updateVerticesData(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this.getVertexBuffer(JJ);
        eJ && (eJ.update(ZJ), JJ === WJ.j.PositionKind && this._updateBoundingInfo(cJ, ZJ), this._notifyUpdate(JJ))
      }
      _updateBoundingInfo(JJ, ZJ) {
        if (JJ && this._updateExtend(ZJ), this._resetPointsArrayCache(), JJ) {
          const JJ = this._meshes;
          for (const ZJ of JJ) {
            ZJ.hasBoundingInfo ? ZJ.TY().reConstruct(this._extend.minimum, this._extend.maximum) : ZJ.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const JJ = ZJ.TE;
            for (const ZJ of JJ) ZJ.refreshBoundingInfo()
          }
        }
      }
      _bind(JJ, ZJ, cJ, eJ) {
        if (!JJ) return;
        void 0 === ZJ && (ZJ = this._indexBuffer);
        const sJ = this.getVertexBuffers();
        if (!sJ) return;
        if (ZJ != this._indexBuffer || !this._vertexArrayObjects && !eJ) return void this._engine.bindBuffers(sJ, ZJ, JJ, cJ);
        const nJ = eJ || this._vertexArrayObjects,
          WJ = this._engine;
        nJ[JJ.key] || (nJ[JJ.key] = WJ.recordVertexArrayObject(sJ, ZJ, JJ, cJ)), WJ.bindVertexArrayObject(nJ[JJ.key], ZJ)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(JJ, ZJ, cJ) {
        const eJ = this.getVertexBuffer(JJ);
        return eJ ? eJ.getFloatData(this._totalVertices, cJ || ZJ && 1 !== this._meshes.length) : null
      }
      copyVerticesData(JJ, ZJ) {
        const cJ = this.getVertexBuffer(JJ);
        if (!cJ) return;
        ZJ[JJ] || (ZJ[JJ] = new Float32Array(this._totalVertices * cJ.getSize()));
        const eJ = cJ.getData();
        eJ && (0, gJ.d)(eJ, cJ.getSize(), cJ.type, cJ.byteOffset, cJ.byteStride, cJ.normalized, this._totalVertices, ZJ[JJ])
      }
      isVertexBufferUpdatable(JJ) {
        const ZJ = this._vertexBuffers[JJ];
        return !!ZJ && ZJ.isUpdatable()
      }
      getVertexBuffer(JJ) {
        return this.isReady() ? this._vertexBuffers[JJ] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(JJ) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[JJ] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(JJ)
      }
      getVerticesDataKinds() {
        const JJ = [];
        let ZJ;
        if (!this._vertexBuffers && this._delayInfo)
          for (ZJ in this._delayInfo) JJ.push(ZJ);
        else
          for (ZJ in this._vertexBuffers) JJ.push(ZJ);
        return JJ
      }
      updateIndices(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const eJ = JJ.length !== this._indices.length;
            if (cJ || (this._indices = JJ.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, JJ, ZJ), eJ)
              for (const JJ of this._meshes) JJ._createGlobalSubMesh(!0)
          } else this.setIndices(JJ, null, !0)
      }
      setIndexBuffer(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = JJ, this._totalVertices = ZJ, this._totalIndices = cJ, JJ.is32Bits = null === eJ ? ZJ > 65535 : eJ;
        for (const sJ of this._meshes) sJ._createGlobalSubMesh(!0), sJ.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = JJ, this._indexBufferIsUpdatable = cJ, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, cJ, "Geometry_" + this.id + "_IndexBuffer")), void 0 != ZJ && (this._totalVertices = ZJ);
        for (const sJ of this._meshes) sJ._createGlobalSubMesh(!eJ), sJ.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      cnJ(JJ, ZJ) {
        if (!this.isReady()) return null;
        const cJ = this._indices;
        return ZJ || JJ && 1 !== this._meshes.length ? cJ.slice() : cJ
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        JJ && this._vertexArrayObjects && this._vertexArrayObjects[JJ.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[JJ.key]), delete this._vertexArrayObjects[JJ.key])
      }
      releaseForMesh(JJ, ZJ) {
        const cJ = this._meshes,
          eJ = cJ.indexOf(JJ); - 1 !== eJ && (cJ.splice(eJ, 1), this._vertexArrayObjects && JJ._invalidateInstanceVertexArrayObject(), JJ._geometry = null, 0 === cJ.length && ZJ && this.dispose())
      }
      applyToMesh(JJ) {
        if (JJ._geometry === this) return;
        const ZJ = JJ._geometry;
        ZJ && ZJ.releaseForMesh(JJ), this._vertexArrayObjects && JJ._invalidateInstanceVertexArrayObject();
        const cJ = this._meshes;
        JJ._geometry = this, JJ._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), cJ.push(JJ), this.isReady() ? this._applyToMesh(JJ) : this._boundingInfo && JJ.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!JJ && (JJ = this.getVerticesData(WJ.j.PositionKind), !JJ)) return;
          this._extend = (0, RJ.h)(JJ, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(JJ) {
        for (const ZJ in this._vertexBuffers) {
          const cJ = this._vertexBuffers[ZJ];
          cJ._buffer.getBuffer() || cJ.create(), ZJ === WJ.j.PositionKind && (this._extend || this._updateExtend(), JJ.buildBoundingInfo(this._extend.minimum, this._extend.maximum), JJ._createGlobalSubMesh(JJ.isUnIndexed), JJ._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), JJ._syncGeometryWithMorphTargetManager(), JJ.synchronizeInstances()
      }
      _notifyUpdate(JJ) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, JJ), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const ZJ of this._meshes) ZJ._markSubMeshesAsAttributesDirty()
      }
      load(JJ, ZJ) {
        2 !== this.delayLoadState && (this.isReady() ? ZJ && ZJ() : (this.delayLoadState = 2, this._queueLoad(JJ, ZJ)))
      }
      _queueLoad(JJ, ZJ) {
        this.delayLoadingFile && (JJ.addPendingData(this), (async () => {
          try {
            const cJ = await JJ._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void JJ.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(cJ), this), this.delayLoadState = 1, this._delayInfo = [], JJ.removePendingData(this);
            const eJ = this._meshes,
              sJ = eJ.length;
            for (let JJ = 0; JJ < sJ; JJ++) this._applyToMesh(eJ[JJ]);
            ZJ && ZJ()
          } catch (cJ) {
            JJ.removePendingData(this), JJ.uH || hJ.b.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${cJ}`)
          }
        })())
      }
      toLeftHanded() {
        const JJ = this.cnJ(!1);
        if (null != JJ && JJ.length > 0) {
          for (let ZJ = 0; ZJ < JJ.length; ZJ += 3) {
            const cJ = JJ[ZJ + 0];
            JJ[ZJ + 0] = JJ[ZJ + 2], JJ[ZJ + 2] = cJ
          }
          this.setIndices(JJ)
        }
        const ZJ = this.getVerticesData(WJ.j.PositionKind, !1);
        if (null != ZJ && ZJ.length > 0) {
          for (let JJ = 0; JJ < ZJ.length; JJ += 3) ZJ[JJ + 2] = -ZJ[JJ + 2];
          this.setVerticesData(WJ.j.PositionKind, ZJ, !1)
        }
        const cJ = this.getVerticesData(WJ.j.NormalKind, !1);
        if (null != cJ && cJ.length > 0) {
          for (let JJ = 0; JJ < cJ.length; JJ += 3) cJ[JJ + 2] = -cJ[JJ + 2];
          this.setVerticesData(WJ.j.NormalKind, cJ, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const JJ = this.getVerticesData(WJ.j.PositionKind);
        if (!JJ || 0 === JJ.length) return !1;
        for (let ZJ = 3 * this._positionsCache.length, cJ = this._positionsCache.length; ZJ < JJ.length; ZJ += 3, ++cJ) this._positionsCache[cJ] = eJ.o.FromArray(JJ, ZJ);
        for (let ZJ = 0, cJ = 0; ZJ < JJ.length; ZJ += 3, ++cJ) this._positionsCache[cJ].set(JJ[0 + ZJ], JJ[1 + ZJ], JJ[2 + ZJ]);
        return this._positionsCache.length = JJ.length / 3, this._positions = this._positionsCache, !0
      }
      uH() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const cJ in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[cJ]);
          this._vertexArrayObjects = {};
          const JJ = this._meshes,
            ZJ = JJ.length;
          for (let cJ = 0; cJ < ZJ; cJ++) JJ[cJ]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const JJ = this._meshes,
          ZJ = JJ.length;
        let cJ;
        for (cJ = 0; cJ < ZJ; cJ++) this.releaseForMesh(JJ[cJ]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const eJ in this._vertexBuffers) this._vertexBuffers[eJ].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const JJ = this._parentContainer.geometries.indexOf(this);
          JJ > -1 && this._parentContainer.geometries.splice(JJ, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(JJ) {
        const ZJ = new pJ(JJ, this._scene),
          cJ = this.cnJ(void 0, !0);
        cJ && ZJ.setIndices(cJ);
        let eJ, sJ = !1;
        for (eJ in this._vertexBuffers) {
          const JJ = this.getVertexBuffer(eJ),
            cJ = JJ.getData();
          if (!cJ) continue;
          const nJ = JJ.isUpdatable(),
            PJ = JJ.getSize(),
            {
              type: xJ,
              byteOffset: FJ,
              byteStride: iJ,
              normalized: hJ
            } = JJ;
          sJ = sJ || nJ;
          let SJ = this._totalVertices;
          if (JJ.getIsInstanced()) {
            let JJ;
            JJ = cJ instanceof Array ? 4 * cJ.length : cJ.byteLength, SJ = JJ / iJ
          }
          const RJ = (0, gJ.n)(cJ, PJ, xJ, FJ, iJ, SJ, !0),
            CJ = new WJ.j(this._engine, RJ, eJ, {
              updatable: nJ,
              useBytes: !1,
              stride: PJ,
              size: PJ,
              offset: 0,
              type: xJ,
              normalized: hJ,
              takeBufferOwnership: !0,
              instanced: JJ.getIsInstanced()
            });
          ZJ.setVerticesBuffer(CJ, SJ)
        }
        for (eJ in ZJ._updatable = sJ, ZJ.delayLoadState = this.delayLoadState, ZJ.delayLoadingFile = this.delayLoadingFile, ZJ._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) ZJ._delayInfo = ZJ._delayInfo || [], ZJ._delayInfo.push(eJ);
        return ZJ._boundingInfo = new FJ.b(this._extend.minimum, this._extend.maximum), ZJ
      }
      serialize() {
        const JJ = {};
        return JJ.id = this.id, JJ.uniqueId = this.uniqueId, JJ.updatable = this._updatable, SJ.e && SJ.e.HasTags(this) && (JJ.tags = SJ.e.GetTags(this)), JJ
      }
      _toNumberArray(JJ) {
        return Array.isArray(JJ) ? JJ : Array.prototype.slice.call(JJ)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const JJ in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, JJ) && (this._vertexBuffers[JJ]._buffer._data = null)
      }
      serializeVerticeData() {
        const JJ = this.serialize();
        return this.isVerticesDataPresent(WJ.j.PositionKind) && (JJ.positions = this._toNumberArray(this.getVerticesData(WJ.j.PositionKind)), this.isVertexBufferUpdatable(WJ.j.PositionKind) && (JJ.positionsUpdatable = !0)), this.isVerticesDataPresent(WJ.j.NormalKind) && (JJ.normals = this._toNumberArray(this.getVerticesData(WJ.j.NormalKind)), this.isVertexBufferUpdatable(WJ.j.NormalKind) && (JJ.normalsUpdatable = !0)), this.isVerticesDataPresent(WJ.j.TangentKind) && (JJ.tangents = this._toNumberArray(this.getVerticesData(WJ.j.TangentKind)), this.isVertexBufferUpdatable(WJ.j.TangentKind) && (JJ.tangentsUpdatable = !0)), this.isVerticesDataPresent(WJ.j.UVKind) && (JJ.uvs = this._toNumberArray(this.getVerticesData(WJ.j.UVKind)), this.isVertexBufferUpdatable(WJ.j.UVKind) && (JJ.uvsUpdatable = !0)), this.isVerticesDataPresent(WJ.j.UV2Kind) && (JJ.uvs2 = this._toNumberArray(this.getVerticesData(WJ.j.UV2Kind)), this.isVertexBufferUpdatable(WJ.j.UV2Kind) && (JJ.uvs2Updatable = !0)), this.isVerticesDataPresent(WJ.j.UV3Kind) && (JJ.uvs3 = this._toNumberArray(this.getVerticesData(WJ.j.UV3Kind)), this.isVertexBufferUpdatable(WJ.j.UV3Kind) && (JJ.uvs3Updatable = !0)), this.isVerticesDataPresent(WJ.j.UV4Kind) && (JJ.uvs4 = this._toNumberArray(this.getVerticesData(WJ.j.UV4Kind)), this.isVertexBufferUpdatable(WJ.j.UV4Kind) && (JJ.uvs4Updatable = !0)), this.isVerticesDataPresent(WJ.j.UV5Kind) && (JJ.uvs5 = this._toNumberArray(this.getVerticesData(WJ.j.UV5Kind)), this.isVertexBufferUpdatable(WJ.j.UV5Kind) && (JJ.uvs5Updatable = !0)), this.isVerticesDataPresent(WJ.j.UV6Kind) && (JJ.uvs6 = this._toNumberArray(this.getVerticesData(WJ.j.UV6Kind)), this.isVertexBufferUpdatable(WJ.j.UV6Kind) && (JJ.uvs6Updatable = !0)), this.isVerticesDataPresent(WJ.j.ColorKind) && (JJ.colors = this._toNumberArray(this.getVerticesData(WJ.j.ColorKind)), this.isVertexBufferUpdatable(WJ.j.ColorKind) && (JJ.colorsUpdatable = !0)), this.isVerticesDataPresent(WJ.j.MatricesIndicesKind) && (JJ.matricesIndices = this._toNumberArray(this.getVerticesData(WJ.j.MatricesIndicesKind)), JJ.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(WJ.j.MatricesIndicesKind) && (JJ.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(WJ.j.MatricesWeightsKind) && (JJ.matricesWeights = this._toNumberArray(this.getVerticesData(WJ.j.MatricesWeightsKind)), this.isVertexBufferUpdatable(WJ.j.MatricesWeightsKind) && (JJ.matricesWeightsUpdatable = !0)), JJ.indices = this._toNumberArray(this.cnJ()), JJ
      }
      static ExtractFromMesh(JJ, ZJ) {
        const cJ = JJ._geometry;
        return cJ ? cJ.copy(ZJ) : null
      }
      static RandomId() {
        return iJ.h.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(JJ, ZJ) {
        for (let cJ = 0; cJ < ZJ.geometries.length; cJ++)
          if (ZJ.geometries[cJ]._loadedUniqueId === JJ) return ZJ.geometries[cJ];
        return null
      }
      static _ImportGeometry(JJ, ZJ) {
        const cJ = ZJ.rM(),
          eJ = JJ.geometryUniqueId,
          nJ = JJ.geometryId;
        if (eJ || nJ) {
          const JJ = eJ ? this._GetGeometryByLoadedUniqueId(eJ, cJ) : cJ.getGeometryById(nJ);
          JJ && JJ.applyToMesh(ZJ)
        } else if (JJ instanceof ArrayBuffer) {
          const cJ = ZJ._binaryInfo;
          if (cJ.positionsAttrDesc && cJ.positionsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.positionsAttrDesc.offset, cJ.positionsAttrDesc.count);
            ZJ.setVerticesData(WJ.j.PositionKind, eJ, !1)
          }
          if (cJ.normalsAttrDesc && cJ.normalsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.normalsAttrDesc.offset, cJ.normalsAttrDesc.count);
            ZJ.setVerticesData(WJ.j.NormalKind, eJ, !1)
          }
          if (cJ.tangetsAttrDesc && cJ.tangetsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.tangetsAttrDesc.offset, cJ.tangetsAttrDesc.count);
            ZJ.setVerticesData(WJ.j.TangentKind, eJ, !1)
          }
          if (cJ.uvsAttrDesc && cJ.uvsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvsAttrDesc.offset, cJ.uvsAttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UVKind, eJ, !1)
          }
          if (cJ.uvs2AttrDesc && cJ.uvs2AttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvs2AttrDesc.offset, cJ.uvs2AttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UV2Kind, eJ, !1)
          }
          if (cJ.uvs3AttrDesc && cJ.uvs3AttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvs3AttrDesc.offset, cJ.uvs3AttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UV3Kind, eJ, !1)
          }
          if (cJ.uvs4AttrDesc && cJ.uvs4AttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvs4AttrDesc.offset, cJ.uvs4AttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UV4Kind, eJ, !1)
          }
          if (cJ.uvs5AttrDesc && cJ.uvs5AttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvs5AttrDesc.offset, cJ.uvs5AttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UV5Kind, eJ, !1)
          }
          if (cJ.uvs6AttrDesc && cJ.uvs6AttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.uvs6AttrDesc.offset, cJ.uvs6AttrDesc.count);
            if (tJ.e)
              for (let JJ = 1; JJ < eJ.length; JJ += 2) eJ[JJ] = 1 - eJ[JJ];
            ZJ.setVerticesData(WJ.j.UV6Kind, eJ, !1)
          }
          if (cJ.colorsAttrDesc && cJ.colorsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.colorsAttrDesc.offset, cJ.colorsAttrDesc.count);
            ZJ.setVerticesData(WJ.j.ColorKind, eJ, !1, cJ.colorsAttrDesc.stride)
          }
          if (cJ.matricesIndicesAttrDesc && cJ.matricesIndicesAttrDesc.count > 0) {
            const eJ = new Int32Array(JJ, cJ.matricesIndicesAttrDesc.offset, cJ.matricesIndicesAttrDesc.count),
              sJ = [];
            for (let JJ = 0; JJ < eJ.length; JJ++) {
              const ZJ = eJ[JJ];
              sJ.push(255 & ZJ), sJ.push((65280 & ZJ) >> 8), sJ.push((16711680 & ZJ) >> 16), sJ.push(ZJ >> 24 & 255)
            }
            ZJ.setVerticesData(WJ.j.MatricesIndicesKind, sJ, !1)
          }
          if (cJ.matricesIndicesExtraAttrDesc && cJ.matricesIndicesExtraAttrDesc.count > 0) {
            const eJ = new Int32Array(JJ, cJ.matricesIndicesExtraAttrDesc.offset, cJ.matricesIndicesExtraAttrDesc.count),
              sJ = [];
            for (let JJ = 0; JJ < eJ.length; JJ++) {
              const ZJ = eJ[JJ];
              sJ.push(255 & ZJ), sJ.push((65280 & ZJ) >> 8), sJ.push((16711680 & ZJ) >> 16), sJ.push(ZJ >> 24 & 255)
            }
            ZJ.setVerticesData(WJ.j.MatricesIndicesExtraKind, sJ, !1)
          }
          if (cJ.matricesWeightsAttrDesc && cJ.matricesWeightsAttrDesc.count > 0) {
            const eJ = new Float32Array(JJ, cJ.matricesWeightsAttrDesc.offset, cJ.matricesWeightsAttrDesc.count);
            ZJ.setVerticesData(WJ.j.MatricesWeightsKind, eJ, !1)
          }
          if (cJ.indicesAttrDesc && cJ.indicesAttrDesc.count > 0) {
            const eJ = new Int32Array(JJ, cJ.indicesAttrDesc.offset, cJ.indicesAttrDesc.count);
            ZJ.setIndices(eJ, null)
          }
          if (cJ.subMeshesAttrDesc && cJ.subMeshesAttrDesc.count > 0) {
            const eJ = new Int32Array(JJ, cJ.subMeshesAttrDesc.offset, 5 * cJ.subMeshesAttrDesc.count);
            ZJ.TE = [];
            for (let JJ = 0; JJ < cJ.subMeshesAttrDesc.count; JJ++) {
              const cJ = eJ[5 * JJ + 0],
                sJ = eJ[5 * JJ + 1],
                nJ = eJ[5 * JJ + 2],
                WJ = eJ[5 * JJ + 3],
                xJ = eJ[5 * JJ + 4];
              PJ.d.AddToMesh(cJ, sJ, nJ, WJ, xJ, ZJ)
            }
          }
        } else if (JJ.positions && JJ.normals && JJ.indices) {
          if (ZJ.setVerticesData(WJ.j.PositionKind, JJ.positions, JJ.positions._updatable || JJ.positionsUpdatable), ZJ.setVerticesData(WJ.j.NormalKind, JJ.normals, JJ.normals._updatable || JJ.normalsUpdatable), JJ.tangents && ZJ.setVerticesData(WJ.j.TangentKind, JJ.tangents, JJ.tangents._updatable || JJ.tangentsUpdatable), JJ.uvs && ZJ.setVerticesData(WJ.j.UVKind, JJ.uvs, JJ.uvs._updatable || JJ.uvsUpdatable), JJ.uvs2 && ZJ.setVerticesData(WJ.j.UV2Kind, JJ.uvs2, JJ.uvs2._updatable || JJ.uvs2Updatable), JJ.uvs3 && ZJ.setVerticesData(WJ.j.UV3Kind, JJ.uvs3, JJ.uvs3._updatable || JJ.uvs3Updatable), JJ.uvs4 && ZJ.setVerticesData(WJ.j.UV4Kind, JJ.uvs4, JJ.uvs4._updatable || JJ.uvs4Updatable), JJ.uvs5 && ZJ.setVerticesData(WJ.j.UV5Kind, JJ.uvs5, JJ.uvs5._updatable || JJ.uvs5Updatable), JJ.uvs6 && ZJ.setVerticesData(WJ.j.UV6Kind, JJ.uvs6, JJ.uvs6._updatable || JJ.uvs6Updatable), JJ.colors && ZJ.setVerticesData(WJ.j.ColorKind, sJ.f.CheckColors4(JJ.colors, JJ.positions.length / 3), JJ.colors._updatable), JJ.matricesIndices)
            if (JJ.matricesIndices._isExpanded || JJ.matricesIndicesExpanded) delete JJ.matricesIndices._isExpanded, delete JJ.matricesIndicesExpanded, ZJ.setVerticesData(WJ.j.MatricesIndicesKind, JJ.matricesIndices, JJ.matricesIndices._updatable || JJ.matricesIndicesUpdatable);
            else {
              const cJ = [];
              for (let ZJ = 0; ZJ < JJ.matricesIndices.length; ZJ++) {
                const eJ = JJ.matricesIndices[ZJ];
                cJ.push(255 & eJ), cJ.push((65280 & eJ) >> 8), cJ.push((16711680 & eJ) >> 16), cJ.push(eJ >> 24 & 255)
              }
              ZJ.setVerticesData(WJ.j.MatricesIndicesKind, cJ, JJ.matricesIndices._updatable || JJ.matricesIndicesUpdatable)
            } if (JJ.matricesIndicesExtra)
            if (JJ.matricesIndicesExtraExpanded || JJ.matricesIndicesExtra._isExpanded) delete JJ.matricesIndices._isExpanded, delete JJ.matricesIndicesExtraExpanded, ZJ.setVerticesData(WJ.j.MatricesIndicesExtraKind, JJ.matricesIndicesExtra, JJ.matricesIndicesExtra._updatable || JJ.matricesIndicesExtraUpdatable);
            else {
              const cJ = [];
              for (let ZJ = 0; ZJ < JJ.matricesIndicesExtra.length; ZJ++) {
                const eJ = JJ.matricesIndicesExtra[ZJ];
                cJ.push(255 & eJ), cJ.push((65280 & eJ) >> 8), cJ.push((16711680 & eJ) >> 16), cJ.push(eJ >> 24 & 255)
              }
              ZJ.setVerticesData(WJ.j.MatricesIndicesExtraKind, cJ, JJ.matricesIndicesExtra._updatable || JJ.matricesIndicesExtraUpdatable)
            } JJ.matricesWeights && (pJ._CleanMatricesWeights(JJ, ZJ), ZJ.setVerticesData(WJ.j.MatricesWeightsKind, JJ.matricesWeights, JJ.matricesWeights._updatable)), JJ.matricesWeightsExtra && ZJ.setVerticesData(WJ.j.MatricesWeightsExtraKind, JJ.matricesWeightsExtra, JJ.matricesWeights._updatable), ZJ.setIndices(JJ.indices, null)
        }
        if (JJ.TE) {
          ZJ.TE = [];
          for (let cJ = 0; cJ < JJ.TE.length; cJ++) {
            const eJ = JJ.TE[cJ];
            PJ.d.AddToMesh(eJ.materialIndex, eJ.verticesStart, eJ.verticesCount, eJ.indexStart, eJ.indexCount, ZJ)
          }
        }
        ZJ._shouldGenerateFlatShading && (ZJ.convertToFlatShadedMesh(), ZJ._shouldGenerateFlatShading = !1), ZJ.computeWorldMatrix(!0), cJ.onMeshImportedObservable.notifyObservers(ZJ)
      }
      static _CleanMatricesWeights(JJ, ZJ) {
        const cJ = .001;
        if (!xJ.c.CleanBoneMatrixWeights) return;
        let eJ;
        if (!(JJ.skeletonId > -1)) return;
        {
          const cJ = ZJ.rM().getLastSkeletonById(JJ.skeletonId);
          if (!cJ) return;
          eJ = cJ.bones.length
        }
        const sJ = ZJ.getVerticesData(WJ.j.MatricesIndicesKind),
          nJ = ZJ.getVerticesData(WJ.j.MatricesIndicesExtraKind),
          PJ = JJ.matricesWeights,
          FJ = JJ.matricesWeightsExtra,
          iJ = JJ.numBoneInfluencer,
          hJ = PJ.length;
        for (let WJ = 0; WJ < hJ; WJ += 4) {
          let JJ = 0,
            ZJ = -1;
          for (let eJ = 0; eJ < 4; eJ++) {
            const sJ = PJ[WJ + eJ];
            JJ += sJ, sJ < cJ && ZJ < 0 && (ZJ = eJ)
          }
          if (FJ)
            for (let eJ = 0; eJ < 4; eJ++) {
              const sJ = FJ[WJ + eJ];
              JJ += sJ, sJ < cJ && ZJ < 0 && (ZJ = eJ + 4)
            }
          if ((ZJ < 0 || ZJ > iJ - 1) && (ZJ = iJ - 1), JJ > cJ) {
            const ZJ = 1 / JJ;
            for (let JJ = 0; JJ < 4; JJ++) PJ[WJ + JJ] *= ZJ;
            if (FJ)
              for (let JJ = 0; JJ < 4; JJ++) FJ[WJ + JJ] *= ZJ
          } else ZJ >= 4 ? (FJ[WJ + ZJ - 4] = 1 - JJ, nJ[WJ + ZJ - 4] = eJ) : (PJ[WJ + ZJ] = 1 - JJ, sJ[WJ + ZJ] = eJ)
        }
        ZJ.setVerticesData(WJ.j.MatricesIndicesKind, sJ), JJ.matricesWeightsExtra && ZJ.setVerticesData(WJ.j.MatricesIndicesExtraKind, nJ)
      }
      static Parse(JJ, ZJ, cJ) {
        const sJ = new pJ(JJ.id, ZJ, void 0, JJ.updatable);
        return sJ._loadedUniqueId = JJ.uniqueId, SJ.e && SJ.e.AddTagsTo(sJ, JJ.tags), JJ.delayLoadingFile ? (sJ.delayLoadState = 4, sJ.delayLoadingFile = cJ + JJ.delayLoadingFile, sJ._boundingInfo = new FJ.b(eJ.o.FromArray(JJ.boundingBoxMinimum), eJ.o.FromArray(JJ.boundingBoxMaximum)), sJ._delayInfo = [], JJ.hasUVs && sJ._delayInfo.push(WJ.j.UVKind), JJ.hasUVs2 && sJ._delayInfo.push(WJ.j.UV2Kind), JJ.hasUVs3 && sJ._delayInfo.push(WJ.j.UV3Kind), JJ.hasUVs4 && sJ._delayInfo.push(WJ.j.UV4Kind), JJ.hasUVs5 && sJ._delayInfo.push(WJ.j.UV5Kind), JJ.hasUVs6 && sJ._delayInfo.push(WJ.j.UV6Kind), JJ.hasColors && sJ._delayInfo.push(WJ.j.ColorKind), JJ.hasMatricesIndices && sJ._delayInfo.push(WJ.j.MatricesIndicesKind), JJ.hasMatricesWeights && sJ._delayInfo.push(WJ.j.MatricesWeightsKind), sJ._delayLoadingFunction = nJ.b.ImportVertexData) : nJ.b.ImportVertexData(JJ, sJ), ZJ.pushGeometry(sJ, !0), sJ
      }
    }
  },
  42435: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => hJ,
      f: () => CJ
    });
    var eJ = cJ(38579),
      sJ = cJ(40256),
      nJ = cJ(42403),
      WJ = cJ(42366),
      PJ = cJ(40249),
      xJ = cJ(42412),
      FJ = cJ(42085),
      iJ = cJ(38627);
    class hJ extends nJ.e {
      constructor(JJ, ZJ) {
        super(JJ, ZJ.rM()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, ZJ.CJJ(this), this._sourceMesh = ZJ, this._unIndexed = ZJ._unIndexed, this.position.yV(ZJ.position), this.rotation.yV(ZJ.rotation), this.Nh.yV(ZJ.Nh), ZJ.rotationQuaternion && (this.rotationQuaternion = ZJ.rotationQuaternion.clone()), this.animations = ZJ.animations.slice();
        for (const cJ of ZJ.getAnimationRanges()) null != cJ && this.createAnimationRange(cJ.name, cJ.from, cJ.to);
        if (this.infiniteDistance = ZJ.infiniteDistance, this.setPivotMatrix(ZJ.getPivotMatrix()), ZJ.skeleton || ZJ.morphTargetManager || !ZJ.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const JJ = ZJ.TY();
          this.buildBoundingInfo(JJ.minimum, JJ.maximum)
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
      set receiveShadows(JJ) {
        this._sourceMesh?.receiveShadows !== JJ && sJ.b.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(JJ) {
        this._sourceMesh?.material !== JJ && sJ.b.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(JJ) {
        this._sourceMesh?.visibility !== JJ && sJ.b.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(JJ) {
        this._sourceMesh?.skeleton !== JJ && sJ.b.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(JJ) {
        this._sourceMesh && JJ !== this._sourceMesh.renderingGroupId && sJ.b.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(JJ) {
        this._sourceMesh && JJ !== this._sourceMesh.meshBlendingTag && sJ.b.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get xnJ() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(JJ) {
        return this._sourceMesh.createInstance(JJ)
      }
      isReady() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(JJ, !0)
      }
      getVerticesData(JJ, ZJ, cJ) {
        return this._sourceMesh.getVerticesData(JJ, ZJ, cJ)
      }
      copyVerticesData(JJ, ZJ) {
        this._sourceMesh.copyVerticesData(JJ, ZJ)
      }
      getVertexBuffer(JJ, ZJ) {
        return this._sourceMesh.getVertexBuffer(JJ, ZJ)
      }
      setVerticesData(JJ, ZJ, cJ, eJ) {
        return this.xnJ && this.xnJ.setVerticesData(JJ, ZJ, cJ, eJ), this.xnJ
      }
      updateVerticesData(JJ, ZJ, cJ, eJ) {
        return this.xnJ && this.xnJ.updateVerticesData(JJ, ZJ, cJ, eJ), this.xnJ
      }
      setIndices(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.xnJ && this.xnJ.setIndices(JJ, ZJ), this.xnJ
      }
      isVerticesDataPresent(JJ) {
        return this._sourceMesh.isVerticesDataPresent(JJ)
      }
      cnJ() {
        return this._sourceMesh.cnJ()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.TY().isLocked) return this;
        JJ = "object" === typeof ZJ ? ZJ : {
          applySkeleton: ZJ,
          applyMorph: cJ
        };
        const eJ = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(JJ, null, FJ.j.PositionKind), eJ), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(JJ, ZJ) {
        if (super._activate(JJ, ZJ), this._sourceMesh.TE || sJ.b.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, JJ), ZJ) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== xJ.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new eJ.e);
          const JJ = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, eJ.k.Jt[7].yV(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.yV(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.yV(eJ.k.Jt[7]), this._currentLOD._masterMesh = JJ, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get JY() {
        return !0
      }
      getLOD(JJ) {
        if (!JJ) return this;
        const ZJ = this.xnJ.getLODLevels();
        if (ZJ && 0 !== ZJ.length) {
          const ZJ = this.TY();
          this._currentLOD = this.xnJ.getLOD(JJ, ZJ.MsJ)
        } else this._currentLOD = this.xnJ;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(JJ) {
        return this.xnJ._preActivateForIntermediateRendering(JJ)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.TE)
          for (let JJ = 0; JJ < this._sourceMesh.TE.length; JJ++) this._sourceMesh.TE[JJ].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.TY().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(JJ);
        if (PJ.b.DeepCopy(this, eJ, ["name", "TE", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "xnJ", "JY", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "PnJ", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "HPJ", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), ZJ && (eJ.parent = ZJ), !cJ)
          for (let sJ = 0; sJ < this.rM().meshes.length; sJ++) {
            const JJ = this.rM().meshes[sJ];
            JJ.parent === this && JJ.clone(JJ.name, eJ)
          }
        return eJ.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(eJ), eJ
      }
      dispose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.gJJ(this), super.dispose(JJ, ZJ)
      }
      _serializeAsParent(JJ) {
        super._serializeAsParent(JJ), JJ.parentId = this._sourceMesh.uniqueId, JJ.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = this.clone("Clone of " + (this.name || this.id), JJ || this.parent, !0, ZJ && ZJ.newSourcedMesh);
        eJ && cJ && cJ(this, eJ);
        for (const sJ of this.getChildTransformNodes(!0)) sJ.instantiateHierarchy(eJ, ZJ, cJ);
        return eJ
      }
    }
    let SJ = !1;

    function RJ(JJ, ZJ, cJ, eJ, sJ) {
      for (let nJ = 0; nJ < ZJ.length; nJ++) {
        const WJ = JJ[ZJ[nJ]] ?? 0,
          PJ = sJ + cJ[nJ];
        WJ.toArray ? WJ.toArray(eJ, PJ) : WJ.copyToArray ? WJ.copyToArray(eJ, PJ) : eJ[PJ] = WJ
      }
    }

    function CJ() {
      SJ || (SJ = !0, WJ.b._instancedMeshFactory = (JJ, ZJ) => {
        const cJ = new hJ(JJ, ZJ);
        if (ZJ.mY) {
          cJ.mY = {};
          for (const JJ in ZJ.mY) cJ.mY[JJ] = ZJ.mY[JJ]
        }
        return cJ
      }, WJ.b.prototype.rY = function(JJ, ZJ) {
        if (!this.mY) {
          this.mY = {};
          for (const JJ of this.instances) JJ.mY = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.TC().getCaps().vertexArrayObject ? {} : void 0
        }), this.mY[JJ] = null, this._userInstancedBuffersStorage.strides[JJ] = ZJ;
        const cJ = this._userInstancedBuffersStorage;
        cJ.interleavedKinds = [], cJ.interleavedOffsets = [], cJ.interleavedRowStride = 0;
        for (const eJ in cJ.strides) cJ.interleavedKinds.push(eJ), cJ.interleavedOffsets.push(cJ.interleavedRowStride), cJ.interleavedRowStride += cJ.strides[eJ];
        cJ.interleavedData = new Float32Array(32 * cJ.interleavedRowStride);
        for (const eJ in cJ.interleavedBuffers) cJ.interleavedBuffers[eJ].buffer.dispose();
        cJ.interleavedBuffers = {}, cJ.vertexBuffers[JJ] = null;
        for (const eJ of this.instances) eJ.mY[JJ] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, WJ.b.prototype._processInstancedBuffers = function(JJ, ZJ) {
        const cJ = this._userInstancedBuffersStorage,
          eJ = cJ.interleavedRowStride;
        if (!eJ) return;
        const sJ = JJ ? JJ.length : 0,
          nJ = (sJ + 1) * eJ;
        let WJ = cJ.interleavedData;
        if (WJ.length < nJ) {
          let JJ = WJ.length;
          for (; JJ < nJ;) JJ *= 2;
          WJ = cJ.interleavedData = new Float32Array(JJ)
        }
        const PJ = cJ.interleavedKinds,
          xJ = cJ.interleavedOffsets;
        let iJ = 0;
        ZJ && (RJ(this.mY, PJ, xJ, WJ, iJ), iJ += eJ);
        for (let FJ = 0; FJ < sJ; FJ++) RJ(JJ[FJ].mY, PJ, xJ, WJ, iJ), iJ += eJ;
        let hJ = "shared",
          SJ = cJ.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (hJ = this._instanceDataStorage.engine.currentRenderPassId, cJ.renderPasses || (cJ.renderPasses = {}), cJ.renderPasses[hJ] || (cJ.renderPasses[hJ] = {}), SJ = cJ.renderPasses[hJ]);
        const CJ = cJ.interleavedBuffers[hJ];
        let tJ = !CJ || CJ.data !== WJ;
        for (let FJ = 0; !tJ && FJ < PJ.length; FJ++) tJ = !SJ[PJ[FJ]];
        if (!tJ) return void CJ.buffer.updateDirectly(WJ, 0);
        CJ?.buffer.dispose();
        const gJ = new FJ.d(this.TC(), WJ, !0, eJ, !1, !0);
        for (let FJ = 0; FJ < PJ.length; FJ++) {
          const JJ = PJ[FJ],
            ZJ = gJ.createVertexBuffer(JJ, xJ[FJ], cJ.strides[JJ]);
          ZJ.hashCode += ZJ.byteOffset * 2 ** 24, SJ[JJ] = ZJ
        }
        cJ.interleavedBuffers[hJ] = {
          buffer: gJ,
          data: WJ
        }, this._invalidateInstanceVertexArrayObject()
      }, WJ.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const JJ in this._userInstancedBuffersStorage.vertexArrayObjects) this.TC().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[JJ]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, WJ.b.prototype._disposeInstanceSpecificData = function() {
        for (const ZJ in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[ZJ].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const ZJ in this.mY) this._userInstancedBuffersStorage.vertexBuffers[ZJ] && this._userInstancedBuffersStorage.vertexBuffers[ZJ].dispose();
        const JJ = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (JJ) {
          for (const ZJ in JJ) JJ[ZJ].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.mY = {}
      }, (0, iJ.f)("BABYLON.InstancedMesh", hJ))
    }
  },
  42366: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => UJ,
      e: () => oJ,
      h: () => yJ
    });
    var eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ = cJ(38612),
      qJ = cJ(42042),
      jJ = cJ(41988),
      IJ = cJ(40249),
      wJ = cJ(41976),
      LJ = cJ(42372),
      AJ = cJ(42159),
      bJ = cJ(38579),
      EJ = cJ(38702),
      HJ = cJ(42162),
      aJ = cJ(42085),
      vJ = cJ(42377),
      zJ = cJ(42381),
      QJ = cJ(42403),
      VJ = cJ(42248),
      GJ = cJ(42243),
      kJ = cJ(42345),
      dJ = cJ(42417),
      MJ = cJ(42388),
      YJ = cJ(41968),
      uJ = cJ(40256),
      OJ = cJ(38627),
      KJ = cJ(41835),
      lJ = cJ(42117);
    class NJ {
      constructor(JJ, ZJ) {
        this.distanceOrScreenCoverage = JJ, this.mesh = ZJ
      }
    }
    class yJ {}
    class DJ {
      constructor() {
        this.batchCache = new rJ(this), this.batchCacheReplacementModeInFrozenMode = new rJ(this), this.instancesBufferSize = 2048
      }
    }
    class BJ {
      constructor() {
        this.renderPasses = {}
      }
    }
    class rJ {
      constructor(JJ) {
        this.parent = JJ, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class mJ {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class fJ {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const XJ = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class UJ extends QJ.e {
      static _GetDefaultSideOrientation(JJ) {
        return JJ || UJ.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(JJ) {
        this._internalMeshDataInfo._useLODScreenCoverage = JJ, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(JJ) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== JJ && (JJ && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(aJ.j.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(aJ.j.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = JJ, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new pJ.e), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new pJ.e), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new pJ.e), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new pJ.e), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new pJ.e), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(JJ) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(JJ)
      }
      get PnJ() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(JJ) {
        this._internalMeshDataInfo._forcedInstanceCount = JJ
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(JJ) {
        this._internalMeshDataInfo._sideOrientation = JJ, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === JJ || !this._scene.useRightHandedSystem && 0 === JJ
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(JJ) {
        this.sideOrientation = JJ, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(JJ) {
        this._internalMeshDataInfo._overrideRenderingFillMode = JJ
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(JJ) {
        JJ && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (JJ.sideOrientation = null), this._setMaterial(JJ)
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
      set isUnIndexed(JJ) {
        this._unIndexed !== JJ && (this._unIndexed = JJ, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const JJ = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return JJ ? JJ.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const JJ = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return JJ ? JJ.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(JJ) {
        this._instanceDataStorage.manualUpdate = JJ
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(JJ) {
        this._instanceDataStorage.previousManualUpdate = JJ
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(JJ) {
        this._instanceDataStorage.forceMatrixUpdates = JJ
      }
      _copySource(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sJ = this.rM();
        if (JJ._geometry && JJ._geometry.applyToMesh(this), IJ.b.DeepCopy(JJ, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "PnJ", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "JY", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "HPJ", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = JJ, sJ.useClonedMeshMap && (JJ._internalMeshDataInfo.meshMap || (JJ._internalMeshDataInfo.meshMap = {}), JJ._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = JJ._originalBuilderSideOrientation, this._creationDataStorage = JJ._creationDataStorage, JJ._ranges) {
          const ZJ = JJ._ranges;
          for (const JJ in ZJ) Object.prototype.hasOwnProperty.call(ZJ, JJ) && ZJ[JJ] && this.createAnimationRange(JJ, ZJ[JJ].from, ZJ[JJ].to)
        }
        if (JJ.metadata && JJ.metadata.clone ? this.metadata = JJ.metadata.clone() : this.metadata = JJ.metadata, this._internalMetadata = JJ._internalMetadata, this.meshBlendingTag = JJ.meshBlendingTag, wJ.e && wJ.e.HasTags(JJ) && wJ.e.AddTagsTo(this, wJ.e.GetTags(JJ, !0)), this.Xw(JJ.isEnabled(!1)), this.parent = JJ.parent, this.setPivotMatrix(JJ.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + JJ.id, this.material = JJ.material, !ZJ) {
          const sJ = JJ.getDescendants(!0);
          for (let JJ = 0; JJ < sJ.length; JJ++) {
            const nJ = sJ[JJ];
            nJ._isMesh ? (XJ.parent = this, XJ.doNotCloneChildren = ZJ, XJ.clonePhysicsImpostor = cJ, XJ.cloneThinInstances = eJ, nJ.clone(this.name + "." + nJ.name, XJ)) : nJ.clone && nJ.clone(this.name + "." + nJ.name, this)
          }
        }
        if (JJ.morphTargetManager && (this.morphTargetManager = JJ.morphTargetManager), (0, KJ.d)(sJ.getPhysicsEngine)) {
          const ZJ = sJ.getPhysicsEngine();
          if (cJ && ZJ)
            if (1 === ZJ.getPluginVersion()) {
              const cJ = ZJ.getImpostorForPhysicsObject(JJ);
              cJ && (this.physicsImpostor = cJ.clone(this))
            } else 2 === ZJ.getPluginVersion() && JJ.physicsBody && JJ.physicsBody.clone(this)
        }
        for (let nJ = 0; nJ < sJ.ZH.length; nJ++) {
          const ZJ = sJ.ZH[nJ];
          ZJ.emitter === JJ && ZJ.clone(ZJ.name, this)
        }
        if (this.skeleton = JJ.skeleton, eJ && (JJ._thinInstanceDataStorage.matrixData ? (this.EJJ("matrix", new Float32Array(JJ._thinInstanceDataStorage.matrixData), 16, !JJ._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = JJ._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = JJ._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = JJ._thinInstanceDataStorage.matrixBufferSize, JJ._userThinInstanceBuffersStorage)) {
          const ZJ = JJ._userThinInstanceBuffersStorage;
          for (const JJ in ZJ.data) this.EJJ(JJ, new Float32Array(ZJ.data[JJ]), ZJ.strides[JJ], !ZJ.vertexBuffers?.[JJ]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[JJ] = ZJ.sizes[JJ]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(JJ) {
        let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nJ = arguments.length > 4 ? arguments[4] : void 0,
          WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(JJ, cJ), this._internalMeshDataInfo = new fJ, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new mJ, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = UJ.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, cJ = this.rM(), this._instanceDataStorage = new BJ, this._instanceDataStorage.engine = cJ.TC(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new DJ), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (JJ, ZJ, cJ) => {
          JJ && cJ && (this._uniformBuffer ? this.transferToEffect(ZJ) : cJ.bindOnlyWorldMatrix(ZJ))
        };
        let PJ = !1;
        if (eJ && void 0 === eJ._addToSceneRootNodes) {
          const JJ = eJ;
          ZJ = JJ.parent ?? null, sJ = JJ.source ?? null, nJ = JJ.doNotCloneChildren ?? !1, WJ = JJ.clonePhysicsImpostor ?? !0, PJ = JJ.cloneThinInstances ?? !1
        } else ZJ = eJ;
        sJ && this._copySource(sJ, nJ, WJ, PJ), null !== ZJ && (this.parent = ZJ), this._instanceDataStorage.hardwareInstancedRendering = this.TC().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = JJ => {
          JJ.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new pJ.e(this._internalMeshDataInfo._onMeshReadyObserverAdded), sJ && sJ.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = 0 === this.getTotalVertices() || ZJ && ZJ.doNotInstantiate && (!0 === ZJ.doNotInstantiate || ZJ.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), JJ || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        eJ.parent = JJ || this.parent, eJ.position = this.position.clone(), eJ.Nh = this.Nh.clone(), this.rotationQuaternion ? eJ.rotationQuaternion = this.rotationQuaternion.clone() : eJ.rotation = this.rotation.clone(), cJ && cJ(this, eJ);
        for (const sJ of this.getChildTransformNodes(!0)) "InstancedMesh" === sJ.getClassName() && "Mesh" === eJ.getClassName() && sJ.xnJ === this ? sJ.instantiateHierarchy(eJ, {
          doNotInstantiate: ZJ && ZJ.doNotInstantiate || !1,
          newSourcedMesh: eJ
        }, cJ) : sJ.instantiateHierarchy(eJ, ZJ, cJ);
        return eJ
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(JJ) {
        let ZJ = super.toString(JJ);
        if (ZJ += ", n vertices: " + this.getTotalVertices(), ZJ += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let cJ = 0; cJ < this.animations.length; cJ++) ZJ += ", animation[0]: " + this.animations[cJ].toString(JJ);
        if (JJ)
          if (this._geometry) {
            const JJ = this.cnJ(),
              cJ = this.getVerticesData(aJ.j.PositionKind);
            cJ && JJ && (ZJ += ", flat shading: " + (cJ.length / 3 === JJ.length ? "YES" : "NO"))
          } else ZJ += ", flat shading: UNKNOWN";
        return ZJ
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const JJ of this.instances) JJ._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const JJ = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((ZJ, cJ) => ZJ.distanceOrScreenCoverage < cJ.distanceOrScreenCoverage ? JJ : ZJ.distanceOrScreenCoverage > cJ.distanceOrScreenCoverage ? -JJ : 0))
      }
      addLODLevel(JJ, ZJ) {
        if (ZJ && ZJ._masterMesh) return uJ.b.Warn("You cannot use a mesh as LOD level twice"), this;
        const cJ = new NJ(JJ, ZJ);
        return this._internalMeshDataInfo._LODLevels.push(cJ), ZJ && (ZJ._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(JJ) {
        const ZJ = this._internalMeshDataInfo;
        for (let cJ = 0; cJ < ZJ._LODLevels.length; cJ++) {
          const eJ = ZJ._LODLevels[cJ];
          if (eJ.distanceOrScreenCoverage === JJ) return eJ.mesh
        }
        return null
      }
      removeLODLevel(JJ) {
        const ZJ = this._internalMeshDataInfo;
        for (let cJ = 0; cJ < ZJ._LODLevels.length; cJ++) ZJ._LODLevels[cJ].mesh === JJ && (ZJ._LODLevels.splice(cJ, 1), JJ && (JJ._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(JJ, ZJ) {
        const cJ = this._internalMeshDataInfo;
        if (!cJ._LODLevels || 0 === cJ._LODLevels.length) return this;
        const eJ = ZJ || this.TY().MsJ,
          sJ = JJ.mode === AJ.b.ORTHOGRAPHIC_CAMERA ? JJ.minZ : eJ.centerWorld.subtract(JJ.globalPosition).length();
        let nJ = sJ,
          WJ = 1;
        if (cJ._useLODScreenCoverage) {
          const ZJ = JJ.screenArea;
          let cJ = eJ.radiusWorld * JJ.minZ / sJ;
          cJ = cJ * cJ * Math.PI, nJ = cJ / ZJ, WJ = -1
        }
        if (WJ * cJ._LODLevels[cJ._LODLevels.length - 1].distanceOrScreenCoverage > WJ * nJ) return this.onLODLevelSelection && this.onLODLevelSelection(nJ, this, this), this;
        for (let PJ = 0; PJ < cJ._LODLevels.length; PJ++) {
          const JJ = cJ._LODLevels[PJ];
          if (WJ * JJ.distanceOrScreenCoverage < WJ * nJ) {
            if (JJ.mesh) {
              if (4 === JJ.mesh.delayLoadState) return JJ.mesh._checkDelayState(), this;
              if (2 === JJ.mesh.delayLoadState) return this;
              JJ.mesh._preActivate(), JJ.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(nJ, this, JJ.mesh), JJ.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(nJ, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(JJ, ZJ, cJ, eJ) {
        if (!this._geometry) return null;
        let sJ = eJ ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[JJ]?.getFloatData(this.instances.length + 1, cJ || ZJ && 1 !== this._geometry.meshes.length);
        return sJ || (sJ = this._geometry.getVerticesData(JJ, ZJ, cJ)), sJ
      }
      copyVerticesData(JJ, ZJ) {
        this._geometry && this._geometry.copyVerticesData(JJ, ZJ)
      }
      getVertexBuffer(JJ, ZJ) {
        return this._geometry ? (ZJ ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[JJ]) ?? this._geometry.getVertexBuffer(JJ) : null
      }
      isVerticesDataPresent(JJ, ZJ) {
        return this._geometry ? !ZJ && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[JJ] || this._geometry.isVerticesDataPresent(JJ) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(JJ)
      }
      isVertexBufferUpdatable(JJ, ZJ) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(JJ);
        if (!ZJ) {
          const ZJ = this._userInstancedBuffersStorage?.vertexBuffers[JJ];
          if (ZJ) return ZJ.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(JJ)
      }
      getVerticesDataKinds(JJ) {
        if (!this._geometry) {
          const JJ = [];
          if (this._delayInfo)
            for (const ZJ of this._delayInfo) JJ.push(ZJ);
          return JJ
        }
        const ZJ = this._geometry.getVerticesDataKinds();
        if (!JJ && this._userInstancedBuffersStorage)
          for (const cJ in this._userInstancedBuffersStorage.vertexBuffers) - 1 === ZJ.indexOf(cJ) && ZJ.push(cJ);
        return ZJ
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      cnJ(JJ, ZJ) {
        return this._geometry ? this._geometry.cnJ(JJ, ZJ) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(JJ)) return !1;
        if (!this.TE || 0 === this.TE.length) return !0;
        if (!JJ) return !0;
        const cJ = this.TC(),
          eJ = this.rM(),
          sJ = ZJ || cJ.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const nJ = this.material || eJ.defaultMaterial;
        if (nJ)
          if (nJ._storeEffectOnSubMeshes)
            for (const PJ of this.TE) {
              const JJ = PJ.et();
              if (JJ)
                if (JJ._storeEffectOnSubMeshes) {
                  if (!JJ.isReadyForSubMesh(this, PJ, sJ)) return !1
                } else if (!JJ.isReady(this, sJ)) return !1
            } else if (!nJ.isReady(this, sJ)) return !1;
        const WJ = cJ.currentRenderPassId;
        for (const PJ of this.lightSources) {
          const JJ = PJ.getShadowGenerators();
          if (!JJ) continue;
          const ZJ = JJ.values();
          for (let eJ = ZJ.next(); !0 !== eJ.done; eJ = ZJ.next()) {
            const JJ = eJ.value;
            if (JJ && (!JJ.getShadowMap()?.renderList || JJ.getShadowMap()?.renderList && -1 !== JJ.getShadowMap()?.renderList?.indexOf(this))) {
              const ZJ = JJ.getShadowMap().renderPassIds ?? [cJ.currentRenderPassId];
              for (let eJ = 0; eJ < ZJ.length; ++eJ) {
                cJ.currentRenderPassId = ZJ[eJ];
                for (const ZJ of this.TE)
                  if (!JJ.isReady(ZJ, sJ, ZJ.et()?.needAlphaBlendingForMesh(this) ?? !1)) return cJ.currentRenderPassId = WJ, !1
              }
              cJ.currentRenderPassId = WJ
            }
          }
        }
        for (const PJ of this._internalMeshDataInfo._LODLevels)
          if (PJ.mesh && !PJ.mesh.isReady(sJ)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      nt() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(JJ) {
        this._instanceDataStorage.overridenInstanceCount = JJ
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const JJ = this._instanceDataStorage.engine.currentRenderPassId;
        let ZJ = this._instanceDataStorage.renderPasses[JJ];
        return ZJ || (ZJ = new DJ, this._instanceDataStorage.renderPasses[JJ] = ZJ), ZJ
      }
      _preActivate() {
        const JJ = this._internalMeshDataInfo,
          ZJ = this.rM().getRenderId();
        return JJ._preActivateId === ZJ || (JJ._preActivateId = ZJ, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(JJ) {
        const ZJ = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return ZJ.visibleInstances && (ZJ.visibleInstances.intermediateDefaultRenderId = JJ), this
      }
      _registerInstanceForRenderId(JJ, ZJ) {
        const cJ = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return cJ.visibleInstances || (cJ.visibleInstances = {
          defaultRenderId: ZJ,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), cJ.visibleInstances[ZJ] || (void 0 === cJ.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete cJ.visibleInstances[cJ.previousRenderId], cJ.previousRenderId = ZJ, cJ.visibleInstances[ZJ] = new Array), cJ.visibleInstances[ZJ].push(JJ), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.ct || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.TY().isLocked) return this;
        JJ = "object" === typeof ZJ ? ZJ : {
          applySkeleton: ZJ,
          applyMorph: cJ
        };
        const eJ = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(JJ, null, aJ.j.PositionKind), eJ), this
      }
      _createGlobalSubMesh(JJ) {
        const ZJ = this.getTotalVertices();
        if (!ZJ || !this.cnJ()) return null;
        if (this.TE && this.TE.length > 0) {
          const cJ = this.cnJ();
          if (!cJ) return null;
          const eJ = cJ.length;
          let sJ = !1;
          if (JJ) sJ = !0;
          else
            for (const JJ of this.TE) {
              if (JJ.indexStart + JJ.indexCount > eJ) {
                sJ = !0;
                break
              }
              if (JJ.verticesStart + JJ.verticesCount > ZJ) {
                sJ = !0;
                break
              }
            }
          if (!sJ) return this.TE[0]
        }
        return this.releaseSubMeshes(), new VJ.d(0, 0, ZJ, 0, this.getTotalIndices() || (this.isUnIndexed ? ZJ : 0), this)
      }
      subdivide(JJ) {
        if (JJ < 1) return;
        const ZJ = this.getTotalIndices();
        let cJ = ZJ / JJ | 0,
          eJ = 0;
        for (; cJ % 3 !== 0;) cJ++;
        this.releaseSubMeshes();
        for (let sJ = 0; sJ < JJ && !(eJ >= ZJ); sJ++) VJ.d.CreateFromIndices(0, eJ, eJ + cJ >= ZJ ? ZJ - eJ : cJ, this, void 0, !1), eJ += cJ;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(JJ, ZJ, cJ, eJ);
        else {
          const eJ = new vJ.b;
          eJ.set(ZJ, JJ);
          const sJ = this.rM();
          new zJ.e(zJ.e.RandomId(), sJ, eJ, cJ, this)
        }
        return this
      }
      removeVerticesData(JJ) {
        this._geometry && this._geometry.removeVerticesData(JJ)
      }
      markVerticesDataAsUpdatable(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this.getVertexBuffer(JJ);
        cJ && cJ.isUpdatable() !== ZJ && this.setVerticesData(JJ, this.getVerticesData(JJ), ZJ)
      }
      setVerticesBuffer(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = zJ.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(JJ, cJ, ZJ), this
      }
      updateVerticesData(JJ, ZJ, cJ, eJ) {
        return this._geometry ? (eJ ? (this.makeGeometryUnique(), this.updateVerticesData(JJ, ZJ, cJ, !1)) : this._geometry.updateVerticesData(JJ, ZJ, cJ), this) : this
      }
      updateMeshPositions(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this.getVerticesData(aJ.j.PositionKind);
        if (!cJ) return this;
        if (JJ(cJ), this.updateVerticesData(aJ.j.PositionKind, cJ, !1, !1), ZJ) {
          const JJ = this.cnJ(),
            ZJ = this.getVerticesData(aJ.j.NormalKind);
          if (!ZJ) return this;
          vJ.b.ComputeNormals(cJ, JJ, ZJ), this.updateVerticesData(aJ.j.NormalKind, ZJ, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const JJ = this._geometry,
          ZJ = this._geometry.copy(zJ.e.RandomId());
        return JJ.releaseForMesh(this, !0), ZJ.applyToMesh(this), this
      }
      setIndexBuffer(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sJ = this._geometry;
        sJ || (sJ = new zJ.e(zJ.e.RandomId(), this.rM(), void 0, void 0, this)), sJ.setIndexBuffer(JJ, ZJ, cJ, eJ)
      }
      setIndices(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(JJ, ZJ, cJ, eJ);
        else {
          const eJ = new vJ.b;
          eJ.indices = JJ;
          const sJ = this.rM();
          new zJ.e(zJ.e.RandomId(), sJ, eJ, cJ, this, ZJ)
        }
        return this
      }
      updateIndices(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(JJ, ZJ, cJ), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(JJ, ZJ, cJ) {
        let eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const sJ = this.rM().TC();
        let nJ;
        if (this._unIndexed)
          if (this._getRenderingFillMode(cJ) === GJ.b.WireFrameFillMode) nJ = JJ._getLinesIndexBuffer(this.cnJ(), sJ);
          else nJ = null;
        else switch (this._getRenderingFillMode(cJ)) {
          case GJ.b.PointFillMode:
            nJ = null;
            break;
          case GJ.b.WireFrameFillMode:
            nJ = JJ._getLinesIndexBuffer(this.cnJ(), sJ);
            break;
          default:
          case GJ.b.TriangleFillMode:
            nJ = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(ZJ, nJ, eJ)
      }
      _bindDirect(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(JJ), cJ && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const JJ = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const ZJ in JJ) this._userInstancedBuffersStorage.vertexBuffers[ZJ] = JJ[ZJ]
          }
          this._geometry._bind(JJ, ZJ, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(JJ, ZJ);
        return this
      }
      _draw(JJ, ZJ, cJ) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const eJ = this.rM().TC(),
          sJ = eJ._currentMaterialContext,
          nJ = sJ && sJ.useVertexPulling;
        return this._unIndexed && ZJ !== GJ.b.WireFrameFillMode || ZJ == GJ.b.PointFillMode ? eJ.drawArraysType(ZJ, JJ.verticesStart, JJ.verticesCount, this.forcedInstanceCount || cJ) : ZJ == GJ.b.WireFrameFillMode ? eJ.drawElementsType(ZJ, 0, JJ._linesIndexCount, this.forcedInstanceCount || cJ) : nJ ? eJ.drawArraysType(ZJ, JJ.indexStart, JJ.indexCount, this.forcedInstanceCount || cJ) : eJ.drawElementsType(ZJ, JJ.indexStart, JJ.indexCount, this.forcedInstanceCount || cJ), this
      }
      registerBeforeRender(JJ) {
        return this.onBeforeRenderObservable.add(JJ), this
      }
      unregisterBeforeRender(JJ) {
        return this.onBeforeRenderObservable.removeCallback(JJ), this
      }
      registerAfterRender(JJ) {
        return this.onAfterRenderObservable.add(JJ), this
      }
      unregisterAfterRender(JJ) {
        return this.onAfterRenderObservable.removeCallback(JJ), this
      }
      _getInstancesRenderList(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (ZJ) return cJ.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[JJ] = !1, cJ.batchCacheReplacementModeInFrozenMode.renderSelf[JJ] = !0, cJ.batchCacheReplacementModeInFrozenMode;
          if (cJ.previousBatch) return cJ.previousBatch
        }
        const eJ = this.rM(),
          sJ = eJ._isInIntermediateRendering(),
          nJ = sJ ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          WJ = cJ.batchCache;
        if (WJ.mustReturn = !1, WJ.renderSelf[JJ] = ZJ || !nJ && this.isEnabled() && this.isVisible, WJ.visibleInstances[JJ] = null, cJ.visibleInstances && !ZJ) {
          const ZJ = cJ.visibleInstances,
            nJ = eJ.getRenderId(),
            PJ = sJ ? ZJ.intermediateDefaultRenderId : ZJ.defaultRenderId;
          WJ.visibleInstances[JJ] = ZJ[nJ], !WJ.visibleInstances[JJ] && PJ && (WJ.visibleInstances[JJ] = ZJ[PJ])
        }
        return WJ.hardwareInstancedRendering[JJ] = !ZJ && this._instanceDataStorage.hardwareInstancedRendering && null !== WJ.visibleInstances[JJ] && void 0 !== WJ.visibleInstances[JJ], cJ.previousBatch = WJ, WJ
      }
      _updateInstancedBuffers(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = ZJ.visibleInstances[JJ._id],
          PJ = WJ ? WJ.length : 0,
          xJ = ZJ.parent,
          FJ = this._instanceDataStorage;
        let iJ = xJ.instancesBuffer,
          hJ = xJ.instancesPreviousBuffer,
          SJ = 0,
          RJ = 0;
        const CJ = ZJ.renderSelf[JJ._id],
          tJ = this._scene.floatingOriginOffset,
          gJ = !iJ || cJ !== xJ.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !xJ.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || FJ.isFrozen && !gJ) RJ = (CJ ? 1 : 0) + PJ;
        else {
          const ZJ = this.getWorldMatrix();
          if (CJ) {
            this._scene.needsPreviousWorldMatrices && (FJ.masterMeshPreviousWorldMatrix ? (FJ.masterMeshPreviousWorldMatrix.copyToArray(xJ.instancesPreviousData, SJ), FJ.masterMeshPreviousWorldMatrix.yV(ZJ)) : (FJ.masterMeshPreviousWorldMatrix = ZJ.clone(), FJ.masterMeshPreviousWorldMatrix.copyToArray(xJ.instancesPreviousData, SJ))), ZJ.copyToArray(xJ.instancesData, SJ);
            const JJ = ZJ.gsJ();
            xJ.instancesData[SJ + 12] = JJ[12] - tJ.x, xJ.instancesData[SJ + 13] = JJ[13] - tJ.y, xJ.instancesData[SJ + 14] = JJ[14] - tJ.z, SJ += 16, RJ++
          }
          if (WJ) {
            if (UJ.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && JJ.et()?.needAlphaBlendingForMesh(JJ.getRenderingMesh())) {
              const JJ = this._scene.activeCamera.globalPosition;
              for (let ZJ = 0; ZJ < WJ.length; ZJ++) {
                const cJ = WJ[ZJ];
                cJ._distanceToCamera = bJ.o.Distance(cJ.TY().MsJ.centerWorld, JJ)
              }
              WJ.sort(((JJ, ZJ) => JJ._distanceToCamera > ZJ._distanceToCamera ? -1 : JJ._distanceToCamera < ZJ._distanceToCamera ? 1 : 0))
            }
            for (let JJ = 0; JJ < WJ.length; JJ++) {
              const ZJ = WJ[JJ],
                cJ = ZJ.getWorldMatrix();
              cJ.copyToArray(xJ.instancesData, SJ), this._scene.needsPreviousWorldMatrices && (ZJ._previousWorldMatrix ? (ZJ._previousWorldMatrix.copyToArray(xJ.instancesPreviousData, SJ), ZJ._previousWorldMatrix.yV(cJ)) : (ZJ._previousWorldMatrix = cJ.clone(), ZJ._previousWorldMatrix.copyToArray(xJ.instancesPreviousData, SJ)));
              const eJ = cJ.gsJ();
              xJ.instancesData[SJ + 12] = eJ[12] - tJ.x, xJ.instancesData[SJ + 13] = eJ[13] - tJ.y, xJ.instancesData[SJ + 14] = eJ[14] - tJ.z, SJ += 16, RJ++
            }
          }
        }
        if (gJ) {
          let JJ;
          if (iJ && iJ.dispose(), hJ && hJ.dispose(), iJ = new aJ.d(eJ, xJ.instancesData, !0, 16, !1, !0), xJ.instancesBuffer = iJ, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.TC().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) JJ = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const ZJ = this._instanceDataStorage.engine.currentRenderPassId;
            JJ = this._userInstancedBuffersStorage.renderPasses[ZJ], JJ || (this._userInstancedBuffersStorage.renderPasses[ZJ] = JJ = {})
          }
          JJ.world0 = iJ.createVertexBuffer("world0", 0, 4), JJ.world1 = iJ.createVertexBuffer("world1", 4, 4), JJ.world2 = iJ.createVertexBuffer("world2", 8, 4), JJ.world3 = iJ.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (hJ = new aJ.d(eJ, xJ.instancesPreviousData, !0, 16, !1, !0), xJ.instancesPreviousBuffer = hJ, JJ.previousWorld0 = hJ.createVertexBuffer("previousWorld0", 0, 4), JJ.previousWorld1 = hJ.createVertexBuffer("previousWorld1", 4, 4), JJ.previousWorld2 = hJ.createVertexBuffer("previousWorld2", 8, 4), JJ.previousWorld3 = hJ.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (iJ.updateDirectly(xJ.instancesData, 0, RJ), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || hJ.updateDirectly(xJ.instancesPreviousData, 0, RJ));
        this._processInstancedBuffers(WJ, CJ), nJ && void 0 !== sJ && (this.rM()._activeIndices.addCount(JJ.indexCount * RJ, !1), eJ._currentDrawContext && (eJ._currentDrawContext.useInstancing = !0), this._bind(JJ, nJ, sJ), this._draw(JJ, sJ, RJ)), !this._scene.needsPreviousWorldMatrices || gJ || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || hJ.updateDirectly(xJ.instancesData, 0, RJ)
      }
      _renderWithInstances(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = cJ.visibleInstances[JJ._id],
          WJ = nJ ? nJ.length : 0,
          PJ = cJ.parent,
          xJ = PJ.instancesBufferSize,
          FJ = 16 * (WJ + 1) * 4;
        for (; PJ.instancesBufferSize < FJ;) PJ.instancesBufferSize *= 2;
        return PJ.instancesData && xJ == PJ.instancesBufferSize || (PJ.instancesData = new Float32Array(PJ.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !PJ.instancesPreviousData || xJ != PJ.instancesBufferSize) && (PJ.instancesPreviousData = new Float32Array(PJ.instancesBufferSize / 4)), this._updateInstancedBuffers(JJ, cJ, xJ, sJ, ZJ, eJ), sJ.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(JJ, ZJ, cJ, eJ) {
        const sJ = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.rM()._activeIndices.addCount(JJ.indexCount * sJ, !1), eJ._currentDrawContext && (eJ._currentDrawContext.useInstancing = !0), this._bind(JJ, cJ, ZJ), this._draw(JJ, ZJ, sJ), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, sJ) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), eJ.unbindInstanceAttributes()
      }
      _processInstancedBuffers(JJ, ZJ) {}
      _processRendering(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = this.rM(),
          FJ = xJ.TC();
        if (eJ = this._getRenderingFillMode(eJ), nJ && ZJ.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(ZJ, eJ, cJ, FJ), this;
        if (nJ) this._renderWithInstances(ZJ, eJ, sJ, cJ, FJ);
        else {
          FJ._currentDrawContext && (FJ._currentDrawContext.useInstancing = !1);
          let cJ = 0;
          sJ.renderSelf[ZJ._id] && (WJ && WJ(!1, JJ.getWorldMatrix(), PJ), cJ++, this._draw(ZJ, eJ, this._instanceDataStorage.overridenInstanceCount));
          const nJ = sJ.visibleInstances[ZJ._id];
          if (nJ) {
            const JJ = nJ.length;
            cJ += JJ;
            for (let cJ = 0; cJ < JJ; cJ++) {
              const JJ = nJ[cJ].getWorldMatrix();
              WJ && WJ(!0, JJ, PJ), this._draw(ZJ, eJ)
            }
          }
          xJ._activeIndices.addCount(ZJ.indexCount * cJ, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        JJ?.instancesBuffer && (ZJ && JJ.instancesBuffer.dispose(), JJ.instancesBuffer = null), JJ?.instancesPreviousBuffer && (ZJ && JJ.instancesPreviousBuffer.dispose(), JJ.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ZJ in this._instanceDataStorage.renderPasses) {
          const cJ = this._instanceDataStorage.renderPasses[ZJ];
          this._disposeInstanceDataStorageRenderPass(cJ, JJ)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, JJ), this._userInstancedBuffersStorage) {
          for (const ZJ in this._userInstancedBuffersStorage.vertexBuffers) {
            const cJ = this._userInstancedBuffersStorage.vertexBuffers[ZJ];
            cJ && (JJ && cJ.dispose(), this._userInstancedBuffersStorage.vertexBuffers[ZJ] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(JJ)
      }
      _releaseRenderPassId(JJ) {
        const ZJ = this._instanceDataStorage.renderPasses[JJ];
        if (ZJ && (this._disposeInstanceDataStorageRenderPass(ZJ, !0), delete this._instanceDataStorage.renderPasses[JJ]), this._userInstancedBuffersStorage?.renderPasses) {
          const ZJ = this._userInstancedBuffersStorage.renderPasses[JJ];
          if (ZJ)
            for (const JJ in ZJ) ZJ[JJ]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[JJ]
        }
        const cJ = this._userInstancedBuffersStorage?.interleavedBuffers;
        cJ?.[JJ] && (cJ[JJ].buffer.dispose(), delete cJ[JJ])
      }
      _freeze() {
        if (this.TE) {
          for (let JJ = 0; JJ < this.TE.length; JJ++) this._getInstancesRenderList(JJ);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const JJ in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[JJ].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const nJ = this._scene.TC(),
          WJ = nJ.currentRenderPassId;
        if (void 0 !== JJ && (nJ.currentRenderPassId = JJ), eJ)(!sJ || sJ && eJ.isInFrustum(this._scene._frustumPlanes)) && this.render(eJ, !!ZJ, cJ);
        else
          for (let PJ = 0; PJ < this.TE.length; PJ++) {
            const JJ = this.TE[PJ];
            (!sJ || sJ && JJ.isInFrustum(this._scene._frustumPlanes)) && this.render(JJ, !!ZJ, cJ)
          }
        return void 0 !== JJ && (nJ.currentRenderPassId = WJ), this
      }
      directRender() {
        if (!this.TE) return this;
        for (const JJ of this.TE) this.render(JJ, !1);
        return this
      }
      render(JJ, ZJ, cJ) {
        const eJ = this.rM(),
          sJ = eJ.TC();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const nJ = eJ.activeCameras?.length ?? 0,
          WJ = nJ > 1 && eJ.activeCamera === eJ.activeCameras[0] || nJ <= 1,
          PJ = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== sJ.currentRenderPassId;
        if (WJ && this._checkOcclusionQuery(PJ) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const xJ = this._getInstancesRenderList(JJ._id, !!cJ);
        if (xJ.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let FJ = 0,
          iJ = null;
        this.ignoreCameraMaxZ && eJ.activeCamera && !eJ._isInIntermediateRendering() && (FJ = eJ.activeCamera.maxZ, iJ = eJ.activeCamera, eJ.activeCamera.maxZ = 0, eJ.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const hJ = JJ.getRenderingMesh(),
          SJ = xJ.hardwareInstancedRendering[JJ._id] || hJ.hasThinInstances || !!this._userInstancedBuffersStorage && !JJ.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          RJ = this._instanceDataStorage,
          CJ = JJ.et();
        if (!CJ) return iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), this;
        if (RJ.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === CJ) {
          if (CJ._storeEffectOnSubMeshes && !JJ._drawWrapper?._wasPreviouslyReady || !CJ._storeEffectOnSubMeshes && !CJ._getDrawWrapper()._wasPreviouslyReady) return iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), this
        } else {
          if (CJ._storeEffectOnSubMeshes) {
            if (!CJ.isReadyForSubMesh(this, JJ, SJ)) return iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), this
          } else if (!CJ.isReady(this, SJ)) return iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = CJ
        }
        if (ZJ) {
          const JJ = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === JJ.alphaModes.length) sJ.setAlphaMode(JJ.alphaMode);
          else
            for (let ZJ = 0; ZJ < JJ.alphaModes.length; ZJ++) {
              const cJ = JJ.alphaModes[ZJ];
              sJ.setAlphaMode(void 0 !== cJ ? cJ : 2, !1, ZJ)
            }
        }
        let tJ;
        tJ = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? JJ._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const gJ = tJ?.effect ?? null;
        for (let AJ = 0, bJ = eJ._beforeRenderingMeshStage; AJ < bJ.length; AJ++) {
          bJ[AJ].action(this, JJ, xJ, gJ)
        }
        if (!tJ || !gJ) return iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), this;
        const pJ = cJ || this;
        let qJ;
        if (!RJ.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const JJ = pJ._getWorldMatrixDeterminant();
          qJ = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), JJ < 0 && (qJ = qJ === GJ.b.ClockWiseSideOrientation ? GJ.b.CounterClockWiseSideOrientation : GJ.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = qJ
        }
        const jJ = this._internalMeshDataInfo._effectiveMaterial._preBind(tJ, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && sJ.setDepthWrite(!0);
        const IJ = this._internalMeshDataInfo._effectiveMaterial,
          wJ = IJ.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), SJ || this._bind(JJ, gJ, wJ, !1);
        const LJ = pJ.getWorldMatrix();
        IJ._storeEffectOnSubMeshes ? IJ.bindForSubMesh(LJ, this, JJ) : IJ.bind(LJ, this);
        try {
          kJ.b._BindAttachmentsForEffect(sJ, gJ) && (!IJ.backFaceCulling && IJ.separateCullingPass && (sJ.setState(!0, IJ.zOffset, !1, !jJ, IJ.cullBackFaces, IJ.stencil, IJ.zOffsetUnits), this._processRendering(this, JJ, gJ, wJ, xJ, SJ, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), sJ.setState(!0, IJ.zOffset, !1, jJ, IJ.cullBackFaces, IJ.stencil, IJ.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(JJ)), this._processRendering(this, JJ, gJ, wJ, xJ, SJ, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          kJ.b._RestoreAttachments(sJ)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let AJ = 0, bJ = eJ._afterRenderingMeshStage; AJ < bJ.length; AJ++) {
          bJ[AJ].action(this, JJ, xJ, gJ)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), iJ && (iJ.maxZ = FJ, eJ.updateTransformMatrix(!0)), 2 !== eJ.performancePriority || RJ.isFrozen || this._freeze(), this
      }
      _renderRunFollower(JJ, ZJ) {
        const cJ = this._scene,
          eJ = cJ._engine;
        if (eJ.isWebGPU || JJ._mesh !== this || 0 !== this.instances.length || this.render !== UJ.prototype.render) return !1;
        const sJ = JJ.et();
        if (!sJ || sJ !== cJ._cachedMaterial || void 0 === sJ._canBindRunFollower) return !1;
        const nJ = JJ._drawWrapper,
          WJ = nJ?.effect;
        if (!WJ || WJ !== cJ._cachedEffect || this.visibility !== cJ._cachedVisibility || nJ._forceRebindOnNextCall) return !1;
        const PJ = this.hasThinInstances;
        if (!PJ && this._userInstancedBuffersStorage) return !1;
        if (!nJ._wasPreviouslyReady || nJ._wasPreviouslyUsingInstances !== PJ) return !1;
        const xJ = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || cJ._isInIntermediateRendering() || 0 !== cJ._beforeRenderingMeshStage.length || 0 !== cJ._afterRenderingMeshStage.length || xJ._onBeforeRenderObservable?.hasObservers() || xJ._onBeforeBindObservable?.hasObservers() || xJ._onAfterRenderObservable?.hasObservers()) return !1;
        const FJ = this.occlusionType;
        if (void 0 !== FJ && FJ !== QJ.e.OCCLUSION_TYPE_NONE || !sJ._canBindRunFollower(cJ, eJ, this, JJ, WJ)) return !1;
        const iJ = this._internalAbstractMeshDataInfo,
          hJ = iJ._isActiveIntermediate;
        hJ ? iJ._isActiveIntermediate = !1 : iJ._isActive = !1;
        const SJ = cJ.activeCameras?.length ?? 0;
        (SJ > 1 && cJ.activeCamera === cJ.activeCameras[0] || SJ <= 1) && this._checkOcclusionQuery(!1);
        const RJ = this._getInstancesRenderList(JJ._id);
        if (RJ.mustReturn) return !0;
        if (!PJ && !RJ.renderSelf[JJ._id]) return hJ ? iJ._isActiveIntermediate = !0 : iJ._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (xJ._effectiveMaterial = sJ, ZJ)
          if (1 === sJ.alphaModes.length) eJ.setAlphaMode(sJ.alphaMode);
          else
            for (let tJ = 0; tJ < sJ.alphaModes.length; tJ++) {
              const JJ = sJ.alphaModes[tJ];
              eJ.setAlphaMode(void 0 !== JJ ? JJ : 2, !1, tJ)
            }
        if (sJ.backFaceCulling || null !== sJ.sideOrientation || sJ._twoSidedLighting) {
          const JJ = this._getWorldMatrixDeterminant();
          let ZJ = sJ._getEffectiveOrientation(this);
          JJ < 0 && (ZJ = ZJ === GJ.b.ClockWiseSideOrientation ? GJ.b.CounterClockWiseSideOrientation : GJ.b.ClockWiseSideOrientation), xJ._effectiveSideOrientation = ZJ
        }
        sJ._preBind(nJ, xJ._effectiveSideOrientation), sJ.forceDepthWrite && eJ.setDepthWrite(!0);
        const CJ = sJ.fillMode;
        return PJ || this._bind(JJ, WJ, CJ, !1), sJ._bindRunFollower(this.getWorldMatrix(), this, JJ, WJ), this._processRendering(this, JJ, WJ, CJ, RJ, PJ, this._onBeforeDraw, sJ), sJ.unbind(), 2 === cJ.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(aJ.j.MatricesWeightsKind) && (this.isVerticesDataPresent(aJ.j.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const JJ = this.getVerticesData(aJ.j.MatricesWeightsKind),
          ZJ = JJ.length;
        for (let cJ = 0; cJ < ZJ; cJ += 4) {
          const ZJ = JJ[cJ] + JJ[cJ + 1] + JJ[cJ + 2] + JJ[cJ + 3];
          if (0 === ZJ) JJ[cJ] = 1;
          else {
            const eJ = 1 / ZJ;
            JJ[cJ] *= eJ, JJ[cJ + 1] *= eJ, JJ[cJ + 2] *= eJ, JJ[cJ + 3] *= eJ
          }
        }
        this.setVerticesData(aJ.j.MatricesWeightsKind, JJ)
      }
      _normalizeSkinWeightsAndExtra() {
        const JJ = this.getVerticesData(aJ.j.MatricesWeightsExtraKind),
          ZJ = this.getVerticesData(aJ.j.MatricesWeightsKind),
          cJ = ZJ.length;
        for (let eJ = 0; eJ < cJ; eJ += 4) {
          let cJ = ZJ[eJ] + ZJ[eJ + 1] + ZJ[eJ + 2] + ZJ[eJ + 3];
          if (cJ += JJ[eJ] + JJ[eJ + 1] + JJ[eJ + 2] + JJ[eJ + 3], 0 === cJ) ZJ[eJ] = 1;
          else {
            const sJ = 1 / cJ;
            ZJ[eJ] *= sJ, ZJ[eJ + 1] *= sJ, ZJ[eJ + 2] *= sJ, ZJ[eJ + 3] *= sJ, JJ[eJ] *= sJ, JJ[eJ + 1] *= sJ, JJ[eJ + 2] *= sJ, JJ[eJ + 3] *= sJ
          }
        }
        this.setVerticesData(aJ.j.MatricesWeightsKind, ZJ), this.setVerticesData(aJ.j.MatricesWeightsKind, JJ)
      }
      validateSkinning() {
        const JJ = this.getVerticesData(aJ.j.MatricesWeightsExtraKind),
          ZJ = this.getVerticesData(aJ.j.MatricesWeightsKind);
        if (null === ZJ || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Eh: "not skinned"
        };
        const cJ = ZJ.length;
        let eJ = 0,
          sJ = 0,
          nJ = 0,
          WJ = 0;
        const PJ = null === JJ ? 4 : 8,
          xJ = [];
        for (let RJ = 0; RJ <= PJ; RJ++) xJ[RJ] = 0;
        for (let RJ = 0; RJ < cJ; RJ += 4) {
          let cJ = ZJ[RJ],
            FJ = cJ,
            iJ = 0 === FJ ? 0 : 1;
          for (let sJ = 1; sJ < PJ; sJ++) {
            const nJ = sJ < 4 ? ZJ[RJ + sJ] : JJ[RJ + sJ - 4];
            nJ > cJ && eJ++, 0 !== nJ && iJ++, FJ += nJ, cJ = nJ
          }
          if (xJ[iJ]++, iJ > nJ && (nJ = iJ), 0 === FJ) sJ++;
          else {
            const cJ = 1 / FJ;
            let eJ = 0;
            for (let sJ = 0; sJ < PJ; sJ++) eJ += sJ < 4 ? Math.abs(ZJ[RJ + sJ] - ZJ[RJ + sJ] * cJ) : Math.abs(JJ[RJ + sJ - 4] - JJ[RJ + sJ - 4] * cJ);
            eJ > .001 && WJ++
          }
        }
        const FJ = this.skeleton.bones.length,
          iJ = this.getVerticesData(aJ.j.MatricesIndicesKind),
          hJ = this.getVerticesData(aJ.j.MatricesIndicesExtraKind);
        let SJ = 0;
        for (let RJ = 0; RJ < cJ; RJ += 4)
          for (let JJ = 0; JJ < PJ; JJ++) {
            const ZJ = JJ < 4 ? iJ[RJ + JJ] : hJ[RJ + JJ - 4];
            (ZJ >= FJ || ZJ < 0) && SJ++
          }
        return {
          skinned: !0,
          valid: 0 === sJ && 0 === WJ && 0 === SJ,
          Eh: "Number of Weights = " + cJ / 4 + "\nMaximum influences = " + nJ + "\nMissing Weights = " + sJ + "\nNot Sorted = " + eJ + "\nNot Normalized = " + WJ + "\nWeightCounts = [" + xJ + "]\nNumber of bones = " + FJ + "\nBad Bone Indices = " + SJ
        }
      }
      _checkDelayState() {
        const JJ = this.rM();
        return this._geometry ? this._geometry.load(JJ) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(JJ)), this
      }
      _queueLoad(JJ) {
        JJ.addPendingData(this);
        const ZJ = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const cJ = await JJ._loadDelayedFileAsync(this.delayLoadingFile, ZJ, !0);
            cJ instanceof ArrayBuffer ? this._delayLoadingFunction(cJ, this) : this._delayLoadingFunction(JSON.parse(cJ), this);
            for (const JJ of this.instances) JJ.refreshBoundingInfo(), JJ._syncSubMeshes();
            this.delayLoadState = 1, JJ.removePendingData(this)
          } catch (cJ) {
            JJ.removePendingData(this), JJ.uH || uJ.b.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${cJ}`)
          }
        })(), this
      }
      isInFrustum(JJ) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(JJ) && (this._checkDelayState(), !0))
      }
      setMaterialById(JJ) {
        const ZJ = this.rM().materials;
        let cJ;
        for (cJ = ZJ.length - 1; cJ > -1; cJ--)
          if (ZJ[cJ].id === JJ) return this.material = ZJ[cJ], this;
        const eJ = this.rM().multiMaterials;
        for (cJ = eJ.length - 1; cJ > -1; cJ--)
          if (eJ[cJ].id === JJ) return this.material = eJ[cJ], this;
        return this
      }
      getAnimatables() {
        const JJ = [];
        return this.material && JJ.push(this.material), this.skeleton && JJ.push(this.skeleton), JJ
      }
      bakeTransformIntoVertices(JJ) {
        if (!this.isVerticesDataPresent(aJ.j.PositionKind)) return this;
        const ZJ = this.TE.splice(0);
        this._resetPointsArrayCache();
        let cJ = this.getVerticesData(aJ.j.PositionKind);
        const eJ = bJ.o.Zero();
        let sJ;
        for (sJ = 0; sJ < cJ.length; sJ += 3) bJ.o.TransformCoordinatesFromFloatsToRef(cJ[sJ], cJ[sJ + 1], cJ[sJ + 2], JJ, eJ).toArray(cJ, sJ);
        if (this.setVerticesData(aJ.j.PositionKind, cJ, this.getVertexBuffer(aJ.j.PositionKind).isUpdatable()), this.isVerticesDataPresent(aJ.j.NormalKind)) {
          for (cJ = this.getVerticesData(aJ.j.NormalKind), sJ = 0; sJ < cJ.length; sJ += 3) bJ.o.TransformNormalFromFloatsToRef(cJ[sJ], cJ[sJ + 1], cJ[sJ + 2], JJ, eJ).normalize().toArray(cJ, sJ);
          this.setVerticesData(aJ.j.NormalKind, cJ, this.getVertexBuffer(aJ.j.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(aJ.j.TangentKind)) {
          for (cJ = this.getVerticesData(aJ.j.TangentKind), sJ = 0; sJ < cJ.length; sJ += 4) bJ.o.TransformNormalFromFloatsToRef(cJ[sJ], cJ[sJ + 1], cJ[sJ + 2], JJ, eJ).normalize().toArray(cJ, sJ);
          this.setVerticesData(aJ.j.TangentKind, cJ, this.getVertexBuffer(aJ.j.TangentKind).isUpdatable())
        }
        return JJ.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.TE = ZJ, this
      }
      bakeCurrentTransformIntoVertices() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(JJ), this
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (ZJ && void 0 === ZJ._addToSceneRootNodes) {
          const cJ = ZJ;
          return XJ.source = this, XJ.doNotCloneChildren = cJ.doNotCloneChildren, XJ.clonePhysicsImpostor = cJ.clonePhysicsImpostor, XJ.cloneThinInstances = cJ.cloneThinInstances, new UJ(JJ, this.rM(), XJ)
        }
        return new UJ(JJ, this.rM(), ZJ, this, cJ, eJ)
      }
      dispose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const cJ = this._internalMeshDataInfo;
        if (cJ._onBeforeDrawObservable && cJ._onBeforeDrawObservable.clear(), cJ._onBeforeBindObservable && cJ._onBeforeBindObservable.clear(), cJ._onBeforeRenderObservable && cJ._onBeforeRenderObservable.clear(), cJ._onAfterRenderObservable && cJ._onAfterRenderObservable.clear(), cJ._onBetweenPassObservable && cJ._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (cJ.meshMap)
            for (const JJ in cJ.meshMap) {
              const ZJ = cJ.meshMap[JJ];
              ZJ && (ZJ._internalMeshDataInfo._source = null, cJ.meshMap[JJ] = void 0)
            }
          cJ._source && cJ._source._internalMeshDataInfo.meshMap && (cJ._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const JJ = this.rM().meshes;
          for (const ZJ of JJ) {
            const JJ = ZJ;
            JJ._internalMeshDataInfo && JJ._internalMeshDataInfo._source && JJ._internalMeshDataInfo._source === this && (JJ._internalMeshDataInfo._source = null)
          }
        }
        cJ._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(JJ, ZJ)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          PJ = arguments.length > 7 ? arguments[7] : void 0;
        const xJ = this.rM();
        return (0, jJ.r)(JJ, (JJ => {
          const PJ = JJ.width,
            xJ = JJ.height,
            FJ = this.TC().createCanvas(PJ, xJ).getContext("2d");
          FJ.drawImage(JJ, 0, 0);
          const iJ = FJ.getImageData(0, 0, PJ, xJ).data;
          this.applyDisplacementMapFromBuffer(iJ, PJ, xJ, ZJ, cJ, sJ, nJ, WJ), eJ && eJ(this)
        }), PJ || (() => {}), xJ.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(aJ.j.PositionKind) || !this.isVerticesDataPresent(aJ.j.NormalKind) || !this.isVerticesDataPresent(aJ.j.UVKind)) return uJ.b.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const xJ = this.getVerticesData(aJ.j.PositionKind, !0, !0),
          FJ = this.getVerticesData(aJ.j.NormalKind),
          iJ = this.getVerticesData(aJ.j.UVKind);
        let hJ = bJ.o.Zero();
        const SJ = bJ.o.Zero(),
          RJ = bJ.n.Zero();
        nJ = nJ || bJ.n.Zero(), WJ = WJ || new bJ.n(1, 1);
        for (let CJ = 0; CJ < xJ.length; CJ += 3) {
          bJ.o.FromArrayToRef(xJ, CJ, hJ), bJ.o.FromArrayToRef(FJ, CJ, SJ), bJ.n.FromArrayToRef(iJ, CJ / 3 * 2, RJ);
          const PJ = 4 * ((Math.abs(RJ.x * WJ.x + nJ.x % 1) * (ZJ - 1) % ZJ | 0) + (Math.abs(RJ.y * WJ.y + nJ.y % 1) * (cJ - 1) % cJ | 0) * ZJ),
            tJ = .3 * (JJ[PJ] / 255) + .59 * (JJ[PJ + 1] / 255) + .11 * (JJ[PJ + 2] / 255);
          SJ.normalize(), SJ.scaleInPlace(eJ + (sJ - eJ) * tJ), hJ = hJ.add(SJ), hJ.toArray(xJ, CJ)
        }
        return vJ.b.ComputeNormals(xJ, this.cnJ(), FJ), PJ ? (this.setVerticesData(aJ.j.PositionKind, xJ), this.setVerticesData(aJ.j.NormalKind, FJ), this.setVerticesData(aJ.j.UVKind, iJ)) : (this.updateVerticesData(aJ.j.PositionKind, xJ), this.updateVerticesData(aJ.j.NormalKind, FJ)), this
      }
      _getFlattenedNormals(JJ, ZJ) {
        const cJ = new Float32Array(3 * JJ.length);
        let eJ = 0;
        const sJ = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let nJ = 0; nJ < JJ.length; nJ += 3) {
          const WJ = bJ.o.FromArray(ZJ, 3 * JJ[nJ]),
            PJ = bJ.o.FromArray(ZJ, 3 * JJ[nJ + 1]),
            xJ = bJ.o.FromArray(ZJ, 3 * JJ[nJ + 2]),
            FJ = WJ.subtract(PJ),
            iJ = xJ.subtract(PJ),
            hJ = bJ.o.Normalize(bJ.o.Cross(FJ, iJ));
          sJ && hJ.scaleInPlace(-1);
          for (let JJ = 0; JJ < 3; JJ++) cJ[eJ++] = hJ.x, cJ[eJ++] = hJ.y, cJ[eJ++] = hJ.z
        }
        return cJ
      }
      _convertToUnIndexedMesh() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = this.getVerticesDataKinds().filter((JJ => !this.getVertexBuffer(JJ)?.getIsInstanced())),
          cJ = this.cnJ(!1, !0),
          eJ = {},
          sJ = (JJ, ZJ) => {
            const eJ = new Float32Array(cJ.length * ZJ);
            let sJ = 0;
            for (let nJ = 0; nJ < cJ.length; nJ++)
              for (let WJ = 0; WJ < ZJ; WJ++) eJ[sJ++] = JJ[cJ[nJ] * ZJ + WJ];
            return eJ
          },
          nJ = this.TY(),
          WJ = this.geometry ? this.TE.slice(0) : [];
        for (const PJ of ZJ) eJ[PJ] = this.getVerticesData(PJ);
        for (const PJ of ZJ) {
          const ZJ = this.getVertexBuffer(PJ),
            nJ = ZJ.getSize();
          if (JJ && PJ === aJ.j.NormalKind) {
            const JJ = this._getFlattenedNormals(cJ, eJ[aJ.j.PositionKind]);
            this.setVerticesData(aJ.j.NormalKind, JJ, ZJ.isUpdatable(), nJ)
          } else this.setVerticesData(PJ, sJ(eJ[PJ], nJ), ZJ.isUpdatable(), nJ)
        }
        if (this.morphTargetManager) {
          for (let ZJ = 0; ZJ < this.morphTargetManager.numTargets; ZJ++) {
            const eJ = this.morphTargetManager.getTarget(ZJ),
              nJ = eJ.getPositions();
            eJ.LPJ(sJ(nJ, 3));
            const WJ = eJ.getNormals();
            WJ && eJ.setNormals(JJ ? this._getFlattenedNormals(cJ, nJ) : sJ(WJ, 3));
            const PJ = eJ.getTangents();
            PJ && eJ.setTangents(sJ(PJ, 3));
            const xJ = eJ.getUVs();
            xJ && eJ.setUVs(sJ(xJ, 2));
            const FJ = eJ.getColors();
            FJ && eJ.setColors(sJ(FJ, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let PJ = 0; PJ < cJ.length; PJ++) cJ[PJ] = PJ;
        this.setIndices(cJ), this._unIndexed = !0, this.releaseSubMeshes();
        for (const PJ of WJ) {
          const JJ = PJ.TY();
          VJ.d.AddToMesh(PJ.materialIndex, PJ.indexStart, PJ.indexCount, PJ.indexStart, PJ.indexCount, this).setBoundingInfo(JJ)
        }
        return this.setBoundingInfo(nJ), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = vJ.b.ExtractFromMesh(this);
        let cJ;
        if (JJ && this.isVerticesDataPresent(aJ.j.NormalKind) && ZJ.normals) {
          for (cJ = 0; cJ < ZJ.normals.length; cJ++) ZJ.normals[cJ] *= -1;
          this.setVerticesData(aJ.j.NormalKind, ZJ.normals, this.isVertexBufferUpdatable(aJ.j.NormalKind))
        }
        if (ZJ.indices) {
          let JJ;
          for (cJ = 0; cJ < ZJ.indices.length; cJ += 3) JJ = ZJ.indices[cJ + 1], ZJ.indices[cJ + 1] = ZJ.indices[cJ + 2], ZJ.indices[cJ + 2] = JJ;
          this.setIndices(ZJ.indices, null, this.isVertexBufferUpdatable(aJ.j.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const ZJ = vJ.b.ExtractFromMesh(this),
          cJ = ZJ.indices && !Array.isArray(ZJ.indices) && Array.from ? Array.from(ZJ.indices) : ZJ.indices,
          eJ = ZJ.positions && !Array.isArray(ZJ.positions) && Array.from ? Array.from(ZJ.positions) : ZJ.positions,
          sJ = ZJ.uvs && !Array.isArray(ZJ.uvs) && Array.from ? Array.from(ZJ.uvs) : ZJ.uvs,
          nJ = ZJ.normals && !Array.isArray(ZJ.normals) && Array.from ? Array.from(ZJ.normals) : ZJ.normals;
        if (cJ && eJ) {
          ZJ.indices = cJ, ZJ.positions = eJ, sJ && (ZJ.uvs = sJ), nJ && (ZJ.normals = nJ);
          const WJ = JJ + 1,
            PJ = [];
          for (let JJ = 0; JJ < WJ + 1; JJ++) PJ[JJ] = [];
          let xJ, FJ;
          const iJ = new bJ.o(0, 0, 0),
            hJ = new bJ.o(0, 0, 0),
            SJ = new bJ.n(0, 0),
            RJ = [],
            CJ = [],
            tJ = [];
          let gJ, pJ, qJ, jJ = eJ.length;
          sJ && (pJ = sJ.length), nJ && (qJ = nJ.length);
          for (let JJ = 0; JJ < cJ.length; JJ += 3) {
            CJ[0] = cJ[JJ], CJ[1] = cJ[JJ + 1], CJ[2] = cJ[JJ + 2];
            for (let JJ = 0; JJ < 3; JJ++)
              if (xJ = CJ[JJ], FJ = CJ[(JJ + 1) % 3], void 0 === tJ[xJ] && void 0 === tJ[FJ] ? (tJ[xJ] = [], tJ[FJ] = []) : (void 0 === tJ[xJ] && (tJ[xJ] = []), void 0 === tJ[FJ] && (tJ[FJ] = [])), void 0 === tJ[xJ][FJ] && void 0 === tJ[FJ][xJ]) {
                tJ[xJ][FJ] = [], iJ.x = (eJ[3 * FJ] - eJ[3 * xJ]) / WJ, iJ.y = (eJ[3 * FJ + 1] - eJ[3 * xJ + 1]) / WJ, iJ.z = (eJ[3 * FJ + 2] - eJ[3 * xJ + 2]) / WJ, nJ && (hJ.x = (nJ[3 * FJ] - nJ[3 * xJ]) / WJ, hJ.y = (nJ[3 * FJ + 1] - nJ[3 * xJ + 1]) / WJ, hJ.z = (nJ[3 * FJ + 2] - nJ[3 * xJ + 2]) / WJ), sJ && (SJ.x = (sJ[2 * FJ] - sJ[2 * xJ]) / WJ, SJ.y = (sJ[2 * FJ + 1] - sJ[2 * xJ + 1]) / WJ), tJ[xJ][FJ].push(xJ);
                for (let JJ = 1; JJ < WJ; JJ++) tJ[xJ][FJ].push(eJ.length / 3), eJ[jJ++] = eJ[3 * xJ] + JJ * iJ.x, eJ[jJ++] = eJ[3 * xJ + 1] + JJ * iJ.y, eJ[jJ++] = eJ[3 * xJ + 2] + JJ * iJ.z, nJ && (nJ[qJ++] = nJ[3 * xJ] + JJ * hJ.x, nJ[qJ++] = nJ[3 * xJ + 1] + JJ * hJ.y, nJ[qJ++] = nJ[3 * xJ + 2] + JJ * hJ.z), sJ && (sJ[pJ++] = sJ[2 * xJ] + JJ * SJ.x, sJ[pJ++] = sJ[2 * xJ + 1] + JJ * SJ.y);
                tJ[xJ][FJ].push(FJ), tJ[FJ][xJ] = [], gJ = tJ[xJ][FJ].length;
                for (let JJ = 0; JJ < gJ; JJ++) tJ[FJ][xJ][JJ] = tJ[xJ][FJ][gJ - 1 - JJ]
              } PJ[0][0] = cJ[JJ], PJ[1][0] = tJ[cJ[JJ]][cJ[JJ + 1]][1], PJ[1][1] = tJ[cJ[JJ]][cJ[JJ + 2]][1];
            for (let ZJ = 2; ZJ < WJ; ZJ++) {
              PJ[ZJ][0] = tJ[cJ[JJ]][cJ[JJ + 1]][ZJ], PJ[ZJ][ZJ] = tJ[cJ[JJ]][cJ[JJ + 2]][ZJ], iJ.x = (eJ[3 * PJ[ZJ][ZJ]] - eJ[3 * PJ[ZJ][0]]) / ZJ, iJ.y = (eJ[3 * PJ[ZJ][ZJ] + 1] - eJ[3 * PJ[ZJ][0] + 1]) / ZJ, iJ.z = (eJ[3 * PJ[ZJ][ZJ] + 2] - eJ[3 * PJ[ZJ][0] + 2]) / ZJ, nJ && (hJ.x = (nJ[3 * PJ[ZJ][ZJ]] - nJ[3 * PJ[ZJ][0]]) / ZJ, hJ.y = (nJ[3 * PJ[ZJ][ZJ] + 1] - nJ[3 * PJ[ZJ][0] + 1]) / ZJ, hJ.z = (nJ[3 * PJ[ZJ][ZJ] + 2] - nJ[3 * PJ[ZJ][0] + 2]) / ZJ), sJ && (SJ.x = (sJ[2 * PJ[ZJ][ZJ]] - sJ[2 * PJ[ZJ][0]]) / ZJ, SJ.y = (sJ[2 * PJ[ZJ][ZJ] + 1] - sJ[2 * PJ[ZJ][0] + 1]) / ZJ);
              for (let JJ = 1; JJ < ZJ; JJ++) PJ[ZJ][JJ] = eJ.length / 3, eJ[jJ++] = eJ[3 * PJ[ZJ][0]] + JJ * iJ.x, eJ[jJ++] = eJ[3 * PJ[ZJ][0] + 1] + JJ * iJ.y, eJ[jJ++] = eJ[3 * PJ[ZJ][0] + 2] + JJ * iJ.z, nJ && (nJ[qJ++] = nJ[3 * PJ[ZJ][0]] + JJ * hJ.x, nJ[qJ++] = nJ[3 * PJ[ZJ][0] + 1] + JJ * hJ.y, nJ[qJ++] = nJ[3 * PJ[ZJ][0] + 2] + JJ * hJ.z), sJ && (sJ[pJ++] = sJ[2 * PJ[ZJ][0]] + JJ * SJ.x, sJ[pJ++] = sJ[2 * PJ[ZJ][0] + 1] + JJ * SJ.y)
            }
            PJ[WJ] = tJ[cJ[JJ + 1]][cJ[JJ + 2]], RJ.push(PJ[0][0], PJ[1][0], PJ[1][1]);
            for (let JJ = 1; JJ < WJ; JJ++) {
              let ZJ;
              for (ZJ = 0; ZJ < JJ; ZJ++) RJ.push(PJ[JJ][ZJ], PJ[JJ + 1][ZJ], PJ[JJ + 1][ZJ + 1]), RJ.push(PJ[JJ][ZJ], PJ[JJ + 1][ZJ + 1], PJ[JJ][ZJ + 1]);
              RJ.push(PJ[JJ][ZJ], PJ[JJ + 1][ZJ], PJ[JJ + 1][ZJ + 1])
            }
          }
          ZJ.indices = RJ, ZJ.applyToMesh(this, this.isVertexBufferUpdatable(aJ.j.PositionKind))
        } else uJ.b.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const JJ = vJ.b.ExtractFromMesh(this),
          ZJ = JJ.uvs,
          cJ = JJ.indices,
          eJ = JJ.positions,
          sJ = JJ.colors,
          nJ = JJ.matricesIndices,
          WJ = JJ.matricesWeights,
          PJ = JJ.matricesIndicesExtra,
          xJ = JJ.matricesWeightsExtra;
        if (void 0 === cJ || void 0 === eJ || null === cJ || null === eJ) uJ.b.Warn("VertexData contains empty entries");
        else {
          const FJ = [],
            iJ = [],
            hJ = [],
            SJ = [],
            RJ = [],
            CJ = [],
            tJ = [],
            gJ = [];
          let pJ, qJ = 0;
          const jJ = {};
          let IJ, wJ;
          for (let JJ = 0; JJ < cJ.length; JJ += 3) {
            wJ = [cJ[JJ], cJ[JJ + 1], cJ[JJ + 2]], pJ = [];
            for (let JJ = 0; JJ < 3; JJ++) {
              pJ[JJ] = "";
              for (let ZJ = 0; ZJ < 3; ZJ++) Math.abs(eJ[3 * wJ[JJ] + ZJ]) < 1e-8 && (eJ[3 * wJ[JJ] + ZJ] = 0), pJ[JJ] += eJ[3 * wJ[JJ] + ZJ] + "|"
            }
            if (pJ[0] != pJ[1] && pJ[0] != pJ[2] && pJ[1] != pJ[2])
              for (let JJ = 0; JJ < 3; JJ++) {
                if (IJ = jJ[pJ[JJ]], void 0 === IJ) {
                  jJ[pJ[JJ]] = qJ, IJ = qJ++;
                  for (let ZJ = 0; ZJ < 3; ZJ++) FJ.push(eJ[3 * wJ[JJ] + ZJ]);
                  if (null !== sJ && void 0 !== sJ)
                    for (let ZJ = 0; ZJ < 4; ZJ++) SJ.push(sJ[4 * wJ[JJ] + ZJ]);
                  if (null !== ZJ && void 0 !== ZJ)
                    for (let cJ = 0; cJ < 2; cJ++) hJ.push(ZJ[2 * wJ[JJ] + cJ]);
                  if (null !== nJ && void 0 !== nJ)
                    for (let ZJ = 0; ZJ < 4; ZJ++) RJ.push(nJ[4 * wJ[JJ] + ZJ]);
                  if (null !== WJ && void 0 !== WJ)
                    for (let ZJ = 0; ZJ < 4; ZJ++) CJ.push(WJ[4 * wJ[JJ] + ZJ]);
                  if (null !== PJ && void 0 !== PJ)
                    for (let ZJ = 0; ZJ < 4; ZJ++) tJ.push(PJ[4 * wJ[JJ] + ZJ]);
                  if (null !== xJ && void 0 !== xJ)
                    for (let ZJ = 0; ZJ < 4; ZJ++) gJ.push(xJ[4 * wJ[JJ] + ZJ])
                }
                iJ.push(IJ)
              }
          }
          const LJ = [];
          vJ.b.ComputeNormals(FJ, iJ, LJ), JJ.positions = FJ, JJ.indices = iJ, JJ.normals = LJ, null !== ZJ && void 0 !== ZJ && (JJ.uvs = hJ), null !== sJ && void 0 !== sJ && (JJ.colors = SJ), null !== nJ && void 0 !== nJ && (JJ.matricesIndices = RJ), null !== WJ && void 0 !== WJ && (JJ.matricesWeights = CJ), null !== PJ && void 0 !== PJ && (JJ.matricesIndicesExtra = tJ), null !== WJ && void 0 !== WJ && (JJ.matricesWeightsExtra = gJ), JJ.applyToMesh(this, this.isVertexBufferUpdatable(aJ.j.PositionKind))
        }
      }
      static _instancedMeshFactory(JJ, ZJ) {
        throw (0, KJ.h)("InstancedMesh")
      }
      static _PhysicsImpostorParser(JJ, ZJ, cJ) {
        throw (0, KJ.h)("PhysicsImpostor")
      }
      createInstance(JJ) {
        const ZJ = UJ._instancedMeshFactory(JJ, this);
        return ZJ.parent = this.parent, ZJ
      }
      synchronizeInstances() {
        for (let JJ = 0; JJ < this.instances.length; JJ++) {
          this.instances[JJ]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(JJ) {
        const ZJ = this.cnJ(),
          cJ = this.getVerticesData(aJ.j.PositionKind);
        if (!cJ || !ZJ) return this;
        const eJ = [];
        for (let nJ = 0; nJ < cJ.length; nJ += 3) eJ.push(bJ.o.FromArray(cJ, nJ));
        const sJ = [];
        return qJ.d.SyncAsyncForLoop(eJ.length, 40, (JJ => {
          const ZJ = eJ.length - 1 - JJ,
            cJ = eJ[ZJ];
          for (let nJ = 0; nJ < ZJ; ++nJ) {
            const JJ = eJ[nJ];
            if (cJ.equals(JJ)) {
              sJ[ZJ] = nJ;
              break
            }
          }
        }), (() => {
          for (let JJ = 0; JJ < ZJ.length; ++JJ) ZJ[JJ] = sJ[ZJ[JJ]] || ZJ[JJ];
          const cJ = this.TE.slice(0);
          this.setIndices(ZJ), this.TE = cJ, JJ && JJ(this)
        })), this
      }
      serialize() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        JJ.name = this.name, JJ.id = this.id, JJ.uniqueId = this.uniqueId, JJ.type = this.getClassName(), wJ.e && wJ.e.HasTags(this) && (JJ.tags = wJ.e.GetTags(this)), JJ.position = this.position.gsJ(), this.rotationQuaternion ? JJ.rotationQuaternion = this.rotationQuaternion.gsJ() : this.rotation && (JJ.rotation = this.rotation.gsJ()), JJ.Nh = this.Nh.gsJ(), this._postMultiplyPivotMatrix ? JJ.pivotMatrix = this.getPivotMatrix().gsJ() : JJ.localMatrix = this.getPivotMatrix().gsJ(), JJ.isEnabled = this.isEnabled(!1), JJ.isVisible = this.isVisible, JJ.infiniteDistance = this.infiniteDistance, JJ.pickable = this.Rg, JJ.receiveShadows = this.receiveShadows, JJ.billboardMode = this.billboardMode, JJ.visibility = this.visibility, JJ.oC = this.oC, JJ.checkCollisions = this.checkCollisions, JJ.ellipsoid = this.ellipsoid.gsJ(), JJ.ellipsoidOffset = this.ellipsoidOffset.gsJ(), JJ.ct = this.ct, JJ.isBlocker = this.isBlocker, JJ.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (JJ.hY = !0), this.parent && this.parent._serializeAsParent(JJ), JJ.isUnIndexed = this.isUnIndexed;
        const ZJ = this._geometry;
        if (ZJ && this.TE) {
          JJ.geometryUniqueId = ZJ.uniqueId, JJ.geometryId = ZJ.id, JJ.TE = [];
          for (let ZJ = 0; ZJ < this.TE.length; ZJ++) {
            const cJ = this.TE[ZJ];
            JJ.TE.push({
              materialIndex: cJ.materialIndex,
              verticesStart: cJ.verticesStart,
              verticesCount: cJ.verticesCount,
              indexStart: cJ.indexStart,
              indexCount: cJ.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (JJ.materialUniqueId = this.material.uniqueId, JJ.materialId = this.material.id) : (this.material = null, JJ.materialUniqueId = this._scene.defaultMaterial.uniqueId, JJ.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (JJ.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (JJ.skeletonId = this.skeleton.id, JJ.skeletonUniqueId = this.skeleton.uniqueId, JJ.numBoneInfluencers = this.numBoneInfluencers), this.rM()._getComponent(lJ.d.NAME_PHYSICSENGINE)) {
          const ZJ = this.getPhysicsImpostor?.();
          ZJ && (JJ.physicsMass = ZJ.getParam("RP"), JJ.physicsFriction = ZJ.getParam("friction"), JJ.physicsRestitution = ZJ.getParam("RP"), JJ.physicsImpostor = ZJ.type)
        }
        this.metadata && (JJ.metadata = this.metadata), 0 !== this.meshBlendingTag && (JJ.meshBlendingTag = this.meshBlendingTag), JJ.instances = [];
        for (let cJ = 0; cJ < this.instances.length; cJ++) {
          const ZJ = this.instances[cJ];
          if (ZJ.doNotSerialize) continue;
          const eJ = {
            name: ZJ.name,
            id: ZJ.id,
            isEnabled: ZJ.isEnabled(!1),
            isVisible: ZJ.isVisible,
            Rg: ZJ.Rg,
            checkCollisions: ZJ.checkCollisions,
            position: ZJ.position.gsJ(),
            Nh: ZJ.Nh.gsJ()
          };
          if (ZJ.parent && ZJ.parent._serializeAsParent(eJ), ZJ.rotationQuaternion ? eJ.rotationQuaternion = ZJ.rotationQuaternion.gsJ() : ZJ.rotation && (eJ.rotation = ZJ.rotation.gsJ()), this.rM()._getComponent(lJ.d.NAME_PHYSICSENGINE)) {
            const JJ = ZJ.getPhysicsImpostor?.();
            JJ && (eJ.physicsMass = JJ.getParam("RP"), eJ.physicsFriction = JJ.getParam("friction"), eJ.physicsRestitution = JJ.getParam("RP"), eJ.physicsImpostor = JJ.type)
          }
          ZJ.metadata && (eJ.metadata = ZJ.metadata), ZJ.actionManager && (eJ.actions = ZJ.actionManager.serialize(ZJ.name)), JJ.instances.push(eJ), YJ.e.AppendSerializedAnimations(ZJ, eJ), eJ.Mg = ZJ.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (JJ.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.icJ
          }, this._userThinInstanceBuffersStorage)) {
          const ZJ = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const JJ in this._userThinInstanceBuffersStorage.data) ZJ.data[JJ] = Array.from(this._userThinInstanceBuffersStorage.data[JJ]), ZJ.sizes[JJ] = this._userThinInstanceBuffersStorage.sizes[JJ], ZJ.strides[JJ] = this._userThinInstanceBuffersStorage.strides[JJ];
          JJ.thinInstances.userThinInstance = ZJ
        }
        return YJ.e.AppendSerializedAnimations(this, JJ), JJ.Mg = this.serializeAnimationRanges(), JJ.layerMask = this.layerMask, JJ.alphaIndex = this.alphaIndex, JJ.hasVertexAlpha = this.hasVertexAlpha, JJ.overlayAlpha = this.overlayAlpha, JJ.overlayColor = this.overlayColor.gsJ(), JJ.renderOverlay = this.renderOverlay, JJ.applyFog = this.applyFog, this.actionManager && (JJ.actions = this.actionManager.serialize(this.name)), JJ
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const JJ = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (JJ && JJ.vertexCount) {
          if (JJ.vertexCount !== this.getTotalVertices()) return uJ.b.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (JJ.isUsingTextureForTargets) return;
          for (let ZJ = 0; ZJ < JJ.numInfluencers; ZJ++) {
            const cJ = JJ.getActiveTarget(ZJ),
              eJ = cJ.getPositions();
            if (!eJ) return void uJ.b.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(aJ.j.PositionKind + ZJ, eJ, !1, 3);
            const sJ = cJ.getNormals();
            sJ && this.geometry.setVerticesData(aJ.j.NormalKind + ZJ, sJ, !1, 3);
            const nJ = cJ.getTangents();
            nJ && this.geometry.setVerticesData(aJ.j.TangentKind + ZJ, nJ, !1, 3);
            const WJ = cJ.getUVs();
            WJ && this.geometry.setVerticesData(aJ.j.UVKind + "_" + ZJ, WJ, !1, 2);
            const PJ = cJ.getUV2s();
            PJ && this.geometry.setVerticesData(aJ.j.UV2Kind + "_" + ZJ, PJ, !1, 2);
            const xJ = cJ.getColors();
            xJ && this.geometry.setVerticesData(aJ.j.ColorKind + ZJ, xJ, !1, 4)
          }
        } else {
          let JJ = 0;
          for (; this.geometry.isVerticesDataPresent(aJ.j.PositionKind + JJ);) this.geometry.removeVerticesData(aJ.j.PositionKind + JJ), this.geometry.isVerticesDataPresent(aJ.j.NormalKind + JJ) && this.geometry.removeVerticesData(aJ.j.NormalKind + JJ), this.geometry.isVerticesDataPresent(aJ.j.TangentKind + JJ) && this.geometry.removeVerticesData(aJ.j.TangentKind + JJ), this.geometry.isVerticesDataPresent(aJ.j.UVKind + "_" + JJ) && this.geometry.removeVerticesData(aJ.j.UVKind + "_" + JJ), this.geometry.isVerticesDataPresent(aJ.j.UV2Kind + "_" + JJ) && this.geometry.removeVerticesData(aJ.j.UV2Kind + "_" + JJ), this.geometry.isVerticesDataPresent(aJ.j.ColorKind + JJ) && this.geometry.removeVerticesData(aJ.j.ColorKind + JJ), JJ++
        }
      }
      static Parse(JJ, ZJ, cJ) {
        let eJ, sJ = !1;
        if (JJ.type && "LinesMesh" === JJ.type ? eJ = UJ._LinesMeshParser(JJ, ZJ) : JJ.type && "GroundMesh" === JJ.type ? eJ = UJ._GroundMeshParser(JJ, ZJ) : JJ.type && "GoldbergMesh" === JJ.type ? eJ = UJ._GoldbergMeshParser(JJ, ZJ) : JJ.type && "GreasedLineMesh" === JJ.type ? eJ = UJ._GreasedLineMeshParser(JJ, ZJ) : JJ.type && "TrailMesh" === JJ.type ? eJ = UJ._TrailMeshParser(JJ, ZJ) : JJ.type && "GaussianSplattingMesh" === JJ.type ? (eJ = JJ._isCompound ? UJ._GaussianSplattingCompoundMeshParser(JJ, ZJ) : UJ._GaussianSplattingMeshParser(JJ, ZJ), sJ = !0) : JJ.type && "GaussianSplattingPartProxyMesh" === JJ.type ? (eJ = UJ._GaussianSplattingPartProxyMeshParser(JJ, ZJ), sJ = !0) : eJ = new UJ(JJ.name, ZJ), eJ.id = JJ.id, eJ._waitingParsedUniqueId = JJ.uniqueId, wJ.e && wJ.e.AddTagsTo(eJ, JJ.tags), eJ.position = bJ.o.FromArray(JJ.position), void 0 !== JJ.metadata && (eJ.metadata = JJ.metadata), void 0 !== JJ.meshBlendingTag && (eJ.meshBlendingTag = JJ.meshBlendingTag), JJ.rotationQuaternion ? eJ.rotationQuaternion = bJ.f.FromArray(JJ.rotationQuaternion) : JJ.rotation && (eJ.rotation = bJ.o.FromArray(JJ.rotation)), eJ.Nh = bJ.o.FromArray(JJ.Nh), JJ.localMatrix ? eJ.setPreTransformMatrix(bJ.e.FromArray(JJ.localMatrix)) : JJ.pivotMatrix && eJ.setPivotMatrix(bJ.e.FromArray(JJ.pivotMatrix)), eJ.Xw(JJ.isEnabled), eJ.isVisible = JJ.isVisible, eJ.infiniteDistance = JJ.infiniteDistance, eJ.oC = !!JJ.oC, eJ.showBoundingBox = JJ.showBoundingBox, eJ.showSubMeshesBoundingBox = JJ.showSubMeshesBoundingBox, void 0 !== JJ.applyFog && (eJ.applyFog = JJ.applyFog), void 0 !== JJ.pickable && (eJ.Rg = JJ.pickable), void 0 !== JJ.alphaIndex && (eJ.alphaIndex = JJ.alphaIndex), eJ.receiveShadows = JJ.receiveShadows, void 0 !== JJ.billboardMode && (eJ.billboardMode = JJ.billboardMode), void 0 !== JJ.visibility && (eJ.visibility = JJ.visibility), eJ.checkCollisions = JJ.checkCollisions, eJ.ct = !!JJ.ct, JJ.ellipsoid && (eJ.ellipsoid = bJ.o.FromArray(JJ.ellipsoid)), JJ.ellipsoidOffset && (eJ.ellipsoidOffset = bJ.o.FromArray(JJ.ellipsoidOffset)), null != JJ.overrideMaterialSideOrientation && (eJ.sideOrientation = JJ.overrideMaterialSideOrientation), void 0 !== JJ.sideOrientation && (eJ.sideOrientation = JJ.sideOrientation), void 0 !== JJ.isBlocker && (eJ.isBlocker = JJ.isBlocker), eJ._shouldGenerateFlatShading = JJ.useFlatShading, JJ.hY && (eJ._waitingData.hY = JJ.hY), void 0 !== JJ.parentId && (eJ._waitingParentId = JJ.parentId), void 0 !== JJ.parentInstanceIndex && (eJ._waitingParentInstanceIndex = JJ.parentInstanceIndex), void 0 !== JJ.actions && (eJ._waitingData.actions = JJ.actions), void 0 !== JJ.overlayAlpha && (eJ.overlayAlpha = JJ.overlayAlpha), void 0 !== JJ.overlayColor && (eJ.overlayColor = EJ.b.FromArray(JJ.overlayColor)), void 0 !== JJ.renderOverlay && (eJ.renderOverlay = JJ.renderOverlay), eJ.isUnIndexed = !!JJ.isUnIndexed, eJ.hasVertexAlpha = JJ.hasVertexAlpha, JJ.delayLoadingFile ? (eJ.delayLoadState = 4, eJ.delayLoadingFile = cJ + JJ.delayLoadingFile, eJ.buildBoundingInfo(bJ.o.FromArray(JJ.boundingBoxMinimum), bJ.o.FromArray(JJ.boundingBoxMaximum)), JJ._binaryInfo && (eJ._binaryInfo = JJ._binaryInfo), eJ._delayInfo = [], JJ.hasUVs && eJ._delayInfo.push(aJ.j.UVKind), JJ.hasUVs2 && eJ._delayInfo.push(aJ.j.UV2Kind), JJ.hasUVs3 && eJ._delayInfo.push(aJ.j.UV3Kind), JJ.hasUVs4 && eJ._delayInfo.push(aJ.j.UV4Kind), JJ.hasUVs5 && eJ._delayInfo.push(aJ.j.UV5Kind), JJ.hasUVs6 && eJ._delayInfo.push(aJ.j.UV6Kind), JJ.hasColors && eJ._delayInfo.push(aJ.j.ColorKind), JJ.hasMatricesIndices && eJ._delayInfo.push(aJ.j.MatricesIndicesKind), JJ.hasMatricesWeights && eJ._delayInfo.push(aJ.j.MatricesWeightsKind), eJ._delayLoadingFunction = zJ.e._ImportGeometry, MJ.c.ForceFullSceneLoadingForIncremental && eJ._checkDelayState()) : sJ || zJ.e._ImportGeometry(JJ, eJ), JJ.materialUniqueId ? eJ._waitingMaterialId = JJ.materialUniqueId : JJ.materialId && (eJ._waitingMaterialId = JJ.materialId), JJ.morphTargetManagerId > -1 && (eJ._waitingMorphTargetManagerId = JJ.morphTargetManagerId), void 0 !== JJ.skeletonId && null !== JJ.skeletonId && (eJ.skeleton = ZJ.getLastSkeletonById(JJ.skeletonId), eJ._waitingSkeletonId = JJ.skeletonId, JJ.numBoneInfluencers && (eJ.numBoneInfluencers = JJ.numBoneInfluencers)), void 0 !== JJ.skeletonUniqueId && null !== JJ.skeletonUniqueId && (eJ._waitingSkeletonUniqueId = JJ.skeletonUniqueId), JJ.animations) {
          for (let ZJ = 0; ZJ < JJ.animations.length; ZJ++) {
            const cJ = JJ.animations[ZJ],
              sJ = (0, OJ.b)("BABYLON.Animation");
            sJ && eJ.animations.push(sJ.Parse(cJ))
          }
          HJ.c.ParseAnimationRanges(eJ, JJ, ZJ)
        }
        if (JJ.autoAnimate && ZJ.beginAnimation(eJ, JJ.autoAnimateFrom, JJ.autoAnimateTo, JJ.autoAnimateLoop, JJ.autoAnimateSpeed || 1), JJ.layerMask && !isNaN(JJ.layerMask) ? eJ.layerMask = Math.abs(parseInt(JJ.layerMask)) : eJ.layerMask = 268435455, JJ.physicsImpostor && (eJ.physicsImpostor = UJ._PhysicsImpostorParser(ZJ, eJ, JJ)), JJ.lodMeshIds && (eJ._waitingData.lods = {
            ids: JJ.lodMeshIds,
            distances: JJ.lodDistances ? JJ.lodDistances : null,
            coverages: JJ.lodCoverages ? JJ.lodCoverages : null
          }), JJ.instances)
          for (let nJ = 0; nJ < JJ.instances.length; nJ++) {
            const cJ = JJ.instances[nJ],
              sJ = eJ.createInstance(cJ.name);
            if (cJ.id && (sJ.id = cJ.id), wJ.e && (cJ.tags ? wJ.e.AddTagsTo(sJ, cJ.tags) : wJ.e.AddTagsTo(sJ, JJ.tags)), sJ.position = bJ.o.FromArray(cJ.position), void 0 !== cJ.metadata && (sJ.metadata = cJ.metadata), void 0 !== cJ.parentId && (sJ._waitingParentId = cJ.parentId), void 0 !== cJ.parentInstanceIndex && (sJ._waitingParentInstanceIndex = cJ.parentInstanceIndex), void 0 !== cJ.isEnabled && null !== cJ.isEnabled && sJ.Xw(cJ.isEnabled), void 0 !== cJ.isVisible && null !== cJ.isVisible && (sJ.isVisible = cJ.isVisible), void 0 !== cJ.Rg && null !== cJ.Rg && (sJ.Rg = cJ.Rg), cJ.rotationQuaternion ? sJ.rotationQuaternion = bJ.f.FromArray(cJ.rotationQuaternion) : cJ.rotation && (sJ.rotation = bJ.o.FromArray(cJ.rotation)), sJ.Nh = bJ.o.FromArray(cJ.Nh), void 0 != cJ.checkCollisions && null != cJ.checkCollisions && (sJ.checkCollisions = cJ.checkCollisions), void 0 != cJ.pickable && null != cJ.pickable && (sJ.Rg = cJ.pickable), void 0 != cJ.showBoundingBox && null != cJ.showBoundingBox && (sJ.showBoundingBox = cJ.showBoundingBox), void 0 != cJ.showSubMeshesBoundingBox && null != cJ.showSubMeshesBoundingBox && (sJ.showSubMeshesBoundingBox = cJ.showSubMeshesBoundingBox), void 0 != cJ.alphaIndex && null != cJ.showSubMeshesBoundingBox && (sJ.alphaIndex = cJ.alphaIndex), cJ.physicsImpostor && (sJ.physicsImpostor = UJ._PhysicsImpostorParser(ZJ, sJ, cJ)), void 0 !== cJ.actions && (sJ._waitingData.actions = cJ.actions), cJ.animations) {
              for (let JJ = 0; JJ < cJ.animations.length; JJ++) {
                const ZJ = cJ.animations[JJ],
                  eJ = (0, OJ.b)("BABYLON.Animation");
                eJ && sJ.animations.push(eJ.Parse(ZJ))
              }
              HJ.c.ParseAnimationRanges(sJ, cJ, ZJ), cJ.autoAnimate && ZJ.beginAnimation(sJ, cJ.autoAnimateFrom, cJ.autoAnimateTo, cJ.autoAnimateLoop, cJ.autoAnimateSpeed || 1)
            }
          }
        if (JJ.thinInstances) {
          const ZJ = JJ.thinInstances;
          if (eJ.icJ = !!ZJ.enablePicking, ZJ.matrixData ? (eJ.EJJ("matrix", new Float32Array(ZJ.matrixData), 16, !1), eJ._thinInstanceDataStorage.matrixBufferSize = ZJ.matrixBufferSize, eJ._thinInstanceDataStorage.instancesCount = ZJ.instancesCount) : eJ._thinInstanceDataStorage.matrixBufferSize = ZJ.matrixBufferSize, JJ.thinInstances.userThinInstance) {
            const ZJ = JJ.thinInstances.userThinInstance;
            for (const JJ in ZJ.data) eJ.EJJ(JJ, new Float32Array(ZJ.data[JJ]), ZJ.strides[JJ], !1), eJ._userThinInstanceBuffersStorage.sizes[JJ] = ZJ.sizes[JJ]
          }
        }
        return eJ
      }
      setPositionsForCPUSkinning() {
        const JJ = this._internalMeshDataInfo;
        if (!JJ._sourcePositions) {
          const ZJ = this.getVerticesData(aJ.j.PositionKind);
          if (!ZJ) return JJ._sourcePositions;
          JJ._sourcePositions = new Float32Array(ZJ), this.isVertexBufferUpdatable(aJ.j.PositionKind) || this.setVerticesData(aJ.j.PositionKind, ZJ, !0)
        }
        return JJ._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const JJ = this._internalMeshDataInfo;
        if (!JJ._sourceNormals) {
          const ZJ = this.getVerticesData(aJ.j.NormalKind);
          if (!ZJ) return JJ._sourceNormals;
          JJ._sourceNormals = new Float32Array(ZJ), this.isVertexBufferUpdatable(aJ.j.NormalKind) || this.setVerticesData(aJ.j.NormalKind, ZJ, !0)
        }
        return JJ._sourceNormals
      }
      applySkeleton(JJ) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.rM().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.rM().getFrameId(), !this.isVerticesDataPresent(aJ.j.PositionKind)) return this;
        if (!this.isVerticesDataPresent(aJ.j.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(aJ.j.MatricesWeightsKind)) return this;
        const ZJ = this.isVerticesDataPresent(aJ.j.NormalKind),
          cJ = this._internalMeshDataInfo;
        if (!cJ._sourcePositions) {
          const JJ = this.TE.slice();
          this.setPositionsForCPUSkinning(), this.TE = JJ
        }
        ZJ && !cJ._sourceNormals && this.setNormalsForCPUSkinning();
        let eJ = this.getVerticesData(aJ.j.PositionKind);
        if (!eJ) return this;
        eJ instanceof Float32Array || (eJ = new Float32Array(eJ));
        let sJ = this.getVerticesData(aJ.j.NormalKind);
        if (ZJ) {
          if (!sJ) return this;
          sJ instanceof Float32Array || (sJ = new Float32Array(sJ))
        }
        const nJ = this.getVerticesData(aJ.j.MatricesIndicesKind),
          WJ = this.getVerticesData(aJ.j.MatricesWeightsKind);
        if (!WJ || !nJ) return this;
        const PJ = this.numBoneInfluencers > 4,
          xJ = PJ ? this.getVerticesData(aJ.j.MatricesIndicesExtraKind) : null,
          FJ = PJ ? this.getVerticesData(aJ.j.MatricesWeightsExtraKind) : null,
          iJ = JJ.getTransformMatrices(this),
          hJ = bJ.o.Zero(),
          SJ = new bJ.e,
          RJ = new bJ.e;
        let CJ, tJ = 0;
        for (let gJ = 0; gJ < eJ.length; gJ += 3, tJ += 4) {
          let JJ;
          for (CJ = 0; CJ < 4; CJ++) JJ = WJ[tJ + CJ], JJ > 0 && (bJ.e.FromFloat32ArrayToRefScaled(iJ, Math.floor(16 * nJ[tJ + CJ]), JJ, RJ), SJ.addToSelf(RJ));
          if (PJ)
            for (CJ = 0; CJ < 4; CJ++) JJ = FJ[tJ + CJ], JJ > 0 && (bJ.e.FromFloat32ArrayToRefScaled(iJ, Math.floor(16 * xJ[tJ + CJ]), JJ, RJ), SJ.addToSelf(RJ));
          bJ.o.TransformCoordinatesFromFloatsToRef(cJ._sourcePositions[gJ], cJ._sourcePositions[gJ + 1], cJ._sourcePositions[gJ + 2], SJ, hJ), hJ.toArray(eJ, gJ), ZJ && (bJ.o.TransformNormalFromFloatsToRef(cJ._sourceNormals[gJ], cJ._sourceNormals[gJ + 1], cJ._sourceNormals[gJ + 2], SJ, hJ), hJ.toArray(sJ, gJ)), SJ.reset()
        }
        return this.updateVerticesData(aJ.j.PositionKind, eJ), ZJ && this.updateVerticesData(aJ.j.NormalKind, sJ), this
      }
      static MinMax(JJ) {
        let ZJ = null,
          cJ = null;
        for (const eJ of JJ) {
          const JJ = eJ.TY().boundingBox;
          ZJ && cJ ? (ZJ.minimizeInPlace(JJ.minimumWorld), cJ.maximizeInPlace(JJ.maximumWorld)) : (ZJ = JJ.minimumWorld.clone(), cJ = JJ.maximumWorld.clone())
        }
        return ZJ && cJ ? {
          min: ZJ,
          max: cJ
        } : {
          min: bJ.o.Zero(),
          max: bJ.o.Zero()
        }
      }
      static Center(JJ) {
        const ZJ = JJ instanceof Array ? UJ.MinMax(JJ) : JJ;
        return bJ.o.Center(ZJ.min, ZJ.max)
      }
      static MergeMeshes(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        return (0, LJ.n)(UJ._MergeMeshesCoroutine(JJ, ZJ, cJ, eJ, sJ, nJ, !1))
      }
      static async MergeMeshesAsync(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, LJ.j)(UJ._MergeMeshesCoroutine(JJ, ZJ, cJ, eJ, sJ, nJ, !0), (0, LJ.d)())
      }
      static * _MergeMeshesCoroutine(JJ) {
        let ZJ, cJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eJ = arguments.length > 2 ? arguments[2] : void 0,
          sJ = arguments.length > 3 ? arguments[3] : void 0,
          nJ = arguments.length > 4 ? arguments[4] : void 0,
          WJ = arguments.length > 5 ? arguments[5] : void 0,
          PJ = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (JJ = JJ.filter(Boolean)).length) return null;
        if (!eJ) {
          let cJ = 0;
          for (ZJ = 0; ZJ < JJ.length; ZJ++)
            if (cJ += JJ[ZJ].getTotalVertices(), cJ >= 65536) return uJ.b.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const xJ = JJ[0];
        WJ && (nJ = !1, JJ.sort(((JJ, ZJ) => (JJ.material?.uniqueId ?? -1) - (ZJ.material?.uniqueId ?? -1))));
        const FJ = new Array,
          iJ = new Array,
          hJ = new Array,
          SJ = JJ[0].sideOrientation;
        for (ZJ = 0; ZJ < JJ.length; ZJ++) {
          const cJ = JJ[ZJ];
          if (cJ.JY) return uJ.b.Warn("Cannot merge instance meshes."), null;
          if (SJ !== cJ.sideOrientation) return uJ.b.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (nJ || WJ) {
            const JJ = hJ.reduce(((JJ, ZJ) => Math.max(JJ, ZJ.start + ZJ.count)), 0);
            if (WJ)
              if (cJ.material) {
                const ZJ = cJ.material;
                if (ZJ instanceof dJ.d) {
                  for (let JJ = 0; JJ < ZJ.aJJ.length; JJ++) FJ.indexOf(ZJ.aJJ[JJ]) < 0 && FJ.push(ZJ.aJJ[JJ]);
                  for (let eJ = 0; eJ < cJ.TE.length; eJ++) iJ.push(FJ.indexOf(ZJ.aJJ[cJ.TE[eJ].materialIndex])), hJ.push({
                    start: JJ + cJ.TE[eJ].indexStart,
                    count: cJ.TE[eJ].indexCount
                  })
                } else {
                  FJ.indexOf(ZJ) < 0 && FJ.push(ZJ);
                  for (let eJ = 0; eJ < cJ.TE.length; eJ++) iJ.push(FJ.indexOf(ZJ)), hJ.push({
                    start: JJ + cJ.TE[eJ].indexStart,
                    count: cJ.TE[eJ].indexCount
                  })
                }
              } else
                for (let ZJ = 0; ZJ < cJ.TE.length; ZJ++) iJ.push(0), hJ.push({
                  start: JJ + cJ.TE[ZJ].indexStart,
                  count: cJ.TE[ZJ].indexCount
                });
            else hJ.push({
              start: JJ,
              count: cJ.getTotalIndices()
            })
          }
        }
        if (WJ && hJ.length > 1) {
          let JJ = 0;
          for (let ZJ = 1; ZJ < hJ.length; ZJ++) {
            const cJ = hJ[JJ],
              eJ = hJ[ZJ];
            iJ[ZJ] === iJ[JJ] && cJ.start + cJ.count === eJ.start ? cJ.count += eJ.count : (JJ++, hJ[JJ] = eJ, iJ[JJ] = iJ[ZJ])
          }
          hJ.length = JJ + 1, iJ.length = JJ + 1
        }
        const RJ = JJ => {
            const ZJ = JJ.computeWorldMatrix(!0);
            return {
              vertexData: vJ.b.ExtractFromMesh(JJ, !1, !1),
              transform: ZJ
            }
          },
          {
            vertexData: CJ,
            transform: tJ
          } = RJ(JJ[0]);
        PJ && (yield);
        const gJ = new Array(JJ.length - 1);
        for (let LJ = 1; LJ < JJ.length; LJ++) gJ[LJ - 1] = RJ(JJ[LJ]), PJ && (yield);
        const pJ = CJ._mergeCoroutine(tJ, gJ, eJ, PJ, !cJ);
        let qJ = pJ.next();
        for (; !qJ.done;) PJ && (yield), qJ = pJ.next();
        const jJ = qJ.value;
        sJ || (sJ = new UJ(xJ.name + "_merged", xJ.rM()));
        const IJ = jJ._applyToCoroutine(sJ, void 0, PJ);
        let wJ = IJ.next();
        for (; !wJ.done;) PJ && (yield), wJ = IJ.next();
        if (sJ.checkCollisions = xJ.checkCollisions, sJ.sideOrientation = xJ.sideOrientation, cJ)
          for (ZJ = 0; ZJ < JJ.length; ZJ++) JJ[ZJ].dispose();
        if (nJ || WJ) {
          for (sJ.releaseSubMeshes(), ZJ = 0; ZJ < hJ.length;) VJ.d.CreateFromIndices(0, hJ[ZJ].start, hJ[ZJ].count, sJ, void 0, !1), ZJ++;
          for (const JJ of sJ.TE) JJ.refreshBoundingInfo();
          sJ.computeWorldMatrix(!0)
        }
        if (WJ) {
          const JJ = new dJ.d(xJ.name + "_merged", xJ.rM());
          JJ.aJJ = FJ;
          for (let ZJ = 0; ZJ < sJ.TE.length; ZJ++) sJ.TE[ZJ].materialIndex = iJ[ZJ];
          sJ.material = JJ
        } else sJ.material = xJ.material;
        return sJ
      }
      CJJ(JJ) {
        JJ._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(JJ)
      }
      gJJ(JJ) {
        const ZJ = JJ._indexInSourceMeshInstanceArray;
        if (-1 != ZJ) {
          if (ZJ !== this.instances.length - 1) {
            const JJ = this.instances[this.instances.length - 1];
            this.instances[ZJ] = JJ, JJ._indexInSourceMeshInstanceArray = ZJ
          }
          JJ._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === GJ.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(JJ) {
        const ZJ = this.rM();
        return ZJ.forcePointsCloud ? GJ.b.PointFillMode : ZJ.forceWireframe ? GJ.b.WireFrameFillMode : this.overrideRenderingFillMode ?? JJ
      }
      setMaterialByID(JJ) {
        return this.setMaterialById(JJ)
      }
      static CreateRibbon(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(JJ, ZJ, cJ, eJ, sJ, nJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(JJ, ZJ, cJ, eJ, sJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(JJ, ZJ, cJ, eJ, sJ, nJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(JJ, ZJ, cJ, eJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(JJ, ZJ, cJ, eJ, sJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(JJ, ZJ, cJ, eJ, sJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(JJ, ZJ, cJ, eJ, sJ, nJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(JJ, ZJ, cJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(JJ, ZJ, cJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(JJ, ZJ, cJ, eJ, sJ, nJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(JJ, ZJ, cJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(JJ) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    UJ.FRONTSIDE = vJ.b.FRONTSIDE, UJ.BACKSIDE = vJ.b.BACKSIDE, UJ.DOUBLESIDE = vJ.b.DOUBLESIDE, UJ.DEFAULTSIDE = vJ.b.DEFAULTSIDE, UJ.NO_CAP = 0, UJ.CAP_START = 1, UJ.CAP_END = 2, UJ.CAP_ALL = 3, UJ.NO_FLIP = 0, UJ.FLIP_TILE = 1, UJ.ROTATE_TILE = 2, UJ.FLIP_ROW = 3, UJ.ROTATE_ROW = 4, UJ.FLIP_N_ROTATE_TILE = 5, UJ.FLIP_N_ROTATE_ROW = 6, UJ.CENTER = 0, UJ.LEFT = 1, UJ.RIGHT = 2, UJ.TOP = 3, UJ.BOTTOM = 4, UJ.INSTANCEDMESH_SORT_TRANSPARENT = !1, UJ._GroundMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GroundMesh")
    }, UJ._GoldbergMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GoldbergMesh")
    }, UJ._LinesMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("LinesMesh")
    }, UJ._GreasedLineMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GreasedLineMesh")
    }, UJ._GreasedLineRibbonMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GreasedLineRibbonMesh")
    }, UJ._TrailMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("TrailMesh")
    }, UJ._GaussianSplattingMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GaussianSplattingMesh")
    }, UJ._GaussianSplattingPartProxyMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GaussianSplattingPartProxyMesh")
    }, UJ._GaussianSplattingCompoundMeshParser = (JJ, ZJ) => {
      throw (0, KJ.h)("GaussianSplattingCompoundMesh")
    };
    let TJ = !1;

    function oJ() {
      TJ || (TJ = !0, (0, OJ.f)("BABYLON.Mesh", UJ))
    }(eJ = UJ.prototype).rY ?? (eJ.rY = (0, KJ.g)("Mesh", "rY")), (sJ = UJ.prototype).simplify ?? (sJ.simplify = (0, KJ.g)("Mesh", "simplify")), (nJ = UJ.prototype).thinInstanceAdd ?? (nJ.thinInstanceAdd = (0, KJ.g)("Mesh", "thinInstanceAdd")), (WJ = UJ.prototype).thinInstanceAddSelf ?? (WJ.thinInstanceAddSelf = (0, KJ.g)("Mesh", "thinInstanceAddSelf")), (PJ = UJ.prototype).thinInstanceRegisterAttribute ?? (PJ.thinInstanceRegisterAttribute = (0, KJ.g)("Mesh", "thinInstanceRegisterAttribute")), (xJ = UJ.prototype).thinInstanceSetMatrixAt ?? (xJ.thinInstanceSetMatrixAt = (0, KJ.g)("Mesh", "thinInstanceSetMatrixAt")), (FJ = UJ.prototype).thinInstanceSetAttributeAt ?? (FJ.thinInstanceSetAttributeAt = (0, KJ.g)("Mesh", "thinInstanceSetAttributeAt")), (iJ = UJ.prototype).EJJ ?? (iJ.EJJ = (0, KJ.g)("Mesh", "EJJ")), (hJ = UJ.prototype).thinInstanceGetWorldMatrices ?? (hJ.thinInstanceGetWorldMatrices = (0, KJ.g)("Mesh", "thinInstanceGetWorldMatrices")), (SJ = UJ.prototype).IJJ ?? (SJ.IJJ = (0, KJ.g)("Mesh", "IJJ")), (RJ = UJ.prototype).thinInstancePartialBufferUpdate ?? (RJ.thinInstancePartialBufferUpdate = (0, KJ.g)("Mesh", "thinInstancePartialBufferUpdate")), (CJ = UJ.prototype).thinInstanceRefreshBoundingInfo ?? (CJ.thinInstanceRefreshBoundingInfo = (0, KJ.g)("Mesh", "thinInstanceRefreshBoundingInfo")), (tJ = UJ.prototype).getEmittedParticleSystems ?? (tJ.getEmittedParticleSystems = (0, KJ.g)("Mesh", "getEmittedParticleSystems")), (gJ = UJ.prototype).getHierarchyEmittedParticleSystems ?? (gJ.getHierarchyEmittedParticleSystems = (0, KJ.g)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(UJ.prototype, "edgesShareWithInstances") || Object.defineProperty(UJ.prototype, "edgesShareWithInstances", (0, KJ.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(UJ.prototype, "icJ") || Object.defineProperty(UJ.prototype, "icJ", (0, KJ.f)("Mesh", "icJ")), Object.getOwnPropertyDescriptor(UJ.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(UJ.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, KJ.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(UJ.prototype, "iJJ") || Object.defineProperty(UJ.prototype, "iJJ", (0, KJ.f)("Mesh", "iJJ"))
  },
  42377: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ
    });
    var eJ = cJ(41949),
      sJ = cJ(38579),
      nJ = cJ(42085),
      WJ = cJ(41835),
      PJ = cJ(38702),
      xJ = cJ(40256),
      FJ = cJ(41952),
      iJ = cJ(42372),
      hJ = cJ(42e3),
      SJ = cJ(42248);
    class RJ {}
    let CJ = (() => {
      var JJ;
      let ZJ, cJ, CJ, tJ, gJ = [];
      return JJ = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, iJ.g)(this._applyToCoroutine.bind(this)), this.uniqueId = JJ._UniqueIdGenerator, JJ._UniqueIdGenerator++
        }
        set(JJ, ZJ) {
          switch (JJ.length || xJ.b.Warn(`Setting vertex data kind '${ZJ}' with an empty array`), ZJ) {
            case nJ.j.PositionKind:
              this.positions = JJ;
              break;
            case nJ.j.NormalKind:
              this.normals = JJ;
              break;
            case nJ.j.TangentKind:
              this.tangents = JJ;
              break;
            case nJ.j.UVKind:
              this.uvs = JJ;
              break;
            case nJ.j.UV2Kind:
              this.uvs2 = JJ;
              break;
            case nJ.j.UV3Kind:
              this.uvs3 = JJ;
              break;
            case nJ.j.UV4Kind:
              this.uvs4 = JJ;
              break;
            case nJ.j.UV5Kind:
              this.uvs5 = JJ;
              break;
            case nJ.j.UV6Kind:
              this.uvs6 = JJ;
              break;
            case nJ.j.ColorKind:
              this.colors = JJ;
              break;
            case nJ.j.MatricesIndicesKind:
              this.matricesIndices = JJ;
              break;
            case nJ.j.MatricesWeightsKind:
              this.matricesWeights = JJ;
              break;
            case nJ.j.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = JJ;
              break;
            case nJ.j.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = JJ
          }
        }
        applyToMesh(JJ, ZJ) {
          return this._applyTo(JJ, ZJ, !1), this
        }
        applyToGeometry(JJ, ZJ) {
          return this._applyTo(JJ, ZJ, !1), this
        }
        updateMesh(JJ) {
          return this._update(JJ), this
        }
        updateGeometry(JJ) {
          return this._update(JJ), this
        }* _applyToCoroutine(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (JJ.setVerticesData(nJ.j.PositionKind, this.positions, ZJ), cJ && (yield)), this.normals && (JJ.setVerticesData(nJ.j.NormalKind, this.normals, ZJ), cJ && (yield)), this.tangents && (JJ.setVerticesData(nJ.j.TangentKind, this.tangents, ZJ), cJ && (yield)), this.uvs && (JJ.setVerticesData(nJ.j.UVKind, this.uvs, ZJ), cJ && (yield)), this.uvs2 && (JJ.setVerticesData(nJ.j.UV2Kind, this.uvs2, ZJ), cJ && (yield)), this.uvs3 && (JJ.setVerticesData(nJ.j.UV3Kind, this.uvs3, ZJ), cJ && (yield)), this.uvs4 && (JJ.setVerticesData(nJ.j.UV4Kind, this.uvs4, ZJ), cJ && (yield)), this.uvs5 && (JJ.setVerticesData(nJ.j.UV5Kind, this.uvs5, ZJ), cJ && (yield)), this.uvs6 && (JJ.setVerticesData(nJ.j.UV6Kind, this.uvs6, ZJ), cJ && (yield)), this.colors) {
            const eJ = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            JJ.setVerticesData(nJ.j.ColorKind, this.colors, ZJ, eJ), this.hasVertexAlpha && void 0 !== JJ.hasVertexAlpha && (JJ.hasVertexAlpha = !0), cJ && (yield)
          }
          if (this.matricesIndices && (JJ.setVerticesData(nJ.j.MatricesIndicesKind, this.matricesIndices, ZJ), cJ && (yield)), this.matricesWeights && (JJ.setVerticesData(nJ.j.MatricesWeightsKind, this.matricesWeights, ZJ), cJ && (yield)), this.matricesIndicesExtra && (JJ.setVerticesData(nJ.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, ZJ), cJ && (yield)), this.matricesWeightsExtra && (JJ.setVerticesData(nJ.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, ZJ), cJ && (yield)), this.indices ? (JJ.setIndices(this.indices, null, ZJ), cJ && (yield)) : JJ.setIndices([], null), JJ.TE && this.materialInfos && this.materialInfos.length > 1) {
            const ZJ = JJ;
            ZJ.TE = [];
            for (const JJ of this.materialInfos) new SJ.d(JJ.materialIndex, JJ.verticesStart, JJ.verticesCount, JJ.indexStart, JJ.indexCount, ZJ)
          }
          return this
        }
        _update(JJ, ZJ, cJ) {
          return this.positions && JJ.updateVerticesData(nJ.j.PositionKind, this.positions, ZJ, cJ), this.normals && JJ.updateVerticesData(nJ.j.NormalKind, this.normals, ZJ, cJ), this.tangents && JJ.updateVerticesData(nJ.j.TangentKind, this.tangents, ZJ, cJ), this.uvs && JJ.updateVerticesData(nJ.j.UVKind, this.uvs, ZJ, cJ), this.uvs2 && JJ.updateVerticesData(nJ.j.UV2Kind, this.uvs2, ZJ, cJ), this.uvs3 && JJ.updateVerticesData(nJ.j.UV3Kind, this.uvs3, ZJ, cJ), this.uvs4 && JJ.updateVerticesData(nJ.j.UV4Kind, this.uvs4, ZJ, cJ), this.uvs5 && JJ.updateVerticesData(nJ.j.UV5Kind, this.uvs5, ZJ, cJ), this.uvs6 && JJ.updateVerticesData(nJ.j.UV6Kind, this.uvs6, ZJ, cJ), this.colors && JJ.updateVerticesData(nJ.j.ColorKind, this.colors, ZJ, cJ), this.matricesIndices && JJ.updateVerticesData(nJ.j.MatricesIndicesKind, this.matricesIndices, ZJ, cJ), this.matricesWeights && JJ.updateVerticesData(nJ.j.MatricesWeightsKind, this.matricesWeights, ZJ, cJ), this.matricesIndicesExtra && JJ.updateVerticesData(nJ.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, ZJ, cJ), this.matricesWeightsExtra && JJ.updateVerticesData(nJ.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, ZJ, cJ), this.indices && JJ.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.length;
          const nJ = sJ.k.Jt[0],
            WJ = sJ.k.Jt[1];
          for (let PJ = cJ; PJ < cJ + eJ; PJ += 3) sJ.o.FromArrayToRef(JJ, PJ, nJ), sJ.o.TransformCoordinatesToRef(nJ, ZJ, WJ), JJ[PJ] = WJ.x, JJ[PJ + 1] = WJ.y, JJ[PJ + 2] = WJ.z
        }
        static _TransformVector3Normals(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.length;
          const nJ = sJ.k.Jt[0],
            WJ = sJ.k.Jt[1];
          for (let PJ = cJ; PJ < cJ + eJ; PJ += 3) sJ.o.FromArrayToRef(JJ, PJ, nJ), sJ.o.TransformNormalToRef(nJ, ZJ, WJ), JJ[PJ] = WJ.x, JJ[PJ + 1] = WJ.y, JJ[PJ + 2] = WJ.z
        }
        static _TransformVector4Normals(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.length;
          const nJ = sJ.k.Vector4[0],
            WJ = sJ.k.Vector4[1];
          for (let PJ = cJ; PJ < cJ + eJ; PJ += 4) sJ.r.FromArrayToRef(JJ, PJ, nJ), sJ.r.TransformNormalToRef(nJ, ZJ, WJ), JJ[PJ] = WJ.x, JJ[PJ + 1] = WJ.y, JJ[PJ + 2] = WJ.z, JJ[PJ + 3] = WJ.w
        }
        static _FlipFaces(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ.length;
          for (let eJ = ZJ; eJ < ZJ + cJ; eJ += 3) {
            const ZJ = JJ[eJ + 1];
            JJ[eJ + 1] = JJ[eJ + 2], JJ[eJ + 2] = ZJ
          }
        }
        transform(ZJ) {
          const cJ = ZJ.determinant() < 0;
          return this.positions && JJ._TransformVector3Coordinates(this.positions, ZJ), this.normals && JJ._TransformVector3Normals(this.normals, ZJ), this.tangents && JJ._TransformVector4Normals(this.tangents, ZJ), cJ && this.indices && JJ._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const ZJ = [];
          for (const cJ of this.materialInfos) {
            const eJ = new JJ;
            if (this.positions && (eJ.positions = this.positions.slice(3 * cJ.verticesStart, 3 * (cJ.verticesCount + cJ.verticesStart))), this.normals && (eJ.normals = this.normals.slice(3 * cJ.verticesStart, 3 * (cJ.verticesCount + cJ.verticesStart))), this.tangents && (eJ.tangents = this.tangents.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.colors && (eJ.colors = this.colors.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.uvs && (eJ.uvs = this.uvs.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.uvs2 && (eJ.uvs2 = this.uvs2.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.uvs3 && (eJ.uvs3 = this.uvs3.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.uvs4 && (eJ.uvs4 = this.uvs4.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.uvs5 && (eJ.uvs5 = this.uvs5.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.uvs6 && (eJ.uvs6 = this.uvs6.slice(2 * cJ.verticesStart, 2 * (cJ.verticesCount + cJ.verticesStart))), this.matricesIndices && (eJ.matricesIndices = this.matricesIndices.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.matricesIndicesExtra && (eJ.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.matricesWeights && (eJ.matricesWeights = this.matricesWeights.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.matricesWeightsExtra && (eJ.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * cJ.verticesStart, 4 * (cJ.verticesCount + cJ.verticesStart))), this.indices) {
              eJ.indices = [];
              for (let JJ = cJ.indexStart; JJ < cJ.indexStart + cJ.indexCount; JJ++) eJ.indices.push(this.indices[JJ] - cJ.verticesStart)
            }
            const sJ = new RJ;
            sJ.indexStart = 0, sJ.indexCount = eJ.indices ? eJ.indices.length : 0, sJ.materialIndex = cJ.materialIndex, sJ.verticesStart = 0, sJ.verticesCount = (eJ.positions ? eJ.positions.length : 0) / 3, eJ.materialInfos = [sJ], ZJ.push(eJ)
          }
          return ZJ
        }
        merge(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const nJ = Array.isArray(JJ) ? JJ.map((JJ => ({
            vertexData: JJ
          }))) : [{
            vertexData: JJ
          }];
          return (0, iJ.n)(this._mergeCoroutine(void 0, nJ, ZJ, !1, cJ, eJ, sJ))
        }* _mergeCoroutine(ZJ, cJ) {
          let eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            sJ = arguments.length > 3 ? arguments[3] : void 0,
            WJ = arguments.length > 4 ? arguments[4] : void 0,
            PJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            xJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let FJ = cJ.map((JJ => JJ.vertexData)),
            iJ = this;
          if (xJ)
            for (const JJ of FJ) JJ && (JJ._validate(), !this.normals && JJ.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && JJ.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && JJ.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && JJ.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && JJ.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && JJ.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && JJ.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && JJ.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && JJ.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && JJ.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && JJ.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && JJ.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && JJ.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const JJ of FJ)
            if (JJ)
              if (xJ) this.normals && !JJ.normals && (JJ.normals = new Float32Array(JJ.positions.length)), this.tangents && !JJ.tangents && (JJ.tangents = new Float32Array(JJ.positions.length / 3 * 4)), this.uvs && !JJ.uvs && (JJ.uvs = new Float32Array(JJ.positions.length / 3 * 2)), this.uvs2 && !JJ.uvs2 && (JJ.uvs2 = new Float32Array(JJ.positions.length / 3 * 2)), this.uvs3 && !JJ.uvs3 && (JJ.uvs3 = new Float32Array(JJ.positions.length / 3 * 2)), this.uvs4 && !JJ.uvs4 && (JJ.uvs4 = new Float32Array(JJ.positions.length / 3 * 2)), this.uvs5 && !JJ.uvs5 && (JJ.uvs5 = new Float32Array(JJ.positions.length / 3 * 2)), this.uvs6 && !JJ.uvs6 && (JJ.uvs6 = new Float32Array(JJ.positions.length / 3 * 2)), this.colors && !JJ.colors && (JJ.colors = new Float32Array(JJ.positions.length / 3 * 4), JJ.colors.fill(1)), this.matricesIndices && !JJ.matricesIndices && (JJ.matricesIndices = new Float32Array(JJ.positions.length / 3 * 4)), this.matricesWeights && !JJ.matricesWeights && (JJ.matricesWeights = new Float32Array(JJ.positions.length / 3 * 4)), this.matricesIndicesExtra && !JJ.matricesIndicesExtra && (JJ.matricesIndicesExtra = new Float32Array(JJ.positions.length / 3 * 4)), this.matricesWeightsExtra && !JJ.matricesWeightsExtra && (JJ.matricesWeightsExtra = new Float32Array(JJ.positions.length / 3 * 4));
              else if (JJ._validate(), !this.normals !== !JJ.normals || !this.tangents !== !JJ.tangents || !this.uvs !== !JJ.uvs || !this.uvs2 !== !JJ.uvs2 || !this.uvs3 !== !JJ.uvs3 || !this.uvs4 !== !JJ.uvs4 || !this.uvs5 !== !JJ.uvs5 || !this.uvs6 !== !JJ.uvs6 || !this.colors !== !JJ.colors || !this.matricesIndices !== !JJ.matricesIndices || !this.matricesWeights !== !JJ.matricesWeights || !this.matricesIndicesExtra !== !JJ.matricesIndicesExtra || !this.matricesWeightsExtra !== !JJ.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (PJ) {
            let JJ, eJ = 0,
              sJ = 0;
            const nJ = [];
            let WJ = null;
            const PJ = [];
            for (const cJ of this.splitBasedOnMaterialID()) PJ.push({
              vertexData: cJ,
              transform: ZJ
            });
            for (const ZJ of cJ)
              if (ZJ.vertexData)
                for (const JJ of ZJ.vertexData.splitBasedOnMaterialID()) PJ.push({
                  vertexData: JJ,
                  transform: ZJ.transform
                });
            PJ.sort(((JJ, ZJ) => {
              const cJ = JJ.vertexData.materialInfos ? JJ.vertexData.materialInfos[0].materialIndex : 0,
                eJ = ZJ.vertexData.materialInfos ? ZJ.vertexData.materialInfos[0].materialIndex : 0;
              return cJ > eJ ? 1 : cJ === eJ ? 0 : -1
            }));
            for (const ZJ of PJ) {
              const cJ = ZJ.vertexData;
              if (JJ = cJ.materialInfos ? cJ.materialInfos[0].materialIndex : 0, WJ && WJ.materialIndex === JJ) WJ.indexCount += cJ.indices.length, WJ.verticesCount += cJ.positions.length / 3;
              else {
                const ZJ = new RJ;
                ZJ.materialIndex = JJ, ZJ.indexStart = eJ, ZJ.indexCount = cJ.indices.length, ZJ.verticesStart = sJ, ZJ.verticesCount = cJ.positions.length / 3, nJ.push(ZJ), WJ = ZJ
              }
              eJ += cJ.indices.length, sJ += cJ.positions.length / 3
            }
            const xJ = PJ.splice(0, 1)[0];
            iJ = xJ.vertexData, ZJ = xJ.transform, FJ = PJ.map((JJ => JJ.vertexData)), cJ = PJ, this.materialInfos = nJ
          }
          const hJ = FJ.reduce(((JJ, ZJ) => JJ + (ZJ.indices?.length ?? 0)), iJ.indices?.length ?? 0);
          let SJ = WJ || FJ.some((JJ => JJ.indices === iJ.indices)) ? iJ.indices?.slice() : iJ.indices;
          if (hJ > 0) {
            let nJ = SJ?.length ?? 0;
            if (SJ || (SJ = new Array(hJ)), SJ.length !== hJ) {
              if (Array.isArray(SJ)) SJ.length = hJ;
              else {
                const JJ = eJ || SJ instanceof Uint32Array ? new Uint32Array(hJ) : new Uint16Array(hJ);
                JJ.set(SJ), SJ = JJ
              }
              ZJ && ZJ.determinant() < 0 && JJ._FlipFaces(SJ, 0, nJ)
            }
            let WJ = iJ.positions ? iJ.positions.length / 3 : 0;
            for (const {
                vertexData: ZJ,
                transform: eJ
              }
              of cJ)
              if (ZJ.indices) {
                for (let JJ = 0; JJ < ZJ.indices.length; JJ++) SJ[nJ + JJ] = ZJ.indices[JJ] + WJ;
                eJ && eJ.determinant() < 0 && JJ._FlipFaces(SJ, nJ, ZJ.indices.length), WJ += ZJ.positions.length / 3, nJ += ZJ.indices.length, sJ && (yield)
              }
          }
          return this.indices = SJ, this.positions = JJ._MergeElement(nJ.j.PositionKind, iJ.positions, ZJ, cJ.map((JJ => [JJ.vertexData.positions, JJ.transform]))), sJ && (yield), iJ.normals && (this.normals = JJ._MergeElement(nJ.j.NormalKind, iJ.normals, ZJ, cJ.map((JJ => [JJ.vertexData.normals, JJ.transform]))), sJ && (yield)), iJ.tangents && (this.tangents = JJ._MergeElement(nJ.j.TangentKind, iJ.tangents, ZJ, cJ.map((JJ => [JJ.vertexData.tangents, JJ.transform]))), sJ && (yield)), iJ.uvs && (this.uvs = JJ._MergeElement(nJ.j.UVKind, iJ.uvs, ZJ, cJ.map((JJ => [JJ.vertexData.uvs, JJ.transform]))), sJ && (yield)), iJ.uvs2 && (this.uvs2 = JJ._MergeElement(nJ.j.UV2Kind, iJ.uvs2, ZJ, cJ.map((JJ => [JJ.vertexData.uvs2, JJ.transform]))), sJ && (yield)), iJ.uvs3 && (this.uvs3 = JJ._MergeElement(nJ.j.UV3Kind, iJ.uvs3, ZJ, cJ.map((JJ => [JJ.vertexData.uvs3, JJ.transform]))), sJ && (yield)), iJ.uvs4 && (this.uvs4 = JJ._MergeElement(nJ.j.UV4Kind, iJ.uvs4, ZJ, cJ.map((JJ => [JJ.vertexData.uvs4, JJ.transform]))), sJ && (yield)), iJ.uvs5 && (this.uvs5 = JJ._MergeElement(nJ.j.UV5Kind, iJ.uvs5, ZJ, cJ.map((JJ => [JJ.vertexData.uvs5, JJ.transform]))), sJ && (yield)), iJ.uvs6 && (this.uvs6 = JJ._MergeElement(nJ.j.UV6Kind, iJ.uvs6, ZJ, cJ.map((JJ => [JJ.vertexData.uvs6, JJ.transform]))), sJ && (yield)), iJ.colors && (this.colors = JJ._MergeElement(nJ.j.ColorKind, iJ.colors, ZJ, cJ.map((JJ => [JJ.vertexData.colors, JJ.transform]))), (void 0 !== iJ.hasVertexAlpha || cJ.some((JJ => void 0 !== JJ.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = iJ.hasVertexAlpha || cJ.some((JJ => JJ.vertexData.hasVertexAlpha))), sJ && (yield)), iJ.matricesIndices && (this.matricesIndices = JJ._MergeElement(nJ.j.MatricesIndicesKind, iJ.matricesIndices, ZJ, cJ.map((JJ => [JJ.vertexData.matricesIndices, JJ.transform]))), sJ && (yield)), iJ.matricesWeights && (this.matricesWeights = JJ._MergeElement(nJ.j.MatricesWeightsKind, iJ.matricesWeights, ZJ, cJ.map((JJ => [JJ.vertexData.matricesWeights, JJ.transform]))), sJ && (yield)), iJ.matricesIndicesExtra && (this.matricesIndicesExtra = JJ._MergeElement(nJ.j.MatricesIndicesExtraKind, iJ.matricesIndicesExtra, ZJ, cJ.map((JJ => [JJ.vertexData.matricesIndicesExtra, JJ.transform]))), sJ && (yield)), iJ.matricesWeightsExtra && (this.matricesWeightsExtra = JJ._MergeElement(nJ.j.MatricesWeightsExtraKind, iJ.matricesWeightsExtra, ZJ, cJ.map((JJ => [JJ.vertexData.matricesWeightsExtra, JJ.transform])))), this
        }
        static _MergeElement(ZJ, cJ, eJ, sJ) {
          const WJ = sJ.filter((JJ => null !== JJ[0] && void 0 !== JJ[0]));
          if (!cJ && 0 == WJ.length) return cJ;
          if (!cJ) return this._MergeElement(ZJ, WJ[0][0], WJ[0][1], WJ.slice(1));
          const PJ = WJ.reduce(((JJ, ZJ) => JJ + ZJ[0].length), cJ.length),
            xJ = ZJ === nJ.j.PositionKind ? JJ._TransformVector3Coordinates : ZJ === nJ.j.NormalKind ? JJ._TransformVector3Normals : ZJ === nJ.j.TangentKind ? JJ._TransformVector4Normals : () => {};
          if (cJ instanceof Float32Array) {
            const JJ = new Float32Array(PJ);
            JJ.set(cJ), eJ && xJ(JJ, eJ, 0, cJ.length);
            let ZJ = cJ.length;
            for (const [cJ, eJ] of WJ) JJ.set(cJ, ZJ), eJ && xJ(JJ, eJ, ZJ, cJ.length), ZJ += cJ.length;
            return JJ
          } {
            const JJ = new Array(PJ);
            for (let eJ = 0; eJ < cJ.length; eJ++) JJ[eJ] = cJ[eJ];
            eJ && xJ(JJ, eJ, 0, cJ.length);
            let ZJ = cJ.length;
            for (const [cJ, eJ] of WJ) {
              for (let eJ = 0; eJ < cJ.length; eJ++) JJ[ZJ + eJ] = cJ[eJ];
              eJ && xJ(JJ, eJ, ZJ, cJ.length), ZJ += cJ.length
            }
            return JJ
          }
        }
        _validate() {
          if (!this.positions) throw new hJ.j("Positions are required", hJ.f.MeshInvalidPositionsError);
          const JJ = (JJ, ZJ) => {
              const cJ = (0, nJ.g)(JJ);
              if (ZJ.length % cJ !== 0) throw new Error("The " + JJ + "s array count must be a multiple of " + cJ);
              return ZJ.length / cJ
            },
            ZJ = JJ(nJ.j.PositionKind, this.positions),
            cJ = (cJ, eJ) => {
              const sJ = JJ(cJ, eJ);
              if (sJ !== ZJ) throw new Error("The " + cJ + "s element count (" + sJ + ") does not match the positions count (" + ZJ + ")")
            };
          this.normals && cJ(nJ.j.NormalKind, this.normals), this.tangents && cJ(nJ.j.TangentKind, this.tangents), this.uvs && cJ(nJ.j.UVKind, this.uvs), this.uvs2 && cJ(nJ.j.UV2Kind, this.uvs2), this.uvs3 && cJ(nJ.j.UV3Kind, this.uvs3), this.uvs4 && cJ(nJ.j.UV4Kind, this.uvs4), this.uvs5 && cJ(nJ.j.UV5Kind, this.uvs5), this.uvs6 && cJ(nJ.j.UV6Kind, this.uvs6), this.colors && cJ(nJ.j.ColorKind, this.colors), this.matricesIndices && cJ(nJ.j.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && cJ(nJ.j.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && cJ(nJ.j.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && cJ(nJ.j.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const ZJ = this.serialize();
          return JJ.Parse(ZJ)
        }
        serialize() {
          const JJ = {};
          if (this.positions && (JJ.positions = Array.from(this.positions)), this.normals && (JJ.normals = Array.from(this.normals)), this.tangents && (JJ.tangents = Array.from(this.tangents)), this.uvs && (JJ.uvs = Array.from(this.uvs)), this.uvs2 && (JJ.uvs2 = Array.from(this.uvs2)), this.uvs3 && (JJ.uvs3 = Array.from(this.uvs3)), this.uvs4 && (JJ.uvs4 = Array.from(this.uvs4)), this.uvs5 && (JJ.uvs5 = Array.from(this.uvs5)), this.uvs6 && (JJ.uvs6 = Array.from(this.uvs6)), this.colors && (JJ.colors = Array.from(this.colors), JJ.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (JJ.matricesIndices = Array.from(this.matricesIndices), JJ.matricesIndicesExpanded = !0), this.matricesWeights && (JJ.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (JJ.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), JJ.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (JJ.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), JJ.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            JJ.materialInfos = [];
            for (const ZJ of this.materialInfos) {
              const cJ = {
                indexStart: ZJ.indexStart,
                indexCount: ZJ.indexCount,
                materialIndex: ZJ.materialIndex,
                verticesStart: ZJ.verticesStart,
                verticesCount: ZJ.verticesCount
              };
              JJ.materialInfos.push(cJ)
            }
          }
          return JJ
        }
        static ExtractFromMesh(ZJ, cJ, eJ) {
          return JJ._ExtractFrom(ZJ, cJ, eJ)
        }
        static ExtractFromGeometry(ZJ, cJ, eJ) {
          return JJ._ExtractFrom(ZJ, cJ, eJ)
        }
        static _ExtractFrom(ZJ, cJ, eJ) {
          const sJ = new JJ;
          if (ZJ.isVerticesDataPresent(nJ.j.PositionKind) && (sJ.positions = ZJ.getVerticesData(nJ.j.PositionKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.NormalKind) && (sJ.normals = ZJ.getVerticesData(nJ.j.NormalKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.TangentKind) && (sJ.tangents = ZJ.getVerticesData(nJ.j.TangentKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UVKind) && (sJ.uvs = ZJ.getVerticesData(nJ.j.UVKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UV2Kind) && (sJ.uvs2 = ZJ.getVerticesData(nJ.j.UV2Kind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UV3Kind) && (sJ.uvs3 = ZJ.getVerticesData(nJ.j.UV3Kind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UV4Kind) && (sJ.uvs4 = ZJ.getVerticesData(nJ.j.UV4Kind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UV5Kind) && (sJ.uvs5 = ZJ.getVerticesData(nJ.j.UV5Kind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.UV6Kind) && (sJ.uvs6 = ZJ.getVerticesData(nJ.j.UV6Kind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.ColorKind)) {
            const JJ = ZJ.geometry || ZJ,
              WJ = JJ.getVertexBuffer(nJ.j.ColorKind),
              PJ = JJ.getVerticesData(nJ.j.ColorKind, cJ, eJ);
            if (3 === WJ.getSize()) {
              const JJ = new Float32Array(4 * PJ.length / 3);
              for (let ZJ = 0, cJ = 0; ZJ < PJ.length; ZJ += 3, cJ += 4) JJ[cJ] = PJ[ZJ], JJ[cJ + 1] = PJ[ZJ + 1], JJ[cJ + 2] = PJ[ZJ + 2], JJ[cJ + 3] = 1;
              sJ.colors = JJ
            } else {
              if (4 !== WJ.getSize()) throw new Error(`Unexpected number of color components: ${WJ.getSize()}`);
              sJ.colors = PJ
            }
          }
          return ZJ.isVerticesDataPresent(nJ.j.MatricesIndicesKind) && (sJ.matricesIndices = ZJ.getVerticesData(nJ.j.MatricesIndicesKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.MatricesWeightsKind) && (sJ.matricesWeights = ZJ.getVerticesData(nJ.j.MatricesWeightsKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.MatricesIndicesExtraKind) && (sJ.matricesIndicesExtra = ZJ.getVerticesData(nJ.j.MatricesIndicesExtraKind, cJ, eJ)), ZJ.isVerticesDataPresent(nJ.j.MatricesWeightsExtraKind) && (sJ.matricesWeightsExtra = ZJ.getVerticesData(nJ.j.MatricesWeightsExtraKind, cJ, eJ)), sJ.indices = ZJ.cnJ(cJ, eJ), sJ
        }
        static CreateRibbon(JJ) {
          throw (0, WJ.h)("ribbonBuilder")
        }
        static CreateBox(JJ) {
          throw (0, WJ.h)("boxBuilder")
        }
        static CreateTiledBox(JJ) {
          throw (0, WJ.h)("tiledBoxBuilder")
        }
        static CreateTiledPlane(JJ) {
          throw (0, WJ.h)("tiledPlaneBuilder")
        }
        static CreateSphere(JJ) {
          throw (0, WJ.h)("sphereBuilder")
        }
        static CreateCylinder(JJ) {
          throw (0, WJ.h)("cylinderBuilder")
        }
        static CreateTorus(JJ) {
          throw (0, WJ.h)("torusBuilder")
        }
        static CreateLineSystem(JJ) {
          throw (0, WJ.h)("linesBuilder")
        }
        static CreateDashedLines(JJ) {
          throw (0, WJ.h)("linesBuilder")
        }
        static CreateGround(JJ) {
          throw (0, WJ.h)("groundBuilder")
        }
        static CreateTiledGround(JJ) {
          throw (0, WJ.h)("groundBuilder")
        }
        static CreateGroundFromHeightMap(JJ) {
          throw (0, WJ.h)("groundBuilder")
        }
        static CreatePlane(JJ) {
          throw (0, WJ.h)("planeBuilder")
        }
        static CreateDisc(JJ) {
          throw (0, WJ.h)("discBuilder")
        }
        static CreatePolygon(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
          throw (0, WJ.h)("polygonBuilder")
        }
        static CreateIcoSphere(JJ) {
          throw (0, WJ.h)("icoSphereBuilder")
        }
        static CreatePolyhedron(JJ) {
          throw (0, WJ.h)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || sJ.o.Up();
          throw (0, WJ.h)("capsuleBuilder")
        }
        static CreateTorusKnot(JJ) {
          throw (0, WJ.h)("torusKnotBuilder")
        }
        static ComputeNormals(JJ, ZJ, cJ, eJ) {
          let nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ = !1,
            HJ = !1,
            aJ = !1,
            vJ = !1,
            zJ = 1,
            QJ = 0,
            VJ = null;
          eJ && (EJ = !!eJ.facetNormals, HJ = !!eJ.facetPositions, aJ = !!eJ.facetPartitioning, zJ = !0 === eJ.useRightHandedSystem ? -1 : 1, QJ = eJ.ratio || 0, vJ = !!eJ.depthSort, VJ = eJ.distanceTo, vJ && void 0 === VJ && (VJ = sJ.o.Zero()));
          let GJ = 0,
            kJ = 0,
            dJ = 0,
            MJ = 0;
          for (aJ && eJ && eJ.bbSize && (GJ = eJ.subDiv.X * QJ / eJ.bbSize.x, kJ = eJ.subDiv.Y * QJ / eJ.bbSize.y, dJ = eJ.subDiv.Z * QJ / eJ.bbSize.z, MJ = eJ.subDiv.max * eJ.subDiv.max, eJ.facetPartitioning.length = 0), nJ = 0; nJ < JJ.length; nJ++) cJ[nJ] = 0;
          const YJ = ZJ.length / 3 | 0;
          for (nJ = 0; nJ < YJ; nJ++) {
            if (gJ = 3 * ZJ[3 * nJ], pJ = gJ + 1, qJ = gJ + 2, jJ = 3 * ZJ[3 * nJ + 1], IJ = jJ + 1, wJ = jJ + 2, LJ = 3 * ZJ[3 * nJ + 2], AJ = LJ + 1, bJ = LJ + 2, WJ = JJ[gJ] - JJ[jJ], PJ = JJ[pJ] - JJ[IJ], xJ = JJ[qJ] - JJ[wJ], FJ = JJ[LJ] - JJ[jJ], iJ = JJ[AJ] - JJ[IJ], hJ = JJ[bJ] - JJ[wJ], SJ = zJ * (PJ * hJ - xJ * iJ), RJ = zJ * (xJ * FJ - WJ * hJ), CJ = zJ * (WJ * iJ - PJ * FJ), tJ = Math.sqrt(SJ * SJ + RJ * RJ + CJ * CJ), tJ = 0 === tJ ? 1 : tJ, SJ /= tJ, RJ /= tJ, CJ /= tJ, EJ && eJ && (eJ.facetNormals[nJ].x = SJ, eJ.facetNormals[nJ].y = RJ, eJ.facetNormals[nJ].z = CJ), HJ && eJ && (eJ.facetPositions[nJ].x = (JJ[gJ] + JJ[jJ] + JJ[LJ]) / 3, eJ.facetPositions[nJ].y = (JJ[pJ] + JJ[IJ] + JJ[AJ]) / 3, eJ.facetPositions[nJ].z = (JJ[qJ] + JJ[wJ] + JJ[bJ]) / 3), aJ && eJ) {
              const ZJ = Math.floor((eJ.facetPositions[nJ].x - eJ.bInfo.minimum.x * QJ) * GJ),
                cJ = Math.floor((eJ.facetPositions[nJ].y - eJ.bInfo.minimum.y * QJ) * kJ),
                sJ = Math.floor((eJ.facetPositions[nJ].z - eJ.bInfo.minimum.z * QJ) * dJ),
                WJ = Math.floor((JJ[gJ] - eJ.bInfo.minimum.x * QJ) * GJ),
                PJ = Math.floor((JJ[pJ] - eJ.bInfo.minimum.y * QJ) * kJ),
                xJ = Math.floor((JJ[qJ] - eJ.bInfo.minimum.z * QJ) * dJ),
                FJ = Math.floor((JJ[jJ] - eJ.bInfo.minimum.x * QJ) * GJ),
                iJ = Math.floor((JJ[IJ] - eJ.bInfo.minimum.y * QJ) * kJ),
                hJ = Math.floor((JJ[wJ] - eJ.bInfo.minimum.z * QJ) * dJ),
                SJ = Math.floor((JJ[LJ] - eJ.bInfo.minimum.x * QJ) * GJ),
                RJ = Math.floor((JJ[AJ] - eJ.bInfo.minimum.y * QJ) * kJ),
                CJ = Math.floor((JJ[bJ] - eJ.bInfo.minimum.z * QJ) * dJ),
                tJ = WJ + eJ.subDiv.max * PJ + MJ * xJ,
                EJ = FJ + eJ.subDiv.max * iJ + MJ * hJ,
                HJ = SJ + eJ.subDiv.max * RJ + MJ * CJ,
                aJ = ZJ + eJ.subDiv.max * cJ + MJ * sJ;
              eJ.facetPartitioning[aJ] = eJ.facetPartitioning[aJ] ? eJ.facetPartitioning[aJ] : [], eJ.facetPartitioning[tJ] = eJ.facetPartitioning[tJ] ? eJ.facetPartitioning[tJ] : [], eJ.facetPartitioning[EJ] = eJ.facetPartitioning[EJ] ? eJ.facetPartitioning[EJ] : [], eJ.facetPartitioning[HJ] = eJ.facetPartitioning[HJ] ? eJ.facetPartitioning[HJ] : [], eJ.facetPartitioning[tJ].push(nJ), EJ != tJ && eJ.facetPartitioning[EJ].push(nJ), HJ != EJ && HJ != tJ && eJ.facetPartitioning[HJ].push(nJ), aJ != tJ && aJ != EJ && aJ != HJ && eJ.facetPartitioning[aJ].push(nJ)
            }
            if (vJ && eJ && eJ.facetPositions) {
              const JJ = eJ.depthSortedFacets[nJ];
              JJ.ind = 3 * nJ, JJ.sqDistance = sJ.o.DistanceSquared(eJ.facetPositions[nJ], VJ)
            }
            cJ[gJ] += SJ, cJ[pJ] += RJ, cJ[qJ] += CJ, cJ[jJ] += SJ, cJ[IJ] += RJ, cJ[wJ] += CJ, cJ[LJ] += SJ, cJ[AJ] += RJ, cJ[bJ] += CJ
          }
          for (nJ = 0; nJ < cJ.length / 3; nJ++) SJ = cJ[3 * nJ], RJ = cJ[3 * nJ + 1], CJ = cJ[3 * nJ + 2], tJ = Math.sqrt(SJ * SJ + RJ * RJ + CJ * CJ), tJ = 0 === tJ ? 1 : tJ, SJ /= tJ, RJ /= tJ, CJ /= tJ, cJ[3 * nJ] = SJ, cJ[3 * nJ + 1] = RJ, cJ[3 * nJ + 2] = CJ
        }
        static _ComputeSides(ZJ, cJ, eJ, nJ, WJ, PJ, xJ) {
          const FJ = eJ.length,
            iJ = nJ.length;
          let hJ, SJ;
          switch (ZJ = ZJ || JJ.DEFAULTSIDE) {
            case JJ.FRONTSIDE:
              break;
            case JJ.BACKSIDE:
              for (hJ = 0; hJ < FJ; hJ += 3) {
                const JJ = eJ[hJ];
                eJ[hJ] = eJ[hJ + 2], eJ[hJ + 2] = JJ
              }
              for (SJ = 0; SJ < iJ; SJ++) nJ[SJ] = -nJ[SJ];
              break;
            case JJ.DOUBLESIDE: {
              const JJ = cJ.length,
                ZJ = JJ / 3;
              for (let eJ = 0; eJ < JJ; eJ++) cJ[JJ + eJ] = cJ[eJ];
              for (hJ = 0; hJ < FJ; hJ += 3) eJ[hJ + FJ] = eJ[hJ + 2] + ZJ, eJ[hJ + 1 + FJ] = eJ[hJ + 1] + ZJ, eJ[hJ + 2 + FJ] = eJ[hJ] + ZJ;
              for (SJ = 0; SJ < iJ; SJ++) nJ[iJ + SJ] = -nJ[SJ];
              const RJ = WJ.length;
              let CJ;
              for (CJ = 0; CJ < RJ; CJ++) WJ[CJ + RJ] = WJ[CJ];
              for (PJ = PJ || new sJ.r(0, 0, 1, 1), xJ = xJ || new sJ.r(0, 0, 1, 1), CJ = 0, hJ = 0; hJ < RJ / 2; hJ++) WJ[CJ] = PJ.x + (PJ.z - PJ.x) * WJ[CJ], WJ[CJ + 1] = PJ.y + (PJ.w - PJ.y) * WJ[CJ + 1], WJ[CJ + RJ] = xJ.x + (xJ.z - xJ.x) * WJ[CJ + RJ], WJ[CJ + RJ + 1] = xJ.y + (xJ.w - xJ.y) * WJ[CJ + RJ + 1], CJ += 2;
              break
            }
          }
        }
        static Parse(ZJ) {
          const cJ = new JJ,
            eJ = ZJ.positions;
          eJ && cJ.set(eJ, nJ.j.PositionKind);
          const sJ = ZJ.normals;
          sJ && cJ.set(sJ, nJ.j.NormalKind);
          const WJ = ZJ.tangents;
          WJ && cJ.set(WJ, nJ.j.TangentKind);
          const xJ = ZJ.uvs;
          xJ && cJ.set(xJ, nJ.j.UVKind);
          const FJ = ZJ.uvs2;
          FJ && cJ.set(FJ, nJ.j.UV2Kind);
          const iJ = ZJ.uvs3;
          iJ && cJ.set(iJ, nJ.j.UV3Kind);
          const hJ = ZJ.uvs4;
          hJ && cJ.set(hJ, nJ.j.UV4Kind);
          const SJ = ZJ.uvs5;
          SJ && cJ.set(SJ, nJ.j.UV5Kind);
          const CJ = ZJ.uvs6;
          CJ && cJ.set(CJ, nJ.j.UV6Kind);
          const tJ = ZJ.colors;
          tJ && (cJ.set(PJ.f.CheckColors4(tJ, eJ.length / 3), nJ.j.ColorKind), void 0 !== ZJ.hasVertexAlpha && (cJ.hasVertexAlpha = ZJ.hasVertexAlpha));
          const gJ = ZJ.matricesIndices;
          gJ && cJ.set(gJ, nJ.j.MatricesIndicesKind);
          const pJ = ZJ.matricesWeights;
          pJ && cJ.set(pJ, nJ.j.MatricesWeightsKind);
          const qJ = ZJ.indices;
          qJ && (cJ.indices = qJ);
          const jJ = ZJ.materialInfos;
          if (jJ) {
            cJ.materialInfos = [];
            for (const JJ of jJ) {
              const ZJ = new RJ;
              ZJ.indexCount = JJ.indexCount, ZJ.indexStart = JJ.indexStart, ZJ.verticesCount = JJ.verticesCount, ZJ.verticesStart = JJ.verticesStart, ZJ.materialIndex = JJ.materialIndex, cJ.materialInfos.push(ZJ)
            }
          }
          return cJ
        }
        static ImportVertexData(ZJ, cJ) {
          const eJ = JJ.Parse(ZJ);
          cJ.setAllVerticesData(eJ, ZJ.updatable)
        }
      }, (() => {
        const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [FJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], cJ = [FJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], CJ = [FJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], tJ = [FJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, eJ.h)(JJ, null, ZJ, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: JJ => "_TransformVector3Coordinates" in JJ,
            get: JJ => JJ._TransformVector3Coordinates
          },
          metadata: sJ
        }, null, gJ), (0, eJ.h)(JJ, null, cJ, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: JJ => "_TransformVector3Normals" in JJ,
            get: JJ => JJ._TransformVector3Normals
          },
          metadata: sJ
        }, null, gJ), (0, eJ.h)(JJ, null, CJ, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: JJ => "_TransformVector4Normals" in JJ,
            get: JJ => JJ._TransformVector4Normals
          },
          metadata: sJ
        }, null, gJ), (0, eJ.h)(JJ, null, tJ, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: JJ => "_FlipFaces" in JJ,
            get: JJ => JJ._FlipFaces
          },
          metadata: sJ
        }, null, gJ), sJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sJ
        })
      })(), JJ.FRONTSIDE = ((0, eJ.i)(JJ, gJ), 0), JJ.BACKSIDE = 1, JJ.DOUBLESIDE = 2, JJ.DEFAULTSIDE = 0, JJ._UniqueIdGenerator = 0, JJ
    })()
  },
  42458: (JJ, ZJ, cJ) => {
    var eJ = cJ(38579),
      sJ = cJ(40256),
      nJ = cJ(42261),
      WJ = cJ(42366),
      PJ = cJ(42085);
    const xJ = "bakedVertexAnimationSettingsInstanced";

    function FJ(JJ) {
      const ZJ = JJ.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return ZJ instanceof Float32Array || ZJ instanceof Uint16Array
    }

    function iJ(JJ, ZJ, cJ, eJ) {
      cJ.eJJ(Number.POSITIVE_INFINITY), eJ.eJJ(Number.NEGATIVE_INFINITY);
      for (let sJ = 0; sJ < 3 * ZJ; sJ += 3) {
        const ZJ = JJ[sJ],
          nJ = JJ[sJ + 1],
          WJ = JJ[sJ + 2];
        ZJ < cJ.x && (cJ.x = ZJ), nJ < cJ.y && (cJ.y = nJ), WJ < cJ.z && (cJ.z = WJ), ZJ > eJ.x && (eJ.x = ZJ), nJ > eJ.y && (eJ.y = nJ), WJ > eJ.z && (eJ.z = WJ)
      }
    }

    function hJ(JJ, ZJ, cJ) {
      cJ && (JJ.x -= JJ.x * cJ.x + cJ.y, JJ.y -= JJ.y * cJ.x + cJ.y, JJ.z -= JJ.z * cJ.x + cJ.y, ZJ.x += ZJ.x * cJ.x + cJ.y, ZJ.y += ZJ.y * cJ.x + cJ.y, ZJ.z += ZJ.z * cJ.x + cJ.y)
    }

    function SJ(JJ, ZJ, cJ, sJ, nJ) {
      const WJ = eJ.k.Jt[7],
        PJ = eJ.k.Jt[8];
      for (let xJ = 0; xJ < 2; ++xJ)
        for (let FJ = 0; FJ < 2; ++FJ)
          for (let iJ = 0; iJ < 2; ++iJ) WJ.set(xJ ? ZJ.x : JJ.x, FJ ? ZJ.y : JJ.y, iJ ? ZJ.z : JJ.z), eJ.o.TransformCoordinatesToRef(WJ, cJ, PJ), sJ.minimizeInPlace(PJ), nJ.maximizeInPlace(PJ)
    }

    function RJ(JJ, ZJ, cJ, sJ, nJ) {
      const WJ = eJ.k.Jt[7];
      for (let PJ = 0; PJ < 3 * ZJ; PJ += 3) eJ.o.TransformCoordinatesFromFloatsToRef(JJ[PJ], JJ[PJ + 1], JJ[PJ + 2], cJ, WJ), sJ.minimizeInPlace(WJ), nJ.maximizeInPlace(WJ)
    }
    let CJ = !1;
    CJ || (CJ = !0, WJ.b.prototype.thinInstanceAdd = function(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.rM().TC().getCaps().instancedArrays) return sJ.b.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(JJ) ? JJ.length : 1);
      const cJ = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(JJ))
        for (let eJ = 0; eJ < JJ.length; ++eJ) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, JJ[eJ], eJ === JJ.length - 1 && ZJ);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, JJ, ZJ);
      return cJ
    }, WJ.b.prototype.thinInstanceAddSelf = function() {
      let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(eJ.e.IdentityReadOnly, JJ)
    }, WJ.b.prototype.thinInstanceRegisterAttribute = function(JJ, ZJ) {
      JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), this.removeVerticesData(JJ), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[JJ] = ZJ, this._userThinInstanceBuffersStorage.sizes[JJ] = ZJ * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[JJ] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[JJ]), this._userThinInstanceBuffersStorage.vertexBuffers[JJ] = new PJ.j(this.TC(), this._userThinInstanceBuffersStorage.data[JJ], JJ, !0, !1, ZJ, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[JJ])
    }, WJ.b.prototype.thinInstanceSetMatrixAt = function(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || JJ >= this._thinInstanceDataStorage.instancesCount) return !1;
      const eJ = this._thinInstanceDataStorage.matrixData;
      return ZJ.copyToArray(eJ, 16 * JJ), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[JJ] = ZJ), cJ && (this.IJJ("matrix"), this.ct || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, WJ.b.prototype.thinInstanceSetAttributeAt = function(JJ, ZJ, cJ) {
      let eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[JJ] || ZJ >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(JJ, 0), this._userThinInstanceBuffersStorage.data[JJ].set(cJ, ZJ * this._userThinInstanceBuffersStorage.strides[JJ]), eJ && this.IJJ(JJ), !0)
    }, Object.defineProperty(WJ.b.prototype, "iJJ", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(JJ) {
        const ZJ = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        JJ <= (ZJ ? ZJ.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = JJ)
      },
      enumerable: !0,
      configurable: !0
    }), WJ.b.prototype._thinInstanceCreateMatrixBuffer = function(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const eJ = new PJ.d(this.TC(), ZJ, !cJ, 16, !1, !0);
      for (let sJ = 0; sJ < 4; sJ++) this.setVerticesBuffer(eJ.createVertexBuffer(JJ + sJ, 4 * sJ, 4));
      return eJ
    }, WJ.b.prototype.EJJ = function(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (cJ = cJ || 16, "matrix" === JJ) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = ZJ ? ZJ.length : 32 * cJ, this._thinInstanceDataStorage.matrixData = ZJ, this._thinInstanceDataStorage.worldMatrices = null, null !== ZJ ? (this._thinInstanceDataStorage.instancesCount = ZJ.length / cJ, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", ZJ, eJ), this.ct || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.ct || this.refreshBoundingInfo());
      else if ("previousMatrix" === JJ) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = ZJ, null !== ZJ && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", ZJ, eJ));
      else if ("splatIndex" === JJ && ZJ) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = ZJ.length / cJ, this._userThinInstanceBuffersStorage.data[JJ] = ZJ, this._userThinInstanceBuffersStorage.strides[JJ] = cJ, this._userThinInstanceBuffersStorage.sizes[JJ] = ZJ.length;
        const eJ = new PJ.d(this.TC(), ZJ, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = eJ;
        for (let ZJ = 0; ZJ < 4; ZJ++) this.setVerticesBuffer(eJ.createVertexBuffer(JJ + ZJ, 4 * ZJ, 4))
      } else JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), null === ZJ ? this._userThinInstanceBuffersStorage?.data[JJ] && (this.removeVerticesData(JJ), delete this._userThinInstanceBuffersStorage.data[JJ], delete this._userThinInstanceBuffersStorage.strides[JJ], delete this._userThinInstanceBuffersStorage.sizes[JJ], delete this._userThinInstanceBuffersStorage.vertexBuffers[JJ]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[JJ] = ZJ, this._userThinInstanceBuffersStorage.strides[JJ] = cJ, this._userThinInstanceBuffersStorage.sizes[JJ] = ZJ.length, this._userThinInstanceBuffersStorage.vertexBuffers[JJ] = new PJ.j(this.TC(), ZJ, JJ, !eJ, !1, cJ, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[JJ]))
    }, WJ.b.prototype.IJJ = function(JJ) {
      "matrix" === JJ ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(JJ), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === JJ ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(JJ), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === JJ ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[JJ], 0, this._thinInstanceDataStorage.instancesCount) : (JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[JJ] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[JJ].isUpdatable() && this._thinInstanceRecreateBuffer(JJ), this._userThinInstanceBuffersStorage.vertexBuffers[JJ].updateDirectly(this._userThinInstanceBuffersStorage.data[JJ], 0)))
    }, WJ.b.prototype.thinInstancePartialBufferUpdate = function(JJ, ZJ, cJ) {
      if ("matrix" === JJ) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof ZJ ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * cJ * Float32Array.BYTES_PER_ELEMENT, 16 * ZJ), 16 * cJ) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(ZJ, cJ));
      else if (JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[JJ]) {
        const eJ = this._userThinInstanceBuffersStorage.vertexBuffers[JJ];
        if ("number" === typeof ZJ) {
          const eJ = new Float32Array(this._userThinInstanceBuffersStorage.data[JJ].buffer, this._userThinInstanceBuffersStorage.data[JJ].byteOffset + cJ * this._userThinInstanceBuffersStorage.strides[JJ] * Float32Array.BYTES_PER_ELEMENT, ZJ * this._userThinInstanceBuffersStorage.strides[JJ]);
          this._userThinInstanceBuffersStorage.vertexBuffers[JJ].updateDirectly(eJ, cJ * this._userThinInstanceBuffersStorage.strides[JJ])
        } else eJ.updateDirectly(ZJ, cJ)
      }
    }, WJ.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const JJ = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let ZJ = 0; ZJ < this._thinInstanceDataStorage.instancesCount; ++ZJ) this._thinInstanceDataStorage.worldMatrices[ZJ] = eJ.e.FromArray(JJ, 16 * ZJ)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, WJ.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const WJ = this._thinInstanceDataStorage.boundingVectors;
      if (JJ || !this.rawBoundingInfo) {
        if (WJ.length = 0, sJ && function(JJ, ZJ, cJ) {
            const sJ = JJ._userThinInstanceBuffersStorage,
              WJ = sJ?.data[xJ],
              CJ = sJ?.strides[xJ];
            if (!WJ || !CJ || CJ < 4 || !FJ(JJ)) return !1;
            const tJ = JJ._thinInstanceDataStorage.matrixData;
            if (!tJ) return !1;
            const gJ = {},
              pJ = eJ.k.Vector4[0],
              qJ = eJ.k.Jt[1],
              jJ = eJ.k.Jt[2],
              IJ = eJ.k.Jt[3],
              wJ = eJ.k.Jt[4],
              LJ = eJ.k.Jt[5],
              AJ = eJ.k.Jt[6],
              bJ = eJ.k.Matrix[2],
              EJ = JJ.geometry ? JJ.geometry.boundingBias : null,
              HJ = JJ.getTotalVertices();
            qJ.eJJ(Number.POSITIVE_INFINITY), jJ.eJJ(Number.NEGATIVE_INFINITY), IJ.eJJ(Number.POSITIVE_INFINITY), wJ.eJJ(Number.NEGATIVE_INFINITY);
            for (let nJ = 0; nJ < JJ._thinInstanceDataStorage.instancesCount; ++nJ) {
              const ZJ = nJ * CJ;
              pJ.set(WJ[ZJ], WJ[ZJ + 1], WJ[ZJ + 2], WJ[ZJ + 3]);
              const sJ = JJ._getData({
                applyMorph: cJ,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: pJ,
                updatePositionsArray: !1,
                cache: gJ
              }, null, PJ.j.PositionKind);
              if (!sJ) return !1;
              iJ(sJ, HJ, LJ, AJ), hJ(LJ, AJ, EJ), qJ.minimizeInPlace(LJ), jJ.maximizeInPlace(AJ), eJ.e.FromArrayToRef(tJ, 16 * nJ, bJ), EJ ? SJ(LJ, AJ, bJ, IJ, wJ) : RJ(sJ, HJ, bJ, IJ, wJ)
            }
            return !(!isFinite(qJ.x) || !isFinite(IJ.x)) && (JJ.TY().reConstruct(IJ, wJ), JJ.rawBoundingInfo = new nJ.b(qJ, jJ), function(JJ, ZJ) {
              JJ.length = 0;
              for (let cJ = 0; cJ < ZJ.boundingBox.vectors.length; ++cJ) JJ.push(ZJ.boundingBox.vectors[cJ].clone())
            }(ZJ, JJ.rawBoundingInfo), JJ._updateBoundingInfo(), !0)
          }(this, WJ, cJ)) return;
        sJ && this.bakedVertexAnimationManager?.isEnabled && FJ(this) ? this.refreshBoundingInfo({
          applySkeleton: ZJ,
          applyMorph: cJ,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(ZJ, cJ);
        const JJ = this.TY();
        this.rawBoundingInfo = new nJ.b(JJ.minimum, JJ.maximum)
      }
      const CJ = this.TY(),
        tJ = this._thinInstanceDataStorage.matrixData;
      if (0 === WJ.length)
        for (let eJ = 0; eJ < CJ.boundingBox.vectors.length; ++eJ) WJ.push(CJ.boundingBox.vectors[eJ].clone());
      eJ.k.Jt[0].eJJ(Number.POSITIVE_INFINITY), eJ.k.Jt[1].eJJ(Number.NEGATIVE_INFINITY);
      for (let nJ = 0; nJ < this._thinInstanceDataStorage.instancesCount; ++nJ) {
        eJ.e.FromArrayToRef(tJ, 16 * nJ, eJ.k.Matrix[0]);
        for (let JJ = 0; JJ < WJ.length; ++JJ) eJ.o.TransformCoordinatesToRef(WJ[JJ], eJ.k.Matrix[0], eJ.k.Jt[2]), eJ.k.Jt[0].minimizeInPlace(eJ.k.Jt[2]), eJ.k.Jt[1].maximizeInPlace(eJ.k.Jt[2])
      }
      CJ.reConstruct(eJ.k.Jt[0], eJ.k.Jt[1]), this._updateBoundingInfo()
    }, WJ.b.prototype._thinInstanceRecreateBuffer = function(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === JJ ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, ZJ)) : "previousMatrix" === JJ ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, ZJ)) : (JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[JJ]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[JJ] = new PJ.j(this.TC(), this._userThinInstanceBuffersStorage.data[JJ], JJ, !ZJ, !1, this._userThinInstanceBuffersStorage.strides[JJ], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[JJ]))
    }, WJ.b.prototype._thinInstanceUpdateBufferSize = function(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      JJ === PJ.j.ColorKind && (JJ = PJ.j.ColorInstanceKind);
      const cJ = "matrix" === JJ;
      if (!cJ && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[JJ])) return;
      const eJ = cJ ? 16 : this._userThinInstanceBuffersStorage.strides[JJ],
        sJ = cJ ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[JJ];
      let nJ = cJ ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[JJ];
      const WJ = (this._thinInstanceDataStorage.instancesCount + ZJ) * eJ;
      let xJ = sJ;
      for (; xJ < WJ;) xJ *= 2;
      if (!nJ || sJ != xJ) {
        if (nJ) {
          const JJ = new Float32Array(xJ);
          JJ.set(nJ, 0), nJ = JJ
        } else nJ = new Float32Array(xJ);
        cJ ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", nJ, !1), this._thinInstanceDataStorage.matrixData = nJ, this._thinInstanceDataStorage.matrixBufferSize = xJ, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", nJ, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[JJ]?.dispose(), this._userThinInstanceBuffersStorage.data[JJ] = nJ, this._userThinInstanceBuffersStorage.sizes[JJ] = xJ, this._userThinInstanceBuffersStorage.vertexBuffers[JJ] = new PJ.j(this.TC(), nJ, JJ, !0, !1, eJ, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[JJ]))
      }
    }, WJ.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, WJ.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  42412: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => qJ,
      f: () => tJ
    });
    var eJ, sJ, nJ, WJ, PJ = cJ(41949),
      xJ = cJ(41952),
      FJ = cJ(41968),
      iJ = cJ(38612),
      hJ = cJ(38579),
      SJ = cJ(42162),
      RJ = cJ(38627),
      CJ = cJ(41835);
    let tJ = (() => {
      var JJ;
      let ZJ, cJ, eJ, sJ, nJ, WJ, RJ, CJ, tJ, gJ = SJ.c,
        pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        wJ = [],
        LJ = [],
        AJ = [],
        bJ = [],
        EJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [];
      return JJ = class extends gJ {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(ZJ) {
          this._billboardMode !== ZJ && (this._billboardMode = ZJ, this._cache.useBillboardPosition = 0 !== (this._billboardMode & JJ.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(JJ) {
          this._infiniteDistance !== JJ && (this._infiniteDistance = JJ)
        }
        constructor(ZJ) {
          let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(ZJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new hJ.o(0, 0, 1), this._up = new hJ.o(0, 1, 0), this._right = new hJ.o(1, 0, 0), this._position = (0, PJ.i)(this, pJ, hJ.o.Zero()), this._rotation = ((0, PJ.i)(this, qJ), (0, PJ.i)(this, jJ, hJ.o.Zero())), this._rotationQuaternion = ((0, PJ.i)(this, IJ), (0, PJ.i)(this, wJ, null)), this._scaling = ((0, PJ.i)(this, LJ), (0, PJ.i)(this, AJ, hJ.o.One())), this._transformToBoneReferal = ((0, PJ.i)(this, bJ), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, PJ.i)(this, EJ, JJ.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, PJ.i)(this, HJ), (0, PJ.i)(this, aJ, 1)), this._infiniteDistance = ((0, PJ.i)(this, vJ), (0, PJ.i)(this, zJ, !1)), this.ignoreNonUniformScaling = ((0, PJ.i)(this, QJ), (0, PJ.i)(this, VJ, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, PJ.i)(this, GJ), (0, PJ.i)(this, kJ, !1)), this._poseMatrix = ((0, PJ.i)(this, dJ), null), this._localMatrix = hJ.e.Zero(), this._usePivotMatrix = !1, this._absolutePosition = hJ.o.Zero(), this._absoluteScaling = hJ.o.Zero(), this._absoluteRotationQuaternion = hJ.f.Identity(), this._pivotMatrix = hJ.e.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new iJ.e, this._nonUniformScaling = !1, cJ && this.rM().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(JJ) {
          this._position = JJ, this._markAsDirtyInternal()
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
        set rotation(JJ) {
          this._rotation = JJ, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get Nh() {
          return this._scaling
        }
        set Nh(JJ) {
          this._scaling = JJ, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(JJ) {
          this._rotationQuaternion = JJ, JJ && this._rotation.eJJ(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return hJ.o.TransformNormalFromFloatsToRef(0, 0, this.rM().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return hJ.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return hJ.o.TransformNormalFromFloatsToRef(this.rM().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(JJ) {
          return this._poseMatrix ? (this._poseMatrix.yV(JJ), this) : (this._poseMatrix = JJ.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = hJ.e.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const ZJ = this._cache;
          return this._billboardMode === ZJ.billboardMode && this._billboardMode === JJ.BILLBOARDMODE_NONE && (!ZJ.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const JJ = this._cache;
          JJ.localMatrixUpdated = !1, JJ.billboardMode = -1, JJ.infiniteDistance = !1, JJ.useBillboardPosition = !1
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
        setPreTransformMatrix(JJ) {
          return this.setPivotMatrix(JJ, !1)
        }
        setPivotMatrix(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.yV(JJ), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = ZJ, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = hJ.e.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            ZJ = arguments.length > 1 ? arguments[1] : void 0,
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          const eJ = this.clone("Clone of " + (this.name || this.id), JJ || this.parent, !0);
          eJ && cJ && cJ(this, eJ);
          for (const sJ of this.getChildTransformNodes(!0)) sJ.instantiateHierarchy(eJ, ZJ, cJ);
          return eJ
        }
        hY() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return JJ ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.eJJ(0), this._rotationQuaternion = this._rotationQuaternion || hJ.f.Identity(), JJ.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = JJ, this._absolutePosition.VJJ(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get HPJ() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(JJ) {
          if (!JJ) return this;
          let ZJ, cJ, eJ;
          if (void 0 === JJ.x) {
            if (arguments.length < 3) return this;
            ZJ = arguments[0], cJ = arguments[1], eJ = arguments[2]
          } else ZJ = JJ.x, cJ = JJ.y, eJ = JJ.z;
          if (this.parent) {
            const JJ = hJ.k.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(JJ), hJ.o.TransformCoordinatesFromFloatsToRef(ZJ, cJ, eJ, JJ, this.position)
          } else this.position.x = ZJ, this.position.y = cJ, this.position.z = eJ;
          return this._absolutePosition.yV(JJ), this
        }
        setPositionWithLocalVector(JJ) {
          return this.computeWorldMatrix(), this.position = hJ.o.TransformNormal(JJ, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const JJ = hJ.k.Matrix[0];
          return this._localMatrix.invertToRef(JJ), hJ.o.TransformNormal(this.position, JJ)
        }
        locallyTranslate(JJ) {
          return this.computeWorldMatrix(!0), this.position = hJ.o.TransformCoordinates(JJ, this._localMatrix), this
        }
        lookAt(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const WJ = JJ._LookAtVectorCache,
            PJ = 0 === nJ ? this.position : this.getAbsolutePosition();
          if (ZJ.subtractToRef(PJ, WJ), this.setDirection(WJ, cJ, eJ, sJ), 1 === nJ && this.parent)
            if (this.rotationQuaternion) {
              const JJ = hJ.k.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(JJ);
              const ZJ = hJ.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(ZJ), ZJ.invert(), JJ.multiplyToRef(ZJ, JJ), this.rotationQuaternion.fromRotationMatrix(JJ)
            } else {
              const JJ = hJ.k.Quaternion[0];
              hJ.f.FromEulerVectorToRef(this.rotation, JJ);
              const ZJ = hJ.k.Matrix[0];
              JJ.toRotationMatrix(ZJ);
              const cJ = hJ.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(cJ), cJ.invert(), ZJ.multiplyToRef(cJ, ZJ), JJ.fromRotationMatrix(ZJ), JJ.toEulerAnglesToRef(this.rotation)
            } return this
        }
        B5(JJ) {
          const ZJ = hJ.o.Zero();
          return this.getDirectionToRef(JJ, ZJ), ZJ
        }
        getDirectionToRef(JJ, ZJ) {
          return hJ.o.TransformNormalToRef(JJ, this.getWorldMatrix(), ZJ), this
        }
        setDirection(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const sJ = -Math.atan2(JJ.z, JJ.x) + Math.PI / 2,
            nJ = Math.sqrt(JJ.x * JJ.x + JJ.z * JJ.z),
            WJ = -Math.atan2(JJ.y, nJ);
          return this.rotationQuaternion ? hJ.f.RotationYawPitchRollToRef(sJ + ZJ, WJ + cJ, eJ, this.rotationQuaternion) : (this.rotation.x = WJ + cJ, this.rotation.y = sJ + ZJ, this.rotation.z = eJ), this
        }
        setPivotPoint(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.rM().getRenderId() && this.computeWorldMatrix(!0);
          const cJ = this.getWorldMatrix();
          if (1 == ZJ) {
            const ZJ = hJ.k.Matrix[0];
            cJ.invertToRef(ZJ), JJ = hJ.o.TransformCoordinates(JJ, ZJ)
          }
          return this.setPivotMatrix(hJ.e.Translation(-JJ.x, -JJ.y, -JJ.z), !0)
        }
        getPivotPoint() {
          const JJ = hJ.o.Zero();
          return this.getPivotPointToRef(JJ), JJ
        }
        getPivotPointToRef(JJ) {
          return JJ.x = -this._pivotMatrix.m[12], JJ.y = -this._pivotMatrix.m[13], JJ.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const JJ = hJ.o.Zero();
          return this.getAbsolutePivotPointToRef(JJ), JJ
        }
        getAbsolutePivotPointToRef(JJ) {
          return this.getPivotPointToRef(JJ), hJ.o.TransformCoordinatesToRef(JJ, this.getWorldMatrix(), JJ), this
        }
        jcJ(JJ) {
          if (this._isDirty) return this;
          if (this._children)
            for (const ZJ of this._children) ZJ.jcJ(JJ);
          return super.jcJ(JJ)
        }
        setParent(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!ZJ && !this.parent) return this;
          const sJ = hJ.k.Quaternion[0],
            nJ = hJ.k.Jt[0],
            WJ = hJ.k.Jt[1],
            PJ = hJ.k.Matrix[1];
          hJ.e.IdentityToRef(PJ);
          const xJ = hJ.k.Matrix[0];
          this.computeWorldMatrix(!0);
          let FJ = this.rotationQuaternion;
          return FJ || (FJ = JJ._TmpRotation, hJ.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, FJ)), hJ.e.ComposeToRef(this.Nh, FJ, this.position, xJ), this.parent && xJ.multiplyToRef(this.parent.computeWorldMatrix(!0), xJ), ZJ && (ZJ.computeWorldMatrix(!0).invertToRef(PJ), xJ.multiplyToRef(PJ, xJ)), xJ.decompose(WJ, sJ, nJ, cJ ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.yV(sJ) : sJ.toEulerAnglesToRef(this.rotation), this.Nh.yV(WJ), this.position.yV(nJ), this.parent = ZJ, eJ && this.setPivotMatrix(hJ.e.Identity()), this
        }
        addChild(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return JJ.setParent(this, ZJ), this
        }
        removeChild(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return JJ.parent !== this || JJ.setParent(null, ZJ), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(JJ) {
          return this._nonUniformScaling !== JJ && (this._nonUniformScaling = JJ, !0)
        }
        attachToBone(JJ, ZJ) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = ZJ, this.parent = JJ, JJ.getSkeleton().prepare(!0), JJ.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = JJ ? this._currentParentWhenAttachingToBone : null, this) : (JJ && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(ZJ, cJ, eJ) {
          let sJ;
          if (ZJ.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.eJJ(0)), eJ && 0 !== eJ) {
            if (this.parent) {
              const JJ = this.parent.getWorldMatrix(),
                eJ = hJ.k.Matrix[0];
              JJ.invertToRef(eJ), ZJ = hJ.o.TransformNormal(ZJ, eJ), JJ.determinant() < 0 && (cJ *= -1)
            }
            sJ = hJ.f.RotationAxisToRef(ZJ, cJ, JJ._RotationAxisCache), sJ.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else sJ = hJ.f.RotationAxisToRef(ZJ, cJ, JJ._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sJ, this.rotationQuaternion);
          return this
        }
        rotateAround(JJ, ZJ, cJ) {
          ZJ.normalize(), this.rotationQuaternion || (this.rotationQuaternion = hJ.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.eJJ(0));
          const eJ = hJ.k.Jt[0],
            sJ = hJ.k.Jt[1],
            nJ = hJ.k.Jt[2],
            WJ = hJ.k.Quaternion[0],
            PJ = hJ.k.Matrix[0],
            xJ = hJ.k.Matrix[1],
            FJ = hJ.k.Matrix[2],
            iJ = hJ.k.Matrix[3];
          return JJ.subtractToRef(this.position, eJ), hJ.e.TranslationToRef(eJ.x, eJ.y, eJ.z, PJ), hJ.e.TranslationToRef(-eJ.x, -eJ.y, -eJ.z, xJ), hJ.e.RotationAxisToRef(ZJ, cJ, FJ), xJ.multiplyToRef(FJ, iJ), iJ.multiplyToRef(PJ, iJ), iJ.decompose(sJ, WJ, nJ), this.position.addInPlace(nJ), WJ.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(JJ, ZJ, cJ) {
          const eJ = JJ.scale(ZJ);
          if (cJ && 0 !== cJ) this.setAbsolutePosition(this.getAbsolutePosition().add(eJ));
          else {
            const JJ = this.getPositionExpressedInLocalSpace().add(eJ);
            this.setPositionWithLocalVector(JJ)
          }
          return this
        }
        addRotation(JJ, ZJ, cJ) {
          let eJ;
          this.rotationQuaternion ? eJ = this.rotationQuaternion : (eJ = hJ.k.Quaternion[1], hJ.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, eJ));
          const sJ = hJ.k.Quaternion[0];
          return hJ.f.RotationYawPitchRollToRef(ZJ, JJ, cJ, sJ), eJ.multiplyInPlace(sJ), this.rotationQuaternion || eJ.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== JJ.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const eJ = this.rM().getRenderId();
          if (!this._isDirty && !ZJ && (this._currentRenderId === eJ || this.isSynchronized())) return this._currentRenderId = eJ, this._worldMatrix;
          cJ = cJ || this.rM().activeCamera, this._updateCache();
          const sJ = this._cache;
          sJ.pivotMatrixUpdated = !1, sJ.billboardMode = this.billboardMode, sJ.infiniteDistance = this.infiniteDistance, sJ.parent = this._parentNode, this._currentRenderId = eJ, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const nJ = this._getEffectiveParent(),
            WJ = JJ._TmpScaling;
          let PJ, xJ = this._position;
          if (this._infiniteDistance && !this.parent && cJ) {
            const ZJ = cJ.getWorldMatrix().m;
            xJ = JJ._TmpTranslation, xJ.VJJ(this._position.x + ZJ[12], this._position.y + ZJ[13], this._position.z + ZJ[14])
          }
          if (WJ.VJJ(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, PJ = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(hJ.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.VJJ(0, 0, 0))
            }
          } else PJ = JJ._TmpRotation, hJ.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, PJ);
          if (this._usePivotMatrix) {
            const JJ = hJ.k.Matrix[1];
            hJ.e.ScalingToRef(WJ.x, WJ.y, WJ.z, JJ);
            const ZJ = hJ.k.Matrix[0];
            PJ.toRotationMatrix(ZJ), this._pivotMatrix.multiplyToRef(JJ, hJ.k.Matrix[4]), hJ.k.Matrix[4].multiplyToRef(ZJ, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(xJ.x, xJ.y, xJ.z)
          } else hJ.e.ComposeToRef(WJ, PJ, xJ, this._localMatrix);
          if (nJ && nJ.getWorldMatrix) {
            if (ZJ && nJ.computeWorldMatrix(ZJ), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const JJ = this.parent;
                JJ.getSkeleton().prepare(), JJ.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), hJ.k.Matrix[7])
              } else hJ.k.Matrix[7].yV(nJ.getWorldMatrix());
              const ZJ = hJ.k.Jt[5],
                cJ = hJ.k.Jt[6],
                eJ = hJ.k.Quaternion[0];
              hJ.k.Matrix[7].decompose(cJ, eJ, ZJ), hJ.e.ScalingToRef(cJ.x, cJ.y, cJ.z, hJ.k.Matrix[7]), hJ.k.Matrix[7].setTranslation(ZJ), JJ.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(eJ, ZJ), this._localMatrix.setTranslation(ZJ)), this._localMatrix.multiplyToRef(hJ.k.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const JJ = this.parent;
              JJ.getSkeleton().prepare(), this._localMatrix.multiplyToRef(JJ.getFinalMatrix(), hJ.k.Matrix[6]), hJ.k.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(nJ.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.yV(this._localMatrix);
          if (cJ && this.billboardMode)
            if (sJ.useBillboardPosition) {
              const ZJ = hJ.k.Jt[0];
              this._worldMatrix.getTranslationToRef(ZJ);
              const eJ = cJ.globalPosition;
              this._worldMatrix.invertToRef(hJ.k.Matrix[1]);
              const sJ = hJ.k.Jt[1];
              hJ.o.TransformCoordinatesToRef(eJ, hJ.k.Matrix[1], sJ), sJ.normalize();
              const nJ = -Math.atan2(sJ.z, sJ.x) + Math.PI / 2,
                WJ = Math.sqrt(sJ.x * sJ.x + sJ.z * sJ.z),
                PJ = -Math.atan2(sJ.y, WJ);
              if (hJ.f.RotationYawPitchRollToRef(nJ, PJ, 0, hJ.k.Quaternion[0]), (this.billboardMode & JJ.BILLBOARDMODE_ALL) !== JJ.BILLBOARDMODE_ALL) {
                const ZJ = hJ.k.Jt[1];
                hJ.k.Quaternion[0].toEulerAnglesToRef(ZJ), (this.billboardMode & JJ.BILLBOARDMODE_X) !== JJ.BILLBOARDMODE_X && (ZJ.x = 0), (this.billboardMode & JJ.BILLBOARDMODE_Y) !== JJ.BILLBOARDMODE_Y && (ZJ.y = 0), (this.billboardMode & JJ.BILLBOARDMODE_Z) !== JJ.BILLBOARDMODE_Z && (ZJ.z = 0), hJ.e.RotationYawPitchRollToRef(ZJ.y, ZJ.x, ZJ.z, hJ.k.Matrix[0])
              } else hJ.e.FromQuaternionToRef(hJ.k.Quaternion[0], hJ.k.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(hJ.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(hJ.k.Jt[0])
            } else {
              const ZJ = hJ.k.Jt[0];
              this._worldMatrix.getTranslationToRef(ZJ), hJ.k.Matrix[1].yV(cJ.getViewMatrix());
              const eJ = this.rM().useRightHandedSystem;
              if (eJ && hJ.k.Matrix[1].multiplyToRef(JJ._TmpRHRestore, hJ.k.Matrix[1]), hJ.k.Matrix[1].setTranslationFromFloats(0, 0, 0), hJ.k.Matrix[1].invertToRef(hJ.k.Matrix[0]), (this.billboardMode & JJ.BILLBOARDMODE_ALL) !== JJ.BILLBOARDMODE_ALL) {
                hJ.k.Matrix[0].decompose(void 0, hJ.k.Quaternion[0], void 0);
                const ZJ = hJ.k.Jt[1];
                hJ.k.Quaternion[0].toEulerAnglesToRef(ZJ), (this.billboardMode & JJ.BILLBOARDMODE_X) !== JJ.BILLBOARDMODE_X && (ZJ.x = 0), (this.billboardMode & JJ.BILLBOARDMODE_Y) !== JJ.BILLBOARDMODE_Y && (ZJ.y = 0), (this.billboardMode & JJ.BILLBOARDMODE_Z) !== JJ.BILLBOARDMODE_Z && (ZJ.z = 0), eJ && (ZJ.y += Math.PI), hJ.e.RotationYawPitchRollToRef(ZJ.y, ZJ.x, ZJ.z, hJ.k.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(hJ.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(hJ.k.Jt[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : nJ && nJ._nonUniformScaling ? this._updateNonUniformScalingState(nJ._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.VJJ(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = hJ.e.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), JJ) {
            const JJ = this.getChildren();
            for (let ZJ = 0; ZJ < JJ.length; ++ZJ) {
              const cJ = JJ[ZJ];
              if (cJ) {
                cJ.computeWorldMatrix();
                const JJ = hJ.k.Matrix[0];
                cJ._localMatrix.multiplyToRef(this._localMatrix, JJ);
                const ZJ = hJ.k.Quaternion[0];
                JJ.decompose(cJ.Nh, ZJ, cJ.position), cJ.rotationQuaternion ? cJ.rotationQuaternion.yV(ZJ) : ZJ.toEulerAnglesToRef(cJ.rotation)
              }
            }
          }
          this.Nh.VJJ(1, 1, 1), this.position.VJJ(0, 0, 0), this.rotation.VJJ(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = hJ.f.Identity()), this._worldMatrix = hJ.e.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(JJ) {
          return this.onAfterWorldMatrixUpdateObservable.add(JJ), this
        }
        unregisterAfterWorldMatrixUpdate(JJ) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(JJ), this
        }
        getPositionInCameraSpace() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return JJ || (JJ = this.rM().activeCamera), hJ.o.TransformCoordinates(this.getAbsolutePosition(), JJ.getViewMatrix())
        }
        getDistanceToCamera() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return JJ || (JJ = this.rM().activeCamera), this.getAbsolutePosition().subtract(JJ.globalPosition).length()
        }
        clone(ZJ, cJ, eJ) {
          const sJ = FJ.e.Clone((() => new JJ(ZJ, this.rM())), this);
          if (sJ.name = ZJ, sJ.id = ZJ, cJ && (sJ.parent = cJ), !eJ) {
            const JJ = this.getDescendants(!0);
            for (let cJ = 0; cJ < JJ.length; cJ++) {
              const eJ = JJ[cJ];
              eJ.clone && eJ.clone(ZJ + "." + eJ.name, sJ)
            }
          }
          return sJ
        }
        serialize(JJ) {
          const ZJ = FJ.e.Serialize(this, JJ);
          return ZJ.type = this.getClassName(), ZJ.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(ZJ), ZJ.localMatrix = this.getPivotMatrix().gsJ(), ZJ.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (ZJ.hY = !0), FJ.e.AppendSerializedAnimations(this, ZJ), ZJ.Mg = this.serializeAnimationRanges(), ZJ
        }
        getChildTransformNodes(ZJ, cJ) {
          const eJ = [];
          return this._getDescendants(eJ, ZJ, (ZJ => (!cJ || cJ(ZJ)) && ZJ instanceof JJ)), eJ
        }
        dispose(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.rM().stopAnimation(this), this.rM().removeTransformNode(this), this._parentContainer) {
            const JJ = this._parentContainer.transformNodes.indexOf(this);
            JJ > -1 && this._parentContainer.transformNodes.splice(JJ, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), JJ) {
            const JJ = this.getChildTransformNodes(!0);
            for (const ZJ of JJ) ZJ.parent = null, ZJ.computeWorldMatrix(!0)
          }
          super.dispose(JJ, ZJ)
        }
        normalizeToUnitCube() {
          let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0,
            eJ = null,
            sJ = null;
          ZJ && (this.rotationQuaternion ? (sJ = this.rotationQuaternion.clone(), this.rotationQuaternion.VJJ(0, 0, 0, 1)) : this.rotation && (eJ = this.rotation.clone(), this.rotation.VJJ(0, 0, 0)));
          const nJ = this.getHierarchyBoundingVectors(JJ, cJ),
            WJ = nJ.max.subtract(nJ.min),
            PJ = Math.max(WJ.x, WJ.y, WJ.z);
          if (0 === PJ) return this;
          const xJ = 1 / PJ;
          return this.Nh.scaleInPlace(xJ), ZJ && (this.rotationQuaternion && sJ ? this.rotationQuaternion.yV(sJ) : this.rotation && eJ && this.rotation.yV(eJ)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const FJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(gJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, xJ.F)("position")], cJ = [(0, xJ.F)("rotation")], eJ = [(0, xJ.x)("rotationQuaternion")], sJ = [(0, xJ.F)("Nh")], nJ = [(0, xJ.I)("billboardMode")], WJ = [(0, xJ.I)()], RJ = [(0, xJ.I)("infiniteDistance")], CJ = [(0, xJ.I)()], tJ = [(0, xJ.I)()], (0, PJ.h)(null, null, ZJ, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_position" in JJ,
            get: JJ => JJ._position,
            set: (JJ, ZJ) => {
              JJ._position = ZJ
            }
          },
          metadata: FJ
        }, pJ, qJ), (0, PJ.h)(null, null, cJ, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_rotation" in JJ,
            get: JJ => JJ._rotation,
            set: (JJ, ZJ) => {
              JJ._rotation = ZJ
            }
          },
          metadata: FJ
        }, jJ, IJ), (0, PJ.h)(null, null, eJ, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_rotationQuaternion" in JJ,
            get: JJ => JJ._rotationQuaternion,
            set: (JJ, ZJ) => {
              JJ._rotationQuaternion = ZJ
            }
          },
          metadata: FJ
        }, wJ, LJ), (0, PJ.h)(null, null, sJ, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_scaling" in JJ,
            get: JJ => JJ._scaling,
            set: (JJ, ZJ) => {
              JJ._scaling = ZJ
            }
          },
          metadata: FJ
        }, AJ, bJ), (0, PJ.h)(null, null, nJ, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_billboardMode" in JJ,
            get: JJ => JJ._billboardMode,
            set: (JJ, ZJ) => {
              JJ._billboardMode = ZJ
            }
          },
          metadata: FJ
        }, EJ, HJ), (0, PJ.h)(null, null, WJ, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: JJ => "scalingDeterminant" in JJ,
            get: JJ => JJ.scalingDeterminant,
            set: (JJ, ZJ) => {
              JJ.scalingDeterminant = ZJ
            }
          },
          metadata: FJ
        }, aJ, vJ), (0, PJ.h)(null, null, RJ, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_infiniteDistance" in JJ,
            get: JJ => JJ._infiniteDistance,
            set: (JJ, ZJ) => {
              JJ._infiniteDistance = ZJ
            }
          },
          metadata: FJ
        }, zJ, QJ), (0, PJ.h)(null, null, CJ, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: JJ => "ignoreNonUniformScaling" in JJ,
            get: JJ => JJ.ignoreNonUniformScaling,
            set: (JJ, ZJ) => {
              JJ.ignoreNonUniformScaling = ZJ
            }
          },
          metadata: FJ
        }, VJ, GJ), (0, PJ.h)(null, null, tJ, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: JJ => "reIntegrateRotationIntoRotationQuaternion" in JJ,
            get: JJ => JJ.reIntegrateRotationIntoRotationQuaternion,
            set: (JJ, ZJ) => {
              JJ.reIntegrateRotationIntoRotationQuaternion = ZJ
            }
          },
          metadata: FJ
        }, kJ, dJ), FJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FJ
        })
      })(), JJ.BILLBOARDMODE_NONE = 0, JJ.BILLBOARDMODE_X = 1, JJ.BILLBOARDMODE_Y = 2, JJ.BILLBOARDMODE_Z = 4, JJ.BILLBOARDMODE_ALL = 7, JJ.BILLBOARDMODE_USE_POSITION = 128, JJ.BillboardUseParentOrientation = !1, JJ._TmpRotation = hJ.f.Zero(), JJ._TmpScaling = hJ.o.Zero(), JJ._TmpTranslation = hJ.o.Zero(), JJ._TmpRHRestore = hJ.e.Scaling(1, 1, -1), JJ._LookAtVectorCache = new hJ.o(0, 0, 0), JJ._RotationAxisCache = new hJ.f, JJ
    })();

    function gJ(JJ, ZJ, cJ) {
      const eJ = FJ.e.Parse((() => new tJ(JJ.name, ZJ)), JJ, ZJ, cJ);
      if (JJ.localMatrix ? eJ.setPreTransformMatrix(hJ.e.FromArray(JJ.localMatrix)) : JJ.pivotMatrix && eJ.setPivotMatrix(hJ.e.FromArray(JJ.pivotMatrix)), eJ.Xw(JJ.isEnabled), eJ._waitingParsedUniqueId = JJ.uniqueId, void 0 !== JJ.parentId && (eJ._waitingParentId = JJ.parentId), void 0 !== JJ.parentInstanceIndex && (eJ._waitingParentInstanceIndex = JJ.parentInstanceIndex), JJ.hY && (eJ._waitingFreezeWorldMatrix = JJ.hY), JJ.animations) {
        for (let ZJ = 0; ZJ < JJ.animations.length; ZJ++) {
          const cJ = JJ.animations[ZJ],
            sJ = (0, RJ.b)("BABYLON.Animation");
          sJ && eJ.animations.push(sJ.Parse(cJ))
        }
        SJ.c.ParseAnimationRanges(eJ, JJ, ZJ)
      }
      return JJ.autoAnimate && ZJ.beginAnimation(eJ, JJ.autoAnimateFrom, JJ.autoAnimateTo, JJ.autoAnimateLoop, JJ.autoAnimateSpeed || 1), eJ
    }
    let pJ = !1;

    function qJ() {
      pJ || (pJ = !0, tJ.Parse = gJ)
    }(eJ = tJ.prototype).PD ?? (eJ.PD = (0, CJ.g)("TransformNode", "PD")), (sJ = tJ.prototype).applyImpulse ?? (sJ.applyImpulse = (0, CJ.g)("TransformNode", "applyImpulse")), (nJ = tJ.prototype).applyAngularImpulse ?? (nJ.applyAngularImpulse = (0, CJ.g)("TransformNode", "applyAngularImpulse")), (WJ = tJ.prototype).applyTorque ?? (WJ.applyTorque = (0, CJ.g)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(tJ.prototype, "physicsBody") || Object.defineProperty(tJ.prototype, "physicsBody", (0, CJ.f)("TransformNode", "physicsBody"))
  },
  42372: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      try {
        const eJ = JJ.next();
        eJ.done ? ZJ(eJ) : eJ.value ? eJ.value.then((() => {
          eJ.value = void 0, ZJ(eJ)
        }), cJ) : ZJ(eJ)
      } catch (eJ) {
        cJ(eJ)
      }
    }

    function sJ() {
      let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (cJ, sJ, nJ) => {
        const WJ = performance.now();
        void 0 === JJ || WJ - JJ > ZJ ? (JJ = WJ, setTimeout((() => {
          eJ(cJ, sJ, nJ)
        }), 0)) : eJ(cJ, sJ, nJ)
      }
    }

    function nJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = () => {
        let WJ;
        const PJ = JJ => {
          JJ.done ? cJ(JJ.value) : void 0 === WJ ? WJ = !0 : nJ()
        };
        do {
          WJ = void 0, sJ && sJ.aborted ? eJ(new Error("Aborted")) : ZJ(JJ, PJ, eJ), void 0 === WJ && (WJ = !1)
        } while (WJ)
      };
      nJ()
    }

    function WJ(JJ, ZJ) {
      let cJ;
      return nJ(JJ, eJ, (JJ => cJ = JJ), (JJ => {
        throw JJ
      }), ZJ), cJ
    }
    async function PJ(JJ, ZJ, cJ) {
      return await new Promise(((eJ, sJ) => {
        nJ(JJ, ZJ, eJ, sJ, cJ)
      }))
    }

    function xJ(JJ, ZJ) {
      return function() {
        return WJ(JJ(...arguments), ZJ)
      }
    }
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => xJ,
      j: () => PJ,
      n: () => WJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);